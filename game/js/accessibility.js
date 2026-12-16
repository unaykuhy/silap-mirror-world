// accessibility.js -- the toggles that change how the game looks and moves:
// reduced motion, high contrast, colour-blind marker shapes, large text, and
// turning the random mirror events off. Stored in the save, applied to #stage.

import { saveGame } from './save.js';

const FLAGS = ['reducedMotion', 'highContrast', 'colorblind', 'largeText', 'eventsOff'];

/** Apply every saved preference to the stage element (and mute to the audio later). */
export function applySettings(save) {
  const stage = document.getElementById('stage');
  if (!stage) return;
  const s = save.settings;
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  stage.dataset.reducedMotion = String(Boolean(s.reducedMotion || prefersReduced));
  stage.dataset.highContrast = String(Boolean(s.highContrast));
  stage.dataset.colorblind = String(Boolean(s.colorblind));
  stage.dataset.largeText = String(Boolean(s.largeText));
  stage.dataset.eventsOff = String(Boolean(s.eventsOff));
}

/** Flip one preference and persist it. Returns the new value. */
export function toggleSetting(save, key) {
  if (!FLAGS.includes(key)) return save.settings[key];
  save.settings[key] = !save.settings[key];
  saveGame();
  applySettings(save);
  return save.settings[key];
}

/** The switches the About screen lists, in display order. */
export const SETTING_LABELS = [
  ['reducedMotion', 'Reduce motion'],
  ['highContrast', 'High contrast'],
  ['colorblind', 'Colour-blind markers'],
  ['largeText', 'Large text'],
  ['eventsOff', 'No random mirror events'],
];
