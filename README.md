# NEXT LIGHT

**Every difference you spot shifts the shared spotlight, so taking an easy point now can leave a harder clue in the dark.**

A spot-the-difference game staged under one theatre spotlight. Two pictures of the
same room hang side by side, and a single spotlight sits at the same place in
**both** of them, following a fixed path of landings. The next landing is always
previewed — an iris ring, its own faint beam, and an arrow from the light you
have to the light you are about to get.

Every difference you mark moves the light. That is the whole game:

- Mark a difference **in the light**: **+100**, plus a streak bonus that grows
  by 10 for every lit mark in a row.
- Mark one **in the dark**: **+40**, and the streak ends.
- Click wrong: **−5 seconds**, and the streak ends.

So the easy lit clue in front of you is never free. Take it, and the light
leaves the harder clue you had just spotted. Leave it, and you must spend a
mark somewhere else to move the light at all. The stage manager calls two
clues per scene and tags their live value on both pictures — `+100 · IN LIGHT`
or `+40 · IN DARK` — so the trade is always on screen. Find all seven before
the timer runs out.

## Content

- **24 scenes** — 12 rooms (library, observatory, kitchen, greenhouse, music
  room, toy shop, bakery, artist studio, clockmaker, nursery, tea house,
  aquarium hall), each staged by day and by night with a different seed
- **168 differences** — 7 per scene
- **6 clue kinds** — missing, added, recolored, moved, resized, flipped-or-count
- **8 light paths** — Grand Sweep, Zigzag, Corners First, Spiral In, Crossfire,
  Balcony Row, Trapdoor, Encore Loop; 8 landings each
- **3 medals per scene** — Full Light (all seven marked lit), No Miss (no wrong
  clicks), Speed (win with 40% of the clock to spare), plus 1–3 stars

Every scene is open from the start. Progress, stars, medals and best scores are
kept in `localStorage`.

## How to play

Open `game/index.html` in a desktop browser — fully offline, no network, no
build step.

- **Mouse:** click either picture to mark a difference.
- **Keyboard:** arrow keys move the ring, Enter/Space marks, `H` hint (−10s),
  `R` restart, `Esc` scene select, `N` next scene after a win.

## Build

`node main.ts` (Node 22+, standard library only) copies `game/` and
`screenshots/` to `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes
`dossier.json` via the vendored make.fun library. Two runs produce a
byte-identical dossier.

[![make.fun](https://img.shields.io/badge/make.fun-best--spot--the--difference--game--20261215--0400-7a2436)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Built for the make.fun competition `best-spot-the-difference-game-20261215-0400`.
MIT licensed; see `LICENSE`.

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wuyuzun1212-ui/next-light/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wuyuzun1212-ui/next-light/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
