export function burst(particles, x, y, color, count = 14, random = () => .5) {
  for(let i=0;i<count;i++){
    const angle=random()*Math.PI*2, speed=1+random()*5, life=.45+random()*.65;
    particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-2,size:2+random()*4,life,max:life,color});
  }
}

export function updateParticles(particles, dt) {
  for(let i=particles.length-1;i>=0;i--){
    const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.life-=dt;
    if(p.life<=0)particles.splice(i,1);
  }
}
