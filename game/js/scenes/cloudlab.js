// World 3 · The Cloud Laboratory -- a sky station where someone measures weather for a living.
import {
  rect, circle, ellipse, line, path, polygon, text, group, dotTexture, cloud, variants, swapPatch,
} from '../props.js';

const C = {
  wall: '#F4F7FB',
  wallShade: '#E3EAF3',
  cyan: '#7FD1DE',
  cyanDeep: '#3FA8BC',
  orange: '#F29E4C',
  indigo: '#3B4C7A',
  silver: '#C7CEDB',
  silverDark: '#9AA6B8',
  ink: '#22304A',
  floor: '#D7E0EC',
  floorDark: '#B7C4D6',
  glass: '#CFE9F2',
  leaf: '#5FAE7E',
};

function bottle(x, y, s, liquid) {
  return group({},
    path(`M${x - s * 0.16} ${y} L${x - s * 0.16} ${y + s * 0.2} Q${x - s * 0.3} ${y + s * 0.3} ${x - s * 0.3} ${y + s * 0.5} L${x - s * 0.3} ${y + s} L${x + s * 0.3} ${y + s} L${x + s * 0.3} ${y + s * 0.5} Q${x + s * 0.3} ${y + s * 0.3} ${x + s * 0.16} ${y + s * 0.2} L${x + s * 0.16} ${y} Z`, C.glass, { stroke: C.ink, 'stroke-width': 1.3, opacity: 0.9 }) +
    rect(x - s * 0.24, y + s * 0.42, s * 0.48, s * 0.54, liquid, { rx: 2 }) +
    rect(x - s * 0.14, y - s * 0.08, s * 0.28, s * 0.1, C.silverDark, { rx: 1 }));
}

