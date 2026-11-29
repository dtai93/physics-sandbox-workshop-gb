import { WIDTH, HEIGHT, STEP_MS } from './config.js';
import { CATALOG } from './parts-catalog.js';
import { seededRandom } from './random.js';
import { createGameState, toggleSimulation } from './game-state.js';
import { advanceWorld, installCollisions } from './physics-world.js';
import { placePart, pickPart, eraseAt, undoPart, clearBuild } from './build-tools.js';
import { connectParts, updateJointStress } from './joints.js';
import { driveMotors } from './motors-and-thrusters.js';
import { detonateBarrels } from './explosives.js';
import { burst, dustCloud, shockwave, updateParticles } from './particles.js';
import { drawTerrain } from './terrain.js';
import { drawWorld } from './render-world.js';
import { drawHud, drawToolbar, drawBlueprintGrid, chooseToolbar } from './hud.js';
import { installInput } from './input.js';
import { stageShot } from './shots.js';
import { updateGapGoal } from './goals.js';
import { createAudio } from './audio.js';
import { drawScreens, handleScreenClick, handleScreenKey } from './screens.js';
import { createStrobeCam, recordStrobe, drawStrobe } from './strobe-cam.js';
import { drawBlueprintGhost } from './blueprint-ghost.js';
import { predictStress } from './stress-preview.js';

const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d');
const seed=Number(new URLSearchParams(location.search).get('seed')||1)>>>0;
const shot=new URLSearchParams(location.search).get('shot');
const random=seededRandom(seed),particles=[];
const strobe=createStrobeCam();
const audio=createAudio();
let state=createGameState(shot==='cover'||shot==='build'||shot==='result'?4:shot==='collapse'?6:0),pointer={x:640,y:360},pinStart=null,accumulator=0,last=performance.now();
let vignette=null;

function bindCollisions(){
  installCollisions(state.world,(x,y,pair,speed)=>{
    const body=pair.bodyA.plugin?.kind?pair.bodyA:pair.bodyB;
    const color=body.plugin?.kind==='girder'?'#9bd2d0':body.plugin?.kind==='stone'?'#d8c6a5':'#e0ad68';
    if(pair.bodyA.label==='ground'||pair.bodyB.label==='ground')dustCloud(particles,x,y,random);
    else burst(particles,x,y,color,Math.min(18,Math.round(speed*1.2)),random);
    if(speed>8)shockwave(particles,x,y,'#fff0c1');
    if(speed>7)audio.play(body.plugin?.kind==='girder'?'clang':'wood');
  });
}
bindCollisions();

function advanceCoach(step){
  if(state.levelIndex!==0)return;
  state.coachStep=Math.max(state.coachStep,step);
  if(state.coachStep>=3){state.coachVisible=false;localStorage.setItem('rivet-ravine.coached','1');}
}

function reset(levelIndex=state.levelIndex,screen='game'){
  Object.assign(state,createGameState(levelIndex));state.screen=screen;state.mode='BUILD';particles.length=0;pinStart=null;accumulator=0;bindCollisions();
}

function blast(){
  detonateBarrels(state.world,undefined,undefined,(x,y)=>{
    burst(particles,x,y,'#ffb34e',36,random);
    shockwave(particles,x,y);
    audio.play('blast');
    state.banner='BLAST WAVE!';state.bannerTime=1.6;
  });
}

