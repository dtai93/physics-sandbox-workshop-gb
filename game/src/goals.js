export function updateGapGoal(state) {
  const cart=state.world.parts.find(part=>part.plugin.kind==='girder');
  if(!cart||cart.position.x<1145||state.reached)return false;
  state.reached=true;
  state.best=state.world.broken===0?3:2;
  state.banner='GOAL REACHED!';state.bannerTime=4;
  try{localStorage.setItem('rivet-ravine.best',String(state.best));}catch{}
  return true;
}
