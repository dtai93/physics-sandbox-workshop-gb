import { createPhysicsWorld } from './physics-world.js';
import { makePart } from './part-factory.js';
import { connectParts } from './joints.js';

const { Body, Vector } = window.Matter;

export function predictStress(world) {
  const test = createPhysicsWorld();
  const clones = world.parts.map(part => {
    const body = makePart(test, part.plugin.kind, part.position.x, part.position.y, part.angle);
    Body.setVelocity(body, part.velocity);
    Body.setAngularVelocity(body, part.angularVelocity);
    return body;
  });
  const joints = world.joints.map(joint => {
    const anchor = Vector.add(joint.bodyA.position, Vector.rotate(joint.pointA, joint.bodyA.angle));
    const copy = connectParts(test, clones[world.parts.indexOf(joint.bodyA)], clones[world.parts.indexOf(joint.bodyB)], anchor, joint.plugin.mode);
    copy.plugin.id = joint.plugin.id;
    return copy;
  });
  const loads = Object.fromEntries(joints.map(joint => [joint.plugin.id, 0]));
  for (let step = 0; step < 60; step++) {
    window.Matter.Engine.update(test.engine, 1000 / 60);
    for (const joint of joints) {
      const a = Vector.add(joint.bodyA.position, Vector.rotate(joint.pointA, joint.bodyA.angle));
      const b = Vector.add(joint.bodyB.position, Vector.rotate(joint.pointB, joint.bodyB.angle));
      const limit = joint.plugin.strength * 110 + 12;
      loads[joint.plugin.id] = Math.max(loads[joint.plugin.id], Math.abs(Vector.magnitude(Vector.sub(b, a)) - joint.length) / limit);
    }
  }
  const failed = Object.entries(loads).sort((a, b) => b[1] - a[1])[0];
  return { loads, failed: failed && failed[1] > 1 ? failed[0] : null };
}

export function drawStressPreview(ctx, world, result) {
  if (!result) return;
  for (const joint of world.joints) {
    const load = result.loads[joint.plugin.id] || 0;
    const point = Vector.add(joint.bodyA.position, Vector.rotate(joint.pointA, joint.bodyA.angle));
    ctx.fillStyle = load > 1 ? '#f34e48' : load > .65 ? '#f4c450' : '#6fe3a0';
    ctx.beginPath(); ctx.arc(point.x, point.y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#142b36'; ctx.lineWidth = 2; ctx.stroke();
  }
}
