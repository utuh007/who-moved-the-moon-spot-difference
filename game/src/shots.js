// shots.js — deterministic mid-hunt staging for the maker's screenshots.
// Every shot is real gameplay: markers on found tells, several still unfound,
// the LEFT counter, case strip and suspects all in frame.
export const SHOTS = {
  cover: { caseIndex: 1, mode: 'story', found: 5, combo: 5, timeLeft: 118, score: 1450 },
  aviary: { caseIndex: 9, mode: 'story', found: 4, combo: 3, timeLeft: 96, score: 980, hint: true, loupe: true, loupeAt: { x: 500, y: 420 } },
  rush: { caseIndex: 13, mode: 'rush', found: 8, combo: 8, timeLeft: 14, score: 2310 },
  apiary: { caseIndex: 18, mode: 'story', found: 9, combo: 4, timeLeft: 64, score: 2680 },
};

export function shotFromUrl() {
  const name = new URLSearchParams(location.search).get('shot');
  return name && SHOTS[name] ? { name, ...SHOTS[name] } : null;
}

export function stageShot(state, shot) {
  const tells = state.scene.tells;
  // Mark a spread of tells found so rings sit across both panels.
  const order = [0, 3, 6, 9, 1, 4, 7, 10, 2, 5, 8, 11];
  for (let i = 0; i < shot.found; i++) tells[order[i]].found = true;
  state.combo = shot.combo;
  state.score = shot.score;
  state.mistakes = 1;
  state.timeLeft = shot.timeLeft;
  if (shot.hint) {
    const next = tells.find((t) => !t.found);
    state.hint = { tellId: next.id, at: performance.now() - 900 };
  }
  if (shot.loupe) {
    state.loupeOn = true;
    state.mouse = shot.loupeAt;
  }
  state.screen = 'play';
  return state;
}
