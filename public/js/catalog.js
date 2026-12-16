/* Builds the course → module → item structure from the base lessons (COURSES) and the deeper material (COURSE_PLUS). */
window.Catalog = (function () {
  const words = (html) => String(html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const narrWords = (v) => v.scenes.reduce((t, s) => t + s.say.split(/\s+/).length, 0);
  const LEVEL = { 'ai-at-work': ['Beginner', 'No technical background needed'], 'vibe-coding': ['Beginner', 'No coding background needed'], 'ai-marketing': ['Intermediate', 'Some marketing experience helps'] };
  const COLORS = { 'ai-at-work': '#145A4A', 'vibe-coding': '#2B4C8C', 'ai-marketing': '#A4462A' };

  const courses = (window.COURSES || []).map((base) => {
    const plus = (window.COURSE_PLUS || {})[base.id];
    if (!plus) return null;
    const c = {
      id: base.id, title: base.title, short: base.short, level: base.level, outcomes: base.outcomes,
      color: COLORS[base.id] || '#145A4A', lvl: (LEVEL[base.id] || ['Beginner', ''])[0], lvlNote: (LEVEL[base.id] || ['', ''])[1], subtitle: plus.subtitle, hours: plus.hours, about: plus.about,
      skills: plus.skills, prereqs: plus.prereqs, case: plus.case, project: plus.project, modules: [], items: [],
    };
    base.lessons.forEach((L, mi) => {
      const P = plus.modules[L.id];
      const mid = L.id, pre = `${c.id}/${mid}/`;
      const m = { id: mid, n: mi + 1, title: P.title, objectives: P.objectives, items: [] };
      const vids = (mi === 0 ? [plus.welcome] : []).concat(P.videos);
      vids.forEach((v) => m.items.push({ type: 'video', id: pre + 'v-' + v.id, title: v.title, media: `${c.id}--${v.id}`, video: v, minutes: Math.max(1, Math.round(narrWords(v) / 150 + v.scenes.length * 0.05)) }));
      const extra = (L.watch || []).length ? `<h2>Additional resources</h2><ul>${L.watch.map((w) => `<li><a href="https://www.youtube.com/watch?v=${w.yt}" target="_blank" rel="noopener">${w.title}</a> (${w.by}, ${w.length} video)</li>`).join('')}</ul>` : '';
      m.items.push({ type: 'reading', id: pre + 'reading', title: 'Reading: ' + L.title, html: L.notes + (P.caseNote || '') + extra, minutes: Math.max(4, Math.round(words(L.notes + (P.caseNote || '')) / 200)) });
      m.items.push({ type: 'practice', id: pre + 'practice', title: 'Practice: apply the ideas', activities: L.activities, minutes: 12 });
      m.items.push({ type: 'quiz', id: pre + 'quiz', title: 'Graded quiz: ' + P.title, questions: L.quiz.concat(P.quizExtra || []), minutes: 10, pass: 0.8 });
      m.items.push({ type: 'assignment', id: pre + 'assignment', title: 'Assignment: ' + L.apply.title, apply: L.apply, minutes: 30 });
      if (mi === base.lessons.length - 1 && plus.project) m.items.push({ type: 'project', id: `${c.id}/project`, title: plus.project.title, project: plus.project, minutes: plus.project.minutes });
      m.items.forEach((it) => { it.module = m; it.course = c; c.items.push(it); });
      c.modules.push(m);
    });
    return c;
  }).filter(Boolean);

  const byId = (id) => courses.find((c) => c.id === id);
  const item = (c, id) => c.items.find((i) => i.id === id);
  const TYPE = { video: 'Video', reading: 'Reading', practice: 'Practice', quiz: 'Graded quiz', assignment: 'Assignment', project: 'Final project' };
  const count = (list, t) => list.filter((i) => i.type === t).length;
  function summary(list) {
    const parts = [];
    const v = count(list, 'video'), r = count(list, 'reading'), q = count(list, 'quiz'), a = count(list, 'assignment') + count(list, 'project'), p = count(list, 'practice');
    if (v) parts.push(`${v} video${v > 1 ? 's' : ''}`);
    if (r) parts.push(`${r} reading${r > 1 ? 's' : ''}`);
    if (p) parts.push(`${p} practice set${p > 1 ? 's' : ''}`);
    if (q) parts.push(`${q} quiz${q > 1 ? 'zes' : ''}`);
    if (a) parts.push(`${a} assignment${a > 1 ? 's' : ''}`);
    return parts.join(', ');
  }
  function cover(c, w = 480, h = 300) {
    const k = c.color, light = '#ffffff';
    const id = c.id;
    let art = '';
    if (id === 'ai-at-work') {
      for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) {
        const x = 250 + q * 40, y = 50 + r * 52, on = (r * 6 + q) % 7 === 3 || (r === 2 && q === 4);
        art += `<circle cx="${x}" cy="${y}" r="15" fill="${on ? '#F2C230' : 'none'}" stroke="${light}" stroke-opacity="${on ? 0 : 0.45}" stroke-width="2"/>`;
      }
      art += `<path d="M40 230 C 120 230, 150 120, 230 120" stroke="${light}" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
    } else if (id === 'vibe-coding') {
      art += `<rect x="230" y="40" width="210" height="150" rx="12" fill="none" stroke="${light}" stroke-opacity=".5" stroke-width="2"/><path d="M230 70h210" stroke="${light}" stroke-opacity=".5" stroke-width="2"/>`;
      [0, 1, 2].forEach((i) => (art += `<circle cx="${248 + i * 14}" cy="55" r="4" fill="${light}" fill-opacity=".6"/>`));
      [[260, 95, 120], [280, 115, 90], [280, 135, 130], [260, 155, 70]].forEach(([x, y, l], i) => (art += `<rect x="${x}" y="${y}" width="${l}" height="8" rx="4" fill="${i === 2 ? '#F2C230' : light}" fill-opacity="${i === 2 ? 1 : 0.55}"/>`));
      art += `<path d="M70 120 l-26 26 l26 26 M150 120 l26 26 l-26 26" stroke="${light}" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else {
      [60, 95, 80, 130, 115, 170].forEach((v, i) => (art += `<rect x="${250 + i * 32}" y="${220 - v}" width="20" height="${v}" rx="3" fill="${i === 5 ? '#F2C230' : light}" fill-opacity="${i === 5 ? 1 : 0.5}"/>`));
      art += `<path d="M40 210 Q 120 90 200 150" stroke="${light}" stroke-opacity=".5" stroke-width="2" fill="none"/><circle cx="200" cy="150" r="6" fill="#F2C230"/>`;
    }
    return `<svg viewBox="0 0 480 300" width="${w}" height="${h}" role="img" aria-label="" preserveAspectRatio="xMidYMid slice"><rect width="480" height="300" fill="${k}"/>${art}</svg>`;
  }
  return { courses, byId, item, TYPE, summary, cover };
})();
