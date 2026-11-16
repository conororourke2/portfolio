# Design explorations

Three directions for the portfolio, built by three separate design passes
working in parallel. Open `index.html` to flip between them, or serve the repo
and visit `/design-explorations/`.

Each one is a **working page**, not a mockup: it loads the real
`../data/projects.js` and the real screenshots in `../images/`, and hover and
click both do what they claim. None of them has been merged into the site —
`../index.html` is still the current design, kept for comparison.

The point of three is to cherry-pick. Read the trade-offs, say what you want
from each, and a `d-combined.html` gets built from that.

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
