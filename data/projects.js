/* ===========================================================================
   SITE CONTENT — this is the only file you need to edit to change the site.
   Nothing here touches layout or styling. See README.md for the full guide.

   Anything marked REPLACE-ME is a placeholder waiting on a real value.
   =========================================================================== */

window.SITE = {
  name: "Conor O'Rourke",

  /* The hero line. One idea. Don't add <br> — the browser handles wrapping. */
  positioning:
    "I sell microscopes to engineers, and build football data products on my own time.",

  /* The quieter lines under the hero rule. One string per line. */
  standfirst: [
    "Sales engineer at Keyence since 2024. Biomedical engineering before that. Minneapolis.",
    "Five projects below. One is live with eleven games in it. The rest run from finished to honestly unfinished, and I've said which is which.",
  ],

  links: [
    { label: "GitHub", href: "https://github.com/conororourke2" },
    { label: "LinkedIn", href: "REPLACE-ME-linkedin-url" },
    { label: "Email", href: "mailto:REPLACE-ME@example.com" },
    { label: "Résumé", href: "REPLACE-ME-resume.pdf" },
  ],

  about: [
    "I did a biomedical engineering degree expecting to end up in a lab, and ended up in front of customers instead. At Keyence I sell microscopy and measurement systems. Most of the job is walking into a lab where someone has a problem they can't describe yet, working out what they actually need to see, and proving a machine can see it.",
    "The projects here are that job applied to my own ideas. I pick a question I can't answer, decide what a working answer would look like, build it, then try to be straight about what it did and didn't prove. The Kalshi model is overconfident on home favourites. The analytics pipeline only exists in its current form because FBref blocked my scraper. Those are usually the parts worth talking about.",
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
        "A football mini-game hub. Eleven games, 36 modes, a daily set, streaks and private leagues. Live on Fly.io.",
      status: { label: "Live", tone: "live" },

      problem:
        "Football trivia games are scattered across a dozen single-purpose sites, and they all pitch at roughly one difficulty: too easy for stat-heads, too obscure for everyone else. I wanted one place that held a whole lineup, remembered how you were doing, and let you pick how hard it should be — with a real answer to \"hard for whom?\"",

      built: [
        "Eleven games across 36 modes, all playable: transfer-fee guessing, career paths, a Connections-style grid, a six-degrees pathfinder, a build-your-XI drafting game, a 3×3 overlap grid, squad recall, and a relay that tours football history by whichever player you name.",
        "A daily set with day-streaks and banked freezes for a missed day, global leaderboards, and private mini-leagues you join by share link.",
        "An installable PWA with offline shell and service worker, deployed to Fly.io and running at footini.fly.dev.",
      ],

      tech: ["Python", "Flask", "SQLite", "Vanilla JS", "PWA", "Wikidata SPARQL", "Docker", "Fly.io", "pytest"],

      decisions: [
        {
          title: "How hard is hard?",
          body: "Every game shares one four-rung ladder, and the rungs come from data rather than my own guess at what's difficult. The measure is Wikidata sitelink count — how many language Wikipedias carry a player — which stands in nicely for \"would a normal person recognise this name\". Each rung cuts the pool at a fame threshold.\n\nWhere fame was the wrong measure I used something else. Overlap's rungs are set by how many players could legitimately fill a square (median 16, 13, 10, 9). The easiest rung also changes the task rather than just the pool: it turns typing a name into tapping one of four, because recall and recognition aren't two points on one scale.",
        },
        {
          title: "You can't add the scores together",
          body: "Mini-leagues needed a ranking, and the obvious rule was wrong. Overlap tops out near 1,900 and the Kit Numbers Grid at 100, so a cross-game total is really just the Overlap score under another name.\n\nLeagues award a point for everyone you beat, per game. Each game counts equally whatever its scale, and any new daily game inherits sane scoring with no normalisation table to maintain.",
        },
      ],

      notes:
        "Each game is a self-contained package exposing a manifest and a JSON API blueprint, and screens render client-side from those endpoints. The server stays a pure JSON backend, so this can wrap as a native app later without a rewrite. All database access goes through one module, which makes the move to Postgres a config change.",

      status_detail:
        "Live and playable. The name is a placeholder until there's a real wordmark. The forward plan lives in the repo roadmap.",

      links: [{ label: "Play it", href: "https://footini.fly.dev", primary: true }],
      repoPrivate: true,
      repoNote: "Source is in a private repo. Happy to walk through it.",

      shots: [
        {
          file: "footini-hub.png",
          alt: "The Footini hub, showing the game lineup grouped into shelves",
          caption: "The hub, grouped by how you play",
        },
        {
          file: "footini-game.png",
          alt: "An Overlap daily grid: clubs and a position on the axes, nine empty cells",
          caption: "Overlap — the daily 3×3",
        },
        {
          file: "footini-daily.png",
          alt: "The daily page, showing the day-streak panel and today's two puzzles",
          caption: "The daily set and streak panel",
        },
      ],
    },

    {
      id: "pickem",
      name: "EPL Pick'em",
      scale: "medium",
      tagline:
        "A weekly Premier League pick game with no accounts and no passwords, built so the site stays up when the fixture API doesn't.",
      status: { label: "Built, not deployed", tone: "built" },

      problem:
        "Season-long pick games die on friction. The ones I'd played either wanted a password nobody remembers between Saturdays, or broke mid-matchday when their free fixture API rate-limited them.",

      built: [
        "One pick a week: choose a team to win, predict the scoreline. A win scores 1, the right margin adds 1, an exact scoreline adds another. Each club is usable once per 20-week cycle, so saving Arsenal for a kind fixture is a real decision.",
        "Private leagues, global leaderboards, a survivor mode and Champions League support.",
        "No login at all — an email address and a session cookie. Flask over SQLAlchemy, with a pytest suite covering the scoring maths and the eligibility logic.",
      ],

      tech: ["Python", "Flask", "SQLAlchemy", "SQLite", "football-data.org", "pytest", "Docker"],

      decisions: [
        {
          title: "The app never calls the API",
          body: "The free football-data.org tier allows ten requests a minute. Fine for a cron job, hopeless for a web app on a matchday. So the Flask app only reads the local database, and a separate script does all the fetching: pull teams, upsert fixtures and results, score anything newly finished. Daily normally, hourly on matchdays.\n\nThe app can't be rate-limited into a 500, and it still serves a sensible page when the upstream feed is down. It just shows slightly stale scores.",
        },
        {
          title: "A scoring rule I'm still not sure about",
          body: "The margin bonus compares predicted goal difference against actual goal difference, not the scoreline. Pick Arsenal and predict 2–1, and a 3–2 win still earns it. I couldn't settle from the rules whether that's what \"correct margin\" should mean, so it's documented in the scoring module and flagged in the README as an assumption to revisit, rather than left for someone to discover from a confusing score.",
        },
      ],

      status_detail:
        "Built and tested. Fly.io config and Dockerfile are written but nothing is deployed, and fixture syncing is still a button on the admin page.",

      links: [],
      repoPrivate: true,
      repoNote: "Source is in a private repo. Happy to walk through it.",

      shots: [
        {
          file: "pickem-home.png",
          alt: "The Pick'em landing page: join a league or create one",
          caption: "No sign-up — join a league or start one",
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
        "Kalshi lists yes/no contracts on Premier League matches. Sometimes the price looks wrong. Building a model that disagrees with a market is easy; working out whether the disagreement is signal is the actual problem.",

      built: [
        "A two-stage Poisson model — team ratings from expected goals, then per-fixture multipliers — feeding a Dixon-Coles score matrix that prices result, over/under and spread markets.",
        "Expected-goals ingestion from Understat, a rate-limited client for Kalshi's public orderbook endpoints, automatic ticker-to-fixture mapping, and a scanner that logs every model-versus-market disagreement.",
        "A paper tracker that promotes qualifying edges, snapshots closing prices, settles finished fixtures and reports closing-line value. Plus an interactive tuning dashboard and cron entry points.",
      ],

      tech: ["Python", "SQLite", "Dixon-Coles", "Understat", "Kalshi trade-api", "pytest"],

      decisions: [
        {
          title: "Score the model before trusting it",
          body: "Every flagged edge is logged with a liquidity tier and a closing-price snapshot, so the model gets judged on closing-line value rather than on whether a few bets landed.\n\nThe backtest write-up includes the parts that don't flatter it. Over 320 matches it scored a Brier of 0.633 against a naive baseline's 0.657 — real signal, but modest. Underdogs and coin-flips are well calibrated. Home favourites are overconfident: at a predicted 0.64 the actual rate was 0.57. Draws come in under-predicted and totals run about 12% hot. That's a to-do list for the calibration pass, which is more use than one accuracy number.",
        },
        {
          title: "An edge you can't fill",
          body: "Markets are tiered by spread and resting size, and the tier is recorded with every logged edge so stakes can be weighted by how fillable a position actually is. The Kelly fraction is also still set to full in the config with a written warning not to act on it: full Kelly asks for 40% of the bankroll on a 25-point edge, which is a sizing bug in waiting rather than a recommendation.",
        },
      ],

      status_detail:
        "Genuinely unfinished. Model, Kalshi integration, scanner, paper tracker and cron routines all work; reporting is partly built and the calibration pass is waiting on more settled bets. Known gaps are documented rather than hidden: Champions League markets need an xG source Understat doesn't carry, a possession multiplier is built but switched off until there's data for it, and postponement detection is a 36-hour heuristic.",

      links: [],
      repoPrivate: true,

      shots: [
        {
          file: "kalshi-dashboard.png",
          alt: "The tuning playground: model parameter sliders beside Brier score, goals bias and a per-gameweek table",
          caption: "Drag a parameter, every number refits",
        },
      ],
    },

    {
      id: "arsenal",
      name: "Premier League analytics",
      scale: "compact",
      tagline:
        "A match and player pipeline into DuckDB with a Streamlit exploration tool — shot maps, expected goals and pressing metrics.",
      status: { label: "Working", tone: "live" },

      problem:
        "Public stats sites answer the questions they chose in advance. I wanted to ask my own about pressing, transitions and chance quality, which meant owning the data rather than reading someone else's dashboard.",

      built: [
        "An ingest pipeline pulling match, player and shot-level data into a local DuckDB warehouse, with name reconciliation across two sources that spell players and clubs differently.",
        "Derived metrics computed rather than scraped — PPDA, pressing, transition — and a shared charting layer including pitch plots.",
        "A Streamlit app with metrics grouped and colour-coded by category instead of one chart at a time, plus static Plotly exports.",
      ],

      tech: ["Python", "DuckDB", "Streamlit", "Plotly", "FotMob", "Understat"],

      decisions: [
        {
          title: "FBref blocked me",
          body: "This started on FBref and FBref's bot wall ended that. Because the scrapers were already isolated behind their own module, moving the pipeline to FotMob plus Understat didn't touch the schema, the metrics or the charts. That wasn't foresight about getting blocked; the seam just happened to be in the right place.",
        },
        {
          title: "Checkpoint every ten matches",
          body: "FotMob resets connections under sustained sequential requests, and losing a season's scraping to one dropped socket at match 340 isn't acceptable. Progress flushes to DuckDB every ten matches, a match that fails after retries is skipped rather than aborting the run, finished matches are cached and never refetched, and writes are idempotent — so re-running is always safe.\n\nThe cache also distinguishes what goes stale. A finished match is final. Understat's season aggregates will quietly serve last week's numbers forever without an explicit refresh.",
        },
      ],

      status_detail:
        "Pipeline and dashboard both working against a populated database. Refreshing is manual on purpose — no scheduled scraping, I pull during international breaks.",

      links: [],
      repoPrivate: true,

      shots: [
        {
          file: "arsenal-shotmap.png",
          alt: "A shot map on a pitch outline, marker size scaled by expected goals, goals in red",
          caption: "671 shots, sized by xG, from the local warehouse",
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
        "Turns a YAML lesson script into a Pimsleur-style audio lesson. Built because I'm going to Poland next summer.",
      status: { label: "Working", tone: "live" },

      problem:
        "Pimsleur's method works — short prompts, timed silences you speak into, spaced review — but you can't write your own lessons, and the phrases I need for a trip aren't the phrases in lesson one.",

      built: [
        "A lesson compiler: a YAML script of steps becomes one MP3 with an English narrator, native Polish voices and timed pauses, plus a timestamped transcript. Step types cover teaching a phrase, recall prompts, backward build-up of long phrases, and dialogue turns.",
        "A local English-to-Polish lookup page with play buttons, for the phrases that come up while packing.",
        "A checker that round-trips every phrase through machine translation both ways, to catch typos before they end up in audio I'll practise for a week.",
      ],

      tech: ["Python", "edge-tts", "deep-translator", "ffmpeg", "YAML"],

      decisions: [
        {
          title: "Pauses sized to the phrase",
          body: "A fixed three-second gap is far too long after \"tak\" and nowhere near enough for a sentence, and getting that wrong is what makes a generated lesson unusable. Each silence is the spoken phrase's own length times a factor, plus padding, both tunable at the top of the lesson file.\n\nSpeech is cached per phrase, so editing one line re-synthesises one line. There's also a mode that builds the lesson with beeps instead of speech, which makes pacing testable in seconds with no network — the thing you iterate on is the rhythm, not the voices.",
        },
      ],

      status_detail:
        "Working, first lesson built. Both the speech and translation routes are unofficial free services, so the README documents what to swap if either breaks. The checker is explicit about its limit: it catches typos and wrong words, and can't prove case endings or formal address are right.",

      links: [],
      repoPrivate: true,

      shots: [
        {
          file: "polish-lesson.png",
          alt: "A Polish coach lesson script beside its generated transcript",
          caption: "A lesson script and its transcript",
        },
      ],
    },
  ],
};
