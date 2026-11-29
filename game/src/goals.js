import { LEVELS, saveStars } from './levels.js';

export function updateGapGoal(state) {
  if (state.reached || state.levelIndex === 4) return false;
  const cart = state.world.parts.find(part => part.plugin.kind === 'girder');
  if (!cart) return false;
  const level = LEVELS[state.levelIndex];
  let complete = cart.position.x >= level.target;
  if (state.levelIndex === 2) {
    const cargo = state.world.parts.find(part => part.plugin.kind === 'crate');
    complete = Boolean(cargo && cargo.position.y < level.target);
  } else if (state.levelIndex === 1) {
    const bell = state.world.parts.find(part => part.plugin.kind === 'wheel' && part.position.x > 900);
    complete = Boolean(bell && bell.position.y > 500);
  }
  if (!complete) return false;
  state.reached = true;
  state.best = state.world.broken === 0 && state.spent <= level.budget ? 3 : state.spent <= level.budget ? 2 : 1;
  state.bestStars = saveStars(state.levelIndex, state.best);
  state.banner = `GOAL REACHED!  ${'★'.repeat(state.best)}`;
  state.bannerTime = 4;
  return true;
}
