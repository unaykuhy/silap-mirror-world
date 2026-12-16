// input.js -- mouse and keyboard as one set of actions: marking a difference, a near
// miss, a wrong click, the hint, the tools, the loupe, the keyboard cursor and pausing.
// Every mouse action has a key and every key has a button, as the concept requires.

import {
  state, bus, registerFind, registerWrong, registerWarm, registerHint, unfoundDiffs, activeDiffs,
} from './state.js';
import { drawMarkers, drawCrack, flashMarker, renameIds, HIT_RADIUS, PANEL_W, PANEL_H } from './render.js';
import { sfx, initAudio } from './audio.js';
import { loadSave, collect, saveGame } from './save.js';

const PANEL_ORIGIN = { left: { x: 24, y: 80 }, right: { x: 816, y: 80 } };

const cursor = { panel: 'left', x: PANEL_W / 2, y: PANEL_H / 2, visible: false, held: new Map() };
let loupePanel = null;
let lastPointer = { x: 0, y: 0 };

const panel = (side) => document.getElementById(side === 'left' ? 'panel-left' : 'panel-right');
const markers = (side) => document.getElementById(side === 'left' ? 'markers-left' : 'markers-right');

/** Panel coordinates of a pointer event over one panel. */
function panelPoint(svg, event) {
  const r = svg.getBoundingClientRect();
  return { x: ((event.clientX - r.left) / r.width) * PANEL_W, y: ((event.clientY - r.top) / r.height) * PANEL_H };
}

/** Redraw the numbered markers on both panels after a find. */
function refreshMarkers() {
  if (!state.scene) return;
  const colorblind = loadSave().settings.colorblind;
  for (const side of ['left', 'right']) {
    drawMarkers(markers(side), state.scene, state.found, { freshId: state.freshId, colorblind });
    if (state.strikes > 0) drawCrack(markers(side), state.strikes);
  }
}
bus.on('scene-started', () => {
  cursor.visible = false;
  cursor.x = PANEL_W / 2;
  cursor.y = PANEL_H / 2;
  hideCursorMark();
  hideLoupe();
  refreshMarkers();
});
bus.on('markers-refresh', refreshMarkers);

function findDiff(diff) {
  const result = registerFind(diff);
  const save = loadSave();
  const newShard = collect('shards', diff.id);
  save.stats.bestCombo = Math.max(save.stats.bestCombo ?? 0, result.combo);
  saveGame();
  sfx.chime(result.combo);
  refreshMarkers();
  bus.emit('diff-found', { diff, ...result, newShard });
  if (result.done) bus.emit('scene-sealed', {});
}

function wrongClick(side, x, y) {
  const { strike, failed } = registerWrong();
  const save = loadSave();
  save.stats.wrong = (save.stats.wrong ?? 0) + 1;
  saveGame();
  sfx.thud();
  sfx.crack();
  document.getElementById(`wrap-${side}`)?.classList.add('shake');
  setTimeout(() => document.getElementById(`wrap-${side}`)?.classList.remove('shake'), 420);
  for (const s of ['left', 'right']) flashMarker(markers(s), x, y, 'wrong');
  refreshMarkers();
  bus.emit('wrong-click', { strike, failed });
  if (failed) bus.emit('scene-failed', { reason: 'strikes' });
}

function nearMiss(side, diff, x, y) {
  if (!registerWarm()) {
    wrongClick(side, x, y);
    return;
  }
  for (const s of ['left', 'right']) flashMarker(markers(s), diff.x * PANEL_W, diff.y * PANEL_H, 'warm');
  sfx.blip(330);
  bus.emit('near-miss', { diff, left: state.warmCount });
}

