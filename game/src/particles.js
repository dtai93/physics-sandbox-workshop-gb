const LIMIT = 600;
const pools = new WeakMap();

function acquire(particles) {
  let pool = pools.get(particles);
  if (!pool) pools.set(particles, pool = []);
  return pool.pop() || {};
}

function emit(particles, particle) {
  if (particles.length >= LIMIT) return;
  const item = acquire(particles);
  Object.assign(item, particle);
  particles.push(item);
}

export function burst(particles, x, y, color, count = 14, random = () => .5) {
  for (let i = 0; i < count; i++) {
    const angle = random() * Math.PI * 2, speed = 1 + random() * 5, life = .45 + random() * .65;
    emit(particles, { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 2,
      size: 2 + random() * 4, life, max: life, color, ring: false });
  }
}

export function shockwave(particles, x, y, color = '#ffbd65', radius = 95) {
  const life = .8;
  emit(particles, { x, y, vx: 0, vy: 0, size: 8, radius, life, max: life, color, ring: true });
}

export function dustCloud(particles, x, y, random = () => .5) {
  for (let i = 0; i < 12; i++) {
    const life = .65 + random() * .55;
    emit(particles, { x: x + (random() - .5) * 24, y, vx: (random() - .5) * 1.8,
      vy: -1 - random() * 1.5, size: 5 + random() * 8, life, max: life,
      color: '#c8a47f', ring: false, dust: true });
  }
}

export function updateParticles(particles, dt) {
  const pool = pools.get(particles) || [];
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    if (!p.ring) p.vy += p.dust ? -.015 : .12;
    else p.size += 145 * dt;
    p.life -= dt;
    if (p.life <= 0) {
      particles[i] = particles[particles.length - 1];
      particles.pop();
      if (pool.length < LIMIT) pool.push(p);
    }
  }
}
