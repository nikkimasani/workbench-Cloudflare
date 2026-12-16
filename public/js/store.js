/* Progress lives in this browser (localStorage). A progress code moves it between devices. */
window.Store = (function () {
  const KEY = 'workbench.v2';
  let s;
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { s = {}; }
  const init = () => { s.done = s.done || {}; s.quiz = s.quiz || {}; s.acts = s.acts || {}; s.last = s.last || {}; s.started = s.started || {}; s.prefs = s.prefs || { speed: 1, captions: true }; };
  init();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const required = (c) => c.items;
  return {
    isDone: (id) => !!s.done[id],
    markDone(id) { if (!s.done[id]) { s.done[id] = Date.now(); save(); return true; } return false; },
    quizScore: (id) => s.quiz[id],
    setQuiz(id, sc) { s.quiz[id] = Math.max(sc, s.quiz[id] || 0); save(); },
    act(id, i) { (s.acts[id] = s.acts[id] || {})[i] = 1; save(); return Object.keys(s.acts[id]).length; },
    actsDone: (id) => Object.keys(s.acts[id] || {}).length,
    visit(c, id) { s.last[c.id] = id; s.started[c.id] = s.started[c.id] || Date.now(); save(); },
    last: (cid) => s.last[cid],
    started: (cid) => !!s.started[cid],
    pct(c) { const r = required(c); return r.length ? Math.round((r.filter((i) => s.done[i.id]).length / r.length) * 100) : 0; },
    moduleDone: (m) => m.items.filter((i) => s.done[i.id]).length,
    prefs: () => s.prefs,
    setPref(k, v) { s.prefs[k] = v; save(); },
    name: () => s.name || '',
    setName(n) { s.name = n; save(); },
    completedAt(c) { const t = c.items.map((i) => s.done[i.id]).filter(Boolean); return t.length === c.items.length ? Math.max(...t) : 0; },
    export: () => btoa(unescape(encodeURIComponent(JSON.stringify(s)))),
    import(code) { const d = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); if (!d.done) throw new Error('bad'); s = d; init(); save(); },
    reset() { s = { prefs: s.prefs }; init(); save(); },
  };
})();
