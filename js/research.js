/* Page 3: research. The record so far, then ideas, reviews and questions behind one switch.
   Ideas and reviews open in the detail panel: see AQ.opens in js/pages.js. */

{
  const { esc, icon, tile, state, chevron, meter, foot, sheet } = AQ.ui, R = AQ.content.research;
  const STATUS = { ready: ['Ready to review', 'on'], data: ['Needs data', 'wait'], watch: ['On watch'], hold: ['On hold'] };
  const priority = i => i.scores.reduce((a, b) => a * b);
  const IDEAS = [...R.ideas].sort((a, b) => priority(b) - priority(a));                              // equal priorities keep the order of the file
  const find = (list, id) => list.find(x => x.id === id);
  const status = i => state(...STATUS[i.status]);
  const scores = i => `<span class="scores">${R.scores.map((label, n) => meter(label, i.scores[n])).join('')}</span>`;

  /* ---- Page ---- */
  const card = (x, line, rest) => `<li><button class="card idea" type="button" data-id="${x.id}" aria-haspopup="dialog"><span><b>${esc(x.name)}</b><small>${esc(line)}</small></span>${rest}</button></li>`;
  const idea = i => card(i, i.line, `<span class="end">${status(i)}${chevron()}</span>`);
  const review = r => card(r, r.question, `<span class="end">${r.sources} sources, ${r.ideas.length} ideas${chevron()}</span>`);
  const question = q => `<li class="row" data-id="${q.id}" tabindex="-1"><span class="main">${esc(q.text)}</span>${state(q.done ? 'Done' : 'Waiting', q.done ? 'on' : 'wait')}</li>`;
  const TABS = [
    { id: 'ideas', name: 'Ideas', items: IDEAS, html: `<ul class="grid ideas">${IDEAS.map(idea).join('')}</ul>` },
    { id: 'reviews', name: 'Reviews', items: R.reviews, html: `<ul class="cols">${R.reviews.map(review).join('')}</ul>` },
    { id: 'questions', name: 'Questions', items: R.questions, html: `<ul class="list">${R.questions.map(question).join('')}</ul>` }
  ];
  const views = AQ.views('research', TABS.map(t => ({ ...t, count: t.items.length, note: R.notes[t.id] })));

  const record = ({ tested, title, line, winner }) => `<section class="card record" aria-labelledby="record-title">
    <header><h2 id="record-title">${AQ.sentences(title)}</h2><p>${esc(line)}</p></header>
    <div class="tally" role="img" aria-label="1 of ${tested} signals held up: ${esc(winner.toLowerCase())}"><div class="dots">${'<i></i>'.repeat(tested - 1)}<i class="f">${icon('ui-check')}</i></div><b>${esc(winner)}</b></div></section>`;

  /* One sketch per idea, drawn with AQ.draw from js/pages.js. Blue is the part the idea is about, grey is the rest. */
  const { many, box, dot, line: wire, limit, noise, figure, GREY, INK } = AQ.draw;
  // A price on its way from one point to another. swings: how often it turns, size: how far it strays
  const price = (x0, y0, x1, y1, colour, swings = 5, size = 4) => wire(many(49, i => {
    const t = i / 48, stray = Math.sin(swings * Math.PI * t) + Math.sin((2 * swings + 1) * Math.PI * t) / 2;
    return `${i ? 'L' : 'M'}${(x0 + (x1 - x0) * t).toFixed(1)},${(y0 + (y1 - y0) * t - size * stray).toFixed(1)}`;
  }), colour);
  const SKETCH = {
    'ride-the-trend': () => price(2, 60, 130, 58, GREY, 7, 7) + price(130, 58, 302, 8),
    'rising-markets-only': () => price(2, 20, 84, 66, GREY, 3) + price(84, 66, 180, 40, GREY, 4) + price(180, 40, 302, 8),
    'buy-near-yearly-highs': () => limit(28) + price(2, 64, 70, 30, GREY, 3) + price(70, 30, 130, 62, GREY, 3) + price(130, 62, 206, 32, GREY, 3) + price(206, 32, 302, 6),
    'clock-and-calendar': () => many(22, i => { const on = i > 8 && i < 13, h = (on ? 58 : 27) + noise(i + 5) * 13; return box(1.5 + i * 13.9, 80 - h, 9, h, on ? 'var(--c)' : GREY, 3); }),
    'late-day-reversal': () => price(2, 68, 238, 12, GREY, 7) + price(238, 12, 302, 42, 'var(--c)', 2, 2),
    'the-overnight-hint': () => price(2, 60, 104, 56, GREY) + wire('M104,56L138,14') + price(138, 14, 302, 36, GREY),
    'overnight-mood': () => many(5, i => price(2 + i * 63, 72 - i * 16, 50 + i * 63, 72 - i * 16, GREY, 2, 2.5)) + many(4, i => wire(`M${50 + i * 63},${72 - i * 16}l15,-16`)),
    'where-trends-last': () => price(2, 74, 120, 46, GREY, 5, 2.5) + price(120, 46, 302, 64, GREY, 7, 2.5) + wire('M2,74H46V62H90V50H134V38H178V26H222V14H266V3H302'),
    'drift-after-filings': () => price(2, 62, 112, 62, GREY, 6, 3) + price(112, 62, 302, 12, 'var(--c)', 5, 3) + dot(112, 62)
  };
  const sketch = i => figure('path', SKETCH[i.id](), i.key, ['var(--c)', i.id === 'buy-near-yearly-highs' ? INK : GREY]);

  /* ---- Detail panel ---- */
  const part = (name, html) => `<section><h3>${name}</h3>${html}</section>`, p = t => `<p>${esc(t)}</p>`;
  const top = (glyph, colour, small, name) => `<header class="sheet-top">${tile(glyph, colour, 44)}<div><small>${small}</small><h2 id="sheet-title">${esc(name)}</h2></div></header>`;
  // Rows that lead to another item. data-dir 0: neither back nor next
  const link = (x, glyph, colour, note) => `<li><button class="row" type="button" data-id="${x.id}" data-dir="0">${tile(glyph, colour)}<span class="main">${esc(x.name)}<small>${esc(note)}</small></span>${chevron()}</button></li>`;
  const links = rows => `<ul class="list tiled">${rows.join('')}</ul>`;

  const ideaPanel = i => {
    const from = find(R.reviews, i.review);
    return `${top('lightbulb', 'path', status(i), i.name)}${sketch(i)}${p(i.line)}
      <section>${scores(i)}<p class="note">Priority ${priority(i)} of 125</p></section>
      ${part('Where it stands', p(i.where))}${part('Why it might work', p(i.why))}${part('How it would be tested', p(i.test))}
      ${part('What could go wrong', `<ul class="points">${i.risks.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`)}
      <dl class="facts">${[['Evidence', i.evidence], ['Used by', i.used], ['New data', i.data]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      ${from ? part('Comes from', links([link(from, 'books', 'knowledge', `Review of ${from.sources} sources`)])) : ''}
      <p class="note">${i.study ? `Study: ${esc(i.study)}. ` : ''}Filed ${esc(i.filed)}.${i.term ? ` Also known as ${esc(i.term)}.` : ''}</p>`;
  };
  const reviewPanel = r => `${top('books', 'knowledge', `Review, ${esc(r.filed)}`, r.name)}
    ${part('The question', p(r.question))}${part('The answer', p(r.verdict))}${part('After costs', p(r.costs))}
    ${part('Ideas it led to', links(r.ideas.map(id => find(IDEAS, id)).map(i => link(i, 'lightbulb', 'path', STATUS[i.status][0]))))}
    <p class="note">${r.sources} sources read.</p>`;
  const panel = AQ.opens('research', [IDEAS, R.reviews], (x, i, set) => set === IDEAS ? ideaPanel(x) : reviewPanel(x));

  let root;
  AQ.pages.research = {
    render(el) {
      root = el;
      root.firstElementChild.innerHTML = `<header class="page-head"><h1>${esc(R.title)}</h1><p class="lede">${AQ.sentences(R.intro)}</p></header>${record(R.record)}${views.html}${foot()}`;
      views.start(root); panel.attach(root);
    },
    open(id) {
      const tab = TABS.find(t => find(t.items, id));
      if (tab) views.show(tab.id);
      if (tab?.id !== 'questions') return panel.open(id);
      sheet.close(true);                                                                             // a question has no details: go to its row
      const row = root.querySelector(`[data-id="${id}"]`);
      AQ.ui.focus(row); AQ.reveal(root, row, true);
    },
    closed: panel.closed,
    index: () => [
      ...IDEAS.map(i => ({ item: i.id, name: i.name, line: i.line, icon: 'lightbulb', colour: 'path', extra: ['idea', i.term, i.study, STATUS[i.status][0]].join(' ') })),
      ...R.reviews.map(r => ({ item: r.id, name: r.name, line: r.question, icon: 'books', colour: 'knowledge', extra: 'review' })),
      ...R.questions.map(q => ({ item: q.id, name: q.text, line: q.done ? 'Question, done' : 'Question, waiting', icon: 'question', colour: 'grey' }))
    ]
  };
}
