// props.js -- the tiny SVG builders every world shares, plus the generic props
// (stars, clouds, lanterns, pots, books, bottles, gears, cracks) reused across scenes.
// Every function returns an SVG markup string; scenes compose them into one panel drawing.

/** Escape text for use inside SVG/XML markup. */
export function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

/** One SVG element: el('circle', { cx: 4, cy: 5, r: 2 }, '') */
export function el(tag, attrs = {}, children = '') {
  const parts = [];
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    parts.push(`${key}="${esc(value)}"`);
  }
  const open = parts.length > 0 ? `<${tag} ${parts.join(' ')}` : `<${tag}`;
  return children ? `${open}>${children}</${tag}>` : `${open}/>`;
}

export const rect = (x, y, w, h, fill, extra = {}) => el('rect', { x, y, width: w, height: h, fill, ...extra });
export const circle = (cx, cy, r, fill, extra = {}) => el('circle', { cx, cy, r, fill, ...extra });
export const ellipse = (cx, cy, rx, ry, fill, extra = {}) => el('ellipse', { cx, cy, rx, ry, fill, ...extra });
export const line = (x1, y1, x2, y2, stroke, extra = {}) => el('line', { x1, y1, x2, y2, stroke, ...extra });
export const path = (d, fill, extra = {}) => el('path', { d, fill, ...extra });
export const polygon = (points, fill, extra = {}) => el('polygon', { points, fill, ...extra });
export const text = (x, y, str, extra = {}) => el('text', { x, y, ...extra }, esc(str));
export const group = (attrs, children) => el('g', attrs, children);

/** An SVG pattern definition (one tile) to give a scene its paper or weave texture. */
export function pattern(id, w, h, content) {
  return `<defs><pattern id="${esc(id)}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${content}</pattern></defs>`;
}

/** A dot-grain paper texture fill usable as fill="url(#id)". */
export function dotTexture(id, color, opacity = 0.5, size = 6, radius = 0.7) {
  return pattern(id, size, size, circle(size / 2, size / 2, radius, color, { opacity }));
}

/** Diagonal stripe pattern for awnings, wallpaper and upholstery. */
export function stripeTexture(id, colorA, colorB, width = 18, gap = 18, angle = 0) {
  const tile = rect(0, 0, width, width + gap, colorA) + rect(width, 0, gap, width + gap, colorB);
  return pattern(id, width + gap, width + gap, `<g transform="rotate(${angle})">${tile}</g>`);
}

/** Checkerboard tiles, for bakery and subway floors. */
export function checkerTexture(id, colorA, colorB, size = 40) {
  return pattern(id, size * 2, size * 2,
    rect(0, 0, size, size, colorA) + rect(size, 0, size, size, colorB) +
    rect(0, size, size, size, colorB) + rect(size, size, size, size, colorA));
}

/** A four-point star, the paper-cut kind with pinched waist. */
export function star(cx, cy, r, fill, extra = {}) {
  const d = `M${cx} ${cy - r} Q${cx + r * 0.16} ${cy - r * 0.16} ${cx + r} ${cy} Q${cx + r * 0.16} ${cy + r * 0.16} ${cx} ${cy + r} Q${cx - r * 0.16} ${cy + r * 0.16} ${cx - r} ${cy} Q${cx - r * 0.16} ${cy - r * 0.16} ${cx} ${cy - r} Z`;
  return path(d, fill, extra);
}

/** A small diamond sparkle. */
export function sparkle(cx, cy, r, fill, extra = {}) {
  return polygon(`${cx},${cy - r} ${cx + r * 0.55},${cy} ${cx},${cy + r} ${cx - r * 0.55},${cy}`, fill, extra);
}

/** A soft layered cloud. */
export function cloud(cx, cy, s, fill, extra = {}) {
  const o = extra.opacity ?? 1;
  return group({ opacity: o, ...extra },
    ellipse(cx - s * 0.5, cy + s * 0.05, s * 0.4, s * 0.24, fill) +
    ellipse(cx, cy - s * 0.1, s * 0.46, s * 0.32, fill) +
    ellipse(cx + s * 0.5, cy + s * 0.08, s * 0.36, s * 0.22, fill) +
    rect(cx - s * 0.9, cy + s * 0.05, s * 1.8, s * 0.22, fill, { rx: s * 0.11 }));
}

