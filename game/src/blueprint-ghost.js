import { CATALOG } from './parts-catalog.js';

export function drawBlueprintGhost(ctx, build, enabled) {
  if (!enabled || !build || !Array.isArray(build.parts) || !build.parts.length) return;
  ctx.save(); ctx.strokeStyle = 'rgba(107,239,244,.58)'; ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  for (const part of build.parts) {
    const spec = CATALOG[part.kind];
    if (!spec) continue;
    ctx.save(); ctx.translate(part.x, part.y); ctx.rotate(part.angle || 0);
    if (spec.radius) {
      ctx.beginPath(); ctx.arc(0, 0, spec.radius, 0, Math.PI * 2); ctx.stroke();
    } else ctx.strokeRect(-spec.w / 2, -spec.h / 2, spec.w, spec.h);
    ctx.restore();
  }
  let largest = null;
  for (const [index, part] of build.parts.entries()) {
    const live = build.world.parts[index];
    if (!live) continue;
    const delta = Math.hypot(live.position.x - part.x, live.position.y - part.y);
    if (!largest || delta > largest.delta) largest = { part, live, delta };
  }
  if (largest && largest.delta > 8) {
    ctx.setLineDash([]); ctx.strokeStyle = '#f2fbff'; ctx.fillStyle = '#102d3a';
    ctx.beginPath(); ctx.moveTo(largest.part.x, largest.part.y); ctx.lineTo(largest.live.position.x, largest.live.position.y); ctx.stroke();
    ctx.fillRect(largest.live.position.x + 8, largest.live.position.y - 25, 150, 26);
    ctx.fillStyle = '#e5ffff'; ctx.font = 'bold 15px system-ui';
    ctx.fillText(`DEFLECTION ${(largest.delta / 100).toFixed(1)} m`, largest.live.position.x + 14, largest.live.position.y - 7);
  }
  ctx.restore();
}
