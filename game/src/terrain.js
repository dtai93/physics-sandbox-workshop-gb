export function drawTerrain(ctx, width, height, time = 0) {
  const floor = 580;
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#f28b70'); sky.addColorStop(.52, '#f2bd78'); sky.addColorStop(1, '#62505a');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#edc579'; ctx.beginPath(); ctx.arc(1005, 120, 55, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#bf7064'; ctx.beginPath(); ctx.moveTo(0,400); ctx.lineTo(130,230); ctx.lineTo(280,390); ctx.lineTo(470,208); ctx.lineTo(670,402); ctx.lineTo(845,245); ctx.lineTo(1070,410); ctx.lineTo(1190,260); ctx.lineTo(width,390); ctx.lineTo(width,floor); ctx.lineTo(0,floor); ctx.fill();
  ctx.fillStyle='rgba(102,61,67,.28)';ctx.beginPath();ctx.moveTo(0,455);ctx.lineTo(135,300);ctx.lineTo(295,446);ctx.lineTo(470,270);ctx.lineTo(685,455);ctx.lineTo(850,309);ctx.lineTo(1075,458);ctx.lineTo(1195,327);ctx.lineTo(width,435);ctx.lineTo(width,floor);ctx.lineTo(0,floor);ctx.fill();
  ctx.strokeStyle='rgba(247,184,121,.38)';ctx.lineWidth=3;
  for(let row=0;row<5;row++){const y=458+row*24;ctx.beginPath();ctx.moveTo(0,y);for(let x=0;x<=width;x+=80)ctx.lineTo(x,y+Math.sin(x*.018+row)*5);ctx.stroke();}
  ctx.fillStyle='rgba(255,230,167,.75)';
  for(const x of [32,78,390,877,940,1236]){ctx.beginPath();ctx.moveTo(x,580);ctx.lineTo(x-7,566);ctx.lineTo(x+2,573);ctx.lineTo(x+8,562);ctx.lineTo(x+9,580);ctx.fill();}
  ctx.fillStyle='rgba(255,234,190,.34)';
  for(let i=0;i<4;i++){const x=((i*317+95+time*3)%1400)-70,y=95+i*34;ctx.beginPath();ctx.ellipse(x,y,38,8,0,0,Math.PI*2);ctx.ellipse(x+25,y+4,25,6,0,0,Math.PI*2);ctx.fill();}
  ctx.fillStyle = '#96534f'; ctx.fillRect(0,floor,436,140); ctx.fillRect(840,floor,width-840,140);
  ctx.fillStyle = '#cd9560'; ctx.fillRect(0,floor,436,9); ctx.fillRect(840,floor,width-840,9);
  ctx.strokeStyle = '#d7a06a'; ctx.lineWidth = 2;
  for (let x = 20; x < 420; x += 68) { ctx.beginPath(); ctx.moveTo(x, floor + 24); ctx.lineTo(x + 36, floor + 24); ctx.stroke(); }
  for (let x = 860; x < 1260; x += 72) { ctx.beginPath(); ctx.moveTo(x, floor + 28); ctx.lineTo(x + 34, floor + 28); ctx.stroke(); }
  ctx.fillStyle = '#503d43'; ctx.fillRect(435,floor,406,140);
  for (let i=0;i<8;i++){const y=610+i*16;ctx.strokeStyle=i%2?'#70464a':'#392f3d';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(465,y);ctx.lineTo(815,y+Math.sin(i+time)*2);ctx.stroke();}
  ctx.fillStyle='#f8d787';ctx.fillRect(1153,403,6,177);ctx.fillStyle='#f15c4f';ctx.beginPath();ctx.moveTo(1159,407);ctx.lineTo(1220,426);ctx.lineTo(1159,445);ctx.fill();
  ctx.fillStyle='#ffe0a2';ctx.font='bold 14px system-ui';ctx.fillText('FINISH',1150,390);
  ctx.fillStyle='#e2bc7e';ctx.font='12px system-ui';ctx.fillText('0m',18,570);ctx.fillText('12m',1200,570);
}
