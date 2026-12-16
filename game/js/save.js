// save.js -- progress in localStorage, versioned, migrated and never fatal.
// If localStorage is unavailable (sandboxed iframe, private mode) the game keeps
// the same object in memory and plays on; it warns softly instead of crashing.

const KEY = 'silap.save.v1';

/** A fresh save: the shape documented in the concept (section 4.7) plus small counters. */
export function defaultSave() {
  return {
    v: 1,
    shards: [],
    scene: {},
    doodles: [],
    cards: [],
    ach: [],
    settings: { mute: false, reducedMotion: false, highContrast: false, colorblind: false, largeText: false, eventsOff: false },
    daily: {},
    mode: { blitzBest: 0 },
    ngplus: false,
    seen: { intro: false, ending: false },
    stats: { wrong: 0, hints: 0, bestCombo: 0, tools: [], days: [], slowClears: 0 },
  };
}

let cache = null;
let storageOk = true;

/** Merge an older or partial save onto the defaults, so a missing key never breaks a run. */
function migrate(raw) {
  const base = defaultSave();
  if (!raw || typeof raw !== 'object') return base;
  const merged = { ...base, ...raw };
  merged.settings = { ...base.settings, ...(raw.settings ?? {}) };
  merged.mode = { ...base.mode, ...(raw.mode ?? {}) };
  merged.stats = { ...base.stats, ...(raw.stats ?? {}) };
  merged.daily = { ...(raw.daily ?? {}) };
  merged.scene = { ...(raw.scene ?? {}) };
  for (const key of ['shards', 'doodles', 'cards', 'ach']) {
    if (!Array.isArray(merged[key])) merged[key] = [];
  }
  merged.seen = { ...base.seen, ...(raw.seen ?? {}) };
  merged.v = 1;
  return merged;
}

/** The current save, loaded once from storage and kept in memory from then on. */
export function loadSave() {
  if (cache) return cache;
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
    if (raw === null) storageOk = true;
  } catch {
    storageOk = false;
  }
  if (raw) {
    try {
      cache = migrate(JSON.parse(raw));
    } catch {
      // Corrupt JSON: keep playing on a fresh in-memory save, and say so once.
      cache = defaultSave();
      setTimeout(() => {
        document.dispatchEvent(new CustomEvent('silap-save-warning', { detail: 'Progress could not be read and starts fresh in this tab.' }));
      }, 0);
    }
  } else {
    cache = defaultSave();
  }
  return cache;
}

/** Write the save back. Returns false when storage refuses (progress stays in memory). */
export function saveGame() {
  if (!cache) return false;
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
    storageOk = true;
    return true;
  } catch {
    storageOk = false;
    return false;
  }
}

export function storageAvailable() {
  return storageOk;
}

/** Wipe progress (the About screen's reset asks twice before calling this). */
export function resetSave() {
  cache = defaultSave();
  saveGame();
  return cache;
}

/** Add a value to one of the save's list fields; returns true when it was new. */
export function collect(field, value) {
  const save = loadSave();
  const list = save[field];
  if (!Array.isArray(list) || list.includes(value)) return false;
  list.push(value);
  saveGame();
  return true;
}

/** Record one scene's best result: best score, stars and whether it is sealed. */
export function recordScene(sceneId, { score, stars }) {
  const save = loadSave();
  const prev = save.scene[sceneId] ?? { best: 0, stars: 0, clear: false };
  save.scene[sceneId] = {
    best: Math.max(prev.best, score),
    stars: Math.max(prev.stars, stars),
    clear: prev.clear || stars > 0,
  };
  saveGame();
  return save.scene[sceneId];
}

/** How many shards two lists share, for progress lines. */
export function countOf(field) {
  return loadSave()[field].length;
}
