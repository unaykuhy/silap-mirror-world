// events.js -- Jahil's little interruptions: wind, a blink, fog, a butterfly, a passing
// shadow, a helpful glint and (in Cracked Mirror) a burst of fast time. Every event is
// fair: none in the first ten seconds or the last five, none covering more than 40% of a
// panel, and the decorative ones can never be clicked as a mistake.

import { state, unfoundDiffs, bus } from './state.js';
import { loadSave } from './save.js';
import { flashMarker } from './render.js';

const EVENTS = [
  { id: 'wind', weight: 3, modes: null, duration: 2000 },
  { id: 'dim', weight: 3, modes: null, duration: 1500 },
  { id: 'fog', weight: 2, modes: null, duration: 2000 },
  { id: 'butterfly', weight: 2, modes: null, duration: 1200 },
  { id: 'shadow', weight: 2, modes: null, duration: 900 },
  { id: 'glint', weight: 2, modes: ['relaxed', 'cracked'], duration: 1100 },
  { id: 'quicktime', weight: 2, modes: ['cracked'], duration: 8000 },
];

let countdown = 0;
let timers = [];

/** Reset the event clock at the start of a scene. */
export function resetEvents() {
  for (const t of timers) clearTimeout(t);
  timers = [];
  countdown = 9 + Math.random() * 5;
  document.getElementById('play-area')?.classList.remove('ev-wind', 'ev-fog', 'ev-shadow');
}

/** Advance the event clock; call once per frame with the frame's seconds. */
export function updateEvents(dt) {
  if (state.phase !== 'playing' || state.paused) return;
  const save = loadSave();
  if (!state.modeInfo.events || save.settings.eventsOff) return;
  if (state.elapsed < 10) return;
  if (state.modeInfo.timer && state.timeLeft < 5) return;
  countdown -= dt;
  if (countdown > 0) return;
  countdown = (state.mode === 'cracked' ? 6 : 13) + Math.random() * 6;
  triggerEvent();
}

function triggerEvent() {
  const pool = EVENTS.filter((e) => !e.modes || e.modes.includes(state.mode));
  const total = pool.reduce((sum, e) => sum + e.weight, 0);
  let roll = Math.random() * total;
  let picked = pool[0];
  for (const e of pool) {
    roll -= e.weight;
    if (roll <= 0) {
      picked = e;
      break;
    }
  }
  run(picked);
}

function later(fn, ms) {
  timers.push(setTimeout(fn, ms));
}

function run(event) {
  const area = document.getElementById('play-area');
  if (!area) return;
  bus.emit('random-event', { kind: event.id });
  switch (event.id) {
    case 'wind': {
      area.classList.add('ev-wind');
      later(() => area.classList.remove('ev-wind'), event.duration);
      break;
    }
    case 'dim': {
      const side = Math.random() < 0.5 ? 'ev-dim-left' : 'ev-dim-right';
      area.classList.add(side);
      later(() => area.classList.remove(side), event.duration);
      break;
    }
    case 'fog': {
      const side = Math.random() < 0.5 ? 'ev-fog-left' : 'ev-fog-right';
      area.classList.add(side);
      later(() => area.classList.remove(side), event.duration);
      break;
    }
    case 'butterfly': {
      const side = Math.random() < 0.5 ? 'left' : 'right';
      const layer = document.getElementById(side === 'left' ? 'markers-left' : 'markers-right');
      if (!layer) break;
      const node = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      node.setAttribute('class', 'ev-butterfly');
      node.innerHTML = '<ellipse cx="-9" cy="-4" rx="9" ry="12" fill="#F2B233" opacity="0.9"/><ellipse cx="9" cy="-4" rx="9" ry="12" fill="#F2B233" opacity="0.9"/><ellipse cx="0" cy="0" rx="3" ry="10" fill="#2A1B0E"/>';
      const x = 100 + Math.random() * 560;
      const y = 100 + Math.random() * 380;
      node.setAttribute('transform', `translate(${x} ${y})`);
      layer.append(node);
      later(() => node.remove(), event.duration);
      break;
    }
    case 'shadow': {
      area.classList.add('ev-shadow');
      later(() => area.classList.remove('ev-shadow'), event.duration);
      break;
    }
    case 'glint': {
      const pool = unfoundDiffs();
      if (pool.length === 0) break;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      for (const id of ['markers-left', 'markers-right']) {
        const svg = document.getElementById(id);
        if (svg) flashMarker(svg, pick.x * 760, pick.y * 600, 'hint');
      }
      break;
    }
    case 'quicktime': {
      state.quickUntil = performance.now() + event.duration;
      bus.emit('toast', { text: 'Jahil hurries the clock!', kind: 'bad' });
      break;
    }
    default:
      break;
  }
}
