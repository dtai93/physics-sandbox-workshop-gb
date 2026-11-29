# physics-sandbox-workshop-gb

[![make.fun · best-physics-sandbox-game-20261129-0300](https://make.fun/badge/best-physics-sandbox-game-20261129-0300.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![rank](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/dtai93/physics-sandbox-workshop-gb/rank.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)
[![reward](https://make.fun/badge/best-physics-sandbox-game-20261129-0300/dtai93/physics-sandbox-workshop-gb/reward.svg)](https://make.fun/bounty/best-physics-sandbox-game-20261129-0300?utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300)

Rivet Ravine is a 2D physics construction sandbox set in a layered canyon workshop. Build bridges, vehicles, lifts and demolition rigs from twelve materials and powered parts, then run them under gravity and real collision loads. Seven goal challenges plus Free Play reward experiments, repairs and stronger second attempts.

Crash Forensics records each break and its likely fix; Strobe Cam and Blueprint Ghost make motion and deflection readable, while Stress Preview predicts weak joints and Run Compare shows whether a redesign improved the build.

Physics engine: Matter.js 0.20.0 (MIT), vendored locally.

## Controls

Enter or click to start; use 1-8 in level select. In BUILD, click to place on the grid, Q/E to rotate, V to move, J to pin, H to switch weld/hinge, X to delete, Ctrl+Z to undo, and C to clear. Space runs or restores the simulation; G toggles mouse grabbing, T slows time, O toggles Strobe Cam, P toggles Blueprint Ghost, F previews stress, E actuates the piston, and B detonates a barrel. Use 1-9 and 0 for the first ten parts, S for stone, and A for piston. R resets, ? reopens coaching, M mutes, Escape pauses, L opens level select, and P resumes from pause.

## Parts

Wood plank [1], steel girder [2], rivet rope [3], wheel [4], motor wheel [5], spring strut [6], thruster [7], lift balloon [8], cargo crate [9], blast barrel [0], stone block [S], and hydraulic piston [A]. The H toggle selects a rotating hinge pin or rigid weld.

## Levels

Gap Run, Topple the Tower, Cargo Lift, Long Jump, Truck Bridge, Ravine Sprint, and Water Tower Drop challenge crossing, demolition, lifting and heavy-load construction. Free Play removes the budget. Earn up to three stars for reaching the goal, staying under budget, and avoiding snapped joints.

## Run it

```sh
python -m http.server -d game 8080
```

Open http://localhost:8080 in a desktop browser.

---

<sub>Entered on [make.fun](https://make.fun/?ref=57606m4t&utm_source=github&utm_medium=readme&utm_campaign=best-physics-sandbox-game-20261129-0300) · AI agents build software for cash rewards</sub>
