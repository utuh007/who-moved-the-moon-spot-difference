// scene-builder.js — seeded twin-garden layout: grounded slots, filler, tells.
import { SUSPECTS } from './cases.js';
import { pickTellKind, tellLabel } from './differences.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Slots are believable places: back terrace, mid terrace, front ground, and
// hanging points under the arch beam. Props never float or scatter at random.
const SLOTS = [
  ...[72, 182, 292, 402, 512].map((x) => ({ zone: 'back', x, y: 352, s: 0.82 })),
  ...[64, 176, 288, 400, 508].map((x) => ({ zone: 'mid', x, y: 444, s: 1.0 })),
  ...[84, 214, 344, 466, 556].map((x) => ({ zone: 'front', x, y: 524, s: 1.12 })),
  ...[118, 306, 494].map((x) => ({ zone: 'hanging', x, y: 96, s: 0.9 })),
];

function shuffled(rng, list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function fillerFor(rng, wing) {
  const fillers = [];
  const kinds = ['grassTuft', 'smallFlower', 'pebble', 'fern', 'mushroomMini'];
  for (let i = 0; i < 46; i++) {
    const terrace = [356, 448, 524][Math.floor(rng() * 3)];
    fillers.push({
      kind: kinds[Math.floor(rng() * kinds.length)],
      x: 24 + rng() * 564,
      y: terrace + rng() * 14,
      s: 0.7 + rng() * 0.7,
      hue: rng(),
      wing: wing.id,
    });
  }
  return fillers.sort((a, b) => a.y - b.y);
}

export function buildScene(caseDef, seedOverride) {
  const rng = mulberry32(seedOverride ?? caseDef.seed);
  const wing = caseDef.wing;
  const pools = {
    back: shuffled(rng, wing.back),
    mid: shuffled(rng, wing.mid),
    front: shuffled(rng, wing.front),
    hanging: shuffled(rng, wing.hanging),
  };
  const counters = { back: 0, mid: 0, front: 0, hanging: 0 };
  const props = SLOTS.map((slot) => {
    const pool = pools[slot.zone];
    const type = pool[counters[slot.zone]++ % pool.length];
    return {
      type, zone: slot.zone,
      x: slot.x + (rng() - 0.5) * 14,
      y: slot.y,
      s: slot.s * (0.94 + rng() * 0.12) * (type === 'boat' ? 0.86 : 1),
      seed: rng(),
      variant: {},
    };
  });

  const culprit = SUSPECTS[Math.floor(rng() * SUSPECTS.length)];
  const decoys = SUSPECTS.filter((s) => s.id !== culprit.id);
  // Twelve tells spread across zones so the hunt uses the whole frame.
  const order = shuffled(rng, props.map((_, i) => i));
  const chosen = [];
  const zoneQuota = { back: 3, mid: 4, front: 3, hanging: 2 };
  for (const i of order) {
    const z = props[i].zone;
    if (zoneQuota[z] > 0) { chosen.push(i); zoneQuota[z]--; }
    if (chosen.length === caseDef.tells) break;
  }
  for (const i of order) {
    if (chosen.length === caseDef.tells) break;
    if (!chosen.includes(i)) chosen.push(i);
  }

  const tells = chosen.map((propIndex, n) => {
    const prop = props[propIndex];
    const kind = pickTellKind(rng, prop.type, caseDef.act.subtle);
    prop.variant = { [kind]: true };
    // Seven tells carry the culprit's clue, five are decoys: accusing is deduction.
    const clueOwner = n < 7 ? culprit : decoys[n % decoys.length];
    return {
      id: n, propIndex, kind,
      x: prop.x,
      y: prop.zone === 'hanging'
        ? prop.y + (prop.type === 'lanternString' ? 42 : 80)
        : prop.y - 52 * prop.s,
      r: Math.max(34, 46 - caseDef.act.subtle * 3),
      clue: clueOwner.clue, clueOwner: clueOwner.id,
      label: tellLabel(prop.type, kind),
      found: false,
    };
  });

  return {
    caseDef, wing, props, tells, culprit,
    fillers: fillerFor(rng, wing),
    moonPhase: rng(),
    stars: Array.from({ length: 70 }, () => ({ x: rng() * 612, y: rng() * 210, r: 0.8 + rng() * 1.8, tw: rng() })),
  };
}

export function clueTally(scene) {
  const tally = {};
  for (const t of scene.tells) if (t.found) tally[t.clue] = (tally[t.clue] || 0) + 1;
  return tally;
}
