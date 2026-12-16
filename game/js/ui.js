// ui.js -- everything the player sees around the two panels: the HUD, the title menu,
// the mirror map, the collection gallery, the About screen, the ending, the toolbar,
// the pause/result/fail overlays and the toasts. It renders; it never owns a game rule.

import { state, MODES, formatTime, multiplierFor, bus } from './state.js';
import { loadSave, saveGame, resetSave } from './save.js';
import { SCENES, sceneById } from './scenes/index.js';
import { embedScene } from './render.js';
import { ACHIEVEMENTS } from './achievements.js';
import { applySettings, toggleSetting, SETTING_LABELS } from './accessibility.js';
import { sfx, setMuted } from './audio.js';
import { useHint, useBlink, useFreeze, useCompass, useDrawer, useNotebook } from './input.js';

const $ = (id) => document.getElementById(id);
const act = (action, detail = {}) => bus.emit('ui-action', { action, ...detail });

// ---- icons, all inline SVG in currentColor ----

const ICONS = {
  loupe: '<circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><line x1="15" y1="15" x2="21" y2="21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  blink: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
  freeze: '<path d="M12 2v20M4 6l16 12M20 6L4 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  hint: '<path d="M12 2l2.2 6.3L21 10l-5.4 4 1.6 6.6L12 17l-5.2 3.6L8.4 14 3 10l6.8-1.7z" fill="currentColor"/>',
  drawer: '<rect x="3" y="6" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="3" y1="11" x2="21" y2="11" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="16" r="1.5" fill="currentColor"/>',
  notebook: '<path d="M5 3h13a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5z" fill="none" stroke="currentColor" stroke-width="2"/><line x1="5" y1="3" x2="5" y2="21" stroke="currentColor" stroke-width="2"/><line x1="9" y1="8" x2="16" y2="8" stroke="currentColor" stroke-width="1.8"/><line x1="9" y1="12" x2="16" y2="12" stroke="currentColor" stroke-width="1.8"/>',
  compass: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor"/>',
  pause: '<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',
  restart: '<path d="M20 12a8 8 0 1 1-2.3-5.7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  mute: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8" fill="none" stroke="currentColor" stroke-width="2"/>',
  fullscreen: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
  map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 3v15M15 6v15" stroke="currentColor" stroke-width="1.6"/>',
  back: '<path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  star: '<path d="M12 2l3 7 7.5.8-5.6 5 1.6 7.4L12 18.4 5.5 22.2l1.6-7.4-5.6-5L9 9z" fill="currentColor"/>',
  help: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="16" text-anchor="middle" font-size="12" font-family="Georgia" fill="currentColor">?</text>',
  settings: '<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" stroke="currentColor" stroke-width="2"/>',
};
const icon = (name) => `<svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] ?? ''}</svg>`;

