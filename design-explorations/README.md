# Design explorations

Four pages: three starting directions built by three separate design passes
working in parallel (A, B, C), and **D** — B's layout with the hover rebuilt.

**D has been promoted to the real site.** It was split back into
`../index.html`, `../css/style.css` and `../js/main.js`, so `d-combined.html`
here is a frozen snapshot that will drift from the live version. Edit the root
files, not this one. Open `index.html` to flip between them, or serve the repo and
visit `/design-explorations/`. D is written up at the bottom.

Each one is a **working page**, not a mockup: it loads the real
`../data/projects.js` and the real screenshots in `../images/`, and hover and
click both do what they claim. None of them has been merged into the site —
`../index.html` is still the current design, kept for comparison.

The point of three was to cherry-pick, and D was the result. The trade-offs
below are kept because they record why the other two were turned down.

---

## A — the bench

`a-bench.html` · dark

Five seats side by side across the page. The one you're on expands to show its
tagline, screenshot and decision headings; the other four stay as narrow spines
with just a name and a status dot. Clicking opens the full write-up in a native
`<dialog>`.

It runs two different layouts. On a hover-capable, fine-pointer, wide screen you
get the bench. Everything else — touch, narrow, coarse pointer — gets a card
grid where every card shows its preview and a tap opens the write-up. That's a
real answer to the hover problem rather than a fallback that feels degraded.

**Good at:** the strongest sense of a single object you're manipulating. The
expansion is satisfying and the closed spines make the breadth obvious at a
glance. The native `<dialog>` gets focus trapping for free.

**Costs:** the open seat is only about 380px wide, so very little detail fits
before you have to click. Four of the five projects show you nothing but a name
until you hover them, which is a lot of hiding. Maintaining two layouts is
double the surface area.

**Fixed during review:** the open seat's preview was pre-sized with a formula
that subtracted padding for the open panel only. All five panels' padding is
inflexible, so it over-estimated the width by 46px and clipped the text.

---

## B — the plan

`b-plan.html` · light

One desktop screen, no scrolling. The five projects are lots on a site plan and
each lot's **area is its weight** — Footini takes the left half, Pick'em a
double-width lot top right, the three smaller projects a lot each, and About
takes a sixth lot. Numbered `01`–`06`, mono labels, paper palette.

Hovering turns a lot over: a panel rises listing that project's decision titles
with "Open the case", while the screenshot behind zooms slightly. Clicking
splits the stage 2:3 — the plan shrinks into a navigator with the active lot
outlined, and the case opens in a sheet beside it, so you can swap between
projects without going back.

Layout comes entirely from the `scale` field in the data, and each lot's
internals respond to its own size with container queries — which is also what
makes the shrunken navigator work without a second set of rules.

**Good at:** by far the most information visible at once, and the only one where
the arrangement itself says something about the work. The light palette is a
genuine point of difference. Reading a case without losing the overview is the
nicest interaction of the three.

**Costs:** the no-scroll rule is a hard constraint that the content has to keep
fitting. At 1280×720 the small lots lose their screenshot strips and the About
text fades out. Even at 1440×900 those strips are only 70–90px peeks — Pick'em's
is mostly its navy nav bar — and fixing that properly needs a per-image crop
field the schema doesn't have. The hover panel covers the lower half of the
tagline, and the case sheet leads with screenshots, so the writing starts about
480px down for Footini.

---

## C — the ledger

`c-ledger.html` · dark

A dense index: name, what it is, status, tech, one row per project, with a
sticky preview pane on the right that swaps to the row you're on — screenshot,
status and decision headings. Everything is visible in one pass with no
decoration carrying any weight.

**Good at:** the fastest to scan and the calmest of the three. Type is doing all
the work, which suits "here is my thinking" better than picture tiles do. It
also has the most elegant answer to the missing-screenshot problem, because a
row with no image doesn't look broken — it just reads.

**Costs:** it is the closest of the three to a list, which was the original
complaint. It's a much better list — denser, faster, more confident — but if the
problem was "this feels like a list," this direction argues with the premise
rather than solving it. Worth deciding whether you've changed your mind or not.

---

## What they all do

All three cleared the same acceptance criteria:

- Deep-linkable URL per project, so a single case can be shared
- Escape closes, browser Back closes, focus moves in and is restored on close
- A deliberate touch path rather than whatever falls out of the desktop one
- `prefers-reduced-motion` respected
- Missing screenshots degrade to something intentional rather than breaking
- The three unfilled `REPLACE-ME` links render as unclickable text, never links
- No content invented, no copy rewritten, everything still driven by
  `data/projects.js`

## Known, in all three

The Kalshi screenshot still shows the theoretical P&L and ROI figures that
`../SHOTS.md` flags. That's a content decision, not a design one — recapture it
cropped to the Brier/MAE block if you'd rather not lead with a money number.

Polish coach still has no screenshot, and `pickem-pick.png` and
`arsenal-dashboard.png` are still missing. Each direction handles the gap
differently, which is worth comparing directly.

---

## D — the plan, with the lift  ← current pick

`d-combined.html` · light

B's plan, with the hover rebuilt. Instead of a panel sliding over the bottom of
a fixed lot, **the lot itself grows** over its neighbours and fills with the
fuller view: the screenshot larger and leaning in, the tagline and tech list
back, and the decision titles stepped up a size — roughly what C's side panel
gives you, but in place rather than off to one side.

Two things make it work:

**Nothing on the plan moves.** The growth is negative margins, not a change to
the grid tracks, so the lifted lot overlaps its neighbours and everything else
stays exactly where it was. On a one-screen layout a hover that reflowed the
grid would make the whole page twitch.

**A lot on the edge grows inward.** `setLiftBounds()` measures each lot against
the plan after layout and gives it a per-side allowance: a side with nothing
beyond it gets nothing, and the opposite side takes double. So the About lot in
the bottom-right corner grows up and left by 60px rather than off the screen,
and every lot still ends up the same size. Recomputed on resize, on load once
fonts have settled, and if the pointer flips between touch and mouse.

Because `.tile` was already a size container, none of the content upgrades had
to be written twice — growing the lot re-runs B's existing `@container` rules.

**Still true from B:** one screen with no scrolling, area is weight, the case
opens in a sheet beside the plan with the plan shrunk to a navigator. The lift
is switched off while a case is open, so a lifted lot can't cover the sheet.
Touch is unchanged — no hover there, so the reveal stays printed in-flow and one
tap opens the case.

**Weak:** the same things that were weak about B. The no-scroll rule still has
to hold as content grows; at 1280×720 the small lots lose their screenshot
strips; those strips are narrow peeks at any size, and fixing that properly
needs a per-image crop field the schema doesn't have.

### Changes since D was first built

**Premier League analytics is off the page**, swapped for the **travel activity
app** (Expo + Supabase, deployed on Vercel). The analytics project hasn't turned
up a real finding yet, so it was carrying a slot it hadn't earned.

**The smaller lots show a real preview now.** Footini had 76% of its lot as
screenshot; the others had 26–38% — slivers that mostly showed whatever sat at
the top-left of the image, which for Pick'em was its navy nav bar. At rest the
smaller lots now drop their tech chips and hold the tagline to two lines, which
roughly doubles the window, and a new optional `focus` field per shot sets the
image's `object-position` so the crop lands on the useful part. The tech chips
and the full tagline come back when the lot is lifted, where there's room.

That `focus` field is the per-image crop control the earlier notes said was
missing from the schema.
