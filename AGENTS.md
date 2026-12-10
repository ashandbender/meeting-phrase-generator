# AGENTS.md — notes for an AI agent picking up this repo

## What this repo is

A portable, standalone copy of the Meeting Phrase Generator — a
single-button app that shows one meaningless corporate meeting phrase at
a time. Tap anywhere and a new phrase shuffles in and lands. Plain
HTML/CSS/JS plus a tiny Node server. No framework, no build step, no npm
dependencies, no database.

## Clone and run

```bash
git clone https://github.com/ashandbender/meeting-phrase-generator.git
cd meeting-phrase-generator
node server.js
```

- Requires **Node 18+** (`node --version` to check). No `npm install` — there
  are no dependencies.
- The server listens on port **3000** by default. Override with
  `PORT=8080 node server.js`.
- Open **http://localhost:3000** in a browser. That is the whole install.

## File map

| File | What it does |
| --- | --- |
| `server.js` | Dependency-free Node server (built-in `http` + `fs`). Serves static files only. |
| `index.html` | Generator markup: one full-screen button, header row, gold rule, phrase area, version stamp. |
| `app.js` | All client logic: curated phrase list, generated templates, phrase picking, shuffle-and-land animation, stage fit. |
| `styles.css` | Dark-only theme, true black, gold accent, Charm-sized layout. |
| `README.md` | Human-facing docs: how to run, how it works. |
| `LICENSE` | MIT License. |
| `screenshots/` | Generator screenshots (desktop, Charm) + `shoot.py`, the Playwright script that retakes them against a running server. |
| `assets/` | Images used by the README: Bender artwork and the Ash & Bender portrait. |

## Generator rules — do not change these

These behaviours are deliberate. Do not "improve" them without being asked.

1. **One button, whole screen.** The entire 480×480 stage is a single
   button. There is no other control — no counter, no history, no
   copy/share button, no sound, no hint line, no title, no footer.
2. **Header and version never change.** "SAY THIS" (left, gold) and
   "COMMITMENT 0%" (right) stay put on every tap, as does the "v4" stamp
   at the bottom right. Only the phrase changes.
3. **Shuffle, then land.** Each tap pre-chooses the final phrase, then
   shows three other random phrases in muted grey at 65ms steps before
   the final one lands in white with the 0.32s land animation
   (translateY 14px → 0, scale .97 → 1, opacity 0 → 1, blur 6px → 0,
   cubic-bezier(.2,1.4,.4,1)). Tap-to-settled is ~260ms. Taps while the
   animation is running are ignored (busy flag).
4. **No immediate repeats.** `fresh()` re-rolls up to 12 times if the
   pick equals the phrase currently on screen.
5. **45% curated, 55% generated.** Curated phrases come from the 50-item
   `CURATED` list in `app.js`, verbatim and in order. Generated phrases
   are assembled from the five templates with their exact slot lists.
   Do not add the old v1 phrase "I'll socialise that with key
   stakeholders." — it was removed before v4.
6. **Phrase size follows length.** `sizeFor()`: ≤45 chars → 54px,
   46–58 → 47px, 59–72 → 42px, >72 → 38px. Weight 750, line-height
   1.12, letter-spacing -0.015em, `text-wrap: balance`, centred. Never
   truncate a phrase.
7. **Reduced motion respected.** With `prefers-reduced-motion: reduce`
   the shuffle is skipped and the new phrase appears instantly.
8. **Charm-first layout.** Dark-only true black, 480×480 stage centred
   with `translate(-50%,-50%)` and scaled by
   `min(viewport width, viewport height)/480` via `fit()` on load and
   resize. Camera zone x176–304 y0–64 is clear (content starts at 76px
   top padding). All content sits inside the 48px safe box. No scroll,
   `user-select: none`, tap-highlight transparent. The button's
   accessible name is "Show another meeting phrase" (aria-label, not
   displayed). Focus-visible is a 3px solid gold outline, offset -12px.
9. **Adding phrases is safe.** New curated phrases go in `CURATED`;
   new generated words go in the slot lists. Keep the 45/55 split and
   the five template shapes as they are unless asked to change them.

## How to verify it works

```bash
node server.js &
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/
kill %1
```

- The `curl` command must return `200`.
- Open http://localhost:3000 in a browser and confirm: a phrase is
  shown on load, tapping anywhere lands a new (different) phrase, the
  header and "v4" never change, and the layout fits a 480×480 viewport
  with no scrolling and no clipped text.
- To retake the screenshots, run the server, then
  `python3 screenshots/shoot.py` (requires Playwright + Chromium).
