import { PALETTE } from './config.js';
import { CATALOG } from './parts-catalog.js';
import { LEVELS } from './levels.js';

const loadedScratch = [];
const labelBoxes = [];

function panel(ctx,x,y,w,h,fill='rgba(16,30,42,.96)'){
  ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);ctx.strokeStyle='rgba(255,224,164,.62)';
  ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,h-2);
}

export function drawHud(ctx,state){
  const {world}=state,level=LEVELS[state.levelIndex]||LEVELS[0];
  panel(ctx,16,14,290,104);
  ctx.fillStyle=state.mode==='BUILD'?'#38bde2':'#ff874e';ctx.fillRect(16,14,10,104);
  ctx.fillStyle='#fff0d0';ctx.font='bold 30px system-ui';ctx.fillText(state.mode,39,50);
  ctx.font='bold 17px system-ui';ctx.fillText(`${level.name}  ·  LEVEL ${state.levelIndex+1}`,39,77);
  ctx.font='bold 14px system-ui';ctx.fillStyle='#a8d1d7';ctx.fillText('RIVET RAVINE  /  GRAVITY WORKSHOP',39,101);
  panel(ctx,414,14,452,104);
  ctx.fillStyle=PALETTE.gold;ctx.font='bold 20px system-ui';ctx.fillText(`GOAL  /  ${level.name}`,433,42);
  ctx.fillStyle='#fff0d0';ctx.font='bold 17px system-ui';
  ctx.fillText(`${state.reached?'✓':'□'} ${level.goal}`,433,68);
  const stars=state.bestStars?.[state.levelIndex]||state.best||0;
  ctx.fillStyle='#f3cb76';ctx.font='bold 25px system-ui';ctx.fillText('★'.repeat(stars)+'☆'.repeat(3-stars),433,101);
  ctx.fillStyle='#d2ded8';ctx.font='bold 14px system-ui';ctx.fillText('1 GOAL  ·  2 BUDGET  ·  3 NO SNAPS',555,99);
  panel(ctx,974,14,290,104);
  ctx.fillStyle='#fff0d0';ctx.font='bold 19px system-ui';ctx.fillText(`BUDGET  $${state.spent} / $${level.budget}`,992,42);
  ctx.fillStyle='#3d5158';ctx.fillRect(992,52,252,11);
  ctx.fillStyle=state.spent>level.budget?'#ef554d':'#e7b962';
  ctx.fillRect(992,52,252*Math.min(1,state.spent/level.budget),11);
  ctx.fillStyle='#d7e4dc';ctx.font='bold 16px system-ui';
  ctx.fillText(`PARTS ${world.parts.length}  JOINTS ${world.joints.length}`,992,83);
  ctx.fillText(`TIME ${world.elapsed.toFixed(1)}s  BEST ${state.best||0}★`,992,105);
  panel(ctx,16,137,284,190);
  ctx.fillStyle='#f4d184';ctx.font='bold 19px system-ui';
  ctx.fillText(state.mode==='SIMULATE'?'STRESS LADDER':'STRESS CHECK',31,164);
  if(state.slow&&state.mode==='SIMULATE'){
    panel(ctx,190,143,98,25,'rgba(125,43,35,.97)');
    ctx.fillStyle='#fff0d0';ctx.font='bold 12px system-ui';ctx.textAlign='center';
    ctx.fillText('0.25× SLOW',239,161);ctx.textAlign='left';
  }
  if(state.mode==='SIMULATE'){
    loadedScratch.length=0;
    for(const joint of world.joints)loadedScratch.push(joint);
    loadedScratch.sort((a,b)=>b.plugin.load-a.plugin.load);
    if(loadedScratch.length>5)loadedScratch.length=5;
    loadedScratch.forEach((joint,i)=>{
      const y=190+i*26,pct=Math.round(joint.plugin.load*100),color=pct>100?'#ff554c':pct>65?'#ffc04c':'#80d69c';
      const kn=(joint.plugin.load*(joint.plugin.strength*110+12)*.08).toFixed(1);
      ctx.fillStyle='#fff1d2';ctx.font='bold 12px system-ui';ctx.fillText(`${joint.plugin.id} ${pct}% ${kn}kN`,31,y);
      ctx.fillStyle='#344951';ctx.fillRect(127,y-12,150,9);ctx.fillStyle=color;ctx.fillRect(127,y-12,150*Math.min(1,pct/130),9);
    });
    ctx.fillStyle='#b9d8d6';ctx.font='bold 14px system-ui';
    ctx.fillText(`SIM 60 Hz  ·  ${world.parts.length} BODIES`,31,316);
  }else{
    ctx.fillStyle=state.prediction?'#89e0a1':'#d7e4dc';ctx.font='bold 17px system-ui';
    ctx.fillText(state.prediction||'SPACE TO TEST LOAD',31,204);
    ctx.fillStyle='#fff0d0';ctx.font='bold 15px system-ui';
    ctx.fillText(`${state.lastFailures.length} WEAK POINTS MARKED`,31,234);
  }
  if(state.mode==='SIMULATE'&&(state.world.failures.length||state.lastFailures.length)){
    const failures=state.world.failures.length?state.world.failures:state.lastFailures;
    panel(ctx,980,137,284,228,'rgba(49,25,32,.97)');
    ctx.fillStyle='#ff7770';ctx.font='bold 19px system-ui';ctx.fillText('FAILURE CHAIN',996,164);
    failures.slice(0,3).forEach((f,i)=>{
      ctx.fillStyle='#fff0d0';ctx.font='bold 13px system-ui';
      ctx.fillText(`${i+1} ${f.id} ${f.a}-${f.b} ${f.load.toFixed(1)}kN ${f.percent}%`,996,190+i*35);
      ctx.fillStyle='#ffaaa0';ctx.font='bold 13px system-ui';
      ctx.fillText(`@ ${f.time.toFixed(2)}s`,1018,207+i*35);
    });
    const root=failures[0];
    if(root){
      ctx.fillStyle='#ffd274';ctx.font='bold 14px system-ui';
      ctx.fillText(`ROOT CAUSE: ${root.id} ${root.a}-${root.b}`,996,302);
      ctx.fillText(`FIX: steel diagonal at ${root.id}`,996,333);
    }
  }
  if(state.bannerTime>0){
    panel(ctx,414,126,452,38,'rgba(120,28,34,.97)');ctx.fillStyle='#fff1dc';
    ctx.font='bold 18px system-ui';ctx.textAlign='center';ctx.fillText(state.banner,640,151);ctx.textAlign='left';
  }
  if(state.prediction){
    panel(ctx,506,178,268,34,'rgba(24,92,68,.97)');
    ctx.fillStyle='#e3ffe9';ctx.font='bold 17px system-ui';ctx.textAlign='center';
    ctx.fillText(state.prediction,640,201);ctx.textAlign='left';
  }
  if(state.coachVisible&&state.levelIndex===0){
    panel(ctx,330,365,620,148,'rgba(12,35,48,.97)');
    ctx.fillStyle='#8fe8ef';ctx.font='bold 22px system-ui';ctx.fillText('QUICK START  [?]',352,397);
    const steps=['PICK STEEL GIRDER [2]','DRAG NODE TO NODE','SPACE = TEST'];
    steps.forEach((text,i)=>{
      ctx.fillStyle=state.coachStep>i?'#86e7a2':'#fff0d0';ctx.font='bold 18px system-ui';
      ctx.fillText(`${state.coachStep>i?'✓':'○'}  ${i+1}  ${text}`,358,431+i*27);
    });
  }
}

