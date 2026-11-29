import { CATALOG } from './parts-catalog.js';

const { Bodies, Body, Composite } = window.Matter;

export function makePart(world, kind, x, y, angle = 0) {
  const spec = CATALOG[kind];
  if (!spec) return null;
  const opts = { density: spec.mass / 10000, friction: .76, frictionAir: .008, restitution: kind === 'wheel' ? .18 : .04, label: kind };
  const body = spec.radius
    ? Bodies.circle(x, y, spec.radius, { ...opts, friction:kind==='balloon' ? .35 : .9, frictionAir:kind==='balloon' ? .018 : .008, restitution:kind==='balloon' ? .55 : opts.restitution })
    : Bodies.rectangle(x, y, spec.w, spec.h, opts);
  Body.setAngle(body, angle);
  body.plugin.kind = kind;
  body.plugin.cost = spec.cost;
  body.plugin.strength = spec.strength;
  body.plugin.serial = world.parts.length + 1;
  if (kind === 'piston') body.plugin.extended = false;
  world.parts.push(body);
  Composite.add(world.engine.world, body);
  return body;
}

export function removePart(world, body) {
  world.joints = world.joints.filter(joint => {
    if (joint.bodyA === body || joint.bodyB === body) Composite.remove(world.engine.world, joint);
    return joint.bodyA !== body && joint.bodyB !== body;
  });
  world.parts = world.parts.filter(part => part !== body);
  Composite.remove(world.engine.world, body);
}
