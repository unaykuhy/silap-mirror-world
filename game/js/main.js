// main.js -- boot: scale the stage, load the save, build the UI, wire the bus and run
// the one animation loop. It also holds the quiet debug hook used to stage screenshots.

import { state, bus, tick, MODES } from './state.js';
import { loadSave, saveGame } from './save.js';
import { applySettings } from './accessibility.js';
import { initAudio, setMuted, sfx, startAmbience, stopAmbience } from './audio.js';
import { setupInput, stageLoupe, useDrawer } from './input.js';
import {
  initUI, showScreen, updateHud, updateTools, openPause, closePause, openHelp, toast, scorePopup,
} from './ui.js';
import { startMode, startSceneById } from './modes.js';
import { updateEvents } from './events.js';
import { SCENES, sceneById } from './scenes/index.js';

// ---- the fixed stage, scaled to the window and letterboxed ----

function fitStage() {
  const stage = document.getElementById('stage');
  const scale = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
  stage.style.transform = `scale(${scale})`;
  stage.style.left = `${(window.innerWidth - 1600 * scale) / 2}px`;
  stage.style.top = `${(window.innerHeight - 900 * scale) / 2}px`;
}

// ---- pause, mute, help and fullscreen, the one place they are wired ----

function wireOverlays() {
  bus.on('pause-opened', () => {
    openPause({
      onResume: () => {
        state.paused = false;
        closePause();
      },
      onRestart: () => {
        state.paused = false;
        closePause();
        bus.emit('ui-action', { action: 'restart' });
      },
      onQuit: () => {
        state.paused = false;
        state.phase = 'idle';
        closePause();
        stopAmbience();
        showScreen('map');
      },
    });
  });
  bus.on('pause-closed', closePause);
  bus.on('mute-request', () => {
    const save = loadSave();
    save.settings.mute = !save.settings.mute;
    setMuted(save.settings.mute);
    saveGame();
    toast({ text: save.settings.mute ? 'Sound off.' : 'Sound on.', kind: '' });
  });
  bus.on('help-request', openHelp);
  bus.on('fullscreen-request', () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  });
  bus.on('scene-ready', ({ scene }) => {
    document.getElementById('stage').dataset.scene = scene.id;
  });
  bus.on('scene-started', () => {
    if (state.modeInfo?.timer) state.paused = false;
  });
}

// ---- the loop ----

let lastFrame = performance.now();
let lastSecond = null;

function loop(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  tick(now);
  updateEvents(dt);
  updateHud();
  if (state.phase === 'playing' && state.modeInfo.timer && state.timeLeft <= 10) {
    const second = Math.ceil(state.timeLeft);
    if (second !== lastSecond) {
      lastSecond = second;
      if (second > 0) sfx.tick();
    }
  }
  requestAnimationFrame(loop);
}

// ---- the screenshot staging hook (dev only; it never runs unless called) ----

function exposeDevApi() {
  window.__silap = {
    state,
    bus,
    scenes: SCENES,
    startScene: (id, options) => startSceneById(id, options),
    startMode,
    /**
     * Stage a screenshot: a real scene rendered by the real code, with the HUD
     * numbers set to a known, consistent state. Used only by the build's own
     * screenshot script, never by a player.
     */
    stage(spec) {
      const save = loadSave();
      const scene = sceneById(spec.scene);
      if (!scene) throw new Error(`no scene ${spec.scene}`);
      if (typeof spec.shards === 'number') {
        // Every earlier mirror's shards, then this mirror's finds so far: the count
        // matches the story progress a player would really have at this point.
        const before = SCENES.slice(0, SCENES.indexOf(scene)).flatMap((s) => s.diffs.map((d) => d.id));
        save.shards = [...before, ...(spec.found ?? [])].slice(0, spec.shards);
        save.scene = Object.fromEntries(SCENES.map((s, i) => [s.id, { best: 0, stars: i < spec.sealedScenes ? 3 : 0, clear: i < spec.sealedScenes }]));
      }
      state.mode = 'story';
      state.modeInfo = MODES.story;
      state.run = { mode: 'story', queue: [{ sceneId: scene.id }], index: 0 };
      startSceneById(scene.id, { mode: 'story', condition: 'clear' });
      state.found = [...spec.found];
      state.wrong = spec.wrong ?? 0;
      state.strikes = spec.strikes ?? 0;
      state.hints = spec.hints ?? 3;
      state.hintsUsed = spec.hintsUsed ?? 0;
      state.score = spec.score ?? 0;
      state.combo = spec.combo ?? 0;
      state.bestCombo = spec.combo ?? 0;
      state.timeMax = spec.timeMax ?? scene.time;
      state.timeLeft = spec.timeLeft ?? scene.time;
      state.freshId = spec.fresh ?? null;
      state.phase = 'playing';
      state.paused = true;
      bus.emit('markers-refresh');
      updateHud();
      updateTools();
      for (const t of spec.toasts ?? []) toast({ duration: 60000, ...t });
      if (spec.popup) scorePopup(spec.popup.x, spec.popup.y, spec.popup.label, spec.popup.hold ?? true);
      if (spec.drawer) useDrawer();
      if (spec.loupe) stageLoupe(spec.loupe.side ?? 'left', spec.loupe.x, spec.loupe.y);
    },
  };
}

// ---- boot ----

function boot() {
  fitStage();
  window.addEventListener('resize', fitStage);
  const save = loadSave();
  applySettings(save);
  setMuted(save.settings.mute);
  initUI();
  setupInput();
  wireOverlays();
  document.addEventListener('pointerdown', () => initAudio(), { once: true });
  window.addEventListener('keydown', () => initAudio(), { once: true });
  showScreen('title');
  requestAnimationFrame((now) => {
    lastFrame = now;
    loop(now);
  });
  exposeDevApi();
}

boot();