/** A paper lantern hanging from a cord that starts at (x, y). */
export function lantern(x, y, s, color, glowColor, extra = {}) {
  return group({ ...extra },
    line(x, y, x, y + s * 0.5, '#3a2d1c', { 'stroke-width': 1.5 }) +
    rect(x - s * 0.22, y + s * 0.5, s * 0.44, s * 0.12, '#3a2d1c', { rx: 1 }) +
    ellipse(x, y + s * 1.05, s * 0.36, s * 0.46, color, { stroke: '#3a2d1c', 'stroke-width': 2 }) +
    ellipse(x, y + s * 1.05, s * 0.2, s * 0.3, glowColor, { opacity: 0.75 }) +
    rect(x - s * 0.22, y + s * 1.46, s * 0.44, s * 0.09, '#3a2d1c'));
}

/** A potted plant. */
export function pot(x, y, s, potColor, leafColor, extra = {}) {
  return group({ ...extra },
    path(`M${x - s * 0.3} ${y} L${x + s * 0.3} ${y} L${x + s * 0.22} ${y + s * 0.5} L${x - s * 0.22} ${y + s * 0.5} Z`, potColor, { stroke: '#241a10', 'stroke-width': 1.5 }) +
    rect(x - s * 0.32, y - s * 0.08, s * 0.64, s * 0.1, potColor, { stroke: '#241a10', 'stroke-width': 1.5 }) +
    path(`M${x} ${y} Q${x - s * 0.05} ${y - s * 0.45} ${x - s * 0.35} ${y - s * 0.55} Q${x - s * 0.12} ${y - s * 0.2} ${x} ${y - s * 0.05} Z`, leafColor) +
    path(`M${x} ${y} Q${x + s * 0.08} ${y - s * 0.5} ${x + s * 0.38} ${y - s * 0.5} Q${x + s * 0.14} ${y - s * 0.16} ${x} ${y - s * 0.05} Z`, leafColor));
}

/** A book seen from the side, standing on a shelf. */
export function book(x, y, w, h, color, accent, extra = {}) {
  return group({ ...extra },
    rect(x, y, w, h, color, { rx: 2, stroke: '#241a10', 'stroke-width': 1.2 }) +
    rect(x + w * 0.14, y + 4, w * 0.14, h - 8, accent, { opacity: 0.85 }) +
    rect(x + w * 0.55, y + h * 0.2, w * 0.3, 2, accent, { opacity: 0.7 }) +
    rect(x + w * 0.55, y + h * 0.35, w * 0.3, 2, accent, { opacity: 0.7 }));
}

/** A bottle with a liquid fill. */
export function bottle(x, y, s, glass, liquid, extra = {}) {
  return group({ ...extra },
    path(`M${x - s * 0.16} ${y} L${x - s * 0.16} ${y + s * 0.22} Q${x - s * 0.34} ${y + s * 0.34} ${x - s * 0.34} ${y + s * 0.6} L${x - s * 0.34} ${y + s} L${x + s * 0.34} ${y + s} L${x + s * 0.34} ${y + s * 0.6} Q${x + s * 0.34} ${y + s * 0.34} ${x + s * 0.16} ${y + s * 0.22} L${x + s * 0.16} ${y} Z`, glass, { stroke: '#241a10', 'stroke-width': 1.4, opacity: 0.9 }) +
    rect(x - s * 0.28, y + s * 0.55, s * 0.56, s * 0.4, liquid, { rx: 2 }) +
    rect(x - s * 0.18, y - s * 0.08, s * 0.36, s * 0.1, '#8a6d1f', { rx: 1 }));
}

/** A gear with a given tooth count. */
export function gear(cx, cy, r, teeth, fill, extra = {}) {
  let d = '';
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.42;
    const a2 = a0 + step * 0.58;
    const a3 = a0 + step;
    const p = (a, rr) => `${(cx + Math.cos(a) * rr).toFixed(2)} ${(cy + Math.sin(a) * rr).toFixed(2)}`;
    d += `${i === 0 ? 'M' : 'L'}${p(a0, r)} L${p(a1, r * 1.22)} L${p(a2, r * 1.22)} L${p(a3, r)} `;
  }
  d += 'Z';
  return group({ ...extra },
    path(d, fill, { stroke: '#241a10', 'stroke-width': 2 }) +
    circle(cx, cy, r * 0.42, '#241a10') +
    circle(cx, cy, r * 0.24, fill));
}

/** A small flying bird silhouette. */
export function bird(cx, cy, s, fill, extra = {}) {
  return path(`M${cx - s} ${cy} Q${cx - s * 0.4} ${cy - s * 0.7} ${cx} ${cy - s * 0.05} Q${cx + s * 0.4} ${cy - s * 0.7} ${cx + s} ${cy} Q${cx + s * 0.4} ${cy - s * 0.25} ${cx} ${cy + s * 0.25} Q${cx - s * 0.4} ${cy - s * 0.25} ${cx - s} ${cy} Z`, fill, extra);
}

