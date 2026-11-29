const { Constraint, Composite, Vector } = window.Matter;

export function connectParts(world, a, b, point) {
  if (!a || !b || a === b) return null;
  const joint = Constraint.create({
    bodyA: a,
    bodyB: b,
    pointA: Vector.sub(point, a.position),
    pointB: Vector.sub(point, b.position),
    length: 0,
    stiffness: .92,
    damping: .08,
    label: 'riveted pin',
  });
  joint.plugin.strength = Math.min(a.plugin.strength, b.plugin.strength) * 5;
  joint.plugin.load = 0;
  world.joints.push(joint);
  Composite.add(world.engine.world, joint);
  return joint;
}

export function updateJointStress(world, onSnap) {
  for (let i = world.joints.length - 1; i >= 0; i--) {
    const joint = world.joints[i];
    const vector=window.Matter.Vector;
    const pointA=vector.add(joint.bodyA.position,vector.rotate(joint.pointA,joint.bodyA.angle));
    const pointB=vector.add(joint.bodyB.position,vector.rotate(joint.pointB,joint.bodyB.angle));
    const stretch=Math.abs(vector.magnitude(vector.sub(pointB,pointA))-joint.length);
    const limit=joint.plugin.strength*110+12;
    joint.plugin.load=Math.min(1,stretch/limit);
    if (stretch > limit) {
      world.joints.splice(i, 1);
      Composite.remove(world.engine.world, joint);
      world.broken++;
      onSnap(joint.pointA.x + joint.bodyA.position.x, joint.pointA.y + joint.bodyA.position.y);
    }
  }
}
