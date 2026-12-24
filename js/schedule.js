/* Page 4: the schedule. A day in five cards, the tasks that need a person, and the jobs that are off, behind one switch.
   Jobs and tasks open in the detail panel: see AQ.opens and AQ.views in js/pages.js. */
{
  const { esc, tile, chevron, foot } = AQ.ui, S = AQ.content.schedule;
  const JOBS = S.day.flatMap(d => d.jobs.map(j => ({ ...j, icon: d.icon, colour: d.colour })));
  const TASKS = S.people.flatMap(g => g.tasks.map(t => ({ often: g.often, ...t })));
  const OFF = S.off.flatMap(g => g.jobs.map(j => ({ ...j, colour: 'grey' })));
  const has = (list, id) => list.some(x => x.id === id);

  /* ---- Page ---- */
  const time = j => `<span class="side">${esc(j.time)}${j.count ? `, ${j.count} jobs` : ''}</span>`;
  const part = d => `<section class="part" aria-labelledby="part-${d.id}"><header>${tile(d.icon, d.colour, 40)}<h2 id="part-${d.id}">${esc(d.name)}</h2></header>
    <ul class="list">${d.jobs.map(j => `<li><button class="row" type="button" data-id="${j.id}" aria-haspopup="dialog">${time(j)}<span class="main">${esc(j.name)}</span>${chevron()}</button></li>`).join('')}</ul></section>`;
  const row = (x, side = '') => `<li><button class="row" type="button" data-id="${x.id}" aria-haspopup="dialog">${tile(x.icon, x.colour)}<span class="main">${esc(x.name)}</span>${side && `<span class="side">${esc(side)}</span>`}${chevron()}</button></li>`;
  const list = (g, rows) => `<section aria-labelledby="list-${g.id}"><h2 class="cap" id="list-${g.id}">${esc(g.name)}<span>${rows.length}</span></h2><ul class="list tiled">${rows.join('')}</ul></section>`;
  const finished = `<div class="list finished"><details><summary class="row"><span class="main">Done</span><span class="side">${S.finished.length} tasks</span>${chevron()}</summary>
    <ul>${S.finished.map(([name, month]) => `<li>${esc(name)}<span>${esc(month)}</span></li>`).join('')}</ul></details></div>`;
  const VIEWS = [
    { id: 'automatic', name: 'Automatic', count: JOBS.reduce((n, j) => n + (j.count || 1), 0), html: `<div class="day">${S.day.map(part).join('')}</div>` },
    { id: 'people', name: 'People', count: TASKS.length, html: `<div class="cols">${S.people.map(g => list(g, g.tasks.map(t => row(t, t.often)))).join('')}</div>${finished}` },
    { id: 'off', name: 'Off', count: OFF.length, html: `<div class="cols">${S.off.map(g => list(g, OFF.filter(j => has(g.jobs, j.id)).map(j => row(j)))).join('')}</div>` }
  ];
  const views = AQ.views('schedule', VIEWS.map(v => ({ ...v, note: S.notes[v.id] })));

  const rule = r => `<li class="row">${tile(r.icon, 'safety')}<span class="main"><b>${esc(r.name)}</b><small>${esc(r.line)}</small></span></li>`;
  const problem = p => `<details data-id="${p.id}"><summary class="row"><span class="main">${esc(p.name)}</span>${chevron()}</summary><div class="more"><p>${esc(p.text)}</p></div></details>`;
  const block = (name, html) => `<section class="block"><header><h2>${name}</h2></header>${html}</section>`;

  /* The height of the sun through one day, midnight to midnight, with a dot at the time of the job. Drawn with AQ.draw from js/pages.js. */
  const { dot, line, limit, many, figure, GREY, INK } = AQ.draw;
  const sun = h => [2 + h * 12.5, 40 + 34 * Math.cos(h / 12 * Math.PI)].map(n => n.toFixed(1));
  const arc = (from, to, colour) => line(many(33, i => `${i ? 'L' : 'M'}${sun(from + (to - from) * i / 32)}`), colour);
  const clock = j => {
    const [, h, m, half] = /(\d+):(\d+) (am|pm)/.exec(j.time), at = h % 12 + m / 60 + (half === 'pm' ? 12 : 0), open = !/^Sun/.test(j.time);
    return figure(j.colour, limit(40) + arc(0, 24, GREY) + (open ? arc(9.5, 16, INK) : '') + dot(...sun(at), 7), open ? [j.time, 'Market open'] : [j.time], ['var(--c)', INK]);
  };

  /* ---- Detail panel ---- */
  const section = (name, html) => `<section><h3>${name}</h3>${html}</section>`;
  const panel = AQ.opens('schedule', [JOBS, TASKS, OFF], (x, i, set) => `
    <header class="sheet-top">${tile(x.icon, x.colour, 44)}<div><small>${esc(x.when || x.often)}</small><h2 id="sheet-title">${esc(x.name)}</h2></div></header>${set === JOBS ? clock(x) : ''}
    <p>${esc(x.line)}</p>
    ${section(set === OFF ? 'How it would work' : 'What happens', `<ol class="steps">${x.what.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`)}
    ${section(set === OFF ? 'Why it is off' : 'Why it matters', `<p>${esc(x.why)}</p>`)}
    ${x.orders ? `<p class="note">${esc(x.orders)}${x.term ? ` Also known as ${esc(x.term)}.` : ''}</p>` : ''}`);

  AQ.pages.schedule = {
    render(root) {
      root.firstElementChild.innerHTML = `<header class="page-head"><h1>${esc(S.title)}</h1><p class="lede">${AQ.sentences(S.intro)}</p></header>${views.html}
        ${block('Three fixed rules', `<ul class="list tiled fixed">${S.rules.map(rule).join('')}</ul>`)}
        ${block('How problems get noticed', `<div class="cols join">${[S.problems.slice(0, 2), S.problems.slice(2)].map(half => `<div class="list">${half.map(problem).join('')}</div>`).join('')}</div>`)}
        ${foot()}`;
      views.start(root); panel.attach(root);
    },
    open(id) {
      const tab = has(JOBS, id) ? 'automatic' : has(TASKS, id) ? 'people' : has(OFF, id) ? 'off' : null;
      if (tab) views.show(tab);
      panel.open(id);
    },
    closed: panel.closed,
    index: () => [
      ...JOBS.map(j => ({ item: j.id, name: j.name, line: j.line, icon: j.icon, colour: j.colour, extra: `automatic job ${j.when} ${j.term || ''}` })),
      ...TASKS.map(t => ({ item: t.id, name: t.name, line: t.line, icon: t.icon, colour: t.colour, extra: `person task ${t.often}` })),
      ...OFF.map(j => ({ item: j.id, name: j.name, line: j.line, icon: j.icon, colour: j.colour, extra: `job switched off ${j.when}` })),
      ...S.problems.map(p => ({ item: p.id, name: p.name, line: 'How problems get noticed', icon: 'bell-ringing', colour: 'safety', extra: `alarm alert ${p.text}` }))
    ]
  };
}