export default {
  id: 'S3',
  number: 3,
  name: 'The Cloud Laboratory',
  place: 'the sky station',
  time: 195,
  ambience: 'cloudlab',
  palette: [C.wall, C.cyan, C.orange, C.indigo],
  owner: 'a scientist who studied the shapes of clouds',
  card: [
    'A weather scientist kept this mirror in her sky lab, where the clouds came in for measuring.',
    'She logged every cloud by mood rather than by name.',
    'The balloons on the left are still tied to a desk that is no longer there.',
  ],
  doodle: { x: 0.63, y: 0.94, lore: 'A Jahil face pressed into the glass floor like a thumbprint in frosting, with an arrow pointing at himself.' },

  build() {
    const parts = [];
    parts.push(rect(0, 0, 760, 600, C.wall));
    parts.push(rect(0, 0, 760, 120, C.wallShade));
    parts.push(dotTexture('s3-paper', '#6C86A8', 0.14, 7, 0.7));
    parts.push(rect(0, 0, 760, 600, 'url(#s3-paper)'));
    parts.push(rect(0, 0, 760, 8, C.silverDark));

    // big sky window, right-top
    parts.push(rect(590, 40, 150, 130, C.silver, { rx: 6 }));
    parts.push(rect(600, 50, 130, 110, '#A9D6F0', { rx: 3 }));
    parts.push(cloud(640, 96, 34, '#FFFFFF', { opacity: 0.9 }));
    parts.push(cloud(700, 130, 28, '#FFFFFF', { opacity: 0.75 }));
    parts.push(rect(664, 50, 5, 110, C.silver));
    parts.push(rect(600, 101, 130, 5, C.silver));
    // K04: a paper plane crossing the window, there on the left, gone on the right
    parts.push(variants('s3-plane',
      polygon('612,72 648,84 618,96 624,86', '#FFFFFF', { stroke: C.ink, 'stroke-width': 1.2 }) + line(624, 86, 646, 84, C.ink, { 'stroke-width': 1 }),
      group({})));

    // K01: the great cloud tube -- full cloud on the left, half on the right
    parts.push(rect(96, 38, 82, 150, C.silver, { rx: 10 }));
    parts.push(rect(102, 44, 70, 138, C.glass, { rx: 8, opacity: 0.75 }));
    parts.push(rect(102, 44, 18, 138, '#FFFFFF', { opacity: 0.5, rx: 8 }));
    parts.push(rect(88, 176, 98, 14, C.silverDark, { rx: 4 }));
    parts.push(ellipse(137, 188, 30, 6, C.cyanDeep, { opacity: 0.4 }));
    parts.push(variants('s3-tube',
      group({ class: 'anim-breathe' }, cloud(137, 112, 48, '#FFFFFF', { opacity: 0.95 }) + cloud(137, 72, 34, '#FFFFFF', { opacity: 0.85 })),
      group({ class: 'anim-breathe' }, cloud(137, 140, 40, '#FFFFFF', { opacity: 0.95 }))));
    parts.push(line(128, 190, 128, 210, C.silverDark, { 'stroke-width': 2 }));

    // K02: balloons tied at the left -- three on the left, two on the right
    const balloon = (x, y, fill) => ellipse(x, y, 13, 16, fill, { stroke: C.ink, 'stroke-width': 1.2 }) + path(`M${x} ${y + 16} l-3 5 h6 z`, fill);
    parts.push(path('M300 150 q6 20 12 30 M296 150 q-2 20 -8 32 M304 150 q14 16 14 26', 'none', { stroke: C.ink, 'stroke-width': 1.2 }));
    parts.push(variants('s3-balloons',
      balloon(292, 136, C.orange) + balloon(304, 130, C.cyan) + balloon(316, 138, '#E8A0A8'),
      balloon(292, 136, C.orange) + balloon(304, 130, C.cyan)));

    // K03: the pressure gauge -- needle in the green on the left, the red on the right
    parts.push(circle(486, 120, 38, C.silver, { stroke: C.ink, 'stroke-width': 2 }));
    parts.push(circle(486, 120, 30, '#FFFFFF', { stroke: C.ink, 'stroke-width': 1.2 }));
    parts.push(path('M462 132 A 30 30 0 0 1 486 90 L486 120 Z', '#8FD3A8', { opacity: 0.8 }));
    parts.push(path('M486 90 A 30 30 0 0 1 510 132 L486 120 Z', '#F0A0A0', { opacity: 0.8 }));
    parts.push(circle(486, 120, 3, C.ink));
    parts.push(line(486, 120, 466, 106, C.ink, { id: 's3-gauge-needle', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      parts.push(line(486 + Math.cos(a) * 26, 120 + Math.sin(a) * 26, 486 + Math.cos(a) * 30, 120 + Math.sin(a) * 30, C.ink, { 'stroke-width': 1.2 }));
    }

    // K05: the lab coat on its hook -- clean white on the left, cyan stains on the right
    parts.push(circle(91, 250, 3, C.ink));
    parts.push(path('M91 252 q-22 6 -24 34 l6 76 q2 12 14 12 h8 q12 0 14 -12 l6 -76 q-2 -28 -24 -34 z', '#FFFFFF', { stroke: C.ink, 'stroke-width': 1.6 }));
    parts.push(path('M79 256 l12 20 12 -20', 'none', { stroke: C.ink, 'stroke-width': 1.4 }));
    parts.push(variants('s3-coat',
      group({}),
      group({}, ellipse(88, 286, 8, 6, C.cyan, { opacity: 0.85 }) + ellipse(98, 322, 6, 8, C.cyanDeep, { opacity: 0.8 }) + ellipse(84, 344, 5, 4, C.cyan, { opacity: 0.8 }))));

    // the long lab table
    parts.push(rect(20, 300, 560, 14, C.silver, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(rect(20, 314, 560, 6, C.silverDark));
    parts.push(rect(60, 320, 12, 120, C.silverDark));
    parts.push(rect(520, 320, 12, 120, C.silverDark));

    // shelf of bottles, left
    parts.push(rect(20, 236, 120, 7, C.silverDark));
    parts.push(rect(20, 196, 120, 5, C.silver));
    for (const [x, col] of [[34, C.cyan], [62, C.orange], [90, C.leaf], [112, '#E8A0A8']]) parts.push(bottle(x, 212, 24, col));
    // K07: one bottle's liquid -- blue on the left, green on the right
    parts.push(variants('s3-bottle',
      bottle(426, 262, 34, C.cyan),
      bottle(426, 262, 34, C.leaf)));
    parts.push(bottle(456, 266, 28, C.orange));

    // K06: the microscope -- lens to the left on the left, to the right on the right
    parts.push(rect(232, 288, 52, 10, C.indigo, { rx: 3 }));
    parts.push(path('M258 288 q-4 -24 0 -40', 'none', { stroke: C.indigo, 'stroke-width': 7 }));
    parts.push(variants('s3-micro',
      group({}, rect(244, 250, 26, 10, C.silverDark, { rx: 3 }) + circle(244, 266, 7, C.cyanDeep) + rect(238, 256, 10, 12, C.silver)),
      group({}, rect(248, 250, 26, 10, C.silverDark, { rx: 3, transform: 'rotate(180 261 255)' }) + circle(272, 266, 7, C.cyanDeep) + rect(264, 256, 10, 12, C.silver))));
    parts.push(ellipse(258, 288, 20, 4, C.cyan, { opacity: 0.5 }));

    // K08: the wall flash lamp -- dark on the left, lit yellow on the right
    parts.push(rect(560, 268, 36, 24, C.silver, { rx: 3, stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(rect(570, 292, 16, 8, C.silverDark));
    parts.push(variants('s3-flash',
      group({}, circle(578, 280, 8, '#DDE4EE', { stroke: C.ink, 'stroke-width': 1.2 })),
      group({}, circle(578, 280, 8, '#F2C14E', { stroke: C.ink, 'stroke-width': 1.2 }) +
        circle(578, 280, 18, '#F2C14E', { opacity: 0.25 }) +
        polygon('578,252 583,268 578,264 573,268', '#F2C14E', { opacity: 0.8 }))));

    // K09: the stepladder -- five rungs on the left, four on the right
    parts.push(line(120, 400, 150, 520, C.silverDark, { 'stroke-width': 6 }));
    parts.push(line(210, 400, 180, 520, C.silverDark, { 'stroke-width': 6 }));
    parts.push(line(120, 400, 210, 400, C.silver, { 'stroke-width': 6 }));
    for (let i = 0; i < 4; i++) parts.push(line(126 + i * 3, 428 + i * 24, 204 - i * 3, 428 + i * 24, C.silver, { 'stroke-width': 5 }));
    parts.push(line(135, 524, 196, 524, C.silver, { 'stroke-width': 5, id: 's3-ladder-rung' }));

    // the floor
    parts.push(rect(0, 440, 760, 160, C.floor));
    parts.push(dotTexture('s3-floor', '#8B9BB4', 0.18, 8, 0.8));
    parts.push(rect(0, 440, 760, 160, 'url(#s3-floor)'));
    parts.push(rect(0, 436, 760, 7, C.floorDark));
    for (let x = 0; x < 760; x += 76) parts.push(line(x, 440, x - 20, 600, C.floorDark, { 'stroke-width': 1, opacity: 0.6 }));

    // K10: the little robot -- straight antenna on the left, bent on the right
    parts.push(rect(352, 414, 56, 40, C.silver, { rx: 6, stroke: C.ink, 'stroke-width': 1.6 }));
    parts.push(rect(362, 424, 36, 20, C.indigo, { rx: 3 }));
    parts.push(circle(372, 434, 3, C.cyan) + circle(388, 434, 3, C.cyan));
    parts.push(line(368, 454, 362, 466, C.silverDark, { 'stroke-width': 4 }) + line(392, 454, 398, 466, C.silverDark, { 'stroke-width': 4 }));
    parts.push(variants('s3-antenna',
      group({}, line(380, 414, 380, 388, C.silverDark, { 'stroke-width': 3 }) + circle(380, 384, 4, C.orange)),
      group({}, path('M380 414 q0 -18 10 -22 q8 -3 6 -10', 'none', { stroke: C.silverDark, 'stroke-width': 3 }) + circle(396, 380, 4, C.orange))));

    // K11: the hourglass -- sand at the top on the left, almost all below on the right
    parts.push(rect(570, 424, 46, 6, C.silverDark, { rx: 2 }));
    parts.push(rect(570, 490, 46, 6, C.silverDark, { rx: 2 }));
    parts.push(path('M576 430 h34 l-17 28 z', C.glass, { stroke: C.ink, 'stroke-width': 1.4, opacity: 0.7 }));
    parts.push(path('M576 490 h34 l-17 -28 z', C.glass, { stroke: C.ink, 'stroke-width': 1.4, opacity: 0.7 }));
    parts.push(variants('s3-sand',
      group({}, path('M580 434 h26 l-13 20 z', C.orange) + path('M585 486 h16 l-8 -10 z', C.orange)),
      group({}, path('M584 456 h18 l-9 12 z', C.orange) + path('M581 486 h24 l-12 -16 z', C.orange))));
    parts.push(line(593, 458, 593, 474, C.orange, { 'stroke-width': 1.4 }));

    // a plant and a mug for warmth
    parts.push(rect(690, 400, 40, 40, '#E8EDF4', { rx: 4, stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(path('M700 400 q-4 -26 6 -36 M716 400 q6 -22 -2 -34 M708 400 q2 -18 16 -24', 'none', { stroke: C.leaf, 'stroke-width': 3 }));
    parts.push(rect(236, 276, 22, 20, '#FFFFFF', { rx: 3, stroke: C.ink, 'stroke-width': 1.4 }));
    parts.push(path('M258 280 q10 2 0 12', 'none', { stroke: C.ink, 'stroke-width': 1.4 }));
    parts.push(ellipse(247, 276, 11, 3, '#C89A62'));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;parts.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.cyan,C.orange,C.indigo,C.leaf][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      parts.push(rect(sx,150,140,10,[C.cyan,C.orange,C.indigo,C.leaf][0],{rx:3,opacity:.95}));
      parts.push(rect(sx,262,140,10,[C.cyan,C.orange,C.indigo,C.leaf][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        parts.push(rect(x,112,20,38,[C.cyan,C.orange,C.indigo,C.leaf][i%4],{rx:3}));
        parts.push(circle(x+10,104,9,[C.cyan,C.orange,C.indigo,C.leaf][(i+1)%4]));
        parts.push(rect(x,224,20,38,[C.cyan,C.orange,C.indigo,C.leaf][(i+2)%4],{rx:3}));
        parts.push(circle(x+10,216,9,[C.cyan,C.orange,C.indigo,C.leaf][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      parts.push(ellipse(x,y,17,7,[C.cyan,C.orange,C.indigo,C.leaf][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      parts.push(rect(x-52,y-26,104,52,[C.cyan,C.orange,C.indigo,C.leaf][3],{rx:7,opacity:.92}));
      parts.push(rect(x-52,y-26,104,14,[C.cyan,C.orange,C.indigo,C.leaf][0],{rx:7}));
      parts.push(circle(x-26,y+8,10,[C.cyan,C.orange,C.indigo,C.leaf][1]));parts.push(circle(x+2,y+8,10,[C.cyan,C.orange,C.indigo,C.leaf][2]));parts.push(circle(x+30,y+8,10,[C.cyan,C.orange,C.indigo,C.leaf][0]));}
    parts.push(rect(300,8,160,30,[C.cyan,C.orange,C.indigo,C.leaf][3],{rx:15,opacity:.95}));
    parts.push(text(380,29,'CLOUD LAB',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;parts.push(circle(x,492+((i%2)*12),6,[C.cyan,C.orange,C.indigo,C.leaf][i%4],{opacity:.9}));}

    return parts.join('');
  },

  diffs: [
    { id: 'S3-K01', kind: 'SHAPE', x: 0.18, y: 0.20, title: 'the cloud tube', note: 'The cloud in the tube shrank to half its size.', patch: swapPatch('s3-tube') },
    { id: 'S3-K02', kind: 'CONTENT', x: 0.40, y: 0.16, title: 'the tied balloons', note: 'Three balloons became two.', patch: swapPatch('s3-balloons') },
    { id: 'S3-K03', kind: 'POSITION', x: 0.64, y: 0.20, title: 'the pressure gauge', note: 'The needle swung from the green zone into the red.', patch: [{ sel: '#s3-gauge-needle', attr: 'transform', to: 'rotate(70 486 120)' }] },
    { id: 'S3-K04', kind: 'MISSING', x: 0.86, y: 0.18, title: 'the paper plane', note: 'The paper plane flying past the window is gone.', patch: swapPatch('s3-plane') },
    { id: 'S3-K05', kind: 'COLOR', x: 0.12, y: 0.50, title: 'the lab coat', note: 'The clean coat now carries cyan stains.', patch: swapPatch('s3-coat') },
    { id: 'S3-K06', kind: 'POSITION', x: 0.34, y: 0.46, title: 'the microscope', note: 'Its lens turned from left to right.', patch: swapPatch('s3-micro') },
    { id: 'S3-K07', kind: 'COLOR', x: 0.56, y: 0.44, title: 'the bottle', note: 'The liquid changed from blue to green.', patch: swapPatch('s3-bottle') },
    { id: 'S3-K08', kind: 'COLOR', x: 0.76, y: 0.50, title: 'the flash lamp', note: 'The lamp was dark; now it burns yellow.', patch: swapPatch('s3-flash') },
    { id: 'S3-K09', kind: 'CONTENT', x: 0.22, y: 0.74, title: 'the stepladder', note: 'Five rungs became four.', patch: [{ sel: '#s3-ladder-rung', attr: 'style', to: 'display:none' }] },
    { id: 'S3-K10', kind: 'SHAPE', x: 0.50, y: 0.72, title: 'the little robot', note: 'Its antenna bent over.', patch: swapPatch('s3-antenna') },
    { id: 'S3-K11', kind: 'CONTENT', x: 0.78, y: 0.76, title: 'the hourglass', note: 'The sand moved from the top bulb to the bottom.', patch: swapPatch('s3-sand') },
  ],
};
