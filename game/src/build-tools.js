import { GRID } from './config.js';
import { CATALOG } from './parts-catalog.js';
import { makePart, removePart } from './part-factory.js';
import { connectParts } from './joints.js';
import { recordPart } from './game-state.js';
import { LEVELS } from './levels.js';

const { Query, Vector } = window.Matter;

export function placePart(state, point) {
  const { world } = state;
  const x = state.snap ? Math.round(point.x / GRID) * GRID : point.x;
  const y = state.snap ? Math.round(point.y / GRID) * GRID : point.y;
  const body = makePart(world, state.selected, x, y, state.angle);
  if (!body) return false;
  const limit = LEVELS[state.levelIndex]?.budget ?? 420;
  if (state.spent + CATALOG[state.selected].cost > limit) {
    removePart(world, body);
    state.banner = 'OVER BUDGET!'; state.bannerTime = 1.8;
    return false;
  }
  const near = world.parts.filter(part => part !== body)
    .map(part => ({ part, distance: Vector.magnitude(Vector.sub(part.position, body.position)) }))
    .filter(item => item.distance < 84).sort((a,b) => a.distance - b.distance)[0];
  if (near) connectParts(world, near.part, body, { x:(near.part.position.x+body.position.x)/2, y:(near.part.position.y+body.position.y)/2 });
  recordPart(state, body);
  state.undo.push(body);
  state.banner = `${CATALOG[state.selected].label} PLACED`; state.bannerTime = 1.2;
  return true;
}

export function pickPart(state, point) {
  return Query.point(state.world.parts, point)[0] ?? null;
}

export function eraseAt(state, point) {
  const body = pickPart(state, point);
  if (!body) return;
  state.spent = Math.max(0, state.spent - CATALOG[body.plugin.kind].cost);
  state.history = state.history.filter(part => !(part.x === body.position.x && part.y === body.position.y && part.kind === body.plugin.kind));
  removePart(state.world, body);
}

export function undoPart(state) {
  const body = state.undo.pop();
  if (!body) return;
  state.history.pop();
  state.spent = Math.max(0, state.spent - CATALOG[body.plugin.kind].cost);
  removePart(state.world, body);
}

export function clearBuild(state) {
  for(const body of state.world.parts.slice())removePart(state.world,body);
  state.history.length=0;state.undo.length=0;state.spent=0;
  state.banner='WORKSHOP CLEARED';state.bannerTime=1.5;
}
