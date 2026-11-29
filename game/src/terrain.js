const SCENES = {
  canyon: { sky: ['#e66d61', '#f1b56e', '#66505a'], far: '#a95861', mid: '#754955', rock: '#96534f', trim: '#cd9560' },
  mill: { sky: ['#354b62', '#b26b58', '#343941'], far: '#59616b', mid: '#424750', rock: '#50515a', trim: '#e18a55' },
  yard: { sky: ['#4c6870', '#c18763', '#47454a'], far: '#65736e', mid: '#47554f', rock: '#616056', trim: '#d9aa67' },
};

function ridge(ctx, color, shift, yOffset) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-20, 580);
  for (let x = -20; x <= 1320; x += 95) {
    const y = 225 + ((x * 17 + shift) % 147) + yOffset;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(1300, 590); ctx.lineTo(-20, 590); ctx.closePath(); ctx.fill();
}

function drawMillProps(ctx, yard) {
  const steel = yard ? '#303e3e' : '#303943', light = yard ? '#b88455' : '#d4774f';
  ctx.fillStyle = steel;
  for (const x of [70, 180, 1030, 1160]) {
    ctx.fillRect(x, 336, 18, 244); ctx.fillRect(x - 25, 350, 68, 13);
    ctx.strokeStyle = light; ctx.lineWidth = 5; ctx.beginPath();
    ctx.moveTo(x + 8, 345); ctx.lineTo(x + 8, 280); ctx.lineTo(x + 85, 280); ctx.stroke();
    ctx.fillStyle = '#e6b76c'; ctx.fillRect(x + 74, 275, 16, 11); ctx.fillStyle = steel;
  }
  ctx.fillStyle = yard ? '#66746d' : '#4e5961';
  ctx.fillRect(535, 266, 158, 94); ctx.fillRect(554, 246, 120, 21);
  ctx.strokeStyle = light; ctx.lineWidth = 5; ctx.strokeRect(535, 266, 158, 94);
  ctx.fillStyle = '#f4c572'; ctx.font = 'bold 16px system-ui'; ctx.fillText(yard ? 'RAVINE WORKS' : 'IRONWIND MILL', 545, 315);
}

export function drawTerrain(ctx, width, height, time = 0, levelIndex = 0) {
  const floor = 580, key = levelIndex === 4 ? 'mill' : levelIndex === 6 ? 'yard' : 'canyon';
  const scene = SCENES[key], sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, scene.sky[0]); sky.addColorStop(.52, scene.sky[1]); sky.addColorStop(1, scene.sky[2]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = key === 'canyon' ? '#f3d086' : '#ffd18a';
  ctx.beginPath(); ctx.arc(key === 'mill' ? 1000 : 210, 115, 49, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 16; i++) {
    const x = (i * 91 + 24) % width, y = 36 + (i * 53) % 180;
    ctx.fillStyle = i % 3 ? 'rgba(255,235,195,.24)' : 'rgba(255,174,121,.26)';
    ctx.beginPath(); ctx.ellipse(x, y, 35 + (i % 4) * 7, 5 + i % 3, 0, 0, Math.PI * 2); ctx.fill();
  }
  ridge(ctx, scene.far, 7, 15);
  ridge(ctx, scene.mid, 31, 74);
  ctx.strokeStyle = key === 'canyon' ? 'rgba(247,184,121,.43)' : 'rgba(227,177,124,.3)';
  ctx.lineWidth = 3;
  for (let row = 0; row < 7; row++) {
    const y = 430 + row * 21;
    ctx.beginPath(); ctx.moveTo(0, y);
    for (let x = 0; x <= width; x += 80) ctx.lineTo(x, y + Math.sin(x * .018 + row) * 5);
    ctx.stroke();
  }
  if (key !== 'canyon') drawMillProps(ctx, key === 'yard');
  ctx.fillStyle = scene.rock; ctx.fillRect(0, floor, 436, 140); ctx.fillRect(840, floor, width - 840, 140);
  ctx.fillStyle = scene.trim; ctx.fillRect(0, floor, 436, 10); ctx.fillRect(840, floor, width - 840, 10);
  ctx.fillStyle = '#503d43'; ctx.fillRect(435, floor, 406, 140);
  for (let i = 0; i < 10; i++) {
    const y = 603 + i * 15;
    ctx.strokeStyle = i % 2 ? 'rgba(35,37,42,.4)' : 'rgba(238,193,137,.35)';
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(436, y + Math.sin(i + time) * 2);
    ctx.moveTo(840, y); ctx.lineTo(1280, y + Math.sin(i + time) * 2); ctx.stroke();
  }
  ctx.fillStyle = '#f8d787'; ctx.fillRect(1153, 403, 6, 177);
  ctx.fillStyle = '#f15c4f'; ctx.beginPath(); ctx.moveTo(1159, 407); ctx.lineTo(1220, 426); ctx.lineTo(1159, 445); ctx.fill();
  ctx.fillStyle = '#ffe0a2'; ctx.font = 'bold 14px system-ui'; ctx.fillText('FINISH', 1150, 390);
  ctx.fillStyle = '#e2bc7e'; ctx.font = 'bold 13px system-ui'; ctx.fillText('0m', 18, 570); ctx.fillText('12m', 1200, 570);
}
