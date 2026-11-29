import { LEVELS, saveStars } from './levels.js';
import { saveRun } from './save.js';

export function updateGapGoal(state) {
  if (state.reached || state.levelIndex === 7) return false;
  const cart = state.world.parts.find(part => state.levelIndex === 4
    ? part.plugin.vehicle
    : part.plugin.kind === 'girder');
  if (!cart) return false;
  const level = LEVELS[state.levelIndex];
  let complete = cart.position.x >= level.target;
  if (state.levelIndex === 2) {
    const cargo = state.world.parts.find(part => part.plugin.kind === 'crate');
    complete = Boolean(cargo && cargo.position.y < level.target);
  } else if (state.levelIndex === 1) {
    const bell = state.world.parts.find(part => part.plugin.kind === 'wheel' && part.position.x > 900);
    complete = Boolean(bell && bell.position.y > 500);
  } else if (state.levelIndex === 6) {
    const tower = state.world.parts.filter(part => part.plugin.kind === 'stone' && part.position.x > 900);
    const barrels = state.world.parts.filter(part => part.plugin.kind === 'blast').length;
    complete = barrels <= 2 && tower.length > 0 && tower.some(part =>
      part.position.x >= 990 && part.position.x <= 1180 && part.position.y >= 430 && part.position.y <= 650);
  }
  if (!complete) return false;
  state.reached = true;
  state.world.goalReached = true;
  state.best = state.world.broken === 0 && state.spent <= level.budget ? 3 : state.spent <= level.budget ? 2 : 1;
  state.bestStars = saveStars(state.levelIndex, state.best);
  const peak = Math.round(state.peakStress || 0);
  state.runCompare = { previous: saveRun(state.levelIndex, {
    peak, snaps: state.world.broken, budget: state.spent, time: state.world.elapsed, stars: state.best,
  }), current: { peak, snaps: state.world.broken, budget: state.spent, time: state.world.elapsed, stars: state.best } };
  state.banner = `GOAL REACHED!  ${'★'.repeat(state.best)}`;
  state.bannerTime = 4;
  return true;
}
