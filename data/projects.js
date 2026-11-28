/* ===========================================================================
   SITE CONTENT — this is the only file you need to edit to change the site.
   Nothing here touches layout or styling. See README.md for the full guide.

   Anything marked REPLACE-ME is a placeholder waiting on a real value.
   =========================================================================== */

window.SITE = {
  name: "Conor O'Rourke",

  /* Optional hero line. Leave it empty and the name carries the hero on its
     own; fill it in and it becomes the big type instead. */
  positioning: "",

  /* The quieter lines under the hero rule. One string per line. */
  standfirst: [
    "I sell microscopes and measurement systems at Keyence in Minneapolis. I studied biomedical engineering before that.",
    "In my own time I build football data products. Five of them are below \u2014 one is live, the rest sit somewhere between finished and honestly unfinished.",
  ],

  links: [
    { label: "GitHub", href: "https://github.com/conororourke2" },
    { label: "LinkedIn", href: "REPLACE-ME-linkedin-url" },
    { label: "Email", href: "mailto:REPLACE-ME@example.com" },
    { label: "Résumé", href: "REPLACE-ME-resume.pdf" },
  ],

  about: [
    "I expected to end up in a lab. I ended up in front of customers instead, and it turned out to suit me better. At Keyence I sell microscopy and measurement systems, which mostly means walking into a lab where someone has a problem they can\u2019t quite describe yet, working out what they actually need to see, and proving a machine can see it.",
    "The projects here are the same job on questions nobody asked me to answer. I pick something I want to know, decide what a working answer would look like, build it, and then try to be straight about what it did and didn\u2019t prove. The Kalshi model is the honest example: it forecasts better than a naive baseline, but its closing-line value says the edge isn\u2019t real yet. I\u2019d rather measure that and say so than leave it unmeasured.",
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

      impact: [
        "Puts eleven games and 36 difficulty modes in one place, so the same lineup works for a stat-head and for someone who just likes football \u2014 live in production and installable as an app.",
        "Runs on an open-data pool of 5,130 players \u2014 a 5,111-player team-mate graph, 6,012 club squads and 1,226 club-seasons \u2014 so none of it depends on a licensed feed.",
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
          focus: "center top",
          alt: "An Overlap daily grid: clubs and a position on the axes, nine empty cells",
          caption: "Overlap — the daily 3×3",
        },
        {
          file: "footini-daily.png",
          focus: "center top",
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

      impact: [
        "Removes the two things that kill a season-long pick game: there is no password to forget between Saturdays, and the site can\u2019t be taken down by its own data source \u2014 an outage upstream only makes the scores stale.",
        "48 tests over the scoring maths and the gameweek and eligibility logic, which are the parts that silently corrupt a season if they are wrong.",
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
          focus: "center 42%",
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

      impact: [
        "549 settled paper positions across 65 fixtures. $961.91 staked, $984.96 returned \u2014 +$23.05, a 2.4% return, on a 45% hit rate.",
        "Forecasts better than a naive baseline: a Brier score of 0.633 against the baseline\u2019s 0.657 over 320 matches.",
        "Mean closing-line value is \u22120.008. That is the number that separates an edge from a lucky run, and right now it says the edge isn\u2019t proven \u2014 which is exactly why the tracker measures it before any money is involved.",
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
          focus: "left top",
          alt: "The tuning playground: model parameter sliders beside Brier score, goals bias and a per-gameweek table",
          caption: "Drag a parameter, every number refits",
        },
      ],
    },

    {
      id: "travel",
      name: "Travel activity app",
      scale: "compact",
      tagline:
        "Log, plan and share travel activities. Web first, iOS later from the same codebase — and a shared link has to look right in iMessage.",
      status: { label: "In progress", tone: "progress" },

      problem:
        "Trip plans end up scattered across notes, screenshots and group chats. I wanted one place to keep them and a link I could send someone. The link turned out to be the hard part: sharing has to work without making the whole trip public, and it has to render as a proper preview card in iMessage.",

      built: [
        "An Expo Router app in strict TypeScript — web first, iOS later from the same codebase — with Supabase Postgres and Auth behind row-level security, TanStack Query, NativeWind, deployed on Vercel.",
        "Trips and activities with three visibility levels: private, public, and an unlisted \"send it to a friend\" link on a ten-character slug.",
        "Server-rendered Open Graph tags per share route, because iMessage doesn\u2019t run JavaScript when it builds a link preview — so the tags have to be in the HTML the server returns, not added by the client.",
      ],

      impact: [
        "Makes a trip shareable without making it public. Unlisted links are proven unreachable without the exact ten-character slug \u2014 checked in CI, then checked again against the deployed project using only the anonymous key a browser gets.",
        "Ships from a machine that can\u2019t build it. Every push runs the real build in CI: typecheck, web export, server boot, Open Graph assertions, and a row-level-security test applied to a live Postgres.",
      ],

      tech: ["TypeScript", "Expo", "React Native", "Supabase", "Postgres + RLS", "TanStack Query", "Vercel", "GitHub Actions"],

      decisions: [
        {
          title: "Unlisted links can\u2019t be done with row-level security alone",
          body: "Private rows are owner-only and public rows are readable by anyone — both are one policy each. The unlisted link is the awkward one, because row-level security can\u2019t tell whether a row was fetched by someone who had the slug or scraped out of a listing.\n\nSo unlisted rows are deliberately selectable by no policy at all. They\u2019re reachable only through SECURITY DEFINER functions that demand the exact ten-character slug. It\u2019s checked two ways: CI applies every migration to a real Postgres and asserts that a logged-out client can\u2019t list trips, that a slug opens an unlisted trip but never a private one, and that a private activity stays hidden inside a shared trip — then the same boundary is re-checked against the live project using only the anonymous key a browser would have.",
        },
        {
          title: "CI is the build machine",
          body: "My main machine is an Intel Mac on macOS 12, and Homebrew has no Node builds for it. Rather than fight that, CI became the authoritative build: every push installs dependencies, typechecks, exports the web build, boots the server output, and asserts both the Open Graph tags and the database security boundary.\n\nIt also uploads the resolved lockfile as an artifact, since I can\u2019t generate one locally. The constraint turned out to be useful — the build that matters is the clean one, not the one that happens to work on my laptop.",
        },
      ],

      status_detail:
        "Early, and further along underneath than on the surface. It\u2019s deployed and the trips and activities screens are up, but production isn\u2019t pointed at Supabase yet, so it shows a \u201Cnot connected to a database\u201D notice and nothing saves. The security model and the build pipeline are ahead of the product.",

      links: [],
      repoPrivate: true,
      repoNote: "Source is in a private repo. Happy to walk through it.",

      shots: [
        {
          file: "travel-app.png",
          focus: "center 22%",
          alt: "The new-trip form: trip name, destination, dates and group size",
          caption: "Starting a trip \u2014 group size pre-fills how each activity\u2019s cost is split",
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

      impact: [
        "Gets Pimsleur\u2019s method with the phrases I actually need \u2014 a YAML script compiles to one MP3 with timed pauses, native voices and a timestamped transcript.",
        "Makes iterating cheap: pauses are computed per phrase and speech is cached per phrase, so fixing one line rebuilds one line instead of the whole lesson.",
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
