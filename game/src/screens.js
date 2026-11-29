import { LEVELS, readStars } from './levels.js';

export function handleScreenKey(state, key) {
  if (state.screen === 'levels' && /^[1-5]$/.test(key)) {
    state.levelIndex = Number(key) - 1;
    return true;
  }
  if (key === 'p' && state.screen === 'game') state.screen = 'pause';
  else if ((key === 'escape' || key === 'p') && state.screen === 'pause') state.screen = 'game';
  else if (key === 'enter' && state.screen === 'title') state.screen = 'levels';
  else if (key === 'enter' && state.screen === 'levels') state.screen = 'game';
  else if (key === 'l' && state.screen === 'game') state.screen = 'levels';
  else if (key === 'enter' && (state.screen === 'result' || state.screen === 'failed')) state.screen = 'game';
  else if (key === 'n' && state.screen === 'result') {
    state.levelIndex = Math.min(4, state.levelIndex + 1);
    state.screen = 'game';
    state.reached = false;
  }
  return state.screen !== 'game';
}

export function handleScreenClick(state, point) {
  if (state.screen === 'title') state.screen = 'levels';
  else if (state.screen === 'levels') {
    if (point.y >= 235 && point.y < 555) state.levelIndex = Math.max(0, Math.min(4, Math.floor((point.y - 235) / 64)));
    state.screen = 'game';
  } else if (state.screen === 'pause') state.screen = 'game';
  else if (state.screen === 'result' || state.screen === 'failed') state.screen = 'game';
}

export function drawScreens(ctx, state) {
  const screen = state.screen;
  if (!screen || screen === 'game') return;
  ctx.fillStyle = screen === 'result' ? 'rgba(10,20,29,.42)' : 'rgba(10,20,29,.78)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  if (screen === 'title') {
    ctx.fillStyle = '#f2bd66'; ctx.font = '900 64px system-ui';
    ctx.fillText('RIVET RAVINE', 640, 250);
    ctx.fillStyle = '#fff0d0'; ctx.font = 'bold 25px system-ui';
    ctx.fillText('THE GRAVITY WORKSHOP', 640, 296);
    ctx.fillStyle = '#8fe8ef'; ctx.font = 'bold 20px system-ui';
    ctx.fillText('PRESS ENTER TO BUILD', 640, 388);
  } else if (screen === 'levels') {
    ctx.fillStyle = '#f2bd66'; ctx.font = '900 38px system-ui'; ctx.fillText('CHOOSE YOUR CHALLENGE', 640, 185);
    const stars = readStars();
    LEVELS.forEach((level, index) => {
      const y = 235 + index * 64;
      ctx.fillStyle = index === state.levelIndex ? '#246071' : 'rgba(34,52,63,.95)';
      ctx.fillRect(326, y, 628, 52);
      ctx.fillStyle = '#fff0d0'; ctx.font = 'bold 18px system-ui';
      ctx.fillText(`${index + 1}  ${level.name}     ${'★'.repeat(stars[index])}${'☆'.repeat(3 - stars[index])}`, 640, y + 23);
      ctx.fillStyle = '#a9c7cd'; ctx.font = '13px system-ui'; ctx.fillText(level.goal, 640, y + 42);
    });
    ctx.fillStyle = '#8fe8ef'; ctx.font = 'bold 15px system-ui'; ctx.fillText('1–5 SELECT   ENTER PLAY   L BACK', 640, 590);
  } else {
    ctx.fillStyle = '#192c39'; ctx.fillRect(360, 220, 560, 280);
    ctx.strokeStyle = '#f2bd66'; ctx.lineWidth = 3; ctx.strokeRect(361, 221, 558, 278);
    ctx.fillStyle = '#f2bd66'; ctx.font = '900 39px system-ui';
    ctx.fillText(screen === 'pause' ? 'PAUSED' : screen === 'failed' ? 'TRY AGAIN' : 'GOAL REACHED!', 640, 288);
    ctx.fillStyle = '#fff0d0'; ctx.font = 'bold 24px system-ui';
    ctx.fillText(`${'★'.repeat(state.best || 0)}${'☆'.repeat(3 - (state.best || 0))}`, 640, 344);
    ctx.font = 'bold 15px system-ui'; ctx.fillText(`BUDGET $${state.spent}   PARTS ${state.world.parts.length}   SNAPS ${state.world.broken}`, 640, 390);
    ctx.fillStyle = '#8fe8ef'; ctx.fillText('ENTER IMPROVE / RETRY     N NEXT LEVEL     P RESUME', 640, 455);
  }
  ctx.textAlign = 'left';
}
