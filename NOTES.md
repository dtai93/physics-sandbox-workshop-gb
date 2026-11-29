Phase 1 foundation: Rivet Ravine runs as local static ES modules with vendored Matter.js.
Created canyon terrain, grid snapping, budgeted part placement, pin joints, undo, clear and move tools.
Added timber, steel, rope, wheels, motors, spring, thruster, balloon, cargo, blast barrel and stone.
Simulation uses fixed 1/60 s stepping; joint loads are colored and overloaded joints snap.
The motor cart and Gap Run flag provide a playable starter challenge with reset-to-build behavior.
Four deterministic captures show build, airborne play, bridge collapse and a goal result.
Remaining: flesh out level select and goals beyond Gap Run, then polish more impact effects.
Next phase: expand objectives and play-test placement, stability, and restore behavior.

Phase 2 added five named challenge definitions with individual budgets and targets.
Goal completion now scores stars and stores each level's best result locally.
Added title, level-select, pause, and result overlays with keyboard and pointer navigation.
Level selection uses number keys or canvas clicks; P pauses and L opens the selector.
Build placement now checks the selected level's budget.
Regenerated the four deterministic JPEG captures and visually checked each image.
The result screenshot now includes the score card over the live canyon scene.

Phase 3 refreshed all four deterministic judge screenshots and checked each render.
The cover frames the live cart larger, with motion streaks, wheel blur and airtime HUD.
The build shot now shows a connected half-bridge, grid joints and a labeled plank ghost.
The collapse shot stages a barrel blast, expanding shockwave, falling stone tower and brass bell.
Material rendering adds timber grain, darker plank ends, stone bevels, bell brass and wheel blur.
The result shot retains the finished vehicle beneath the three-star completion card.

Phase 4 refreshed and inspected all four captures at 1280x800.
The cover and build scenes now frame their vehicle and construction more prominently.
The collapse shockwave is centered on the tumbling cart; the bell and tower debris remain visible.
The result overlay is brighter so the completed vehicle and canyon still read behind the score.
All screenshots remain under 256 KiB and the packaged dossier hash matches across two runs.

V2 phase 1 expands the canvas and screenshots to 1280x800 with a readable 16:10 HUD.
The toolbar now has larger labelled parts, costs, hotkeys, and a prominent PLAY/STOP button.
Joint anchors now account for rotated bodies, preventing false stress and immediate bridge failure.
Crash forensics records ordered joint/material/load/time data and draws numbered markers and repair advice.
STOP preserves weak-point rings; the stress ladder and leading-member kN plates show live loads.
Truck Bridge adds a heavy delivery chassis on a mixed wood-and-steel truss; Water Tower Drop is selectable.
The four refreshed JPEGs show bridge failure, an improved build, tower demolition, and a three-star result.

V2 phase 2 adds recorded strobe silhouettes, an airborne trajectory, and a dashed as-built blueprint ghost.
Pistons apply reversible thrust with hydraulic art; H switches between welds and rotating hinge pins.
F runs a deterministic 60-step stress preview on a cloned build and colors predicted joint loads.
Run comparisons persist per-level peak stress, snaps, budget, time and stars.
Added Ravine Sprint so Water Tower Drop is challenge seven, plus a two-barrel target-zone objective.
Level-one coaching, the ? reopen shortcut, and hover tooltips explain placement and part capabilities.
The four 1280x800 JPEGs were regenerated from deterministic staged scenes and visually inspected.
`main.ts` packaging was run twice; both dossier outputs had the same SHA-256 hash.

V2 phase 3 adds pooled, capped impact particles, material-colored debris, dust landings, and scaled blast/snap rings.
Large joint breaks briefly hit-stop and shake the view; creak, wood, steel, snap, and blast sounds follow real events.
Slow simulation has a dedicated 0.25x chip and cached vignette; the HUD reports SIM 60 Hz and live body count.
Truck Bridge and Water Tower Drop now use layered mill-dusk and industrial-yard palettes with local props.
Cached wood-grain and steel-scale canvases enrich members; the delivery truck carries the original Ravine Works mark.
Matter sleeping is enabled, and render stress lists and polygon loops reuse storage instead of allocating slices.
Pip reacts to live failure and goal state; deterministic shots now stage a three-break cover and cleaner repair view.
All four 1280x800 captures were regenerated or checked and visually reviewed at full size.

V2 phase 4 tightened the cover banner, added readable kN values to the stress ladder, and spaced overlapping member tags.
The cover is busy and mid-collapse with a clear FAILURE CHAIN and kN ladder; strobe silhouettes and the blueprint ghost are visible but subtle at thumbnail size.
The build shot clearly labels weak-point rings, predicted load outcome, active girder, cost, angle and tooltip; the upper sky remains more open than top entries.
The collapse shot now frames the airborne tank and target zone larger, with a numbered failure marker and load labels; its shockwave still dominates and strobe/blueprint ghosts are not prominent.
The result shot clearly labels RUN 1 versus RUN 2 and the level-star strip; the card still covers much of the finished bridge, while forensics and motion ghosts are not its focus.
G now toggles simulation grabbing, the controls legend includes the full key set, and README describes all twelve parts and eight level entries.
All four final JPEGs are 1280x800 and under 256 KiB; two package runs produced identical dossier hashes.
