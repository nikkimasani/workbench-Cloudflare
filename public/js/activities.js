/* Practice activities. Every type is tap-first so it works on a phone.
   Each render(act, onDone) returns an element and calls onDone(scoreFraction) when checked. */
window.Activities = (function () {
  const { md, esc } = Player;
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = (a, seed = 7) => { a = a.slice(); let s = seed; for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KIND = { choice: 'Decide', versus: 'Compare', sort: 'Put in order', match: 'Match', classify: 'Sort into groups', spot: 'Spot the problems', build: 'Build a prompt', write: 'Write it yourself' };
  const shell = (a) => h(`<section class="act"><div class="kind">${KIND[a.kind] || 'Practice'}</div><h3>${md(a.title)}</h3>${a.ask ? `<p class="ask">${md(a.ask)}</p>` : ''}<div class="body"></div><div class="fbwrap"></div><div class="actfoot"></div></section>`);
  const feed = (el, cls, html) => { el.querySelector('.fbwrap').innerHTML = `<div class="feed ${cls}">${html}</div>`; };
  const verdict = (f) => (f >= 0.999 ? 'ok' : f >= 0.6 ? 'mid' : 'no');
  function footer(el, check, retry) {
    const f = el.querySelector('.actfoot');
    f.innerHTML = '';
    const c = h('<button class="go">Check</button>'); c.onclick = check; f.append(c);
    if (retry) { const r = h('<button class="go alt" hidden>Try again</button>'); r.onclick = retry; f.append(r); }
    return { checked() { c.hidden = true; const r = f.querySelector('.alt'); if (r) r.hidden = false; }, reset() { c.hidden = false; const r = f.querySelector('.alt'); if (r) r.hidden = true; } };
  }

  /* single best answer: scenarios, and side-by-side output comparisons */
  function choice(a, done) {
    const el = shell(a), body = el.querySelector('.body');
    const vs = a.kind === 'versus';
    body.innerHTML = `<div class="${vs ? 'versus' : 'opts'}">${a.options.map((o, i) => `<button class="opt" data-i="${i}">${vs ? `<span class="lab">${esc(o.label)}</span>` : ''}${vs ? esc(o.text) : md(o.text)}</button>`).join('')}</div>`;
    let pick = -1, locked = false;
    body.querySelectorAll('.opt').forEach((b) => (b.onclick = () => { if (locked) return; pick = +b.dataset.i; body.querySelectorAll('.opt').forEach((x) => x.classList.toggle('sel', x === b)); }));
    const ft = footer(el, () => {
      if (pick < 0) return feed(el, 'mid', 'Choose an answer first.');
      locked = true; ft.checked();
      body.querySelectorAll('.opt').forEach((b, i) => { const o = a.options[i]; if (o.correct) b.classList.add('right'); if (i === pick && !o.correct) b.classList.add('wrong'); });
      const o = a.options[pick];
      feed(el, o.correct ? 'ok' : 'no', `<b>${o.correct ? 'Right.' : 'Not this one.'}</b> ${md(o.why || '')}${!o.correct ? `<br><br><b>Better:</b> ${md(a.options.find((x) => x.correct).why || '')}` : ''}${a.takeaway ? `<br><br>${md(a.takeaway)}` : ''}`);
      done(o.correct ? 1 : 0.5);
    }, () => { locked = false; pick = -1; ft.reset(); el.querySelector('.fbwrap').innerHTML = ''; body.querySelectorAll('.opt').forEach((b) => (b.className = 'opt')); });
    return el;
  }

  /* reorder with up/down buttons (works with thumbs and keyboards) */
  function sort(a, done) {
    const el = shell(a), body = el.querySelector('.body');
    let order = shuffle(a.items.map((_, i) => i), a.items.length * 3 + 1);
    if (order.every((v, i) => v === i)) order.reverse();
    const draw = (mark) => {
      body.innerHTML = `<ol class="sortlist">${order.map((v, p) => `<li class="${mark ? (v === p ? 'right' : 'wrong') : ''}"><span>${md(a.items[v])}</span><button class="mv" data-p="${p}" data-d="-1" aria-label="Move up" ${p === 0 || mark ? 'disabled' : ''}>↑</button><button class="mv" data-p="${p}" data-d="1" aria-label="Move down" ${p === order.length - 1 || mark ? 'disabled' : ''}>↓</button></li>`).join('')}</ol>`;
      body.querySelectorAll('.mv').forEach((b) => (b.onclick = () => { const p = +b.dataset.p, q = p + +b.dataset.d; [order[p], order[q]] = [order[q], order[p]]; draw(); body.querySelectorAll('.mv')[q * 2 + (+b.dataset.d < 0 ? 0 : 1)]?.focus(); }));
    };
    draw();
    const ft = footer(el, () => {
      const right = order.filter((v, p) => v === p).length, f = right / order.length;
      draw(true); ft.checked();
      feed(el, verdict(f), `<b>${right} of ${order.length} in the right place.</b> ${f < 1 ? 'The correct order:' : ''}${f < 1 ? `<ol>${a.items.map((x) => `<li>${md(x)}</li>`).join('')}</ol>` : ''} ${md(a.why || '')}`);
      done(f);
    }, () => { ft.reset(); el.querySelector('.fbwrap').innerHTML = ''; draw(); });
    return el;
  }

  /* tap a term, then tap its match */
  function match(a, done) {
    const el = shell(a), body = el.querySelector('.body');
    const right = shuffle(a.pairs.map((_, i) => i), a.pairs.length + 5);
    let sel = null, pairs = {}, locked = false;
    const draw = () => {
      body.innerHTML = `<div class="match"><div class="col">${a.pairs.map((p, i) => `<button class="opt ${sel === i ? 'sel' : ''} ${pairs[i] != null ? 'paired' : ''}" data-l="${i}">${pairs[i] != null ? `<span class="pn">${i + 1}</span>` : ''}${md(p[0])}</button>`).join('')}</div>
        <div class="col">${right.map((r) => { const owner = Object.keys(pairs).find((k) => pairs[k] === r); return `<button class="opt ${owner != null ? 'paired' : ''}" data-r="${r}">${owner != null ? `<span class="pn">${+owner + 1}</span>` : ''}${md(a.pairs[r][1])}</button>`; }).join('')}</div></div>`;
      body.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => { if (locked) return; sel = +b.dataset.l; delete pairs[sel]; draw(); }));
      body.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => { if (locked || sel == null) return; const r = +b.dataset.r; for (const k in pairs) if (pairs[k] === r) delete pairs[k]; pairs[sel] = r; const nx = a.pairs.findIndex((_, i) => pairs[i] == null); sel = nx < 0 ? null : nx; draw(); }));
    };
    sel = 0; draw();
    const ft = footer(el, () => {
      if (Object.keys(pairs).length < a.pairs.length) return feed(el, 'mid', 'Match every item first. Tap an item on the left, then its partner.');
      locked = true; ft.checked();
      let ok = 0; a.pairs.forEach((_, i) => { const good = pairs[i] === i; if (good) ok++; body.querySelector(`[data-l="${i}"]`).classList.add(good ? 'right' : 'wrong'); });
      const f = ok / a.pairs.length;
      feed(el, verdict(f), `<b>${ok} of ${a.pairs.length} matched.</b>${f < 1 ? '<ul>' + a.pairs.map((p) => `<li><b>${md(p[0])}</b>: ${md(p[1])}</li>`).join('') + '</ul>' : ''}`);
      done(f);
    }, () => { locked = false; pairs = {}; sel = 0; ft.reset(); el.querySelector('.fbwrap').innerHTML = ''; draw(); });
    return el;
  }

  /* put each item in a bucket */
  function classify(a, done) {
    const el = shell(a), body = el.querySelector('.body');
    const items = shuffle(a.items, a.items.length + 11);
    const pick = {};
    const draw = (mark) => {
      body.innerHTML = `<div class="cls">${items.map((it, i) => `<div class="row ${mark ? (pick[i] === it.bucket ? 'right' : 'wrong') : ''}"><p>${md(it.text)}</p><div class="seg">${a.buckets.map((bk, j) => `<button data-i="${i}" data-b="${j}" class="${pick[i] === j ? 'on' : ''}" ${mark ? 'disabled' : ''}>${esc(bk)}</button>`).join('')}</div>${mark && it.why ? `<div class="fb">${pick[i] === it.bucket ? '' : `<b>${esc(a.buckets[it.bucket])}.</b> `}${md(it.why)}</div>` : ''}</div>`).join('')}</div>`;
      body.querySelectorAll('.seg button').forEach((b) => (b.onclick = () => { pick[+b.dataset.i] = +b.dataset.b; draw(); }));
    };
    draw();
    const ft = footer(el, () => {
      if (Object.keys(pick).length < items.length) return feed(el, 'mid', 'Pick a group for every item first.');
      draw(true); ft.checked();
      const ok = items.filter((it, i) => pick[i] === it.bucket).length, f = ok / items.length;
      feed(el, verdict(f), `<b>${ok} of ${items.length} right.</b> ${md(a.why || '')}`);
      done(f);
    }, () => { for (const k in pick) delete pick[k]; ft.reset(); el.querySelector('.fbwrap').innerHTML = ''; draw(); });
    return el;
  }

  /* tap the lines that have a problem */
  function spot(a, done) {
    const el = shell(a), body = el.querySelector('.body');
    const sel = new Set();
    const draw = (mark) => {
      body.innerHTML = `<div class="spot">${a.lines.map((l, i) => {
        let c = sel.has(i) ? 'sel' : '';
        if (mark) c = l.flaw ? (sel.has(i) ? 'right' : 'missed') : sel.has(i) ? 'wrong' : '';
        return `<button data-i="${i}" class="${c}" aria-pressed="${sel.has(i)}" ${mark ? 'disabled' : ''}>${md(l.text)}${mark && l.flaw ? `<span class="why">${sel.has(i) ? 'Caught: ' : 'Missed: '}${md(l.flaw)}</span>` : ''}${mark && !l.flaw && sel.has(i) ? `<span class="why">This line is fine${l.note ? ': ' + md(l.note) : '.'}</span>` : ''}</button>`;
      }).join('')}</div>`;
      body.querySelectorAll('button').forEach((b) => (b.onclick = () => { const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); draw(); }));
    };
    draw();
    const flaws = a.lines.map((l, i) => (l.flaw ? i : -1)).filter((i) => i >= 0);
    const ft = footer(el, () => {
      draw(true); ft.checked();
      const caught = flaws.filter((i) => sel.has(i)).length, falsePos = [...sel].filter((i) => !a.lines[i].flaw).length;
      const f = Math.max(0, (caught - falsePos * 0.5) / flaws.length);
      feed(el, verdict(f), `<b>You caught ${caught} of ${flaws.length}${falsePos ? `, with ${falsePos} false alarm${falsePos > 1 ? 's' : ''}` : ''}.</b> ${md(a.why || '')}`);
      done(f);
    }, () => { sel.clear(); ft.reset(); el.querySelector('.fbwrap').innerHTML = ''; draw(); });
    return el;
  }

  /* assemble a prompt from parts; each choice carries a score and a note */
  function build(a, done) {
    const el = shell(a), body = el.querySelector('.body');
    el.classList.add('build');
    const pick = {};
    const assembled = () => a.slots.map((s, i) => (pick[i] != null ? s.options[pick[i]].text : `[${s.label.toLowerCase()}]`)).join(a.joiner || '\n\n');
    const draw = () => {
      body.innerHTML = a.slots.map((s, i) => `<div class="slot"><b>${esc(s.label)}</b><div class="chips">${s.options.map((o, j) => `<button data-s="${i}" data-o="${j}" class="${pick[i] === j ? 'on' : ''}">${esc(o.text)}</button>`).join('')}</div></div>`).join('') + `<div class="out"><b>Your prompt</b><div class="code">${esc(assembled())}</div></div>`;
      body.querySelectorAll('.chips button').forEach((b) => (b.onclick = () => { pick[+b.dataset.s] = +b.dataset.o; draw(); }));
    };
    draw();
    const ft = footer(el, () => {
      if (Object.keys(pick).length < a.slots.length) return feed(el, 'mid', 'Pick one option for each part first.');
      ft.checked();
      const notes = a.slots.map((s, i) => s.options[pick[i]]);
      const f = notes.reduce((t, o) => t + (o.score || 0), 0) / a.slots.length;
      feed(el, verdict(f), `<b>Prompt strength: ${Math.round(f * 100)}%.</b><ul>${notes.map((o, i) => `<li><b>${esc(a.slots[i].label)}:</b> ${md(o.note)}</li>`).join('')}</ul>`);
      const cp = h('<button class="go tapeb">Copy prompt</button>');
      cp.onclick = () => copy(assembled());
      el.querySelector('.actfoot').append(cp);
      done(f);
    }, () => { for (const k in pick) delete pick[k]; ft.reset(); el.querySelector('.fbwrap').innerHTML = ''; el.querySelectorAll('.actfoot .tapeb').forEach((x) => x.remove()); draw(); });
    return el;
  }

  /* open writing with a model answer and a self-check rubric */
  function write(a, done) {
    const el = shell(a), body = el.querySelector('.body');
    const key = 'wb.write.' + a.id;
    body.innerHTML = `<textarea aria-label="Your answer" placeholder="${esc(a.placeholder || 'Write here')}"></textarea>`;
    const ta = body.querySelector('textarea');
    try { ta.value = localStorage.getItem(key) || ''; } catch (e) {}
    ta.oninput = () => { try { localStorage.setItem(key, ta.value); } catch (e) {} };
    const f = el.querySelector('.actfoot');
    const btn = h('<button class="go">Check my answer</button>');
    f.append(btn);
    btn.onclick = () => {
      if (ta.value.trim().split(/\s+/).length < (a.minWords || 12)) return feed(el, 'mid', `Write at least ${a.minWords || 12} words first. A rough draft is fine.`);
      btn.hidden = true;
      el.querySelector('.fbwrap').innerHTML = `<div class="feed mid"><b>Check it against this list.</b> Tick what your answer does.<ul class="checks">${a.rubric.map((r, i) => `<li><label><input type="checkbox" data-r="${i}"> <span>${md(r)}</span></label></li>`).join('')}</ul>${a.model ? `<details style="margin-top:12px"><summary><b>See a strong example</b></summary><div class="code" style="margin-top:8px">${esc(a.model)}</div></details>` : ''}<div class="actfoot"><button class="go fin">Save my self-check</button>${a.tryPrompt ? '<button class="go alt cpy">Copy as a prompt for Claude</button>' : ''}</div></div>`;
      const wrap = el.querySelector('.fbwrap');
      wrap.querySelector('.fin').onclick = () => {
        const n = wrap.querySelectorAll('input:checked').length, fr = n / a.rubric.length;
        wrap.querySelector('.fin').textContent = `Saved: ${n} of ${a.rubric.length}`;
        done(Math.max(fr, 0.6));
      };
      const c = wrap.querySelector('.cpy'); if (c) c.onclick = () => copy(a.tryPrompt.replace('{{answer}}', ta.value.trim()));
    };
    return el;
  }

  function copy(t) {
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => App.toast('Copied. Paste it into Claude.')).catch(() => {
      const ta = document.createElement('textarea'); ta.value = t; document.body.append(ta); ta.select(); try { document.execCommand('copy'); App.toast('Copied.'); } catch (e) {} ta.remove();
    });
  }

  function render(a, onDone) {
    const fn = { choice, versus: choice, sort, match, classify, spot, build, write }[a.kind];
    return fn ? fn(a, onDone) : h(`<div class="act">Unknown activity: ${esc(a.kind)}</div>`);
  }
  return { render, copy, KIND };
})();
