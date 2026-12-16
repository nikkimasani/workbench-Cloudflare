/* Progress, notes, bookmarks and review cards. Saved in this browser, and synced to the learner's account when signed in. */
window.Store = (function () {
  const KEY = 'workbench.v2';
  let s;
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { s = {}; }
  const init = () => {
    for (const k of ['done', 'quiz', 'acts', 'last', 'started', 'notes', 'notesDel', 'bm', 'bmDel', 'review']) s[k] = s[k] || {};
    s.prefs = s.prefs || { speed: 1, captions: true };
  };
  init();
  const listeners = [];
  const save = (sync = true) => { s.updated = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} if (sync) listeners.forEach((f) => f()); };
  const DAY = 86400000, BOXES = [1, 3, 7, 16, 35];

  function merge(a, b) {
    // combine two progress documents without losing work from either device
    const o = JSON.parse(JSON.stringify(a));
    for (const k of ['done', 'started']) for (const [id, t] of Object.entries(b[k] || {})) o[k][id] = o[k][id] ? Math.min(o[k][id], t) : t;
    for (const [id, v] of Object.entries(b.quiz || {})) o.quiz[id] = Math.max(o.quiz[id] || 0, v);
    for (const [id, v] of Object.entries(b.acts || {})) o.acts[id] = Object.assign({}, o.acts[id], v);
    for (const k of ['notesDel', 'bmDel']) for (const [id, t] of Object.entries(b[k] || {})) o[k][id] = Math.max(o[k][id] || 0, t);
    for (const [id, n] of Object.entries(b.notes || {})) if (!o.notes[id] || (n.at || 0) > (o.notes[id].at || 0)) o.notes[id] = n;
    for (const [id, t] of Object.entries(b.bm || {})) o.bm[id] = Math.max(o.bm[id] || 0, t);
    for (const [id, t] of Object.entries(o.notesDel)) if (o.notes[id] && (o.notes[id].at || 0) <= t) delete o.notes[id];
    for (const [id, t] of Object.entries(o.bmDel)) if (o.bm[id] && o.bm[id] <= t) delete o.bm[id];
    for (const [id, r] of Object.entries(b.review || {})) if (!o.review[id] || (r.at || 0) > (o.review[id].at || 0)) o.review[id] = r;
    if ((b.updated || 0) > (a.updated || 0)) { o.last = Object.assign({}, a.last, b.last); if (b.name && !a.name) o.name = b.name; }
    else o.last = Object.assign({}, b.last, a.last);
    if (!o.name && b.name) o.name = b.name;
    o.updated = Math.max(a.updated || 0, b.updated || 0);
    return o;
  }

  return {
    onChange: (f) => listeners.push(f),
    raw: () => s,
    absorb(remote) { s = merge(s, remote || {}); init(); save(false); },
    isDone: (id) => !!s.done[id],
    markDone(id) { if (!s.done[id]) { s.done[id] = Date.now(); save(); return true; } return false; },
    quizScore: (id) => s.quiz[id],
    setQuiz(id, sc) { s.quiz[id] = Math.max(sc, s.quiz[id] || 0); save(); },
    act(id, i) { (s.acts[id] = s.acts[id] || {})[i] = 1; save(); return Object.keys(s.acts[id]).length; },
    visit(c, id) { s.last[c.id] = id; s.started[c.id] = s.started[c.id] || Date.now(); save(); },
    last: (cid) => s.last[cid],
    started: (cid) => !!s.started[cid],
    pct(c) { return c.items.length ? Math.round((c.items.filter((i) => s.done[i.id]).length / c.items.length) * 100) : 0; },
    moduleDone: (m) => m.items.filter((i) => s.done[i.id]).length,
    completedAt(c) { const t = c.items.map((i) => s.done[i.id]).filter(Boolean); return t.length === c.items.length ? Math.max(...t) : 0; },

    /* notes and bookmarks */
    notes: (filter) => Object.values(s.notes).filter((n) => !filter || Object.entries(filter).every(([k, v]) => n[k] === v)).sort((a, b) => (a.t ?? 0) - (b.t ?? 0) || a.at - b.at),
    addNote(n) { const id = 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); s.notes[id] = Object.assign({ id, at: Date.now() }, n); save(); return id; },
    delNote(id) { delete s.notes[id]; s.notesDel[id] = Date.now(); save(); },
    isBm: (id) => !!s.bm[id],
    toggleBm(id) { if (s.bm[id]) { delete s.bm[id]; s.bmDel[id] = Date.now(); } else { s.bm[id] = Date.now(); delete s.bmDel[id]; } save(); return !!s.bm[id]; },
    bookmarks: () => Object.entries(s.bm).sort((a, b) => b[1] - a[1]).map(([id]) => id),

    /* spaced review: quiz questions come back 1, 3, 7, 16 and 35 days after you get them right */
    enroll(keys) { let n = 0; keys.forEach((k) => { if (!s.review[k]) { s.review[k] = { box: 0, due: Date.now(), at: Date.now() }; n++; } }); if (n) save(); },
    due: () => Object.entries(s.review).filter(([, r]) => r.due <= Date.now()).map(([k]) => k),
    reviewCount: () => Object.keys(s.review).length,
    grade(k, ok) {
      const r = s.review[k] || { box: 0 };
      const box = ok ? Math.min(r.box + 1, BOXES.length) : 0;
      s.review[k] = { box, due: Date.now() + (ok ? BOXES[box - 1] * DAY : 10 * 60000), at: Date.now() };
      save();
    },
    reviewStats() { const v = Object.values(s.review); return { total: v.length, learned: v.filter((r) => r.box >= 3).length }; },

    prefs: () => s.prefs,
    setPref(k, v) { s.prefs[k] = v; save(false); },
    name: () => s.name || '',
    setName(n) { s.name = n; save(); },
    export: () => btoa(unescape(encodeURIComponent(JSON.stringify(s)))),
    import(code) { const d = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); if (!d.done) throw new Error('bad'); s = merge(s, d); init(); save(); },
    reset() { s = { prefs: s.prefs }; init(); save(); },
  };
})();
