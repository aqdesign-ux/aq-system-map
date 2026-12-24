/* Router, tabs and search. Routes are plain hashes so they survive in a shared link:
   #rules opens a page, #map-risk-check opens an item on it. */
{
  const { $, esc, icon, tile, focus, sheet } = AQ.ui;
  const PAGES = [
    { id: 'map', name: 'Map', icon: 'path' },
    { id: 'rules', name: 'Rules', icon: 'checks' },
    { id: 'research', name: 'Research', icon: 'lightbulb' },
    { id: 'schedule', name: 'Schedule', icon: 'clock' },
    { id: 'roadmap', name: 'Roadmap', icon: 'kanban' },
    { id: 'data', name: 'Data', icon: 'database' }
  ];
  const rendered = {}, TITLE = document.title, framed = window !== top;
  let current = null, opened = '';

  $('tabs').innerHTML = PAGES.map(p => `<a href="#${p.id}" data-page="${p.id}">${icon(p.icon)}<span>${p.name}</span></a>`).join('');
  for (const p of PAGES) $('page-' + p.id).setAttribute('aria-label', p.name);
  $('find-open').innerHTML = icon('ui-magnifying-glass');
  $('find-in').insertAdjacentHTML('afterbegin', icon('ui-magnifying-glass'));

  function route() {
    const [, id = 'map', item = ''] = /^#([a-z]+)(?:-(.+))?$/.exec(location.hash) || [];
    const page = PAGES.find(p => p.id === id) || PAGES[0], view = AQ.pages[page.id];
    if (page !== current) {
      if (opened) AQ.pages[current?.id]?.closed?.();
      sheet.close(true); opened = '';
      for (const p of PAGES) $('page-' + p.id).hidden = p !== page;
      for (const a of $('tabs').children) a.dataset.page === page.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
      current = page; document.documentElement.classList.remove('down');
      if (view && !rendered[page.id]) { view.render($('page-' + page.id)); rendered[page.id] = true; }
      if (view?.show) view.show();
      document.title = page === PAGES[0] ? TITLE : page.name + ' | ' + TITLE;
      enter();
    }
    if (item && item !== opened) { opened = item; view?.open?.(item); }        // the page ignores items it does not know
    else if (!item && opened) { opened = ''; sheet.close(true); view?.closed?.(); }
  }
  // Keyboard and screen readers follow to the new page. Page Down works at once, without a click first.
  function enter() { focus($('page-' + current.id)); }
  $('skip').addEventListener('click', enter);

  // Phones: the search button leaves while the page scrolls down, and comes back on the way up
  const html = document.documentElement; let before = 0;
  $('main').addEventListener('scroll', ({ target: p }) => {
    if (!p.matches('.page')) return;
    const y = Math.max(0, Math.min(p.scrollTop, p.scrollHeight - p.clientHeight));      // without the rubber band of iOS
    if (Math.abs(y - before) > 6 || !y) { html.classList.toggle('down', y > before && y > 6); before = y; }
  }, { capture: true, passive: true });

  // Open an item without adding a history entry for every click on the map.
  AQ.link = (page, item) => location.replace('#' + page + (item ? '-' + item : ''));
  addEventListener('hashchange', route);

  // Inside another page, such as a portfolio, links add nothing to the history: Back leaves that page in one step.
  document.documentElement.classList.toggle('framed', framed);
  const visit = href => framed ? location.replace(href) : location.hash = href;
  if (framed) addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) { e.preventDefault(); visit(a.getAttribute('href')); }
  });

  /* ---- Search ---- */
  const dlg = $('find'), q = $('find-q'), out = $('find-out');
  let hits = [], at = 0, index = null;
  const build = () => PAGES.flatMap(p => [{ name: p.name, line: 'Page', href: '#' + p.id, icon: p.icon, colour: 'grey', words: p.name.toLowerCase() },
    ...(AQ.pages[p.id]?.index?.() || []).map(x => ({ ...x, href: `#${p.id}-${x.item}`, where: p.name, words: (x.name + ' ' + x.line + ' ' + (x.extra || '')).toLowerCase() }))]);
  function search() {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    hits = !words.length ? [] : index.filter(x => words.every(w => x.words.includes(w)))
      .map(x => [x, words.reduce((s, w) => s + (x.name.toLowerCase().startsWith(w) ? 0 : x.name.toLowerCase().includes(w) ? 1 : 3), 0)])
      .sort((a, b) => a[1] - b[1]).slice(0, 12).map(x => x[0]);
    at = 0; q.setAttribute('aria-expanded', hits.length > 0);
    out.innerHTML = hits.length ? hits.map((x, i) => `<li role="presentation"><a class="row" id="hit-${i}" role="option" tabindex="-1" href="${x.href}" aria-selected="${!i}">${tile(x.icon, x.colour)}<span class="main">${esc(x.name)}<small>${esc(x.line)}</small></span><span class="side note">${esc(x.where || '')}</span></a></li>`).join('')
      : words.length ? '<li class="none">Nothing matches. Try a shorter word.</li>' : '';
    mark();
  }
  // Only the list scrolls. scrollIntoView would also move a page around this one
  function mark() { [...out.querySelectorAll('a')].forEach((a, i) => { a.setAttribute('aria-selected', i === at); if (i === at) { const r = a.getBoundingClientRect(), o = out.getBoundingClientRect(); out.scrollTop += Math.min(0, r.top - o.top) || Math.max(0, r.bottom - o.bottom); } }); q.setAttribute('aria-activedescendant', hits.length ? 'hit-' + at : ''); }
  function openFind() { index ??= build(); q.value = ''; search(); dlg.showModal(); q.focus(); }
  $('find-open').addEventListener('click', openFind);
  q.addEventListener('input', search);
  dlg.addEventListener('click', e => { if (!e.target.closest('#find-box') || e.target.closest('a')) dlg.close(); });
  q.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % (hits.length || 1); mark(); }
    else if (e.key === 'Enter' && hits[at]) { e.preventDefault(); dlg.close(); visit(hits[at].href); }
  });
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' || e.key === '/' && !/input|textarea/i.test(e.target.tagName)) { e.preventDefault(); dlg.open ? dlg.close() : openFind(); }
  });

  route();
}
