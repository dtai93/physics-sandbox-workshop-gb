import { CATALOG } from './parts-catalog.js';
import { createPhysicsWorld } from './physics-world.js';
import { makePart } from './part-factory.js';
import { connectParts } from './joints.js';
import { readStars } from './levels.js';

export function createGameState(levelIndex = 0) {
  const world = createPhysicsWorld();
  const state = { world, screen: 'title', levelIndex, bestStars: readStars(), mode: 'SIMULATE', selected: 'plank', angle: 0, reverse: false, slow: false, muted: false, snap: true, banner: 'BUILD A WAY ACROSS THE RAVINE', bannerTime: 3, best: 0, reached: false, history: [], undo: [], grab: null, grabMode: true, startX: 0, lastFailures: [], runFailures: [], jointMode: 'weld', peakStress: 0 };
  state.coachVisible = levelIndex === 0 && localStorage.getItem('rivet-ravine.coached') !== '1';
  state.coachStep = 0;
  const chassis = makePart(world, 'girder', 300, 490);
  const leftWheel = makePart(world, 'motor', 263, 523);
  const rightWheel = makePart(world, 'motor', 337, 523);
  const cargo = makePart(world, 'crate', 300, 450);
  connectParts(world, chassis, leftWheel, leftWheel.position);
  connectParts(world, chassis, rightWheel, rightWheel.position);
  connectParts(world, chassis, cargo, cargo.position);
  const ramp = makePart(world, 'plank', 397, 511, levelIndex === 3 ? -.48 : -.22);
  connectParts(world, chassis, ramp, { x: 349, y: 481 });
  if (levelIndex === 1) {
    const tower = [makePart(world,'stone',965,548),makePart(world,'stone',965,495),makePart(world,'stone',965,442)];
    const bell = makePart(world,'wheel',965,385);
    connectParts(world,tower[0],tower[1],{x:965,y:520});
    connectParts(world,tower[1],tower[2],{x:965,y:468});
    connectParts(world,tower[2],bell,{x:965,y:412});
  } else if (levelIndex === 2) {
    const lift = makePart(world,'crate',500,540);
    const balloon = makePart(world,'balloon',500,488);
    connectParts(world,lift,balloon,{x:500,y:514});
  } else if (levelIndex === 4) {
    const deck=[410,510,610,710,810,910].map((x,i)=>makePart(world,i===2||i===3?'girder':'plank',x,526));
    for(let i=0;i<deck.length-1;i++)connectParts(world,deck[i],deck[i+1],{x:(deck[i].position.x+deck[i+1].position.x)/2,y:526});
    const braces=[
      [460,478,-.62],[560,474,.62],[660,478,-.62],[760,474,.62],[860,478,-.62],
    ].map(([x,y,a])=>makePart(world,'girder',x,y,a));
    braces.forEach((brace,i)=>connectParts(world,deck[Math.min(i+1,deck.length-1)],brace,{x:brace.position.x,y:brace.position.y}));
    const truck=makePart(world,'girder',550,480);
    truck.plugin.vehicle=true;
    window.Matter.Body.setMass(truck,12);
    const wheelA=makePart(world,'motor',512,510),wheelB=makePart(world,'motor',588,510);
    const cargo=makePart(world,'crate',550,438);
    connectParts(world,truck,wheelA,wheelA.position);connectParts(world,truck,wheelB,wheelB.position);
    connectParts(world,truck,cargo,cargo.position);
  } else if (levelIndex === 6) {
    const tower=[makePart(world,'stone',940,548),makePart(world,'stone',940,495),makePart(world,'stone',940,442)];
    for(let i=0;i<tower.length-1;i++)connectParts(world,tower[i],tower[i+1],{x:940,y:521-i*53});
    const tank=makePart(world,'crate',940,385);
    connectParts(world,tower[2],tank,{x:940,y:412});
  }
  state.startX = chassis.position.x;
  state.history.push(...world.parts.map(part => ({ kind: part.plugin.kind, x: part.position.x, y: part.position.y, angle: part.angle })));
  state.initialBuild = state.history.slice();
  state.spent = world.parts.reduce((sum, part) => sum + CATALOG[part.plugin.kind].cost, 0);
  state.best = state.bestStars[levelIndex] || 0;
  return state;
}

export function toggleSimulation(state) {
  if (state.mode === 'BUILD') {
    const vector = window.Matter.Vector;
    state.savedBuild = {
      parts: state.world.parts.map(part => ({ kind: part.plugin.kind, x: part.position.x, y: part.position.y, angle: part.angle })),
      joints: state.world.joints.map(joint => {
        const a = state.world.parts.indexOf(joint.bodyA), b = state.world.parts.indexOf(joint.bodyB);
        const offset = vector.rotate(joint.pointA, joint.bodyA.angle);
        return { a, b, x: joint.bodyA.position.x + offset.x, y: joint.bodyA.position.y + offset.y };
      }),
    };
    state.mode = 'SIMULATE';
    state.runFailures = [];
    state.peakStress = 0;
    state.world.failures.length = 0;
    state.banner = 'SIMULATE! WATCH YOUR BUILD'; state.bannerTime = 2.2;
  } else {
    state.lastFailures = state.world.failures.slice();
    state.runFailures = state.lastFailures;
    state.mode = 'BUILD';
    const fresh = createPhysicsWorld();
    state.world = fresh;
    const data = state.savedBuild ?? { parts: state.history, joints: [] };
    for (const part of data.parts) makePart(fresh, part.kind, part.x, part.y, part.angle);
    for (const joint of data.joints) connectParts(fresh, fresh.parts[joint.a], fresh.parts[joint.b], { x: joint.x, y: joint.y });
    state.history = data.parts.slice();
    state.spent = data.parts.reduce((sum, part) => sum + CATALOG[part.kind].cost, 0);
    state.banner = 'BUILD RESTORED  •  IMPROVE IT'; state.bannerTime = 2.5;
  }
}

export function recordPart(state, body) {
  state.history.push({ kind: body.plugin.kind, x: body.position.x, y: body.position.y, angle: body.angle });
  state.spent += CATALOG[body.plugin.kind].cost;
}
