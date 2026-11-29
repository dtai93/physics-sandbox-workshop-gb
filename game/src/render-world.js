import { drawMaterial } from './render-materials.js';

const leaders = [];
const labelBoxes = [];

export function drawWorld(ctx, world, particles, weakPoints = [], showStress = true, previewLoads = null) {
  for(const body of world.parts){
    const speed=Math.hypot(body.velocity.x,body.velocity.y);
    if(speed>3){
      ctx.strokeStyle=`rgba(255,221,157,${Math.min(.62,speed/24)})`;
      ctx.lineWidth=Math.min(5,1+speed/5);ctx.beginPath();
      ctx.moveTo(body.position.x,body.position.y);
      ctx.lineTo(body.position.x-body.velocity.x*7,body.position.y-body.velocity.y*7);
      ctx.stroke();
    }
    ctx.fillStyle='rgba(25,28,33,.22)';ctx.beginPath();ctx.ellipse(body.position.x+5,Math.min(582,body.position.y+body.bounds.max.y-body.position.y+8),Math.max(14,(body.bounds.max.x-body.bounds.min.x)*.42),6,0,0,Math.PI*2);ctx.fill();
    drawMaterial(ctx,body);
    if(body.plugin.vehicle){
      ctx.save();ctx.translate(body.position.x,body.position.y);ctx.rotate(body.angle);
      ctx.fillStyle='#d85f43';ctx.fillRect(-39,-38,55,31);
      ctx.fillStyle='#a8e3e7';ctx.fillRect(-32,-33,17,13);ctx.fillRect(-11,-33,18,13);
      ctx.fillStyle='#f4c86e';ctx.fillRect(-39,-9,55,4);
      ctx.fillStyle='#f7e1b5';ctx.font='bold 6px system-ui';ctx.fillText('RAVINE WORKS',-37,-14);
      ctx.fillStyle='#f2d8af';ctx.beginPath();ctx.arc(-14,-42,8,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#e65d4e';ctx.beginPath();ctx.arc(-14,-46,9,Math.PI,Math.PI*2);ctx.fill();
      ctx.fillStyle='#24313a';ctx.beginPath();
      if(world.goalReached)ctx.arc(-17,-42,1.5,0,Math.PI*2);
      else if(world.failures.length)ctx.arc(-17,-42,2.2,0,Math.PI*2);
      else ctx.arc(-17,-42,1.5,0,Math.PI*2);
      ctx.fill();
      ctx.strokeStyle='#7d403a';ctx.lineWidth=1.5;ctx.beginPath();
      if(world.goalReached)ctx.arc(-12,-38,3,Math.PI,Math.PI*2);
      else if(world.failures.length)ctx.arc(-12,-39,3,0,Math.PI);
      else ctx.moveTo(-14,-38),ctx.lineTo(-10,-38);
      ctx.stroke();
      ctx.fillStyle='#fff0d0';ctx.font='bold 11px system-ui';ctx.fillText('3.5 t',24,-12);
      ctx.fillStyle='#f7e6bd';ctx.font='bold 9px system-ui';ctx.fillText('PIP',-24,-55);
      ctx.restore();
    }
    if(body.plugin.kind==='crate'){
      const x=body.position.x,y=body.position.y-body.bounds.max.y+body.position.y-14;
      ctx.fillStyle='#f0bd83';ctx.beginPath();ctx.arc(x,y,11,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#e3c66e';ctx.beginPath();ctx.arc(x,y-3,12,Math.PI,Math.PI*2);ctx.fill();
      ctx.fillStyle='#2d3439';ctx.fillRect(x-4,y-1,2,2);ctx.fillRect(x+3,y-1,2,2);
      ctx.strokeStyle='#8c5549';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y+3,4,.2,Math.PI-.2);ctx.stroke();
    }
  }
  leaders.length = 0;
  for (const joint of world.joints) leaders.push(joint);
  leaders.sort((a,b)=>b.plugin.load-a.plugin.load);
  leaders.length = Math.min(4, leaders.length);
  labelBoxes.length = 0;
  for(const joint of world.joints){
    const a=joint.bodyA.position,b=joint.bodyB.position;
    const va=window.Matter.Vector.rotate(joint.pointA,joint.bodyA.angle),vb=window.Matter.Vector.rotate(joint.pointB,joint.bodyB.angle);
    const px=a.x+va.x,py=a.y+va.y;
    const load=previewLoads?previewLoads[joint.plugin.id]||0:joint.plugin.load;
    ctx.strokeStyle=load>1?'#f05549':load>.65?'#f1bd52':'#73d99a';ctx.lineWidth=load>.65?4:3;
    ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(b.x+vb.x,b.y+vb.y);ctx.stroke();
    ctx.fillStyle=ctx.strokeStyle;
    if(joint.plugin.mode==='hinge'){ctx.beginPath();ctx.arc(px,py,6,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#f8e6bd';ctx.lineWidth=2;ctx.stroke();}
    else {ctx.fillRect(px-5,py-5,10,10);ctx.strokeStyle='#f8e6bd';ctx.lineWidth=1;ctx.strokeRect(px-5,py-5,10,10);}
    if(showStress&&leaders.includes(joint)){
      const percent=Math.round(joint.plugin.load*100),kn=(joint.plugin.load*(joint.plugin.strength*110+12)*.08).toFixed(1);
      let labelY=py-14;
      while(labelBoxes.some(box=>Math.abs(px-box.x)<76&&Math.abs(labelY-box.y)<23))labelY-=24;
      labelBoxes.push({x:px,y:labelY});
      ctx.fillStyle='#18252b';ctx.fillRect(px-38,labelY-15,76,21);
      ctx.fillStyle='#fff0d0';ctx.font='bold 12px system-ui';ctx.textAlign='center';
      ctx.fillText(`${kn} kN  ${percent}%`,px,labelY);ctx.textAlign='left';
    }
  }
  for(const [index,failure] of world.failures.entries()){
    ctx.fillStyle='#771e2a';ctx.beginPath();ctx.arc(failure.x,failure.y,14,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#ffcf61';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#fff4db';ctx.font='bold 13px system-ui';ctx.textAlign='center';
    ctx.fillText(String(index+1),failure.x,failure.y+5);ctx.textAlign='left';
  }
  for(const failure of weakPoints){
    ctx.strokeStyle='rgba(255,73,71,.75)';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(failure.x,failure.y,17,0,Math.PI*2);ctx.stroke();
  }
  for(const p of particles){
    ctx.globalAlpha=Math.max(0,p.life/p.max);
    if(p.ring){
      ctx.strokeStyle=p.color;ctx.lineWidth=7*p.life/p.max+1;ctx.beginPath();
      ctx.arc(p.x,p.y,p.size+(1-p.life/p.max)*(p.radius||95),0,Math.PI*2);ctx.stroke();
    }else if(p.dust){
      ctx.fillStyle=p.color;ctx.beginPath();ctx.ellipse(p.x,p.y,p.size*1.35,p.size*.72,0,0,Math.PI*2);ctx.fill();
    }else{
      ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
    }
  }
  ctx.globalAlpha=1;
}
