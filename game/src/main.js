const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const seed = Number(new URLSearchParams(location.search).get('seed') || 1) >>> 0;
const { Engine } = window.Matter;
const engine = Engine.create();
engine.gravity.y = 1.1;

function paint() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  const width = innerWidth, height = innerHeight;
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#f18b64'); sky.addColorStop(.55, '#f8c779'); sky.addColorStop(1, '#573d4c');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#e6b56c'; ctx.beginPath(); ctx.arc(width * .78, height * .21, 54, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a75d55'; ctx.beginPath(); ctx.moveTo(0,height*.60); ctx.lineTo(width*.16,height*.36); ctx.lineTo(width*.31,height*.57); ctx.lineTo(width*.49,height*.31); ctx.lineTo(width*.7,height*.59); ctx.lineTo(width*.87,height*.4); ctx.lineTo(width,height*.57); ctx.lineTo(width,height); ctx.lineTo(0,height); ctx.fill();
  const ground = height * .78;
  ctx.fillStyle = '#292a35'; ctx.beginPath(); ctx.moveTo(0,ground); ctx.lineTo(width*.34,ground); ctx.lineTo(width*.42,height); ctx.lineTo(0,height); ctx.moveTo(width*.65,height); ctx.lineTo(width*.73,ground); ctx.lineTo(width,ground); ctx.lineTo(width,height); ctx.fill();
  ctx.fillStyle = '#d7a45c'; ctx.fillRect(0,ground,width*.34,7); ctx.fillRect(width*.73,ground,width*.27,7);
  ctx.strokeStyle = '#92704d'; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(width*.13,ground-35); ctx.lineTo(width*.34,ground-35); ctx.stroke();
  ctx.strokeStyle = '#d99c57'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(width*.13,ground-43); ctx.lineTo(width*.34,ground-43); ctx.stroke();
  ctx.fillStyle='#284953'; ctx.fillRect(width*.18,ground-103,130,20); ctx.fillStyle='#d5a35b'; ctx.fillRect(width*.18,ground-107,130,6);
  for(let i=0;i<2;i++){ctx.beginPath();ctx.fillStyle='#20242e';ctx.arc(width*(.2+i*.085),ground-70,16,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#e7b66b';ctx.lineWidth=4;ctx.stroke();}
  ctx.fillStyle='#f6d893'; ctx.font='bold 30px system-ui'; ctx.fillText('RIVET RAVINE',28,44);
  ctx.font='bold 17px system-ui'; ctx.fillText('THE GRAVITY WORKSHOP  •  GAP RUN',30,72);
  ctx.fillStyle='#15394b'; ctx.fillRect(26,96,164,37); ctx.fillStyle='#a9eaff'; ctx.fillText('BUILD  |  LEVEL 01',38,121);
  ctx.fillStyle='#13222d'; ctx.fillRect(width*.35,18,width*.30,91);
  ctx.fillStyle='#ffd576'; ctx.font='bold 15px system-ui'; ctx.fillText('GOAL  •  GAP RUN',width*.37,43);
  ctx.fillStyle='#fff4dc'; ctx.fillText('□ Cart reaches the flag',width*.37,68); ctx.fillText('☆ ☆ ☆',width*.37,92);
  ctx.fillStyle='#12232d'; ctx.fillRect(width-195,18,176,77); ctx.fillStyle='#ffe1a1'; ctx.font='bold 14px system-ui'; ctx.fillText('BUDGET  $120 / 420',width-182,44); ctx.fillText('PARTS  04     TIME  00:00',width-182,70);
  ctx.fillStyle='#101a25';ctx.fillRect(0,height-88,width,88);ctx.fillStyle='#efc77e';ctx.font='bold 13px system-ui';
  ctx.fillText('1 WOOD $12    2 STEEL $24    3 ROPE $8    4 WHEEL $18    5 MOTOR $36    6 CRATE $15    0 BLAST $30      SPACE PLAY',22,height-52);
  ctx.fillStyle='#b9d1df';ctx.fillText('SNAP GRID  •  CLICK TO PLACE  •  V SELECT  •  J PIN  •  X DELETE',22,height-25);
  requestAnimationFrame(paint);
}
Engine.update(engine, 1000 / 60);
window.__shotReady = true;
requestAnimationFrame(paint);
