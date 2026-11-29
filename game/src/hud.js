import { PALETTE } from './config.js';
import { CATALOG } from './parts-catalog.js';
import { LEVELS } from './levels.js';

function panel(ctx,x,y,w,h){ctx.fillStyle='rgba(20,34,47,.94)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='rgba(255,224,164,.48)';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);}

export function drawHud(ctx,state) {
  const {world}=state;
  const level=LEVELS[state.levelIndex]||LEVELS[0];
  panel(ctx,18,16,220,82);
  ctx.fillStyle=state.mode==='BUILD'?'#69d3ef':'#ff9b60';ctx.fillRect(18,16,7,82);
  ctx.fillStyle='rgba(20,34,47,.96)';ctx.fillRect(30,53,198,20);
  ctx.fillStyle=PALETTE.paper;ctx.font='bold 14px system-ui';ctx.fillText(`${level.name} / LEVEL ${state.levelIndex+1}`,36,68);
  ctx.fillStyle=ctx.fillStyle;ctx.font='bold 22px system-ui';ctx.fillText(state.mode,36,45);
  ctx.fillStyle='#a8c7d0';ctx.font='12px system-ui';ctx.fillText('RIVET RAVINE WORKSHOP',36,87);
  panel(ctx,468,14,344,94);
  ctx.fillStyle=PALETTE.gold;ctx.font='bold 15px system-ui';ctx.fillText(`GOAL  /  ${level.name}`,486,39);
  ctx.fillStyle=state.reached?'#9ee3a2':'#fff0d0';ctx.font='bold 13px system-ui';
  ctx.fillText(`${state.reached?'✓':'□'} ${level.goal}`,486,61);
  const stars=state.bestStars?.[state.levelIndex]||0;
  ctx.fillStyle='#f3cb76';ctx.font='bold 20px system-ui';ctx.fillText('★'.repeat(stars)+'☆'.repeat(3-stars),486,91);
  ctx.fillStyle='#b9ced0';ctx.font='11px system-ui';ctx.fillText('1 GOAL  •  2 UNDER BUDGET  •  3 NO SNAPS',576,90);
  panel(ctx,1018,16,244,82);
  ctx.fillStyle=PALETTE.paper;ctx.font='bold 13px system-ui';ctx.fillText(`BUDGET  $${state.spent} / $${level.budget}`,1032,40);
  ctx.fillStyle='#344a51';ctx.fillRect(1032,48,210,9);ctx.fillStyle=state.spent>level.budget?'#ef6855':'#e7b962';ctx.fillRect(1032,48,210*Math.min(1,state.spent/level.budget),9);
  ctx.fillStyle='#c9d8d1';ctx.font='bold 12px system-ui';ctx.fillText(`PARTS ${world.parts.length}   JOINTS ${world.joints.length}`,1032,76);
  ctx.fillText(`TIME ${world.elapsed.toFixed(1)}s   BEST ${state.best}★`,1032,92);
  panel(ctx,356,116,568,32);
  ctx.fillStyle='#d5e0dc';ctx.font='bold 12px system-ui';
  ctx.fillText(`BODIES ${world.parts.length}   JOINTS ${world.joints.length}   SNAPS ${world.broken}   MAX STRESS ${Math.round(Math.max(0,...world.joints.map(j=>j.plugin.load))*100)}%   AIRTIME ${state.airtime||'0.0'}s`,370,137);
  if(state.bannerTime>0){panel(ctx,420,163,440,39);ctx.fillStyle='#ffe0a0';ctx.font='bold 18px system-ui';ctx.textAlign='center';ctx.fillText(state.banner,640,189);ctx.textAlign='left';}
}

export function drawToolbar(ctx,state) {
  ctx.fillStyle='rgba(15,27,38,.97)';ctx.fillRect(0,600,1280,120);
  const names=Object.keys(CATALOG);
  names.forEach((kind,index)=>{
    const spec=CATALOG[kind],row=index<6?0:1,col=row===0?index:index-6,x=8+col*211,y=603+row*44,active=state.selected===kind;
    ctx.fillStyle=active?'#295d6c':'#263642';ctx.fillRect(x,y,205,40);
    ctx.strokeStyle=active?'#93ebf3':'#627b7e';ctx.lineWidth=active?2:1;ctx.strokeRect(x+.5,y+.5,204,39);
    ctx.fillStyle=active?'#aaf4f5':'#f1cb80';ctx.font='bold 19px system-ui';ctx.fillText(spec.icon,x+8,y+27);
    ctx.fillStyle='#f9efd6';ctx.font='bold 11px system-ui';ctx.fillText(spec.label,x+37,y+17);
    ctx.fillStyle='#bdd0cc';ctx.font='11px system-ui';ctx.fillText(`${spec.key}  •  $${spec.cost}`,x+37,y+33);
  });
  ctx.fillStyle='#f4d893';ctx.font='bold 12px system-ui';
  ctx.fillText('V SELECT   J PIN   X DELETE   Q/E ROTATE   C CLEAR   CLICK PLACE',12,710);
  ctx.fillStyle='#cad8d3';ctx.fillText('SPACE PLAY / STOP   R RESET   T SLOW-MO   CTRL+Z UNDO   B BLAST   F REVERSE   M MUTE',475,710);
}

export function chooseToolbar(state,point){
  if(point.y<603||point.y>687)return;
  const row=point.y<647?0:1,col=Math.floor((point.x-8)/211);
  const index=row===0?col:6+col;
  const kind=Object.keys(CATALOG)[index];
  if(kind)state.selected=kind;
}

export function drawBlueprintGrid(ctx) {
  ctx.fillStyle='rgba(91,210,232,.12)';
  for(let x=0;x<1280;x+=24)ctx.fillRect(x,154,1,446);
  for(let y=154;y<600;y+=24)ctx.fillRect(0,y,1280,1);
}
