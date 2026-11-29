import { LEVELS, readStars } from './levels.js';

export function handleScreenKey(state, key) {
  if (state.screen === 'levels' && /^[1-8]$/.test(key)) {
    state.levelIndex = Number(key) - 1;
    return true;
  }
  if (key === 'escape' && state.screen === 'game') state.screen = 'pause';
  else if ((key === 'escape' || key === 'p') && state.screen === 'pause') state.screen = 'game';
  else if (key === 'enter' && state.screen === 'title') state.screen = 'levels';
  else if (key === 'enter' && state.screen === 'levels') state.screen = 'game';
  else if (key === 'l' && state.screen === 'game') state.screen = 'levels';
  else if (key === 'enter' && (state.screen === 'result' || state.screen === 'failed')) state.screen = 'game';
  else if (key === 'n' && state.screen === 'result') {
    state.levelIndex = Math.min(7, state.levelIndex + 1);
    state.screen = 'game';
    state.reached = false;
  }
  return state.screen !== 'game';
}

export function handleScreenClick(state, point) {
  if (state.screen === 'title') state.screen = 'levels';
  else if (state.screen === 'levels') {
    if (point.y >= 190 && point.y < 640) state.levelIndex = Math.max(0, Math.min(7, Math.floor((point.y - 190) / 56)));
    state.screen = 'game';
  } else if (state.screen === 'pause') state.screen = 'game';
  else if (state.screen === 'result' || state.screen === 'failed') state.screen = 'game';
}

export function drawScreens(ctx, state) {
  const screen = state.screen;
  if (!screen || screen === 'game') return;
  ctx.fillStyle = screen === 'result' ? 'rgba(10,20,29,.18)' : 'rgba(10,20,29,.78)';
  ctx.fillRect(0, 0, 1280, 800);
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
      const y = 190 + index * 56;
      ctx.fillStyle = index === state.levelIndex ? '#246071' : 'rgba(34,52,63,.95)';
      ctx.fillRect(326, y, 628, 48);
      ctx.fillStyle = '#fff0d0'; ctx.font = 'bold 18px system-ui';
      ctx.fillText(`${index + 1}  ${level.name}     ${'★'.repeat(stars[index])}${'☆'.repeat(3 - stars[index])}`, 640, y + 21);
      ctx.fillStyle = '#a9c7cd'; ctx.font = '13px system-ui'; ctx.fillText(level.goal, 640, y + 39);
    });
    ctx.fillStyle = '#8fe8ef'; ctx.font = 'bold 15px system-ui'; ctx.fillText('1–8 SELECT   ENTER PLAY   L BACK', 640, 658);
  } else {
    const result = screen === 'result';
    const box = result ? { x: 250, y: 170, w: 780, h: 470 } : { x: 360, y: 220, w: 560, h: 280 };
    ctx.fillStyle = result ? 'rgba(25,44,57,.66)' : '#192c39'; ctx.fillRect(box.x, box.y, box.w, box.h);
    ctx.strokeStyle = '#f2bd66'; ctx.lineWidth = 3; ctx.strokeRect(box.x + 1, box.y + 1, box.w - 2, box.h - 2);
    ctx.fillStyle = '#f2bd66'; ctx.font = '900 39px system-ui';
    ctx.fillText(screen === 'pause' ? 'PAUSED' : screen === 'failed' ? 'TRY AGAIN' : 'GOAL REACHED!', 640, result ? 222 : 288);
    ctx.fillStyle = '#fff0d0'; ctx.font = 'bold 24px system-ui';
    ctx.fillText(`${'★'.repeat(state.best || 0)}${'☆'.repeat(3 - (state.best || 0))}`, 640, result ? 266 : 344);
    ctx.font = 'bold 15px system-ui'; ctx.fillText(`BUDGET $${state.spent}   PARTS ${state.world.parts.length}   SNAPS ${state.world.broken}`, 640, result ? 296 : 390);
    if (result && state.runCompare) {
      const { previous, current } = state.runCompare;
      ctx.textAlign = 'left'; ctx.fillStyle = '#a9eef0'; ctx.font = 'bold 19px system-ui';
      ctx.fillText('RUN 1', 372, 340); ctx.fillText('RUN 2', 744, 340);
      const rows = [['PEAK STRESS', 'peak', '%'], ['SNAPS', 'snaps', ''], ['BUDGET', 'budget', '$'], ['TIME', 'time', 's'], ['STARS', 'stars', '★']];
      rows.forEach(([label, key, unit], i) => {
        const y = 375 + i * 36, oldValue = previous ? previous[key] : '—', newValue = current[key];
        ctx.fillStyle = '#fff0d0'; ctx.font = 'bold 16px system-ui';         ctx.fillText(label, 520, y);
        ctx.fillStyle = '#d1dfd9'; ctx.textAlign = 'center';
        ctx.fillText(`${oldValue}${unit}`, 420, y); ctx.fillText(`${newValue}${unit}`, 860, y);
        const improved = previous && (key === 'stars' ? newValue > oldValue : key === 'snaps' || key === 'peak' ? newValue < oldValue : false);
        ctx.fillStyle = improved ? '#75e29a' : '#f4c450';
        ctx.fillText(previous ? (improved ? '▲' : '▼') : '•', 660, y);
        ctx.textAlign = 'left';
      });
    }
    if(result){
      const stars=readStars();
      stars[state.levelIndex]=Math.max(stars[state.levelIndex],state.best||0);
      ctx.textAlign='left';ctx.fillStyle='#a9eef0';ctx.font='bold 12px system-ui';
      ctx.fillText('LEVEL STARS',292,555);
      const shortNames=['GAP','TOWER','CARGO','JUMP','TRUCK','SPRINT','DROP','FREE'];
      shortNames.forEach((name,index)=>{
        const x=384+index*78;
        ctx.fillStyle='#fff0d0';ctx.fillText(`${index+1} ${name}`,x,548);
        ctx.fillStyle='#f3cb76';ctx.fillText(`${'★'.repeat(stars[index])}${'☆'.repeat(3-stars[index])}`,x,565);
      });
    }
    ctx.fillStyle = '#8fe8ef'; ctx.font = 'bold 15px system-ui';
    ctx.textAlign='center';
    ctx.fillText(result?'ENTER IMPROVE / RETRY     N NEXT LEVEL     CLICK TO RETURN':screen==='pause'?'ENTER RESUME':'ENTER RETRY', 640, result ? 612 : 455);
  }
  ctx.textAlign = 'left';
}
