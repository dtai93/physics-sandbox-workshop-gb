export function createStrobeCam() {
  return { samples: [], ticks: 0, path: [], time: 0 };
}

export function recordStrobe(cam, world) {
  cam.time = world.elapsed;
  cam.ticks++;
  if (cam.ticks % 6 !== 0) return;
  for (const body of world.parts) {
    if (!body.plugin.vehicle && Math.hypot(body.velocity.x, body.velocity.y) < 5) continue;
    cam.samples.push({
      x: body.position.x, y: body.position.y, angle: body.angle,
      w: body.bounds.max.x - body.bounds.min.x,
      h: body.bounds.max.y - body.bounds.min.y,
      kind: body.plugin.kind, vehicle: !!body.plugin.vehicle, time: world.elapsed,
    });
  }
  cam.samples = cam.samples.filter(sample => world.elapsed - sample.time < .9);
  const vehicle = world.parts.find(body => body.plugin.vehicle);
  if (vehicle) {
    cam.path.push({ x: vehicle.position.x, y: vehicle.position.y, time: world.elapsed });
    cam.path = cam.path.filter(point => world.elapsed - point.time < 2.5);
  }
}

export function drawStrobe(ctx, cam, enabled) {
  if (!enabled) return;
  for (const sample of cam.samples) {
    const alpha = Math.max(.06, .3 * (1 - Math.max(0, cam.time - sample.time)));
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(sample.x, sample.y); ctx.rotate(sample.angle);
    ctx.strokeStyle = sample.vehicle ? '#8df4ef' : '#ffe0a2'; ctx.lineWidth = 3;
    ctx.setLineDash([6, 5]); ctx.strokeRect(-sample.w / 2, -sample.h / 2, sample.w, sample.h);
    ctx.restore();
  }
  if (cam.path.length > 2) {
    ctx.save(); ctx.strokeStyle = '#9cf5ef'; ctx.fillStyle = '#eafff8';
    ctx.font = 'bold 14px system-ui';
    ctx.setLineDash([4, 7]); ctx.lineWidth = 2; ctx.beginPath();
    cam.path.forEach((point, i) => i ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
    ctx.stroke(); ctx.setLineDash([]);
    const first = cam.path[0], last = cam.path[cam.path.length - 1];
    ctx.fillText(`AIRTIME ${(last.time - first.time).toFixed(1)} s · ${(Math.abs(last.x - first.x) / 100).toFixed(1)} m`, last.x + 12, last.y - 20);
    const apex = cam.path.reduce((top, point) => point.y < top.y ? point : top, cam.path[0]);
    for (const [point, label] of [[apex, 'APEX'], [last, 'LAND']]) {
      ctx.beginPath(); ctx.moveTo(point.x, point.y - 13); ctx.lineTo(point.x, point.y + 13); ctx.stroke();
      ctx.fillText(label, point.x + 5, point.y - 16);
    }
    ctx.restore();
  }
}
