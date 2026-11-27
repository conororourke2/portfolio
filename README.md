# conororourke.dev — portfolio site

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.
Edit a file, refresh the page, done.

```
index.html          page skeleton — section order only, no content
css/style.css       all the visual design
js/main.js          renders the page from the data file
data/projects.js    ← all the content lives here
images/             screenshots
SHOTS.md            what to capture for each project
```

The split is deliberate: **content** is in `data/projects.js`, **design** is in
`css/style.css`, and neither one needs the other. Adding a project never means
touching the layout, and a restyle never means touching the words.

## Run it locally

Any static server works. The page fetches nothing, but `file://` is worth
avoiding out of habit.

```bash
cd ~/Claude/portfolio && python3 -m http.server 4321
```

Then open http://localhost:4321.

## Before you publish — four placeholders

Open `data/projects.js` and look at the `links` array near the top. Three
entries say `REPLACE-ME`:

```js
links: [
  { label: "GitHub",   href: "https://github.com/conororourke2" },  // ✓ real
  { label: "LinkedIn", href: "REPLACE-ME-linkedin-url" },
  { label: "Email",    href: "mailto:REPLACE-ME@example.com" },
  { label: "Résumé",   href: "REPLACE-ME-resume.pdf" },
],
```

Anything still saying `REPLACE-ME` renders as a dashed amber chip reading
"LinkedIn — add URL" rather than as a link, so a visitor can never click
through to a dead URL — but it's obvious on the page, so don't ship it that
way.

For the résumé: drop the PDF in this folder (say `conor-orourke-resume.pdf`)
and set `href` to that filename.

**Also worth knowing:** the Footini and Pick'em repositories are currently
**private** on GitHub, so the site doesn't link to them — each card says
"Source is in a private repository — happy to walk through it." If you make one
public, add a link to that project's `links` array and delete its
`repoPrivate: true` line:

```js
links: [{ label: "Source", href: "https://github.com/conororourke2/footini" }],
```

## Editing content

Everything the page says is in `data/projects.js`.

**Change wording** — find the field and edit the string. `problem`, `built`,
`decisions`, `status_detail` and so on all map to what you see on the page.

**Add a project** — copy an existing block, paste it where you want it in the
`projects` array, and change the fields. Order in the array is order on the
page.

| Field | What it does |
|---|---|
| `id` | Used for anchors and for shot filenames. Lowercase, no spaces. |
| `scale` | `"featured"`, `"medium"` or `"compact"` — see below |
| `status` | `{ label: "Live", tone: "live" }`. Tones: `live`, `progress`, `built` |
| `tagline` | One sentence under the name |
| `problem` | Why you built it. String, or an array for several paragraphs |
| `built` | Array of bullets |
| `tech` | Array of short labels |
| `impact` | Array of short lines — what the project actually did. Shown on hover and at the top of the case |
| `decisions` | Array of `{ title, body }` — shown inside the case, not on the plan |
| `notes` | Optional "How it's put together" aside |
| `status_detail` | Optional "Where it stands" aside |
| `links` | Array of `{ label, href, primary }`. `primary: true` is the dark button |
| `repoPrivate` | `true` adds a "source isn't public" line |
| `repoNote` | Optional — replaces that line's wording for one project |
| `shots` | Array of `{ file, alt, caption, focus }` — see SHOTS.md |

`focus` on a shot is optional and only matters where a screenshot is cropped
to fit a short window — it becomes the image's `object-position`, so
`"center 62%"` keeps the useful middle of a tall screenshot in frame instead of
whatever happens to be at the top. Plain `"left top"` is the default.

Every field is optional except `id`, `name` and `scale`. Leave one out and that
part of the card simply doesn't render.

**The three scales set how much of the plan a project occupies**, which is the
whole idea of the layout — area is weight:

- `featured` — two columns by three rows. Currently just Footini.
- `medium` — two columns by one row.
- `compact` — a single cell.

