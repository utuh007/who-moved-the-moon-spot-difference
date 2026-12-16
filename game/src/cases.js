// cases.js — the six wings, four suspects and twenty-four cases of the night.
export const SUSPECTS = [
  { id: 'bramble', name: 'Prof. Bramble', kind: 'badger', clue: 'paw', color: '#8a6f4d', note: 'collects fallen stars' },
  { id: 'vesper', name: 'Miss Vesper', kind: 'fox', clue: 'feather', color: '#c96a35', note: 'never misses moonrise' },
  { id: 'tommaso', name: 'Old Tommaso', kind: 'tortoise', clue: 'leaf', color: '#5d8a5a', note: 'gardener for 90 years' },
  { id: 'pip', name: 'Pip', kind: 'magpie', clue: 'key', color: '#3e5f8a', note: 'steals anything shiny' },
];

export const WINGS = [
  {
    id: 'glasshouse', name: 'Moon Garden Glasshouse', backdrop: 'glasshouse',
    sky: ['#16244d', '#2c4a72'], ground: '#274435', terrace: '#3a5a44', stone: '#8d99a6',
    accent: '#e8b34b', foliage: '#3f7d4e', roof: '#24365e',
    back: ['smallTree', 'easelChart', 'owlStatue', 'topiary', 'globe'],
    mid: ['telescope', 'fountain', 'pottedMonstera', 'bench', 'sundial'],
    front: ['flowerBed', 'wateringCan', 'mushroomCluster', 'stoneLantern', 'foxglove'],
    hanging: ['birdcage', 'hangingPlanter', 'lanternString'],
  },
  {
    id: 'observatory', name: 'Observatory Terrace', backdrop: 'observatory',
    sky: ['#101a3d', '#31497c'], ground: '#2c3a52', terrace: '#3d4f6e', stone: '#9aa7ba',
    accent: '#f0c75e', foliage: '#46685a', roof: '#1d2c4e',
    back: ['clockPost', 'easelChart', 'globe', 'smallTree', 'signpost'],
    mid: ['telescope', 'sundial', 'bench', 'owlStatue', 'crates'],
    front: ['stoneLantern', 'flowerBed', 'barrel', 'mushroomCluster', 'wateringCan'],
    hanging: ['lanternString', 'birdcage', 'hangingPlanter'],
  },
  {
    id: 'aviary', name: 'Aviary Dome', backdrop: 'aviary',
    sky: ['#1a2c52', '#3a5f7d'], ground: '#2a4a3a', terrace: '#3c6350', stone: '#93a3ad',
    accent: '#e88ca0', foliage: '#4a8a58', roof: '#2a4470',
    back: ['smallTree', 'topiary', 'signpost', 'owlStatue', 'easelChart'],
    mid: ['fountain', 'pottedMonstera', 'bench', 'beehive', 'wheelbarrow'],
    front: ['foxglove', 'flowerBed', 'mushroomCluster', 'wateringCan', 'stoneLantern'],
    hanging: ['birdcage', 'hangingPlanter', 'birdcage'],
  },
  {
    id: 'boathouse', name: 'Canal Boathouse', backdrop: 'boathouse',
    sky: ['#14264a', '#2f5a72'], ground: '#24404a', terrace: '#35586a', stone: '#8fa5b0',
    accent: '#e8a34b', foliage: '#3d7263', roof: '#5a3a2e',
    back: ['signpost', 'smallTree', 'clockPost', 'crates', 'globe'],
    mid: ['boat', 'bench', 'barrel', 'lanternPost', 'wheelbarrow'],
    front: ['reeds', 'lilyPond', 'flowerBed', 'stoneLantern', 'wateringCan'],
    hanging: ['lanternString', 'hangingPlanter', 'birdcage'],
  },
  {
    id: 'apiary', name: 'Rooftop Apiary', backdrop: 'apiary',
    sky: ['#1c2450', '#4a4a7d'], ground: '#3a3a52', terrace: '#4e4e6e', stone: '#a3a3ba',
    accent: '#f0b84b', foliage: '#5a7d4e', roof: '#33294e',
    back: ['clockPost', 'smallTree', 'signpost', 'topiary', 'easelChart'],
    mid: ['beehive', 'bench', 'pottedMonstera', 'sundial', 'crates'],
    front: ['flowerBed', 'foxglove', 'wateringCan', 'mushroomCluster', 'stoneLantern'],
    hanging: ['hangingPlanter', 'lanternString', 'birdcage'],
  },
  {
    id: 'orangery', name: 'Winter Orangery', backdrop: 'orangery',
    sky: ['#1a2a4d', '#3d5a7d'], ground: '#2e4a3d', terrace: '#40634f', stone: '#a8b3ba',
    accent: '#e87d4b', foliage: '#47855a', roof: '#27406e',
    back: ['topiary', 'globe', 'smallTree', 'owlStatue', 'easelChart'],
    mid: ['pottedMonstera', 'fountain', 'bench', 'telescope', 'wheelbarrow'],
    front: ['pumpkinStack', 'flowerBed', 'stoneLantern', 'foxglove', 'mushroomCluster'],
    hanging: ['hangingPlanter', 'birdcage', 'lanternString'],
  },
];

const ACTS = [
  { name: 'Dusk', seconds: 210, subtle: 0 },
  { name: 'Midnight', seconds: 180, subtle: 1 },
  { name: 'Deep Night', seconds: 160, subtle: 2 },
  { name: 'Before Dawn', seconds: 140, subtle: 3 },
];

export const CASES = WINGS.flatMap((wing, wi) => ACTS.map((act, ai) => ({
  index: wi * 4 + ai,
  wing,
  act,
  title: `${wing.name} · ${act.name}`,
  tells: 12,
  seed: 7919 * (wi + 1) + 104729 * (ai + 1),
})));

export const MODES = {
  story: { name: 'Story Cases', timeScale: 1, hints: 3 },
  rush: { name: 'Dawn Rush', timeScale: 0.5, hints: 2 },
  zen: { name: 'Zen Garden', timeScale: 0, hints: 9 },
  daily: { name: 'Daily Case', timeScale: 1, hints: 3 },
};

export function dailyCaseIndex(date = new Date()) {
  const key = date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  return key % CASES.length;
}
