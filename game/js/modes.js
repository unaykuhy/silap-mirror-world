// modes.js -- the five ways to play and the run that walks through scenes:
// Story, Relaxed, Blitz, Cracked Mirror and the seeded Daily Challenge.
// It also decides what happens when a mirror is sealed or fails: stars, score
// bonuses, the postcard, achievements and where the player goes next.

import {
  state, bus, MODES, beginScene, computeStars, sealScore,
} from './state.js';
import { loadSave, saveGame, collect, recordScene } from './save.js';
import { showScreen, updateHud, updateTools, showResult, showFail, showRunSummary, toast } from './ui.js';
import { checkAchievements } from './achievements.js';
import { startAmbience, stopAmbience, sfx } from './audio.js';
import { resetEvents } from './events.js';
import { SCENES, sceneById } from './scenes/index.js';
import { prepareScene, drawMarkers } from './render.js';

/** Small seeded PRNG for the Daily Challenge (offline, same seed all day). */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
}

/** Mount one scene into the two panels and begin its session. */
export function startSceneById(sceneId, options = {}) {
  const scene = sceneById(sceneId);
  if (!scene) return;
  const {
    mode = 'story', subset = null, condition = 'clear', keepScore = false, roundTime = null, rng = Math.random,
  } = options;
  state.roundStartScore = keepScore ? state.score : 0;
  state.seededRandom = rng;
  beginScene(scene, { mode, condition, subset, keepScore, roundTime });
  const save = loadSave();
  const { left, right } = prepareScene(scene, { mirrored: save.ngplus });
  document.getElementById('panel-left').innerHTML = left.innerHTML;
  document.getElementById('panel-right').innerHTML = right.innerHTML;
  for (const side of ['left', 'right']) drawMarkers(document.getElementById(`markers-${side}`), scene, [], { colorblind: save.settings.colorblind });
  showScreen('play');
  startAmbience(scene.ambience);
  resetEvents();
  updateHud();
  updateTools();
  bus.emit('scene-ready', { scene });
}

/** Start a run from a list of queue items and play the first. */
function startRun(mode, queue) {
  state.mode = mode;
  state.modeInfo = MODES[mode] ?? MODES.story;
  state.run = { mode, queue, index: 0 };
  state.score = 0;
  playQueueItem(0);
}

function playQueueItem(index) {
  const item = state.run.queue[index];
  if (!item) return endRun();
  state.run.index = index;
  startSceneById(item.sceneId, { ...item, mode: state.run.mode });
}

/** Build the queue for one of the five modes. */
export function startMode(mode) {
  const save = loadSave();
  if (mode === 'story' || mode === 'cracked') {
    const firstUnsealed = SCENES.findIndex((s) => !save.scene[s.id]?.clear);
    const start = firstUnsealed === -1 ? 0 : firstUnsealed;
    const queue = SCENES.slice(start).map((scene) => ({
      sceneId: scene.id,
      condition: mode === 'cracked' ? 'cracked' : 'clear',
    }));
    if (mode === 'cracked') for (const item of queue) item.condition = 'cracked';
    startRun(mode, queue);
    return;
  }
  if (mode === 'relaxed') {
    startRun('relaxed', [{ sceneId: SCENES[0].id, condition: 'clear' }]);
    return;
  }
  if (mode === 'blitz') {
    const queue = [];
    let last = null;
    for (let i = 0; i < 5; i++) {
      let pick = SCENES[Math.floor(Math.random() * SCENES.length)];
      while (pick.id === last && SCENES.length > 1) pick = SCENES[Math.floor(Math.random() * SCENES.length)];
      last = pick.id;
      const count = 4 + Math.floor(Math.random() * 3);
      const ids = [...pick.diffs].sort(() => Math.random() - 0.5).slice(0, count).map((d) => d.id);
      queue.push({ sceneId: pick.id, subset: ids, roundTime: 45, keepScore: true });
    }
    startRun('blitz', queue);
    return;
  }
  if (mode === 'daily') {
    const rng = mulberry32(hashString(`silap-${todayKey()}`));
    state.seededRandom = rng;
    const shuffled = [...SCENES].sort(() => rng() - 0.5);
    const conditions = ['clear', 'blurry', 'cracked'];
    const queue = shuffled.slice(0, 3).map((scene, i) => {
      const count = 6 + Math.floor(rng() * 3);
      const ids = [...scene.diffs].sort(() => rng() - 0.5).slice(0, count).map((d) => d.id);
      return { sceneId: scene.id, subset: ids, condition: conditions[Math.floor(rng() * conditions.length)], keepScore: true, rng, roundTime: null };
    });
    startRun('daily', queue);
    toast({ text: `Daily Challenge · ${todayKey()}`, kind: '' });
    return;
  }
}

