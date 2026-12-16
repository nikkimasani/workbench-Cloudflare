/* Optional account: email sign-in with Supabase, and progress sync across devices. The app works fully without it. */
window.Sync = (function () {
  const URL = 'https://bazjlrualnmbanmhiuau.supabase.co';
  const KEY = 'sb_publishable_ez3TVctnbFIUHqr_dMOUeQ_5WpsYEHs'; // publishable by design; row-level security protects each learner's row
  const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.min.js';
  let sb = null, user = null, state = 'idle', lastSync = 0, timer = 0, loading = null, error = '';
  const subs = [];
  const emit = () => subs.forEach((f) => { try { f(); } catch (e) {} });

  function load() {
    if (loading) return loading;
    loading = new Promise((res, rej) => {
      if (window.supabase) return res();
      const s = document.createElement('script'); s.src = LIB; s.onload = res; s.onerror = () => rej(new Error('lib')); document.head.append(s);
    }).then(() => {
      sb = window.supabase.createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit', storageKey: 'workbench-auth' } });
      sb.auth.onAuthStateChange((ev, session) => {
        const was = user && user.id; user = session ? session.user : null;
        if (user && user.id !== was) syncNow();
        emit();
      });
      return sb.auth.getSession().then(({ data }) => { user = data.session ? data.session.user : null; emit(); if (user) syncNow(); });
    });
    return loading;
  }

  async function syncNow() {
    if (!sb || !user) return;
    state = 'syncing'; error = ''; emit();
    try {
      const { data, error: e1 } = await sb.from('wb_progress').select('data').eq('user_id', user.id).maybeSingle();
      if (e1) throw e1;
      if (data && data.data) Store.absorb(data.data);
      const { error: e2 } = await sb.from('wb_progress').upsert({ user_id: user.id, data: Store.raw(), updated_at: new Date().toISOString() });
      if (e2) throw e2;
      state = 'ok'; lastSync = Date.now();
    } catch (e) { state = 'error'; error = navigator.onLine ? 'Couldn’t reach the server. Your progress is safe on this device and will sync later.' : 'You’re offline. Progress will sync when you’re back online.'; }
    emit();
  }
  const schedule = () => { if (!user) return; clearTimeout(timer); timer = setTimeout(syncNow, 2500); };
  Store.onChange(schedule);
  window.addEventListener('online', schedule);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && user) syncNow(); });

  // start quietly if this browser has signed in before, or if a sign-in link just landed
  try { if (localStorage.getItem('workbench-auth') || /access_token|error_description/.test(location.hash)) load().catch(() => {}); } catch (e) {}

  return {
    subscribe: (f) => subs.push(f),
    user: () => user,
    state: () => ({ state, lastSync, error }),
    async sendCode(email) {
      await load();
      const back = location.origin + location.pathname;
      const { error: e } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: back, shouldCreateUser: true } });
      if (e) throw e;
    },
    async verify(email, token) {
      await load();
      const { error: e } = await sb.auth.verifyOtp({ email, token: token.trim(), type: 'email' });
      if (e) throw e;
    },
    async signOut() { await load(); await sb.auth.signOut(); user = null; emit(); },
    syncNow,
    ready: () => load(),
  };
})();
