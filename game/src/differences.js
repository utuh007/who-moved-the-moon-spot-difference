// differences.js — the twelve ways a tell can hide, fair but not obvious.
const KINDS_BY_TYPE = {
  telescope: ['alt', 'missing', 'flip', 'tilt'],
  globe: ['alt', 'pattern', 'flip', 'missing'],
  easelChart: ['pattern', 'alt', 'count', 'missing'],
  owlStatue: ['flip', 'alt', 'missing', 'extra'],
  topiary: ['alt', 'extra', 'big', 'pattern'],
  smallTree: ['count', 'alt', 'extra', 'missing'],
  signpost: ['tilt', 'alt', 'count', 'extra'],
  clockPost: ['alt', 'count', 'lit', 'tilt'],
  fountain: ['count', 'alt', 'missing', 'extra'],
  pottedMonstera: ['count', 'alt', 'big', 'missing'],
  bench: ['alt', 'pattern', 'extra', 'missing'],
  sundial: ['tilt', 'alt', 'missing', 'pattern'],
  crates: ['count', 'alt', 'pattern', 'extra'],
  beehive: ['pattern', 'alt', 'count', 'extra'],
  wheelbarrow: ['alt', 'count', 'flip', 'extra'],
  boat: ['alt', 'pattern', 'missing', 'lit'],
  lanternPost: ['lit', 'alt', 'missing', 'count'],
  barrel: ['pattern', 'alt', 'extra', 'missing'],
  flowerBed: ['count', 'alt', 'pattern', 'missing'],
  wateringCan: ['alt', 'flip', 'big', 'missing'],
  mushroomCluster: ['count', 'alt', 'big', 'pattern'],
  stoneLantern: ['lit', 'alt', 'missing', 'pattern'],
  foxglove: ['count', 'alt', 'missing', 'extra'],
  reeds: ['count', 'alt', 'extra', 'missing'],
  lilyPond: ['count', 'alt', 'extra', 'missing'],
  pumpkinStack: ['count', 'alt', 'big', 'pattern'],
  birdcage: ['open', 'alt', 'missing', 'extra'],
  hangingPlanter: ['count', 'alt', 'missing', 'extra'],
  lanternString: ['lit', 'count', 'alt', 'missing'],
};

const LABELS = {
  alt: 'changed colour', missing: 'a part is missing', extra: 'something extra appeared',
  flip: 'it faces the other way', count: 'the count changed', pattern: 'the pattern changed',
  lit: 'the light changed', big: 'it grew', tilt: 'it tilts', open: 'it stands open',
};

export function pickTellKind(rng, type, subtle) {
  const kinds = KINDS_BY_TYPE[type] || ['alt', 'missing', 'extra', 'count'];
  // Later acts favour the quieter kinds; early acts stay readable.
  const pool = subtle >= 2 ? kinds.slice(1).concat(kinds[0]) : kinds;
  return pool[Math.floor(rng() * pool.length)];
}

export function tellLabel(type, kind) {
  const name = type.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
  return `the ${name}: ${LABELS[kind] || 'it changed'}`;
}

export function findTellAt(scene, x, y) {
  let best = null;
  for (const tell of scene.tells) {
    if (tell.found) continue;
    const d = Math.hypot(tell.x - x, tell.y - y);
    if (d <= tell.r && (!best || d < best.d)) best = { tell, d };
  }
  return best ? best.tell : null;
}
