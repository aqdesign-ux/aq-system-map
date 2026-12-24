/* Words of the Roadmap page.
   AQ.content.roadmap = {
     title, intro,
     lanes: [{ id, name, line, items: [{ id, name, text, icon, colour }] }],   // three columns, rows open in place
     done:  { name, items: [{ id, name, text, month }] }                       // one closed row below
   } */
window.AQ = window.AQ || {}; AQ.content = AQ.content || {};

AQ.content.roadmap = {
  title: 'What comes next',
  intro: 'Four decisions come first, and each one needs a person.',

  lanes: [
    {
      id: 'now', name: 'Now', line: 'Waiting for a decision',
      items: [
        { id: 'decide-on-real-money', name: 'Decide on real money', icon: 'lock-key', colour: 'safety', text: 'The practice run is complete. A person reviews the results and the account, then says yes or no.' },
        { id: 'swap-price-sources', name: 'Swap price sources', icon: 'database', colour: 'path', text: 'The backup source can deliver the nightly prices too. The proposal is to make it the main one.' },
        { id: 'sort-new-ideas', name: 'Sort new ideas', icon: 'lightbulb', colour: 'path', text: 'New ideas arrive every week. A person and an AI role choose which ones get tested.' },
        { id: 'automate-ai-roles', name: 'Automate AI roles', icon: 'user-switch', colour: 'team', text: 'Most AI roles work only when a person starts them. Some could get an automatic version instead.' }
      ]
    },
    {
      id: 'next', name: 'Next', line: 'Follows soon after',
      items: [
        { id: 'first-real-money-days', name: 'First real-money days', icon: 'eye', colour: 'path', text: 'If the answer is yes, the first three days with a trade are there to learn from.' },
        { id: 'test-the-best-ideas', name: 'Test the best ideas', icon: 'flask', colour: 'path', text: 'Up to five ideas can be in testing at the same time.' },
        { id: 'confirm-a-full-night', name: 'Confirm a full night', icon: 'moon-stars', colour: 'path', text: 'One source failed in August and was repaired. The next full night should prove it.' }
      ]
    },
    {
      id: 'later', name: 'Later', line: 'No date yet',
      items: [
        { id: 'add-failed-companies', name: 'Add failed companies', icon: 'buildings', colour: 'path', text: 'Without them, past results look better than they were. Their price history would come from a paid source.' },
        { id: 'prepare-daily-data', name: 'Prepare daily data', icon: 'table', colour: 'foundation', text: 'Data for trading within the day is stored ready to use. Daily data is still worked out each time.' },
        { id: 'move-to-the-cloud', name: 'Move to the cloud', icon: 'cloud', colour: 'foundation', text: 'The connections are planned. Only the local versions are built.' },
        { id: 'two-more-jobs', name: 'Two more jobs', icon: 'calendar-check', colour: 'team', text: 'A weekly retest, and a monthly review of the AI roles. Both wait for their tools.' }
      ]
    }
  ],

  done: {
    name: 'Done',
    items: [
      { id: 'five-clean-days', name: 'Five clean practice days', month: 'August 2026', text: 'Five in a row at two brokers, without a mistake.' },
      { id: 'index-list-repaired', name: 'Index list repaired', month: 'August 2026', text: 'Wikipedia had moved a table, so the job was changed to match.' },
      { id: 'always-on-server', name: 'Always-on server', month: 'August 2026', text: 'One of the two practice sessions moved to a small server.' },
      { id: 'live-prices-connected', name: 'Live prices connected', month: 'August 2026', text: 'Both practice sessions read prices from all US exchanges.' },
      { id: 'minute-by-minute-history', name: 'Minute-by-minute history', month: 'August 2026', text: 'About 2,000 stocks over several years.' },
      { id: 'main-broker-connected', name: 'Main broker connected', month: 'July 2026', text: 'The same strategy can be compared at two brokers.' },
      { id: 'practice-sessions-built', name: 'Practice sessions built', month: 'July 2026', text: 'Final checks found four mistakes, all fixed that day.' },
      { id: 'clearer-practice-rules', name: 'Clearer practice rules', month: 'July 2026', text: 'Five clean days at two brokers replaced a longer trial.' },
      { id: 'stop-loss-rule-settled', name: 'Stop-loss rule settled', month: 'July 2026', text: 'Every trade needs a stop-loss. One practice holding is exempt.' },
      { id: 'index-fund-as-yardstick', name: 'Index fund as yardstick', month: 'July 2026', text: 'It is there for comparison only, never for real money.' },
      { id: 'practice-holding-on', name: 'Practice holding switched on', month: 'July 2026', text: 'A person switched it on. It trades simulated money.' },
      { id: 'six-page-dashboard', name: 'Six-page dashboard', month: 'July 2026', text: 'One page became six.' }
    ]
  }
};