export function drawToolbar(ctx,state){
  panel(ctx,0,668,1280,132,'rgba(13,25,36,.98)');
  const names=Object.keys(CATALOG);
  names.forEach((kind,index)=>{
    const spec=CATALOG[kind],row=index<6?0:1,col=row===0?index:index-6;
    const x=8+col*174,y=674+row*51,active=state.selected===kind;
    ctx.fillStyle=active?'#176a79':'#273b46';ctx.fillRect(x,y,168,46);
    ctx.strokeStyle=active?'#8af5f3':'#71898b';ctx.lineWidth=active?3:1;ctx.strokeRect(x+1,y+1,166,44);
    ctx.fillStyle=active?'#aaf4f5':'#f1cb80';ctx.font='bold 21px system-ui';ctx.fillText(spec.icon,x+7,y+30);
    ctx.fillStyle='#fff4dc';ctx.font='bold 11px system-ui';ctx.fillText(spec.label,x+34,y+19);
    ctx.fillStyle='#cfdfdb';ctx.font='bold 12px system-ui';ctx.fillText(`[${spec.key}]  $${spec.cost}`,x+34,y+38);
  });
  const stop=state.mode==='SIMULATE';
  panel(ctx,1065,725,204,46,stop?'#a93437':'#247a67');
  ctx.fillStyle='#fff4df';ctx.font='bold 22px system-ui';ctx.textAlign='center';
  ctx.fillText(stop?'■  STOP [SPACE]':'▶  PLAY [SPACE]',1167,756);ctx.textAlign='left';
  ctx.fillStyle='#e8eee6';ctx.font='bold 12px system-ui';
  ctx.fillText(`SPACE PLAY/STOP  R RESET  G GRAB  T SLOW  O STROBE  P BLUEPRINT  F STRESS  H ${((state.jointMode||'weld').toUpperCase())}  Q/E ROTATE  E PISTON  V SELECT  J PIN  X DELETE  CTRL+Z UNDO  C CLEAR  B BLAST  ? HELP  M MUTE`,12,792);
  if(state.hoveredPart&&CATALOG[state.hoveredPart]){
    const spec=CATALOG[state.hoveredPart],x=Math.max(12,Math.min(920,(state.pointer?.x||640)-150));
    panel(ctx,x,490,300,150,'rgba(12,34,46,.98)');
    ctx.fillStyle='#9af1ed';ctx.font='bold 19px system-ui';ctx.fillText(spec.label,x+16,520);
    ctx.fillStyle='#fff0d0';ctx.font='bold 16px system-ui';
    ctx.fillText(`MASS ${spec.mass} kg  ·  STRENGTH ${(spec.strength*100).toFixed(0)} kN`,x+16,552);
    ctx.fillText(`COST $${spec.cost}  ·  ${spec.radius?'ROUND':'LENGTH '+spec.w+' px'}`,x+16,579);
    ctx.fillStyle='#f3cc7a';ctx.font='bold 14px system-ui';
    ctx.fillText(state.hoveredPart==='piston'?'EXTENDS TO PUSH / BRACE':'BUILT FOR LOADS AND IMPACTS',x+16,610);
  }
}

export function chooseToolbar(state,point){
  const names=Object.keys(CATALOG);
  if(point.y>=674&&point.y<=720){
    const kind=names[Math.floor((point.x-8)/174)];
    if(kind)state.selected=kind;
  }else if(point.y>=725&&point.y<=771&&point.x<1065){
    const kind=names[6+Math.floor((point.x-8)/174)];
    if(kind)state.selected=kind;
  }
}

export function drawBlueprintGrid(ctx){
  ctx.fillStyle='rgba(91,210,232,.12)';
  for(let x=0;x<1280;x+=24)ctx.fillRect(x,168,1,500);
  for(let y=168;y<668;y+=24)ctx.fillRect(0,y,1280,1);
}
