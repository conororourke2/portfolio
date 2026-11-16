# Direction B — the plan

File: `design-explorations/b-plan.html` (self-contained; reads `../data/projects.js` and `../images/`).

## The organising idea

One screen, no scrolling on a desktop. The five projects are drawn as lots on a
single plan, and each lot's footprint is its weight: Footini takes the left
half of the sheet, Pick'em a double-width lot across the top right, the three
compacts a lot each, and the sixth lot is About. The whole body of work is
visible at once, and the shape of it says what the brief wanted said — one big
thing, four real things, a range. Light paper palette, serif names, mono
annotations (lot numbers, statuses), so it reads as a drawing you survey rather
than a feed you scroll. The only football is the green used for "live".

Layout is driven entirely by `scale` in the data file: `featured` spans 2×3,
`medium` spans 2×1, `compact` is 1×1, and the grid is `grid-auto-flow: dense`
with equal-share rows. Adding a seventh entry just adds a lot; the rows get a
little shorter. Nothing in the layout names a project.

Every lot's internals respond to the lot's own size via container queries
(name size, whether the tagline, tech row or screenshot window appears), not
to the viewport. That is also what makes the navigator state (below) work
without a separate set of rules.

## What hover does

The lot turns over to its reasoning. A paper panel rises from the bottom of
the lot listing the project's decision titles — "How hard is hard?", "You
can't add the scores together" — with "Open the case →". The screenshot behind
it zooms a few percent and the border darkens. The same reveal fires on
keyboard focus. It previews the depth without a screenshot, which is what
makes the Polish lot the equal of the others.

At rest, each lot shows its lot number, status, name and tagline, and a
window along the bottom edge: the first screenshot that actually loads, or —
if none does — a spec plate: the tech list on graph paper, with a one-line
"screenshot pending · images/…" note. Footini's lot also carries its tech row.

## What click does

The case opens in a sheet beside the plan, not over it. The stage splits
2:3 — the plan compresses to the left 40% and becomes a navigator: Footini and
Pick'em keep name + tagline (Footini keeps its screenshot too), the compacts
drop to lot number + status dot + name, and the open lot is outlined in green.
Click any lot in the navigator to swap the case; "Back to the plan" (or Esc,
or the browser's Back) restores the full plan. The sheet holds everything:
status, tagline, the Play link and repo note, a scrollable strip of every
screenshot (missing files become dashed slots naming the file), then two
columns — problem / what I built / built with / where it stands on the left,
decisions and the architecture note on the right. All decisions are open; no
accordions inside the sheet.

The About lot opens the same sheet with the two About paragraphs and the
contact links.

## The three traps

**Missing screenshots.** The window tries each listed shot in order and
settles on the first one that loads; if none does, the spec plate underneath
is simply what you see — it is rendered first, so nothing flashes or shifts.
Polish coach looks deliberate rather than broken. In the sheet, a missing file
is a dashed slot on the same graph paper, labelled with the filename to drop
in. The two pending images (`pickem-pick.png`, `arsenal-dashboard.png`) show
this way; the tiles never see them because the first shot in each list exists.

**No hover on touch.** Under `(hover: none)` the reveal is not an overlay: it
is printed on every lot in flow, under the window — the decision titles and
"Open the case →" are just there. One tap opens the case; there is no
tap-to-preview state. The plan hint changes to "Tap a project to open it", and
the "area is weight" annotation is dropped on small screens because the lots
stack to one column there and the claim stops being true. The page scrolls
on a phone; the one-screen rule is a desktop rule.

**Detail-view mechanics.** Lots are real `<a href="#id">` links, so they are
in the tab order and a deep link like `#footini` opens the case on load. A
click pushes a history entry marked `fromPlan`; closing (button or Esc)
calls `history.back()` when that marker is present, so Back and Close are the
same gesture; on a deep-linked load (no marker) closing replaces the URL
instead of sending the visitor off-site. Switching projects while open uses
`replaceState`, so Back always returns to the plan rather than stepping
through every lot viewed. Focus moves to the case heading on open and returns
to the lot on close. On small screens the sheet is a full-screen modal:
`aria-modal="true"`, the masthead and plan get `inert`, and body scroll is
locked; on desktop it is non-modal so the navigator stays usable. The page
title follows the open case. `prefers-reduced-motion` removes the stage
transition, the lift, the zoom and the reveal's slide — everything still
happens, instantly.

## Deliberately not done

- No tagline, no positioning line, no invented metrics, logos, bars or counts.
  The only derived number on the page is "5 projects", read from the array.
- Did not put the About paragraphs on the front; they are one click away
  behind the sixth lot. Two long paragraphs would have broken the one-screen
  rule and the plan metaphor both.
- No prev/next inside the sheet; the plan is the navigator. On a phone that
  means close-and-tap, which I think is fine.
- No dark theme. The other two directions went dark; this one is paper on
  purpose, and the screenshots (mostly light UIs with one navy one) sit better
  on it.
- Did not touch `index.html`, the data file or its schema.

## Still weak

- **Short laptops.** At 1280×720 the compact lots lose their screenshot
  windows (there is no room once the tagline is in), so the right-hand side
  is text-only and the About blurb fades out at the bottom. Nothing clips
  mid-glyph, but it is a less convincing survey than at 1440×900.
- **Thin windows.** Even at 1440×900 the compact lots' windows are ~70–90px
  strips — a peek at the top of a screenshot, not a picture of the product.
  Pick'em's strip is mostly its navy nav bar. It would be better with a crop
  chosen per image, but that is a schema change (`shots[].focus` or similar)
  I did not want to make unilaterally.
- **Footini in the navigator** is a 255px-wide column, and the screenshot's
  left-top crop shows mostly the hub's sidebar. A different crop origin for
  narrow windows would help; same schema question.
- **The hover reveal cuts through the tagline** on compact lots (it rises over
  the lower part of the text). It reads as a panel sliding up, which is the
  intent, but a purist would want it to start below the tagline.
- **The sheet opens with a screenshot strip before the text**, so on Footini
  the problem/decisions start around 480px down inside the sheet. Defensible —
  the product first — but a hiring manager who wants the thinking scrolls once.
- The Kalshi screenshot shows the backtest P&L figure, which `SHOTS.md`
  already flags; the page cannot fix that, only a recapture can.
- Google Fonts (Instrument Serif / Instrument Sans) are a network dependency
  with system fallbacks; if Conor wants zero third-party requests, swap for
  a system stack — the layout does not depend on the metrics.
