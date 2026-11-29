const patternCache = new WeakMap();

function materialPatterns(ctx) {
  let patterns = patternCache.get(ctx);
  if (patterns) return patterns;
  const wood = document.createElement('canvas');
  wood.width = 64; wood.height = 16;
  const woodCtx = wood.getContext('2d');
  woodCtx.fillStyle = '#a66b42'; woodCtx.fillRect(0, 0, 64, 16);
  woodCtx.strokeStyle = 'rgba(255,209,139,.55)'; woodCtx.lineWidth = 1;
  for (let y = 3; y < 16; y += 5) {
    woodCtx.beginPath(); woodCtx.moveTo(0, y); woodCtx.bezierCurveTo(18, y - 3, 43, y + 3, 64, y - 1); woodCtx.stroke();
  }
  const steel = document.createElement('canvas');
  steel.width = 40; steel.height = 16;
  const steelCtx = steel.getContext('2d');
  steelCtx.fillStyle = '#557f88'; steelCtx.fillRect(0, 0, 40, 16);
  steelCtx.fillStyle = 'rgba(226,241,222,.2)';
  for (let x = 4; x < 40; x += 12) steelCtx.fillRect(x, 2, 2, 12);
  patterns = { plank: ctx.createPattern(wood, 'repeat'), girder: ctx.createPattern(steel, 'repeat') };
  patternCache.set(ctx, patterns);
  return patterns;
}