function endRun() {
  const run = state.run;
  stopAmbience();
  const save = loadSave();
  if (run?.mode === 'blitz') {
    save.mode.blitzBest = Math.max(save.mode.blitzBest ?? 0, state.score);
    saveGame();
    showRunSummary({
      title: 'Blitz complete',
      score: state.score,
      lines: [`Best Blitz score: ${save.mode.blitzBest.toLocaleString('en-US')}`],
      onNext: () => startMode('blitz'),
      onMap: () => showScreen('map'),
      nextLabel: 'Blitz again',
    });
    return;
  }
  if (run?.mode === 'daily') {
    const key = todayKey();
    save.daily[key] = Math.max(save.daily[key] ?? 0, state.score);
    if (!save.stats.days.includes(key)) save.stats.days.push(key);
    saveGame();
    showRunSummary({
      title: 'Daily Challenge complete',
      score: state.score,
      lines: [`Today’s best: ${save.daily[key].toLocaleString('en-US')}`, 'Come back tomorrow for a new seed.'],
      onNext: () => showScreen('map'),
      onMap: () => showScreen('map'),
      nextLabel: 'Mirror map',
    });
    return;
  }
  const allSealed = SCENES.every((s) => save.scene[s.id]?.clear);
  if (run?.mode === 'story' && allSealed) {
    save.seen.ending = true;
    saveGame();
    for (const a of checkAchievements(save, { sealed: true })) bus.emit('achievement', a);
    showScreen('ending');
    return;
  }
  showScreen('map');
}

function nextInRun() {
  playQueueItem(state.run.index + 1);
}

function retryScene() {
  if (state.run?.mode === 'blitz') {
    // no retry in Blitz: go on to the next round
    nextInRun();
    return;
  }
  state.score = state.roundStartScore ?? 0;
  const item = state.run?.queue[state.run.index];
  startSceneById(item?.sceneId ?? state.scene.id, { ...(item ?? {}), mode: state.run?.mode ?? state.mode });
}

// ---- the events that end a scene ----

bus.on('scene-sealed', () => {
  const scene = state.scene;
  if (!scene) return;
  const save = loadSave();
  const stars = computeStars();
  const { timeBonus, starBonus, total } = sealScore(stars);
  state.score = total;
  recordScene(scene.id, { score: total, stars });
  collect('cards', scene.id);
  const timeRatio = state.modeInfo.timer ? state.timeLeft / Math.max(1, state.timeMax) : 1;
  const context = {
    sealed: true,
    mode: state.mode,
    hintsUsed: state.hintsUsed,
    wrong: state.wrong,
    bestCombo: state.bestCombo,
    elapsed: state.elapsed,
    timeRatio,
    darkScene: ['S4', 'S5', 'S6', 'S10'].includes(scene.id),
    usedBlink: state.usedTools.has('blink'),
    usedFreeze: state.usedTools.has('freeze'),
    allTools: ['loupe', 'blink', 'freeze', 'hint', 'drawer', 'notebook'].every((t) => state.usedTools.has(t)),
    ngplus: save.ngplus,
  };
  saveGame();
  sfx.seal();
  setTimeout(() => sfx.stars(), 420);
  for (const a of checkAchievements(save, context)) setTimeout(() => bus.emit('achievement', a), 600);
  const isLast = state.run ? state.run.index >= state.run.queue.length - 1 : true;
  showResult({
    scene,
    stars,
    score: total,
    base: state.score - timeBonus - starBonus,
    timeBonus,
    starBonus,
    timeRatio,
    isLast,
    nextLabel: isLast ? (state.mode === 'story' ? 'Finish the story' : 'Continue') : 'Next mirror',
    onNext: () => {
      if (isLast) endRun();
      else nextInRun();
    },
    onRetry: retryScene,
    onMap: () => {
      stopAmbience();
      showScreen('map');
    },
  });
});

bus.on('scene-failed', ({ reason }) => {
  if (state.phase === 'sealed') return;
  showFail({
    reason,
    retryLabel: state.mode === 'blitz' ? 'Next round' : 'Try again',
    onRetry: retryScene,
    onMap: () => {
      stopAmbience();
      showScreen('map');
    },
  });
});

bus.on('time-up', () => bus.emit('scene-failed', { reason: 'time' }));

// ---- UI buttons ----

bus.on('ui-action', ({ action, mode, sceneId }) => {
  if (action === 'start-mode') startMode(mode);
  else if (action === 'open-title') showScreen('title');
  else if (action === 'open-map') showScreen('map');
  else if (action === 'open-gallery') showScreen('gallery');
  else if (action === 'open-about') showScreen('about');
  else if (action === 'open-scene') {
    startRun(state.mode === 'relaxed' ? 'relaxed' : 'story', [{ sceneId, condition: 'clear' }]);
  } else if (action === 'restart') retryScene();
  else if (action === 'pause') togglePause();
  else if (action === 'map') {
    stopAmbience();
    showScreen('map');
  } else if (action === 'fullscreen') {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  } else if (action === 'mute') {
    bus.emit('mute-request', {});
  }
});

function togglePause() {
  if (state.phase !== 'playing') return;
  state.paused = !state.paused;
  if (state.paused) {
    bus.emit('pause-opened', {});
  } else {
    bus.emit('pause-closed', {});
  }
}

bus.on('pause-request', togglePause);
