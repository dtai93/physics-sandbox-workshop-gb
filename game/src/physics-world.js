const { Engine, Composite, Bodies, Events } = window.Matter;
import { GRAVITY, STEP_MS } from './config.js';

export function createPhysicsWorld() {
  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.y = GRAVITY;
  const groundLeft = Bodies.rectangle(218, 583, 436, 130, { isStatic: true, friction: .9, label: 'ground' });
  const groundRight = Bodies.rectangle(1060, 583, 440, 130, { isStatic: true, friction: .9, label: 'ground' });
  const farRock = Bodies.rectangle(640, 652, 1280, 220, { isStatic: true, render: { visible: false }, label: 'backstop' });
  Composite.add(engine.world, [groundLeft, groundRight, farRock]);
  return { engine, parts: [], joints: [], impacts: [], failures: [], nextJointId: 1, elapsed: 0, broken: 0 };
}

export function advanceWorld(world, slow = false) {
  Engine.update(world.engine, slow ? STEP_MS / 3 : STEP_MS);
  world.elapsed += STEP_MS / 1000;
  world.impacts.length = 0;
}

export function installCollisions(world, onImpact) {
  Events.on(world.engine, 'collisionStart', event => {
    for (const pair of event.pairs) {
      const a = pair.bodyA, b = pair.bodyB;
      const speed = Math.hypot(a.velocity.x - b.velocity.x, a.velocity.y - b.velocity.y);
      if (speed < 3) continue;
      const support = pair.collision.supports[0] || a.position;
      onImpact(support.x, support.y, pair, speed);
    }
  });
}
