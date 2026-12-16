/* Narrated animated lesson video.
   A video is a list of scenes. Each scene has a layout and a `say` script.
   The browser's own speech engine reads the script (free, works offline); with narration off,
   scenes run on a timer and captions carry the words. */
window.Player = (function () {
  const WPS = 2.55; // spoken words per second at 1x
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
  const sentences = (t) => (t.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || [t]).map((x) => x.trim()).filter(Boolean);
  const words = (t) => t.split(/\s+/).filter(Boolean).length;
  const fmt = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const icon = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9.5 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l10.5-7z"/></svg>',
    cc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 10.5a2 2 0 1 0 0 3M16.5 10.5a2 2 0 1 0 0 3"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  };

  function renderScene(sc) {
    const items = (arr, cls = '') => '<ul>' + arr.map((x) => `<li class="reveal ${cls}">${md(x)}</li>`).join('') + '</ul>';
    switch (sc.type) {
      case 'title':
        return `${sc.kicker ? `<div class="kick">${esc(sc.kicker)}</div>` : ''}<div class="big">${md(sc.title)}</div>${sc.sub ? `<div class="sub reveal">${md(sc.sub)}</div>` : ''}`;
      case 'points':
        return `<h2>${md(sc.title)}</h2>${items(sc.items)}`;
      case 'flow':
        return `<h2>${md(sc.title)}</h2><div class="flowrow">${sc.steps.map((s, i) => `${i ? '<span class="arr reveal" aria-hidden="true">→</span>' : ''}<div class="box reveal"><span class="no">${i + 1}</span>${md(s)}</div>`).join('')}</div>`;
      case 'compare':
        return `<h2>${md(sc.title)}</h2><div class="cmp"><div class="bad reveal"><h3>${esc(sc.left.label)}</h3>${items(sc.left.items)}</div><div class="good reveal"><h3>${esc(sc.right.label)}</h3>${items(sc.right.items)}</div></div>`;
      case 'term':
        return `${sc.title ? `<h2>${md(sc.title)}</h2>` : ''}<div class="term">${sc.lines.map((l) => `<div class="reveal">${l.hl ? esc(l.t).replace(/\[\[(.+?)\]\]/g, '<span class="hl">$1</span>') : l.dim ? `<span class="dim">${esc(l.t)}</span>` : esc(l.t ?? l).replace(/\[\[(.+?)\]\]/g, '<span class="hl">$1</span>')}</div>`).join('')}</div>`;
      case 'stat':
        return `<div class="statv">${esc(sc.value)}</div><div class="sub reveal">${md(sc.label)}</div>${sc.source ? `<div class="note">${esc(sc.source)}</div>` : ''}`;
      case 'key':
        return `${sc.kicker ? `<div class="kick">${esc(sc.kicker)}</div>` : ''}<h2 style="max-width:26ch">${md(sc.text)}</h2>`;
      default:
        return `<h2>${md(sc.title || '')}</h2>`;
    }
  }

  let voices = [];
  const synth = window.speechSynthesis;
  function loadVoices() { voices = synth ? synth.getVoices().filter((v) => /^en/i.test(v.lang)) : []; }
  if (synth) { loadVoices(); synth.addEventListener && synth.addEventListener('voiceschanged', loadVoices); }
  function pickVoice(pref) {
    if (!voices.length) loadVoices();
    if (pref) { const v = voices.find((v) => v.name === pref); if (v) return v; }
    const rank = (v) => (/premium|enhanced|natural|neural/i.test(v.name) ? 0 : /samantha|ava|allison|google us english|aria|jenny|zoe|serena/i.test(v.name) ? 1 : /en-us/i.test(v.lang) ? 2 : 3);
    return voices.slice().sort((a, b) => rank(a) - rank(b))[0] || null;
  }

  function create(root, video, opts = {}) {
    const prefs = Store.prefs();
    const scenes = video.scenes.map((sc) => {
      const sents = sentences(sc.say);
      const wc = sents.map(words);
      const total = wc.reduce((a, b) => a + b, 0);
      return { sc, sents, wc, est: Math.max(3.5, total / WPS + 0.9) };
    });
    const starts = []; let acc = 0;
    scenes.forEach((s) => { starts.push(acc); acc += s.est; });
    const TOTAL = acc;

    root.innerHTML = `
      <div class="player">
        <div class="stage" aria-live="off"><div class="scene"></div>
          <button class="bigplay" aria-label="Play lesson video">${icon.play}</button></div>
        <div class="caption" aria-live="polite"></div>
        <div class="ctrl">
          <button data-a="play" aria-label="Play">${icon.play}</button>
          <button data-a="prev" aria-label="Previous scene">${icon.prev}</button>
          <button data-a="next" aria-label="Next scene">${icon.next}</button>
          <div class="mtape" role="slider" aria-label="Video position" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="fill"></div><div class="ticks"></div>${starts.slice(1).map((s) => `<i class="mk" style="left:${(s / TOTAL) * 100}%"></i>`).join('')}</div>
          <span class="time">0:00 / ${fmt(TOTAL)}</span>
          <button class="speed" data-a="speed" aria-label="Playback speed">${prefs.speed}×</button>
          <button data-a="voice" aria-label="Narration on or off">${prefs.narrate ? icon.vol : icon.mute}</button>
          <button data-a="cc" aria-label="Captions on or off" aria-pressed="true">${icon.cc}</button>
        </div>
      </div>
      <div class="vmeta"><span>${scenes.length} scenes · about ${Math.max(1, Math.round(TOTAL / 60))} min · voice narration uses your device's built-in voices</span>
        <label>Voice <select class="vsel"><option value="">Best available</option></select></label></div>
      <div class="chapters" role="list">${scenes.map((s, i) => `<button role="listitem" data-ch="${i}"><span>${fmt(starts[i])}</span>${esc(s.sc.chapter || s.sc.title || s.sc.text || '').replace(/\*\*/g, '')}</button>`).join('')}</div>`;

    const $ = (q) => root.querySelector(q);
    const stage = $('.scene'), cap = $('.caption'), fill = $('.fill'), time = $('.time'), tape = $('.mtape'), big = $('.bigplay');
    const vsel = $('.vsel');
    const fillVoices = () => { loadVoices(); vsel.innerHTML = '<option value="">Best available</option>' + voices.map((v) => `<option ${v.name === prefs.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join(''); };
    fillVoices(); if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', fillVoices);
    vsel.onchange = () => { Store.setPref('voice', vsel.value); if (playing) restartScene(); };
    if (!synth) { $('[data-a="voice"]').hidden = true; vsel.parentElement.hidden = true; }

    let idx = 0, sentI = 0, playing = false, ended = false, token = 0, sceneT0 = 0, sceneOff = 0, raf = 0, captionsOn = true, timer = 0, maxSeen = 0;
    const speed = () => Store.prefs().speed;
    const narrate = () => Store.prefs().narrate && !!synth;

    function show(i) {
      idx = i; stage.innerHTML = renderScene(scenes[i].sc);
      [...root.querySelectorAll('.chapters button')].forEach((b, k) => b.classList.toggle('on', k === i));
    }
    function revealUpTo(frac) {
      const r = [...stage.querySelectorAll('.reveal')];
      const n = r.length; if (!n) return;
      r.forEach((el, k) => { if (frac >= (k / (n + 0.6)) * 0.85) el.classList.add('in'); });
    }
    function sceneElapsed() { return playing ? sceneOff + ((performance.now() - sceneT0) / 1000) * speed() : sceneOff; }
    function tick() {
      const s = scenes[idx];
      let e = Math.min(sceneElapsed(), s.est * 0.985);
      const frac = e / s.est;
      revealUpTo(frac);
      if (!narrate()) {
        // caption follows word position when silent
        let w = frac * s.wc.reduce((a, b) => a + b, 0), k = 0;
        while (k < s.wc.length - 1 && w > s.wc[k]) { w -= s.wc[k]; k++; }
        if (k !== sentI) { sentI = k; setCap(s.sents[k]); }
      }
      const t = starts[idx] + e;
      maxSeen = Math.max(maxSeen, t);
      fill.style.width = (t / TOTAL) * 100 + '%';
      tape.setAttribute('aria-valuenow', Math.round((t / TOTAL) * 100));
      time.textContent = fmt(t / speed()) + ' / ' + fmt(TOTAL / speed());
      if (playing) raf = requestAnimationFrame(tick);
    }
    function setCap(t) { cap.textContent = captionsOn ? t : ''; }

    function speakFrom(k, my) {
      const s = scenes[idx];
      if (k >= s.sents.length) { if (my === token) sceneDone(); return; }
      sentI = k; setCap(s.sents[k]);
      // keep the clock roughly in step with the sentence being spoken
      const before = s.wc.slice(0, k).reduce((a, b) => a + b, 0) / WPS;
      if (before > sceneElapsed()) { sceneOff = before; sceneT0 = performance.now(); }
      const u = new SpeechSynthesisUtterance(s.sents[k].replace(/\*\*/g, '').replace(/`/g, ''));
      const v = pickVoice(Store.prefs().voice); if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = speed(); u.pitch = 1;
      let done = false;
      const next = () => { if (done || my !== token) return; done = true; speakFrom(k + 1, my); };
      u.onend = next; u.onerror = (e) => { if (e.error === 'interrupted' || e.error === 'canceled') return; next(); };
      // safety net if a browser never fires onend
      clearTimeout(timer); timer = setTimeout(next, (s.wc[k] / WPS / speed()) * 1000 * 1.9 + 2500);
      synth.speak(u);
    }
    function sceneDone() {
      if (idx < scenes.length - 1) { startScene(idx + 1, 0); }
      else { finish(); }
    }
    function finish() {
      stopAudio(); playing = false; ended = true; cancelAnimationFrame(raf);
      sceneOff = scenes[idx].est; tick(); revealUpTo(1); setPlayIcon();
      big.hidden = false; big.setAttribute('aria-label', 'Replay');
      opts.onEnd && opts.onEnd();
    }
    function stopAudio() { token++; clearTimeout(timer); if (synth) synth.cancel(); }
    function startScene(i, offset) {
      stopAudio(); show(i); sceneOff = offset; sceneT0 = performance.now(); sentI = -1;
      const s = scenes[i];
      revealUpTo(offset / s.est);
      if (!playing) { tick(); setCap(s.sents[0]); return; }
      cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
      if (narrate()) {
        // start at the sentence nearest to the offset
        let w = offset * WPS, k = 0; while (k < s.wc.length - 1 && w >= s.wc[k]) { w -= s.wc[k]; k++; }
        const my = token; setTimeout(() => my === token && speakFrom(k, my), 60);
      } else {
        clearTimeout(timer);
        const my = token;
        const loop = () => { if (my !== token || !playing) return; if (sceneElapsed() >= s.est) sceneDone(); else timer = setTimeout(loop, 120); };
        loop();
      }
    }
    function restartScene() { startScene(idx, 0); }
    function play() {
      if (ended) { ended = false; maxSeen = 0; playing = true; big.hidden = true; startScene(0, 0); setPlayIcon(); return; }
      playing = true; big.hidden = true; setPlayIcon(); startScene(idx, sceneOff);
    }
    function pause() { sceneOff = sceneElapsed(); playing = false; stopAudio(); cancelAnimationFrame(raf); tick(); setPlayIcon(); }
    function setPlayIcon() { const b = $('[data-a="play"]'); b.innerHTML = playing ? icon.pause : icon.play; b.setAttribute('aria-label', playing ? 'Pause' : 'Play'); }
    function seekTime(t) {
      t = Math.max(0, Math.min(TOTAL - 0.01, t)); ended = false;
      let i = starts.length - 1; while (i > 0 && starts[i] > t) i--;
      startScene(i, t - starts[i]);
    }

    big.onclick = play;
    $('[data-a="play"]').onclick = () => (playing ? pause() : play());
    $('[data-a="prev"]').onclick = () => { ended = false; startScene(Math.max(0, sceneElapsed() > 2 ? idx : idx - 1), 0); };
    $('[data-a="next"]').onclick = () => { if (idx < scenes.length - 1) { ended = false; startScene(idx + 1, 0); } else finish(); };
    $('[data-a="speed"]').onclick = (e) => {
      const list = [0.85, 1, 1.15, 1.3, 1.5]; const cur = speed();
      const nx = list[(list.indexOf(cur) + 1) % list.length] || 1;
      Store.setPref('speed', nx); e.currentTarget.textContent = nx + '×'; if (playing) startScene(idx, sceneElapsed());
    };
    $('[data-a="voice"]').onclick = (e) => {
      const on = !Store.prefs().narrate; Store.setPref('narrate', on);
      e.currentTarget.innerHTML = on ? icon.vol : icon.mute; if (playing) startScene(idx, sceneElapsed());
    };
    $('[data-a="cc"]').onclick = (e) => { captionsOn = !captionsOn; e.currentTarget.setAttribute('aria-pressed', captionsOn); cap.style.display = captionsOn ? '' : 'none'; };
    const seekFromEvent = (ev) => { const r = tape.getBoundingClientRect(); seekTime(((ev.clientX - r.left) / r.width) * TOTAL); };
    tape.addEventListener('pointerdown', (ev) => { seekFromEvent(ev); tape.setPointerCapture(ev.pointerId); const mv = (e) => seekFromEvent(e); tape.addEventListener('pointermove', mv); tape.addEventListener('pointerup', () => tape.removeEventListener('pointermove', mv), { once: true }); });
    tape.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { seekTime(starts[idx] + sceneElapsed() + 10); e.preventDefault(); } if (e.key === 'ArrowLeft') { seekTime(starts[idx] + sceneElapsed() - 10); e.preventDefault(); } });
    root.querySelectorAll('[data-ch]').forEach((b) => (b.onclick = () => { ended = false; if (!playing) { playing = true; big.hidden = true; setPlayIcon(); } startScene(+b.dataset.ch, 0); }));
    root.addEventListener('keydown', (e) => { if (e.key === ' ' && e.target === root) { e.preventDefault(); playing ? pause() : play(); } });

    show(0); tick(); revealUpTo(0); setCap(scenes[0].sents[0]); cap.textContent = '';
    stage.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
    return { destroy() { stopAudio(); playing = false; cancelAnimationFrame(raf); }, total: TOTAL };
  }
  return { create, md, esc };
})();
