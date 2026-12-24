/* Words of the Research page.
   AQ.content.research = {
     title, intro,
     record:    { tested, title, line, winner },                      // winner names the one green dot
     notes:     { ideas, reviews, questions },                        // a short text under the switch
     scores:    [label, label, label],                                // the order used in every idea
     ideas:     [{ id, name, line, scores: [1-5, 1-5, 1-5], status,   // status: ready, watch, data or hold. Priority is the three scores multiplied
                   key: [text, text],                                 // what the two colours of its sketch mean: blue, then grey
                   where, why, test, risks: [text],
                   evidence, used, data, filed, study?, term?, review? }],
     reviews:   [{ id, name, question, verdict, costs, sources, filed, ideas: [idea id] }],
     questions: [{ id, text, done }]
   } */
window.AQ = window.AQ || {}; AQ.content = AQ.content || {};

AQ.content.research = {
  title: 'Ideas waiting for a test',
  intro: 'Most ideas do not hold up. These nine were in line in July 2026.',

  record: {
    tested: 15,
    title: 'Fifteen signals tested. One held up.',
    line: 'A signal is a stock trait that might predict returns. Fourteen failed or were unclear.',
    winner: 'Company size'
  },

  notes: {
    ideas: 'Highest score first.',
    reviews: 'Reading comes before testing. These are the first two of five reviews.',
    questions: 'The weekly reading takes the next question on this list.'
  },

  scores: ['Promise', 'Easy to test', 'Data at hand'],

  ideas: [
    {
      id: 'ride-the-trend', name: 'Ride the trend', status: 'hold', scores: [3, 4, 5], key: ['Trending', 'Not trending'],
      line: 'Follow the move when the whole market is trending.',
      where: 'Only 102 trending days are on record. A fair test needs about three times as many.',
      why: 'Some strategies struggle when markets trend. One that follows the trend could fill that gap.',
      test: 'Try simple trend trades on trending days only. Drop the idea unless it clearly beats the one-stock strategy on those days.',
      risks: ['So few days may describe one unusual period.', 'The label for a trending day must not use later data.', 'That the two strategies balance each other is still a guess.'],
      evidence: 'Own research', used: 'Some traders', data: 'None', filed: 'July 2026', term: 'trend following'
    },
    {
      id: 'rising-markets-only', name: 'Rising markets only', status: 'ready', scores: [3, 4, 5], key: ['Follow the trend', 'Wait'],
      line: 'Trends may pay off only after the market has gone up.',
      where: 'Tied for first place, with all data at hand. The smallest effect the test can detect has to be written down first.',
      why: 'A 2004 study found trend profits only after rising markets. Gains seem to make people more confident, which keeps a trend going.',
      test: 'Split past days by whether the market rose over the last 6 to 12 months. Drop it if trend trades do no better after a rise.',
      risks: ['A sudden rebound after a crash is the known weak spot.', 'There may be too few trending days to be sure.', 'The study is from 2004, and the effect may have faded.'],
      evidence: 'Repeated study', used: 'Some traders', data: 'None', filed: 'July 2026',
      study: 'Cooper, Gutierrez and Hameed, 2004', term: 'market states', review: 'when-trends-pay'
    },
    {
      id: 'buy-near-yearly-highs', name: 'Buy near yearly highs', status: 'ready', scores: [2, 5, 5], key: ['Buy near the high', 'Yearly high'],
      line: 'Prices close to their yearly high may keep climbing.',
      where: 'The easiest of the nine to test. It must do better than a similar signal that has already failed.',
      why: 'Many traders watch the yearly high and react slowly to news near it. The price then drifts past it.',
      test: 'Take the trend test and change only the moment of buying. Drop it if results do not improve after costs.',
      risks: ['The effect has been public since 2004, and many trade on it.', 'It may only repeat the signal that failed.', 'Frequent trading can eat up the gain.'],
      evidence: 'Repeated study', used: 'Many traders', data: 'None', filed: 'July 2026',
      study: 'George and Hwang, 2004', term: '52-week-high momentum', review: 'when-trends-pay'
    },
    {
      id: 'clock-and-calendar', name: 'Clock and calendar', status: 'ready', scores: [2, 4, 5], key: ['Month end', 'Other days'],
      line: 'Overnight moves may reverse, and some calendar days may pay better.',
      where: 'The first test can run on data already at hand. The published studies still have to be graded.',
      why: 'Large investors trade at set times, such as the end of a month. Regular buying and selling can leave regular patterns.',
      test: 'Compare each overnight move with the day that follows, and returns by weekday and month end. Drop whatever does not survive costs.',
      risks: ['These patterns are widely known, so little may be left.', 'Costs can outweigh a weak signal.', 'Testing many days at once invites lucky hits.'],
      evidence: 'Books and talks', used: 'Many traders', data: 'None', filed: 'July 2026', term: 'seasonality'
    },
    {
      id: 'late-day-reversal', name: 'Late-day reversal', status: 'ready', scores: [3, 3, 4], key: ['Last half hour', 'Earlier that day'],
      line: 'Large stocks may undo their move in the last half hour.',
      where: 'The least known claim in its review. The main test needs no new data.',
      why: 'Near the close, large funds have to trade. Their orders meet the earlier move and push part of it back.',
      test: 'Compare the last half hour with the rest of the day, stock by stock. Drop it unless the reversal is reliable after costs.',
      risks: ['It rests on one study that nobody has repeated.', 'Prices at the close are hard to simulate.', 'The market as a whole tends to keep going instead.'],
      evidence: 'Single study', used: 'Few traders', data: 'None at first', filed: 'July 2026',
      study: 'Baltussen, Da and Soebhag, 2024', term: 'end-of-day reversal', review: 'overnight-price-moves'
    },
    {
      id: 'the-overnight-hint', name: 'The overnight hint', status: 'watch', scores: [2, 3, 4], key: ['Overnight', 'Daytime'],
      line: 'Let the overnight move decide which daytime trades to take.',
      where: 'Nothing blocks it. Other ideas rank higher.',
      why: 'Small investors often buy at the open, and large ones trade later. Part of the overnight move is then undone.',
      test: 'Sort the past trades of the one-stock strategy by the overnight move before each. Drop it if the hint makes no steady difference.',
      risks: ['It is a famous pattern that has weakened over time.', 'It is weakest in the large stocks this project studies.', 'Poor opening prices can fake the pattern.'],
      evidence: 'Repeated study', used: 'Many traders', data: 'None', filed: 'July 2026',
      study: 'Lou, Polk and Skouras, 2019', term: 'overnight reversal', review: 'overnight-price-moves'
    },
    {
      id: 'overnight-mood', name: 'Overnight mood', status: 'watch', scores: [2, 4, 3], key: ['Overnight', 'Daytime'],
      line: 'Stocks that rise overnight may keep doing so for weeks.',
      where: 'Waiting for reliable opening prices on more stocks.',
      why: 'Eager small investors tend to buy near the open. Their mood can last for weeks before it turns.',
      test: 'Rank large companies by recent overnight gains, then check the following week. Drop it if the ranking says nothing.',
      risks: ['Bad opening prices could create the signal by themselves.', 'The effect was published in 2018, and many trade on it.', 'It is weakest in the large stocks this project studies.'],
      evidence: 'Repeated study', used: 'Many traders', data: 'Better opening prices', filed: 'July 2026',
      study: 'Aboody, Even-Tov, Lehavy and Trueman, 2018', term: 'investor sentiment', review: 'overnight-price-moves'
    },
    {
      id: 'where-trends-last', name: 'Where trends last', status: 'watch', scores: [2, 3, 4], key: ['Large price steps', 'Small price steps'],
      line: 'Short trends may last longer where prices move in bigger steps.',
      where: 'A quick look at price steps comes first. It could end the idea before a full test.',
      why: 'Fast traders step aside when they see a trend coming. Large price steps make that harder, so the trend can last.',
      test: 'Group past trend trades by the size of the price step. Drop it if the groups look alike.',
      risks: ['The study covers futures, and stocks may behave differently.', 'It was weeks old when filed, and not yet repeated.', 'Small groups make any result less certain.'],
      evidence: 'Single study', used: 'Few traders', data: 'None', filed: 'July 2026',
      study: 'Kurth, Eisler, Rej and Bouchaud, 2026', term: 'tick size', review: 'when-trends-pay'
    },
    {
      id: 'drift-after-filings', name: 'Drift after filings', status: 'data', scores: [3, 2, 2], key: ['After the news', 'Before'],
      line: 'Prices may keep moving after certain kinds of company news.',
      where: 'The collected filings do not say what kind of news they hold. The collection has to be extended first.',
      why: 'Investors can be slow to react. An earlier test failed, but it treated every filing the same.',
      test: 'Sort filings by type, then follow prices for one to ten days. Drop it if no type shows a steady drift.',
      risks: ['It cannot be tested until the data is extended.', 'Drift after earnings is widely traded already.', 'Each company files rarely, so there is little to measure.'],
      evidence: 'Own research', used: 'Some traders', data: 'Filing types', filed: 'July 2026', term: 'post-filing drift'
    }
  ],

  reviews: [
    {
      id: 'when-trends-pay', name: 'When trends pay', sources: 14, filed: 'July 2026',
      question: 'Does trend trading pay when the market itself is trending?',
      verdict: 'Trends do depend on conditions, and studies name three different ones. The direction of the market looks most promising.',
      costs: 'In one published test, a simple version earned about half a percent a year after costs.',
      ideas: ['rising-markets-only', 'buy-near-yearly-highs', 'where-trends-last']
    },
    {
      id: 'overnight-price-moves', name: 'Overnight price moves', sources: 13, filed: 'July 2026',
      question: 'Do overnight moves in large stocks reverse during the day?',
      verdict: 'The pattern is real, but trading it directly does not pay. Three gentler versions are worth a test.',
      costs: 'It means trading almost everything every day at the open, the most expensive moment. That uses up the gain.',
      ideas: ['late-day-reversal', 'the-overnight-hint', 'overnight-mood']
    }
  ],

  questions: [
    { id: 'question-overnight', text: 'Do overnight price moves reverse during the day?', done: true },
    { id: 'question-calendar', text: 'Do some weekdays or month ends pay better?', done: false },
    { id: 'question-trends', text: 'What works while the market is trending?', done: true },
    { id: 'question-company-news', text: 'How long do prices drift after company news?', done: true },
    { id: 'question-calm-companies', text: 'Do calm, solid companies still do better?', done: true },
    { id: 'question-volume', text: 'What does trading volume reveal during the day?', done: true }
  ]
};
