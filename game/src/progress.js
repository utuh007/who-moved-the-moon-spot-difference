// progress.js — stars and solved cases, kept on this device only.
const KEY = 'who-moved-the-moon-v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && typeof data === 'object') {
        return { stars: data.stars || {}, solved: data.solved || {}, best: data.best || 0 };
      }
    }
  } catch { /* storage unavailable: play without saving */ }
  return { stars: {}, solved: {}, best: 0 };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch { /* storage unavailable */ }
}

export function recordCase(progress, caseIndex, stars, score) {
  progress.stars[caseIndex] = Math.max(progress.stars[caseIndex] || 0, stars);
  progress.solved[caseIndex] = true;
  progress.best = Math.max(progress.best || 0, score);
  saveProgress(progress);
  return progress;
}

export function totalStars(progress) {
  return Object.values(progress.stars).reduce((a, b) => a + b, 0);
}
