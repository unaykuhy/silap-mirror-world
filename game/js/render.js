// render.js -- turns a scene's markup into the two mirrored panels, applies each
// difference's patch to the right one, and draws the numbered markers on top.
// One rule keeps it honest: every SVG id in a panel is unique and the right panel's
// ids are the left's with an '-r' suffix, so a gradient can never shadow a layer.

export const PANEL_W = 760;
export const PANEL_H = 600;
/** Click radius: 4% of the panel width, the concept's number. */
export const HIT_RADIUS = PANEL_W * 0.04;

/** Parse one scene's markup into an <svg> element. */
function toSvg(markup) {
  const host = document.createElement('div');
  host.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PANEL_W} ${PANEL_H}">${markup}</svg>`;
  return host.firstElementChild;
}

/** Rename every id under root with a suffix, rewriting url(#id) and href="#id" references. */
export function renameIds(root, suffix) {
  const map = new Map();
  for (const node of root.querySelectorAll('[id]')) {
    const old = node.getAttribute('id');
    const next = `${old}${suffix}`;
    map.set(old, next);
    node.setAttribute('id', next);
  }
  if (map.size === 0) return;
  for (const node of root.querySelectorAll('*')) {
    for (const attr of [...node.attributes]) {
      const value = attr.value;
      if (!value.includes('#')) continue;
      let next = value.replace(/url\(#([^)\s]+)\)/g, (whole, id) => (map.has(id) ? `url(#${map.get(id)})` : whole));
      if (next.startsWith('#') && map.has(next.slice(1))) next = `#${map.get(next.slice(1))}`;
      if (next !== value) node.setAttribute(attr.name, next);
    }
  }
}

/** The selector of a patch, moved to the right panel's renamed copy. */
function rightSelector(sel) {
  return sel.replace(/#([A-Za-z0-9_-]+)/g, '#$1-r');
}

/** Jahil's hidden doodle, drawn small at the scene's doodle spot; a safe click, never a strike. */
export function doodleMarkup(scene) {
  if (!scene.doodle) return '';
  const x = (scene.doodle.x * PANEL_W).toFixed(1);
  const y = (scene.doodle.y * PANEL_H).toFixed(1);
  return `<g data-doodle="${scene.id}" class="doodle-mark" transform="translate(${x} ${y})" opacity="0.8">` +
    // A generous invisible hit area: the doodle is small and hidden, so a click near it must count as a safe find.
    `<circle r="18" fill="none" pointer-events="all"/>` +
    `<path d="M-11 -2 q11 13 22 0" fill="none" stroke="#F2B233" stroke-width="2.4" stroke-linecap="round"/>` +
    `<circle cx="-5" cy="-7" r="2" fill="#F2B233"/>` +
    `<path d="M3 -8 q5 -4 9 0" fill="none" stroke="#F2B233" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M-8 -10 l-3 -5 M8 -10 l3 -5" fill="none" stroke="#F2B233" stroke-width="1.6" stroke-linecap="round"/></g>`;
}

/**
 * Build both panels for a scene.
 * Returns { left, right, diffs } where left/right are <svg> elements and each diff
 * carries `data-diff` on the elements it changes, in both panels.
 */
export function prepareScene(scene, { mirrored = false } = {}) {
  const base = toSvg(scene.build() + doodleMarkup(scene));
  const other = base.cloneNode(true);
  renameIds(other, '-r');

  for (const diff of scene.diffs) {
    for (const patch of diff.patch) {
      for (const node of base.querySelectorAll(patch.sel)) node.setAttribute('data-diff', diff.id);
      for (const node of other.querySelectorAll(rightSelector(patch.sel))) {
        node.setAttribute(patch.attr, patch.to);
        node.setAttribute('data-diff', diff.id);
      }
    }
  }
  // In New Game+ the altered reflection is the left one; swap the two drawings.
  return mirrored ? { left: other, right: base, diffs: scene.diffs } : { left: base, right: other, diffs: scene.diffs };
}

/** A short unique prefix for ids embedded in card art or the loupe. */
let embedCounter = 0;

/** A scene drawing as standalone SVG markup for cards, postcards and galleries. */
export function embedScene(scene) {
  embedCounter += 1;
  const svg = toSvg(scene.build());
  renameIds(svg, `-embed${embedCounter}`);
  return svg.outerHTML;
}

/** Draw the numbered markers for the differences found so far, in find order. */
export function drawMarkers(svg, scene, order, { freshId = null, colorblind = false } = {}) {
  const parts = [];
  order.forEach((id, index) => {
    const diff = scene.diffs.find((d) => d.id === id);
    if (!diff) return;
    const cx = diff.x * PANEL_W;
    const cy = diff.y * PANEL_H;
    const shape = colorblind ? index % 3 : 0;
    const ringClass = `marker-ring${id === freshId ? ' fresh' : ''}`;
    if (shape === 0) parts.push(`<circle cx="${cx}" cy="${cy}" r="22" class="${ringClass}"/>`);
    else if (shape === 1) parts.push(`<rect x="${cx - 20}" y="${cy - 20}" width="40" height="40" rx="4" class="${ringClass}"/>`);
    else parts.push(`<polygon points="${cx},${cy - 23} ${cx + 22},${cy + 16} ${cx - 22},${cy + 16}" class="${ringClass}"/>`);
    parts.push(`<circle cx="${cx + 19}" cy="${cy - 19}" r="11" class="marker-disc"/>`);
    parts.push(`<text x="${cx + 19}" y="${cy - 14.5}" class="marker-num">${index + 1}</text>`);
  });
  svg.innerHTML = `<g class="marker-base">${parts.join('')}</g><g class="marker-fx"></g>`;
}

/** A transient ring on a panel at (x, y) in panel coordinates: a wrong click, a warm near-miss or a hint pulse. */
export function flashMarker(svg, x, y, kind) {
  const fx = svg.querySelector('.marker-fx');
  if (!fx) return;
  const cx = x;
  const cy = y;
  const cls = kind === 'wrong' ? 'marker-hit' : kind === 'warm' ? 'marker-warm' : 'marker-hint';
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  node.setAttribute('cx', cx);
  node.setAttribute('cy', cy);
  node.setAttribute('r', kind === 'hint' ? 26 : 20);
  node.setAttribute('class', cls);
  fx.append(node);
  const ttl = kind === 'hint' ? 2000 : 750;
  setTimeout(() => node.remove(), ttl);
}

/** The crack that grows over a panel's corner after a strike. */
export function drawCrack(svg, strikes) {
  const existing = svg.querySelector('.crack-layer');
  if (existing) existing.remove();
  if (strikes <= 0) return;
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  group.setAttribute('class', 'crack-layer');
  const origins = [[12, 12], [748, 14], [14, 588]];
  for (let i = 0; i < Math.min(strikes, 3); i++) {
    const [x, y] = origins[i];
    group.innerHTML += crackFor(x, y, 120 + i * 40, 7 + i * 13);
  }
  svg.querySelector('.marker-base')?.after(group);
}

function crackFor(x, y, length, seed) {
  let s = seed >>> 0;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const lines = [];
  const grow = (sx, sy, len, angle, depth) => {
    let px = sx;
    let py = sy;
    let a = angle;
    const pts = [`M${px.toFixed(1)} ${py.toFixed(1)}`];
    const steps = Math.max(3, Math.round(len / 16));
    for (let i = 0; i < steps; i++) {
      a += (rnd() - 0.5) * 0.8;
      px += Math.cos(a) * (len / steps);
      py += Math.sin(a) * (len / steps);
      pts.push(`L${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    lines.push(`<path d="${pts.join(' ')}" fill="none" stroke="#E4572E" stroke-opacity="${depth === 0 ? 0.9 : 0.55}" stroke-width="${depth === 0 ? 2.4 : 1.2}" stroke-linecap="round"/>`);
    if (depth < 2) for (let b = 0; b < 2; b++) grow(px, py, len * (0.4 + rnd() * 0.2), a + (rnd() - 0.5) * 2.4, depth + 1);
  };
  grow(x, y, length, Math.atan2(300 - y, 380 - x), 0);
  return lines.join('');
}
