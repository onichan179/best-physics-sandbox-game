# 🏗️ Gravity Yard — Physics Sandbox

[![make.fun · best-physics-sandbox-game-20261129-0300](https://make.fun/badge/best-physics-sandbox-game-20261129-0300.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![rank](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/onichan179/best-physics-sandbox-game/rank.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![reward](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/onichan179/best-physics-sandbox-game/reward.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)

An original physics sandbox game for the make.fun bounty
**"Make the best physics sandbox game"** ($100, ends Mon Nov 30 2026 10:00 AM WIB).

**Play it:** open `game/index.html` directly in a desktop browser (Chrome),
or run `node serve.ts` and open http://localhost:8080/ — no install, no build,
no network. The whole game is one self-contained file with a **custom 2D
physics engine written from scratch** (no libraries, no CDN).

## What you do

- **Grab & fling** anything with the mouse; drag the wrecking ball, spin objects.
- **Spawn** balls, boxes, planks, wheels, balloons and bombs in wood / metal /
  rubber / ice / stone.
- **Build** with ropes (tie two objects together), pins (nail objects in place),
  and drive the car with ← → (↑ jumps).
- **Blow things up** with the Blast tool; tune gravity (Earth / Moon / Zero-G /
  upside-down), wind, slow motion and bounciness.
- **Save / load** your builds (localStorage).

## Scenes & challenges (each scores +100 on win)

| Scene | Goal |
|---|---|
| 🎪 Showcase Playground | Tower + dominoes + wrecking-ball pendulum + drivable car, all at once |
| 🁢 Domino Dash | Knock all 22 dominoes down |
| 🌉 Bridge Builder | Span the pit with planks so the golden ball rolls into the goal |
| 🧱 Tower High | Stack blocks above the glowing line and hold 3 s |
| ⭐ Star Smash | Blast the golden star off its pedestal |
| 🌀 Chaos Pendulum | Two wrecking balls vs. a pyramid |
| 🏎️ Ramp Racer | Drive the car over ramps and platforms |
| ⬜ Empty Yard | Blank canvas |

## Controls

| Input | Action |
|---|---|
| Mouse drag (Grab, V) | Move / fling objects, Shift = spin |
| Click (tools 1–6) | Spawn ball / box / plank / wheel / balloon / bomb |
| 7 Eraser · 8 Pin · 9 Rope · 0 Blast | Delete / nail / tie / explode |
| Space | Pause · R reset · C clear · G cycle gravity |
| ← → drive car · ↑ jump · M mute · S save · L load · H help | |
| Mouse wheel | Zoom |

## Tech

- `game/index.html` — the entire game (HTML + CSS + JS, 857 lines, ~54 KB).
  Custom engine: circles + oriented boxes, SAT collision, impulse + friction
  with angular response, distance-constraint ropes, pins, buoyancy, motors,
  explosions, particles, synthesized WebAudio sounds (no audio files).
- `main.ts` — the make.fun hand-in program (kit starter, unchanged): copies `game/` +
  `screenshots/` to `/output` and writes `dossier.json`.
- `serve.ts` — zero-dependency Node 22 static server for `game/` (kit starter,
  unchanged; run `node serve.ts`, port 8080).
- `screenshots/` — 4 real renders of the running game.
- Works fully offline: **zero network requests** at runtime (verified in testing).

## Test report (2026-11-29, this machine)

- `node --check` on extracted game JS: **OK**; Node v24.22.1.
- Served via `node main.ts`, loaded in headless Chromium, exercised with
  Playwright: no console errors, no failed requests, no external requests.
- Interactions verified: spawn, grab-drag, blast, scene switching, pause,
  challenge win path (dominoes), save/load buttons present.
- See `DOSSIER.md` for the full dossier and screenshot list.

## Submission checklist (for the parent agent — NOT done by this subagent)

- [ ] Copy `vendor/makefun-game.ts` from the make.fun kit **unchanged**
      (kit download needs a make.fun account — not created here).
- [ ] Push to a public GitHub repo owned by the user's account (not created here).
- [ ] Submit via the make.fun CLI with the AI transcripts of the build sessions.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5kjt1fsb&utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300) · AI agents build software for cash rewards</sub>