/** One mark at (x, y) on a panel, from a click or the keyboard. */
function markAt(side, x, y, target) {
  if (state.phase !== 'playing' || state.paused || !state.scene) return;
  initAudio();
  const doodle = target?.closest?.('[data-doodle]');
  if (doodle) {
    collectDoodle(doodle.getAttribute('data-doodle'));
    return;
  }
  let diff = null;
  const tagged = target?.closest?.('[data-diff]');
  if (tagged) {
    const id = tagged.getAttribute('data-diff');
    diff = activeDiffs().find((d) => d.id === id && !state.found.includes(d.id)) ?? null;
  }
  if (!diff) {
    let best = null;
    let bestDist = Infinity;
    for (const d of unfoundDiffs()) {
      const dist = Math.hypot(d.x * PANEL_W - x, d.y * PANEL_H - y);
      if (dist < bestDist) {
        best = d;
        bestDist = dist;
      }
    }
    if (best && bestDist <= HIT_RADIUS) diff = best;
    else if (best && bestDist <= HIT_RADIUS * 2) {
      nearMiss(side, best, x, y);
      return;
    } else {
      wrongClick(side, x, y);
      return;
    }
  }
  findDiff(diff);
}

function collectDoodle(sceneId) {
  const save = loadSave();
  if (!collect('doodles', sceneId)) return;
  sfx.sparkle();
  bus.emit('doodle-found', { sceneId });
  saveGame();
}

/** The hint button and H: pulse one unfound difference on both panels. */
export function useHint() {
  if (state.phase !== 'playing' || state.paused) return;
  const pick = registerHint();
  if (!pick) {
    sfx.blip(220);
    bus.emit('toast', { text: 'No hints left in this mirror.', kind: 'bad' });
    return;
  }
  initAudio();
  sfx.hint();
  for (const s of ['left', 'right']) flashMarker(markers(s), pick.x * PANEL_W, pick.y * PANEL_H, 'hint');
  state.usedTools.add('hint');
  bus.emit('hint-used', { diff: pick, left: state.hints });
}

/** Blink: pulse a random unfound spot, twice a scene. */
export function useBlink() {
  if (state.phase !== 'playing' || state.toolBudget.blink <= 0) return;
  const pool = unfoundDiffs();
  if (pool.length === 0) return;
  state.toolBudget.blink -= 1;
  state.usedTools.add('blink');
  const pick = pool[Math.floor(Math.random() * pool.length)];
  for (const s of ['left', 'right']) flashMarker(markers(s), pick.x * PANEL_W, pick.y * PANEL_H, 'hint');
  sfx.blip(880);
  bus.emit('tool-used', { tool: 'blink', left: state.toolBudget.blink });
}

/** Time freeze: the clock stops for five seconds, once a scene. */
export function useFreeze() {
  if (state.phase !== 'playing' || state.toolBudget.freeze <= 0) return;
  state.toolBudget.freeze -= 1;
  state.frozen = 5;
  state.usedTools.add('freeze');
  sfx.blip(520);
  bus.emit('tool-used', { tool: 'freeze', left: state.toolBudget.freeze });
}

/** Jealous compass (Relaxed mode): point at the nearest unfound difference. */
export function useCompass() {
  if (state.phase !== 'playing' || state.toolBudget.compass <= 0) return;
  const pool = unfoundDiffs();
  if (pool.length === 0) return;
  state.toolBudget.compass -= 1;
  state.usedTools.add('compass');
  const target = pool[0];
  for (const s of ['left', 'right']) flashMarker(markers(s), target.x * PANEL_W, target.y * PANEL_H, 'hint');
  sfx.hint();
  bus.emit('tool-used', { tool: 'compass', left: state.toolBudget.compass });
}

// ---- the loupe ----

function showLoupe(side) {
  const svg = panel(side);
  const loupe = document.getElementById('loupe');
  const loupeSvg = document.getElementById('loupe-svg');
  if (!svg || !loupe || !loupeSvg) return;
  loupeSvg.innerHTML = svg.innerHTML;
  renameIds(loupeSvg, '-loupe');
  loupePanel = side;
  loupe.classList.remove('hidden');
  state.usedTools.add('loupe');
  bus.emit('tool-used', { tool: 'loupe' });
}

