/* What the pages share.
   AQ.reveal: brings the chosen card into view beside the detail panel. AQ.opens: cards, rows and steps that open the panel.
   AQ.views: a switch with one view behind each option. AQ.draw: the small drawings in the panel. The map uses AQ.reveal only. */

// Scroll bars that take up room, as on Windows, get the quiet style of base.css
{ const t = document.createElement('div'); t.style.cssText = 'position: absolute; overflow: scroll'; document.body.append(t); document.documentElement.classList.toggle('classic-bars', t.offsetWidth > t.clientWidth); t.remove(); }

/* Bring el into the part of the window that the bars and the panel leave free. root: the .page. instant: no soft scrolling.
   Up and down the page scrolls. Sideways the group that holds el steps aside: base.css does it while the panel is open, so nothing has to be undone on closing.
   The group is the outermost element around el inside .wrap, .block or [data-view]: a list, a track, the map. */
AQ.reveal = (root, el, instant) => {
  const { $, sheet } = AQ.ui, phone = innerWidth <= 700, r = el.getBoundingClientRect();
  let group = el; while (!group.parentElement.matches('.wrap, .block, [data-view]')) group = group.parentElement;
  for (const g of root.querySelectorAll('.aside')) if (g !== group) g.classList.remove('aside');
  group.classList.add('aside'); group.style.setProperty('--end', Math.ceil(r.right - group.getBoundingClientRect().left) + 'px');
  // The heights are those of #bar and #sheet in base.css
  const top = phone ? 20 : 88, bottom = innerHeight - (innerWidth <= 900 && sheet.isOpen ? $('sheet').offsetHeight + 24 : phone ? 100 : 24);
  const dy = r.top < top || r.height > bottom - top ? r.top - top : r.bottom > bottom ? r.bottom - bottom : 0;
  if (dy) root.scrollBy({ top: dy, behavior: instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
};

/* A card, row or step with a data-id opens the detail panel through the link.
   sets: lists of items that belong together. Back and Next in the panel stay inside one list.
   view(item, position, set): html of the panel. */
AQ.opens = (page, sets, view) => {
  const { $, esc, icon, sheet } = AQ.ui;
  let root, current = null, shown = null, step = 0;         // shown: the element last brought into view. step: -1 or 1 while Back or Next is being used
  const button = id => root.querySelector(`button[data-id="${id}"]`);
  const mark = id => { for (const b of root.querySelectorAll('[aria-current]')) b.removeAttribute('aria-current'); if (id) button(id).setAttribute('aria-current', 'true'); };
  const go = (x, dir) => x ? `<button class="link" type="button" data-id="${x.id}" data-dir="${dir}">${dir < 0 ? icon('ui-caret-left') : ''}<span><span class="sr">${dir < 0 ? 'Back: ' : 'Next: '}</span>${esc(x.name)}</span>${dir > 0 ? icon('ui-caret-right') : ''}</button>` : '';
  const reveal = (el, instant) => AQ.reveal(root, shown = el, instant);

  return {
    attach(el) {
      root = el;
      root.addEventListener('click', e => {
        const b = e.target.closest('button[data-id]');
        if (sheet.settling && e.detail > 1) return;                                                      // the second half of a double click
        if (b) { b.focus({ preventScroll: true }); AQ.link(page, b.dataset.id); }                    // Safari does not focus a clicked button by itself
        else if (sheet.isOpen && !e.target.closest('a, summary, .more')) sheet.close();
      });
      document.fonts?.ready.then(() => shown && reveal(shown, true));                                  // opened by a link before the web font was there
      addEventListener('resize', () => current && reveal(shown, true));
      // A closed row leaves the link, so that the same link can open it again.
      root.addEventListener('toggle', e => { if (!e.target.open && location.hash === `#${page}-${e.target.dataset.id}`) AQ.link(page); }, true);
      $('sheet').addEventListener('click', e => { const b = e.target.closest('[data-dir]'); if (b && !root.hidden) { step = Number(b.dataset.dir); AQ.link(page, b.dataset.id); } });
    },
    open(id) {
      const set = sets.find(s => s.some(x => x.id === id));
      if (!set) {                                                                                     // not in the panel: a row or a card on the page itself
        const el = [...root.querySelectorAll('details[data-id], article[data-id]')].find(x => x.dataset.id === id);
        if (!el) return AQ.link(page);
        sheet.close(true); mark(null); current = null;
        if (el.localName === 'details') el.open = true;
        AQ.ui.focus(el.querySelector('summary') || el);
        // At once for the row itself, and again when it has opened to its full height (.35s in base.css)
        setTimeout(() => el.open && !root.hidden && reveal(el), 380);
        return requestAnimationFrame(() => reveal(el, true));
      }
      const i = set.findIndex(x => x.id === id);
      sheet.open({ key: id, html: view(set[i], i, set), foot: go(set[i - 1], -1) + go(set[i + 1], 1), focus: !step, onClose: () => AQ.link(page) });
      if (step) ($('sheet-foot').querySelector(`[data-dir="${step}"]`) || $('sheet-body')).focus({ preventScroll: true });
      step = 0; current = id; mark(id); reveal(button(id));
    },
    closed() {
      const b = current && button(current);
      if (b && root.contains(document.activeElement)) b.focus({ preventScroll: true });               // after Back or Next, return to the last card, not the first
      mark(null); current = null;
    }
  };
};

/* A switch with one view behind each option. tabs: [{ id, name, count, note, html }]
   html goes into the page once. start(root) shows the first view, show(id) turns to another. */
AQ.views = (page, tabs) => {
  const { esc } = AQ.ui;
  let root;
  const show = id => {
    for (const b of root.querySelectorAll('[data-tab]')) b.setAttribute('aria-pressed', b.dataset.tab === id);
    for (const v of root.querySelectorAll('[data-view]')) v.hidden = v.dataset.view !== id;
  };
  return {
    show,
    html: `<div class="switch"><div class="seg" role="group" aria-label="Show">${tabs.map(t => `<button type="button" data-tab="${t.id}">${esc(t.name)} <span>${t.count}</span></button>`).join('')}</div></div>
      ${tabs.map(t => `<section data-view="${t.id}" aria-label="${esc(t.name)}"><p class="hint">${AQ.sentences(t.note)}</p>${t.html}</section>`).join('')}`,
    start(el) {
      root = el; show(tabs[0].id);
      root.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { show(b.dataset.tab); AQ.link(page); } });
    }
  };
};

