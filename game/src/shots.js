import { makePart } from './part-factory.js';
import { connectParts } from './joints.js';
import { advanceWorld } from './physics-world.js';
import { driveMotors } from './motors-and-thrusters.js';
import { updateJointStress } from './joints.js';
import { burst, updateParticles } from './particles.js';

export function stageShot(name, state, particles, random) {
  const world = state.world;
  state.screen = 'game';
  if (name === 'build') state.mode = 'BUILD';
  if (name === 'collapse') {
    const bridge=[490,602,714,826].map(x=>makePart(world,'plank',x,505));
    for(let i=0;i<bridge.length-1;i++)connectParts(world,bridge[i],bridge[i+1],{x:(bridge[i].position.x+bridge[i+1].position.x)/2,y:505});
    const supportA=makePart(world,'plank',548,545,Math.PI/2);
    const supportB=makePart(world,'plank',770,545,Math.PI/2);
    connectParts(world,bridge[0],supportA,{x:548,y:505});
    connectParts(world,bridge[2],supportB,{x:770,y:505});
    makePart(world,'crate',630,445);
    state.spent+=92;
    state.banner = 'JOINTS UNDER LOAD!'; state.mode = 'SIMULATE';
  } else if (name === 'result') {
    state.reached = true; state.mode = 'BUILD'; state.banner = 'GOAL REACHED!  •  3 STARS'; state.best = 3;
    for(const body of world.parts)window.Matter.Body.setPosition(body,{x:body.position.x+740,y:body.position.y});
  } else if (name === 'cover') {
    state.mode = 'SIMULATE'; state.banner = 'AIRBORNE  •  GAP RUN'; state.bannerTime = 20;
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
  if(name==='collapse')state.banner=world.broken?'JOINT SNAPPED!  •  BRIDGE FAILURE':'BRIDGE UNDER LOAD!  •  REBUILD';
  state.bannerTime=20;
  if (name === 'result') state.screen = 'result';
  return state;
}