export function drawMaterial(ctx, body) {
  const kind = body.plugin.kind;
  const verts = body.vertices;
  ctx.save();
  ctx.translate(body.position.x, body.position.y);
  ctx.rotate(body.angle);
  if(kind==='bell'){
    ctx.fillStyle='#bd762f';ctx.beginPath();ctx.moveTo(-15,-12);ctx.quadraticCurveTo(-17,5,-25,14);ctx.quadraticCurveTo(0,22,25,14);ctx.quadraticCurveTo(17,5,15,-12);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#ffe08a';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#f8c65f';ctx.fillRect(-18,-16,36,6);ctx.beginPath();ctx.arc(0,17,5,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='rgba(255,244,190,.65)';ctx.fillRect(-9,-9,4,19);
  } else if (kind === 'wheel' || kind === 'motor') {
    const r = kind === 'motor' ? 23 : 22;
    if(Math.abs(body.angularVelocity)>.12){
      ctx.strokeStyle='rgba(255,228,173,.48)';ctx.lineWidth=3;
      for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(0,0,r+4+i*3,-.6+i*.12,.6+i*.12);ctx.stroke();}
    }
    ctx.fillStyle = '#171d25'; ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle = kind === 'motor' ? '#e79d50' : '#87949a'; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = '#c9d2c8'; ctx.lineWidth = 2;
    for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(a)*4,Math.sin(a)*4);ctx.lineTo(Math.cos(a)*(r-5),Math.sin(a)*(r-5));ctx.stroke();}
    ctx.fillStyle='#f2ca75';ctx.beginPath();ctx.arc(0,0,5,0,Math.PI*2);ctx.fill();
    if(kind==='motor'){ctx.fillStyle='#fff0c4';ctx.font='bold 10px system-ui';ctx.fillText('M',-4,3);}
  } else if(kind==='balloon'){
    ctx.fillStyle='#e65d50';ctx.beginPath();ctx.ellipse(0,0,20,24,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#ffcf91';ctx.lineWidth=2;ctx.stroke();
    ctx.strokeStyle='rgba(255,230,190,.7)';ctx.lineWidth=2;
    for(let x=-10;x<=10;x+=10){ctx.beginPath();ctx.moveTo(x,-19);ctx.quadraticCurveTo(x+4,0,x,19);ctx.stroke();}
    ctx.fillStyle='#f6d084';ctx.beginPath();ctx.moveTo(-5,22);ctx.lineTo(5,22);ctx.lineTo(0,29);ctx.fill();
    ctx.strokeStyle='#ddc18d';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,28);ctx.lineTo(0,48);ctx.stroke();
  } else if(kind==='piston'){
    ctx.fillStyle='#455a61';ctx.fillRect(-36,-12,72,24);
    ctx.strokeStyle='#d2e0d9';ctx.lineWidth=2;
    for(let x=-27;x<=27;x+=9){ctx.beginPath();ctx.moveTo(x,-9);ctx.lineTo(x+4,9);ctx.stroke();}
    ctx.fillStyle='#d89d4c';ctx.fillRect(body.plugin.extended?0:-20,-5,body.plugin.extended?34:20,10);
    ctx.fillStyle='#e7e5d6';ctx.fillRect(body.plugin.extended?29: -2,-3,8,6);
    ctx.strokeStyle='#9ac5ca';ctx.lineWidth=2;ctx.strokeRect(-36,-12,72,24);
  } else {
    ctx.beginPath(); ctx.moveTo(verts[0].x-body.position.x,verts[0].y-body.position.y);
    for(let i=1;i<verts.length;i++){const v=verts[i];ctx.lineTo(v.x-body.position.x,v.y-body.position.y);}ctx.closePath();
    const patterns=materialPatterns(ctx);
    ctx.fillStyle=kind==='girder'?patterns.girder:kind==='plank'?patterns.plank:kind==='crate'?'#b57b43':kind==='blast'?'#b8493d':kind==='stone'?'#77756d':'#a66b42';ctx.fill();
    ctx.strokeStyle=kind==='girder'?'#b9d1c5':'#e5b46d';ctx.lineWidth=2;ctx.stroke();
    const width=kind==='crate'||kind==='blast'?36:112, height=kind==='crate'?36:kind==='blast'?44:14;
    if(kind==='plank'||kind==='girder'){
      ctx.strokeStyle=kind==='plank'?'#754934':'#34565f';ctx.lineWidth=2;
      for(let y=-height/2+4;y<height/2;y+=5){ctx.beginPath();ctx.moveTo(-width/2+5,y);ctx.lineTo(width/2-5,y+1);ctx.stroke();}
      if(kind==='girder'){
        ctx.fillStyle='#314f58';
        for(let x=-width/2+18;x<width/2-8;x+=25){ctx.beginPath();ctx.moveTo(x,-height/2+3);ctx.lineTo(x+10,0);ctx.lineTo(x,height/2-3);ctx.closePath();ctx.fill();}
        ctx.fillStyle='#e2c47e';for(let x=-width/2+12;x<width/2;x+=16){ctx.beginPath();ctx.arc(x,0,2.4,0,Math.PI*2);ctx.fill();}
      }
      if(kind==='plank'){
        ctx.fillStyle='#70442f';ctx.fillRect(-width/2,-height/2,7,height);ctx.fillRect(width/2-7,-height/2,7,height);
        ctx.strokeStyle='rgba(244,196,119,.75)';ctx.lineWidth=1;
        for(let y=-height/2+3;y<height/2;y+=4){ctx.beginPath();ctx.moveTo(-width/2+10,y);ctx.quadraticCurveTo(0,y-2,width/2-10,y+1);ctx.stroke();}
      }
    }else if(kind==='rope'){
      ctx.fillStyle='#705139';ctx.fillRect(-width/2,-3,width,6);
      ctx.strokeStyle='#e0bc81';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-width/2,0);ctx.quadraticCurveTo(0,13,width/2,0);ctx.stroke();
      ctx.strokeStyle='#f2d89d';for(let x=-width/2+5;x<width/2;x+=9){ctx.beginPath();ctx.moveTo(x,-2);ctx.lineTo(x+4,3);ctx.stroke();}
    }else if(kind==='spring'){
      ctx.fillStyle='#47545a';ctx.fillRect(-width/2,-height/2,8,height);ctx.fillRect(width/2-8,-height/2,8,height);
      ctx.strokeStyle='#e6c46f';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-width/2+8,0);
      for(let x=-width/2+12;x<width/2-8;x+=10)ctx.lineTo(x,(Math.round((x+width/2)/10)%2? -1:1)*5);
      ctx.lineTo(width/2-8,0);ctx.stroke();
    }else if(kind==='thruster'){
      ctx.fillStyle='#e7c879';ctx.fillRect(width/2-3,-height/2+5,9,height-10);
      ctx.fillStyle='#f18a55';ctx.beginPath();ctx.moveTo(width/2+6,-7);ctx.lineTo(width/2+25,0);ctx.lineTo(width/2+6,7);ctx.fill();
      ctx.fillStyle='#fff0b0';ctx.beginPath();ctx.moveTo(width/2+7,-3);ctx.lineTo(width/2+18,0);ctx.lineTo(width/2+7,3);ctx.fill();
    }else if(kind==='stone'){
      ctx.strokeStyle='rgba(239,225,199,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-width/2+3,-height/2+3);ctx.lineTo(width/2-3,-height/2+3);ctx.stroke();
      ctx.strokeStyle='rgba(47,48,48,.45)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-width/2+2,height/2-2);ctx.lineTo(width/2-2,height/2-2);ctx.stroke();
      ctx.strokeStyle='#d5b59a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-14,-18);ctx.lineTo(-5,-5);ctx.lineTo(-10,5);ctx.moveTo(11,-12);ctx.lineTo(4,-3);ctx.lineTo(13,11);ctx.stroke();
    }else if(kind==='crate'){
      ctx.strokeStyle='#70482f';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-15,-15);ctx.lineTo(15,15);ctx.moveTo(15,-15);ctx.lineTo(-15,15);ctx.stroke();
      ctx.fillStyle='#f4ddaa';ctx.font='bold 9px system-ui';ctx.fillText('R-01',-12,3);
    }else{ctx.fillStyle='#f6d083';ctx.font='bold 12px system-ui';ctx.fillText('TNT',-12,5);}
  }
  ctx.restore();
}
