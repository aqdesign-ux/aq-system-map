/* Words of the Data page. Shape:
   title, intro
   stages:  [{ id, icon, colour, name, note, via?, line, what: [text] or facts: [[label, value]], why }]
            the track at the top. via: what happens on the way to the next one
   sources: { name, line, groups: [{ name, colour, items: [{ id, icon, name, line, kind, cost, use, note }] }] }
   checks:  { name, line, groups: [{ name, colour, fail, items: [{ id, icon, name, line, looks, term, key: [text] }] }] }
            fail: what happens when a check fails. key: the words under the small drawing in the panel
   fair:    { name, line, rules: [{ id, picture, name, text: [text], term, labels }] }    picture: 'time' or 'companies', drawn in js/data.js */
window.AQ = window.AQ || {}; AQ.content = AQ.content || {};
AQ.content.data = {
  title: 'Where the data comes from',
  intro: 'Eleven sources, three stages. Bad data is stopped along the way.',

  stages: [
    {
      id: 'eleven-sources', icon: 'globe-simple', colour: 'grey', name: '11 sources', note: 'Six in use', via: 'Every night',
      line: 'Prices, company accounts, interest rates and the mood of the market.',
      facts: [['In use', '6'], ['Backup', '2'], ['Not collected', '3']],
      why: 'No single source has everything. If one goes quiet, another can often step in.'
    },
    {
      id: 'as-received', icon: 'tray', colour: 'grey', name: 'As received', note: 'Kept, never edited', via: 'Eight checks',
      line: 'Everything is stored just as it arrived.',
      what: ['Each file is stamped with its source and time.', 'Nothing is edited afterwards.', 'Research cannot read from here.'],
      why: 'The original is always there to go back to.'
    },
    {
      id: 'cleaned', icon: 'broom', colour: 'path', name: 'Cleaned', note: 'Corrected and dated', via: 'Checked again',
      line: 'Only data that passed its checks gets this far.',
      what: ['Duplicates are removed.', 'Prices are adjusted for splits and dividends.', 'Each value carries the day it became known.'],
      why: 'Every test is built on this data. If it is wrong, every result is quietly wrong too.'
    },
    {
      id: 'ready-to-use', icon: 'flask', colour: 'path', name: 'Ready to use', note: 'Shaped for research',
      line: 'The numbers research works with, lined up by date.',
      what: ['Values from different sources are lined up day by day.', 'They are checked once more.', 'Research into trading within the day reads from here.'],
      why: 'Studies can start from the same prepared numbers. Daily data does not have this stage yet.'
    }
  ],

  sources: {
    name: 'Sources', line: 'Six feed the system. Two stand by, and three are not collected.',
    groups: [
      {
        name: 'In use', colour: 'path',
        items: [
          {
            id: 'paid-live-prices', icon: 'broadcast', name: 'Paid live prices', line: 'US stock prices, minute by minute', kind: 'Prices', cost: 'Paid',
            use: 'Practice trading at both brokers reads these prices. Other prices are compared with them.',
            note: 'If they are missing, practice trading sits the day out. It never uses late prices.'
          },
          {
            id: 'main-broker', icon: 'handshake', name: 'Main broker', line: 'A second set of prices', kind: 'Prices', cost: 'Paid',
            use: 'It takes simulated orders. Its prices are compared with the paid live ones each trading day.',
            note: 'Its prices match the paid live ones.'
          },
          {
            id: 'cboe', icon: 'gauge', name: 'CBOE', line: 'How far prices are expected to swing', kind: 'Market mood', cost: 'Free',
            use: 'Kept for research into calm and rough markets.',
            note: 'Each file gets a fingerprint, so a quiet change to old numbers would show.'
          },
          {
            id: 'federal-reserve', icon: 'percent', name: 'Federal Reserve', line: 'US government borrowing costs', kind: 'Interest rate', cost: 'Free',
            use: 'It shows what money earns without taking risk. Results are measured against it.',
            note: 'Published by the US government, for anyone to use.'
          },
          {
            id: 'sec-filings', icon: 'file-text', name: 'SEC filings', line: 'Accounts and announcements', kind: 'Companies', cost: 'Free',
            use: 'Research into company accounts, and into what follows big announcements.',
            note: 'It holds 61,532 announcements. Each one is matched to its company.'
          },
          {
            id: 'wikipedia', icon: 'list-checks', name: 'Wikipedia', line: 'Who was in the S&P 500, and when', kind: 'Companies', cost: 'Free',
            use: 'Each test gets the list of companies as it stood on that day.',
            note: 'It covers 853 stocks. In summer 2026, 503 of them were in the index.'
          }
        ]
      },
      {
        name: 'Backup', colour: 'grey',
        items: [
          {
            id: 'free-daily-prices', icon: 'chart-line-up', name: 'Free daily prices', line: 'Closing prices, splits and dividends', kind: 'Prices', cost: 'Free',
            use: 'It stands in when the paid daily prices are missing. It also follows the index fund.',
            note: 'When it misses a day of the market’s “fear gauge”, CBOE fills the gap.'
          },
          {
            id: 'paid-daily-prices', icon: 'calendar-check', name: 'Paid daily prices', line: 'One price a day, all US exchanges', kind: 'Prices', cost: 'Paid',
            use: 'Closing prices for the nightly research.',
            note: 'Planned as the main source. The free one can stand in for it.'
          }
        ]
      },
      {
        name: 'Not collected', colour: 'grey',
        items: [
          {
            id: 'minute-archive', icon: 'archive', name: 'Minute archive', line: 'Several years, about 2,000 stocks', kind: 'Prices', cost: 'Paid',
            use: 'A closed collection, kept for research.',
            note: 'Nothing new is added, and nothing is deleted. Companies that had already failed are missing.'
          },
          {
            id: 'shared-archive', icon: 'hard-drives', name: 'Shared archive', line: 'Older prices from a sister project', kind: 'Prices', cost: 'Free',
            use: 'Early research into short-term trading was built on it.',
            note: 'It can only be read from here. The sister project looks after it.'
          },
          {
            id: 'failed-companies', icon: 'buildings', name: 'Failed companies', line: 'Prices of stocks that no longer trade', kind: 'Prices', cost: 'Paid',
            use: 'It would fill the last gap: how stocks did before they disappeared.',
            note: 'Postponed in July 2026. Until it is added, a study must say that these companies are missing.'
          }
        ]
      }
    ]
  },

  checks: {
    name: 'Eight checks before use', line: 'Six stop the data. Two only warn.',
    groups: [
      {
        name: 'Stops the data', colour: 'path', fail: 'The data stops here. It is not used until the problem is fixed.',
        items: [
          { id: 'no-gaps', icon: 'grid-nine', name: 'No gaps', line: 'Catches missing values.', looks: 'Columns with more empty cells than allowed.', term: 'null check', key: ['Missing'] },
          { id: 'sensible-values', icon: 'ruler', name: 'Sensible values', line: 'Catches impossible numbers.', looks: 'Numbers above or below what is possible for that column.', term: 'range check', key: ['Impossible', 'Limit'] },
          { id: 'no-duplicates', icon: 'copy', name: 'No duplicates', line: 'Catches the same record twice.', looks: 'Two rows that describe the same thing on the same day.', term: 'unique key check', key: ['Same record twice'] },
          { id: 'known-names', icon: 'identification-card', name: 'Known names', line: 'Catches unknown companies.', looks: 'Rows that point to a company the system has no record of.', term: 'referential integrity', key: ['Not on the list'] },
          { id: 'no-peeking-ahead', icon: 'eye-slash', name: 'No peeking ahead', line: 'Catches values from the future.', looks: 'Values marked as known before they happened. A test using one would be cheating.', term: 'point-in-time check', key: ['From the future', 'Test day'] },
          { id: 'newest-day-present', icon: 'calendar-check', name: 'Newest day present', line: 'Catches a source gone quiet.', looks: 'Prices more than two trading days behind. A source can keep answering and still send nothing new.', term: 'session freshness', key: ['Missing days'] }
        ]
      },
      {
        name: 'Only warns', colour: 'check', fail: 'A warning goes out, and the data moves on.',
        items: [
          { id: 'recently-updated', icon: 'clock', name: 'Recently updated', line: 'Notices a file getting old.', looks: 'A file that has not been collected for a while. It only warns, because a fresh file can still hold old prices.', term: 'freshness check', key: ['Last update', 'Nothing since'] },
          { id: 'normal-size', icon: 'rows', name: 'Normal size', line: 'Notices a sudden change.', looks: 'Far more or far fewer rows than expected.', term: 'row count drift', key: ['Far fewer rows'] }
        ]
      }
    ]
  },

  fair: {
    name: 'Keeping tests fair', line: 'Two easy mistakes make any idea look better than it is.',
    rules: [
      {
        id: 'use-only-what-was-known', picture: 'time', name: 'Use only what was known',
        text: ['A quarter ends in March. The report comes out in May. A test set in April has to trade without it.', 'So every number carries two dates: when it happened, and when it became known.'],
        term: 'look-ahead bias',
        labels: { points: [['March', 'Quarter ends'], ['April', 'Test day'], ['May', 'Report is out']], zones: ['Known', 'Not known yet'] }
      },
      {
        id: 'count-the-companies-that-failed', picture: 'companies', name: 'Count the companies that failed',
        text: ['Ten companies start out and three fail. Test only the seven that are left, and almost any idea looks good.', 'So a failed company is never deleted. A study that misses some has to say so.'],
        term: 'survivorship bias',
        labels: { zones: ['7 still here', '3 failed'], alive: 7, failed: 3 }
      }
    ]
  }
};
