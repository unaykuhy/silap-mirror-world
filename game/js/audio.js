// audio.js -- every sound is synthesised with WebAudio; there is not one audio file.
// One AudioContext, a master gain and a compressor, opened on the first gesture.
// Instruments: blip, chime, thud, sparkle, crack, tick, plus a low ambience per world.

let ctx = null;
let master = null;
let compressor = null;
let muted = false;

const ambience = { timer: null, drone: null, droneGain: null, config: null, step: 0, nextAt: 0 };

/** Per-world ambience recipes: a root note, a scale, a tempo and a colour. */
const AMBIENCE = {
  bakery: { root: 261.63, scale: [0, 2, 4, 5, 7, 9, 11], tempo: 0.55, wave: 'triangle', drone: false },
  greenhouse: { root: 349.23, scale: [0, 2, 4, 6, 7, 9, 11], tempo: 0.72, wave: 'sine', drone: false },
  cloudlab: { root: 440.0, scale: [0, 2, 4, 5, 7, 9, 11], tempo: 0.85, wave: 'sine', drone: true },
  arcade: { root: 220.0, scale: [0, 3, 5, 7, 10], tempo: 0.17, wave: 'square', drone: false },
  library: { root: 293.66, scale: [0, 2, 3, 5, 7, 9, 10], tempo: 0.62, wave: 'triangle', drone: false },
  desert: { root: 329.63, scale: [0, 1, 4, 5, 7, 8, 11], tempo: 0.95, wave: 'sine', drone: true },
  subway: { root: 392.0, scale: [0, 2, 4, 5, 7, 9, 10], tempo: 0.5, wave: 'triangle', drone: true },
  factory: { root: 466.16, scale: [0, 2, 4, 5, 7, 9, 11], tempo: 0.3, wave: 'square', drone: false },
  bedroom: { root: 311.13, scale: [0, 2, 4, 5, 7, 8, 10], tempo: 0.85, wave: 'sine', drone: false },
  space: { root: 110.0, scale: [0, 3, 7, 10], tempo: 1.5, wave: 'sine', drone: true },
};

/** Open (or resume) the audio context. Safe to call on every click. */
export function initAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try {
    ctx = new AC();
  } catch {
    return null;
  }
  compressor = ctx.createDynamicsCompressor();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.55;
  master.connect(compressor);
  compressor.connect(ctx.destination);
  return ctx;
}

export function setMuted(value) {
  muted = value;
  if (master) master.gain.value = value ? 0 : 0.55;
  if (value) stopAmbience();
}

export function isMuted() {
  return muted;
}

function tone({ freq, dur = 0.2, type = 'sine', gain = 0.18, when = 0, slideTo = null }) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

function noiseBurst({ dur = 0.06, gain = 0.12, when = 0, filter = null, sweepTo = null }) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + when;
  const frames = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const g = ctx.createGain();
  g.gain.value = gain;
  let node = src;
  if (filter) {
    const bq = ctx.createBiquadFilter();
    bq.type = filter;
    bq.frequency.setValueAtTime(sweepTo ? 1800 : 900, t0);
    if (sweepTo) bq.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
    node.connect(bq);
    node = bq;
  }
  node.connect(g).connect(master);
  src.start(t0);
  src.stop(t0 + dur);
}

export const sfx = {
  blip: (freq = 660) => tone({ freq, dur: 0.08, type: 'square', gain: 0.06 }),
  chime: (combo = 1) => {
    const steps = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31];
    const semis = steps[Math.min(steps.length - 1, Math.max(0, combo - 1))];
    const base = 523.25 * 2 ** (semis / 12);
    tone({ freq: base, dur: 0.32, type: 'triangle', gain: 0.16 });
    tone({ freq: base * 1.5, dur: 0.26, type: 'triangle', gain: 0.08, when: 0.035 });
  },
  thud: () => {
    tone({ freq: 96, dur: 0.2, type: 'sine', gain: 0.3, slideTo: 46 });
    noiseBurst({ dur: 0.05, gain: 0.08, filter: 'lowpass' });
  },
  crack: () => {
    noiseBurst({ dur: 0.12, gain: 0.16, filter: 'highpass', sweepTo: 3200 });
    tone({ freq: 180, dur: 0.16, type: 'sawtooth', gain: 0.08, slideTo: 60 });
  },
  hint: () => {
    tone({ freq: 880, dur: 0.16, type: 'sine', gain: 0.1 });
    tone({ freq: 1318.5, dur: 0.22, type: 'sine', gain: 0.08, when: 0.1 });
  },
  sparkle: () => {
    [1046.5, 1318.5, 1568, 2093].forEach((f, i) => tone({ freq: f, dur: 0.2, type: 'triangle', gain: 0.07, when: i * 0.06 }));
  },
  seal: () => {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone({ freq: f, dur: 0.6, type: 'triangle', gain: 0.09, when: i * 0.08 }));
    tone({ freq: 261.63, dur: 1.1, type: 'sine', gain: 0.1 });
  },
  stars: () => {
    [783.99, 1046.5, 1318.5].forEach((f, i) => tone({ freq: f, dur: 0.28, type: 'sine', gain: 0.08, when: i * 0.1 }));
  },
  fanfare: () => {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone({ freq: f, dur: 0.34, type: 'triangle', gain: 0.09, when: i * 0.12 }));
  },
  tick: () => tone({ freq: 1000, dur: 0.02, type: 'square', gain: 0.05 }),
  click: () => tone({ freq: 440, dur: 0.05, type: 'square', gain: 0.04 }),
};

/** Start the gentle looping ambience for a world (muted or unknown worlds do nothing). */
export function startAmbience(worldId) {
  stopAmbience();
  const config = AMBIENCE[worldId];
  if (!ctx || muted || !config) return;
  ambience.config = config;
  ambience.step = 0;
  ambience.nextAt = ctx.currentTime + 0.3;
  if (config.drone) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = config.root / 2;
    gain.gain.value = 0.02;
    osc.connect(gain).connect(master);
    osc.start();
    ambience.drone = osc;
    ambience.droneGain = gain;
  }
  ambience.timer = setInterval(scheduleAmbience, 120);
}

function scheduleAmbience() {
  if (!ctx || !ambience.config || muted) return;
  const { config } = ambience;
  while (ambience.nextAt < ctx.currentTime + 0.35) {
    const step = ambience.step;
    const rest = step % 5 === 2 || step % 7 === 3;
    if (!rest) {
      const degrees = config.scale;
      const degree = degrees[(step * 3) % degrees.length];
      const octave = 1 + (step % 3 === 0 ? 1 : 0);
      const freq = config.root * 2 ** (degree / 12) * octave;
      const when = ambience.nextAt - ctx.currentTime;
      const gain = config.wave === 'square' ? 0.018 : 0.03;
      tone({ freq, dur: config.wave === 'square' ? 0.12 : 0.5, type: config.wave, gain, when });
    }
    ambience.step += 1;
    ambience.nextAt += config.tempo;
  }
}

export function stopAmbience() {
  if (ambience.timer) clearInterval(ambience.timer);
  ambience.timer = null;
  if (ambience.drone) {
    try {
      ambience.drone.stop();
    } catch {
      /* already stopped */
    }
  }
  ambience.drone = null;
  ambience.droneGain = null;
  ambience.config = null;
}
