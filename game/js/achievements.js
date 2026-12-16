// achievements.js -- the 24 badges and the one place that decides when one opens.
// Each check reads the save and a small context object from the event that just happened.

import { saveGame } from './save.js';

const sealedCount = (save) => Object.values(save.scene).filter((s) => s.clear).length;
const totalStars = (save) => Object.values(save.scene).reduce((sum, s) => sum + (s.stars ?? 0), 0);

/** Every achievement, in the order the gallery shows them. */
export const ACHIEVEMENTS = [
  { id: 'first_mirror', name: 'First Glass', desc: 'Seal your first mirror.', icon: '✦', check: (s) => sealedCount(s) >= 1 },
  { id: 'light_seamstress', name: 'Light Seamstress', desc: 'Seal five mirrors.', icon: '✧', check: (s) => sealedCount(s) >= 5 },
  { id: 'silver_eye', name: 'Silver Eye', desc: 'Seal all ten mirrors.', icon: '◉', check: (s) => sealedCount(s) >= 10 },
  { id: 'perfect', name: 'Perfect!', desc: 'Earn three stars on one mirror.', icon: '★', check: (s) => Object.values(s.scene).some((x) => x.stars >= 3) },
  { id: 'star_collector', name: 'Star Collector', desc: 'Hold fifteen stars.', icon: '✶', check: (s) => totalStars(s) >= 15 },
  { id: 'full_sky', name: 'A Full Sky', desc: 'Hold all thirty stars.', icon: '✷', check: (s) => totalStars(s) >= 30 },
  { id: 'combo_maestro', name: 'Combo Maestro', desc: 'Reach a combo of ten.', icon: '❋', check: (s, st, c) => (c.bestCombo ?? 0) >= 10 },
  { id: 'combo_god', name: 'Combo God', desc: 'Reach a combo of fourteen.', icon: '✺', check: (s, st, c) => (c.bestCombo ?? 0) >= 14 },
  { id: 'no_blink', name: 'Without a Blink', desc: 'Seal a mirror with no hint and no wrong click.', icon: '◌', check: (s, st, c) => c.sealed && c.hintsUsed === 0 && c.wrong === 0 },
  { id: 'blitz_5000', name: 'Blitz 5,000', desc: 'Score five thousand in one Blitz run.', icon: '⚡', check: (s) => (s.mode.blitzBest ?? 0) >= 5000 },
  { id: 'one_chance', name: 'One Chance', desc: 'Seal a mirror in Cracked Mirror mode.', icon: '❖', check: (s, st, c) => c.sealed && c.mode === 'cracked' },
  { id: 'doodle_hunter', name: 'Doodle Hunter', desc: 'Find five of Jahil’s doodles.', icon: '☺', check: (s) => s.doodles.length >= 5 },
  { id: 'jahil_book', name: 'The Whole Jahil Book', desc: 'Collect every doodle and the closing page.', icon: '☻', check: (s) => s.doodles.length >= 10 },
  { id: 'detective', name: 'Mirror Detective', desc: 'Collect all ten world cards.', icon: '✉', check: (s) => s.cards.length >= 10 },
  { id: 'patience', name: 'Patience Is a Key', desc: 'Seal a mirror after a full minute in it.', icon: '⌛', check: (s, st, c) => c.sealed && (c.elapsed ?? 0) >= 60 },
  { id: 'tools', name: 'Listener of Tools', desc: 'Use every tool at least once.', icon: '⚒', check: (s, st, c) => c.allTools === true },
  { id: 'golden_watch', name: 'Golden Watch', desc: 'Seal a mirror with half its time still left.', icon: '⌚', check: (s, st, c) => c.sealed && (c.timeRatio ?? 0) >= 0.5 },
  { id: 'experienced', name: 'Experienced', desc: 'Make twenty wrong clicks in all.', icon: '✗', check: (s) => (s.stats.wrong ?? 0) >= 20 },
  { id: 'daily_regular', name: 'Daily Regular', desc: 'Play the Daily Challenge on three days.', icon: '☼', check: (s) => (s.stats.days ?? []).length >= 3 },
  { id: 'reverse_mirror', name: 'Reverse Mirror', desc: 'Seal a mirror in the Reverse Mirror (New Game+).', icon: '⇋', check: (s, st, c) => c.sealed && c.ngplus === true },
  { id: 'blind_mirror', name: 'Mirror Blind', desc: 'Seal a dark world without blink or time freeze.', icon: '☾', check: (s, st, c) => c.sealed && c.darkScene && !c.usedBlink && !c.usedFreeze },
  { id: 'shard_collector', name: 'Shard Collector', desc: 'Hold fifty shards.', icon: '◈', check: (s) => s.shards.length >= 50 },
  { id: 'shard_expert', name: 'Shard Expert', desc: 'Hold a hundred shards.', icon: '◆', check: (s) => s.shards.length >= 100 },
  { id: 'epilogue', name: 'Epilogue', desc: 'See the ending.', icon: '∞', check: (s) => s.seen.ending === true },
];

/** Open every achievement the context now satisfies; returns the newly opened ones. */
export function checkAchievements(save, context = {}) {
  const opened = [];
  for (const a of ACHIEVEMENTS) {
    if (save.ach.includes(a.id)) continue;
    let ok = false;
    try {
      ok = a.check(save, save.stats, context);
    } catch {
      ok = false;
    }
    if (ok) {
      save.ach.push(a.id);
      opened.push(a);
    }
  }
  if (opened.length > 0) saveGame();
  return opened;
}

export function achievementById(id) {
  return ACHIEVEMENTS.find((a) => a.id === id);
}