The grid is four columns on a desktop screen and the lots flow densely, so
changing a scale rearranges the plan on its own. The layout is built to fit one
screen with no scrolling, so adding projects eats into the space the existing
ones get — past six or seven lots it will need rethinking rather than just
another entry.

## Editing the design

All of it is in `css/style.css`, and the colours are CSS custom properties at
the top: `--paper` and `--card` for the surfaces, `--ink` through `--ink-3` for
text, `--rule` for the hairlines, and `--green` / `--amber` / `--slate` for the
three status tones. `--accent` points at `--green`, so changing that one line
moves every focus ring, active outline and "open the case" link together.

Two typefaces, loaded from Google Fonts in `index.html`: Instrument Serif for
project names, Instrument Sans for everything else, with the system monospace
stack for the small labels. All three have real fallbacks.

The design is light-only — there's no dark-mode block. If you want one, add a
`@media (prefers-color-scheme: dark)` block redefining the same tokens; nothing
outside `:root` hard-codes a colour.

**The hover lift** is the one piece where the CSS and the JS have to agree.
`--lift-to` in the CSS sets how far a lot grows, and `setLiftBounds()` in
`js/main.js` reads that value to work out each lot's per-side allowance so an
edge lot grows inward instead of off the screen. Change the distance in the CSS
and the JS follows; the comments in both files say so.

## Deploying to GitHub Pages

Free, and it serves straight from the repo — there's nothing to build.

**1. Create the repository.** On github.com, create a new **public** repo
(Pages needs public on a free account). Name it `portfolio`, or name it
`conororourke2.github.io` if you'd rather have the shorter URL. Don't let
GitHub add a README — this folder already has one.

**2. Push this folder.** It's already a git repo with one commit on `main`, so
this is just adding the remote and pushing. (If you've edited anything since,
commit that first.)

```bash
cd ~/Claude/portfolio
git remote add origin https://github.com/conororourke2/portfolio.git
git push -u origin main
```

**3. Turn Pages on.** In the repo: **Settings → Pages**. Under "Build and
deployment", set **Source** to *Deploy from a branch*, **Branch** to `main`,
folder `/ (root)`, and press Save.

**4. Wait a minute**, then load the URL Pages shows you — either
`https://conororourke2.github.io/portfolio/` or
`https://conororourke2.github.io/` depending on the repo name. The first build
takes a minute or two; after that a push goes live in about thirty seconds.

**To update anything afterwards:**

```bash
git add -A && git commit -m "Update the Kalshi write-up" && git push
```

### A custom domain, if you want one

Buy the domain, then in **Settings → Pages → Custom domain** enter it and save
— that writes a `CNAME` file into the repo. At your registrar, point the
apex at GitHub's four A records (`185.199.108.153`, `.109.153`, `.110.153`,
`.111.153`), or point a `www` subdomain at `conororourke2.github.io` with a
CNAME record. Tick **Enforce HTTPS** once the certificate is issued, which
usually takes under an hour.

## History

Three other design directions were built and rejected before this one. They're
not in the working tree — `git show 38d5a9c:design-explorations/` lists them,
and the write-up of why each was turned down is in that commit's
`design-explorations/README.md`. The previous scrolling design is at `7cf930d`.

## Notes

- **No secrets here.** Nothing was copied out of any project folder except
  screenshots. No `.env` files, no API keys, no database files.
- **The page needs JavaScript**, since it renders from the data file. There's a
  `<noscript>` block with the essentials and a contact link for the rare visitor
  without it.
- **Accessibility:** semantic landmarks, a skip link, visible focus rings and
  `prefers-reduced-motion` respected. Each lot is a real link to `#<project id>`,
  so the plan is keyboard-navigable and every case is deep-linkable; opening one
  moves focus into the sheet and closing restores it, and Escape or the browser
  back button both close it.
- **Weight:** about 40KB of HTML, CSS and JS plus the screenshots. Images below
  the first one are lazy-loaded.
