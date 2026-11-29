const { Constraint, Composite, Vector } = window.Matter;

export function connectParts(world, a, b, point, mode = 'weld') {
  if (!a || !b || a === b) return null;
  const joint = Constraint.create({
    bodyA: a,
    bodyB: b,
    pointA: Vector.rotate(Vector.sub(point, a.position), -a.angle),
    pointB: Vector.rotate(Vector.sub(point, b.position), -b.angle),
    length: 0,
    stiffness: .92,
    angularStiffness: mode === 'hinge' ? 0 : .35,
    damping: .08,
    label: 'riveted pin',
  });
  joint.plugin.strength = Math.min(a.plugin.strength, b.plugin.strength) * 5;
  joint.plugin.load = 0;
  joint.plugin.mode = mode;
  joint.plugin.id = `J${world.nextJointId++}`;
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
    joint.plugin.load=stretch/limit;
    if (stretch > limit) {
      world.joints.splice(i, 1);
      Composite.remove(world.engine.world, joint);
      world.broken++;
      const x=joint.pointA.x + joint.bodyA.position.x;
      const y=joint.pointA.y + joint.bodyA.position.y;
      const failure={id:joint.plugin.id,a:joint.bodyA.plugin.kind,b:joint.bodyB.plugin.kind,
        load:Math.max(1,stretch*.08),percent:Math.round(stretch/limit*100),time:world.elapsed,x,y};
      world.failures.push(failure);
      onSnap(x,y,failure);
    }
  }
}
