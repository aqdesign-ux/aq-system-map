/* Page 6: the data. Three stages, eleven sources, eight checks and two rules that keep tests fair.
   Stages, sources and checks open in the detail panel: see AQ.opens in js/pages.js. */
{
  const { esc, icon, tile, chevron, foot } = AQ.ui, D = AQ.content.data;
  const flat = groups => groups.flatMap(g => g.items.map(x => ({ ...x, group: g })));
  const STAGES = D.stages, SOURCES = flat(D.sources.groups), CHECKS = flat(D.checks.groups);
  const section = (name, html) => `<section><h3>${name}</h3>${html}</section>`;
  const top = (x, colour, small) => `<header class="sheet-top">${tile(x.icon, colour, 44)}<div><small>${esc(small)}</small><h2 id="sheet-title">${esc(x.name)}</h2></div></header>`;
  const p = t => `<p>${esc(t)}</p>`;
  const facts = list => `<dl class="facts">${list.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

  /* One small drawing per check. What it catches is coloured, everything normal is grey. */
  const { many, box, dot, line: wire, limit, noise, figure, GREY, PALE, INK } = AQ.draw;
  const hole = (x, y, w, h) => `<rect x="${x + .75}" y="${y + .75}" width="${w - 1.5}" height="${h - 1.5}" rx="4" fill="none" stroke="var(--c)" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  const cells = (n, w, h, columns, f) => many(n, i => f(i, i % columns * (304 - w) / (columns - 1), Math.floor(i / columns) * (80 - h) / (Math.ceil(n / columns) - 1), w, h));
  const DRAW = {
    'no-gaps': () => cells(20, 54, 12, 5, (i, ...at) => i === 12 ? hole(...at) : box(...at, GREY)),
    'sensible-values': () => limit(26) + many(20, i => i === 13 ? dot(8 + i * 15.2, 8) : dot(8 + i * 15.2, 56 + noise(i + 5) * 15, 4.5, GREY)),
    'no-duplicates': () => [[92, 66, 126], [126, 84, 74], [126, 84, 74], [70, 118, 96]].map((widths, r) => { let x = -10; return widths.map(w => box((x += 10 + w) - w, r * 22.6, w, 12, r === 1 || r === 2 ? 'var(--c)' : GREY)).join(''); }).join(''),
    'known-names': () => many(4, r => { const y = r * 22.6, lost = r === 2; return (lost ? hole(0, y, 84, 12) : box(0, y, 84, 12, GREY) + wire(`M94,${y + 6}H140`, GREY, 1.5)) + box(150, y, 154, 12, lost ? 'var(--c)' : GREY); }),
    'no-peeking-ahead': () => [[0, 92], [58, 118], [22, 74], [112, 66]].map(([x, w], r) => box(x, r * 22.6, w, 12, GREY)).join('') + box(216, 22.6, 72, 12) + wire('M196,1V79', INK, 1.5, 'stroke-dasharray="0 6"'),
    'newest-day-present': () => cells(30, 22, 20, 10, (i, ...at) => i > 27 ? hole(...at) : box(...at, GREY)),
    'recently-updated': () => cells(30, 22, 20, 10, (i, ...at) => box(...at, i < 11 ? GREY : i > 11 ? PALE : 'var(--c)')),
    'normal-size': () => many(19, i => { const h = i > 17 ? 18 : 62 + noise(i + 3) * 7; return box(3 + i * 16, 80 - h, 10, h, i > 17 ? 'var(--c)' : GREY, 3); })
  };
  const KEY = { 'sensible-values': ['var(--c)', INK], 'no-peeking-ahead': ['var(--c)', INK], 'recently-updated': ['var(--c)', PALE] };
  const picture = c => figure(c.group.colour === 'check' ? 'check' : 'safety', DRAW[c.id](), c.key, KEY[c.id]);

  const panel = AQ.opens('data', [STAGES, SOURCES, CHECKS], (x, i, set) =>
    set === STAGES ? `${top(x, x.colour, i ? `Stage ${i} of ${set.length - 1}` : 'Where it starts')}${p(x.line)}${x.facts ? facts(x.facts) : section('What happens', `<ol class="steps">${x.what.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`)}${section('Why it matters', p(x.why))}`
    : set === SOURCES ? `${top(x, x.group.colour, `Source, ${x.group.name.toLowerCase()}`)}${p(x.line + '.')}
        ${facts([['Kind', x.kind], ['Cost', x.cost]])}${section('What it is for', p(x.use))}${section('Good to know', p(x.note))}`
    : `${top(x, x.group.colour, `Check ${i + 1} of ${set.length}`)}${picture(x)}${section('What it looks for', p(x.looks))}${section('If it finds one', p(x.group.fail))}<p class="note">Also known as ${esc(x.term)}</p>`);

  const stage = s => `<li><button type="button" data-id="${s.id}" aria-haspopup="dialog">${tile(s.icon, s.colour, 40)}<span><b>${esc(s.name)}</b><small>${esc(s.note)}</small></span>${chevron()}</button>${s.via ? `<span class="via">${esc(s.via)}</span>` : ''}</li>`;
  const source = colour => s => `<li><button class="row" type="button" data-id="${s.id}" aria-haspopup="dialog">${tile(s.icon, colour)}<span class="main">${esc(s.name)}<small>${esc(s.line)}</small></span><span class="side">${esc(s.kind)}</span>${chevron()}</button></li>`;
  const list = g => `<div><h3 class="cap">${esc(g.name)}<span>${g.items.length}</span></h3><ul class="list tiled">${g.items.map(source(g.colour)).join('')}</ul></div>`;
  const check = colour => c => `<li><button class="card pick" type="button" data-id="${c.id}" aria-haspopup="dialog">${tile(c.icon, colour)}<span class="main"><b>${esc(c.name)}</b><small>${esc(c.line)}</small></span>${chevron()}</button></li>`;
  const header = x => `<header><h2>${esc(x.name)}</h2><p>${AQ.sentences(x.line)}</p></header>`;

  /* The two small pictures. Left part: what a test may use. Right part: what it must not forget. */
  const pictures = {
    time: l => `<ol class="time">${l.points.map(([when, what]) => `<li><b>${esc(when)}</b><i></i><span>${esc(what)}</span></li>`).join('')}</ol>`,
    companies: l => `<div class="firms"><span>${icon('buildings').repeat(l.alive)}</span><span>${icon('buildings').repeat(l.failed)}</span></div>`
  };
  const rule = r => `<article class="card rule" data-id="${r.id}" tabindex="-1"><figure aria-hidden="true"${r.labels.alive ? ` style="--split:${r.labels.alive}fr ${r.labels.failed}fr"` : ''}>${pictures[r.picture](r.labels)}<figcaption>${r.labels.zones.map(z => `<span>${esc(z)}</span>`).join('')}</figcaption></figure>
    <h3>${esc(r.name)}</h3>${r.text.map(p).join('')}<p class="note">The mistake is also known as ${esc(r.term)}</p></article>`;

  AQ.pages.data = {
    render(root) {
      const [use, ...rest] = D.sources.groups;
      root.firstElementChild.innerHTML = `
        <header class="page-head"><h1>${esc(D.title)}</h1><p class="lede">${AQ.sentences(D.intro)}</p></header>
        <ol class="track short opens">${STAGES.map(stage).join('')}</ol>
        <section class="block">${header(D.sources)}<div class="cols">${list(use)}<div class="stack">${rest.map(list).join('')}</div></div></section>
        <section class="block">${header(D.checks)}<div class="sets checks" style="--n:3">${D.checks.groups.map(g => `<section><h3 class="cap">${esc(g.name)}<span>${g.items.length}</span></h3><ul>${g.items.map(check(g.colour)).join('')}</ul></section>`).join('')}</div></section>
        <section class="block">${header(D.fair)}<div class="cols">${D.fair.rules.map(rule).join('')}</div></section>
        ${foot()}`;
      panel.attach(root);
    },
    open: panel.open, closed: panel.closed,
    index: () => [
      ...STAGES.map(s => ({ item: s.id, name: s.name, line: s.line, icon: s.icon, colour: s.colour, extra: 'stage ' + (s.what || []).join(' ') })),
      ...SOURCES.map(s => ({ item: s.id, name: s.name, line: s.line, icon: s.icon, colour: s.group.colour, extra: `source ${s.kind} ${s.cost} ${s.group.name} ${s.use}` })),
      ...CHECKS.map(c => ({ item: c.id, name: c.name, line: c.line, icon: c.icon, colour: c.group.colour, extra: `check ${c.term} ${c.looks}` })),
      ...D.fair.rules.map(r => ({ item: r.id, name: r.name, line: D.fair.name, icon: r.picture === 'time' ? 'clock-counter-clockwise' : 'buildings', colour: 'path', extra: `rule ${r.term} ${r.text.join(' ')}` }))
    ]
  };
}
