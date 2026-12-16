// state.js -- the live game state of one scene: the timer, the combo, the score,
// the strikes, the hints and the stars. Every rule here is the concept's one formula,
// used by all five modes; modes that pay differently pass their own multiplier.

/** A tiny event bus so modules never import each other in a circle. */
export const bus = {
  listeners: new Map(),
  on(event, fn) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(fn);
    return () => this.listeners.get(event)?.delete(fn);
  },
  emit(event, data = {}) {
    for (const fn of this.listeners.get(event) ?? []) fn(data);
  },
};

export const MODES = {
  story: { id: 'story', name: 'Story', strikes: 3, hints: 3, timer: true, events: true, scoreScale: 1 },
  relaxed: { id: 'relaxed', name: 'Relaxed', strikes: Infinity, hints: 5, timer: false, events: false, scoreScale: 1, compass: 1 },
  blitz: { id: 'blitz', name: 'Blitz', strikes: 2, hints: 1, timer: true, events: true, scoreScale: 1, roundTime: 45 },
  cracked: { id: 'cracked', name: 'Cracked Mirror', strikes: 1, hints: 2, timer: true, events: true, scoreScale: 1.5 },
  daily: { id: 'daily', name: 'Daily Challenge', strikes: 3, hints: 3, timer: true, events: true, scoreScale: 1 },
};

export const state = {
  screen: 'title',
  mode: 'story',
  modeInfo: MODES.story,
  run: null,
  scene: null,
  sceneIndex: 0,
  phase: 'idle',
  paused: false,
  found: [],
  activeDiffs: [],
  wrong: 0,
  strikes: 0,
  hints: 3,
  hintsUsed: 0,
  score: 0,
  runScore: 0,
  combo: 0,
  bestCombo: 0,
  timeLeft: 0,
  timeMax: 0,
  elapsed: 0,
  frozen: 0,
  quickUntil: 0,
  started: false,
  warmCount: 0,
  usedTools: new Set(),
  mirrorCondition: 'clear',
  subset: null,
  lastTick: 0,
  freshId: null,
  results: [],
  seededRandom: Math.random,
};

/** The combo multiplier: 1-2 -> x1, 3-4 -> x1.5, 5-6 -> x2, 7+ -> x2.5. */
export function multiplierFor(combo) {
  if (combo >= 7) return 2.5;
  if (combo >= 5) return 2;
  if (combo >= 3) return 1.5;
  return 1;
}

/** Seconds a mirror condition takes from the clock. */
export function timeForCondition(base, condition) {
  if (condition === 'blurry') return Math.max(30, base - 30);
  if (condition === 'cracked') return Math.max(30, base - 60);
  return base;
}

/** Start a scene session. `subset` limits which difference ids are in play (Blitz, Daily). */
export function beginScene(scene, { mode, condition = 'clear', subset = null, keepScore = false, roundTime = null }) {
  state.scene = scene;
  state.mode = mode;
  state.modeInfo = MODES[mode] ?? MODES.story;
  state.phase = 'playing';
  state.paused = false;
  state.found = [];
  state.activeDiffs = subset ?? scene.diffs.map((d) => d.id);
  state.wrong = 0;
  state.strikes = 0;
  state.hints = state.modeInfo.hints;
  state.hintsUsed = 0;
  state.combo = 0;
  state.bestCombo = 0;
  state.elapsed = 0;
  state.frozen = 0;
  state.quickUntil = 0;
  state.started = true;
  state.warmCount = 0;
  state.usedTools = new Set();
  state.toolBudget = { blink: 2, freeze: 1, compass: state.modeInfo.compass ?? 0 };
  state.mirrorCondition = condition;
  state.subset = subset;
  state.freshId = null;
  if (!keepScore) state.score = 0;
  const base = roundTime ?? scene.time;
  state.timeMax = state.modeInfo.timer ? timeForCondition(base, condition) : 0;
  state.timeLeft = state.timeMax;
  state.lastTick = performance.now();
  bus.emit('scene-started', { scene, mode });
}

/** The differences of the current scene that are actually in play. */
export function activeDiffs() {
  if (!state.scene) return [];
  return state.scene.diffs.filter((d) => state.activeDiffs.includes(d.id));
}

export function unfoundDiffs() {
  return activeDiffs().filter((d) => !state.found.includes(d.id));
}

/** Advance the clock. Returns true when time just ran out. */
export function tick(now) {
  if (state.phase !== 'playing' || state.paused || !state.started) {
    state.lastTick = now;
    return false;
  }
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (!state.modeInfo.timer) return false;
  if (state.frozen > 0) {
    state.frozen = Math.max(0, state.frozen - dt);
    return false;
  }
  const quick = state.quickUntil > now ? 1.5 : 1;
  state.elapsed += dt;
  state.timeLeft = Math.max(0, state.timeLeft - dt * quick);
  if (state.timeLeft <= 0) {
    state.phase = 'failed';
    bus.emit('time-up', {});
    return true;
  }
  return false;
}

export function accuracy() {
  const attempts = state.found.length + state.wrong;
  return attempts === 0 ? 1 : state.found.length / attempts;
}

/** Register a correct find: combo up, score up, shard collected by the caller. */
export function registerFind(diff) {
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const mult = multiplierFor(state.combo);
  const gain = Math.round(500 * mult * state.modeInfo.scoreScale);
  state.score += gain;
  state.found.push(diff.id);
  state.freshId = diff.id;
  const done = unfoundDiffs().length === 0;
  if (done) state.phase = 'sealed';
  return { gain, mult, combo: state.combo, done };
}

/** Register a wrong click: strike, combo reset, -150. Returns whether the scene failed. */
export function registerWrong() {
  state.wrong += 1;
  state.strikes += 1;
  state.combo = 0;
  state.score -= 150;
  const failed = state.strikes >= state.modeInfo.strikes;
  if (failed) state.phase = 'failed';
  return { strike: state.strikes, failed };
}

/** A near miss within twice the radius: orange ring, counted at most three times a scene. */
export function registerWarm() {
  if (state.warmCount >= 3) return false;
  state.warmCount += 1;
  return true;
}

export function registerHint() {
  if (state.hints <= 0) return null;
  const pool = unfoundDiffs();
  if (pool.length === 0) return null;
  const pick = pool[Math.floor(state.seededRandom() * pool.length)];
  state.hints -= 1;
  state.hintsUsed += 1;
  return pick;
}

/** The three stars of a finished scene: found all, never wrong, and time to spare. */
export function computeStars() {
  if (state.found.length !== state.activeDiffs.length) return 0;
  let stars = 1;
  if (state.wrong === 0) stars = 2;
  const quickEnough = state.modeInfo.timer
    ? state.timeMax > 0 && state.timeLeft / state.timeMax >= 0.3
    : state.elapsed <= (state.scene?.time ?? 180) * 0.7;
  if (stars === 2 && quickEnough) stars = 3;
  return stars;
}

/** Score at the moment of sealing, including the seal and star bonuses. */
export function sealScore(stars) {
  const timeBonus = state.modeInfo.timer ? Math.round(state.timeLeft) * 10 : 0;
  const starBonus = stars >= 3 ? 1000 : stars === 2 ? 500 : stars === 1 ? 250 : 0;
  return { timeBonus, starBonus, total: state.score + timeBonus + starBonus };
}

/** Format seconds as m:ss. */
export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
