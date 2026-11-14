# Screenshots

Every image lives in `images/`, named exactly as listed below. A slot with no
file shows a dashed "Screenshot slot" box naming the file it wants — so the
page never breaks, it just tells you what's missing. Drop the file in and
refresh; there's nothing to wire up.

To change a caption, a filename or the order, edit the `shots:` array for that
project in `data/projects.js`.

## Already captured

These six are done, taken from the real running projects:

| File | What it is |
|---|---|
| `footini-hub.png` | The live hub at footini.fly.dev |
| `footini-game.png` | An Overlap daily grid, mid-puzzle |
| `footini-daily.png` | The daily page — streak panel, milestones, today's two puzzles |
| `pickem-home.png` | The Pick'em landing page, running locally |
| `kalshi-dashboard.png` | The tuning playground, from `data/tune.html` |
| `arsenal-shotmap.png` | 671 Arsenal shots sized by xG, plotted from `data/epl.db` |

**Check `kalshi-dashboard.png` before you publish.** It shows a theoretical
P&L of +$136.29 and a 23% ROI from the flat-$1 backtest. That's a model-fit
diagnostic, not money, and the panel says so in small print — but a hiring
manager skimming the image sees a profit figure first. If you'd rather not
lead with that, recapture the same page cropped to the Parameters column and
the Brier / MAE / bias block, and leave the P&L rows out.

## Still to capture

### `pickem-pick.png` — the weekly pick screen

The one screen that shows what the game actually is. Needs a session, so it
can't be captured without logging in.

```bash
cd ~/Documents/Claude/pickem && ./venv/bin/python app.py
```

Open http://localhost:5001, create or join a league, and go to **Pick**.
Capture the screen where you choose a team and enter a predicted scoreline —
ideally with a few teams already greyed out as used, since the once-per-cycle
team pool is the mechanic worth seeing. Window about 1100px wide.

### `arsenal-dashboard.png` — the metric explorer

```bash
cd ~/Documents/Claude/epl-arsenal-analytics && ./.venv/bin/streamlit run app/streamlit_app.py
```

Open http://localhost:8501 and capture the **league overview** with one of the
grouped metric tables visible — Chance creation or Pressing / transition show
the colour-coded columns best. The whole point of that screen is that metrics
arrive grouped and comparable rather than one chart at a time, so frame it to
show a full table rather than a single column.

*(Headless capture doesn't work on this one — Streamlit streams its content
over a websocket after load, so an automated screenshot catches grey skeleton
blocks. It renders fine in a normal browser.)*

### `polish-lesson.png` — the lesson format

Two options, either works:

1. **The translator page.** `python translator_app.py`, open
   http://localhost:8000, type an English phrase, and capture the result with
   the voice buttons visible.
2. **The lesson script beside its transcript.** Open `lessons/lesson01.yaml`
   and `output/lesson01.txt` side by side in your editor and capture both. This
   is the better shot — the YAML shows the `teach` / `recall` / `buildup` step
   types, and the timestamped transcript shows what they compile into. Use a
   light editor theme so it sits with the rest of the page.

## House style

Keep these consistent so the page doesn't look like a scrapbook:

- **Light mode**, in every shot. Footini has a theme toggle; leave it light.
- **No browser chrome** — no address bar, no tabs, no bookmarks.
- **About 1100–1400px wide**, captured at 2× if you can, then scaled down to
  1600px on the long edge. On a Mac: `sips -Z 1600 images/whatever.png`.
- **Trim the dead space.** Size the window to the content rather than
  screenshotting a tall empty page.
- **Nothing personal in frame** — no real email addresses, no admin pages, no
  API keys, no `?key=` in a URL.
- **PNG**, and keep each file comfortably under ~400KB.

## Adding a slot

In `data/projects.js`, add an entry to that project's `shots` array:

```js
shots: [
  { file: "footini-hub.png", alt: "...", caption: "..." },
  { file: "my-new-shot.png", alt: "What a screen reader should hear",
    caption: "What sits under the image" },
],
```

`alt` is for screen readers — describe what's in the image, not "screenshot".
`caption` is the visible line underneath. The featured project runs its first
shot full width and the rest in a two-up row; the other projects run theirs in
a column beside the text.
