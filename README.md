# physics-sandbox-workshop-gb

[![make.fun · best-physics-sandbox-game-20261129-0300](https://make.fun/badge/best-physics-sandbox-game-20261129-0300.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![rank](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/dtai93/physics-sandbox-workshop-gb/rank.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![reward](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/dtai93/physics-sandbox-workshop-gb/reward.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)

Rivet Ravine is a 2D construction sandbox where you build machines from timber, steel, rope, wheels, springs, cargo and powered parts. Choose a canyon challenge, simulate your build, watch joints strain and snap, then restore and improve it. A warm workshop landscape, hand-drawn materials, level goals, stars and synthesized audio make every test feel substantial.

The physics engine is Matter.js 0.20.0 (MIT), vendored locally.

## Controls

Enter or click to start; choose a level with 1-8 or click its row. Click to place on the 24 px grid; use Q/E to rotate, V to move, J to pin, H to toggle weld/hinge, X to delete, and Ctrl+Z to undo. Space runs or restores the simulation; A selects the piston, E actuates it, R resets, T slows time, F previews joint stress, O toggles motion ghosts, P toggles the blueprint, B detonates a barrel, C clears the build, Escape pauses, L opens level select, and M mutes.

## Parts

Wood plank, steel girder, rope, wheel, motor wheel, spring strut, thruster, lift balloon, cargo crate, blast barrel, stone block and hydraulic piston. Use the H toggle to connect parts with a rotating hinge pin or rigid weld.

## Levels

Gap Run sends the cart to the far flag; Topple the Tower, Cargo Lift, Long Jump and Ravine Sprint test demolition, lifting, launch distance and speed. Truck Bridge loads a mixed-material truss with a delivery truck, and Water Tower Drop rewards a controlled demolition. Free Play removes the construction budget. Earn up to three stars for completion, budget discipline and an intact build.

## Run it

```sh
python -m http.server -d game 8080
```

Open http://localhost:8080 in a desktop browser.

---

<sub>Entered on [make.fun](https://make.fun/?ref=57606m4t&utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300) · AI agents build software for cash rewards</sub>
