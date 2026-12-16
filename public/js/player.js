/* Lesson video: animated slides synced to pre-recorded narration (media/audio/<id>.mp3 + .json timings),
   with captions, chapters and a clickable transcript. Without audio files it plays silently with captions. */
window.Player = (function () {
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
  const fmt = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const I = {
    play: '<svg viewBox="0 0 24 24"><path d="M7 4.6v14.8L19.2 12z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><rect x="6.2" y="4.6" width="4" height="14.8" rx="1" fill="currentColor"/><rect x="13.8" y="4.6" width="4" height="14.8" rx="1" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/><text x="12" y="15.5" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none" font-family="sans-serif" font-weight="700">10</text></svg>',
    fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/><text x="12" y="15.5" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none" font-family="sans-serif" font-weight="700">10</text></svg>',
    cc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10.5 10.2a2 2 0 1 0 0 3.6M17 10.2a2 2 0 1 0 0 3.6" stroke-linecap="round"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  };

  function scene(sc, ctx) {
    const list = (a) => '<ul class="sl-list">' + a.map((x) => `<li class="rv">${md(x)}</li>`).join('') + '</ul>';
    const foot = `<div class="sl-foot"><span>${esc(ctx.footer)}</span><span>Workbench</span></div>`;
    switch (sc.type) {
      case 'title':
        return `<div class="sl sl-title" style="--c:${ctx.color}"><div class="sl-art">${ctx.cover}</div><div class="sl-tx">${sc.kicker ? `<div class="sl-kick">${esc(sc.kicker)}</div>` : ''}<h2>${md(sc.title)}</h2>${sc.sub ? `<p>${md(sc.sub)}</p>` : ''}</div></div>`;
      case 'points':
        return `<div class="sl"><h3>${md(sc.title)}</h3>${list(sc.items)}${foot}</div>`;
      case 'modules':
        return `<div class="sl"><h3>${md(sc.title)}</h3><ol class="sl-mods">${sc.items.map((x, i) => `<li class="rv"><span>${i + 1}</span>${md(x)}</li>`).join('')}</ol>${foot}</div>`;
      case 'flow':
        return `<div class="sl"><h3>${md(sc.title)}</h3><ol class="sl-flow n${sc.steps.length}">${sc.steps.map((s, i) => `<li class="rv"><span class="dot">${i + 1}</span><span class="lb">${md(s)}</span></li>`).join('')}</ol>${foot}</div>`;
      case 'compare':
        return `<div class="sl"><h3>${md(sc.title)}</h3><div class="sl-cmp"><div class="rv a"><h4>${esc(sc.left.label)}</h4>${list(sc.left.items)}</div><div class="rv b"><h4>${esc(sc.right.label)}</h4>${list(sc.right.items)}</div></div>${foot}</div>`;
      case 'term': {
        const line = (l) => { const t = typeof l === 'string' ? l : l.t; const h = esc(t).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>'); return `<div class="rv${l.dim ? ' dim' : ''}">${h || '&nbsp;'}</div>`; };
        return `<div class="sl">${sc.title ? `<h3>${md(sc.title)}</h3>` : ''}<div class="sl-term">${sc.lines.map(line).join('')}</div>${foot}</div>`;
      }
      case 'stat':
        return `<div class="sl sl-stat"><div class="big">${esc(sc.value)}</div><p class="rv">${md(sc.label)}</p>${foot}</div>`;
      case 'key':
        return `<div class="sl sl-key">${sc.kicker ? `<div class="sl-kick">${esc(sc.kicker)}</div>` : ''}<p>${md(sc.text)}</p>${foot}</div>`;
      case 'case':
        return `<div class="sl sl-case"><div class="cs-card"><div class="cs-head"><span class="av">${esc(ctx.initials || sc.name[0])}</span><div><b>${esc(sc.name)}</b><small>${esc(sc.role)}</small></div><span class="tag">Case study</span></div>${list(sc.bullets)}</div>${foot}</div>`;
      default:
        return `<div class="sl"><h3>${md(sc.title || '')}</h3>${foot}</div>`;
    }
  }
  const STAGGER = { points: 1, modules: 1, flow: 1, compare: 1, term: 1, case: 1 };

  function estimate(video) {
    let t = 0.4; const scenes = [];
    video.scenes.forEach((sc) => {
      const st = t, ss = [];
      (sc.say.match(/[^.!?]+(?:[.!?]+["')\]]*|$)/g) || [sc.say]).map((x) => x.trim()).filter(Boolean).forEach((x) => { const d = x.split(/\s+/).length / 2.6; ss.push({ t: +t.toFixed(2), e: +(t + d).toFixed(2), text: x.replace(/\*\*/g, '') }); t += d + 0.32; });
      t += 0.6; scenes.push({ t: st, e: t, s: ss });
    });
    return { duration: t, scenes, silent: true };
  }

  async function create(root, item, ctx, opts = {}) {
    const video = item.video;
    let timing = null, audio = null;
    try { const r = await fetch(`media/audio/${item.media}.json`); if (r.ok) timing = await r.json(); } catch (e) {}
    if (timing && timing.scenes && timing.scenes.length === video.scenes.length) { audio = new Audio(`media/audio/${item.media}.mp3`); audio.preload = 'metadata'; }
    else timing = estimate(video);
    const D = timing.duration, prefs = Store.prefs();

    root.innerHTML = `
      <div class="vp" tabindex="0" aria-label="Lesson video">
        <div class="vp-stage"><div class="vp-slide"></div>
          <button class="vp-big" aria-label="Play video">${I.play}</button></div><div class="vp-cap" aria-hidden="true"></div>
        <div class="vp-bar">
          <div class="vp-track" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="${Math.round(D)}" aria-valuenow="0">
            <div class="vp-buf"></div><div class="vp-fill"></div>${timing.scenes.slice(1).map((s) => `<i style="left:${(s.t / D) * 100}%"></i>`).join('')}<div class="vp-knob"></div></div>
          <div class="vp-ctl">
            <button data-a="play" aria-label="Play">${I.play}</button>
            <button data-a="back" aria-label="Back 10 seconds">${I.back}</button>
            <button data-a="fwd" aria-label="Forward 10 seconds">${I.fwd}</button>
            <span class="vp-time">0:00 / ${fmt(D)}</span>
            <span class="vp-ch"></span>
            <button data-a="speed" class="vp-speed" aria-label="Playback speed">${prefs.speed}×</button>
            <button data-a="cc" aria-label="Captions" aria-pressed="${prefs.captions}">${I.cc}</button>
            <button data-a="full" aria-label="Full screen">${I.full}</button>
          </div>
        </div>
      </div>
      ${timing.silent ? '<p class="vp-note">Narration audio for this video is still being added. Captions and the transcript play in the meantime.</p>' : ''}
      <section class="tr" aria-label="Transcript">
        <div class="tr-head"><h3>Transcript</h3><label class="tr-follow"><input type="checkbox" checked> Follow along</label></div>
        <div class="tr-body">${timing.scenes.map((s, i) => `<div class="tr-sec"><button class="tr-ch" data-t="${s.t}">${fmt(s.t)} · ${esc(video.scenes[i].chapter || '')}</button><p>${s.s.map((x) => `<span data-t="${x.t}">${esc(x.text)} </span>`).join('')}</p></div>`).join('')}</div>
      </section>`;

    const $ = (q) => root.querySelector(q);
    const vp = $('.vp'), slide = $('.vp-slide'), cap = $('.vp-cap'), big = $('.vp-big'), fill = $('.vp-fill'), knob = $('.vp-knob'), buf = $('.vp-buf'), track = $('.vp-track'), time = $('.vp-time'), chEl = $('.vp-ch');
    const spans = [...root.querySelectorAll('.tr-body span')], trBody = $('.tr-body'), follow = $('.tr-follow input');
    const flat = timing.scenes.flatMap((s) => s.s);
    let cur = -1, started = false, playing = false, t0 = 0, base = 0, raf = 0, maxT = 0, ended = false, lastSent = -1;
    const rate = () => Store.prefs().speed;

    // clock
    const now = () => (audio ? audio.currentTime : playing ? base + ((performance.now() - t0) / 1000) * rate() : base);
    function setT(t) { t = Math.max(0, Math.min(D - 0.05, t)); if (audio) audio.currentTime = t; base = t; t0 = performance.now(); ended = false; tick(true); }

    function show(i) {
      cur = i; slide.innerHTML = scene(video.scenes[i], ctx); slide.firstElementChild.classList.add('enter');
      chEl.textContent = video.scenes[i].chapter || '';
    }
    function reveal(i, t) {
      const sc = video.scenes[i], els = [...slide.querySelectorAll('.rv')];
      if (!STAGGER[sc.type]) { els.forEach((e) => e.classList.add('in')); return; }
      const ss = timing.scenes[i].s, n = els.length, S = ss.length;
      els.forEach((e, j) => {
        const k = S > 1 ? Math.min(S - 1, Math.round(((j + 1) * (S - 1)) / n)) : 0;
        const at = S > 1 ? ss[k].t - 0.15 : timing.scenes[i].t + ((j + 1) / (n + 1)) * (timing.scenes[i].e - timing.scenes[i].t);
        e.classList.toggle('in', t >= at || ended);
      });
    }
    function tick(force) {
      const t = now();
      let i = timing.scenes.length - 1; while (i > 0 && timing.scenes[i].t > t) i--;
      if (i !== cur) show(i);
      reveal(i, t);
      let si = -1; for (let k = 0; k < flat.length; k++) { if (flat[k].t <= t + 0.05) si = k; else break; }
      if (si !== lastSent) {
        lastSent = si; spans.forEach((s, k) => s.classList.toggle('on', k === si));
        cap.textContent = si >= 0 && Store.prefs().captions ? flat[si].text : '';
        if (si >= 0 && follow.checked && (playing || force)) { const el = spans[si], top = el.offsetTop - trBody.offsetTop - 40; trBody.scrollTo({ top, behavior: 'smooth' }); }
      }
      const p = Math.min(1, t / D);
      fill.style.width = knob.style.left = p * 100 + '%';
      track.setAttribute('aria-valuenow', Math.round(t));
      time.textContent = `${fmt(t)} / ${fmt(D)}`;
      maxT = Math.max(maxT, t);
      if (maxT / D > 0.9) opts.onWatched && opts.onWatched();
      if (!audio && playing && t >= D - 0.06) finish();
      if (playing) raf = requestAnimationFrame(() => tick());
    }
    function setIcon() { const b = $('[data-a="play"]'); b.innerHTML = playing ? I.pause : I.play; b.setAttribute('aria-label', playing ? 'Pause' : 'Play'); big.hidden = playing || (started && !ended); vp.classList.toggle('is-playing', playing); }
    function play() {
      if (ended) setT(0);
      playing = true; started = true; t0 = performance.now(); setIcon();
      if (audio) { audio.playbackRate = rate(); const p = audio.play(); if (p && p.catch) p.catch(() => { playing = false; setIcon(); App.toast('Tap play again to start the audio'); }); }
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => tick());
    }
    function pause() { base = now(); playing = false; if (audio) audio.pause(); cancelAnimationFrame(raf); setIcon(); tick(); }
    function finish() { playing = false; ended = true; base = D; cancelAnimationFrame(raf); setIcon(); big.setAttribute('aria-label', 'Replay'); tick(); opts.onWatched && opts.onWatched(); opts.onEnd && opts.onEnd(); }
    if (audio) {
      audio.addEventListener('ended', finish);
      audio.addEventListener('progress', () => { try { if (audio.buffered.length) buf.style.width = (audio.buffered.end(audio.buffered.length - 1) / D) * 100 + '%'; } catch (e) {} });
      audio.addEventListener('pause', () => { if (playing && !audio.ended) { playing = false; setIcon(); } });
    }

    big.onclick = play;
    $('[data-a="play"]').onclick = () => (playing ? pause() : play());
    $('[data-a="back"]').onclick = () => setT(now() - 10);
    $('[data-a="fwd"]').onclick = () => setT(now() + 10);
    $('[data-a="speed"]').onclick = (e) => {
      const L = [0.75, 1, 1.25, 1.5, 1.75, 2], nx = L[(L.indexOf(rate()) + 1) % L.length] || 1;
      base = now(); t0 = performance.now(); Store.setPref('speed', nx); if (audio) audio.playbackRate = nx; e.currentTarget.textContent = nx + '×';
    };
    $('[data-a="cc"]').onclick = (e) => { const v = !Store.prefs().captions; Store.setPref('captions', v); e.currentTarget.setAttribute('aria-pressed', v); lastSent = -2; tick(); };
    $('[data-a="full"]').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : (vp.requestFullscreen || vp.webkitRequestFullscreen).call(vp); } catch (e) {} };
    const seekEv = (ev) => { const r = track.getBoundingClientRect(); setT(((ev.clientX - r.left) / r.width) * D); };
    track.addEventListener('pointerdown', (ev) => { seekEv(ev); track.setPointerCapture(ev.pointerId); const mv = (e) => seekEv(e); track.addEventListener('pointermove', mv); track.addEventListener('pointerup', () => track.removeEventListener('pointermove', mv), { once: true }); });
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { setT(now() + 5); e.preventDefault(); } if (e.key === 'ArrowLeft') { setT(now() - 5); e.preventDefault(); } });
    vp.addEventListener('keydown', (e) => { if (e.target === vp && (e.key === ' ' || e.key === 'k')) { e.preventDefault(); playing ? pause() : play(); } });
    root.querySelectorAll('[data-t]').forEach((el) => el.addEventListener('click', () => { setT(+el.dataset.t + 0.01); if (!playing) play(); }));

    show(0); tick(); slide.querySelectorAll('.rv').forEach((e) => e.classList.add('in'));
    return { destroy() { playing = false; cancelAnimationFrame(raf); if (audio) { audio.pause(); audio.src = ''; } }, duration: D, silent: !!timing.silent, time: () => now(), seek(t) { setT(t); if (!playing) play(); }, line() { const t = now(); let k = -1; for (let i = 0; i < flat.length; i++) { if (flat[i].t <= t + 0.05) k = i; else break; } return k >= 0 ? flat[k].text : ''; } };
  }
  return { create, md, esc, fmt };
})();
