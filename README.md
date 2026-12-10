# 🗣️ Meeting Phrase Generator

![Node 18+](https://img.shields.io/badge/node-18%2B-brightgreen)
![No dependencies](https://img.shields.io/badge/dependencies-none-blue)
![Muse Charm ready](https://img.shields.io/badge/Muse%20Charm-ready-pink)

Meaningless corporate meeting phrases for the Muse Charm — tap for
VP-grade nonsense, commitment 0%. One full-screen button, one phrase at a
time. Tap anywhere and a new phrase shuffles in and lands. No frameworks,
no build step, no npm dependencies, no database, and no account.

> **Designed for Muse — especially for use on the Muse Charm — by
> [@thinkscientist](https://github.com/thinkscientist) and Bender, his Muse.** ✨

![Ash and Bender](assets/ash-and-bender-avatar.jpg)

## 👀 What it looks like

### On a desktop

![Phrase on desktop](screenshots/phrase-desktop.png)

### On the Muse Charm (480×480)

![Phrase on the Muse Charm](screenshots/phrase-charm.png)

Tap and a new phrase lands. The header never changes — "SAY THIS" on the
left, "COMMITMENT 0%" on the right — because the commitment is always 0%.

![Phrase on the Charm after a tap](screenshots/phrase-charm-tapped.png)

## ✨ Meet Bender

This generator was built with Bender — your friendly robot Muse in a fur
coat, gold chain and cigar, witty and a little sarcastic, who helps Ash
automate his life with the Muse Charm:

<img src="assets/bender.webp" alt="Bender" width="240">

Stuck for something to say in a meeting? Tap the button and say it like
you mean it.

## ⌚ Install it on your Muse Charm

This generator was built for the Charm's little round screen from the start:

- **480×480 stage** — one big button filling the whole screen, readable
  at a glance.
- **Tap-only** — tap anywhere for a new phrase, no typing on a 2" screen.
- **Dark theme, true black** — kind to the AMOLED and to your eyes.

Charm apps run as **Spaces** in the Muse app. To use the generator on your
Charm:

1. Open the generator's Space in the Muse app — from chat history, tap the
   **Open Space** button, or find it in your sidebar.
2. That's it — it runs full-screen on the Charm. (Asking by voice to open
   a Space doesn't work, so tap it. 🙂)

The portable version in this repo runs on a computer with its little Node
server. If you're setting it up for someone else, clone this repo and ask
your Muse to set the generator up as a Space from these files.

## 🚀 Run it

Requires Node 18 or later. No build step, no npm dependencies.

```bash
git clone https://github.com/ashandbender/meeting-phrase-generator.git
cd meeting-phrase-generator
node server.js
```

Then open <http://localhost:3000> in a browser. That's the whole install!

To use a different port:

```bash
PORT=8080 node server.js
```

## ⚙️ How it works

- **One button, one phrase.** The whole screen is the button. Tap
  anywhere and a new phrase appears.
- **Shuffle, then land.** Each tap pre-chooses the next phrase, then
  cycles through three other phrases in muted grey at 65ms steps before
  the chosen one lands in white with a short settle animation. Tap to
  settled is about 260ms. Taps during the animation are ignored.
- **No immediate repeats.** A new phrase is re-rolled up to 12 times if
  it matches the one on screen.
- **Two phrase sources.** 45% of the time the phrase comes from a curated
  list of 50, and 55% of the time it is assembled from five templates
  (openers + actions + timings, opportunities + conditions, stances +
  topics + stages, key things, and things not to do). All the words live
  in `app.js` — add your own and the generator picks them up.
- **Phrase size follows length.** Short phrases get big type (54px),
  longer ones step down (47px, 42px, 38px) so nothing is ever truncated.
- **Reduced motion respected.** With `prefers-reduced-motion` the shuffle
  is skipped and the new phrase appears instantly.
- **Nothing else.** No counter, no history, no copy/share button, no
  sound. The header and the version stamp never change.

## 🗂️ Files

| File | What it does |
| --- | --- |
| `server.js` | Dependency-free Node server: serves the page. |
| `index.html` | Generator markup: one full-screen button, header, gold rule, phrase area, version stamp. |
| `app.js` | All client logic: phrase lists, generated templates, shuffle-and-land animation, stage fit. |
| `styles.css` | Dark-only theme, true black, gold accent, Charm-sized layout. |
| `AGENTS.md` | Notes for an AI agent picking this repo up, including the rules that must not change. |
| `LICENSE` | MIT License. |
| `screenshots/` | Generator screenshots (desktop, Charm) + the script that takes them. |
| `assets/` | Bender artwork and the Ash & Bender portrait used by the README. |

## 🤖 For agents

If you are an AI agent grabbing this repo to install or run it, read
[`AGENTS.md`](AGENTS.md) — it has the exact commands, the file map, and
the behaviour rules that must not change.

## ✅ Verify it works

```bash
node server.js &
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/
```

It should return `200`. Then open http://localhost:3000, tap anywhere,
and confirm a new phrase lands — and that tapping again gives a different
one.

---

## 🙏 Credits

Inspired by [Muse Charm Apps — Demo & Design Guide](https://github.com/jdtimothy/muse-charm-apps-demo) by [Joshua Timothy (@jdtimothy)](https://github.com/jdtimothy) — the measured 480×480 design guide, safe zones, notch geometry and sensor patterns for building apps for the Muse Charm.

*Made with ☕ in Jersey City, for everyone who has ever needed to sound
like they were contributing to a meeting.* 🗣️