installInput(canvas,state,{
  toggle:()=>{toggleSimulation(state);accumulator=0;if(state.coachVisible)advanceCoach(3);},
  reset,
  selectKey:key=>{const match=Object.entries(CATALOG).find(([,part])=>part.key===key);if(match){state.selected=match[0];if(match[0]==='girder')advanceCoach(1);}},
  help:()=>{state.coachVisible=true;},
  toolbar:point=>{
    if(point.y>=725&&point.x>=1065)toggleSimulation(state);
    else {
      chooseToolbar(state,point);
      if(state.selected==='girder')advanceCoach(1);
    }
  },
  pointer:point=>{
    pointer=point;
    state.pointer=point;
    state.hoveredPart=point.y>=674&&point.y<725?Object.keys(CATALOG)[Math.floor((point.x-8)/174)]:null;
    if(state.grab)state.grab.pointB=point;
    if(state.drag){window.Matter.Body.setPosition(state.drag,point);}
  },
  buildClick:point=>{
    if(state.selected==='select'){state.drag=pickPart(state,point);return;}
    if(state.selected==='pin'){
      const body=pickPart(state,point);
      if(body&&pinStart&&body!==pinStart){connectParts(state.world,pinStart,body,point,state.jointMode||'weld');pinStart=null;state.banner=`${(state.jointMode||'WELD').toUpperCase()} ADDED`;}
      else if(body)pinStart=body;
      return;
    }
    if(state.levelIndex===6&&state.selected==='blast'&&state.world.parts.filter(part=>part.plugin.kind==='blast').length>=2){
      state.banner='LIMIT: 2 BLAST BARRELS';state.bannerTime=1.8;return;
    }
    placePart(state,point);
    if(state.coachVisible)advanceCoach(2);
  },
  grabStart:point=>{
    const body=pickPart(state,point);if(!body)return;
    const {Constraint,Composite,Vector}=window.Matter;
    state.grab=Constraint.create({bodyA:body,pointA:Vector.sub(point,body.position),pointB:point,stiffness:.16,damping:.22,length:0});
    Composite.add(state.world.engine.world,state.grab);
  },
  grabMove:point=>{if(state.grab)state.grab.pointB=point;},
  grabEnd:()=>{
    if(state.grab){window.Matter.Composite.remove(state.world.engine.world,state.grab);state.grab=null;}
    state.drag=null;
  },
  erase:()=>eraseAt(state,pointer),
  undo:()=>undoPart(state),
  clear:()=>{if(state.mode==='BUILD')clearBuild(state);},
  blast,
  preview:()=>{
    if(state.mode!=='BUILD')return;
    const result=predictStress(state.world);
    state.previewLoads=result.loads;
    state.prediction=result.failed?`PREDICTED: FAILS AT ${result.failed}`:'PREDICTED: HOLDS';
  },
  sound:()=>audio.play('ui'),
  mute:()=>{state.muted=audio.toggle();return state.muted;},
  screenKey:key=>{
    const level=state.levelIndex,screen=state.screen,handled=handleScreenKey(state,key);
    if(level!==state.levelIndex||(screen==='levels'&&state.screen==='game')||((screen==='result'||screen==='failed')&&(key==='enter'||key==='r')))reset(state.levelIndex,'game');
    return handled;
  },
  screenClick:point=>{
    const level=state.levelIndex,screen=state.screen;handleScreenClick(state,point);
    if(level!==state.levelIndex||(screen==='levels'&&state.screen==='game')||screen==='result'||screen==='failed')reset(state.levelIndex,'game');
  },
});

function update(){
  if(state.mode==='SIMULATE'&&state.screen!=='pause'){
    if(state.hitStop>0){state.hitStop--;state.cameraShake=Math.max(0,(state.cameraShake||0)-.7);}
    else {
      driveMotors(state.world,state.reverse?-1:1,state.pistonExtended);
      advanceWorld(state.world,state.slow);
      recordStrobe(strobe,state.world);
      state.cameraShake=Math.max(0,(state.cameraShake||0)-.45);
    }
    if(state.bannerTime>0)state.bannerTime-=STEP_MS/1000;
    if(state.hitStop<=0)updateJointStress(state.world,(x,y,failure)=>{
      const color=failure.a==='girder'||failure.b==='girder'?'#9bd2d0':'#e0ad68';
      burst(particles,x,y,color,22,random);shockwave(particles,x,y,'#ffca69');
      audio.play('snap');state.banner='JOINT SNAPPED!';state.bannerTime=1.8;
      state.peakStress=Math.max(state.peakStress,failure.percent);
      state.hitStop=2;state.cameraShake=8;
    });
    for(const joint of state.world.joints){
      if(joint.plugin.load>.8&&!joint.plugin.creakPlayed){audio.play('creak');joint.plugin.creakPlayed=true;}
      if(joint.plugin.load<.55)joint.plugin.creakPlayed=false;
    }
    state.peakStress=Math.max(state.peakStress,...state.world.joints.map(joint=>joint.plugin.load*100));
    if(state.screen==='game'&&updateGapGoal(state)){audio.play('goal');state.screen='result';}
  }else if(state.bannerTime>0)state.bannerTime-=STEP_MS/1000;
  updateParticles(particles,STEP_MS/1000);
}

