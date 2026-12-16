window.App = (function () {
  const { md, esc } = Player;
  const main = document.getElementById('main');
  const C = Catalog.courses;
  let player = null, routeId = 0, cleanup = null;

  const ICON = {
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z" fill="currentColor" stroke="none"/></svg>',
    reading: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5.5C6.5 4.3 9.5 4.3 12 6c2.5-1.7 5.5-1.7 8-.5V19c-2.5-1.2-5.5-1.2-8 .5-2.5-1.7-5.5-1.7-8-.5z"/><path d="M12 6v13.5"/></svg>',
    practice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l2.6 2.5L16 9.5"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
    assignment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"/><path d="M14 4v5h5M9 14h6M9 17h4"/></svg>',
    project: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5l4 4L18 8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  };

  function toast(t) { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2600); }
  function nav(w) { document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === w)); document.body.dataset.view = w; }
  const bar = (p) => `<div class="pbar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
  const hrs = (c) => `About ${c.hours} hours`;
  const nextItem = (c) => c.items.find((i) => !Store.isDone(i.id)) || c.items[0];
  const resumeItem = (c) => Catalog.item(c, Store.last(c.id)) || nextItem(c);

  /* ---------- home ---------- */
  function home() {
    nav('home');
    main.innerHTML = `
      <section class="hero"><div class="wrap hero-in">
        <div class="hero-tx">
          <h1>Practical AI skills for the work you already do</h1>
          <p>Three free courses taught through short video lessons, real case studies, practice with instant feedback and projects you complete on your own work.</p>
          <div class="hero-cta"><a class="btn" href="#/course/${C[0].id}">Start with AI at work</a><a class="btn ghost" href="#courses">See all courses</a></div>
          <ul class="hero-facts"><li><b>${C.length}</b> courses</li><li><b>${C.reduce((t, c) => t + c.items.filter((i) => i.type === 'video').length, 0)}</b> video lessons</li><li><b>Free</b>, no account needed</li></ul>
        </div>
        <div class="hero-art" aria-hidden="true">${C.map((c, i) => `<div class="ha ha${i}">${Catalog.cover(c)}</div>`).join('')}</div>
      </div></section>
      <section class="wrap sec" id="courses">
        <h2 class="sec-h">Courses</h2>
        <div class="cards">${C.map(card).join('')}</div>
      </section>
      <section class="band"><div class="wrap sec">
        <h2 class="sec-h">How each course works</h2>
        <div class="how">
          ${[['video', 'Watch', 'Narrated lessons of 2–4 minutes with captions and a full transcript.'], ['reading', 'Read', 'Module notes and a running case study about a real-world team.'], ['practice', 'Practice', 'Hands-on activities with feedback on every answer.'], ['quiz', 'Check', 'A graded quiz per module. Pass with 80% or retake it.'], ['project', 'Apply', 'Assignments and a final project done on your own work.']].map(([k, t, d]) => `<div><span class="hi">${ICON[k]}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
        </div>
      </div></section>
      <footer class="foot"><div class="wrap">Workbench · Free practical AI courses. Case studies use fictional companies based on common situations.</div></footer>`;
  }
  function card(c) {
    const p = Store.pct(c), started = Store.started(c.id);
    return `<a class="card" href="#/course/${c.id}">
      <div class="card-img">${Catalog.cover(c)}</div>
      <div class="card-b"><small>Workbench</small><h3>${esc(c.title)}</h3><p>${esc(c.short)}</p>
      <div class="card-meta">${esc(c.lvl)} · ${hrs(c)} · ${c.modules.length} modules</div>
      ${started ? `${bar(p)}<div class="card-meta">${p}% complete</div>` : ''}</div></a>`;
  }

  /* ---------- course page ---------- */
  function coursePage(id) {
    const c = Catalog.byId(id); if (!c) return home();
    nav('home');
    const started = Store.started(c.id), p = Store.pct(c);
    const startHref = `#/learn/${c.id}/${encodeURIComponent((started ? resumeItem(c) : c.items[0]).id)}`;
    main.innerHTML = `
      <div class="crumbs wrap"><a href="#/">Courses</a> <span>/</span> ${esc(c.title)}</div>
      <section class="chero" style="--c:${c.color}"><div class="wrap chero-in">
        <div>
          <h1>${esc(c.title)}</h1>
          <p class="sub">${esc(c.subtitle)}</p>
          <p class="by">Taught by the <b>Workbench team</b></p>
          <div class="hero-cta"><a class="btn" href="${startHref}">${started ? (p === 100 ? 'Review course' : 'Resume course') : 'Start course'}</a><a class="btn ghost" href="#/listen/${c.id}">Listen to the lessons</a><span class="free">Free · No account needed</span></div>
          ${started ? `<div class="cprog">${bar(p)}<span>${p}% complete</span></div>` : ''}
        </div>
        <div class="chero-art">${Catalog.cover(c)}</div>
      </div></section>
      <div class="wrap facts">
        <div><b>${c.modules.length} modules</b><span>${Catalog.summary(c.items)}</span></div>
        <div><b>${esc(c.lvl)} level</b><span>${esc(c.lvlNote)}</span></div>
        <div><b>${hrs(c)}</b><span>Learn at your own pace</span></div>
        <div><b>Certificate</b><span>Earned when you finish every item</span></div>
      </div>
      <nav class="wrap ctabs" aria-label="Course sections"><a href="#about" data-jump>About</a><a href="#outcomes" data-jump>Outcomes</a><a href="#modules" data-jump>Modules</a><a href="#case" data-jump>Case study</a><a href="#certificate" data-jump>Certificate</a></nav>
      <div class="wrap cbody">
        <section id="about" class="csec"><h2>About this course</h2><div class="prose">${c.about}</div>
          <h3>Skills you’ll gain</h3><ul class="chips">${c.skills.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          <h3>Before you start</h3><p class="prose">${esc(c.prereqs)}</p></section>
        <section id="outcomes" class="csec"><h2>What you’ll learn</h2><ul class="learn">${c.outcomes.map((o) => `<li>${ICON.check}<span>${md(o)}</span></li>`).join('')}</ul></section>
        <section id="modules" class="csec"><h2>There are ${c.modules.length} modules in this course</h2>
          <div class="mods">${c.modules.map((m) => {
            const mins = m.items.reduce((t, i) => t + i.minutes, 0), d = Store.moduleDone(m);
            return `<details class="mod" ${m.n === 1 ? 'open' : ''}><summary><div><span class="mn">Module ${m.n}</span><h3>${esc(m.title)}</h3><span class="mm">${Catalog.summary(m.items)} · about ${Math.round(mins / 5) * 5} min${d ? ` · ${d} of ${m.items.length} done` : ''}</span></div><span class="chev" aria-hidden="true"></span></summary>
              <div class="mod-b"><h4>Learning objectives</h4><ul class="obj">${m.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
              <ol class="mitems">${m.items.map((it) => `<li><a href="#/learn/${c.id}/${encodeURIComponent(it.id)}"><span class="ii">${Store.isDone(it.id) ? `<span class="ok">${ICON.check}</span>` : ICON[it.type]}</span><span class="it">${esc(it.title)}</span><span class="im">${Catalog.TYPE[it.type]} · ${it.minutes} min</span></a></li>`).join('')}</ol></div></details>`;
          }).join('')}</div></section>
        <section id="case" class="csec"><h2>Case study: ${esc(c.case.name)}</h2><div class="casebox"><div class="cb-who"><span class="av" style="background:${c.color}">${esc(c.case.person.split(/\s+/).map((w) => w[0]).slice(0, 2).join(''))}</span><div><b>${esc(c.case.person.split(',')[0])}</b><small>${esc(c.case.person.split(',').slice(1).join(',').trim())}</small></div></div><div class="prose">${c.case.html}</div></div></section>
        <section id="certificate" class="csec"><h2>Earn a certificate</h2><div class="certrow"><div class="prose"><p>Complete every video, reading, practice set, graded quiz, assignment and the final project to earn a certificate of completion with your name and the date. You can print it or save it as a PDF.</p></div><div class="mini-cert"><span>Workbench</span><b>Certificate of completion</b><i>${esc(c.title)}</i></div></div></section>
        <section class="csec"><h2>Instructor</h2><div class="instr"><span class="av" style="background:var(--ink)">W</span><div><b>The Workbench team</b><p>Workbench courses are written and reviewed by practitioners who use AI tools in operations, software and marketing work every day. Lessons are narrated, updated as tools change, and built around real workflows rather than demos.</p></div></div></section>
      </div>
      <footer class="foot"><div class="wrap">Case study companies and people are fictional, based on common situations.</div></footer>`;
    main.querySelectorAll('[data-jump]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); const t = main.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  }

  /* ---------- learning view ---------- */
  function learn(cid, iid) {
    const c = Catalog.byId(cid); if (!c) return home();
    const it = Catalog.item(c, iid) || c.items[0];
    nav('learn'); Store.visit(c, it.id);
    const idx = c.items.indexOf(it), prev = c.items[idx - 1], next = c.items[idx + 1];
    const href = (i) => `#/learn/${c.id}/${encodeURIComponent(i.id)}`;
    main.innerHTML = `
      <div class="lv" style="--c:${c.color}">
        <aside class="side" aria-label="Course outline">
          <div class="side-h"><a href="#/course/${c.id}" class="side-t">${esc(c.title)}</a><button class="iconbtn side-x" aria-label="Close outline">${ICON.close}</button></div>
          <div class="side-p">${bar(Store.pct(c))}<span>${Store.pct(c)}% complete</span></div>
          <nav class="outline">${c.modules.map((m) => `<details ${m === it.module ? 'open' : ''}><summary><span>Module ${m.n}</span>${esc(m.title)}</summary><ol>${m.items.map((x) => `<li><a href="${href(x)}" class="${x === it ? 'on' : ''}" ${x === it ? 'aria-current="page"' : ''}><span class="st ${Store.isDone(x.id) ? 'done' : ''}">${Store.isDone(x.id) ? ICON.check : ''}</span><span class="ot"><b>${esc(x.title)}</b><small>${Catalog.TYPE[x.type]} · ${x.minutes} min</small></span></a></li>`).join('')}</ol></details>`).join('')}</nav>
        </aside>
        <div class="scrim" hidden></div>
        <section class="lmain">
          <div class="lhead"><button class="btn ghost sm open-side">${ICON.menu}<span>Course outline</span></button><span class="lcrumb">Module ${it.module.n} · ${esc(it.module.title)}</span><span class="lhead-r">${it.type === 'video' ? `<a class="btn ghost sm" href="#/listen/${c.id}/${encodeURIComponent(it.id)}">Listen only</a>` : ''}</span></div>
          <div class="lcontent"><div class="ltype">${ICON[it.type]}<span>${Catalog.TYPE[it.type]} · ${it.minutes} min</span></div><h1>${esc(it.title)}</h1><div class="lbody"></div></div>
          <div class="lfoot">
            ${prev ? `<a class="btn ghost" href="${href(prev)}">Previous</a>` : '<span></span>'}
            <span class="lstate"></span>
            ${next ? `<a class="btn" href="${href(next)}">Next item</a>` : `<a class="btn" href="#/cert/${c.id}">View certificate</a>`}
          </div>
        </section>
      </div>`;
    const side = main.querySelector('.side'), scrim = main.querySelector('.scrim');
    const openSide = (o) => { side.classList.toggle('open', o); scrim.hidden = !o; };
    main.querySelector('.open-side').onclick = () => openSide(true);
    main.querySelector('.side-x').onclick = () => openSide(false); scrim.onclick = () => openSide(false);
    side.querySelector('a.on')?.scrollIntoView({ block: 'center' });
    const body = main.querySelector('.lbody'), state = main.querySelector('.lstate');
    const setState = () => { state.innerHTML = Store.isDone(it.id) ? `<span class="done-pill">${ICON.check}Completed</span>` : ''; };
    const complete = () => {
      if (Store.markDone(it.id)) {
        setState();
        const a = side.querySelector('a.on .st'); if (a) { a.classList.add('done'); a.innerHTML = ICON.check; }
        side.querySelector('.side-p').innerHTML = bar(Store.pct(c)) + `<span>${Store.pct(c)}% complete</span>`;
        if (Store.pct(c) === 100) toast('Course complete. Your certificate is ready.');
        else if (it.module.items.every((x) => Store.isDone(x.id))) toast(`Module ${it.module.n} complete`);
      }
    };
    setState();
    const my = ++routeId;
    const T = { video: vVideo, reading: vReading, practice: vPractice, quiz: vQuiz, assignment: vAssignment, project: vProject }[it.type];
    main.querySelector('.lhead-r').append(Features.bookmarkBtn(it));
    Promise.resolve(T(body, it, c, complete, () => my === routeId, state)).then(() => { if (my === routeId && ['video', 'reading', 'assignment', 'project'].includes(it.type)) Features.itemExtras(main.querySelector('.lmain'), it); });
  }

  async function vVideo(body, it, c, complete, alive) {
    const box = document.createElement('div'); body.append(box);
    const p = await Player.create(box, it, { color: c.color, cover: Catalog.cover(c), initials: c.case.person.split(',')[0].split(/\s+/).map((w) => w[0]).join('').slice(0, 2), footer: `Module ${it.module.n} · ${it.module.title}` }, { onWatched: complete });
    if (!alive()) { p.destroy(); return; }
    player = p;
  }
  function vReading(body, it, c, complete) {
    body.innerHTML = `<article class="prose reading">${it.html}</article><div class="markrow"><button class="btn mark">${Store.isDone(it.id) ? 'Completed' : 'Mark as completed'}</button></div>`;
    body.querySelector('.mark').onclick = (e) => { complete(); e.currentTarget.textContent = 'Completed'; };
  }
  function vPractice(body, it, c, complete) {
    body.innerHTML = `<p class="lead">Work through ${it.activities.length === 2 ? 'both activities' : 'each activity'}. You’ll get feedback on every answer, and you can try again as often as you like. Practice isn’t graded.</p>`;
    it.activities.forEach((a, i) => {
      a.id = a.id || it.id + '-' + i;
      body.append(Activities.render(a, () => { if (Store.act(it.id, i) >= it.activities.length) complete(); }));
    });
  }
  function vQuiz(body, it, c, complete) {
    const n = it.questions.length, need = Math.ceil(n * it.pass), best = Store.quizScore(it.id);
    const run = () => {
      const picks = {};
      body.innerHTML = `<div class="qinfo"><div><b>${n} questions</b><span>Graded</span></div><div><b>${Math.round(it.pass * 100)}% to pass</b><span>${need} of ${n} correct</span></div><div><b>${best != null ? `${best} of ${n}` : '—'}</b><span>Your best score</span></div></div>` +
        it.questions.map((q, i) => `<fieldset class="qq"><legend><span>${i + 1}.</span> ${md(q.q)}</legend><div class="opts">${q.options.map((o, j) => `<button class="opt" data-q="${i}" data-o="${j}" aria-pressed="false">${md(o)}</button>`).join('')}</div><div class="qwhy"></div></fieldset>`).join('') +
        `<div class="markrow"><button class="btn sub">Submit</button></div><div class="res"></div>`;
      let locked = false;
      body.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => { if (locked) return; picks[b.dataset.q] = +b.dataset.o; body.querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach((x) => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); }); }));
      body.querySelector('.sub').onclick = (e) => {
        if (Object.keys(picks).length < n) return toast('Answer every question first');
        locked = true; let sc = 0;
        it.questions.forEach((q, i) => {
          const ok = picks[i] === q.answer; if (ok) sc++;
          body.querySelectorAll(`[data-q="${i}"]`).forEach((x, j) => { if (j === q.answer) x.classList.add('right'); else if (j === picks[i]) x.classList.add('wrong'); });
          body.querySelectorAll('.qwhy')[i].innerHTML = `<div class="feed ${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct.' : 'Incorrect.'}</b> ${md(q.why)}</div>`;
        });
        Store.setQuiz(it.id, sc); Store.enroll(it.questions.map((_, i) => it.id + '#' + i)); updateNav();
        const pass = sc >= need; if (pass) complete();
        e.currentTarget.textContent = 'Retake quiz'; e.currentTarget.onclick = () => { run(); window.scrollTo(0, 0); };
        body.querySelector('.res').innerHTML = `<div class="result ${pass ? 'pass' : 'fail'}"><b>${pass ? 'Passed' : 'Not passed yet'}: ${sc} of ${n} (${Math.round((sc / n) * 100)}%)</b><p>${pass ? 'Nice work. Review any explanations above, then move on.' : `You need ${need} of ${n}. Read the explanations above, review the module, then retake it.`}</p></div>`;
        body.querySelector('.res').scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    };
    run();
  }
  function vAssignment(body, it, c, complete) {
    const a = it.apply;
    body.innerHTML = `<div class="prose"><p class="lead">${md(a.why)}</p><h2>Instructions</h2><ol>${a.steps.map((s) => `<li>${md(s)}</li>`).join('')}</ol></div>
      ${a.prompt ? `<h3 class="ah">Starter prompt</h3><div class="code">${esc(a.prompt)}</div><div class="markrow left"><button class="btn ghost cp">Copy prompt</button><a class="btn ghost" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a></div>` : ''}
      <h3 class="ah">Submit when</h3><ul class="checks">${a.doneWhen.map((d, i) => `<li><label><input type="checkbox" data-d="${i}" ${Store.isDone(it.id) ? 'checked' : ''}> <span>${md(d)}</span></label></li>`).join('')}</ul>
      <div class="markrow"><button class="btn fin">${Store.isDone(it.id) ? 'Submitted' : 'Submit assignment'}</button></div>`;
    const cp = body.querySelector('.cp'); if (cp) cp.onclick = () => Activities.copy(a.prompt);
    body.querySelector('.fin').onclick = (e) => { if (![...body.querySelectorAll('[data-d]')].every((x) => x.checked)) return toast('Tick each item when it’s true'); complete(); e.currentTarget.textContent = 'Submitted'; };
  }
  function vProject(body, it, c, complete) {
    const p = it.project, key = 'wb.proj.' + it.id;
    let saved = ''; try { saved = localStorage.getItem(key) || ''; } catch (e) {}
    body.innerHTML = `<div class="prose"><p class="lead">${md(p.brief)}</p><h2>Steps</h2><ol>${p.steps.map((s) => `<li>${md(s)}</li>`).join('')}</ol></div>
      <h3 class="ah">Helpful prompt</h3><div class="code">${esc(p.prompt)}</div><div class="markrow left"><button class="btn ghost cp">Copy prompt</button></div>
      <h3 class="ah">Your submission</h3><p class="hint">Paste your final write-up or a link to it. It stays in this browser.</p><textarea class="sub-ta" aria-label="Your submission">${esc(saved)}</textarea>
      <h3 class="ah">Grading rubric</h3><p class="hint">Assess your work honestly. Every item must be true to pass.</p>
      <ul class="checks">${p.rubric.map((r, i) => `<li><label><input type="checkbox" data-r="${i}" ${Store.isDone(it.id) ? 'checked' : ''}> <span>${md(r)}</span></label></li>`).join('')}</ul>
      <div class="markrow"><button class="btn fin">${Store.isDone(it.id) ? 'Submitted' : 'Submit project'}</button></div>`;
    const ta = body.querySelector('.sub-ta'); ta.oninput = () => { try { localStorage.setItem(key, ta.value); } catch (e) {} };
    body.querySelector('.cp').onclick = () => Activities.copy(p.prompt);
    body.querySelector('.fin').onclick = (e) => {
      if (ta.value.trim().split(/\s+/).length < 40) return toast('Add your write-up first (at least a short paragraph)');
      if (![...body.querySelectorAll('[data-r]')].every((x) => x.checked)) return toast('Every rubric item must be true to submit');
      complete(); e.currentTarget.textContent = 'Submitted';
    };
  }

  /* ---------- my learning ---------- */
  function learning() {
    nav('learning');
    const started = C.filter((c) => Store.started(c.id) || Store.pct(c) > 0);
    main.innerHTML = `<div class="wrap page"><h1 class="ph">My learning</h1>
      ${learnTools()}
      ${started.length ? '' : `<div class="empty"><p>You haven’t started a course yet.</p><a class="btn" href="#/course/${C[0].id}">Start with AI at work</a></div>`}
      <div class="mylist">${started.map((c) => { const p = Store.pct(c), r = resumeItem(c); return `<div class="myc"><div class="myc-img">${Catalog.cover(c)}</div><div class="myc-b"><h3><a href="#/course/${c.id}">${esc(c.title)}</a></h3>${bar(p)}<p>${p}% complete${p < 100 ? ` · Next: ${esc(nextItem(c).title)}` : ''}</p><div class="hero-cta">${p === 100 ? `<a class="btn" href="#/cert/${c.id}">View certificate</a>` : `<a class="btn" href="#/learn/${c.id}/${encodeURIComponent(r.id)}">Resume</a>`}</div></div></div>`; }).join('')}</div>
      <h2 class="sec-h" style="margin-top:48px">Move your progress without an account</h2>
      <p class="hint">The easiest way is to <a href="#/account">sign in</a> on each device. If you’d rather not, copy your progress code here and paste it on your other device.</p>
      <div class="markrow left"><button class="btn ghost ex">Copy my progress code</button><button class="btn ghost rs">Start over</button></div>
      <textarea id="pcode" class="sub-ta short" placeholder="Paste a progress code from another device" aria-label="Progress code"></textarea>
      <div class="markrow left"><button class="btn restore">Restore progress</button></div></div>`;
    main.querySelector('.ex').onclick = () => Activities.copy(Store.export());
    main.querySelector('.restore').onclick = () => { const v = main.querySelector('#pcode').value; if (!v.trim()) return toast('Paste a code first'); try { Store.import(v); toast('Progress restored'); learning(); } catch (e) { toast('That code didn’t work. Copy the whole code and try again.'); } };
    const rs = main.querySelector('.rs'); let armed = false;
    rs.onclick = () => { if (!armed) { armed = true; rs.textContent = 'Tap again to clear all progress'; setTimeout(() => { armed = false; rs.textContent = 'Start over'; }, 4000); return; } Store.reset(); toast('Progress cleared'); learning(); };
  }

  /* ---------- certificate ---------- */
  function cert(cid) {
    const c = Catalog.byId(cid); if (!c) return home();
    nav('learning');
    const p = Store.pct(c);
    if (p < 100) {
      const n = nextItem(c);
      main.innerHTML = `<div class="wrap page"><a class="back" href="#/course/${c.id}">← ${esc(c.title)}</a><h1 class="ph">Your certificate isn’t ready yet</h1><p class="hint">You’re ${p}% through. Finish every item in the course to earn it.</p>${bar(p)}<div class="markrow left"><a class="btn" href="#/learn/${c.id}/${encodeURIComponent(n.id)}">Continue: ${esc(n.title)}</a></div></div>`;
      return;
    }
    const d = new Date(Store.completedAt(c) || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    main.innerHTML = `<div class="wrap page"><a class="back noprint" href="#/course/${c.id}">← ${esc(c.title)}</a>
      <div class="namebox noprint"><label for="nm">Name on certificate</label><input id="nm" value="${esc(Store.name())}" placeholder="Your full name"><button class="btn pr">Print or save as PDF</button></div>
      <div class="cert" style="--c:${c.color}">
        <div class="cert-top"><span class="logo-s">Workbench</span><span>Certificate of completion</span></div>
        <p class="cs">This certifies that</p><div class="who">${esc(Store.name() || 'Your name')}</div>
        <p class="cs">has successfully completed</p><div class="what">${esc(c.title)}</div>
        <p class="cs">${c.modules.length} modules · ${c.items.filter((i) => i.type === 'video').length} video lessons · graded quizzes and a final project</p>
        <div class="cert-foot"><div><b>${d}</b><span>Date completed</span></div><div><b>The Workbench team</b><span>Instructors</span></div></div>
      </div></div>`;
    const nm = main.querySelector('#nm'); nm.oninput = () => { Store.setName(nm.value); main.querySelector('.who').textContent = nm.value || 'Your name'; };
    main.querySelector('.pr').onclick = () => { try { window.print(); } catch (e) { toast('Printing is blocked here. Open Workbench in your browser to print.'); } };
  }

  function route() {
    if (player) { player.destroy(); player = null; } if (cleanup) { cleanup(); cleanup = null; } document.onselectionchange = null; routeId++;
    const h = location.hash.replace(/^#\/?/, '');
    const [v, a, ...rest] = h.split('/');
    const b = rest.join('/');
    if (v === 'course') coursePage(a);
    else if (v === 'learn') learn(a, decodeURIComponent(b));
    else if (v === 'learning') learning();
    else if (v === 'listen') Features.listen(a, decodeURIComponent(b));
    else if (v === 'prompts') Features.prompts();
    else if (v === 'review') Features.review();
    else if (v === 'notes') Features.notesPage();
    else if (v === 'account') Features.account();
    else if (v === 'cert') cert(a);
    else if (h === 'courses') { home(); setTimeout(() => document.getElementById('courses')?.scrollIntoView(), 0); return; }
    else home();
    window.scrollTo(0, 0); main.focus({ preventScroll: true }); updateNav();
  }
  function updateNav() {
    const n = Store.due().length, r = document.querySelector('[data-nav="review"]'), acc = document.querySelector('[data-nav="account"]');
    if (r) r.innerHTML = 'Review' + (n ? ` <span class="badge">${n}</span>` : '');
    if (acc) acc.textContent = Sync.user() ? 'Account' : 'Sign in';
  }
  function learnTools() {
    const due = Store.due().length, notes = Store.notes().length, bms = Store.bookmarks().length;
    return `<div class="tools"><a href="#/review"><b>${due ? due + ' to review' : 'Review'}</b><span>${due ? 'Quiz questions due today' : 'Spaced review of quiz questions'}</span></a><a href="#/notes"><b>My notes</b><span>${notes} note${notes === 1 ? '' : 's'} · ${bms} saved</span></a><a href="#/prompts"><b>Prompt library</b><span>${Features.promptCount()} ready-to-use prompts</span></a><a href="#/account"><b>${Sync.user() ? 'Synced' : 'Sync devices'}</b><span>${Sync.user() ? esc(Sync.user().email) : 'Sign in to sync progress'}</span></a></div>`;
  }
  Sync.subscribe(() => { updateNav(); const h = location.hash; if (/^#\/(account|learning)/.test(h)) route(); });
  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', route);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  return { toast, route, ICON, bar, nav, updateNav, player: () => player, setCleanup: (f) => (cleanup = f) };
})();
