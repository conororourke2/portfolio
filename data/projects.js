/* ===========================================================================
   SITE CONTENT — this is the only file you need to edit to change the site.
   Nothing here touches layout or styling. See README.md for the full guide.

   Anything marked REPLACE-ME is a placeholder waiting on a real value.
   =========================================================================== */

window.SITE = {
  name: "Conor O'Rourke",

  /* The hero sentence. Keep it to one idea. Line breaks are set by the
     browser, not by you — don't add <br>. */
  positioning:
    "I put numbers on problems that resist being measured, then explain them to the people who have to decide.",

  /* The quieter lines under the hero rule. One string per line. */
  standfirst: [
    "Sales engineer at Keyence, selling and specifying microscopes to engineers who ask hard questions.",
    "Biomedical engineering degree. Based in Minneapolis.",
    "Evenings and weekends: football data products, shipped end to end.",
  ],

  links: [
    { label: "GitHub", href: "https://github.com/conororourke2" },
    { label: "LinkedIn", href: "REPLACE-ME-linkedin-url" },
    { label: "Email", href: "mailto:REPLACE-ME@example.com" },
    { label: "Résumé", href: "REPLACE-ME-resume.pdf" },
  ],

  about: [
    "I came out of biomedical engineering expecting to be in a lab, and ended up in front of customers. It turned out to be the better fit. At Keyence I sell microscopy and measurement systems, which means walking into a plant or a lab where someone has a problem they can't describe precisely yet, working out what they actually need to see, and proving a machine can see it. The technical depth is the easy part to respect. The harder skill is translating between a spec sheet and a person with a deadline.",
    "The projects on this page are the same skill applied to my own ideas. Nobody specified them. I picked a vague question — is this market price wrong, how hard is this trivia question, how do I learn Polish before next summer — decided what a working answer looked like, built it, and then had to be honest about what it did and didn't prove. Several of them are more interesting for the parts that failed: a scraper that got blocked, a model that's overconfident on home favourites, a scoring system that turned out to be measuring the wrong thing.",
    "An engineer who sells, and a builder who ships. Both halves of that are load-bearing.",
  ],

  /* -------------------------------------------------------------------------
     PROJECTS
     scale: "featured" | "medium" | "compact"  — controls how much room it gets
     status.tone: "live" | "progress" | "built"
     Add a project by copying a block. Order here is the order on the page.
     ---------------------------------------------------------------------- */
  projects: [
    {
      id: "footini",
      name: "Footini",
      scale: "featured",
      tagline:
        "A football mini-game hub — 11 games, 36 modes, a daily set, streaks and private leagues. Built, deployed and running.",
      status: { label: "Live", tone: "live" },

      problem:
        "Football trivia games are scattered across a dozen single-purpose sites, and almost all of them pitch at the same difficulty: too easy for stat-heads, too obscure for casual fans. I wanted one place that held a whole lineup of games, remembered how you were doing, gave you something new every day, and let you choose how hard it should be — with a real answer to \"hard for whom?\" rather than a guess.",

      built: [
        "One Flask app hosting 11 games across 36 playable modes, all working: a transfer-fee market game, career-path guessing, a Connections-style grid, a six-degrees pathfinder, a build-your-XI drafting game graded against the best XI you could have picked, a 3×3 overlap grid, squad recall, a relay that tours football history by whichever player you name, and more.",
        "A four-rung difficulty ladder across the games, a daily set with a day-streak (plus banked streak freezes for a missed day), global daily and all-time leaderboards, and private mini-leagues you join by share link.",
        "An installable PWA — service worker, app icons, offline shell, bottom tab bar, cross-document view transitions — deployed to Fly.io and running at footini.fly.dev.",
      ],

      tech: [
        "Python",
        "Flask",
        "SQLite",
        "Vanilla JS",
        "PWA / service worker",
        "Wikidata SPARQL",
        "Docker",
        "gunicorn",
        "Fly.io",
        "pytest",
      ],

      decisions: [
        {
          title: "Difficulty had to be measured, not guessed",
          body: "Every game shares one ladder — Sunday League, Academy Prospect, First Team, Ballon d'Or — and the rungs are defined by data rather than by my own sense of what's hard. The measure is Wikidata sitelink count: how many language Wikipedias carry a given player, which is a decent proxy for \"would a normal person recognise this name\". Each rung is a pool cut at a fame threshold. Where fame was the wrong measure, I used a different one: Overlap's rungs are set by how many players could legitimately fill a square (median 16, 13, 10, 9), and Odd One Out's by a fame floor per round. The easiest rung also changes the task rather than just the pool — Sunday League turns typing a name into tapping one of four, because recall and recognition are different difficulties, not two points on the same scale.",
        },
        {
          title: "Build XI grades you against a ceiling it never shows you",
          body: "Each of the eleven shirts spins its own club and position, so no two games are the same puzzle. Your rating is your XI's total strength divided by the strongest XI available from your exact spins. Strength is an era-normalised Transfermarkt peak market value: rank each valuation inside that year's upper half of valuations, take a player's best-ever standing, then percentile it across the pool, so a 1990s great isn't punished for playing before fees inflated. About 2,700 of 5,200 pool players match; the rest fall back to a fame percentile. The ceiling is deliberately never displayed, and the reveal names a few strong players you missed without their ratings — otherwise the pools get memorised into a lookup table and the game is over.",
        },
        {
          title: "Cross-game scores can't be added up",
          body: "Mini-leagues were the obvious next feature and the obvious scoring rule was wrong. Overlap tops out around 1,900 and the Kit Numbers Grid at 100, so summing raw scores across games just produces the Overlap score wearing a disguise. Leagues instead award a point for everyone you beat, in each game separately — so each game contributes equally regardless of its scale, and any new daily game inherits sane scoring for free with no normalisation table to maintain.",
        },
        {
          title: "A rename that had to carry the data with it",
          body: "One game shipped as \"Immaculate Grid\", which is Sports Reference's brand, not mine. Renaming it to Overlap meant more than a string change: a 301 on the old URL, a rename_game() database migration so existing leaderboard rows followed the game rather than being orphaned, a localStorage migration so testers' streaks survived, and a permanent old-id-to-new-id map in the registry so the next rename is cheap. Mechanics in this genre are shared and that's fine; a name is a trademark.",
        },
        {
          title: "Deliberately not a single-page app",
          body: "Page changes cross-fade and the nav bars stay put, which usually implies a client-side router. This is two CSS view-transition names and one at-rule instead. A router would mean reimplementing back and forward, scroll restoration, focus management and error states to reach the same visible result. The honest cost is that navigation isn't actually faster, just smoother — the transition hides the flash. Prefetch-on-tap is the next lever if it ever feels slow.",
        },
      ],

      notes:
        "Each game is a self-contained package exposing a manifest and a JSON API blueprint, and every game screen renders client-side from those endpoints. The server stays a pure JSON backend so the whole thing can wrap as a native app without a rewrite, and all database access goes through named functions in one module so moving from SQLite to managed Postgres is a config change.",

      status_detail:
        "Live and playable. The name is a placeholder until a real wordmark exists, and the forward plan — new games, a shared timer component, moving off scraped data before any monetisation — lives in the repo's roadmap.",

      links: [{ label: "Play it", href: "https://footini.fly.dev", primary: true }],
      repoPrivate: true,
      repoNote: "Source is in a private repo \u2014 happy to walk through it.",

      shots: [
        {
          file: "footini-hub.png",
          alt: "The Footini hub, showing the game lineup grouped into shelves",
          caption: "The hub \u2014 eleven games, grouped by how you play",
        },
        {
          file: "footini-game.png",
          alt: "An Overlap daily grid: clubs and a position on the axes, nine empty cells",
          caption: "Overlap — the daily 3\u00d73, nine guesses",
        },
        {
          file: "footini-daily.png",
          alt: "The daily page, showing the day-streak panel and today's two puzzles",
          caption: "The daily set and the streak panel",
        },
      ],
    },

    {
      id: "pickem",
      name: "EPL Pick'em",
      scale: "medium",
      tagline:
        "A weekly Premier League pick game with no accounts, no passwords, and a web app that never touches the upstream API.",
      status: { label: "Built, not deployed", tone: "built" },

      problem:
        "A season-long pick game among friends dies on friction. Every one I'd played either demanded a password nobody remembers between Saturdays, or quietly broke when the free fixture API it depended on rate-limited it mid-matchday. I wanted one pick a week, no sign-up, and a site that stays up whether or not a third party is having a good day.",

      built: [
        "One pick a week: choose a team to win and predict the scoreline. A win scores 1, the right margin of victory adds 1, an exact scoreline adds another — three a week at most. Each of the 20 clubs is usable once per 20-week cycle and the pool resets at week 21, so saving Arsenal for a kind fixture is a real decision. Missing a pick scores nothing but doesn't consume a team.",
        "Private leagues, global leaderboards, a survivor mode, Champions League support, and an admin page for syncing fixtures and triggering scoring.",
        "No login anywhere — an email address and a session cookie. Flask with SQLAlchemy over SQLite, a pytest suite covering the scoring maths and the gameweek and eligibility logic, and a Dockerfile plus gunicorn config ready for deployment.",
      ],

      tech: ["Python", "Flask", "SQLAlchemy", "SQLite", "football-data.org API", "pytest", "Docker", "gunicorn"],

      decisions: [
        {
          title: "The web app never calls the API",
          body: "The free football-data.org tier allows ten requests a minute, which is plenty for a scheduled job and nowhere near enough for a web app serving a matchday crowd. So the Flask app only ever reads the local database, and a separate command-line script does all the fetching: pull teams, upsert fixtures and results, score anything newly finished. It runs daily from cron and hourly on matchdays. The app can't be rate-limited into a 500, and it keeps serving a sensible page when the upstream feed is down — it just shows slightly stale scores.",
        },
        {
          title: "The scoring rule I documented instead of quietly shipping",
          body: "The margin-of-victory bonus compares the goal difference you predicted with the actual goal difference, not the scoreline. Pick Arsenal and predict 2–1, and a 3–2 win still earns the margin bonus — both are +1. That may or may not be what \"correct margin\" should mean, and I couldn't settle it from the rules alone, so it's written up in the scoring module's docstring and called out in the README as an assumption to revisit rather than left for someone to discover from a confusing score.",
        },
      ],

      status_detail:
        "Built and tested. Fly.io config, Dockerfile and volume instructions are written but nothing is deployed, and fixture syncing is still a button on the admin page rather than a scheduled job.",

      links: [],
      repoPrivate: true,
      repoNote: "Source is in a private repo \u2014 happy to walk through it.",

      shots: [
        {
          file: "pickem-home.png",
          alt: "The Pick'em landing page: join a league or create one",
          caption: "No sign-up \u2014 join a league or start one",
        },
        {
          file: "pickem-pick.png",
          alt: "The weekly pick screen, choosing a team and predicting the scoreline",
          caption: "Making the week's pick",
        },
      ],
    },

    {
      id: "kalshi",
      name: "Kalshi edge finder",
      scale: "compact",
      tagline:
        "A Dixon-Coles match model priced against live Kalshi markets, with a paper tracker that scores the model before any money is involved.",
      status: { label: "In progress", tone: "progress" },

      problem:
        "Kalshi lists yes/no contracts on Premier League matches — the result, the total goals, the spread. Sometimes the price looks wrong. The hard part isn't building a model that disagrees with a market; any model will do that. It's working out whether the disagreement is signal, and proving it on paper before risking anything.",

      built: [
        "A two-stage Poisson scoring-rate model — team ratings from expected goals, then per-fixture multipliers — fed into a Dixon-Coles score matrix that produces fair probabilities for match result, over/under and spread markets.",
        "Expected-goals ingestion from Understat with disk caching, a rate-limited client for Kalshi's public market-data and orderbook endpoints, automatic mapping of market tickers onto fixtures, and an edge scanner that logs every model-versus-market disagreement.",
        "A paper tracker that promotes qualifying edges to paper positions, snapshots closing prices, settles finished fixtures and reports the book with closing-line value. Plus an HTML dashboard and cron entry points for the daily routine.",
      ],

      tech: ["Python", "SQLite", "Dixon-Coles / Poisson", "Understat", "Kalshi trade-api v2", "pytest", "ruff"],

      decisions: [
        {
          title: "Paper-trade first, and report the backtest honestly",
          body: "Every flagged edge is logged with a liquidity tier and a closing-price snapshot, so the model gets scored on closing-line value rather than on whether a few bets happened to land. The backtest is written up including the parts that don't flatter it: over 320 matches it scored a Brier of 0.633 against a naive baseline's 0.657 — real signal, but modest. Underdogs and coin-flips are well calibrated. Home favourites are overconfident: at a predicted 0.64 the actual rate was 0.57. Draws come in under-predicted, and totals run about 12% hot. Those four lines are a to-do list for the calibration pass, which is more useful than a single accuracy number.",
        },
        {
          title: "An edge you can't fill isn't an edge",
          body: "Markets are tiered by spread and resting size — deep, ok, thin, no book — and the tier is recorded with every logged edge so stake sizing can be weighted by how fillable the position actually is. The Kelly fraction is also still set to full in the config, with a written warning not to act on it: full Kelly asks for 40% of the bankroll on a 25-point edge, which is a sizing bug waiting to happen rather than a recommendation.",
        },
      ],

      status_detail:
        "In progress, and genuinely unfinished. The model, Kalshi integration, edge scanner, paper tracker and cron routines all work; reporting is partly built, and the calibration pass is waiting on a few weeks of settled paper bets. Known gaps are documented rather than hidden: Champions League markets need an expected-goals source Understat doesn't carry, a possession multiplier is built but switched off until there's data for it, and postponement detection is a 36-hour heuristic because the feed has no postponed flag.",

      links: [],
      repoPrivate: true,

      shots: [
        {
          file: "kalshi-dashboard.png",
          alt: "The tuning playground: model parameter sliders beside Brier score, goals bias and a per-gameweek table",
          caption: "The tuning playground \u2014 drag a parameter, every number refits",
        },
      ],
    },

    {
      id: "arsenal",
      name: "Premier League analytics",
      scale: "compact",
      tagline:
        "A match and player data pipeline into DuckDB with a Streamlit exploration tool — shot maps, expected goals and pressing metrics, no baked-in conclusions.",
      status: { label: "Working", tone: "live" },

      problem:
        "Public football stats sites answer the questions they chose in advance. I wanted to ask my own — about pressing, transitions, chance quality, and how Arsenal's season actually looked underneath the results — which meant owning the data rather than reading someone else's dashboard. The charts are deliberately exploratory: no hypothesis baked into the layout.",

      built: [
        "An ingest pipeline pulling match and player data plus shot-level detail into a local DuckDB warehouse, with name reconciliation across two sources that spell players and clubs differently.",
        "Derived metrics computed rather than scraped — PPDA, pressing and transition measures — and a shared charting layer including pitch plots for shot maps.",
        "A Streamlit app for interactive exploration, with metrics grouped and colour-coded by category (overall, offence, chance creation, pressing, transition) instead of one chart at a time, plus static Plotly exports for sharing a single chart.",
      ],

      tech: ["Python", "DuckDB", "Streamlit", "Plotly", "FotMob API", "Understat"],

      decisions: [
        {
          title: "The primary data source blocked me, so I swapped it out",
          body: "This started on FBref and FBref's bot wall ended that. Because the scrapers were already isolated behind their own module, pivoting the pipeline to FotMob's unofficial JSON API plus Understat didn't touch the database schema, the metrics or the charts — the ingest layer changed and nothing downstream noticed. That isolation wasn't foresight about being blocked specifically; it just happened to be where the seam belonged.",
        },
        {
          title: "Ingest checkpoints instead of running in one transaction",
          body: "FotMob resets connections under sustained sequential requests, and losing a whole season's scraping to one dropped socket at match 340 is not acceptable. So progress flushes to DuckDB every ten matches, a single match that fails after retries is skipped rather than aborting the run, finished matches are cached to disk and never refetched, and writes are idempotent — so re-running the same command is always safe. The cache also distinguishes what goes stale: a finished match is final, but Understat's season aggregates will silently serve last week's numbers forever without an explicit refresh flag.",
        },
      ],

      status_detail:
        "Pipeline and dashboard both built and working, with a populated database. Refreshing is manual on purpose — there's no scheduled scraping, I pull during international breaks.",

      links: [],
      repoPrivate: true,

      shots: [
        {
          file: "arsenal-shotmap.png",
          alt: "A shot map on a pitch outline, marker size scaled by expected goals, goals in red",
          caption: "671 shots, sized by xG \u2014 drawn from the local warehouse",
        },
        {
          file: "arsenal-dashboard.png",
          alt: "The Streamlit app showing Premier League metrics grouped by category",
          caption: "The metric explorer",
        },
      ],
    },

    {
      id: "polish",
      name: "Polish coach",
      scale: "compact",
      tagline:
        "A generator that turns a YAML lesson script into a Pimsleur-style audio lesson, built because I'm going to Poland next summer.",
      status: { label: "Working", tone: "live" },

      problem:
        "Pimsleur's method works — short prompts, timed silences you speak into, spaced review — but you can't write your own lessons, and the phrases I need for a trip aren't the phrases in lesson one. I wanted the format with my own content, which meant building the thing that assembles the audio.",

      built: [
        "A lesson compiler: a YAML script of steps becomes a single MP3 with an English narrator, native Polish voices and timed pauses, plus a timestamped transcript. Step types cover teaching a phrase, recall prompts, backward build-up of long phrases, and dialogue turns where you speak first.",
        "A local English-to-Polish lookup page with play buttons — male voice, female voice, slow, copy — for the phrases that come up while packing.",
        "A checker that round-trips every phrase in a lesson through machine translation in both directions to catch typos and wrong words before they end up in audio I'll practise for a week.",
      ],

      tech: ["Python", "edge-tts", "deep-translator", "ffmpeg", "YAML"],

      decisions: [
        {
          title: "Pause length is computed from the phrase",
          body: "A fixed three-second gap is far too long after \"tak\" and nowhere near long enough for a full sentence, and getting it wrong is what makes a generated lesson feel unusable. Each silence is the spoken phrase's own length times a factor, plus padding — both tunable at the top of the lesson file, so if the pauses feel tight you change two numbers and rebuild rather than hand-editing every step.",
        },
        {
          title: "Caching per phrase, and a fake mode for timing",
          body: "Speech is synthesised per phrase and cached, so editing one line re-synthesises one line instead of the whole lesson. There's also a mode that builds the lesson with beeps instead of speech, which makes the pacing testable in seconds with no network — the thing you actually iterate on is the rhythm, not the voices.",
        },
      ],

      status_detail:
        "Working, with the first lesson built. Both the speech and translation routes are unofficial free services, so the README documents what to swap and roughly how much code it costs if either one breaks. The checker is also explicit about its limit: it catches typos and wrong words, and it cannot prove that case endings or formal address are right.",

      links: [],
      repoPrivate: true,

      shots: [
        {
          file: "polish-lesson.png",
          alt: "A Polish coach lesson script and its generated transcript",
          caption: "A lesson script and its transcript",
        },
      ],
    },
  ],
};
