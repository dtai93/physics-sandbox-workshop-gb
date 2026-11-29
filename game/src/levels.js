export const LEVELS = [
  { name: 'GAP RUN', goal: 'Get the cart to the far flag', budget: 420, target: 1145, parts: 14 },
  { name: 'TOPPLE THE TOWER', goal: 'Knock the bell off the tower', budget: 360, target: 970, parts: 12 },
  { name: 'CARGO LIFT', goal: 'Lift cargo above the ledge', budget: 440, target: 450, parts: 14 },
  { name: 'LONG JUMP', goal: 'Launch the cart beyond the marker', budget: 480, target: 1040, parts: 16 },
  { name: 'TRUCK BRIDGE', goal: 'Carry the 3.5 t truck across the ravine', budget: 620, target: 1145, parts: 24 },
  { name: 'RAVINE SPRINT', goal: 'Reach the far marker with your cart', budget: 460, target: 1145, parts: 14 },
  { name: 'WATER TOWER DROP', goal: 'Demolish the tower inside the marked zone', budget: 420, target: 970, parts: 18 },
  { name: 'FREE PLAY', goal: 'Build anything. Break everything.', budget: 9999, target: Infinity, parts: 99 },
];

export function readStars() {
  try {
    const data = JSON.parse(localStorage.getItem('rivet-ravine.stars') || '{}');
    return LEVELS.map((_, index) => Number(data[index] || 0));
  } catch {
    return LEVELS.map(() => 0);
  }
}

export function saveStars(index, stars) {
  const best = readStars();
  best[index] = Math.max(best[index], stars);
  try { localStorage.setItem('rivet-ravine.stars', JSON.stringify(best)); } catch {}
  return best;
}
