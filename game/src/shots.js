import { makePart } from './part-factory.js';
import { connectParts } from './joints.js';
import { advanceWorld } from './physics-world.js';
import { driveMotors } from './motors-and-thrusters.js';
import { updateJointStress } from './joints.js';
import { burst, updateParticles } from './particles.js';
import { detonateBarrels } from './explosives.js';

export function stageShot(name, state, particles, random) {
  const world = state.world;
  state.screen = 'game';
  if (name === 'build') {
    state.mode = 'BUILD';
    const deck=[makePart(world,'plank',455,506),makePart(world,'plank',565,506),makePart(world,'plank',675,506),makePart(world,'plank',785,506)];
    for(let i=0;i<deck.length-1;i++)connectParts(world,deck[i],deck[i+1],{x:(deck[i].position.x+deck[i+1].position.x)/2,y:506});
    const brace=makePart(world,'girder',566,550,Math.PI/2);
    connectParts(world,deck[1],brace,{x:566,y:513});
    state.spent+=74;
    state.banner='BUILD A WAY ACROSS THE RAVINE';
  }
  if (name === 'collapse') {
    const bridge=[490,602,714,826].map(x=>makePart(world,'plank',x,505));
    for(let i=0;i<bridge.length-1;i++)connectParts(world,bridge[i],bridge[i+1],{x:(bridge[i].position.x+bridge[i+1].position.x)/2,y:505});
    const supportA=makePart(world,'plank',548,545,Math.PI/2);
    const supportB=makePart(world,'plank',770,545,Math.PI/2);
    connectParts(world,bridge[0],supportA,{x:548,y:505});
    connectParts(world,bridge[2],supportB,{x:770,y:505});
    makePart(world,'crate',630,445);
    const tower=[makePart(world,'stone',1010,545),makePart(world,'stone',1010,493),makePart(world,'stone',1010,441)];
    for(let i=0;i<tower.length-1;i++)connectParts(world,tower[i],tower[i+1],{x:1010,y:519-i*52});
    const bell=makePart(world,'wheel',1010,386);
    bell.plugin.kind='bell';
    connectParts(world,tower[2],bell,{x:1010,y:412});
    makePart(world,'blast',855,465);
    state.spent+=234;
    state.mode = 'SIMULATE';
    detonateBarrels(world,undefined,undefined,(x,y)=>{
      burst(particles,x,y,'#ffb34e',36,random);
      particles.push({x,y,vx:0,vy:0,size:28,life:.8,max:.8,color:'#ffe08a',ring:true});
    });
  } else if (name === 'result') {
    state.reached = true; state.mode = 'BUILD'; state.banner = 'GOAL REACHED!  •  3 STARS'; state.best = 3;
    for(const body of world.parts)window.Matter.Body.setPosition(body,{x:body.position.x+740,y:body.position.y});
  } else if (name === 'cover') {
    state.mode = 'SIMULATE'; state.banner = 'AIRBORNE  •  GAP RUN'; state.bannerTime = 20;state.airtime='2.4';
  }
  const steps = name === 'cover' ? 55 : name === 'collapse' ? 45 : 0;
  for(let i=0;i<steps;i++){
    driveMotors(world);
    advanceWorld(world);
    updateJointStress(world,(x,y)=>{state.banner='JOINT SNAPPED!';state.bannerTime=20;burst(particles,x,y,'#ffd56d',12,random);});
    updateParticles(particles,1/60);
    state.world.impacts.length=0;
  }
  if(name==='cover'){
    const cart=world.parts.find(part=>part.plugin.kind==='girder');
    state.banner=cart&&cart.position.x>600?'AIRBORNE!  •  GAP RUN':'RAVINE RUN  •  SIMULATE';
  }
  if(name==='collapse'){
    const bell=world.parts.find(part=>part.plugin.kind==='bell');
    if(bell)window.Matter.Body.setVelocity(bell,{x:4.5,y:7});
    particles.push({x:855,y:465,vx:0,vy:0,size:72,life:.8,max:.8,color:'#ffe08a',ring:true});
    state.banner='BLAST WAVE!  •  BELL AIRBORNE';
  }
  state.bannerTime=20;
  if (name === 'result') state.screen = 'result';
  return state;
}
