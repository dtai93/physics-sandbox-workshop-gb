const { Body, Vector } = window.Matter;
import { removePart } from './part-factory.js';

export function detonateBarrels(world, x, y, onBlast) {
  for (const body of world.parts) {
    if (body.plugin.kind !== 'blast' || (x !== undefined && Vector.magnitude(Vector.sub(body.position, {x,y})) > 95)) continue;
    const origin = { x: body.position.x, y: body.position.y };
    for (const target of world.parts) {
      if (target === body) continue;
      const delta = Vector.sub(target.position, origin);
      const distance = Math.max(26, Vector.magnitude(delta));
      if (distance > 340) continue;
      const impulse = .055 * (1 - distance / 380);
      Body.applyForce(target, target.position, Vector.mult(Vector.normalise(delta), impulse));
    }
    onBlast(origin.x, origin.y);
    removePart(world, body);
    world.broken += 1;
    break;
  }
}
