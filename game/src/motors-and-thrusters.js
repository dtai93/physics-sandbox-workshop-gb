const { Body } = window.Matter;

export function driveMotors(world, throttle = 1) {
  for (const body of world.parts) {
    if (body.plugin.kind === 'motor') {
      Body.applyForce(body, body.position, { x: .0018 * throttle, y: -.00005 });
      Body.setAngularVelocity(body, body.angularVelocity + .012 * throttle);
    } else if (body.plugin.kind === 'thruster') {
      const force=window.Matter.Vector.rotate({x:.0026*throttle,y:0},body.angle);
      Body.applyForce(body,body.position,force);
    } else if (body.plugin.kind === 'balloon') {
      Body.applyForce(body,body.position,{x:0,y:-.0011});
    }
  }
}
