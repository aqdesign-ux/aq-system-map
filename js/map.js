/* The map page: twelve steps in four phases, the story of the highlighted one, and the parts behind the steps.
   Exactly one thing is highlighted, a step or a part. light() is the only way to change it. */
{
  const { $, esc, icon, tile, chevron, foot, sheet } = AQ.ui, M = AQ.content.map;
  const PERIOD = matchMedia('(hover: none)').matches ? 11000 : 8000;      // the automatic run stays this long on each step. Phones show less at a time, so reading takes longer
  const byId = Object.fromEntries(M.nodes.map(n => [n.id, n])), PATH = M.nodes.filter(n => n.step);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const FAILED = /^(retired|did not pass)$/i;
  const colour = n => n.check ? 'check' : FAILED.test(n.status) ? 'grey' : n.group;
  // What the cards show, as [id, phrase]: the things a step relies on, or the steps that use a part
  const near = n => n.uses || PATH.flatMap(p => p.uses.filter(u => u[0] === n.id).map(u => [p.id, u[1]]));
  const where = n => n.step ? `Step ${n.step} of ${PATH.length}${n.check ? ', checkpoint' : ''}` : M.groups[n.group].name + (n.status ? ', ' + n.status.toLowerCase() : '');

  let root, map, path, back, story, out, lines, uses, hold, steps, parts, buttons;
  let lit = null, at = 0, on = [];      // the highlighted thing, the last step, the buttons of all highlighted steps
  let opened = null, over = null, running = !calm.matches;  // open in the panel, below the pointer, the automatic run is switched on
  const button = id => buttons.find(b => b.dataset.id === id);

  /* ---- Markup ---- */
  const step = n => {
    const [first, ...rest] = n.name.split(' ');      // on two lines, a name breaks after its first word
    return `<li style="--i:${n.step - 1}"><button class="step" type="button" data-id="${n.id}" aria-label="${esc(`${n.name}, ${where(n).toLowerCase()}. ${n.line}`)}">${tile(n.icon, colour(n))}<span>${esc(first)}${rest.length ? ` <span>${esc(rest.join(' '))}</span>` : ''}</span></button></li>`;
  };
  const part = n => `<li><button class="node" type="button" data-id="${n.id}">${tile(n.icon, colour(n), 24)}<span>${esc(n.name)}</span></button></li>`;
  const card = ([id, text], i, column) => `<li style="--i:${i};--column:${column}"><button class="use card" type="button" data-id="${id}">${tile(byId[id].icon, colour(byId[id]))}<span><b>${esc(byId[id].name)}</b><small>${esc(text)}</small></span></button></li>`;

  function render(el) {
    root = el;
    root.firstElementChild.innerHTML = `<header class="page-head"><h1>${esc(M.title)}</h1><p class="lede">${AQ.sentences(M.intro)}</p></header>
      <div class="map" style="--period:${PERIOD}ms">
        <section class="path" aria-label="The path, twelve steps"><i class="back"></i>${M.phases.map(p => { const own = PATH.filter(n => n.phase === p.id); return `<div class="phase" data-phase="${p.id}"><h2>${esc(p.name)}</h2><ol start="${own[0].step}">${own.map(step).join('')}</ol></div>`; }).join('')}</section>
        <section class="story card" aria-label="Highlighted">
          <div class="text"><small></small><p></p></div><div class="out"><small>What comes out</small><b></b></div>
          <div class="act"><button class="link" type="button">Details${icon('ui-caret-right')}</button><button class="hold" type="button"></button></div>
        </section>
        <svg class="lines" aria-hidden="true"></svg>
        <ul class="uses"></ul>
        <section class="shelf" aria-labelledby="shelf-title"><header><h2 id="shelf-title">${esc(M.shelf.title)}</h2><p>${AQ.sentences(M.shelf.intro)}</p></header>
          <div class="groups">${Object.entries(M.groups).filter(([g]) => g !== 'path').map(([g, t]) => `<section class="group" data-group="${g}"><h3>${esc(t.name)}</h3><p>${esc(t.line)}</p><ul>${M.nodes.filter(n => n.group === g).map(part).join('')}</ul></section>`).join('')}</div></section>
      </div>${foot()}`;
    [map, path, back, story, out, lines, uses, hold] = ['.map', '.path', '.back', '.story', '.out', '.lines', '.uses', '.hold'].map(s => root.querySelector(s));
    [steps, parts, buttons] = ['.step', '.node', '.step, .node'].map(s => [...root.querySelectorAll(s)]);
    listen(); light(PATH[0].id, true); run(running);
  }

  /* ---- The highlight ---- */
  let settle = 0;
  // The path answers at once. What hangs below it fades, and comes back when the highlight has settled: moving quickly along the path shows no flashing cards
  function light(id, now = calm.matches) {
    if (id === lit) return;
    const n = byId[id], all = new Set([id, ...near(n).map(u => u[0])]);
    lit = id; if (n.step) at = n.step - 1;
    on = n.step ? [steps[at]] : steps.filter(b => all.has(b.dataset.id));
    steps.forEach((b, k) => {
      b.classList.toggle('on', on.includes(b)); b.classList.toggle('ahead', !all.has(b.dataset.id) && !(n.step && k < at));
      b.parentElement.classList.toggle('done', !!n.step && k < at); b.tabIndex = k === at ? 0 : -1;
    });
    for (const p of path.children) p.classList.toggle('on', on.some(b => p.contains(b)));
    const notches = [...story.querySelectorAll('.notch')];
    for (let k = notches.length; k < on.length; k++) story.prepend(Object.assign(document.createElement('i'), { className: 'notch' }));
    notches.slice(on.length).forEach(i => i.remove());
    map.classList.remove('still'); aim();
    clearTimeout(settle);
    if (now) fill(); else { map.classList.add('wait'); settle = setTimeout(fill, 110); }
    look();
  }
  function fill() {
    const n = byId[lit], list = near(n), all = new Set([lit, ...list.map(u => u[0])]), spots = columns(on.map(b => steps.indexOf(b)), list.length);
    map.classList.remove('wait');
    story.querySelector('.text small').textContent = where(n);
    story.querySelector('.text p').innerHTML = `<b>${esc(n.name)}.</b> ${esc(n.line)}`;
    if (n.out) { out.lastElementChild.textContent = n.out; story.lastElementChild.before(out); } else out.remove();
    uses.innerHTML = list.map((u, k) => card(u, k, spots[k])).join('');
    lines.innerHTML = list.map((u, k) => `<path pathLength="1" style="--i:${k};--c:var(--c-${colour(n.step ? n : byId[u[0]])})"/>`).join('');
    for (const b of parts) b.classList.toggle('on', all.has(b.dataset.id));
    back.remove(); if (n.back) path.prepend(back);      // put in anew, it draws itself again
    wire();
  }
  // The cards of a part stand in the columns nearest to its steps, in the order of the path
  function columns(ks, count) {
    const far = set => set.reduce((sum, c, i) => sum + Math.abs((c - .5) / 3 - (ks[i] + .5) / PATH.length), 0);
    return [[1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]].filter(s => s.length === count).sort((a, b) => far(a) - far(b))[0];
  }

  /* ---- Positions ---- */
  let width = 0;
  const middle = el => { const r = el.getBoundingClientRect(); return r.left + r.width / 2 - map.getBoundingClientRect().left; };
  // A notch below each highlighted step
  function aim() {
    const xs = on.map(middle), set = (el, name, v) => el.style.setProperty(name, v + 'px');
    width = map.clientWidth;
    story.querySelectorAll('.notch').forEach((i, k) => set(i, '--x', xs[k]));
    set(story, '--first', xs[0]); set(story, '--last', width - xs.at(-1));      // how far the outer notches are from the corners
  }
  // A line to each card, from the step it belongs to, and an arrow back to the step that takes over when something has to be done again
  function wire() {
    const n = byId[lit];
    if (n.back) back.style = `--from:${middle(on[0])}px; --to:${middle(button(n.back))}px; --c:var(--c-${colour(n)})`;
    const box = lines.getBoundingClientRect(), dot = devicePixelRatio, w = Math.round(2 * dot) / dot;
    const sharp = (v, from) => Math.round((from + v - w / 2) * dot) / dot + w / 2 - from;      // whole pixels of the screen, also in a zoomed browser
    lines.style.strokeWidth = w;
    const ends = [...lines.children].map((_, k) => [sharp(middle(on[k] || on[0]), box.left), sharp(middle(uses.children[k]), box.left)]);
    const meets = k => !n.step && ends.some(([a, z], j) => j !== k && Math.min(a, z) < Math.max(...ends[k]) + 6 && Math.max(a, z) > Math.min(...ends[k]) - 6);
    [...lines.children].forEach((p, k) => {
      const [x, q] = ends[k], s = Math.sign(q - x), r = Math.min(12, Math.abs(q - x) / 2);
      const y = sharp(box.height / 2 + (meets(k) ? (1 - k) * s * 5 : 0), box.top);      // lines of a part that would cross get a height of their own
      p.setAttribute('d', `M${x},-2V${y - r}A${r},${r} 0 0 ${s > 0 ? 0 : 1} ${x + s * r},${y}H${q - s * r}A${r},${r} 0 0 ${s > 0 ? 1 : 0} ${q},${y + r}V${box.height + 2}`);
    });
  }

  /* ---- The automatic run ---- */
  let timer = 0, due = null, eager = false;
  const held = () => opened || over || root.hidden || document.hidden || $('find').open || (!eager && map.querySelector(':focus-visible'));
  // Called whenever somebody starts or stops looking at something. One timer does two jobs: a part that is left gives way to the last step, a step to the next one
  function look(fresh) {
    const isStep = !!byId[lit].step, next = held() ? null : !isStep ? PATH[at].id : running ? PATH[(at + 1) % PATH.length].id : null;
    if (next === due && fresh !== true) return;
    clearTimeout(timer); due = next;
    steps.forEach((b, k) => b.parentElement.classList.toggle('run', !!next && isStep && k === at));
    if (next) timer = setTimeout(() => held() ? look() : light(next), isStep ? PERIOD : 600);
  }
  function run(yes) {
    running = yes;
    hold.innerHTML = icon(yes ? 'ui-pause' : 'ui-play'); hold.setAttribute('aria-label', (yes ? 'Pause' : 'Start') + ' the automatic run');
    look();
  }

  /* ---- Pointer, touch, keyboard ---- */
  let px, py, pt = 0, vx = 0, vy = 0, rest = 0, finger = null, turn = 0;
  // Only real movement counts: a page that scrolls or slides under a resting pointer changes nothing
  function point(e) {
    if (e.pointerType === 'touch' || (e.clientX === px && e.clientY === py)) return;
    const keep = e.timeStamp - pt < 80 ? .7 : 0;      // where it has been heading lately. A rest starts anew
    vx = vx * keep + e.clientX - (px ?? e.clientX); vy = vy * keep + e.clientY - (py ?? e.clientY);
    px = e.clientX; py = e.clientY; pt = e.timeStamp;
    const el = e.type === 'pointermove' ? e.target.closest('.step, .node, .use, .story') : null, id = el?.dataset.id;
    // The cards lie below the steps and above the parts. On its way there the pointer crosses others: they wait until it rests
    const side = opened || !el ? 0 : el.matches('.step') ? 1 : el.matches('.node') ? -1 : 0, passing = side * vy > Math.abs(vx) * .12;
    if (!el && !over && !opened && !byId[lit].step) return look(true);      // between a part and its cards, the part stays until the pointer rests
    if (el === over && !(side && id !== lit && (side > 0 || passing))) return;
    over = el; clearTimeout(rest);
    if (side > 0 && !passing) light(id);      // along the path the highlight follows at once
    else if (side) rest = setTimeout(light, 90, id);
    look();
  }
  function listen() {
    root.addEventListener('pointermove', point); root.addEventListener('pointerleave', point);
    root.addEventListener('click', e => {
      const b = e.target.closest('button'), id = b?.dataset.id;
      if (b === hold) { eager = !e.detail; return run(!running); }      // started from the keyboard, it runs although the focus is still on the button
      if (sheet.settling && e.detail > 1) return;
      if (!b) return sheet.isOpen && !e.target.closest('a') && sheet.close();
      if (e.detail && finger && !opened && b.matches('.step') && finger.was !== id) return light(id);      // the first tap highlights
      b.focus({ preventScroll: true });      // Safari does not focus a clicked button by itself
      AQ.link('map', id || lit);
    });
    // A finger on the map ends the automatic run. Sliding along the path picks steps, swiping over the card turns to the next or the previous one
    map.addEventListener('pointerdown', e => {
      finger = e.pointerType === 'touch' ? { x: e.clientX, was: lit, path: path.contains(e.target), card: !e.target.closest('.shelf') } : null;
      if (finger && !hold.contains(e.target)) run(false);
    });
    map.addEventListener('pointermove', e => {
      if (!finger || opened || e.pointerType !== 'touch') return;
      const far = e.clientX - finger.x;
      if (!finger.slides && Math.abs(far) < (finger.path ? 8 : 40)) return;
      if (finger.path) { const r = path.getBoundingClientRect(); light(PATH[Math.max(0, Math.min(PATH.length - 1, Math.floor((e.clientX - r.left) / r.width * PATH.length)))].id); }
      else if (finger.card && !finger.slides) light(PATH[Math.max(0, Math.min(PATH.length - 1, at - Math.sign(far)))].id);
      finger.slides = true;
    });
    path.addEventListener('keydown', e => {
      const k = steps.indexOf(e.target), to = { ArrowLeft: k - 1, ArrowUp: k - 1, ArrowRight: k + 1, ArrowDown: k + 1, Home: 0, End: PATH.length - 1 }[e.key];
      if (to === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault(); steps[to]?.focus();
    });
    map.addEventListener('focusin', e => { eager = false; if (!opened && e.target.matches('.step:focus-visible, .node:focus-visible')) light(e.target.dataset.id); look(); });
    map.addEventListener('focusout', look);
    document.addEventListener('visibilitychange', look);
    new MutationObserver(look).observe($('find'), { attributeFilter: ['open'] });
    const moved = () => { map.classList.add('still'); aim(); wire(); };
    addEventListener('resize', () => root.hidden || moved());
    new ResizeObserver(() => map.clientWidth && map.clientWidth !== width && moved()).observe(map);
    root.addEventListener('transitionend', e => e.target.contains(map) && wire());      // the page has slid aside or back
    $('sheet').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b && !root.hidden) { turn = b.dataset.dir; AQ.link('map', b.dataset.id); } });
  }

  /* ---- The detail panel ---- */
  const list = (title, rows) => rows.length ? `<section><h3>${title}</h3><ul class="list tiled">${rows.map(([id, text]) => `<li><button class="row" type="button" data-id="${id}">${tile(byId[id].icon, colour(byId[id]), 30)}<span class="main">${esc(byId[id].name)}<small>${esc(text)}</small></span>${chevron()}</button></li>`).join('')}</ul></section>` : '';
  const go = (n, dir) => n ? `<button class="link" type="button" data-id="${n.id}" data-dir="${dir}">${dir < 0 ? icon('ui-caret-left') : ''}<span><span class="sr">${dir < 0 ? 'Previous step: ' : 'Next step: '}</span>${esc(n.name)}</span>${dir > 0 ? icon('ui-caret-right') : ''}</button>` : '';
  const mark = () => { for (const b of buttons) b.dataset.id === opened ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); };

  function open(id) {
    if (!Object.hasOwn(byId, id)) return AQ.link('map');      // an unknown link leads to the plain page
    const n = byId[id], own = button(id), clicked = own === document.activeElement;
    opened = id; clearTimeout(rest);
    sheet.open({
      key: id,
      html: `<header class="sheet-top">${tile(n.icon, colour(n), 44)}<div><small>${esc(where(n))}</small><h2 id="sheet-title">${esc(n.name)}</h2></div></header>
        <p>${esc(n.line)}</p>
        <section><h3>${n.past ? 'What happened' : 'What happens'}</h3><ol class="steps">${n.what.map(t => `<li>${esc(t)}</li>`).join('')}</ol></section>
        <section><h3>Why it matters</h3><p>${esc(n.why)}</p></section>
        ${n.facts.length ? `<dl class="facts">${n.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
        ${list(n.step ? 'Relies on' : 'Used in', near(n))}
        ${list('Connected to', M.links.filter(l => l.a === id || l.b === id).map(l => [l.a === id ? l.b : l.a, l.text]))}
        ${n.terms.length ? `<p class="note">Also known as ${esc(n.terms.join(', '))}</p>` : ''}`,
      foot: n.step ? go(PATH[n.step - 2], -1) + go(PATH[n.step], 1) : '',
      focus: !turn, onClose: () => AQ.link('map')
    });
    if (turn) ($('sheet-foot').querySelector(`[data-dir="${turn}"]`) || $('sheet-body')).focus({ preventScroll: true });
    turn = 0; light(id); mark(); look();
    AQ.reveal(root, clicked && innerWidth > 900 ? own : path);      // what was clicked stays in view, otherwise the path comes into view
  }
  function closed() {
    if (!opened) return;
    const id = opened, now = document.activeElement;
    light(PATH[at].id, true);
    if (over?.dataset.id !== lit) over = null;      // the next movement of the pointer counts as arriving
    // Back to where the visitor came from, or to what was open last
    if (!map.contains(now) || (now.dataset.id && now.dataset.id !== id)) (uses.querySelector(`[data-id="${id}"]`) || button(id)).focus({ preventScroll: true });
    opened = null; mark(); look();
  }

  let visits = 0;
  AQ.pages.map = {
    render, open, closed,
    show() { path.classList.toggle('new', !visits++); look(true); },
    index: () => M.nodes.map(n => ({ item: n.id, name: n.name, line: n.line, icon: n.icon, colour: colour(n), extra: [M.groups[n.group].name, ...n.terms].join(' ') }))
  };
}
