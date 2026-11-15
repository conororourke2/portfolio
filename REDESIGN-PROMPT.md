# Prompt for Fable — portfolio redesign

Paste everything below the line. If Fable has the repo, it can read the real
files; if not, the inventory here is enough to work from.

---

I want you to redesign my personal portfolio site. It works and the writing is
settled — what it doesn't have is a design with any life in it. Right now it's
a vertical stack of project cards, which reads as a list no matter how it's
styled. I want something that invites you to poke at it.

## Who it's for

I'm Conor O'Rourke, a sales engineer at Keyence in Minneapolis selling
microscopy and measurement systems, with a biomedical engineering degree. I
build football data products on my own time. I'm job hunting in three
directions — solutions/sales engineering, medtech clinical specialist roles,
and sports tech — so the audience is a hiring manager who will give the page
about thirty seconds before deciding whether to read properly.

The page has one job: show that I can take a fuzzy problem, build a working
product, and explain it clearly. Clean and confident. A light football touch is
fine. It must not read as a fan site.

## What I want changed

**Projects side by side, not stacked.** A grid or some other arrangement where
you take in the whole body of work at once rather than scrolling past it one
item at a time.

**Hover gives you a preview.** Something happens when you move over a project —
I want the page to feel alive and responsive rather than flat.

**Click gives you the depth.** All the detail — the problem, what I built, the
tech, the decisions, the status — lives behind the click rather than on the
front page. The grid should be skimmable in seconds; the detail should be there
when someone actually cares.

Be opinionated about how to do that. I've described the feel I'm after, not the
implementation, and I'd rather see a real point of view than a safe one. If a
dock, a stacked-card interaction, a split view or something I haven't thought of
serves it better than a plain grid of tiles, do that instead.

## Hard constraints

- **Plain HTML, CSS and JavaScript. No framework, no build step, no npm.** I
  need to be able to edit this myself a year from now. Deployed free on GitHub
  Pages as static files.
- **Content stays in `data/projects.js` and nowhere else.** It's a single
  `window.SITE` object (schema below). Adding or editing a project must never
  mean touching layout or styling. You can change the schema if the new design
  genuinely needs different fields, but tell me what changed and update
  `README.md` to match.
- Mobile-friendly, fast, accessible.
- **Don't invent anything.** Every claim, number and feature on the page is
  checked against the real source repos. Don't add metrics, testimonials, user
  counts, logos, company names or skill-percentage bars. If the design wants
  content I don't have, say so rather than filling it in.

## What's in the repo now

```
index.html          page skeleton
css/style.css       all the current styling
js/main.js          renders the page from the data file
data/projects.js    all the content — one window.SITE object
images/             screenshots (see inventory below)
README.md           how to edit and how to deploy
SHOTS.md            what each screenshot slot needs
```

The current design is a cool grey-green "instrument readout" look with one teal
accent, Bricolage Grotesque over Newsreader, and a graduated measuring-scale
rule as its one motif. **Feel free to throw all of that away.** It was built to
be replaceable and I'm not attached to it. The content/design split matters;
the look doesn't.

Note that a hover-preview grid with a detail view is a markup and JS change, not
just a restyle — so you'll be rewriting `index.html` and `js/main.js` too. The
only thing that has to survive is the `data/projects.js` contract.

### Content schema

```js
window.SITE = {
  name, positioning (optional, currently empty), standfirst[], about[],
  links: [{ label, href }],       // href containing "REPLACE-ME" = unfilled
  projects: [{
    id, name, scale, tagline,
    status: { label, tone },      // tone: live | progress | built
    problem,                      // string, blank lines = paragraphs
    built: [],                    // bullets
    tech: [],                     // short labels
    decisions: [{ title, body }], // 1–2 per project, the meat
    notes, status_detail,         // optional asides
    links: [{ label, href, primary }],
    repoPrivate, repoNote,
    shots: [{ file, alt, caption }],
  }]
}
```

### The five projects

| Project | Weight | Status | Screenshots |
|---|---|---|---|
| **Footini** — football mini-game hub, 11 games, live on Fly.io | the headline | Live | **3** |
| **EPL Pick'em** — weekly pick game, no accounts | second | Built, not deployed | 1 (+1 pending) |
| **Kalshi edge finder** — Dixon-Coles model vs prediction markets | smaller | In progress | **1** |
| **Premier League analytics** — DuckDB pipeline + Streamlit | smaller | Working | 1 (+1 pending) |
| **Polish coach** — YAML → Pimsleur-style audio lessons | smaller | Working | **0** |

Footini is clearly the biggest thing and should feel like it, but not to the
point where the other four become footnotes — the range matters as much as the
flagship. The statuses are deliberately honest and should stay visible; "in
progress" and "built, not deployed" are not things to hide.

## Three things that will bite you

**1. Polish coach has no screenshot, and two other slots are empty.** A design
that needs a preview image in every tile has a hole in it. Either design a
fallback that doesn't look broken, or make the hover preview out of something
other than a screenshot. Missing images currently degrade to a labelled dashed
box naming the file to add — keep that behaviour, or replace it with something
better, but don't let a missing file break the layout.

**2. Hover doesn't exist on touch.** Whatever the hover does, there has to be a
real equivalent on a phone, and it can't be "tap once to preview, tap again to
open" unless that's genuinely obvious. Design the touch path deliberately
rather than letting it fall out of the desktop one.

**3. A click-to-detail view needs the boring parts done properly.** Keyboard
reachable and operable, focus moved into the detail and restored on close,
Escape closes, the browser back button does what you'd expect, and a
deep-linkable URL per project so I can send someone straight to Footini.
`prefers-reduced-motion` respected — if the page leans on motion, there needs
to be a version that doesn't.

## Unfinished business you'll see

Three links in the hero are placeholders (`REPLACE-ME`) for LinkedIn, email and
résumé — I haven't filled them in yet. They currently render as dashed "add URL"
chips rather than clickable dead links. Keep them obviously unfinished in
whatever you build, and keep them unclickable.

Both GitHub repos behind these projects are private, so there are no source
links — each project says so instead.

## What I want back

The working redesigned site, running, with a short note on the thinking: what
the organising idea is, what the hover and the detail view actually do, and
anything you deliberately didn't do. If you want to show me two directions
before committing to one, that's welcome.
