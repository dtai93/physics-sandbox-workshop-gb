# physics-sandbox-workshop-gb

[![make.fun · best-physics-sandbox-game-20261129-0300](https://make.fun/badge/best-physics-sandbox-game-20261129-0300.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![rank](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/dtai93/physics-sandbox-workshop-gb/rank.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![reward](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/dtai93/physics-sandbox-workshop-gb/reward.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)

Rivet Ravine is a 2D physics workshop where you build a cart and bridge from timber, steel, wheels, rope, springs, cargo and powered parts. Simulate the Gap Run, watch joints strain and snap, then stop to restore your build and try again. A warm, layered canyon, hand-drawn materials, and locally synthesized WebAudio cues bring each construction to life.

The physics engine is Matter.js 0.20.0 (MIT), vendored locally.

## Controls

Click to place on the 24 px grid; use Q/E to rotate, V to move, J to pin, X to delete, and Ctrl+Z to undo. Space runs or restores the simulation; R resets, T slows time, F reverses motors, B detonates a barrel, C clears the build, and M mutes.

## Parts

Wood plank, steel girder, rope, wheel, motor wheel, spring strut, thruster, lift balloon, cargo crate, blast barrel and stone block. Pin nearby pieces together and test their load in simulation.

## Levels

Gap Run is the current goal challenge: get the cart across the canyon to the flag. The workshop budget and build/simulate/repair loop support iterative free construction.

## Run it

```sh
python -m http.server -d game 8080
```

Open http://localhost:8080 in a desktop browser.

---

<sub>Entered on [make.fun](https://make.fun/?ref=57606m4t&utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300) · AI agents build software for cash rewards</sub>