/** Jahil's grinning paper-cut face, used on the title and in the doodle gallery. */
export function jahilFace(size = 120) {
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
    <path d="M60 6C30 6 12 28 12 56c0 30 20 52 48 52s48-22 48-52C108 28 90 6 60 6z" fill="#2B1144" stroke="#9B7BD4" stroke-width="3"/>
    <path d="M26 40l16-10M94 40L78 30" stroke="#9B7BD4" stroke-width="4" stroke-linecap="round"/>
    <circle cx="44" cy="52" r="7" fill="#F2B233"/><circle cx="44" cy="52" r="3" fill="#2B1144"/>
    <path d="M66 52q8-8 16 0" fill="none" stroke="#F2B233" stroke-width="4" stroke-linecap="round"/>
    <path d="M36 76q24 18 48 0" fill="none" stroke="#F2B233" stroke-width="4" stroke-linecap="round"/>
    <path d="M40 84l-4 8M56 90l-2 8M72 88l2 8M84 82l6 6" stroke="#F2B233" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M60 14l-3 10 6 2-4 8" fill="none" stroke="#E4572E" stroke-width="2"/>
  </svg>`;
}

function mirrorEmblem(size = 150) {
  return `<svg viewBox="0 0 150 150" width="${size}" height="${size}" aria-hidden="true">
    <ellipse cx="75" cy="82" rx="58" ry="64" fill="#8a6d1f"/>
    <ellipse cx="75" cy="82" rx="52" ry="58" fill="#c9a227"/>
    <ellipse cx="75" cy="82" rx="44" ry="50" fill="#2c2340"/>
    <path d="M48 50q-6 26 4 52" fill="none" stroke="#F3E9D2" stroke-opacity="0.35" stroke-width="5" stroke-linecap="round"/>
    <path d="M96 44l-8 20 14 12-10 18" fill="none" stroke="#E4572E" stroke-width="2.5"/>
    <circle cx="75" cy="82" r="26" fill="#3B4C7A" opacity="0.6"/>
    <path d="M66 74q4-6 9-2t9 0" fill="none" stroke="#F2B233" stroke-width="3" stroke-linecap="round"/>
    <path d="M64 92q11 8 22 0" fill="none" stroke="#F2B233" stroke-width="3" stroke-linecap="round"/>
    <circle cx="68" cy="84" r="2.5" fill="#F2B233"/><circle cx="82" cy="84" r="2.5" fill="#F2B233"/>
    <path d="M62 146h26l-6-12H68z" fill="#8a6d1f"/>
  </svg>`;
}

function wordmark() {
  return `<svg class="title-wordmark" viewBox="0 0 620 170" role="img" aria-label="SILAP">
    <text x="310" y="126" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="132" letter-spacing="22" fill="#F3E9D2">SILAP</text>
    <path d="M96 44l-14 26 18 20-12 30" fill="none" stroke="#E4572E" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
    <path d="M150 152q160 16 320 0" fill="none" stroke="#C9A227" stroke-width="3" stroke-linecap="round"/>
    <path d="M470 150l6 6-6 6-6-6z" fill="#C9A227"/>
    <circle cx="120" cy="120" r="4" fill="#C9A227"/>
  </svg>`;
}

const starSvg = (on, cls = '') => `<svg viewBox="0 0 24 24" class="${on ? '' : 'off'} ${cls}" aria-hidden="true">${ICONS.star}</svg>`;

// ---- title ----

function buildTitle() {
  const save = loadSave();
  const menu = [
    ['story', 'Story', 'Ten mirrors, one after another', 'primary'],
    ['relaxed', 'Relaxed', 'No clock, no strikes, wander the worlds'],
    ['blitz', 'Blitz', 'Five rounds, forty-five seconds each'],
    ['cracked', 'Cracked Mirror', 'One strike, wilder mirrors, more score'],
    ['daily', 'Daily Challenge', 'Three mirrors seeded by today’s date'],
    ['map', 'Mirror Map', 'Choose any world you have opened'],
  ];
  $('screen-title').innerHTML = `<div class="title-hero">
    ${wordmark()}
    <div class="title-sub">The World Behind the Mirror</div>
    <div class="title-tag">Ten mirrors. 118 small lies. One very bored spirit.</div>
    <div class="menu-list">
      ${menu.map(([mode, title, desc, cls]) => `<button class="menu-btn ${cls ?? ''}" data-mode="${mode}">
        <span class="menu-title">${title}</span><span class="menu-desc">${desc}</span>
      </button>`).join('')}
    </div>
    <div class="title-foot">
      <span>Shards <b>${save.shards.length}/118</b></span>
      <span>Stars <b>${Object.values(save.scene).reduce((n, s) => n + s.stars, 0)}/30</span>
      <span>Mirrors sealed <b>${Object.values(save.scene).filter((s) => s.clear).length}/10</b></span>
      <span>Press <span class="key">?</span> for controls</span>
    </div>
    ${mirrorEmblem(140).replace('<svg ', '<svg class="title-mirror" ')}
    ${jahilFace(110).replace('<svg ', '<svg class="title-jahil" ')}
  </div>`;
  $('screen-title').querySelectorAll('.menu-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.click();
      const mode = btn.getAttribute('data-mode');
      if (mode === 'map') act('open-map');
      else act('start-mode', { mode });
    });
  });
}

/** Re-draw the title so shard and star counts are never stale. */
export function refreshTitle() {
  buildTitle();
}

// ---- mirror map ----

/** The small navigation row shared by the map, the cabinet and the About page. */
function screenNav(current) {
  const items = [['title', 'Title'], ['map', 'Mirror Map'], ['gallery', 'Glass Cabinet'], ['about', 'About']];
  return `<div class="screen-nav">${items.filter(([id]) => id !== current)
    .map(([id, label]) => `<button class="nav-btn" data-nav="${id}">${label}</button>`).join('')}</div>`;
}

function buildMap() {
  const save = loadSave();
  const sealed = Object.values(save.scene).filter((s) => s.clear).length;
  const stars = Object.values(save.scene).reduce((n, s) => n + s.stars, 0);
  $('screen-map').innerHTML = `
    <div class="map-head">
      <h2>The Mirror Map</h2>
      <div class="map-summary">Sealed <b>${sealed}/10</b> · Stars <b>${stars}/30</b> · Shards <b>${save.shards.length}/118</b></div>
    </div>
    ${screenNav('map')}
    <div class="map-grid">
      ${SCENES.map((scene) => {
        const rec = save.scene[scene.id] ?? { best: 0, stars: 0, clear: false };
        return `<div class="world-card" data-scene="${scene.id}" tabindex="0">
          <div class="card-art">${embedScene(scene)}</div>
          <div class="card-num">Mirror ${scene.number} · ${scene.place}</div>
          <div class="card-name">${scene.name}</div>
          <div class="card-stars">${[1, 2, 3].map((n) => starSvg(rec.stars >= n)).join('')}</div>
          <div class="card-best">${rec.best > 0 ? rec.best.toLocaleString('en-US') : ''}</div>
          ${rec.clear ? '' : '<div class="card-lock">Not sealed yet</div>'}
        </div>`;
      }).join('')}
    </div>`;
  $('screen-map').querySelectorAll('.world-card').forEach((card) => {
    card.addEventListener('click', () => {
      sfx.click();
      act('open-scene', { sceneId: card.getAttribute('data-scene') });
    });
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') card.click();
    });
  });
}

// ---- gallery ----

const GALLERY_TABS = [
  ['shards', 'Shards'],
  ['stars', 'Stars'],
  ['cards', 'World Cards'],
  ['doodles', "Jahil's Book"],
  ['achievements', 'Achievements'],
];
let galleryTab = 'shards';

function buildGallery() {
  $('screen-gallery').innerHTML = `
    <div class="gallery-head">
      <h2>The Glass Cabinet</h2>
      <div class="gallery-tabs">${GALLERY_TABS.map(([id, label]) => `<button class="tab-btn${id === galleryTab ? ' active' : ''}" data-tab="${id}">${label}</button>`).join('')}</div>
    </div>
    ${screenNav('gallery')}
    <div class="gallery-body" id="gallery-body"></div>`;
  $('screen-gallery').querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      galleryTab = btn.getAttribute('data-tab');
      sfx.click();
      $('screen-gallery').querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderGalleryBody();
    });
  });
  renderGalleryBody();
}

function renderGalleryBody() {
  const body = $('gallery-body');
  if (!body) return;
  const save = loadSave();
  if (galleryTab === 'shards') {
    body.innerHTML = `<div class="shard-grid">${SCENES.flatMap((scene) => scene.diffs.map((diff) => {
      const got = save.shards.includes(diff.id);
      return `<div class="shard${got ? ' got' : ''}" style="--shard-color:${scene.palette[1]}" data-name="${diff.id} · ${diff.title}${got ? '' : ' · not found'}"></div>`;
    })).join('')}</div>
      <p style="color:var(--muted);font-family:var(--story);margin-top:14px">${save.shards.length} of 118 shards. Each one is a difference you found once; finding it again in another mode adds no second shard.</p>`;
  } else if (galleryTab === 'stars') {
    body.innerHTML = SCENES.map((scene) => {
      const rec = save.scene[scene.id] ?? { stars: 0, best: 0 };
      return `<div class="doodle-card" style="margin-bottom:8px">
        <div style="flex:1"><b style="font-family:var(--hud-label);font-size:13px;letter-spacing:.06em">Mirror ${scene.number} · ${scene.name}</b>
        <div style="color:var(--muted);font-size:12px;font-family:var(--story)">Best score ${rec.best.toLocaleString('en-US')}</div></div>
        <div style="display:flex;gap:6px">${[1, 2, 3].map((n) => starSvg(rec.stars >= n)).join('')}</div>
      </div>`;
    }).join('');
  } else if (galleryTab === 'cards') {
    body.innerHTML = `<div class="card-grid">${SCENES.map((scene) => {
      const got = save.cards.includes(scene.id);
      return `<div class="postcard${got ? '' : ' locked'}">
        <div class="pc-art">${got ? embedScene(scene) : ''}</div>
        <div class="pc-title">${got ? scene.name : 'A sealed mirror'}</div>
        ${got ? scene.card.map((line) => `<div class="pc-line">${line}</div>`).join('') : '<div class="pc-line">Seal this mirror to receive the postcard from its world.</div>'}
      </div>`;
    }).join('')}</div>`;
  } else if (galleryTab === 'doodles') {
    const entries = SCENES.map((scene) => {
      const got = save.doodles.includes(scene.id);
      return `<div class="doodle-card${got ? '' : ' locked'}">
        <div class="doodle-face">${got ? jahilFace(48) : '<svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="20" fill="none" stroke="#9AA3B2" stroke-dasharray="4 4"/></svg>'}</div>
        <div class="doodle-lore"><b>${got ? `Page ${scene.number} · ${scene.name}` : `Page ${scene.number} · still blank`}</b>${got ? scene.doodle.lore : 'A doodle is hidden somewhere in this world. Look for Jahil’s crooked grin.'}</div>
      </div>`;
    }).join('');
    const closing = save.doodles.length >= 10
      ? `<div class="doodle-card" style="grid-column:1 / -1"><div class="doodle-face">${jahilFace(48)}</div><div class="doodle-lore"><b>The last page</b>“You found every scribble. I am not sorry, and I am not going anywhere. The mirrors are much more fun when someone is watching back.”</div></div>`
      : '';
    body.innerHTML = `<div class="doodle-grid">${entries}${closing}</div>`;
  } else {
    body.innerHTML = `<div class="ach-grid">${ACHIEVEMENTS.map((a) => {
      const got = save.ach.includes(a.id);
      return `<div class="ach${got ? '' : ' locked'}">
        <div class="ach-icon">${got ? a.icon : '?'}</div>
        <div><div class="ach-name">${a.name}</div><div class="ach-desc">${a.desc}</div></div>
      </div>`;
    }).join('')}</div>`;
  }
}

// ---- about ----

const CONTROLS = [
  ['Click', 'Mark a difference in either panel'],
  ['Right-click / hold L', 'Loupe'],
  ['Arrow keys / WASD', 'Move the keyboard cursor'],
  ['Tab', 'Switch panel'],
  ['Enter / Space', 'Mark at the cursor'],
  ['H', 'Hint'],
  ['B', 'Blink'],
  ['T', 'Time freeze'],
  ['D', 'Evidence drawer'],
  ['N', 'Notebook'],
  ['P / Esc', 'Pause'],
  ['R', 'Restart mirror'],
  ['M', 'Mute'],
  ['F', 'Fullscreen'],
  ['?', 'This list'],
];

function buildAbout() {
  $('screen-about').innerHTML = `<div class="about-wrap">
    <div>
      <h2>About SILAP</h2>
      <p>You are Kaca, a young mirror-mender in the workshop of Cermin Silap. Ten old mirrors in the attic each reflect a world that “almost remembers itself correctly” -- because Jahil, the mischievous spirit living in the silvering, has slipped small changes into the reflections. Find every change, seal the mirror, and collect the shards toward the Great Mirror.</p>
      <p>Every world is drawn by hand in SVG, and every sound is synthesised in your browser. The game runs fully offline; progress is kept in this browser only.</p>
      <h3>Controls</h3>
      <div class="keys-grid">${CONTROLS.map(([k, d]) => `<span class="key">${k}</span><span>${d}</span>`).join('')}</div>
      <h3>Credits</h3>
      <p>SILAP: The World Behind the Mirror -- an original game made for make.fun's best spot the difference game bounty. Art, story, sound and code are its own.</p>
    </div>
    <div>
      <h2>Settings</h2>
      <div class="settings-list" id="settings-list">
        ${SETTING_LABELS.map(([key, label]) => `<div class="setting-row"><span>${label}</span><div class="switch" data-setting="${key}" role="switch" tabindex="0"></div></div>`).join('')}
        <div class="setting-row"><span>Sound</span><div class="switch" data-setting="mute" role="switch" tabindex="0"></div></div>
      </div>
      <h3>Progress</h3>
      <p id="about-progress"></p>
      <div class="overlay-actions" style="justify-content:flex-start">
        <button class="action-btn" id="reset-progress">Reset progress</button>
        <button class="action-btn" id="ngplus-toggle">Reverse Mirror</button>
      </div>
      <h3>Version</h3>
      <p>SILAP v1.0 · save format v1 · runs offline in a desktop browser.</p>
    </div>
  </div>
  ${screenNav('about')}`;
  syncSwitches();
  $('screen-about').querySelectorAll('.switch').forEach((sw) => {
    const flip = () => {
      const key = sw.getAttribute('data-setting');
      const save = loadSave();
      if (key === 'mute') {
        save.settings.mute = !save.settings.mute;
        setMuted(save.settings.mute);
        saveGame();
      } else {
        toggleSetting(save, key);
      }
      sfx.click();
      syncSwitches();
    };
    sw.addEventListener('click', flip);
    sw.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        flip();
      }
    });
  });
  $('reset-progress').addEventListener('click', () => {
    const btn = $('reset-progress');
    if (btn.dataset.armed !== 'yes') {
      btn.dataset.armed = 'yes';
      btn.textContent = 'Really reset? Click again';
      return;
    }
    resetSave();
    applySettings(loadSave());
    setMuted(loadSave().settings.mute);
    btn.dataset.armed = '';
    btn.textContent = 'Reset progress';
    refreshTitle();
    buildMap();
    buildGallery();
    renderProgressLine();
    act('toast', { text: 'Progress reset.', kind: 'bad' });
  });
  $('ngplus-toggle').addEventListener('click', () => {
    const save = loadSave();
    save.ngplus = !save.ngplus;
    saveGame();
    $('ngplus-toggle').textContent = save.ngplus ? 'Reverse Mirror: ON' : 'Reverse Mirror';
    act('toast', { text: save.ngplus ? 'Reverse Mirror on: the altered reflection is on the left.' : 'Reverse Mirror off.', kind: '' });
  });
  renderProgressLine();
}

function renderProgressLine() {
  const save = loadSave();
  const line = $('about-progress');
  if (line) line.textContent = `${save.shards.length}/118 shards · ${save.doodles.length}/10 doodles · ${save.cards.length}/10 world cards · ${save.ach.length}/24 achievements`;
}

function syncSwitches() {
  const save = loadSave();
  document.querySelectorAll('#settings-list .switch').forEach((sw) => {
    const key = sw.getAttribute('data-setting');
    const on = key === 'mute' ? !save.settings.mute : save.settings[key];
    sw.classList.toggle('on', Boolean(on));
  });
}

// ---- ending ----

function buildEnding() {
  $('screen-ending').innerHTML = `<div class="ending-wrap">
    ${mirrorEmblem(220).replace('<svg ', '<svg class="ending-mirror" ')}
    <h2>The Last Mirror</h2>
    <p>Ten mirrors are whole again. In the workshop, the Great Mirror turns slowly, and for the first time it reflects the room without a single lie in it.</p>
    <p>Except one. In the reflection, the mirror-mender standing before it holds the loupe in the wrong hand.</p>
    <p class="epilogue-quote">“The last mirror did not crack. It only showed who had been mending it all along.”</p>
    <p style="font-size:15px;color:var(--muted)">Every shard gathered. Jahil is still somewhere in the silvering, waiting for the next mirror to be bored in front of.</p>
    <div class="overlay-actions">
      <button class="action-btn" data-action="map">Back to the map</button>
      <button class="action-btn" data-action="gallery">The glass cabinet</button>
    </div>
  </div>`;
  $('screen-ending').querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => act(btn.getAttribute('data-action') === 'map' ? 'open-map' : 'open-gallery'));
  });
}

// ---- toolbar ----

function buildToolbar() {
  const tools = [
    { id: 'loupe', label: 'Loupe', key: 'L', fn: () => act('toast', { text: 'Hold L or right-click over a panel to magnify.' }) },
    { id: 'blink', label: 'Blink', key: 'B', fn: useBlink },
    { id: 'freeze', label: 'Freeze', key: 'T', fn: useFreeze },
    { id: 'hint', label: 'Hint', key: 'H', fn: useHint },
    { id: 'compass', label: 'Compass', key: 'K', fn: useCompass },
    { id: 'drawer', label: 'Evidence', key: 'D', fn: useDrawer },
    { id: 'notebook', label: 'Notebook', key: 'N', fn: useNotebook },
  ];
  $('tool-row').innerHTML = tools.map((t) => `<button class="tool-btn" data-tool="${t.id}">${icon(t.id)}<span>${t.label}</span><span class="key">${t.key}</span><span class="count" data-count="${t.id}"></span></button>`).join('');
  $('tool-row').querySelectorAll('.tool-btn').forEach((btn) => {
    const tool = tools.find((t) => t.id === btn.getAttribute('data-tool'));
    btn.addEventListener('click', () => {
      sfx.click();
      tool.fn();
    });
  });
  $('action-row').innerHTML = `
    <button class="action-btn" data-action="map">${icon('map')}<span>Map</span></button>
    <button class="action-btn" data-action="restart">${icon('restart')}<span>Restart</span><span class="key">R</span></button>
    <button class="action-btn" data-action="pause">${icon('pause')}<span>Pause</span><span class="key">P</span></button>
    <button class="action-btn" data-action="mute">${icon('mute')}<span>Sound</span><span class="key">M</span></button>
    <button class="action-btn" data-action="fullscreen">${icon('fullscreen')}<span>Full</span><span class="key">F</span></button>`;
  $('action-row').querySelectorAll('.action-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.click();
      act(btn.getAttribute('data-action'));
    });
  });
}

/** Refresh the counts on the tool buttons (blink/freeze/hints left). */
export function updateTools() {
  const counts = {
    blink: state.toolBudget?.blink ?? 0,
    freeze: state.toolBudget?.freeze ?? 0,
    hint: state.hints ?? 0,
    compass: state.toolBudget?.compass ?? 0,
  };
  document.querySelectorAll('[data-count]').forEach((node) => {
    const key = node.getAttribute('data-count');
    node.textContent = key in counts ? String(counts[key]) : '';
  });
  document.querySelector('[data-tool="compass"]')?.classList.toggle('hidden', state.mode !== 'relaxed');
  document.querySelector('[data-tool="hint"]')?.toggleAttribute('disabled', (state.hints ?? 0) <= 0);
  document.querySelector('[data-tool="blink"]')?.toggleAttribute('disabled', (state.toolBudget?.blink ?? 0) <= 0);
  document.querySelector('[data-tool="freeze"]')?.toggleAttribute('disabled', (state.toolBudget?.freeze ?? 0) <= 0);
}

// ---- HUD ----

export function updateHud() {
  const timer = $('timer');
  const timeLeft = state.modeInfo?.timer ? state.timeLeft : 0;
  $('timer-value').textContent = state.modeInfo?.timer ? formatTime(state.timeLeft) : '∞';
  timer.classList.toggle('danger', state.modeInfo?.timer && state.timeLeft <= 30);
  const remaining = state.activeDiffs.length - state.found.length;
  $('remaining-value').textContent = String(Math.max(0, remaining));
  // One shard breaks per strike; Relaxed has no strikes at all.
  const maxStrikes = state.modeInfo?.strikes ?? 3;
  const endless = !Number.isFinite(maxStrikes);
  $('strikes').querySelectorAll('.strike-shard').forEach((shard, i) => {
    shard.classList.toggle('hidden', endless || i >= maxStrikes);
    shard.classList.toggle('broken', i < state.strikes);
  });
  $('strikes-value').textContent = endless ? '∞' : `${state.strikes}/${maxStrikes}`;
  $('strikes').classList.toggle('danger', !endless && state.strikes >= maxStrikes - 1);
  $('score').textContent = state.score.toLocaleString('en-US');
  $('combo').textContent = `${state.combo} ×${multiplierFor(state.combo)}`;
  $('combo').classList.toggle('hot', state.combo >= 3);
  const attempts = state.found.length + state.wrong;
  $('accuracy').textContent = `${attempts === 0 ? 100 : Math.round((state.found.length / attempts) * 100)}%`;
  const save = loadSave();
  $('shards').textContent = `${save.shards.length}/118`;
}

/** Set the scene title in the header. */
export function setSceneHeader(kicker, title) {
  $('scene-kicker').textContent = kicker;
  $('scene-title').textContent = title;
}

// ---- screens ----

export function showScreen(name) {
  state.screen = name;
  const stage = $('stage');
  stage.dataset.screen = name;
  document.querySelectorAll('.screen').forEach((el) => el.classList.toggle('active', el.id === `screen-${name}`));
  if (name === 'map') buildMap();
  if (name === 'gallery') buildGallery();
  if (name === 'about') {
    buildAbout();
    applySettings(loadSave());
  }
  if (name === 'title') refreshTitle();
  if (name !== 'play') {
    closeOverlays();
    $('toolbar').classList.add('hidden');
  } else {
    $('toolbar').classList.remove('hidden');
  }
}

// ---- toasts and floating score ----

export function toast({ text, kind = '', big = false, duration = 2600 }) {
  const box = $('toasts');
  const node = document.createElement('div');
  node.className = `toast ${kind}${big ? ' big' : ''}`;
  node.innerHTML = text;
  box.append(node);
  while (box.children.length > 4) box.firstElementChild.remove();
  setTimeout(() => node.remove(), duration);
}

/** A small "+500" that floats up from a found marker. `hold` keeps it for a screenshot. */
export function scorePopup(x, y, label, hold = false) {
  const node = document.createElement('div');
  node.className = hold ? 'score-pop held' : 'score-pop';
  node.textContent = label;
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  $('stage').append(node);
  if (!hold) setTimeout(() => node.remove(), 900);
}

// ---- drawer and notebook ----

const notebookEntries = [];

export function noteFound(diff) {
  if (!notebookEntries.some((e) => e.id === diff.id)) notebookEntries.push({ id: diff.id, text: diff.note, title: diff.title });
  renderNotebook();
}

export function clearNotes() {
  notebookEntries.length = 0;
}

function renderDrawer() {
  const drawer = $('drawer');
  if (!drawer || drawer.classList.contains('hidden')) return;
  const stamps = state.found.map((id, i) => {
    const diff = state.scene?.diffs.find((d) => d.id === id);
    return `<span class="stamp"><b>${i + 1}</b> ${diff?.title ?? id}</span>`;
  }).join('');
  drawer.innerHTML = `<h4>Evidence drawer · ${state.found.length} found</h4><div class="drawer-list">${stamps || '<span style="color:var(--muted)">Nothing yet. Every find becomes a stamp here.</span>'}</div>`;
}

function renderNotebook() {
  const notebook = $('notebook');
  if (!notebook) return;
  notebook.innerHTML = `<h4>Notebook</h4>${notebookEntries.slice(-6).map((e) => `<div class="notebook-entry">“${e.text}”</div>`).join('') || '<div class="notebook-entry">Notes appear here as you find things.</div>'}`;
}

export function toggleDrawer() {
  const drawer = $('drawer');
  const notebook = $('notebook');
  const show = drawer.classList.contains('hidden');
  drawer.classList.toggle('hidden', !show);
  if (show) notebook.classList.add('hidden');
  renderDrawer();
}

export function toggleNotebook() {
  const drawer = $('drawer');
  const notebook = $('notebook');
  const show = notebook.classList.contains('hidden');
  notebook.classList.toggle('hidden', !show);
  if (show) drawer.classList.add('hidden');
  renderNotebook();
}

export function refreshDrawer() {
  renderDrawer();
}

// ---- overlays ----

function closeOverlays() {
  for (const id of ['overlay-pause', 'overlay-result', 'overlay-fail', 'help-overlay']) $(id)?.classList.add('hidden');
}

export function closeAllOverlays() {
  closeOverlays();
}

export function openPause({ onResume, onRestart, onQuit }) {
  const el = $('overlay-pause');
  el.classList.remove('hidden');
  el.innerHTML = `<div class="overlay-card">
    <h2>Paused</h2>
    <p>The mirror waits. Nothing on the clock moves while you are here.</p>
    <div class="overlay-actions">
      <button class="action-btn" data-p="resume">Resume</button>
      <button class="action-btn" data-p="restart">Restart mirror</button>
      <button class="action-btn" data-p="quit">Leave to map</button>
    </div>
  </div>`;
  el.querySelector('[data-p="resume"]').addEventListener('click', onResume);
  el.querySelector('[data-p="restart"]').addEventListener('click', onRestart);
  el.querySelector('[data-p="quit"]').addEventListener('click', onQuit);
}

export function closePause() {
  $('overlay-pause').classList.add('hidden');
}

export function showResult({ scene, stars, score, base, timeBonus, starBonus, timeRatio, nextLabel, isLast, onNext, onRetry, onMap }) {
  const el = $('overlay-result');
  const save = loadSave();
  const card = save.cards.includes(scene.id);
  el.classList.remove('hidden');
  el.innerHTML = `<div class="overlay-card">
    <h2>Mirror sealed</h2>
    <p>${scene.name} -- every lie put back where it belongs.</p>
    <div class="big-stars">${[1, 2, 3].map((n) => starSvg(stars >= n)).join('')}</div>
    <div class="result-score">${score.toLocaleString('en-US')}</div>
    <div class="result-rows">
      <span>Finds<b>${base.toLocaleString('en-US')}</b></span>
      <span>Time bonus<b>+${timeBonus.toLocaleString('en-US')}</b></span>
      <span>Star bonus<b>+${starBonus.toLocaleString('en-US')}</b></span>
      <span>Accuracy<b>${Math.round((state.found.length / Math.max(1, state.found.length + state.wrong)) * 100)}%</b></span>
    </div>
    ${card ? `<p style="color:var(--brass-light)">✦ A postcard from ${scene.name} joined your collection.</p>` : ''}
    <div class="overlay-actions">
      <button class="action-btn" data-r="next">${nextLabel}</button>
      <button class="action-btn" data-r="retry">Play again</button>
      <button class="action-btn" data-r="map">Mirror map</button>
    </div>
  </div>`;
  el.querySelector('[data-r="next"]').addEventListener('click', onNext);
  el.querySelector('[data-r="retry"]').addEventListener('click', onRetry);
  el.querySelector('[data-r="map"]').addEventListener('click', onMap);
}

export function showFail({ reason, onRetry, onMap, retryLabel = 'Try again' }) {
  const el = $('overlay-fail');
  el.classList.remove('hidden');
  el.innerHTML = `<div class="overlay-card">
    <h2>${reason === 'time' ? 'The clock beat you' : 'The mirror shattered'}</h2>
    <p>${reason === 'time' ? 'The reflection dimmed before every difference was found.' : 'Three cracks and the glass gave way. Seek the differences again with a steadier eye.'}</p>
    <div class="overlay-actions">
      <button class="action-btn" data-r="retry">${retryLabel}</button>
      <button class="action-btn" data-r="map">Mirror map</button>
    </div>
  </div>`;
  el.querySelector('[data-r="retry"]').addEventListener('click', onRetry);
  el.querySelector('[data-r="map"]').addEventListener('click', onMap);
}

/** The end-of-run card for Blitz and the Daily Challenge. */
export function showRunSummary({ title, score, lines = [], onNext, onMap, nextLabel = 'Continue' }) {
  const el = $('overlay-result');
  el.classList.remove('hidden');
  el.innerHTML = `<div class="overlay-card">
    <h2>${title}</h2>
    <div class="result-score">${score.toLocaleString('en-US')}</div>
    ${lines.map((line) => `<p>${line}</p>`).join('')}
    <div class="overlay-actions">
      <button class="action-btn" data-r="next">${nextLabel}</button>
      <button class="action-btn" data-r="map">Mirror map</button>
    </div>
  </div>`;
  el.querySelector('[data-r="next"]').addEventListener('click', onNext);
  el.querySelector('[data-r="map"]').addEventListener('click', onMap);
}

export function openHelp() {
  const el = $('help-overlay');
  el.classList.remove('hidden');
  el.innerHTML = `<div class="overlay-card">
    <h2>Controls</h2>
    <div class="keys-grid" style="text-align:left">${CONTROLS.map(([k, d]) => `<span class="key">${k}</span><span>${d}</span>`).join('')}</div>
    <div class="overlay-actions"><button class="action-btn" data-r="close">Close</button></div>
  </div>`;
  el.querySelector('[data-r="close"]').addEventListener('click', () => el.classList.add('hidden'));
}

// ---- wiring the UI to the bus ----

export function initUI() {
  buildTitle();
  buildToolbar();
  // One delegated listener serves the navigation rows rebuilt with each screen.
  document.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('.nav-btn') : null;
    if (!btn) return;
    sfx.click();
    const target = btn.getAttribute('data-nav');
    act(target === 'title' ? 'open-title' : target === 'map' ? 'open-map' : target === 'gallery' ? 'open-gallery' : 'open-about');
  });
  bus.on('toast', (data) => toast(data));
  bus.on('diff-found', ({ diff, gain, combo }) => {
    const side = 'left';
    const origin = side === 'left' ? { x: 24, y: 80 } : { x: 816, y: 80 };
    scorePopup(origin.x + diff.x * 760, origin.y + diff.y * 600, `+${gain}`);
    noteFound(diff);
    updateHud();
    updateTools();
    refreshDrawer();
    if (combo === 3 || combo === 5 || combo === 7) toast({ text: `Combo <b>×${multiplierFor(combo)}</b>`, kind: '' });
  });
  bus.on('wrong-click', () => {
    updateHud();
    refreshDrawer();
  });
  bus.on('hint-used', ({ left }) => {
    updateTools();
    if (left >= 0) toast({ text: `A hint glimmers in cyan. <b>${left}</b> left.`, kind: '' });
  });
  bus.on('tool-used', () => updateTools());
  bus.on('scene-started', () => {
    setSceneHeader(`Mirror ${state.scene.number} · ${MODES[state.mode]?.name ?? 'Story'}`, state.scene.name);
    clearNotes();
    updateHud();
    updateTools();
    $('drawer').classList.add('hidden');
    $('notebook').classList.add('hidden');
    closeOverlays();
  });
  bus.on('toggle-drawer', toggleDrawer);
  bus.on('toggle-notebook', toggleNotebook);
  bus.on('doodle-found', ({ sceneId }) => {
    const scene = sceneById(sceneId);
    toast({ text: `Jahil’s doodle found: <b>${scene?.name ?? sceneId}</b>. Its page is in the glass cabinet.`, kind: 'ach' });
  });
  bus.on('achievement', (a) => toast({ text: `Achievement: <b>${a.name}</b> -- ${a.desc}`, kind: 'ach', duration: 3400 }));
  document.addEventListener('silap-save-warning', (event) => toast({ text: event.detail, kind: 'bad', duration: 4000 }));
}