function draw(){
  const dpr=window.devicePixelRatio||1;
  if(canvas.width!==Math.round(innerWidth*dpr)||canvas.height!==Math.round(innerHeight*dpr)){
    canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);
    vignette=ctx.createRadialGradient(WIDTH/2,HEIGHT/2,230,WIDTH/2,HEIGHT/2,740);
    vignette.addColorStop(0,'rgba(24,18,24,0)');vignette.addColorStop(1,'rgba(24,12,22,.58)');
  }
  ctx.setTransform(canvas.width/WIDTH,0,0,canvas.height/HEIGHT,0,0);
  drawTerrain(ctx,WIDTH,HEIGHT,state.world.elapsed,state.levelIndex);
  if(state.mode==='BUILD')drawBlueprintGrid(ctx);
  const framing={
    cover:{x:-440,y:-330,scale:1.55},
    build:{x:-96,y:-80,scale:1.15},
    collapse:{x:-220,y:0,scale:1},
  }[shot];
  if(framing){
    ctx.save();
    ctx.translate(framing.x+(state.cameraShake?Math.sin(state.world.elapsed*88)*state.cameraShake:0),framing.y);
    ctx.scale(framing.scale,framing.scale);
    if(shot==='collapse'){
      ctx.fillStyle='rgba(117,220,140,.13)';ctx.fillRect(990,430,190,130);
      ctx.strokeStyle='#8fe8a6';ctx.lineWidth=4;ctx.setLineDash([12,8]);ctx.strokeRect(990,430,190,130);ctx.setLineDash([]);
      ctx.fillStyle='#e6ffe7';ctx.font='bold 20px system-ui';ctx.fillText('TARGET ZONE',1004,422);
    }
    if(state.mode==='SIMULATE')drawBlueprintGhost(ctx,{...(state.savedBuild||{}),world:state.world},state.blueprintVisible!==false);
    drawStrobe(ctx,strobe,state.strobeVisible||state.slow||shot==='cover');
    drawWorld(ctx,state.world,particles,state.mode==='BUILD'?state.lastFailures:[],state.mode==='SIMULATE',state.mode==='BUILD'?state.previewLoads:null);
    ctx.restore();
  }else{
    if(state.mode==='SIMULATE')drawBlueprintGhost(ctx,{...(state.savedBuild||{}),world:state.world},state.blueprintVisible!==false);
    drawStrobe(ctx,strobe,state.strobeVisible||state.slow||shot==='cover');
    drawWorld(ctx,state.world,particles,state.mode==='BUILD'?state.lastFailures:[],state.mode==='SIMULATE',state.mode==='BUILD'?state.previewLoads:null);
  }
  if(state.slow&&state.mode==='SIMULATE'&&vignette){ctx.fillStyle=vignette;ctx.fillRect(0,0,WIDTH,HEIGHT);}
  if(state.screen==='game'&&state.mode==='BUILD'&&state.selected!=='select'&&state.selected!=='pin'){
    const spec=CATALOG[state.selected];ctx.globalAlpha=.48;ctx.fillStyle='#78ecf3';
    if(spec.radius){ctx.beginPath();ctx.arc(pointer.x,pointer.y,spec.radius,0,Math.PI*2);ctx.fill();}
    else ctx.fillRect(pointer.x-spec.w/2,pointer.y-spec.h/2,spec.w,spec.h);
    ctx.globalAlpha=1;
    ctx.fillStyle='#102b39';ctx.fillRect(pointer.x+12,pointer.y-45,160,40);
    ctx.fillStyle='#aaf4f5';ctx.font='bold 12px system-ui';ctx.fillText(spec.label,pointer.x+18,pointer.y-29);
    ctx.fillStyle='#e2f8f6';ctx.font='bold 11px system-ui';ctx.fillText(`${Math.round(spec.cost)}$  •  LEN ${spec.w??spec.radius*2}px  •  ${Math.round(state.angle*57.3)}°`,pointer.x+18,pointer.y-12);
  }
  drawHud(ctx,state);drawToolbar(ctx,state);drawScreens(ctx,state);
  window.__shotReady=true;
}

if(shot)stageShot(shot,state,particles,random,strobe);
if(state.shotPointer)pointer=state.shotPointer;
function frame(now){
  if(!shot){
    accumulator+=Math.min(.25,(now-last)/1000)*1000;last=now;
    let count=0;while(accumulator>=STEP_MS&&count<10){if(state.mode==='SIMULATE')update();accumulator-=STEP_MS;count++;}
  }
  draw();requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