/** A butterfly with two wing colours. */
export function butterfly(cx, cy, s, wingA, wingB, extra = {}) {
  return group({ ...extra },
    ellipse(cx - s * 0.42, cy - s * 0.25, s * 0.42, s * 0.5, wingA, { transform: `rotate(-25 ${cx - s * 0.42} ${cy - s * 0.25})` }) +
    ellipse(cx + s * 0.42, cy - s * 0.25, s * 0.42, s * 0.5, wingA, { transform: `rotate(25 ${cx + s * 0.42} ${cy - s * 0.25})` }) +
    ellipse(cx - s * 0.32, cy + s * 0.28, s * 0.3, s * 0.36, wingB, { transform: `rotate(-35 ${cx - s * 0.32} ${cy + s * 0.28})` }) +
    ellipse(cx + s * 0.32, cy + s * 0.28, s * 0.3, s * 0.36, wingB, { transform: `rotate(35 ${cx + s * 0.32} ${cy + s * 0.28})` }) +
    ellipse(cx, cy, s * 0.1, s * 0.45, '#241a10') +
    line(cx, cy - s * 0.4, cx - s * 0.16, cy - s * 0.66, '#241a10', { 'stroke-width': 1.4 }) +
    line(cx, cy - s * 0.4, cx + s * 0.16, cy - s * 0.66, '#241a10', { 'stroke-width': 1.4 }));
}

/** A picture frame with a mat. */
export function frame(x, y, w, h, mat, edge, extra = {}) {
  return group({ ...extra },
    rect(x, y, w, h, mat, { stroke: edge, 'stroke-width': 5, rx: 2 }) +
    rect(x + 8, y + 8, w - 16, h - 16, mat, { fill: 'none', stroke: edge, 'stroke-width': 1.5, opacity: 0.6 }));
}

/** Deterministic little PRNG so cracks and scatter are stable between renders. */
export function prng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** A branching crack polyline grown from (x, y), stable for a seed. */
export function crack(x, y, length, seed, color = '#f3e9d2', width = 2, branches = 3) {
  const rnd = prng(seed);
  const parts = [];
  const grow = (sx, sy, len, angle, depth) => {
    let px = sx;
    let py = sy;
    let a = angle;
    const pts = [`M${px.toFixed(1)} ${py.toFixed(1)}`];
    const steps = Math.max(3, Math.round(len / 14));
    for (let i = 0; i < steps; i++) {
      a += (rnd() - 0.5) * 0.7;
      px += Math.cos(a) * (len / steps);
      py += Math.sin(a) * (len / steps);
      pts.push(`L${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    parts.push(path(pts.join(' '), 'none', { stroke: color, 'stroke-width': width * (depth === 0 ? 1 : 0.55), 'stroke-linecap': 'round', opacity: 0.9 }));
    if (depth < 2) {
      const branchesHere = depth === 0 ? branches : 1;
      for (let b = 0; b < branchesHere; b++) grow(px, py, len * (0.35 + rnd() * 0.25), a + (rnd() - 0.5) * 2.2, depth + 1);
    }
  };
  grow(x, y, length, rnd() * Math.PI * 2, 0);
  return group({}, parts.join(''));
}

/** A wall of bricks, offset row by row, for ovens and buildings. */
export function brickWall(x, y, w, h, brickColor, mortar, bw = 44, bh = 18) {
  let out = rect(x, y, w, h, mortar);
  let row = 0;
  for (let yy = y; yy < y + h; yy += bh) {
    const offset = row % 2 === 0 ? 0 : -bw / 2;
    for (let xx = x + offset; xx < x + w; xx += bw) {
      out += rect(Math.max(x, xx) + 1.5, yy + 1.5, Math.min(bw, x + w - xx) - 3, bh - 3, brickColor, { rx: 1.5 });
    }
    row++;
  }
  return out;
}

/** A hanging cord with a small tassel, for lamps and banners. */
export function tassel(x, y, length, color) {
  return line(x, y, x, y + length, '#3a2d1c', { 'stroke-width': 2 }) +
    path(`M${x - 5} ${y + length} L${x + 5} ${y + length} L${x + 3} ${y + length + 12} L${x - 3} ${y + length + 12} Z`, color);
}

/** Two alternative drawings, the second hidden: the right panel swaps them by patch. */
export function variants(id, leftMarkup, rightMarkup) {
  return group({ id: `${id}-a` }, leftMarkup) + group({ id: `${id}-b`, style: 'display:none' }, rightMarkup);
}

/** The patch entries that swap a `variants(id, ...)` pair in the right panel. */
export function swapPatch(id) {
  return [
    { sel: `#${id}-a`, attr: 'style', to: 'display:none' },
    { sel: `#${id}-b`, attr: 'style', to: 'display:inline' },
  ];
}