/* Small drawings for the detail panel, on a field of 304 by 80. They explain, so they show no real numbers.
   --c is the colour of the group. The words below the drawing come from the content file. */
{
  const GREY = 'color-mix(in srgb, var(--ink-3) 42%, transparent)', PALE = 'color-mix(in srgb, var(--c) 30%, transparent)', INK = 'var(--ink-3)';
  const line = (d, colour = 'var(--c)', width = 2.5, more = '') => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  AQ.draw = {
    GREY, PALE, INK, line,
    many: (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(''),
    box: (x, y, w, h, colour = 'var(--c)', r = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${colour}"/>`,
    dot: (x, y, r = 4.5, colour = 'var(--c)') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`,
    area: (d, colour = 'var(--c)') => `<path d="${d}" fill="${colour}"/>`,
    limit: y => line(`M1,${y}H303`, INK, 1.5, 'stroke-dasharray="0 6"'),
    noise: i => { const x = Math.sin(i * 12.9898) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; },        // -1 to 1, the same on every visit
    figure: (colour, svg, words, dots = ['var(--c)', GREY]) => `<figure class="pic" style="--c:var(--c-${colour})" aria-hidden="true"><svg viewBox="0 0 304 80">${svg}</svg>
      <figcaption>${words.map((w, i) => `<span class="state" style="--dot:${dots[i]}">${AQ.ui.esc(w)}</span>`).join('')}</figcaption></figure>`
  };
}
