window.AQ = window.AQ || {}; AQ.content = AQ.content || {};

/* The words of the map page. Written for people who have never traded.
   A step on the path has "out", what it hands on, and "uses", the three things it relies on and what each does for it.
   "links" holds the other connections. They appear in the detail panel only. */
AQ.content.map = {
  title: "How an idea becomes a trade",
  intro: "A personal research system in twelve steps. Two checkpoints decide what moves on.",
  shelf: { title: "Behind the steps", intro: "Twenty-five parts in six groups. The ones in use light up." },

  phases: [
    { id: "prepare", name: "Prepare" },
    { id: "test", name: "Test" },
    { id: "approve", name: "Approve" },
    { id: "run", name: "Run" }
  ],

  groups: {
    path: { name: "The path", line: "Twelve steps from a first idea to practice trading." },
    knowledge: { name: "Knowledge", line: "What we have learned" },
    lab: { name: "Test lab", line: "Skill or luck?" },
    team: { name: "Team", line: "Who does what" },
    foundation: { name: "Foundation", line: "What everything runs on" },
    safety: { name: "Safety", line: "Limits that always apply" },
    results: { name: "Results", line: "What held up, what did not" }
  },

  nodes: [

    /* ---- The path: prepare ---- */
    {
      id: "learn", group: "path", step: 1, phase: "prepare", name: "Learn", icon: "video",
      line: "Notes from a 40-minute video by a former hedge fund professional.",
      out: "Seven topic guides",
      uses: [["library", "Keeps the notes, sorted by topic"], ["lessons", "Keep mistakes from coming back"], ["progress-notes", "Show where work last stopped"]],
      what: [
        "Go through the video in eight parts and keep the raw notes.",
        "Turn those notes into seven guides, one for each topic.",
        "Stamp every point with the minute it came from."
      ],
      why: "The whole project grew from here. At first, nothing went into the system without a reason traced back to the video.",
      facts: [],
      terms: []
    },
    {
      id: "write-the-idea", group: "path", step: 2, phase: "prepare", name: "Write the idea", icon: "lightbulb",
      line: "Nothing is built until the idea fits one testable sentence.",
      out: "One testable sentence",
      uses: [["library", "Supplies ideas to try"], ["lessons", "Show which dead ends to avoid"], ["shortcuts", "Start the work with one command"]],
      what: [
        "Write one sentence that a test could prove wrong.",
        "Score it on promise, ease of testing and available data.",
        "Keep only a few ideas active, so each gets proper attention."
      ],
      why: "Writing it down first prevents a common mistake: spotting a pattern, then inventing a reason for it.",
      facts: [["Active ideas", "5 at most"], ["Dropped ideas", "Kept, with reasons"]],
      terms: ["Hypothesis", "Pre-registration"]
    },
    {
      id: "gather-data", group: "path", step: 3, phase: "prepare", name: "Gather data", icon: "database",
      line: "Collects market data and checks it before anything relies on it.",
      out: "Checked market data",
      uses: [["connections", "Link the system to its data storage"], ["shared-language", "Puts everything in one format"], ["shared-settings", "Include a calendar of trading days"]],
      what: [
        "Collect prices and company reports from free and paid sources.",
        "Hold back anything that fails an important check.",
        "Record when each fact became public, so no test can peek ahead."
      ],
      why: "If the data is wrong, every test built on it is quietly wrong too. On the first unattended night, a check caught a bad entry for a market holiday.",
      facts: [["Price archive", "About 2,000 stocks"], ["Time covered", "Several years"], ["Detail", "Minute by minute"]],
      terms: ["Point-in-time data"]
    },

    /* ---- The path: test ---- */
    {
      id: "find-a-signal", group: "path", step: 4, phase: "test", name: "Find a signal", icon: "flask",
      line: "Looks for traits, such as company size, that hint at future gains.",
      out: "A signal worth testing",
      uses: [["ai-roles", "Do the research from written briefs"], ["company-size", "The only one of fifteen that held up"], ["market-conditions", "Tells calm markets from rough ones"]],
      what: [
        "Rank hundreds of stocks by one trait on the same day.",
        "See whether the top of the list later beat the bottom.",
        "Take out what the market and industry explain, and judge what is left."
      ],
      why: "An early version would have waved weak signals through. The bar was raised, and only one of fifteen held up.",
      facts: [],
      terms: ["Factor research"]
    },
    {
      id: "replay-history", group: "path", step: 5, phase: "test", name: "Replay history", icon: "clock-counter-clockwise",
      line: "Runs the strategy on past markets, trading costs included.",
      out: "A verdict, after costs",
      uses: [["three-simulators", "Replay old prices, fast or in detail"], ["repeatable-results", "Save a receipt for every run"], ["review", "Sends back the real trading costs"]],
      what: [
        "Play old prices forward, so the strategy never sees what comes next.",
        "Charge every trade what it would really cost.",
        "End with a plain verdict: did it beat simply owning an index fund?"
      ],
      why: "An idea that only works without costs, or with a peek at the future, never worked at all.",
      facts: [],
      terms: ["Backtest"]
    },
    {
      id: "improve", group: "path", step: 6, back: "replay-history", phase: "test", name: "Improve", icon: "repeat",
      line: "Tunes the strategy and tests again, until it passes or clearly won’t.",
      out: "A better version, or a stop",
      uses: [["ai-roles", "One suggests, one tests, one judges"], ["luck-tests", "Raise the bar for every version tried"], ["buying-the-fear", "An idea that was stopped right here"]],
      what: [
        "One AI role suggests a change, and another runs the test.",
        "A third reads the individual trades and says “go on” or “stop”.",
        "A pass ends it, and so do two “stop” verdicts in a row."
      ],
      why: "Giving up counts as a good result. A loop that always finds a winner is probably fooling itself.",
      facts: [["Rounds at most", "10"], ["Versions tried", "All kept on record"]],
      terms: ["Parameter tuning"]
    },

    /* ---- The path: approve ---- */
    {
      id: "nine-tests", group: "path", step: 7, back: "improve", phase: "approve", name: "Nine tests", icon: "seal-check", check: true,
      line: "Six ask whether the result is real, three whether it can be used.",
      out: "A pass, or back to Improve",
      uses: [["luck-tests", "Show whether it was skill or luck"], ["house-rules", "Set the bar to clear"], ["one-stock-strategy", "The only one to pass, on past data"]],
      what: [
        "Rule out luck, hindsight and a rising market as the explanation.",
        "Check that it still works at full size, after costs and within limits.",
        "Pass all nine, or go back to Improve."
      ],
      why: "Each test closes one way a good-looking result can fool you. A near miss is still a no.",
      facts: [["Trades needed", "At least 100"], ["Strategies passed", "1"]],
      terms: ["Promotion criteria", "Stage gate"]
    },
    {
      id: "set-a-budget", group: "path", step: 8, phase: "approve", name: "Set a budget", icon: "chart-pie-slice",
      line: "Suggests how much money each strategy should get.",
      out: "A suggested budget",
      uses: [["org-chart", "The investment chief suggests it"], ["written-notes", "Record the decision and the reason"], ["where-it-stands", "Shows which strategies qualify"]],
      what: [
        "Score each strategy on evidence, expected reward and risk.",
        "Suggest a budget for each, with the reason written down.",
        "Block any budget that would break a limit."
      ],
      why: "Proof comes before money: only a strategy that passed the nine tests can ask for a budget. Even then, the result is only advice.",
      facts: [],
      terms: ["Capital allocation"]
    },
    {
      id: "risk-check", group: "path", step: 9, phase: "approve", name: "Risk check", icon: "shield-check", check: true,
      line: "Every order must pass one risk check before it is sent.",
      out: "An approved order, or none",
      uses: [["house-rules", "Set the limits for every order"], ["repeatable-results", "Keep a log of every decision"], ["across-21-stocks", "Showed why total risk needs a limit"]],
      what: [
        "Compare the order with the written limits.",
        "Answer yes, yes but smaller, or no.",
        "Log the decision, so it can be looked up later."
      ],
      why: "Testing and trading use the very same check. A strategy cannot behave well in tests and then break the rules.",
      facts: [],
      terms: ["Pre-trade risk control"]
    },

    /* ---- The path: run ---- */
    {
      id: "practice", group: "path", step: 10, phase: "run", name: "Practice trading", icon: "paper-plane-tilt",
      line: "The strategy trades with real prices and pretend money.",
      out: "A record of practice trades",
      uses: [["connections", "Link two practice accounts"], ["real-money-lock", "Keeps every order simulated"], ["emergency-stop", "Must be clear before every order"]],
      what: [
        "Turn the plan into orders and check each one.",
        "Send them to practice accounts at two brokers.",
        "Count clean days in a row, and start over after a mistake."
      ],
      why: "Good scores on past data say nothing about late orders or lost connections. Practice shows whether the machinery works on a real trading day.",
      facts: [["Clean days needed", "5 in a row"], ["Mistakes that count", "8 kinds"], ["Checks per order", "5"]],
      terms: ["Paper trading"]
    },
    {
      id: "review", group: "path", step: 11, back: "replay-history", phase: "run", name: "Review", icon: "scales",
      line: "Compares its records with the broker’s, and measures real costs.",
      out: "Real costs for Replay history",
      uses: [["emergency-stop", "Trips by itself if the records differ"], ["lessons", "Keep every mistake and its fix"], ["replay-history", "Gets the real costs, to stay realistic"]],
      what: [
        "Check holdings, cash and orders against the broker’s list.",
        "Stop all trading if the share counts differ.",
        "Measure the gap between the expected price and the actual one."
      ],
      why: "If the two records disagree, no other number can be trusted. The real costs also go back into the replays, to keep them realistic.",
      facts: [["If records differ", "The broker is right"]],
      terms: ["Reconciliation", "Transaction cost analysis"]
    },
    {
      id: "automate", group: "path", step: 12, phase: "run", name: "Automate", icon: "moon-stars",
      line: "Routine work runs on a schedule, so nobody has to start it.",
      out: "A morning summary",
      uses: [["job-runner", "Runs the steps of each job in order"], ["automatic-roles", "Three roles designed to run alone"], ["open-decisions", "Real choices still wait for a person"]],
      what: [
        "Each night, new data comes in and the research runs again.",
        "Each weekday morning, a written summary is waiting.",
        "Any job that can place orders stays off until a person allows it."
      ],
      why: "On its very first morning, the summary noticed practice trades slipping past the emergency stop. It was fixed the same day.",
      facts: [["Regular jobs", "14 on, 6 off"]],
      terms: ["Cron jobs"]
    },

    /* ---- Test lab ---- */
    {
      id: "three-simulators", group: "lab", name: "Three simulators", icon: "engine",
      line: "One is fast, one is realistic, one works minute by minute.",
      what: [
        "The fast one screens hundreds of stocks at once.",
        "The realistic one handles cash, orders and stop-losses.",
        "The third follows trades through a single day."
      ],
      why: "One simulator for everything would be too slow for some questions and too rough for others. All three report in the same form, so nothing else has to change.",
      facts: [["2020 crash replay", "28 stop-losses triggered"]],
      terms: ["Vectorized engine", "Event-driven engine"]
    },
    {
      id: "luck-tests", group: "lab", name: "Luck tests", icon: "dice-five",
      line: "Retests the result many ways to separate skill from luck.",
      what: [
        "Tune on one period, then test on the next, over and over.",
        "Redraw the trades at random 1,000 times to see how far luck goes.",
        "Raise the bar for every version tried, so a lucky pick fails."
      ],
      why: "Try enough versions and one will look brilliant by chance. That is the biggest trap in this kind of research.",
      facts: [],
      terms: ["Walk-forward testing", "Monte Carlo"]
    },

    /* ---- Knowledge ---- */
    {
      id: "library", group: "knowledge", name: "Library", icon: "books",
      line: "The ideas behind the project, each traced back to its source.",
      what: [
        "The raw notes stay exactly as they were taken.",
        "Guides sort the ideas by topic, and a glossary explains the words.",
        "A map links each idea to the part of the system it shaped."
      ],
      why: "It began as the blueprint. Since July 2026 it has been a reference only, so the project can outgrow the video.",
      facts: [],
      terms: ["Knowledge base"]
    },
    {
      id: "progress-notes", group: "knowledge", name: "Progress notes", icon: "bookmark-simple",
      line: "Lets each AI work session pick up where the last one stopped.",
      what: [
        "Begin with one short page that shows where everything stands.",
        "Open only the notes for the part being worked on.",
        "Update them before the session ends."
      ],
      why: "An AI can only keep so much in mind at once. Short, focused notes give it what matters and leave out the rest.",
      facts: [],
      terms: ["Handoff notes"]
    },
    {
      id: "lessons", group: "knowledge", name: "Lessons", icon: "notebook",
      line: "One page per lesson, so the same mistake isn’t made twice.",
      what: [
        "Write down what went wrong, why, and what fixed it.",
        "Keep the dead ends too, so nobody walks into them again.",
        "Group the bugs by theme, to see which kinds keep coming back."
      ],
      why: "The hardest lesson: some early scores could never come out bad. A number that cannot fail proves nothing.",
      facts: [["Bugs recorded", "About 30"]],
      terms: ["Postmortems"]
    },

    /* ---- Results ---- */
    {
      id: "where-it-stands", group: "results", past: true, name: "Where it stands", icon: "trophy",
      line: "Only one strategy passed all nine tests on past data.",
      what: [
        "Each strategy is tested on past data first.",
        "The one that passed went on to finish a clean practice run.",
        "The rest fell short, and one has been retired."
      ],
      why: "The bar is an index fund that anyone can buy. A strategy that cannot beat it after costs is not worth the trouble.",
      facts: [["Signals held up", "1 of 15"], ["Automated code checks", "More than 2,000"]],
      terms: []
    },
    {
      id: "one-stock-strategy", group: "results", past: true, name: "One-stock strategy", icon: "target", status: "Passed tests",
      line: "Day-trades one US stock, and passed every test on past data.",
      what: [
        "It started as an existing day-trading strategy, rebuilt for the system.",
        "It passed after the tests were revised and a trade-size mistake was fixed.",
        "In August 2026 it finished its practice run, five clean days in a row."
      ],
      why: "No other strategy made it this far. Practice only scored how cleanly orders ran, and it ended without a profit.",
      facts: [["Tests passed", "9 of 9"], ["Practice brokers", "2"]],
      terms: ["Intraday strategy"]
    },
    {
      id: "company-size", group: "results", past: true, name: "Company size", icon: "buildings", status: "Held up",
      line: "Favoring smaller companies was the one signal of fifteen that held up.",
      what: [
        "Companies are ranked by what their shares are worth in total.",
        "The effect remained after market and industry moves were taken out.",
        "It stayed a research finding, and no strategy trades on it."
      ],
      why: "The other fourteen were turned down. One yes means more when the usual answer is no.",
      facts: [["Nine tests", "Not taken"]],
      terms: ["Size factor", "Market capitalization"]
    },
    {
      id: "market-conditions", group: "results", name: "Market conditions", icon: "cloud-sun", status: "Research only",
      line: "Tells calm markets from rough ones, but cannot tell up from down.",
      what: [
        "Label each day by how calm or rough the market is.",
        "Use only what was known that day, with no hindsight.",
        "Test whether the labels help a strategy trade better."
      ],
      why: "It says how bumpy the road is, never which way it turns. Using it to pick a direction would be guessing.",
      facts: [["Studies run", "8"], ["Changes adopted", "None"]],
      terms: ["Market regimes", "Hidden Markov model"]
    },
    {
      id: "across-21-stocks", group: "results", past: true, name: "Across 21 stocks", icon: "grid-nine", status: "Did not pass",
      line: "Adding more stocks added risk faster than it added reward.",
      what: [
        "On past data, the one-stock strategy was tried on 21 stocks.",
        "As planned, its money was at work about four times as often.",
        "Even so, it failed six of the seven tests in use at the time."
      ],
      why: "A limit on each stock says nothing about many held at once. That gap led to one cap for the whole portfolio.",
      facts: [["Stocks that lost", "7 of 21"]],
      terms: ["Breadth test"]
    },
    {
      id: "buying-the-fear", group: "results", past: true, name: "Buying the fear", icon: "pulse", status: "Retired",
      line: "On past data, buying the panic never beat holding an index fund.",
      what: [
        "It bought an index fund when fear spiked, and sold when calm returned.",
        "Four rounds of tuning turned a loss into a small gain.",
        "Two reviews in a row saw no way forward, so the search stopped."
      ],
      why: "It sat out about four days in five, so a fund that is always invested kept pulling ahead. No setting could fix that.",
      facts: [["Versus index fund", "Grew half as fast"], ["Retired", "July 2026"]],
      terms: ["Mean reversion", "VIX"]
    },
    {
      id: "open-decisions", group: "results", name: "Open decisions", icon: "hourglass-medium",
      line: "Choices the system prepares but leaves to a person.",
      what: [
        "The system gathers the evidence and lays out the options.",
        "A person decides, for example whether to retire a strategy.",
        "The choice is written down, along with the reason."
      ],
      why: "How much risk to accept, what to pay for and when to begin are personal choices. No test can settle them.",
      facts: [],
      terms: ["Human in the loop"]
    },

    /* ---- Team ---- */
    {
      id: "org-chart", group: "team", name: "Org chart", icon: "tree-structure",
      line: "Sixteen AI roles, defined in four levels, all answering to one person.",
      what: [
        "Twelve specialists each do one focused job.",
        "Two directors, a portfolio manager and an investment chief guide them.",
        "Open questions move up one level at a time, and end with a person."
      ],
      why: "Separate roles catch different mistakes. One that reads individual trades found a bug that four code reviews had missed.",
      facts: [],
      terms: ["Decision rights"]
    },
    {
      id: "ai-roles", group: "team", name: "AI roles", icon: "users-three",
      line: "Each AI role has a written brief: job, tools and manager.",
      what: [
        "The AI reads its brief before it starts any work.",
        "Shared how-to guides cover common tasks, such as writing a note.",
        "A reviewer role can grade the others, much like a job interview."
      ],
      why: "The brief is both the job description and the instructions. With one text for both, they cannot drift apart.",
      facts: [["Roles defined", "16"], ["How-to guides", "8"]],
      terms: ["Subagents", "System prompt"]
    },
    {
      id: "shortcuts", group: "team", name: "Shortcuts", icon: "command",
      line: "Typed commands that each start a whole piece of work.",
      what: [
        "A person types a short command and names the topic.",
        "The AI role for that job picks it up.",
        "It leaves a written note and a record of the run."
      ],
      why: "If something important is missing, the shortcut stops and asks. A wrong guess would waste a long test.",
      facts: [["Real-money trading", "Out of reach"]],
      terms: ["Slash commands"]
    },
    {
      id: "automatic-roles", group: "team", name: "Automatic roles", icon: "user-switch",
      line: "Three roles also have a version designed to run unattended.",
      what: [
        "The testing role can run a replay by itself.",
        "The data role is outlined, and still has to be built.",
        "The trading role stays switched off until a person approves it."
      ],
      why: "Both versions should leave the same notes and records. Then it makes no difference who, or what, started the work.",
      facts: [["Roles covered", "3 of 16"], ["Built", "1 of 3"]],
      terms: []
    },
    {
      id: "written-notes", group: "team", name: "Written notes", icon: "note-pencil",
      line: "Roles hand over work in written notes, and never edit each other’s.",
      what: [
        "A role finishes its work and writes a note about it.",
        "The note is worded for its reader, expert or not.",
        "A finished note never changes, so corrections go in a new one."
      ],
      why: "Nobody can quietly rewrite what happened. Any decision can be traced back to who made it, and why.",
      facts: [],
      terms: ["Audit trail"]
    },

    /* ---- Foundation ---- */
    {
      id: "shared-settings", group: "foundation", name: "Shared settings", icon: "sliders-horizontal",
      line: "Gives every part the same settings, market calendar and activity log.",
      what: [
        "Settings live in one place, and every part reads them there.",
        "A shared calendar knows when the market is open.",
        "Every log message names the run it came from."
      ],
      why: "Markets can close at short notice, as they did for a day of mourning in January 2025. The calendar had missed it, and one fix covered every part.",
      facts: [],
      terms: ["Configuration"]
    },
    {
      id: "connections", group: "foundation", name: "Connections", icon: "plug",
      line: "Standard sockets for storage, brokers and alerts, each easy to swap.",
      what: [
        "Each outside service plugs into the socket for its kind.",
        "The rest of the system only sees the socket.",
        "An empty socket fails loudly, so a mistake shows at once."
      ],
      why: "Changing a service should mean changing one setting. The first broker was connected quickly because its socket was waiting.",
      facts: [["Brokers connected", "2"], ["Cloud storage", "Planned"]],
      terms: ["Adapter layer"]
    },
    {
      id: "shared-language", group: "foundation", name: "Shared language", icon: "puzzle-piece",
      line: "Testing and trading describe an order in exactly the same way.",
      what: [
        "An order, a completed trade and a holding are each defined once.",
        "Testing, trading and risk all use those definitions.",
        "Research hands over its results as data, and keeps its code to itself."
      ],
      why: "Like a shared dictionary, it prevents misunderstandings. Without it, a strategy could do well in testing and behave differently in trading.",
      facts: [],
      terms: ["Shared types"]
    },
    {
      id: "job-runner", group: "foundation", name: "Job runner", icon: "flow-arrow",
      line: "Runs each job’s steps in order and records what happened.",
      what: [
        "Read the list of steps and work out the order.",
        "Run each one, and skip any that relied on a failed step.",
        "Save a record of the whole run."
      ],
      why: "Even a crash leaves a record behind. Without one, nobody could tell what went wrong or what to run again.",
      facts: [["Nightly steps", "Collect, research, test, risk"]],
      terms: ["Orchestration", "Pipeline"]
    },

    /* ---- Safety ---- */
    {
      id: "house-rules", group: "safety", name: "House rules", icon: "scroll",
      line: "The project’s constitution: who decides, what is allowed, what never is.",
      what: [
        "State what the project is for.",
        "Say who decides what, with the last word for a person.",
        "Set hard limits that every order must respect."
      ],
      why: "AI roles do much of the work. They need one set of rules that none of them can change.",
      facts: [["To change it", "A signed note"]],
      terms: ["Charter"]
    },
    {
      id: "real-money-lock", group: "safety", name: "Real-money lock", icon: "lock-key",
      line: "Real-money trading stays off unless a person switches it on.",
      what: [
        "Every order is a practice order by default.",
        "Several separate barriers hold the lock shut, so one failure cannot open it.",
        "Only a person may open it, never an AI role or a schedule."
      ],
      why: "A typo, a bug or a confused AI should never be able to spend real money.",
      facts: [["If unsure", "No trade"]],
      terms: ["Defense in depth"]
    },
    {
      id: "emergency-stop", group: "safety", name: "Emergency stop", icon: "hand-palm",
      line: "Stops all trading at once, and only a person can restart it.",
      what: [
        "A person can pull it at any moment.",
        "It also trips by itself if the broker’s records do not match.",
        "The broker is asked to cancel open orders, and no new ones go out."
      ],
      why: "It can switch itself on, but never off. When in doubt, the system acts as if it were on.",
      facts: [["Checked", "Before every order"]],
      terms: ["Kill switch"]
    },
    {
      id: "repeatable-results", group: "safety", name: "Repeatable results", icon: "fingerprint",
      line: "Every run can be repeated and must give the same answer.",
      what: [
        "Each run saves a receipt: which code, which data and which settings.",
        "Run it again from the receipt, and the numbers must match exactly.",
        "Big decisions go in a log that shows any later change."
      ],
      why: "AI roles produce numbers faster than a person can check them. If a result cannot be repeated, it does not count.",
      facts: [],
      terms: ["Run manifest", "Hash-chained log"]
    }
  ],

  /* Each text reads well from either end */
  links: [
    { a: "nine-tests", b: "improve", text: "A miss goes back to be improved" },
    { a: "replay-history", b: "luck-tests", text: "Results are checked for luck" },
    { a: "risk-check", b: "replay-history", text: "Replays use the same check" },
    { a: "improve", b: "where-it-stands", text: "Results end up in the overview" },
    { a: "shortcuts", b: "org-chart", text: "Commands go to the right role" },
    { a: "org-chart", b: "ai-roles", text: "Who reports to whom" },
    { a: "ai-roles", b: "automatic-roles", text: "The same jobs, without a person" },
    { a: "org-chart", b: "written-notes", text: "Work is handed over in notes" },
    { a: "shared-settings", b: "job-runner", text: "Jobs use the shared settings" },
    { a: "open-decisions", b: "org-chart", text: "Open questions end with a person" }
  ]
};
