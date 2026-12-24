/* Words of the Schedule page.
   AQ.content.schedule = {
     title, intro,
     notes:    { automatic, people, off },                            // a short text under the switch
     day:      [{ id, name, icon, colour, jobs: [job] }],             // five parts of the day
     people:   [{ id, name, often?, tasks: [task] }],                 // two lists, side by side
     finished: [[name, month]],                                       // tasks that are done
     off:      [{ id, name, jobs: [job] }],                           // two lists, side by side
     rules:    [{ name, line, icon }],                                // always visible
     problems: [{ id, name, text }],                                  // rows that open in place
   }
   job  = { id, name, time?, when, line, what: [text], why, orders, count?, icon?, term? }
          time is shown on the row, when and orders are full texts for the detail panel, count is for a row that stands for two jobs
   task = { id, name, often?, line, what: [text], why, icon, colour }
          often is shown on the row. A list whose tasks share one value names it once */
window.AQ = window.AQ || {}; AQ.content = AQ.content || {};

AQ.content.schedule = {
  title: 'What runs on its own',
  intro: 'Fourteen jobs follow a clock. A person decides about real money.',

  notes: {
    automatic: 'All times are New York summer time.',
    people: 'Programs and AI roles prepare these. A person decides.',
    off: 'Built or planned, and switched off.'
  },

  day: [
    {
      id: 'overnight', name: 'Overnight', icon: 'moon-stars', colour: 'team',
      jobs: [
        {
          id: 'nightly-research', name: 'Nightly research', time: '1:30 am', when: 'Every night at 1:30 am',
          line: 'Collects fresh data, tests signals and checks the risk.',
          what: ['Collects prices, company filings and market data, then checks their quality.', 'Measures three signals, and replays the one that held up on past markets.', 'Runs the risk check on the result.'],
          why: 'Each morning starts from fresh, checked data.', orders: 'Places no orders.'
        },
        {
          id: 'market-conditions', name: 'Market conditions', time: '2:30 am', when: 'Tuesday to Saturday at 2:30 am',
          line: 'Labels the market as calm or rough.',
          what: ['Reads the latest prices and works out the type of market.', 'Keeps the previous version, so every change can be traced.', 'Passes the label to the morning summary.'],
          why: 'A strategy that works in calm markets can fail in rough ones. The label is for reading only, and no trade depends on it.', orders: 'Places no orders.', term: 'market regime'
        },
        {
          id: 'nightly-replay', name: 'Nightly replay', time: '3:00 am', when: 'Tuesday to Saturday at 3:00 am',
          line: 'Runs the one-stock strategy in a simulator, as a cross-check.',
          what: ['Replays the strategy minute by minute.', 'Writes the result in the same format as practice trading.'],
          why: 'If the simulator and practice trading disagree, something needs a closer look.', orders: 'Places no orders.'
        }
      ]
    },
    {
      id: 'before-the-open', name: 'Before the open', icon: 'coffee', colour: 'knowledge',
      jobs: [
        {
          id: 'morning-file-copy', name: 'Morning file copy', time: '6:45 am', when: 'Weekdays at 6:45 am',
          line: 'Picks up any records the closing copy missed.',
          what: ['Copies practice records from the server to the main computer.', 'Only copies, so the originals stay as they are.', 'Finishes before the morning summary reads them.'],
          why: 'A small always-on server runs part of the practice trading. The main computer keeps all the evidence.', orders: 'Places no orders.'
        },
        {
          id: 'morning-summary', name: 'Morning summary', time: '7:30 am', when: 'Weekdays at 7:30 am',
          line: 'Sums up the night and suggests the plan for the day.',
          what: ['Gathers the facts: market conditions, practice results, alerts and the emergency stop.', 'An AI role turns them into a short note with priorities for the day.'],
          why: 'The very first summary noticed that practice trading had continued past the emergency stop. It was fixed the same day.', orders: 'Places no orders.'
        },
        {
          id: 'broker-check', name: 'Broker check', time: '9:00 am', when: 'Weekdays at 9:00 am',
          line: 'Makes sure the broker answers before trading starts.',
          what: ['Checks that practice trading can connect.', 'Sends an alert if there is no answer.'],
          why: 'A problem found before the open can still be fixed in time.', orders: 'Places no orders.'
        },
        {
          id: 'session-setup', name: 'Session setup', time: '9:10 am', when: 'Weekdays at 9:10 am',
          line: 'Prepares the numbers the practice sessions need.',
          what: ['Works out the starting numbers from past prices.', 'Saves one copy for the session and one for later replays.'],
          why: 'The numbers are ready before the session starts, so nothing is worked out in a hurry.', orders: 'Places no orders.'
        }
      ]
    },
    {
      id: 'market-hours', name: 'Market hours', icon: 'sun', colour: 'path',
      jobs: [
        {
          id: 'practice-sessions', name: 'Practice sessions', time: '9:30 am', when: 'Weekdays around 9:30 am', count: 2,
          line: 'The one-stock strategy trades simulated orders at two brokers.',
          what: ['Two jobs start together, one per broker, with the same code and prices.', 'If live prices are missing, the strategy does not trade.', 'Every trade has a stop-loss.'],
          why: 'The practice run ended in August 2026, after five clean days in a row at both brokers.', orders: 'Two jobs, both with simulated orders.', term: 'paper trading'
        },
        {
          id: 'practice-holding', name: 'Practice holding', time: '10:35 am', when: 'Weekdays at 10:35 am',
          line: 'Keeps a simulated holding in an index fund on target.',
          what: ['Compares the holding with its target.', 'Sends a simulated order only if something is off.', 'Compares its records with the broker’s.'],
          why: 'It exercises the whole trading chain every weekday. The index fund is also the yardstick for every strategy.', orders: 'Places simulated orders.'
        }
      ]
    },
    {
      id: 'at-the-close', name: 'At the close', icon: 'sun-horizon', colour: 'check',
      jobs: [
        {
          id: 'closing-safety-net', name: 'Safety net', time: '4:00 pm', when: 'Weekdays around 4:00 pm',
          line: 'Closes a practice position that was left open by mistake.',
          what: ['Looks for an open position just before the market closes.', 'If the session has stopped working, closes the position and sends an urgent alert.', 'Never opens a position.'],
          why: 'A program that gets stuck should not leave a trade open overnight.', orders: 'Places simulated orders, only to close.'
        },
        {
          id: 'closing-file-copy', name: 'Closing file copy', time: '4:15 pm', when: 'Weekdays at 4:15 pm',
          line: 'Brings the day’s records to the main computer.',
          what: ['Copies results, alerts and logs from the server.', 'Only copies, so the originals stay as they are.', 'Finishes before the daily score.'],
          why: 'Everything is judged in one place, from one set of records.', orders: 'Places no orders.'
        },
        {
          id: 'daily-score', name: 'Daily score', time: '4:45 pm', when: 'Weekdays at 4:45 pm',
          line: 'Scores both practice sessions and looks for mistakes.',
          what: ['Checks each session for eight kinds of mistake.', 'Replays the day and compares it with what happened.', 'Compares the two brokers on price and speed.'],
          why: 'The practice run needed five clean days in a row at both brokers. One mistake started the count again.', orders: 'Places no orders.'
        }
      ]
    },
    {
      id: 'once-a-week', name: 'Once a week', icon: 'calendar-dots', colour: 'grey',
      jobs: [
        {
          id: 'weekly-reading', name: 'Weekly reading', time: 'Sun 2:00 am', when: 'Sundays at 2:00 am',
          line: 'Reads new studies and files the best ideas.',
          what: ['Takes the next question on the reading list.', 'Reads and grades what others have published.', 'Files new ideas for a person to sort.'],
          why: 'Reading first shows what others have already ruled out.', orders: 'Places no orders.', term: 'literature review'
        }
      ]
    }
  ],

  people: [
    {
      id: 'waiting', name: 'Waiting for a decision',
      tasks: [
        {
          id: 'decide-on-real-money', name: 'Decide on real money', often: 'Once', icon: 'lock-key', colour: 'safety',
          line: 'The practice run is complete, so a person decides.',
          what: ['The practice run ended in August 2026 with five clean days in a row.', 'A person reviews the results and checks the broker account.', 'Without a yes, real-money trading stays off.'],
          why: 'AI roles prepare the evidence. They can never give the approval.'
        },
        {
          id: 'swap-price-sources', name: 'Swap price sources', often: 'Once', icon: 'database', colour: 'path',
          line: 'Make the backup the main source of nightly prices.',
          what: ['The backup source can fill in for the main one.', 'A person decides whether to keep it that way.', 'An AI role then makes the change.'],
          why: 'The written plan should match what really happens each night.'
        },
        {
          id: 'sort-new-ideas', name: 'Sort new ideas', often: 'Weekly', icon: 'lightbulb', colour: 'path',
          line: 'Choose which ideas get tested first.',
          what: ['New ideas arrive with scores and sources.', 'An AI role and a person sort them.', 'The best ones move on to testing.'],
          why: 'Only five ideas can be in testing at once, so the order matters.'
        },
        {
          id: 'automate-ai-roles', name: 'Automate AI roles', often: 'Once', icon: 'user-switch', colour: 'team',
          line: 'Most of them work only when a person starts them.',
          what: ['One option is to give more roles an automatic version.', 'The other is a fixed time when a person starts them.'],
          why: 'A task handed to an AI role waits until someone starts that role.'
        }
      ]
    },
    {
      id: 'standing', name: 'By hand, when needed', often: 'When needed',
      tasks: [
        {
          id: 'allow-trading-jobs', name: 'Allow trading jobs', icon: 'power', colour: 'safety',
          line: 'Every job that places orders starts switched off.',
          what: ['This covers real and simulated orders.', 'A person switched on the practice holding in July 2026.'],
          why: 'No program can give itself permission to trade.'
        },
        {
          id: 'restart-trading', name: 'Restart trading', icon: 'hand-palm', colour: 'safety',
          line: 'After an emergency stop, trading stays off until a person clears it.',
          what: ['The stop halts all trading at once.', 'A person clears it, and every reset is written to a log.'],
          why: 'In August 2026 a false alarm set it off. The stop did its job, and a person cleared it.'
        },
        {
          id: 'renew-access-keys', name: 'Renew access keys', icon: 'key', colour: 'safety',
          line: 'Old keys are cancelled when new ones arrive.',
          what: ['A person requests the new key and cancels the old one.', 'The change is written down, and the key itself never is.'],
          why: 'Fresh keys limit the damage if one ever leaks.'
        }
      ]
    }
  ],

  finished: [
    ['Index list repaired', 'August 2026'],
    ['Practice records corrected', 'August 2026'],
    ['Minute-by-minute history closed', 'August 2026'],
    ['Practice session moved to server', 'August 2026'],
    ['Live prices connected', 'August 2026'],
    ['Stop-loss rule settled', 'July 2026']
  ],

  off: [
    {
      id: 'waits-for-a-person', name: 'Waiting for a person',
      jobs: [
        {
          id: 'second-holding', name: 'Second holding', icon: 'copy', when: 'Weekdays, right after the practice holding',
          line: 'Would repeat the practice holding at the main broker.',
          what: ['Same target, same code, different broker.'],
          why: 'Jobs that place orders start switched off. No one has switched this one on.', orders: 'Would place simulated orders.'
        },
        {
          id: 'real-money-session', name: 'Real-money session', icon: 'lock-key', when: 'Weekdays during market hours',
          line: 'Would run the one-stock strategy with real money.',
          what: ['Same code as the practice sessions.', 'It cannot start unless a person has switched real-money trading on.'],
          why: 'Only a person can make this decision.', orders: 'Would place real orders.'
        },
        {
          id: 'real-money-safety-net', name: 'Real-money safety net', icon: 'umbrella', when: 'Weekdays during market hours',
          line: 'Would close a real position that was left open.',
          what: ['Never opens a position.', 'It is switched on together with the real-money session.'],
          why: 'One is never meant to run without the other.', orders: 'Would place real orders, only to close.'
        }
      ]
    },
    {
      id: 'unfinished', name: 'Unfinished or replaced',
      jobs: [
        {
          id: 'weekly-retest', name: 'Weekly retest', icon: 'clock-counter-clockwise', when: 'Sundays at 1:00 am',
          line: 'Would retest strategies with many settings.',
          what: ['Uses heavier tests than the nightly research.'],
          why: 'The tool for these wide tests is not finished.', orders: 'Would place no orders.'
        },
        {
          id: 'monthly-review', name: 'Monthly review', icon: 'user-check', when: 'First day of the month',
          line: 'Would interview each AI role and grade its work.',
          what: ['One AI role asks the questions and scores the answers.'],
          why: 'The review still needs a process of its own.', orders: 'Would place no orders.'
        },
        {
          id: 'all-day-trading-loop', name: 'All-day trading loop', icon: 'repeat', when: 'Weekdays during market hours',
          line: 'An early design for trading through the whole day.',
          what: ['Starts every five minutes through the trading day.', 'Refuses to run while real-money trading is off.'],
          why: 'A session built for the one-stock strategy replaced it.', orders: 'Would place orders.'
        }
      ]
    }
  ],

  rules: [
    { name: 'Trading jobs start switched off', line: 'Only a person can switch one on.', icon: 'power' },
    { name: 'Real money stays off', line: 'Only a person can switch it on.', icon: 'lock-key' },
    { name: 'One stop halts all trading', line: 'Only a person can reset it.', icon: 'hand-palm' }
  ],

  problems: [
    { id: 'silent-job', name: 'A job stays silent', text: 'An alarm goes off when an expected report does not arrive.' },
    { id: 'late-job', name: 'A job runs late', text: 'It starts as soon as it can. One that finishes but does not close is shut down, so it cannot hold up the next.' },
    { id: 'failed-trading-job', name: 'A trading job fails', text: 'The alert is marked urgent. Other failures send a normal alert.' },
    { id: 'bad-data', name: 'Bad data arrives', text: 'It goes through eight checks before anything uses it. Six can stop the data, and two only warn.' }
  ]
};