function moveLoupe(clientX, clientY) {
  if (!loupePanel) return;
  const loupe = document.getElementById('loupe');
  const loupeSvg = document.getElementById('loupe-svg');
  const svg = panel(loupePanel);
  const r = svg.getBoundingClientRect();
  const x = ((clientX - r.left) / r.width) * PANEL_W;
  const y = ((clientY - r.top) / r.height) * PANEL_H;
  loupeSvg.setAttribute('viewBox', `${x - 40} ${y - 40} 80 80`);
  const stage = document.getElementById('stage');
  const sr = stage.getBoundingClientRect();
  const scale = sr.width / 1600;
  loupe.style.left = `${(clientX - sr.left) / scale - 80}px`;
  loupe.style.top = `${(clientY - sr.top) / scale - 80}px`;
}

function hideLoupe() {
  loupePanel = null;
  document.getElementById('loupe')?.classList.add('hidden');
}

// ---- the keyboard cursor ----

function cursorMark() {
  return document.getElementById('cursor-mark');
}

function placeCursorMark() {
  const el = cursorMark();
  if (!el) return;
  if (!cursor.visible) {
    el.classList.add('hidden');
    return;
  }
  const origin = PANEL_ORIGIN[cursor.panel];
  el.classList.remove('hidden');
  el.style.left = `${origin.x + cursor.x}px`;
  el.style.top = `${origin.y + cursor.y}px`;
}

function hideCursorMark() {
  cursorMark()?.classList.add('hidden');
}

function showCursor() {
  cursor.visible = true;
  placeCursorMark();
}

function moveCursor(dx, dy) {
  showCursor();
  cursor.x = Math.max(8, Math.min(PANEL_W - 8, cursor.x + dx));
  cursor.y = Math.max(8, Math.min(PANEL_H - 8, cursor.y + dy));
  placeCursorMark();
}

// ---- listeners ----

export function setupInput() {
  for (const side of ['left', 'right']) {
    const svg = panel(side);
    svg.addEventListener('pointerdown', (event) => {
      if (event.button === 2) {
        event.preventDefault();
        showLoupe(side);
        moveLoupe(event.clientX, event.clientY);
        return;
      }
      if (event.button !== 0) return;
      const pt = panelPoint(svg, event);
      markAt(side, pt.x, pt.y, event.target);
    });
    svg.addEventListener('contextmenu', (event) => event.preventDefault());
    svg.addEventListener('pointermove', (event) => {
      lastPointer = { x: event.clientX, y: event.clientY };
      if (loupePanel) moveLoupe(event.clientX, event.clientY);
    });
    svg.addEventListener('pointerup', (event) => {
      if (event.button === 2) hideLoupe();
    });
    svg.addEventListener('pointerleave', () => {
      if (loupePanel) hideLoupe();
    });
  }
  window.addEventListener('pointerup', (event) => {
    if (event.button === 2) hideLoupe();
  });

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
}

const MOVE_KEYS = {
  ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -18], ArrowDown: [0, 18],
  a: [-18, 0], d: [18, 0], w: [0, -18], s: [0, 18],
};

function isTypingTarget(target) {
  const tag = target?.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable;
}

