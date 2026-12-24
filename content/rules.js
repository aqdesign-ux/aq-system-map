/* Words of the Rules page. Shape:
   title, intro
   tests:     [{ name, line, colour, items: [{ id, icon, name, line, why, bar, term, key: [text] }] }]      two groups: six tests, then three
              key: the words under the small drawing in the panel. The first is in the group's colour. The drawings are in js/rules.js
   approvals: { name, line, steps: [{ id, icon, name, by, person?, line, needs: [text], after }] }   person: true when a person decides
   house:     { name, line, groups: [{ id, icon, colour, name, count, intro?, rules: [{ name, text, hard? }], note?, steps? }] }
              hard: true prints "Hard limit" behind the rule. steps: true numbers the lines
   practice:  { name, line, record: { name, date, rows: [{ name, days, of }], result: [label, word] },
                about: { name, rows: [{ id, name, count, items: [{ name, text }] }] } } */
window.AQ = window.AQ || {}; AQ.content = AQ.content || {};
AQ.content.rules = {
  title: 'What an idea must pass',
  intro: 'Nine tests and seven approvals. Only a person can give the last one.',

  tests: [
    {
      name: 'Is it real?', line: 'Six tests for the ways a result can mislead.', colour: 'path',
      items: [
        {
          id: 'enough-trades', icon: 'stack', name: 'Enough trades', line: 'At least 100, so luck can’t decide it.',
          why: 'A handful of good trades can be pure chance. A long record is much harder to explain away.',
          bar: 'At least 100 finished trades, each one bought and sold.', term: 'sample size', key: ['100 trades']
        },
        {
          id: 'beats-an-index-fund', icon: 'ranking', name: 'Beats an index fund', line: 'Earns more for the same risk.',
          why: 'Anyone can buy an index fund and do nothing. A strategy has to do better than that to be worth the work.',
          bar: 'After all costs, a better return for its risk than an S&P 500 index fund over the same years.', term: 'Sharpe ratio', key: ['Strategy', 'Index fund']
        },
        {
          id: 'not-just-the-market', icon: 'arrows-split', name: 'Not just the market', line: 'Gains more than the market explains.',
          why: 'In a rising market most things go up. Borrowed money makes that look even better without adding any skill.',
          bar: 'A gain above zero once the market’s own rise is taken out.', term: 'Jensen’s alpha', key: ['Its own gain', 'The market’s rise']
        },
        {
          id: 'survives-bad-luck', icon: 'dice-five', name: 'Survives bad luck', line: 'Holds up in 95% of random replays.',
          why: 'The trades happened once, with one run of luck. Random replays show how else it could have gone.',
          bar: 'Its trades are drawn again at random, 1,000 times. At least 95% of those runs must end above zero.', term: 'Monte Carlo test', key: ['Ends above zero', 'Ends below']
        },
        {
          id: 'works-on-unseen-data', icon: 'binoculars', name: 'Works on unseen data', line: 'Still ahead in periods it never saw.',
          why: 'Settings tuned on the past can simply memorize it. Only new data shows if they learned something.',
          bar: 'It is tuned on one period and tested on the next, again and again. The unseen parts together must beat the index fund.', term: 'walk-forward test', key: ['Tested on', 'Tuned on']
        },
        {
          id: 'not-a-lucky-pick', icon: 'calculator', name: 'Not a lucky pick', line: 'Counts every version that was tried.',
          why: 'Try enough versions and one will look good by chance. So the bar rises with every version tried.',
          bar: 'At least 90% confidence that the result is more than luck.', term: 'deflated Sharpe ratio', key: ['The bar', 'Versions tried']
        }
      ]
    },
    {
      name: 'Can it be used?', line: 'Three tests for size, losses and limits.', colour: 'check',
      items: [
        {
          id: 'still-ahead-at-full-size', icon: 'trend-up', name: 'Still ahead at full size', line: 'Even if costs rise by half.',
          why: 'A small test can hide what happens at full size. Trading can also cost more than planned.',
          bar: 'At the largest size allowed, borrowed money included, it grows faster than an index fund. That must hold with costs up by half.', term: 'cost-stressed growth rate', key: ['Strategy', 'Extra costs', 'Index fund']
        },
        {
          id: 'no-deep-falls', icon: 'trend-down', name: 'No deep falls', line: 'The worst stretch stays within a limit.',
          why: 'A strong average can hide a terrible stretch. This test looks at the worst one alone.',
          bar: 'The deepest fall from a high point, measured at full size, stays within a set limit.', term: 'maximum drawdown', key: ['Deepest fall', 'Limit']
        },
        {
          id: 'stays-within-limits', icon: 'shield-check', name: 'Stays within limits', line: 'No trade breaks a risk limit.',
          why: 'A result that needs broken rules could never be used. The same risk check runs in testing and in trading.',
          bar: 'Every trade in the test passes the risk check. A single breach fails it.', term: 'risk audit', key: ['Each trade', 'Limit']
        }
      ]
    }
  ],

  approvals: {
    name: 'Who says yes', line: 'AI roles approve most steps. Only a person can approve real money.',
    steps: [
      {
        id: 'research', icon: 'flask', name: 'Research', by: 'AI director', line: 'An AI director decides if an idea is worth studying.',
        needs: ['One written sentence that a test can prove wrong.', 'A reason why it might work.'],
        after: 'The idea leaves the waiting list and research begins.'
      },
      {
        id: 'replay', icon: 'clock-counter-clockwise', name: 'Replay', by: 'AI director', line: 'An AI director decides if the research deserves a full test.',
        needs: ['A signal that has been measured on past data.', 'A note on the method and the dates it covers.', 'A statement that it used only what was known at the time.'],
        after: 'The strategy is replayed on past markets.'
      },
      {
        id: 'risk-review', icon: 'shield-check', name: 'Risk review', by: 'AI manager', line: 'An AI director passes it on, and the AI portfolio manager accepts.',
        needs: ['A pass on all nine tests, after costs.', 'A replay that gives the same answer when repeated.'],
        after: 'The strategy gets a full review of its risks.'
      },
      {
        id: 'practice', icon: 'paper-plane-tilt', name: 'Practice run', by: 'AI manager', line: 'The AI portfolio manager decides if the risks are acceptable.',
        needs: ['A risk report that fits inside every limit.', 'A stop-loss on each position.', 'A good enough grade for the AI roles that did the work.'],
        after: 'The practice run may begin, once a person switches it on.'
      },
      {
        id: 'portfolio', icon: 'chart-pie-slice', name: 'Portfolio', by: 'A person', person: true, line: 'A person decides, together with the AI portfolio manager.',
        needs: ['Five clean days in a row, at two brokers.', 'Records that match the broker’s.', 'A decision in writing.'],
        after: 'The strategy may join the portfolio. Real money stays off.'
      },
      {
        id: 'candidate', icon: 'flag', name: 'Candidate', by: 'AI chief', line: 'The AI investment chief decides whether to propose it for real money.',
        needs: ['A steady record as part of the portfolio.', 'Matching records, and costs close to plan.', 'No emergency stop along the way.'],
        after: 'It becomes a candidate for real money, in writing.'
      },
      {
        id: 'real-money', icon: 'coins', name: 'Real money', by: 'A person', person: true, line: 'Only a person can decide this, never an AI role.',
        needs: ['Every approval before this one.', 'A separate yes from a person, in writing.'],
        after: 'Real-money trading stays off until a person switches it on.'
      }
    ]
  },

  house: {
    name: 'House rules', line: '28 written rules. Half of them are hard limits.',
    groups: [
      {
        id: 'risk-limits', icon: 'shield-check', colour: 'safety', name: 'Risk limits', count: '7 hard limits',
        rules: [
          { name: 'Total size.', text: 'The portfolio never holds more than a set total.' },
          { name: 'One company.', text: 'No single company takes more than a set share.' },
          { name: 'Stop-loss.', text: 'Every position needs an order that limits its loss. One practice holding is exempt.' },
          { name: 'Deep falls.', text: 'A fall past the limit means holding less and deciding whether to stop.' },
          { name: 'Easy to sell.', text: 'A position stays small compared with how much of that stock trades in a day.' },
          { name: 'Borrowed money.', text: 'Allowed only within limits, and never to get around one.' },
          { name: 'One risk check.', text: 'Every order goes through the same check. There is no way past it.' }
        ]
      },
      {
        id: 'real-money-rules', icon: 'lock-key', colour: 'safety', name: 'Real money', count: '4 hard limits',
        rules: [
          { name: 'Practice first.', text: 'Orders are simulated unless a person decides otherwise.' },
          { name: 'Off by default.', text: 'Real-money trading stays off unless a person switches it on.' },
          { name: 'A written yes.', text: 'Every approval must be on record first. No AI role can flip the switch.' },
          { name: 'Emergency stop.', text: 'It can halt all trading at any time, and every part obeys it.' }
        ]
      },
      {
        id: 'records', icon: 'fingerprint', colour: 'safety', name: 'Records', count: '6 rules',
        rules: [
          { name: 'Full log.', text: 'Every important decision and order is logged. Tampering would show.', hard: true },
          { name: 'Repeatable.', text: 'Running a test again must give the same answer, or it does not count.', hard: true },
          { name: 'Receipts.', text: 'Every run records its code version, data and settings.' },
          { name: 'No quiet edits.', text: 'An AI role never changes another’s work. It writes a new note.' },
          { name: 'Explained.', text: 'Every important result comes with a note written for its reader.' },
          { name: 'Graded.', text: 'The AI roles are reviewed and graded from time to time.' }
        ]
      },
      {
        id: 'who-decides', icon: 'tree-structure', colour: 'team', name: 'Who decides what', count: '4 rules',
        rules: [
          { name: 'Real money.', text: 'Only a person can approve it.', hard: true },
          { name: 'Practice.', text: 'The AI portfolio manager decides which strategies may start.' },
          { name: 'Time and budget.', text: 'The AI investment chief suggests how to divide both.' },
          { name: 'Research.', text: 'AI directors set the priorities. A person helps choose.' }
        ]
      },
      {
        id: 'budget', icon: 'chart-pie-slice', colour: 'path', name: 'Where the budget goes', count: '3 rules',
        rules: [
          { name: 'Spread out.', text: 'No strategy gets a share that breaks a risk limit.' },
          { name: 'Evidence counts.', text: 'Better results on unseen data earn a bigger share.' },
          { name: 'Fading ideas shrink.', text: 'When a signal weakens its share is cut, and the reason is written down.' }
        ]
      },
      {
        id: 'rhythm', icon: 'calendar-check', colour: 'path', name: 'Rhythm of the work', count: '3 rules',
        rules: [
          { name: 'Daily.', text: 'A summary in the morning, and research at night.' },
          { name: 'Weekly.', text: 'A risk review, and a fresh look at the order of ideas.' },
          { name: 'From time to time.', text: 'A review of the AI roles, and new access keys.' }
        ]
      },
      {
        id: 'asking-for-help', icon: 'chat-circle-text', colour: 'team', name: 'Asking for help', count: '1 rule',
        rules: [
          { name: 'Up, never around.', text: 'An AI role that disagrees with a higher one writes it down and asks. The last word belongs to a person.' }
        ]
      },
      {
        id: 'evidence', icon: 'medal', colour: 'knowledge', name: 'How evidence is graded', count: '5 levels', steps: true,
        rules: [
          { name: 'Repeated study.', text: 'Reviewed by experts, then confirmed by others.' },
          { name: 'Single study.', text: 'Serious research that nobody has repeated yet.' },
          { name: 'Books and talks.', text: 'From traders who show their method.' },
          { name: 'Seller’s claim.', text: 'Marketing from someone with a product to sell.' },
          { name: 'Anecdote.', text: 'Forums, social media and claims nobody can trace.' }
        ],
        note: 'The grade helps decide what gets tested first. It never makes a test easier.'
      }
    ]
  },

  practice: {
    name: 'The practice run', line: 'Five clean days in a row, at two brokers. One strategy has done it.',
    record: {
      name: 'One-stock strategy', date: 'August 2026',
      rows: [{ name: 'Main broker', days: 5, of: 5 }, { name: 'Second broker', days: 5, of: 5 }],
      result: ['Result', 'Complete']
    },
    about: {
      name: 'How it works',
      rows: [
        {
          id: 'what-it-asks', name: 'What it asks', count: '4 things',
          items: [
            { name: 'Five days in a row.', text: 'Each one without a single mistake. A day without a trade counts too.' },
            { name: 'Two brokers at once.', text: 'Both must reach five on the same days.' },
            { name: 'Simulated orders.', text: 'They are sent and tracked the way real ones would be.' },
            { name: 'Clean work.', text: 'It measures how well orders are handled. It says nothing about profit.' }
          ]
        },
        {
          id: 'what-counts-as-a-mistake', name: 'What counts as a mistake', count: '8 kinds',
          items: [
            { name: 'Wrong size.', text: 'An order was bigger or smaller than planned.' },
            { name: 'No stop-loss.', text: 'A position was open without one.' },
            { name: 'Off plan.', text: 'The price or the time of a trade differed from the plan.' },
            { name: 'Refused order.', text: 'The broker or the risk check turned one down.' },
            { name: 'Too slow.', text: 'An order took longer than allowed.' },
            { name: 'Records differ.', text: 'The system and the broker disagreed at the end of the day.' },
            { name: 'Missing prices.', text: 'Live prices dropped out during the day.' },
            { name: 'A person stepped in.', text: 'Someone had to touch an order by hand.' }
          ]
        },
        {
          id: 'what-a-mistake-does', name: 'What a mistake does', count: '4 cases',
          items: [
            { name: 'One mistake.', text: 'That broker starts again from zero.' },
            { name: 'An unclear day.', text: 'The count waits until the day has been reviewed.' },
            { name: 'A missed day.', text: 'It counts as a mistake for the broker that did not run.' },
            { name: 'An emergency stop.', text: 'It counts as a mistake too.' }
          ]
        }
      ]
    }
  }
};
