/* Listen mode, prompt library, spaced review, notes and bookmarks, and the account page. */
window.Features = (function () {
  const { md, esc, fmt } = Player;
  const main = document.getElementById('main');
  const C = Catalog.courses;
  const href = (it) => `#/learn/${it.course.id}/${encodeURIComponent(it.id)}`;
  const findItem = (id) => { for (const c of C) { const i = Catalog.item(c, id); if (i) return i; } return null; };
  const head = (title, sub) => `<div class="wrap page"><h1 class="ph">${title}</h1>${sub ? `<p class="hint pagesub">${sub}</p>` : ''}`;

  /* ---------------- notes + bookmark panel inside a lesson item ---------------- */
  function itemExtras(wrap, it) {
    const isVideo = it.type === 'video';
    const box = document.createElement('section'); box.className = 'notes';
    const draw = () => {
      const list = Store.notes({ itemId: it.id });
      box.innerHTML = `<div class="notes-h"><h3>My notes</h3><span class="hint">${list.length ? `${list.length} note${list.length > 1 ? 's' : ''}` : 'Private to you'}</span></div>
        <div class="note-new"><textarea rows="2" placeholder="${isVideo ? 'Add a note at the current moment in the video' : 'Add a note. Select text in the reading first to quote it.'}" aria-label="New note"></textarea><button class="btn sm add">${isVideo ? 'Add note at ' + fmt((App.player() && App.player().time()) || 0) : 'Add note'}</button></div>
        <ul class="note-list">${list.map((n) => `<li><div>${n.t != null ? `<button class="ts" data-t="${n.t}">${fmt(n.t)}</button>` : ''}${n.quote ? `<blockquote>${esc(n.quote)}</blockquote>` : ''}<p>${esc(n.text)}</p></div><button class="iconbtn del" data-id="${n.id}" aria-label="Delete note">${App.ICON.close}</button></li>`).join('')}</ul>`;
      const ta = box.querySelector('textarea'), add = box.querySelector('.add');
      let quote = '';
      if (isVideo) { const tick = setInterval(() => { if (!box.isConnected) return clearInterval(tick); const p = App.player(); if (p) add.textContent = 'Add note at ' + fmt(p.time()); }, 500); }
      else document.onselectionchange = () => { const sel = String(window.getSelection() || '').trim(); const r = window.getSelection().rangeCount ? window.getSelection().getRangeAt(0).commonAncestorContainer : null; if (sel && r && wrap.querySelector('.lbody').contains(r)) { quote = sel.slice(0, 400); add.textContent = 'Add note with quote'; } };
      add.onclick = () => {
        const text = ta.value.trim(); if (!text && !quote) return App.toast('Write a note first');
        const p = App.player();
        Store.addNote({ cid: it.course.id, itemId: it.id, text, quote: quote || undefined, t: isVideo && p ? Math.floor(p.time()) : null, ctx: isVideo && p ? p.line() : undefined });
        quote = ''; draw(); App.toast('Note saved');
      };
      box.querySelectorAll('.ts').forEach((b) => (b.onclick = () => { const p = App.player(); if (p) { p.seek(+b.dataset.t); wrap.querySelector('.vp').scrollIntoView({ behavior: 'smooth', block: 'center' }); } }));
      box.querySelectorAll('.del').forEach((b) => (b.onclick = () => { Store.delNote(b.dataset.id); draw(); }));
    };
    draw();
    wrap.querySelector('.lcontent').append(box);
  }
  function bookmarkBtn(it) {
    const b = document.createElement('button'); b.className = 'btn ghost sm bm';
    const set = () => { const on = Store.isBm(it.id); b.innerHTML = `${on ? ICON_BM_ON : ICON_BM}<span>${on ? 'Saved' : 'Save'}</span>`; b.setAttribute('aria-pressed', on); };
    b.onclick = () => { const on = Store.toggleBm(it.id); set(); App.toast(on ? 'Saved to My notes' : 'Removed from saved'); };
    set(); return b;
  }
  const ICON_BM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/></svg>';
  const ICON_BM_ON = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/></svg>';

  function notesPage() {
    App.nav('notes');
    const bms = Store.bookmarks().map(findItem).filter(Boolean);
    const all = Store.notes();
    const byItem = {}; all.forEach((n) => (byItem[n.itemId] = byItem[n.itemId] || []).push(n));
    main.innerHTML = head('My notes', 'Saved lessons and every note you’ve taken, grouped by course.') + `
      <h2 class="sec-h sm">Saved lessons</h2>
      ${bms.length ? `<ol class="mitems saved">${bms.map((it) => `<li><a href="${href(it)}"><span class="ii">${App.ICON[it.type]}</span><span class="it">${esc(it.title)}</span><span class="im">${esc(it.course.title)}</span></a></li>`).join('')}</ol>` : '<p class="hint">Tap <b>Save</b> on any lesson to keep it here.</p>'}
      <h2 class="sec-h sm" style="margin-top:36px">Notes</h2>
      ${all.length ? C.map((c) => { const items = c.items.filter((i) => byItem[i.id]); if (!items.length) return ''; return `<section class="ncourse"><h3>${esc(c.title)}</h3>${items.map((it) => `<div class="nitem"><a href="${href(it)}"><b>${esc(it.title)}</b><small>Module ${it.module.n} · ${Catalog.TYPE[it.type]}</small></a><ul>${byItem[it.id].map((n) => `<li>${n.t != null ? `<span class="tsl">${fmt(n.t)}</span>` : ''}${n.quote ? `<blockquote>${esc(n.quote)}</blockquote>` : ''}${n.ctx && !n.quote ? `<blockquote>${esc(n.ctx)}</blockquote>` : ''}<p>${esc(n.text)}</p></li>`).join('')}</ul></div>`).join('')}</section>`; }).join('') : '<p class="hint">Add notes under any video or reading. Video notes keep the timestamp, so you can jump back to that moment.</p>'}
      ${all.length ? '<div class="markrow left"><button class="btn ghost cpall">Copy all notes</button></div>' : ''}</div>`;
    const cp = main.querySelector('.cpall');
    if (cp) cp.onclick = () => Activities.copy(C.map((c) => { const items = c.items.filter((i) => byItem[i.id]); return items.length ? `# ${c.title}\n` + items.map((it) => `\n## ${it.title}\n` + byItem[it.id].map((n) => `- ${n.t != null ? '[' + fmt(n.t) + '] ' : ''}${n.quote ? '“' + n.quote + '” ' : ''}${n.text}`).join('\n')).join('\n') : ''; }).filter(Boolean).join('\n\n'));
  }

  /* ---------------- listen mode ---------------- */
  let audioEl = null;
  function listen(cid, startId) {
    const c = Catalog.byId(cid); if (!c) return App.route();
    App.nav('home');
    const tracks = c.items.filter((i) => i.type === 'video');
    let idx = Math.max(0, tracks.findIndex((t) => t.id === startId));
    if (idx === 0 && !startId) { const n = tracks.findIndex((t) => !Store.isDone(t.id)); if (n > 0) idx = n; }
    main.innerHTML = `<div class="wrap page listen" style="--c:${c.color}">
      <a class="back" href="#/course/${c.id}">← ${esc(c.title)}</a>
      <div class="lis-top"><div class="lis-art">${Catalog.cover(c)}</div><div><h1 class="ph">Listen</h1><p class="hint">Every video in this course as audio, one after another. Keeps playing with your screen locked, and counts toward your progress.</p></div></div>
      <div class="lis-player" aria-label="Audio player">
        <div class="lis-now"><small class="lis-mod"></small><b class="lis-title"></b><p class="lis-line" aria-live="off"></p></div>
        <div class="vp-track lis-track" role="slider" tabindex="0" aria-label="Seek"><div class="vp-fill"></div><div class="vp-knob"></div></div>
        <div class="lis-time"><span class="a">0:00</span><span class="b">0:00</span></div>
        <div class="lis-ctl">
          <button data-a="prev" aria-label="Previous lesson"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM19 5v14L9 12z" fill="currentColor"/></svg></button>
          <button data-a="b15" aria-label="Back 15 seconds" class="sm">−15</button>
          <button data-a="play" class="big" aria-label="Play"><svg viewBox="0 0 24 24"><path d="M7 4.6v14.8L19.2 12z" fill="currentColor"/></svg></button>
          <button data-a="f30" aria-label="Forward 30 seconds" class="sm">+30</button>
          <button data-a="next" aria-label="Next lesson"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM5 5v14l10-7z" fill="currentColor"/></svg></button>
        </div>
        <div class="lis-opts"><button data-a="speed" class="btn ghost sm">${Store.prefs().speed}×</button><button data-a="sleep" class="btn ghost sm">Sleep timer: off</button></div>
      </div>
      <h2 class="sec-h sm">Up next</h2>
      <ol class="mitems lis-list">${tracks.map((t, i) => `<li><a href="#" data-i="${i}"><span class="ii">${Store.isDone(t.id) ? `<span class="ok">${App.ICON.check}</span>` : App.ICON.video}</span><span class="it">${esc(t.title)}</span><span class="im">Module ${t.module.n} · ${t.minutes} min</span></a></li>`).join('')}</ol>
    </div>`;
    const $ = (q) => main.querySelector(q);
    if (audioEl) { audioEl.pause(); } audioEl = new Audio(); audioEl.preload = 'auto';
    const a = audioEl; let timing = null, flat = [], sleepAt = 0, sleepMode = 0;
    const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4.6v14.8L19.2 12z" fill="currentColor"/></svg>', PAUSE = '<svg viewBox="0 0 24 24"><rect x="6.2" y="4.6" width="4" height="14.8" rx="1" fill="currentColor"/><rect x="13.8" y="4.6" width="4" height="14.8" rx="1" fill="currentColor"/></svg>';
    const setIcon = () => { $('[data-a="play"]').innerHTML = a.paused ? PLAY : PAUSE; $('[data-a="play"]').setAttribute('aria-label', a.paused ? 'Play' : 'Pause'); };
    async function loadTrack(i, autoplay) {
      idx = Math.max(0, Math.min(tracks.length - 1, i)); const t = tracks[idx];
      main.querySelectorAll('.lis-list a').forEach((x, k) => x.classList.toggle('on', k === idx));
      $('.lis-mod').textContent = `Module ${t.module.n} · ${t.module.title}`; $('.lis-title').textContent = t.title; $('.lis-line').textContent = '';
      try { timing = await (await fetch(`media/audio/${t.media}.json`)).json(); flat = timing.scenes.flatMap((s) => s.s); } catch (e) { timing = null; flat = []; }
      Store.visit(c, t.id);
      a.src = `media/audio/${t.media}.mp3`; a.playbackRate = Store.prefs().speed;
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: `Workbench · Module ${t.module.n}`, album: c.title, artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
      }
      if (autoplay) a.play().catch(() => setIcon());
      setIcon();
    }
    a.ontimeupdate = () => {
      if (!main.querySelector('.lis-player')) return;
      const d = a.duration || (timing && timing.duration) || 1, t = a.currentTime;
      $('.vp-fill').style.width = $('.vp-knob').style.left = (t / d) * 100 + '%';
      $('.lis-time .a').textContent = fmt(t); $('.lis-time .b').textContent = fmt(d);
      let k = -1; for (let i = 0; i < flat.length; i++) { if (flat[i].t <= t) k = i; else break; }
      if (k >= 0 && $('.lis-line').textContent !== flat[k].text) $('.lis-line').textContent = flat[k].text;
      if (t / d > 0.9 && Store.markDone(tracks[idx].id)) { const ii = main.querySelectorAll('.lis-list .ii')[idx]; if (ii) ii.innerHTML = `<span class="ok">${App.ICON.check}</span>`; }
      if (sleepMode && sleepMode !== 'end' && Date.now() >= sleepAt) { a.pause(); sleepMode = 0; $('[data-a="sleep"]').textContent = 'Sleep timer: off'; }
      if ('mediaSession' in navigator && navigator.mediaSession.setPositionState && a.duration) try { navigator.mediaSession.setPositionState({ duration: a.duration, playbackRate: a.playbackRate, position: Math.min(t, a.duration) }); } catch (e) {}
    };
    a.onplay = a.onpause = setIcon;
    a.onended = () => {
      if (!main.querySelector('.lis-player')) return; if (sleepMode === 'end') { sleepMode = 0; $('[data-a="sleep"]').textContent = 'Sleep timer: off'; return; } if (idx < tracks.length - 1) loadTrack(idx + 1, true); };
    const ms = (k, f) => { try { navigator.mediaSession.setActionHandler(k, f); } catch (e) {} };
    if ('mediaSession' in navigator) {
      ms('play', () => a.play()); ms('pause', () => a.pause());
      ms('previoustrack', () => loadTrack(idx - 1, true)); ms('nexttrack', () => loadTrack(idx + 1, true));
      ms('seekbackward', () => (a.currentTime -= 15)); ms('seekforward', () => (a.currentTime += 30));
      ms('seekto', (d) => (a.currentTime = d.seekTime));
    }
    $('[data-a="play"]').onclick = () => (a.paused ? a.play().catch(() => {}) : a.pause());
    $('[data-a="prev"]').onclick = () => (a.currentTime > 4 ? (a.currentTime = 0) : loadTrack(idx - 1, !a.paused));
    $('[data-a="next"]').onclick = () => loadTrack(idx + 1, !a.paused);
    $('[data-a="b15"]').onclick = () => (a.currentTime = Math.max(0, a.currentTime - 15));
    $('[data-a="f30"]').onclick = () => (a.currentTime = Math.min((a.duration || 0) - 0.5, a.currentTime + 30));
    $('[data-a="speed"]').onclick = (e) => { const L = [0.75, 1, 1.25, 1.5, 1.75, 2], nx = L[(L.indexOf(Store.prefs().speed) + 1) % L.length] || 1; Store.setPref('speed', nx); a.playbackRate = nx; e.currentTarget.textContent = nx + '×'; };
    $('[data-a="sleep"]').onclick = (e) => {
      const opts = [[0, 'off'], [15, '15 min'], [30, '30 min'], ['end', 'end of lesson']];
      const i = (opts.findIndex((o) => o[0] === sleepMode) + 1) % opts.length; sleepMode = opts[i][0];
      sleepAt = typeof sleepMode === 'number' ? Date.now() + sleepMode * 60000 : 0;
      e.currentTarget.textContent = 'Sleep timer: ' + opts[i][1];
    };
    const tr = $('.lis-track'), seek = (ev) => { const r = tr.getBoundingClientRect(); if (a.duration) a.currentTime = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * a.duration; };
    tr.addEventListener('pointerdown', (ev) => { seek(ev); tr.setPointerCapture(ev.pointerId); const mv = (e) => seek(e); tr.addEventListener('pointermove', mv); tr.addEventListener('pointerup', () => tr.removeEventListener('pointermove', mv), { once: true }); });
    tr.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') a.currentTime += 10; if (e.key === 'ArrowLeft') a.currentTime -= 10; });
    main.querySelectorAll('.lis-list a').forEach((x) => (x.onclick = (e) => { e.preventDefault(); loadTrack(+x.dataset.i, true); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    loadTrack(idx, false);
    App.setCleanup(() => { a.ontimeupdate = a.onended = a.onplay = a.onpause = null; a.pause(); a.removeAttribute('src'); a.load(); });
  }

  /* ---------------- prompt library ---------------- */
  let PROMPTS = null;
  function collect() {
    if (PROMPTS) return PROMPTS;
    const out = [], strip = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
    for (const c of C) for (const it of c.items) {
      if (it.type === 'assignment' && it.apply.prompt) out.push({ title: it.apply.title, use: md(it.apply.why), text: it.apply.prompt, it, kind: 'Assignment' });
      if (it.type === 'project') out.push({ title: it.project.title.replace(/^Final project:\s*/i, ''), use: md(it.project.brief), text: it.project.prompt, it, kind: 'Final project' });
      if (it.type === 'reading') {
        const d = document.createElement('div'); d.innerHTML = it.html;
        d.querySelectorAll('pre').forEach((pre) => {
          const txt = pre.textContent.trim();
          if (!/\[|you|your|write|summar|return|audit|here/i.test(txt) || txt.length < 60) return;
          let h = pre.previousElementSibling; while (h && !/^H[23]$/.test(h.tagName)) h = h.previousElementSibling;
          out.push({ title: h ? strip(h.innerHTML).replace(/^Case study:\s*/, '') : it.module.title, use: `From the module ${esc(it.module.n)} reading, ${esc(it.module.title)}.`, text: txt, it, kind: 'Template' });
        });
      }
      if (it.type === 'practice') it.activities.forEach((a) => { if (a.kind === 'write' && a.tryPrompt) out.push({ title: a.title, use: md(a.ask), text: a.tryPrompt.replace('{{answer}}', '[paste your draft here]'), it, kind: 'Feedback' }); });
    }
    return (PROMPTS = out);
  }
  function prompts() {
    App.nav('prompts');
    const all = collect();
    let q = '', cf = '';
    main.innerHTML = head('Prompt library', `${all.length} ready-to-use prompts and templates from every course. Fill in the [brackets], then paste into Claude.`) + `
      <div class="pl-bar"><input type="search" class="pl-q" placeholder="Search prompts" aria-label="Search prompts"><div class="seg pl-c"><button data-c="" class="on">All courses</button>${C.map((c) => `<button data-c="${c.id}">${esc(c.title.split(':')[0])}</button>`).join('')}</div></div>
      <div class="pl-list"></div></div>`;
    const list = main.querySelector('.pl-list');
    const draw = () => {
      const words = q.toLowerCase().split(/\s+/).filter(Boolean);
      const show = all.filter((p) => (!cf || p.it.course.id === cf) && words.every((w) => (p.title + ' ' + p.text + ' ' + p.it.course.title).toLowerCase().includes(w)));
      list.innerHTML = show.length ? show.map((p) => `<article class="pl"><div class="pl-h"><div><small>${esc(p.kind)} · ${esc(p.it.course.title.split(':')[0])} · Module ${p.it.module.n}</small><h3>${esc(p.title)}</h3></div></div><p class="pl-use">${p.use}</p><div class="code">${esc(p.text)}</div><div class="markrow left"><button class="btn sm cp" data-i="${all.indexOf(p)}">Copy prompt</button><a class="btn ghost sm" href="${href(p.it)}">Go to lesson</a></div></article>`).join('') : '<p class="hint">No prompts match. Try another word.</p>';
      list.querySelectorAll('.cp').forEach((b) => (b.onclick = () => Activities.copy(all[+b.dataset.i].text)));
    };
    main.querySelector('.pl-q').oninput = (e) => { q = e.target.value; draw(); };
    main.querySelectorAll('.pl-c button').forEach((b) => (b.onclick = () => { cf = b.dataset.c; main.querySelectorAll('.pl-c button').forEach((x) => x.classList.toggle('on', x === b)); draw(); }));
    draw();
  }

  /* ---------------- spaced review ---------------- */
  const qByKey = (k) => { const [id, i] = k.split('#'); const it = findItem(id); return it && it.questions && it.questions[+i] ? { it, q: it.questions[+i] } : null; };
  function review() {
    App.nav('review');
    const due = Store.due().map((k) => ({ k, ...qByKey(k) })).filter((x) => x.q);
    const stats = Store.reviewStats();
    if (!stats.total) {
      main.innerHTML = head('Review', 'Quick reviews that bring back quiz questions just before you’d forget them.') + `<div class="empty"><p>Take any module quiz and its questions will appear here for review, spaced out over the following weeks.</p><a class="btn" href="#/course/${C[0].id}">Go to your courses</a></div></div>`;
      return;
    }
    if (!due.length) {
      const next = Object.values(Store.raw().review).map((r) => r.due).sort((a, b) => a - b)[0];
      main.innerHTML = head('Review', '') + `<div class="rv-done"><b>You’re all caught up.</b><p>${stats.total} questions in your review deck, ${stats.learned} well learned. Next review: ${new Date(next).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}.</p><a class="btn ghost" href="#/learning">Back to My learning</a></div></div>`;
      return;
    }
    let i = 0, right = 0;
    const order = due.slice(0, 20);
    main.innerHTML = head('Review', `${order.length} question${order.length > 1 ? 's' : ''} due today. Questions you get right come back later; ones you miss come back sooner.`) + `<div class="rv-card"></div></div>`;
    const card = main.querySelector('.rv-card');
    const show = () => {
      if (i >= order.length) {
        card.innerHTML = `<div class="rv-done"><b>Review complete: ${right} of ${order.length} right.</b><p>Missed questions will come back in a few minutes. The rest are scheduled for later.</p><div class="markrow left"><a class="btn" href="#/review">Check for more</a><a class="btn ghost" href="#/learning">Back to My learning</a></div></div>`;
        App.updateNav(); return;
      }
      const { k, it, q } = order[i];
      card.innerHTML = `<div class="rv-meta"><span>${i + 1} of ${order.length}</span><span>${esc(it.course.title.split(':')[0])} · Module ${it.module.n}</span></div>${App.bar(Math.round((i / order.length) * 100))}
        <fieldset class="qq"><legend>${md(q.q)}</legend><div class="opts">${q.options.map((o, j) => `<button class="opt" data-o="${j}">${md(o)}</button>`).join('')}</div><div class="qwhy"></div></fieldset><div class="markrow"></div>`;
      let locked = false;
      card.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
        if (locked) return; locked = true;
        const pick = +b.dataset.o, ok = pick === q.answer; if (ok) right++;
        card.querySelectorAll('.opt').forEach((x, j) => { if (j === q.answer) x.classList.add('right'); else if (j === pick) x.classList.add('wrong'); });
        card.querySelector('.qwhy').innerHTML = `<div class="feed ${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${md(q.why)} <a href="${href(it)}">Review this module’s quiz</a></div>`;
        Store.grade(k, ok);
        const nx = document.createElement('button'); nx.className = 'btn'; nx.textContent = i < order.length - 1 ? 'Next question' : 'Finish';
        nx.onclick = () => { i++; show(); }; card.querySelector('.markrow').append(nx); nx.focus();
      }));
    };
    show();
  }

  /* ---------------- account ---------------- */
  function account() {
    App.nav('account');
    const u = Sync.user(), st = Sync.state();
    if (u) {
      main.innerHTML = head('Your account', '') + `<div class="acct"><p>Signed in as <b>${esc(u.email)}</b></p>
        <p class="hint">${st.state === 'syncing' ? 'Syncing…' : st.state === 'error' ? esc(st.error) : st.lastSync ? 'Progress synced ' + new Date(st.lastSync).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : 'Progress syncs automatically.'}</p>
        <p class="hint">Your progress, quiz scores, notes, saved lessons and review schedule sync across every device where you sign in.</p>
        <div class="markrow left"><button class="btn ghost sn">Sync now</button><button class="btn ghost so">Sign out</button></div></div></div>`;
      main.querySelector('.sn').onclick = () => Sync.syncNow();
      main.querySelector('.so').onclick = async () => { await Sync.signOut(); App.toast('Signed out. Your progress stays on this device.'); account(); };
      return;
    }
    main.innerHTML = `<section class="signin"><div class="wrap signin-in">
      <div class="signin-form">
        <h1>Sign in to Workbench</h1>
        <p class="sub">Pick up where you left off on any device. No password: we email you a link.</p>
        <form class="acct" novalidate>
          <label for="em">Email</label><input id="em" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>
          <div class="markrow left"><button class="btn wide" type="submit">Email me a sign-in link</button></div>
          <p class="hint small">New here? The same link creates your free account.</p>
        </form>
        <div class="acct step2" hidden><p>We sent a sign-in email to <b class="em2"></b>. Open it on this device and tap the link.</p>
          <p class="hint">If the email shows a 6-digit code instead, enter it here.</p>
          <div class="codeRow"><input class="code6" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="Code" aria-label="Sign-in code"><button class="btn vf">Sign in</button></div>
          <p class="hint small">Didn’t get it? Check spam, or <button class="linkbtn again" type="button">send it again</button>.</p></div>
        <p class="skip-acct"><a href="#/">Continue without an account</a>. Your progress still saves on this device.</p>
      </div>
      <div class="signin-why">
        <div class="why-art">${C.map((c, i) => `<div class="wa wa${i}">${Catalog.cover(c)}</div>`).join('')}</div>
        <h2>What signing in keeps in sync</h2>
        <ul class="why-list">
          ${[['Course progress', 'Every completed video, reading, quiz and project.'], ['Notes and saved lessons', 'Timestamped notes and bookmarks on every device.'], ['Your review schedule', 'Spaced review picks up wherever you are.'], ['Certificates', 'Earned once, available everywhere you sign in.']].map(([t, d]) => `<li>${App.ICON.check}<div><b>${t}</b><span>${d}</span></div></li>`).join('')}
        </ul>
      </div>
    </div></section>`;
    const form = main.querySelector('form'), s2 = main.querySelector('.step2');
    let email = '';
    const send = async () => {
      email = main.querySelector('#em').value.trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) return App.toast('Enter a valid email address');
      const btn = form.querySelector('button'); btn.disabled = true; btn.textContent = 'Sending…';
      try { await Sync.sendCode(email); form.hidden = true; s2.hidden = false; s2.querySelector('.em2').textContent = email; }
      catch (e) { App.toast(/lib|fetch|network/i.test(String(e && e.message)) ? 'Sign-in isn’t available here. Open Workbench at its own web address to sign in.' : 'Couldn’t send the email. Wait a minute and try again.'); }
      btn.disabled = false; btn.textContent = 'Email me a sign-in link';
    };
    form.onsubmit = (e) => { e.preventDefault(); send(); };
    s2.querySelector('.again').onclick = () => { form.hidden = false; s2.hidden = true; };
    s2.querySelector('.vf').onclick = async () => {
      try { await Sync.verify(email, s2.querySelector('.code6').value); App.toast('Signed in. Syncing your progress.'); account(); }
      catch (e) { App.toast('That code didn’t work. Check it and try again.'); }
    };
  }

  return { itemExtras, bookmarkBtn, notesPage, listen, prompts, review, account, promptCount: () => collect().length };
})();
