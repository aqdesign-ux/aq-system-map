/* Page 5: the roadmap. Three columns of rows that open in place, and one closed row for what is done.
   Links to a row go through AQ.opens in js/pages.js. */
{
  const { esc, tile, chevron, foot } = AQ.ui, R = AQ.content.roadmap;
  const rows = AQ.opens('roadmap', []);                                                              // no sets: nothing here opens the detail panel
  let done;

  const row = i => `<details data-id="${i.id}"><summary class="row">${tile(i.icon, i.colour)}<span class="main">${esc(i.name)}</span>${chevron()}</summary><div class="more"><p>${esc(i.text)}</p></div></details>`;
  const lane = l => `<section class="lane" aria-labelledby="lane-${l.id}"><header><h2 id="lane-${l.id}">${esc(l.name)}</h2><p>${esc(l.line)}</p></header><div class="list tiled">${l.items.map(row).join('')}</div></section>`;
  const past = i => `<article data-id="${i.id}" tabindex="-1"><h3>${esc(i.name)}<span>${esc(i.month)}</span></h3><p>${esc(i.text)}</p></article>`;

  AQ.pages.roadmap = {
    render(root) {
      root.firstElementChild.innerHTML = `<header class="page-head"><h1>${esc(R.title)}</h1><p class="lede">${AQ.sentences(R.intro)}</p></header>
        <div class="lanes">${R.lanes.map(lane).join('')}</div>
        <div class="list tiled past"><details><summary class="row">${tile('check-circle', 'results')}<span class="main">${esc(R.done.name)}</span><span class="side">${R.done.items.length} items</span>${chevron()}</summary><div>${R.done.items.map(past).join('')}</div></details></div>
        ${foot()}`;
      done = root.querySelector('.past details');
      rows.attach(root);
      // The link follows the row that was opened last, so it can be shared
      root.addEventListener('toggle', ({ target: d }) => { if (d.open && d.dataset.id) AQ.link('roadmap', d.dataset.id); else if (d === done && !d.open) AQ.link('roadmap'); }, true);
    },
    open(id) {
      if (R.done.items.some(i => i.id === id)) done.open = true;
      rows.open(id);
    },
    index: () => [
      ...R.lanes.flatMap(l => l.items.map(i => ({ item: i.id, name: i.name, line: i.text, icon: i.icon, colour: i.colour, extra: l.name }))),
      ...R.done.items.map(i => ({ item: i.id, name: i.name, line: i.text, icon: 'check-circle', colour: 'results', extra: `done ${i.month}` }))
    ]
  };
}
