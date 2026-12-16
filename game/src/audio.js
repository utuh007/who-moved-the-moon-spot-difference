// audio.js — soft synth chimes, no audio files, starts on first interaction.
let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ac.currentTime + at;
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5];

export function playFind(combo) {
  const base = SCALE[Math.min(combo, SCALE.length - 1)];
  tone(base, 0, 0.5, 'sine', 0.14);
  tone(base * 1.5, 0.07, 0.45, 'sine', 0.09);
  tone(base * 2, 0.14, 0.4, 'triangle', 0.06);
}

export function playWrong() {
  tone(196, 0, 0.28, 'triangle', 0.1);
  tone(185, 0.09, 0.3, 'triangle', 0.08);
}

export function playHint() {
  tone(1568, 0, 0.6, 'sine', 0.07);
  tone(2093, 0.12, 0.6, 'sine', 0.05);
}

export function playClear() {
  SCALE.forEach((f, i) => tone(f, i * 0.11, 0.7, 'sine', 0.11));
}

export function playTick() {
  tone(1174.7, 0, 0.12, 'square', 0.035);
}
