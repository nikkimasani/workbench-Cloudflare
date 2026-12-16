window.App = (function () {
  const { md, esc } = Player;
  const main = document.getElementById('main');
  const C = () => window.COURSES || [];
  const course = (id) => C().find((c) => c.id === id);
  let player = null;
  let CLIPS = {};
  fetch('media/clips.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).then((j) => { CLIPS = j || {}; if (Object.keys(CLIPS).length) route(); }).catch(() => {});
  const STEPS = [['watch', 'Watch'], ['read', 'Notes'], ['practice', 'Practice'], ['check', 'Quiz'], ['apply', 'Use it at work']];

  function toast(t) { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2400); }
  function nav(which) { document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === which)); }
  const mins = (c) => c.lessons.reduce((t, l) => t + (l.minutes || 20), 0);
  const ring = (p) => `<div class="ring" style="--p:${p}" aria-label="${p}% complete"><i>${p}%</i></div>`;

  function home() {
    nav('home');
    main.innerHTML = `
      <section class="hero"><div class="wrap">
        <h1>Learn AI by doing the work.</h1>
        <p>Short narrated lessons, hands-on practice and an assignment you finish with your own real work. Free, no account, and it works on your phone.</p>
        <span class="tape" aria-hidden="true"></span>
      </div></section>
      <div class="wrap">
        <div class="how" aria-label="What each lesson includes">
          <div><b>Watch</b><span>A narrated, captioned video of about 3 minutes</span></div>
          <div><b>Notes</b><span>The ideas in writing, to come back to</span></div>
          <div><b>Practice</b><span>Two activities with instant feedback</span></div>
          <div><b>Quiz</b><span>Three questions to lock it in</span></div>
          <div><b>Use it at work</b><span>A real task, with a prompt to start</span></div>
        </div>
        <section class="shelf"><h2>Courses</h2>
          ${C().map((c) => `<a class="course-row" href="#/c/${c.id}">
            <div class="swatch" style="background:${c.color}">${esc(c.mark)}</div>
            <div><h3>${esc(c.title)}</h3><p>${esc(c.short)}</p><div class="meta">${c.lessons.length} lessons · about ${Math.round(mins(c) / 5) * 5} minutes · ${esc(c.level)}</div></div>
            ${Store.coursePct(c) ? ring(Store.coursePct(c)) : '<span class="go">Start</span>'}
          </a>`).join('')}
        </section>
      </div>`;
  }

  function nextLesson(c) { return c.lessons.find((l) => !Store.lessonDone(l)) || c.lessons[0]; }

  function coursePage(id) {
    const c = course(id); if (!c) return home();
    nav('home');
    const pct = Store.coursePct(c), nl = nextLesson(c);
    main.innerHTML = `<div class="wrap"><header class="course-head">
      <a class="back" href="#/">← All courses</a>
      <h1>${esc(c.title)}</h1>
      <p class="lede">${md(c.lede)}</p>
      <h2 style="font-size:20px;margin-top:26px">You'll be able to</h2>
      <ul class="outcomes">${c.outcomes.map((o) => `<li>${md(o)}</li>`).join('')}</ul>
      <div style="display:flex;gap:14px;align-items:center;margin-top:26px;flex-wrap:wrap">
        <a class="go" href="#/l/${c.id}/${nl.id}/watch">${pct ? (pct === 100 ? 'Review the course' : 'Continue: ' + esc(nl.title)) : 'Start lesson 1'}</a>
        ${pct ? ring(pct) : ''}
      </div></header>
      ${CLIPS[c.id] ? `<div class="clip" style="max-width:820px;margin-bottom:20px"><video src="${esc(CLIPS[c.id])}" controls playsinline preload="metadata"></video></div>` : ''}
      <ol class="lessons">${c.lessons.map((l, i) => {
        const d = Store.lessonDone(l), s = Store.lessonStarted(l);
        return `<li><a href="#/l/${c.id}/${l.id}/watch"><span class="n">${i + 1}</span><div><h3>${esc(l.title)}</h3><p>${esc(l.summary)} · ${l.minutes} min</p></div><span class="state ${d ? 'done' : s ? 'part' : ''}">${d ? 'Done' : s ? 'In progress' : 'Not started'}</span></a></li>`;
      }).join('')}</ol>
      <div class="cert-cta"><div><b style="font-family:var(--display);font-size:20px">Certificate</b><p style="margin:4px 0 0;color:var(--muted)">Finish every lesson's video, practice and quiz to unlock it.</p></div>
        <a class="go ${pct === 100 ? 'tapeb' : 'alt'}" href="#/cert/${c.id}" ${pct === 100 ? '' : 'aria-disabled="true"'}>${pct === 100 ? 'Get your certificate' : pct + '% complete'}</a></div>
    </div>`;
  }

  function lessonPage(cid, lid, step) {
    const c = course(cid); if (!c) return home();
    const li = c.lessons.findIndex((l) => l.id === lid); if (li < 0) return coursePage(cid);
    const l = c.lessons[li];
    step = STEPS.find((s) => s[0] === step) ? step : 'watch';
    nav('home');
    const parts = Store.lessonParts(l);
    const doneMap = { watch: parts.watched, read: parts.read, practice: parts.practice, check: parts.quiz, apply: parts.applied };
    main.innerHTML = `<div class="wrap"><div class="lesson-top">
      <a class="back" href="#/c/${c.id}">← ${esc(c.title)}</a>
      <div class="crumb">Lesson ${li + 1} of ${c.lessons.length}</div>
      <h1>${esc(l.title)}</h1>
      <nav class="steps" aria-label="Lesson steps">${STEPS.map(([k, t]) => `<button data-step="${k}" class="${k === step ? 'on' : ''} ${doneMap[k] ? 'done' : ''}" ${k === step ? 'aria-current="step"' : ''}><span class="tick">${doneMap[k] ? '✓' : ''}</span>${t}</button>`).join('')}</nav>
    </div><div class="panel"></div></div>`;
    main.querySelectorAll('[data-step]').forEach((b) => (b.onclick = () => go(`#/l/${cid}/${lid}/${b.dataset.step}`)));
    const panel = main.querySelector('.panel');
    const si = STEPS.findIndex((s) => s[0] === step);
    const foot = (beforeNext) => {
      const f = document.createElement('div'); f.className = 'panel-foot';
      const prev = si > 0 ? `#/l/${cid}/${lid}/${STEPS[si - 1][0]}` : li > 0 ? `#/l/${cid}/${c.lessons[li - 1].id}/apply` : `#/c/${cid}`;
      const next = si < STEPS.length - 1 ? `#/l/${cid}/${lid}/${STEPS[si + 1][0]}` : li < c.lessons.length - 1 ? `#/l/${cid}/${c.lessons[li + 1].id}/watch` : `#/c/${cid}`;
      const nextLabel = si < STEPS.length - 1 ? 'Next: ' + STEPS[si + 1][1] : li < c.lessons.length - 1 ? 'Next lesson' : 'Back to course';
      f.innerHTML = `<a class="go alt" href="${prev}">Back</a><a class="go" href="${next}">${nextLabel}</a>`;
      f.querySelector('.go:not(.alt)').addEventListener('click', () => beforeNext && beforeNext());
      panel.append(f);
    };

    if (step === 'watch') {
      const box = document.createElement('div'); box.style.maxWidth = '960px'; panel.append(box);
      player = Player.create(box, l.video, { onEnd: () => { Store.set(l.id, { watched: true }); toast('Video complete'); markStep('watch'); } });
      if (CLIPS[l.id]) panel.insertAdjacentHTML('beforeend', `<div class="extras clip"><h3>Clip</h3><video src="${esc(CLIPS[l.id])}" controls playsinline preload="metadata"></video></div>`);
      if (l.watch && l.watch.length) {
        const ex = document.createElement('div'); ex.className = 'extras';
        ex.innerHTML = `<h3>Go deeper</h3><p style="color:var(--muted);font-size:15px">Hand-picked videos from other teachers. They load from YouTube only when you open them.</p>` + l.watch.map((w) => `<div class="yt"><div class="yth"><div><b>${esc(w.title)}</b><small>${esc(w.by)} · ${esc(w.length)}</small></div><button class="go alt" data-yt="${esc(w.yt)}">Watch</button></div></div>`).join('');
        ex.querySelectorAll('[data-yt]').forEach((b) => (b.onclick = () => { const card = b.closest('.yt'); b.remove(); card.insertAdjacentHTML('beforeend', `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?rel=0&modestbranding=1&playsinline=1&autoplay=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`); }));
        panel.append(ex);
      }
      const skip = document.createElement('p'); skip.style.cssText = 'font-size:14px;color:var(--muted);margin-top:18px';
      skip.innerHTML = 'Rather read? <button class="linkbtn" style="all:unset;cursor:pointer;text-decoration:underline">Mark the video as watched</button> and use the notes.';
      skip.querySelector('button').onclick = () => { Store.set(l.id, { watched: true }); markStep('watch'); toast('Marked as watched'); };
      panel.append(skip);
      foot();
    }
    if (step === 'read') {
      const art = document.createElement('article'); art.className = 'prose'; art.innerHTML = l.notes; panel.append(art);
      foot(() => Store.set(l.id, { read: true }));
    }
    if (step === 'practice') {
      l.activities.forEach((a, i) => {
        a.id = a.id || l.id + '-' + i;
        panel.append(Activities.render(a, (f) => { Store.act(l.id, i, true); if (Store.lessonParts(l).practice) markStep('practice'); }));
      });
      foot();
    }
    if (step === 'check') { quiz(panel, l); foot(); }
    if (step === 'apply') { apply(panel, l, c); foot(); }
    function markStep(k) { const b = main.querySelector(`[data-step="${k}"]`); if (b) { b.classList.add('done'); b.querySelector('.tick').textContent = '✓'; } if (Store.lessonDone(l)) toast('Lesson complete'); }
  }

  function quiz(panel, l) {
    const prev = Store.get(l.id).quiz;
    const box = document.createElement('div'); box.style.maxWidth = '820px';
    const picks = {};
    box.innerHTML = `<p style="color:var(--muted)">Answer all ${l.quiz.length}. You need ${Math.ceil(l.quiz.length * 0.67)} right to complete the lesson.${prev != null ? ` Last score: ${prev} of ${l.quiz.length}.` : ''}</p>` +
      l.quiz.map((q, i) => `<div class="quizq"><h3>${i + 1}. ${md(q.q)}</h3><div class="opts">${q.options.map((o, j) => `<button class="opt" data-q="${i}" data-o="${j}">${md(o)}</button>`).join('')}</div><div class="qwhy"></div></div>`).join('') +
      `<div class="actfoot"><button class="go sub">Submit answers</button></div><div class="res"></div>`;
    let locked = false;
    box.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => { if (locked) return; picks[b.dataset.q] = +b.dataset.o; box.querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach((x) => x.classList.toggle('sel', x === b)); }));
    box.querySelector('.sub').onclick = (e) => {
      if (Object.keys(picks).length < l.quiz.length) return toast('Answer every question first');
      locked = true; let score = 0;
      l.quiz.forEach((q, i) => {
        const ok = picks[i] === q.answer; if (ok) score++;
        box.querySelectorAll(`[data-q="${i}"]`).forEach((x, j) => { if (j === q.answer) x.classList.add('right'); else if (j === picks[i]) x.classList.add('wrong'); });
        box.querySelectorAll('.qwhy')[i].innerHTML = `<div class="feed ${ok ? 'ok' : 'no'}">${md(q.why)}</div>`;
      });
      Store.set(l.id, { quiz: Math.max(score, prev || 0) });
      const pass = score >= Math.ceil(l.quiz.length * 0.67);
      e.target.textContent = 'Retake';
      e.target.onclick = () => lessonPage(...location.hash.slice(4).split('/'));
      locked = true;
      box.querySelector('.res').innerHTML = `<div class="result"><h3>${score} of ${l.quiz.length}</h3><p style="margin:0">${pass ? 'Passed. On to using it for real.' : 'Not quite. Read the explanations above, then retake.'}</p></div>`;
      if (pass) { const b = main.querySelector('[data-step="check"]'); b.classList.add('done'); b.querySelector('.tick').textContent = '✓'; if (Store.lessonDone(l)) toast('Lesson complete'); }
    };
    panel.append(box);
  }

  function apply(panel, l, c) {
    const a = l.apply;
    const box = document.createElement('section'); box.className = 'act apply';
    const done = Store.get(l.id).applied;
    box.innerHTML = `<div class="kind">Assignment</div><h3>${md(a.title)}</h3><p class="ask">${md(a.why)}</p>
      <ol class="steps-list">${a.steps.map((s) => `<li>${md(s)}</li>`).join('')}</ol>
      ${a.prompt ? `<b style="display:block;margin-top:14px">Starter prompt</b><div class="code" style="margin-top:8px">${esc(a.prompt)}</div><div class="copyrow"><button class="go tapeb cp">Copy prompt</button><a class="go alt" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a></div>` : ''}
      <b style="display:block;margin-top:20px">Done when</b>
      <ul class="checks">${a.doneWhen.map((d, i) => `<li><label><input type="checkbox" ${done ? 'checked' : ''} data-d="${i}"> <span>${md(d)}</span></label></li>`).join('')}</ul>
      <div class="actfoot"><button class="go fin">${done ? 'Completed' : 'Mark assignment complete'}</button></div>`;
    const cp = box.querySelector('.cp'); if (cp) cp.onclick = () => Activities.copy(a.prompt);
    box.querySelector('.fin').onclick = (e) => {
      const all = [...box.querySelectorAll('[data-d]')].every((x) => x.checked);
      if (!all) return toast('Tick each item when it is true');
      Store.set(l.id, { applied: true }); e.target.textContent = 'Completed';
      const b = main.querySelector('[data-step="apply"]'); b.classList.add('done'); b.querySelector('.tick').textContent = '✓';
      toast('Assignment complete');
    };
    panel.append(box);
  }

  function progressPage() {
    nav('progress');
    main.innerHTML = `<div class="wrap"><header class="course-head"><h1>My progress</h1>
      <p class="lede">Progress is saved in this browser. To continue on another device, copy your progress code here and paste it there.</p></header>
      <div class="pgrid">${C().map((c) => { const p = Store.coursePct(c); const n = c.lessons.filter(Store.lessonDone).length; return `<a class="pcard" href="#/c/${c.id}" style="text-decoration:none">${ring(p)}<div><h3>${esc(c.title)}</h3><p>${n} of ${c.lessons.length} lessons complete${p === 100 ? ' · certificate ready' : ''}</p></div></a>`; }).join('')}</div>
      <h2 style="font-size:24px;margin:36px 0 10px">Move your progress</h2>
      <p style="color:var(--muted);max-width:60ch">Copy your code here, then paste it into Workbench on your other device.</p>
      <div class="actfoot"><button class="go ex">Copy my progress code</button><button class="go alt rs">Start over</button></div>
      <label for="pcode" style="display:block;margin-top:20px;font-weight:700">Paste a progress code</label>
      <textarea id="pcode" style="min-height:90px;max-width:640px;margin-top:8px" placeholder="Paste the code from your other device"></textarea>
      <div class="actfoot"><button class="go im">Restore progress</button></div>
    </div>`;
    main.querySelector('.ex').onclick = () => Activities.copy(Store.export());
    main.querySelector('.im').onclick = () => { const code = main.querySelector('#pcode').value; if (!code.trim()) return toast('Paste a code first'); try { Store.import(code); toast('Progress restored'); progressPage(); } catch (e) { toast('That code did not work. Copy it again and paste the whole thing.'); } };
    const rs = main.querySelector('.rs'); let armed = false;
    rs.onclick = () => { if (!armed) { armed = true; rs.textContent = 'Tap again to clear all progress'; setTimeout(() => { armed = false; rs.textContent = 'Start over'; }, 4000); return; } Store.reset(); toast('Progress cleared'); progressPage(); };
  }

  function certPage(cid) {
    const c = course(cid); if (!c) return home();
    nav('progress');
    if (Store.coursePct(c) < 100) {
      main.innerHTML = `<div class="wrap"><header class="course-head"><a class="back" href="#/c/${c.id}">← ${esc(c.title)}</a><h1>Almost there</h1><p class="lede">Finish the video, practice and quiz in every lesson to unlock this certificate. You're ${Store.coursePct(c)}% through.</p><a class="go" href="#/l/${c.id}/${nextLesson(c).id}/watch">Continue: ${esc(nextLesson(c).title)}</a></header></div>`;
      return;
    }
    const d = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    main.innerHTML = `<div class="wrap"><a class="back noprint" href="#/c/${c.id}" style="margin-top:24px">← ${esc(c.title)}</a>
      <div class="namebox"><input value="${esc(Store.name())}" placeholder="Your name as it should appear" aria-label="Your name"><button class="go pr">Print or save as PDF</button></div>
      <div class="cert"><div class="brandline"><svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><rect x="2" y="6" width="28" height="20" rx="3" fill="#24453F"/><path d="M6 26V12M11 26v-6M16 26V12M21 26v-6M26 26V12" stroke="#F2C230" stroke-width="2"/></svg>Workbench</div>
        <div class="small">This certifies that</div><div class="who">${esc(Store.name() || 'Your name')}</div>
        <div class="small">completed every lesson, practice set and quiz in</div><div class="what">${esc(c.title)}</div>
        <div class="small">${c.lessons.length} lessons · ${d}</div></div></div>`;
    main.querySelector('.pr').onclick = () => { try { window.print(); } catch (e) { toast('Printing is blocked here. Open the app in your browser to print.'); } };
    const inp = main.querySelector('input');
    inp.oninput = () => { Store.setName(inp.value); main.querySelector('.who').textContent = inp.value || 'Your name'; };
  }

  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function route() {
    if (player) { player.destroy(); player = null; }
    const p = location.hash.replace(/^#\/?/, '').split('/');
    if (p[0] === 'c') coursePage(p[1]);
    else if (p[0] === 'l') lessonPage(p[1], p[2], p[3]);
    else if (p[0] === 'progress') progressPage();
    else if (p[0] === 'cert') certPage(p[1]);
    else home();
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', () => window.speechSynthesis && speechSynthesis.cancel());
  document.addEventListener('DOMContentLoaded', route);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  return { toast, route };
})();
