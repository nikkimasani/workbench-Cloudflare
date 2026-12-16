/* Progress lives in this browser (localStorage). Export/import lets people move it between devices. */
window.Store = (function () {
  const KEY = 'workbench.v1';
  let s;
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { s = {}; }
  s.lessons = s.lessons || {};
  s.prefs = s.prefs || { speed: 1, voice: '', narrate: true };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const L = (id) => (s.lessons[id] = s.lessons[id] || { watched: false, read: false, acts: {}, quiz: null, applied: false });

  function lessonParts(lesson) {
    const r = s.lessons[lesson.id] || {};
    const acts = lesson.activities.length;
    const actsDone = Object.keys(r.acts || {}).filter((k) => r.acts[k]).length;
    const quizOk = r.quiz != null && r.quiz >= Math.ceil(lesson.quiz.length * 0.67);
    return { watched: !!r.watched, read: !!r.read, practice: actsDone >= acts, quiz: quizOk, applied: !!r.applied, actsDone, acts };
  }
  function lessonDone(lesson) {
    const p = lessonParts(lesson);
    return p.watched && p.practice && p.quiz;
  }
  function lessonStarted(lesson) {
    const p = lessonParts(lesson);
    return p.watched || p.read || p.actsDone > 0 || (s.lessons[lesson.id] || {}).quiz != null;
  }
  function coursePct(course) {
    const n = course.lessons.length;
    return n ? Math.round((course.lessons.filter(lessonDone).length / n) * 100) : 0;
  }
  return {
    get: (id) => L(id),
    set(id, patch) { Object.assign(L(id), patch); save(); },
    act(id, i, ok) { L(id).acts[i] = !!ok; save(); },
    prefs: () => s.prefs,
    setPref(k, v) { s.prefs[k] = v; save(); },
    name: () => s.name || '',
    setName(n) { s.name = n; save(); },
    lessonParts, lessonDone, lessonStarted, coursePct,
    export: () => btoa(unescape(encodeURIComponent(JSON.stringify(s)))),
    import(code) { const d = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); if (!d.lessons) throw new Error('bad'); s = d; save(); },
    reset() { s = { lessons: {}, prefs: s.prefs }; save(); },
  };
})();
