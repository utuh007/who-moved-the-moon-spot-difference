// main.js — Who Moved the Moon? Twin observatory gardens, 24 cases, 288 tells.
// Find every tell, stamp its clue into the case file, then name the culprit.
import { CASES, MODES, dailyCaseIndex } from './cases.js';
import { buildScene } from './scene-builder.js';
import { findTellAt } from './differences.js';
import {
  LAYOUT, paintPanel, drawPanelFrame, drawTellRings, makeParticles,
  stepParticles, drawMoonbeamHint, drawTwinLoupe, drawWrongRipple,
} from './renderer.js';
import {
  drawTopBar, drawCaseStrip, drawMenu, menuWingAt, drawAccuse, accuseAt, drawVerdict,
} from './hud.js';
import { attachInput } from './input.js';
import { playFind, playWrong, playHint, playClear, playTick } from './audio.js';
import { loadProgress, recordCase } from './progress.js';
import { shotFromUrl, stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  screen: 'menu',
  caseIndex: 0,
  mode: MODES.story,
  modeId: 'story',
  scene: null,
  panels: null,
  score: 0, combo: 0, mistakes: 0, hintsLeft: 3, hintsUsed: 0,
  timeLeft: null, timeTotal: null, paused: false,
  loupeOn: false, mouse: null, hint: null, ripple: null,
  particles: [], verdict: null, lastTickSecond: null,
  progress: loadProgress(),
};

function startCase(caseIndex, modeId = 'story') {
  state.caseIndex = ((caseIndex % CASES.length) + CASES.length) % CASES.length;
  state.modeId = modeId;
  state.mode = MODES[modeId];
  const caseDef = CASES[state.caseIndex];
  state.scene = buildScene(caseDef);
  state.panels = {
    left: paintPanel(state.scene, 'left'),
    right: paintPanel(state.scene, 'right'),
  };
  state.score = 0; state.combo = 0; state.mistakes = 0;
  state.hintsLeft = state.mode.hints; state.hintsUsed = 0;
  state.timeTotal = state.mode.timeScale === 0 ? null : Math.round(caseDef.act.seconds * state.mode.timeScale);
  state.timeLeft = state.timeTotal;
  state.paused = false; state.loupeOn = false; state.hint = null; state.ripple = null;
  state.particles = []; state.verdict = null; state.lastTickSecond = null;
  state.screen = 'play';
}

function foundCount() {
  return state.scene.tells.filter((t) => t.found).length;
}

function markTell(tell, side) {
  tell.found = true;
  state.combo += 1;
  state.score += 100 + state.combo * 25;
  playFind(state.combo);
  for (const panel of [LAYOUT.left, LAYOUT.right]) {
    state.particles.push(...makeParticles(panel.x + tell.x, panel.y + tell.y));
  }
  void side;
  if (foundCount() === state.scene.tells.length) {
    playClear();
    state.screen = 'accuse';
  }
}

function wrongClick(hit) {
  state.mistakes += 1;
  state.combo = 0;
  state.score = Math.max(0, state.score - 40);
  if (state.timeLeft !== null) state.timeLeft = Math.max(1, state.timeLeft - 3);
  state.ripple = { ...hit, at: performance.now() };
  playWrong();
}

function useHint() {
  if (state.screen !== 'play' || state.hintsLeft <= 0 || state.paused) return;
  const next = state.scene.tells.find((t) => !t.found);
  if (!next) return;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.hint = { tellId: next.id, at: performance.now() };
  playHint();
}

function accuse(suspect) {
  const correct = suspect.id === state.scene.culprit.id;
  let stars = 1;
  if (state.mistakes <= 2 && state.hintsUsed <= 1) stars += 1;
  if (correct) { stars += 1; state.score += 500; }
  stars = Math.min(3, stars);
  state.verdict = { correct, stars, accused: suspect };
  recordCase(state.progress, state.caseIndex, stars, state.score);
  state.screen = 'verdict';
}