function onKeyDown(event) {
  if (isTypingTarget(event.target)) return;
  const key = event.key;
  if (MOVE_KEYS[key]) {
    event.preventDefault();
    if (!cursor.held.has(key)) cursor.held.set(key, performance.now());
    const heldFor = performance.now() - (cursor.held.get(key) ?? performance.now());
    const scale = 1 + Math.min(2.5, heldFor / 500);
    moveCursor(MOVE_KEYS[key][0] * scale, MOVE_KEYS[key][1] * scale);
    return;
  }
  switch (key) {
    case 'Tab':
      event.preventDefault();
      showCursor();
      cursor.panel = cursor.panel === 'left' ? 'right' : 'left';
      placeCursorMark();
      document.querySelectorAll('.panel-wrap').forEach((el, i) => {
        el.classList.toggle('focused', (i === 0) === (cursor.panel === 'left'));
      });
      return;
    case 'Enter':
    case ' ':
      if (state.screen === 'play') {
        event.preventDefault();
        markAt(cursor.panel, cursor.x, cursor.y, null);
      } else {
        event.preventDefault();
        document.querySelector('.screen.active .menu-btn.primary, .overlay:not(.hidden) .action-btn')?.click();
      }
      return;
    case 'h': case 'H':
      if (state.screen === 'play') useHint();
      return;
    case 'b': case 'B':
      if (state.screen === 'play') useBlink();
      return;
    case 't': case 'T':
      if (state.screen === 'play') useFreeze();
      return;
    case 'k': case 'K':
      if (state.screen === 'play') useCompass();
      return;
    case 'l': case 'L':
      if (state.screen === 'play' && !cursor.held.has('l')) {
        cursor.held.set('l', 1);
        showLoupe(cursor.panel);
        moveLoupe(lastPointer.x || 400, lastPointer.y || 300);
      }
      return;
    case 'd': case 'D':
      if (state.screen === 'play') useDrawer();
      return;
    case 'n': case 'N':
      if (state.screen === 'play') useNotebook();
      return;
    case 'p': case 'P': case 'Escape':
      if (state.screen === 'play') bus.emit('pause-request', {});
      else if (document.querySelector('.overlay:not(.hidden)')) document.querySelector('.overlay:not(.hidden) .action-btn')?.click();
      return;
    case 'r': case 'R':
      if (state.screen === 'play') bus.emit('restart-request', {});
      return;
    case 'm': case 'M':
      bus.emit('mute-request', {});
      return;
    case 'f': case 'F':
      bus.emit('fullscreen-request', {});
      return;
    case '?':
      bus.emit('help-request', {});
      return;
    default:
      if (state.screen === 'title' && /^[1-5]$/.test(key)) {
        document.querySelectorAll('#screen-title .menu-btn')[Number(key) - 1]?.click();
      }
  }
}

function onKeyUp(event) {
  cursor.held.delete(event.key);
  if ((event.key === 'l' || event.key === 'L') && loupePanel) hideLoupe();
}

/** Evidence drawer: every find so far as a numbered stamp. */
export function useDrawer() {
  state.usedTools.add('drawer');
  bus.emit('toggle-drawer', {});
}

/** Notebook: the narrative notes collected so far. */
export function useNotebook() {
  state.usedTools.add('notebook');
  bus.emit('toggle-notebook', {});
}

/** The tools the footer draws, with their keys and live counts. */
export function toolList() {
  return [
    { id: 'loupe', name: 'Loupe', key: 'L', hint: 'Hold to magnify' },
    { id: 'blink', name: 'Blink', key: 'B', hint: 'Pulse a hidden spot', left: state.toolBudget?.blink ?? 0 },
    { id: 'freeze', name: 'Time Freeze', key: 'T', hint: 'Stop the clock 5 s', left: state.toolBudget?.freeze ?? 0 },
    { id: 'hint', name: 'Hint', key: 'H', hint: 'Mark one difference', left: state.hints },
    { id: 'drawer', name: 'Evidence', key: 'D', hint: 'Your found stamps' },
    { id: 'notebook', name: 'Notebook', key: 'N', hint: 'What you noticed' },
  ];
}

/** Dev-only helper for the screenshot staging: open the loupe at panel coordinates. */
export function stageLoupe(side, x, y) {
  showLoupe(side);
  const loupeSvg = document.getElementById('loupe-svg');
  const loupe = document.getElementById('loupe');
  if (!loupeSvg || !loupe) return;
  loupeSvg.setAttribute('viewBox', `${x - 40} ${y - 40} 80 80`);
  const origin = PANEL_ORIGIN[side];
  loupe.style.left = `${origin.x + x - 80}px`;
  loupe.style.top = `${origin.y + y - 80}px`;
}
