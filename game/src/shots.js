import { makePart } from './part-factory.js';
import { connectParts } from './joints.js';
import { advanceWorld } from './physics-world.js';
import { driveMotors } from './motors-and-thrusters.js';
import { updateJointStress } from './joints.js';
import { burst, updateParticles } from './particles.js';
import { detonateBarrels } from './explosives.js';
import { toggleSimulation } from './game-state.js';
import { recordStrobe } from './strobe-cam.js';
import { predictStress } from './stress-preview.js';

function runSteps(state,particles,random,count,slow=false,withMotors=true,strobe=null){
  for(let i=0;i<count;i++){
    if(withMotors)driveMotors(state.world);
    advanceWorld(state.world,slow);
    if(strobe)recordStrobe(strobe,state.world);
    updateJointStress(state.world,(x,y)=>burst(particles,x,y,'#ffd56d',14,random));
    updateParticles(particles,1/60);
    state.world.impacts.length=0;
  }
}

function pushTruck(state){
  const truck=state.world.parts.find(p=>p.plugin.vehicle);
  if(truck)window.Matter.Body.setVelocity(truck,{x:2,y:0});
}

export function stageShot(name,state,particles,random,strobe){
  state.screen='game';
  if(name==='cover'){
    state.savedBuild={parts:state.world.parts.map(part=>({kind:part.plugin.kind,x:part.position.x,y:part.position.y,angle:part.angle})),joints:[]};
    state.mode='SIMULATE';state.slow=true;state.banner='STRUCTURE FAILING  ·  TRUCK BRIDGE';
    pushTruck(state);runSteps(state,particles,random,39,true,true,strobe);
    state.lastFailures=state.world.failures.slice();
    state.banner=`STRUCTURE FAILING  ·  ${state.world.failures.length} SNAPS`;
    state.bannerTime=20;state.airtime='1.8';state.best=2;
  }else if(name==='build'){
    state.mode='BUILD';toggleSimulation(state);pushTruck(state);
    runSteps(state,particles,random,39,true,true,strobe);toggleSimulation(state);
    particles.length=0;
    state.selected='girder';state.prediction='PREDICTED: HOLDS';
    state.shotPointer={x:690,y:470};state.angle=.72;
    const brace=makePart(state.world,'girder',660,485,.72);
    const deck=state.world.parts.filter(p=>p.plugin.kind==='plank'||p.plugin.kind==='girder').filter(p=>p.position.x>380&&p.position.x<900);
    if(deck.length>3){
      connectParts(state.world,deck[2],brace,{x:620,y:470});
      connectParts(state.world,deck[4],brace,{x:710,y:500});
    }
    state.spent+=26;state.banner='BUILD IMPROVEMENT  ·  BRACE THE WEAK POINT';
    state.bannerTime=20;
    state.previewLoads=predictStress(state.world).loads;
    state.hoveredPart='girder';state.pointer={x:690,y:470};
  }else if(name==='collapse'){
    state.mode='SIMULATE';makePart(state.world,'blast',860,470);
    state.spent+=34;
    detonateBarrels(state.world,undefined,undefined,(x,y)=>{
      burst(particles,x,y,'#ffb34e',40,random);
      particles.push({x,y,vx:0,vy:0,size:36,life:1,max:1,color:'#ffe08a',ring:true});
    });
    runSteps(state,particles,random,50,false,false,strobe);
    state.banner='WATER TOWER DROP  ·  BLAST ZONE';
    state.bannerTime=20;
    for(const body of state.world.parts){
      if(body.plugin.kind==='stone')window.Matter.Body.setVelocity(body,{x:4,y:5});
    }
    runSteps(state,particles,random,24,false,false,strobe);
    state.lastFailures=state.world.failures.slice();
    particles.push({x:860,y:470,vx:0,vy:0,size:92,life:1,max:1,color:'#ffe08a',ring:true});
  }else if(name==='result'){
    state.reached=true;state.mode='BUILD';state.banner='GOAL REACHED!  ·  3 STARS';state.best=3;
    state.runCompare={previous:{peak:142,snaps:3,budget:620,time:8.4,stars:1},current:{peak:78,snaps:0,budget:620,time:6.2,stars:3}};
    state.screen='result';
  }
  return state;
}