function onPointer(point, hit, button) {
  if (state.screen === 'menu') {
    const wing = menuWingAt(point.x, point.y);
    if (wing >= 0) {
      // Start at the wing's first unsolved case, else its first case.
      const first = [0, 1, 2, 3].find((a) => !state.progress.solved[wing * 4 + a]) ?? 0;
      startCase(wing * 4 + first, 'story');
    }
    return;
  }
  if (state.screen === 'accuse') {
    const suspect = accuseAt(point.x, point.y);
    if (suspect) accuse(suspect);
    return;
  }
  if (state.screen === 'verdict') {
    startCase(state.caseIndex + 1, state.modeId === 'daily' ? 'story' : state.modeId);
    return;
  }
  if (button) {
    if (button.id === 'hint') useHint();
    if (button.id === 'loupe') state.loupeOn = !state.loupeOn;
    if (button.id === 'pause') state.paused = !state.paused;
    if (button.id === 'menu') state.screen = 'menu';
    return;
  }
  if (state.paused || !hit) return;
  const tell = findTellAt(state.scene, hit.x, hit.y);
  if (tell) markTell(tell, hit.side);
  else wrongClick(hit);
}

function onKey(key) {
  if (key === 'h') useHint();
  else if (key === 'l') state.loupeOn = !state.loupeOn;
  else if (key === 'p' && state.screen === 'play') state.paused = !state.paused;
  else if (key === 'm') state.screen = 'menu';
  else if (key === 'r') startCase(state.caseIndex, 'rush');
  else if (key === 'z') startCase(state.caseIndex, 'zen');
  else if (key === 'd') startCase(dailyCaseIndex(), 'daily');
  else if (key === 'enter') {
    if (state.screen === 'menu') startCase(0, 'story');
    else if (state.screen === 'verdict') startCase(state.caseIndex + 1, 'story');
  }
}

attachInput(canvas, {
  onPointer,
  onMove: (point, hit) => { state.mouse = hit ? { x: hit.x, y: hit.y } : null; void point; },
  onKey,
});

// Boot into a live case behind the menu so the first frame is the game itself.
startCase(1, 'story');
state.screen = 'menu';
const shot = shotFromUrl();
if (shot) {
  startCase(shot.caseIndex, shot.mode);
  stageShot(state, shot);
  state.timeTotal = Math.round(CASES[shot.caseIndex].act.seconds * MODES[shot.mode].timeScale);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (state.screen === 'play' && !state.paused && state.timeLeft !== null && !shot) {
    state.timeLeft -= dt;
    const second = Math.ceil(state.timeLeft);
    if (second <= 10 && second !== state.lastTickSecond && second > 0) {
      state.lastTickSecond = second;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.screen = 'accuse'; // dawn broke: accuse with the clues you have
    }
  }

  ctx.fillStyle = '#0b1026';
  ctx.fillRect(0, 0, 1280, 720);
  drawTopBar(ctx, state);
  for (const [side, label] of [['left', 'BEFORE'], ['right', 'AFTER']]) {
    const panel = LAYOUT[side];
    ctx.drawImage(state.panels[side], panel.x, panel.y);
    drawPanelFrame(ctx, panel, label);
    drawTellRings(ctx, state.scene, panel, now);
  }
  drawMoonbeamHint(ctx, state.scene, state.hint, now);
  drawWrongRipple(ctx, state.ripple, now);
  if (state.loupeOn && state.mouse && state.screen === 'play') {
    drawTwinLoupe(ctx, state.panels, state.mouse);
  }
  state.particles = stepParticles(ctx, state.particles, dt);
  drawCaseStrip(ctx, state, now);
  if (state.paused && state.screen === 'play') {
    ctx.fillStyle = 'rgba(8,11,30,0.72)';
    ctx.fillRect(0, 58, 1280, 546);
    ctx.fillStyle = '#f7ead0'; ctx.textAlign = 'center';
    ctx.font = 'bold 48px Georgia, serif';
    ctx.fillText('Paused — the moon waits', 640, 340);
  }
  if (state.screen === 'menu') drawMenu(ctx, state);
  if (state.screen === 'accuse') drawAccuse(ctx, state);
  if (state.screen === 'verdict') drawVerdict(ctx, state);
  if (shot) window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Exposed for the maker's own playtest harness.
window.WhoMovedTheMoon = { state, startCase, markTell, useHint, accuse };
