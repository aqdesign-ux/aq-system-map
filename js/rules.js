/* Page 2: the rules. Nine test cards, the seven approvals, the house rules and the practice run.
   Tests and approvals open in the detail panel: see AQ.opens in js/pages.js. */

{
  const { esc, tile, state, chevron, foot } = AQ.ui, R = AQ.content.rules;
  const TESTS = R.tests.flatMap(g => g.items.map(t => ({ ...t, colour: g.colour }))), STEPS = R.approvals.steps;
  const who = s => s.person ? 'check' : 'team';                                                      // orange: a person decides. Indigo: an AI role
  const section = (name, html) => `<section><h3>${name}</h3>${html}</section>`;
  const top = (x, colour, small) => `<header class="sheet-top">${tile(x.icon, colour, 44)}<div><small>${small}</small><h2 id="sheet-title">${esc(x.name)}</h2></div></header>`;

  /* One small drawing per test. The group's colour stands for the strategy, grey for what it is held against. */
  const { many, box, dot, line: wire, area, limit, noise, figure, GREY, PALE, INK } = AQ.draw;
  const DRAW = {
    'enough-trades': () => many(100, i => dot(7.6 + i % 20 * 15.2, 9 + Math.floor(i / 20) * 15.5, 4.6)),
    'beats-an-index-fund': () => wire('M2,72C46,70 62,58 100,60S158,48 196,46S262,40 300,34', GREY) + dot(300, 34, 4.5, GREY) + wire('M2,72C40,66 66,64 98,48S160,40 190,26S258,22 300,8') + dot(300, 8),
    'not-just-the-market': () => area('M0,80V72C100,66 200,56 304,42V80Z', GREY) + area('M0,70C100,64 200,54 304,40V4C200,32 100,58 0,70Z'),
    'survives-bad-luck': () => limit(64) + many(20, i => { const y = i ? 3 + (i - 1) * 2.9 + noise(i) : 78, bend = noise(i + 7) * 7; return wire(`M1,64C90,${62 - bend} 170,${(64 + y) / 2 + bend} 303,${y}`, i ? 'var(--c)' : GREY, i ? 1.4 : 2.5, i ? 'opacity=".6"' : ''); }),
    'works-on-unseen-data': () => many(4, i => box(i * 48, 4 + i * 20, 112, 11, GREY) + box(i * 48 + 116, 4 + i * 20, 44, 11)),
    'not-a-lucky-pick': () => many(60, i => dot(5 + i * 5, 54 + noise(i + 40) * 15 + noise(i + 140) * 9, 2.6, GREY)) + wire('M2,58C18,34 56,26 116,19S238,11 302,9'),
    'still-ahead-at-full-size': () => box(0, 12, 226, 22) + box(230, 12, 42, 22, PALE) + box(0, 46, 190, 22, GREY),
    'no-deep-falls': () => area('M104,16H232C212,26 206,46 178,48S150,30 104,16Z', PALE) + wire('M2,58C30,50 40,44 58,40S86,18 104,16', GREY) + wire('M178,48C206,46 212,26 232,16S280,6 302,6', GREY) + wire('M104,16C150,30 150,48 178,48') + limit(72),
    'stays-within-limits': () => many(19, i => { const h = 38 + noise(i + 11) * 20; return box(3 + i * 16, 80 - h, 10, h, 'var(--c)', 3); }) + limit(12)
  };
  const KEY = { 'still-ahead-at-full-size': ['var(--c)', PALE, GREY], 'no-deep-falls': ['var(--c)', INK], 'stays-within-limits': ['var(--c)', INK] };
  const picture = t => figure(t.colour, DRAW[t.id](), t.key, KEY[t.id]);

  const panel = AQ.opens('rules', [TESTS, STEPS], (x, i, set) => set === TESTS
    ? `${top(x, x.colour, `Test ${i + 1} of ${set.length}`)}${picture(x)}
       ${section('Why it exists', `<p>${esc(x.why)}</p>`)}${section('What it takes to pass', `<p>${esc(x.bar)}</p>`)}
       <p class="note">Also known as ${esc(x.term)}</p>`
    : `${top(x, who(x), `Approval ${i + 1} of ${set.length}`)}
       <p>${esc(x.line)}</p>${section('What it needs', `<ol class="steps">${x.needs.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`)}${section('After a yes', `<p>${esc(x.after)}</p>`)}`);

  const test = colour => t => `<li><button class="card pick" type="button" data-id="${t.id}" aria-haspopup="dialog">${tile(t.icon, colour)}<span class="main"><b>${esc(t.name)}</b><small>${esc(t.line)}</small></span>${chevron()}</button></li>`;
  const step = s => `<li><button type="button" data-id="${s.id}" aria-haspopup="dialog">${tile(s.icon, who(s), 40)}<span><b>${esc(s.name)}</b><small>${esc(s.by)}</small></span>${chevron()}</button></li>`;
  const line = r => `<li><b>${esc(r.name)}</b> ${esc(r.text)}${r.hard ? ' ' + state('Hard limit', 'stop') : ''}</li>`;
  const group = (r, lead = '') => `<details data-id="${r.id}"><summary class="row">${lead}<span class="main">${esc(r.name)}</span><span class="side">${esc(r.count)}</span>${chevron()}</summary>
    <div class="more">${r.steps ? `<ol class="steps">${r.rules.map(line).join('')}</ol>` : `<ul>${(r.rules || r.items).map(line).join('')}</ul>`}${r.note ? `<p>${esc(r.note)}</p>` : ''}</div></details>`;
  const half = (a, n) => [a.slice(0, n), a.slice(n)];
  const header = x => `<header><h2>${esc(x.name)}</h2><p>${AQ.sentences(x.line)}</p></header>`;

  AQ.pages.rules = {
    render(root) {
      const P = R.practice;
      root.firstElementChild.innerHTML = `
        <header class="page-head"><h1>${esc(R.title)}</h1><p class="lede">${AQ.sentences(R.intro)}</p></header>
        <div class="sets" style="--n:2">${R.tests.map(g => `<section>${header(g)}<ul>${g.items.map(test(g.colour)).join('')}</ul></section>`).join('')}</div>
        <section class="block">${header(R.approvals)}<ol class="track opens">${STEPS.map(step).join('')}</ol></section>
        <section class="block">${header(R.house)}<div class="cols">${half(R.house.groups, 4).map(c => `<div class="list tiled">${c.map(g => group(g, tile(g.icon, g.colour))).join('')}</div>`).join('')}</div></section>
        <section class="block">${header(P)}<div class="cols">
          <div><h3 class="cap">${esc(P.record.name)}<span>${esc(P.record.date)}</span></h3><ul class="list">
            ${P.record.rows.map(r => `<li class="row"><span class="main">${esc(r.name)}</span><span class="dots" role="img" aria-label="${r.days} clean days out of ${r.of}">${Array.from({ length: r.of }, (_, i) => `<i${i < r.days ? ' class="f"' : ''}></i>`).join('')}</span></li>`).join('')}
            <li class="row"><span class="main">${esc(P.record.result[0])}</span>${state(P.record.result[1], 'on')}</li></ul></div>
          <div><h3 class="cap">${esc(P.about.name)}</h3><div class="list">${P.about.rows.map(r => group(r)).join('')}</div></div></div></section>
        ${foot()}`;
      panel.attach(root);
    },
    open: panel.open, closed: panel.closed,
    index: () => [
      ...TESTS.map(t => ({ item: t.id, name: t.name, line: t.line, icon: t.icon, colour: t.colour, extra: `test ${t.term} ${t.why}` })),
      ...STEPS.map(s => ({ item: s.id, name: s.name, line: s.line, icon: s.icon, colour: who(s), extra: `approval ${s.by}` })),
      ...R.house.groups.map(g => ({ item: g.id, name: g.name, line: g.count, icon: g.icon, colour: g.colour, extra: 'house rules ' + g.rules.map(r => r.name + r.text).join(' ') })),
      ...R.practice.about.rows.map(r => ({ item: r.id, name: r.name, line: R.practice.name, icon: 'calendar-check', colour: 'results', extra: r.items.map(x => x.name + x.text).join(' ') }))
    ]
  };
}
