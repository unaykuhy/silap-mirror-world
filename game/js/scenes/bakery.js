// World 1 · Midnight Bakery -- the warm harbour kitchen behind the first mirror.
// Left panel is the true reflection; each entry in `diffs` names a patch the right panel gets.
import {
  rect, circle, ellipse, line, path, polygon, text, group, dotTexture, checkerTexture,
  brickWall, tassel,
} from '../props.js';

const C = {
  wall: '#F6E7C1',
  wallDark: '#E9D5A8',
  trim: '#C97B3C',
  wood: '#6B4226',
  woodDark: '#4E2F1A',
  woodLight: '#8A5A34',
  copper: '#C97B3C',
  copperLight: '#E3A05E',
  jam: '#C0392B',
  mint: '#9FC49B',
  candle: '#FFD98E',
  night: '#1E2433',
  nightDeep: '#141927',
  cream: '#FFF6DE',
  floor: '#B98A55',
  floorDark: '#8E6539',
  ink: '#2A1B0E',
};

function cake(x, y, w, h, frosting, cherry) {
  return group({},
    rect(x, y, w, h, '#E8C08A', { rx: 3, stroke: C.ink, 'stroke-width': 1.5 }) +
    rect(x, y, w, h * 0.34, frosting, { rx: 3, stroke: C.ink, 'stroke-width': 1.5 }) +
    path(`M${x} ${y + h * 0.34} q${w * 0.25} 8 ${w * 0.5} 0 q${w * 0.25} -8 ${w * 0.5} 0`, 'none', { stroke: C.ink, 'stroke-width': 1.5 }) +
    (cherry ? circle(x + w / 2, y - 4, 4, C.jam, { stroke: C.ink, 'stroke-width': 1 }) : ''));
}

function tartShape(cx, cy, r) {
  return group({},
    ellipse(cx, cy + 6, r * 0.38, r * 0.14, '#8E6539', { opacity: 0.5 }) +
    path(`M${cx - r} ${cy} q${r} ${r * 0.75} ${r * 2} 0 z`, '#D79A4B', { stroke: C.ink, 'stroke-width': 1.5 }) +
    path(`M${cx - r * 0.92} ${cy} q${r * 0.92} ${r * 0.5} ${r * 1.84} 0`, C.jam, { opacity: 0.9 }) +
    circle(cx - r * 0.32, cy - 2, 3.2, '#B03A2E') +
    circle(cx + r * 0.1, cy + 1, 3.2, '#B03A2E') +
    circle(cx + r * 0.46, cy - 3, 3.2, '#B03A2E'));
}

function tartHead(cx, cy, r) {
  return group({},
    path(`M${cx - r} ${cy} q${r} ${r * 0.75} ${r * 2} 0 z`, '#D79A4B', { stroke: C.ink, 'stroke-width': 1.5 }) +
    polygon(`${cx - 10},${cy - 6} ${cx - 16},${cy - 20} ${cx - 3},${cy - 12}`, '#D79A4B', { stroke: C.ink, 'stroke-width': 1.2 }) +
    polygon(`${cx + 10},${cy - 6} ${cx + 16},${cy - 20} ${cx + 3},${cy - 12}`, '#D79A4B', { stroke: C.ink, 'stroke-width': 1.2 }) +
    circle(cx - 5, cy - 3, 3, C.ink) + circle(cx + 5, cy - 3, 3, C.ink) +
    path(`M${cx - 4} ${cy + 2} q4 3 8 0`, 'none', { stroke: C.ink, 'stroke-width': 1.4 }));
}

export default {
  id: 'S1',
  number: 1,
  name: 'Midnight Bakery',
  place: 'the harbour bakery',
  time: 180,
  ambience: 'bakery',
  palette: [C.wall, C.copper, C.jam, C.night],
  owner: 'a pastry cook from the harbour',
  card: [
    'This mirror hung above the oven of a pastry cook who baked by candlelight.',
    'She said the reflection always smelled of one more cake than she had made.',
    'Jahil has been borrowing her cherries ever since.',
  ],
  doodle: { x: 0.52, y: 0.93, lore: 'A tiny Jahil face drawn in flour on the floorboards. He signs it with a wink and one crooked whisker.' },

  build() {
    const parts = [];
    // wall + paper grain
    parts.push(rect(0, 0, 760, 600, C.wall));
    parts.push(dotTexture('s1-paper', '#8a6a3a', 0.18, 7, 0.8));
    parts.push(rect(0, 0, 760, 600, 'url(#s1-paper)'));
    // ceiling beam
    parts.push(rect(0, 0, 760, 26, C.woodDark));
    parts.push(rect(0, 26, 760, 5, C.wood));

    // night window, right-top
    parts.push(rect(506, 52, 168, 184, C.wood, { rx: 4 }));
    parts.push(rect(516, 62, 148, 164, C.night, { rx: 2 }));
    for (let i = 0; i < 9; i++) {
      parts.push(circle(528 + ((i * 37) % 124), 76 + ((i * 23) % 92), 1.4, '#D8E2F5', { opacity: 0.8 }));
    }
    // moon: crescent on the left, full disc on the right (difference K04)
    parts.push(group({ id: 's1-moon-a' },
      circle(593, 144, 22, '#F4E7B8') + circle(603, 136, 20, C.night)));
    parts.push(group({ id: 's1-moon-b', style: 'display:none' },
      circle(593, 144, 22, '#F4E7B8') + circle(587, 138, 5, '#E6D69E', { opacity: 0.8 }) + circle(598, 152, 3, '#E6D69E', { opacity: 0.8 })));
    parts.push(rect(584, 62, 6, 164, C.wood));
    parts.push(rect(516, 138, 148, 6, C.wood));
    parts.push(rect(500, 230, 180, 12, C.woodLight, { rx: 2 }));

    // wall clock, left-top; its long hand is K01
    parts.push(circle(91, 132, 36, C.wood, { stroke: C.ink, 'stroke-width': 2 }));
    parts.push(circle(91, 132, 30, C.cream, { stroke: C.ink, 'stroke-width': 2 }));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      parts.push(circle(91 + Math.sin(a) * 24, 132 - Math.cos(a) * 24, i % 3 === 0 ? 2.4 : 1.3, C.ink));
    }
    parts.push(line(91, 132, 91, 116, C.ink, { 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
    // the long hand: at 12 on the left, at 6 on the right
    parts.push(line(91, 132, 91, 110, C.jam, { id: 's1-clock-hand', 'stroke-width': 2, 'stroke-linecap': 'round' }));
    parts.push(circle(91, 132, 3, C.ink));

    // pendant copper lamp, top-centre (K02: three bulbs -> two)
    parts.push(line(228, 26, 228, 62, '#3A2D1C', { 'stroke-width': 2 }));
    parts.push(path('M204 62 L252 62 L264 86 L192 86 Z', C.copper, { stroke: C.ink, 'stroke-width': 2 }));
    parts.push(path('M204 62 L252 62', 'none', { stroke: C.copperLight, 'stroke-width': 2 }));
    parts.push(ellipse(228, 90, 9, 5, C.candle, { opacity: 0.55 }));
    parts.push(circle(210, 94, 7, C.candle, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(circle(228, 94, 7, C.candle, { id: 's1-lamp-b2', stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(circle(246, 94, 7, C.candle, { stroke: C.ink, 'stroke-width': 1.5 }));

    // recipe board on the wall (K03: tart sketch -> cat head sketch)
    parts.push(rect(372, 132, 96, 96, C.woodDark, { rx: 4, stroke: C.ink, 'stroke-width': 2 }));
    parts.push(rect(380, 140, 80, 80, '#F7EDD6', { rx: 2 }));
    parts.push(circle(420, 134, 3, C.copper));
    parts.push(group({ id: 's1-recipe-tart' }, tartShape(420, 184, 22) + line(392, 200, 448, 200, C.woodDark, { 'stroke-width': 1.2, opacity: 0.5 })));
    parts.push(group({ id: 's1-recipe-cat', style: 'display:none' }, tartHead(420, 184, 22) + line(392, 200, 448, 200, C.woodDark, { 'stroke-width': 1.2, opacity: 0.5 })));

    // shelf of cakes, left
    parts.push(rect(16, 166, 6, 170, C.woodDark));
    parts.push(rect(118, 166, 6, 170, C.woodDark));
    for (const y of [176, 242, 308]) parts.push(rect(16, y, 108, 7, C.wood));
    parts.push(cake(26, 140, 34, 32, '#F2B8C6', true));
    parts.push(cake(68, 140, 30, 32, C.mint, false));
    parts.push(cake(30, 206, 28, 32, '#F7E7A1', true));
    parts.push(cake(66, 206, 34, 32, '#E8A0A8', true));
    parts.push(cake(28, 272, 34, 30, '#D9B8E8', false));
    parts.push(cake(70, 272, 28, 30, C.cream, true));
    parts.push(rect(104, 232, 12, 22, C.jam, { rx: 2 }));
    parts.push(rect(103, 228, 14, 6, C.copper, { rx: 2 }));

    // copper pans on the right wall
    for (let i = 0; i < 3; i++) {
      const x = 452 + i * 30;
      parts.push(line(x, 60, x, 72, '#3A2D1C', { 'stroke-width': 1.5 }));
      parts.push(circle(x, 86, 15 - i * 2, i === 1 ? C.copperLight : C.copper, { stroke: C.ink, 'stroke-width': 1.5 }));
      parts.push(circle(x, 86, 7 - i, '#F0C080', { opacity: 0.5 }));
    }

    // hanging herbs
    parts.push(tassel(340, 30, 24, C.mint));
    parts.push(path('M334 56 q6 24 0 40 q8 -18 6 -40 z', C.mint));

    // floor
    parts.push(rect(0, 520, 760, 80, C.floor));
    parts.push(checkerTexture('s1-checker', C.floor, C.floorDark, 40));
    parts.push(rect(0, 520, 760, 80, 'url(#s1-checker)'));
    parts.push(rect(0, 516, 760, 8, C.woodDark));

    // brick oven, right-bottom, with its arched mouth (K10)
    parts.push(brickWall(388, 402, 372, 198, '#B5613C', '#8E4A2E', 46, 19));
    parts.push(rect(380, 392, 380, 14, '#8E4A2E', { rx: 3 }));
    parts.push(rect(380, 392, 380, 5, '#C97B5A', { rx: 2 }));
    parts.push(rect(452, 596, 160, 4, '#6E3A24'));
    const mouthRim = 'M466 600 L466 512 Q466 444 532 444 Q598 444 598 512 L598 600 Z';
    const mouthIn = 'M476 600 L476 514 Q476 456 532 456 Q588 456 588 514 L588 600 Z';
    parts.push(path(mouthRim, '#6E3A24', { stroke: C.ink, 'stroke-width': 2 }));
    parts.push(group({ id: 's1-oven-a' }, path(mouthIn, '#1A0F08') + path(mouthIn, '#0D0703', { opacity: 0.6 })));
    parts.push(group({ id: 's1-oven-b', style: 'display:none' },
      path(mouthIn, '#E8843C') + path('M484 600 L484 520 Q484 470 532 470 Q580 470 580 520 L580 600 Z', '#FFD98E') +
      path('M505 560 q7 -26 14 0 q7 -22 14 0 q7 -18 14 0', 'none', { stroke: '#F26B2E', 'stroke-width': 3 }) +
      ellipse(532, 585, 36, 8, '#F26B2E', { opacity: 0.8 })));
    parts.push(rect(498, 600, 68, 8, C.woodDark, { rx: 2 }));
    parts.push(circle(532, 604, 3, C.copper));
    // a peel leaning on the wall and a pair of oven mitts hanging from a hook
    parts.push(line(414, 310, 406, 392, C.wood, { 'stroke-width': 4 }));
    parts.push(ellipse(416, 302, 13, 20, C.woodLight, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(circle(352, 232, 3, C.ink));
    parts.push(path('M352 235 q-14 10 -12 30 q1 12 10 12 q7 0 7 -9 l-2 -20 q8 4 12 -2 q3 -6 -3 -10 q-6 -3 -12 -1 z', '#F2B8C6', { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(line(345, 258, 351, 258, '#B5613C', { 'stroke-width': 1.5 }));

    // long work counter
    parts.push(rect(20, 340, 520, 16, C.wood, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(rect(20, 356, 520, 6, C.woodDark));
    parts.push(rect(44, 362, 14, 108, C.woodDark));
    parts.push(rect(494, 362, 14, 108, C.woodDark));
    // the low shelf between the legs, with a jar and a folded cloth
    parts.push(rect(44, 436, 464, 7, C.wood));
    parts.push(rect(70, 408, 18, 28, '#D9B8E8', { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }));
    parts.push(rect(68, 404, 22, 7, C.copper, { rx: 2 }));
    parts.push(rect(360, 420, 46, 16, C.cream, { rx: 3, stroke: C.ink, 'stroke-width': 1 }));
    parts.push(rect(366, 414, 34, 8, C.cream, { rx: 3, stroke: C.ink, 'stroke-width': 1 }));

    // mixing bowl (K05: empty -> full of dough)
    parts.push(group({ id: 's1-bowl-empty' },
      path('M110 330 q27 26 54 0 z', C.cream, { stroke: C.ink, 'stroke-width': 2 }) +
      ellipse(137, 330, 27, 8, '#EADFC4', { stroke: C.ink, 'stroke-width': 2 })));
    parts.push(group({ id: 's1-bowl-full', style: 'display:none' },
      path('M110 330 q27 26 54 0 z', C.cream, { stroke: C.ink, 'stroke-width': 2 }) +
      ellipse(137, 330, 27, 8, '#F6EBD2', { stroke: C.ink, 'stroke-width': 2 }) +
      ellipse(137, 328, 22, 10, '#FBF3DF') + ellipse(132, 325, 7, 5, '#FFFDF5') + ellipse(146, 327, 5, 4, '#FFFDF5') +
      line(128, 318, 152, 306, C.wood, { 'stroke-width': 3, 'stroke-linecap': 'round' })));

    // rolling pin (K06: plain wood -> red-white stripes)
    parts.push(group({ id: 's1-pin-a' },
      rect(262, 306, 84, 16, '#C89A62', { rx: 8, stroke: C.ink, 'stroke-width': 1.5 }) +
      rect(252, 310, 12, 8, C.wood, { rx: 4 }) + rect(344, 310, 12, 8, C.wood, { rx: 4 })));
    parts.push(group({ id: 's1-pin-b', style: 'display:none' },
      rect(262, 306, 84, 16, '#F5EDE0', { rx: 8, stroke: C.ink, 'stroke-width': 1.5 }) +
      rect(268, 306, 10, 16, C.jam) + rect(288, 306, 10, 16, C.jam) + rect(308, 306, 10, 16, C.jam) + rect(328, 306, 10, 16, C.jam) +
      rect(252, 310, 12, 8, C.wood, { rx: 4 }) + rect(344, 310, 12, 8, C.wood, { rx: 4 })));

    // cake stand + tart, cherry on top (K07)
    parts.push(rect(462, 330, 18, 10, C.copper, { rx: 2 }));
    parts.push(ellipse(471, 330, 40, 8, C.copperLight, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(tartShape(471, 306, 26));
    parts.push(circle(471, 288, 5, C.jam, { id: 's1-tart-cherry', stroke: C.ink, 'stroke-width': 1 }));
    parts.push(line(471, 293, 473, 288, '#3A6B33', { 'stroke-width': 1.6 }));

    // crate and cat at the right end (K08: tail up -> hanging over the edge)
    parts.push(rect(606, 360, 92, 58, C.woodLight, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(rect(606, 360, 92, 10, C.woodDark));
    parts.push(line(606, 390, 698, 390, C.woodDark, { 'stroke-width': 2 }));
    parts.push(ellipse(650, 350, 34, 18, '#E08A3C', { stroke: C.ink, 'stroke-width': 1.8 }));
    parts.push(circle(680, 334, 15, '#E08A3C', { stroke: C.ink, 'stroke-width': 1.8 }));
    parts.push(polygon('668,324 674,308 680,324', '#E08A3C', { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(polygon('682,322 688,307 693,323', '#E08A3C', { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(circle(676, 333, 2, C.ink) + circle(686, 333, 2, C.ink));
    parts.push(path('M680 338 l-2 3 M684 338 l2 3', 'none', { stroke: C.ink, 'stroke-width': 1 }));
    parts.push(group({ id: 's1-cat-tail-a' },
      path('M634 352 q-22 -2 -20 -26 q1 -10 9 -9 q7 1 5 9 q-4 16 9 20', 'none', { stroke: '#E08A3C', 'stroke-width': 7, 'stroke-linecap': 'round' })));
    parts.push(group({ id: 's1-cat-tail-b', style: 'display:none' },
      path('M634 358 q-24 4 -22 22 q1 12 11 12', 'none', { stroke: '#E08A3C', 'stroke-width': 7, 'stroke-linecap': 'round' })));
    parts.push(ellipse(640, 360, 8, 4, '#C9752E'));

    // egg basket on the floor (K09: five eggs -> four)
    parts.push(ellipse(190, 496, 40, 16, '#B98A55', { stroke: C.ink, 'stroke-width': 2 }));
    parts.push(path('M150 492 q40 32 80 0 l-6 18 q-34 18 -68 0 z', '#D9AE72', { stroke: C.ink, 'stroke-width': 2 }));
    parts.push(line(160, 496, 220, 496, '#B98A55', { 'stroke-width': 2 }));
    for (const [x, y] of [[172, 482], [186, 478], [200, 482], [178, 470]]) {
      parts.push(ellipse(x, y, 6.5, 8.5, '#F6EBD2', { stroke: C.ink, 'stroke-width': 1.2 }));
    }
    parts.push(ellipse(194, 468, 6.5, 8.5, '#F6EBD2', { id: 's1-egg-5', stroke: C.ink, 'stroke-width': 1.2 }));

    // flour sack and spoon on the floor
    parts.push(path('M96 540 q-14 30 8 42 l44 0 q20 -14 4 -40 q-2 -18 -26 -18 q-24 0 -30 16 z', '#E8DCC2', { stroke: C.ink, 'stroke-width': 1.8 }));
    parts.push(text(116, 568, 'FLOUR', { fill: C.woodDark, 'font-size': 10, 'font-family': 'Georgia, serif' }));
    parts.push(ellipse(320, 566, 16, 5, '#C89A62', { stroke: C.ink, 'stroke-width': 1.2 }));
    parts.push(rect(318, 540, 5, 26, C.wood, { rx: 2 }));

    // candle stub on the counter
    parts.push(rect(556, 330, 10, 16, C.cream, { rx: 2, stroke: C.ink, 'stroke-width': 1 }));
    parts.push(ellipse(561, 326, 3.5, 6, C.candle));
    parts.push(circle(561, 324, 8, C.candle, { opacity: 0.18 }));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;parts.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.trim,C.jam,C.mint,C.candle][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      parts.push(rect(sx,150,140,10,[C.trim,C.jam,C.mint,C.candle][0],{rx:3,opacity:.95}));
      parts.push(rect(sx,262,140,10,[C.trim,C.jam,C.mint,C.candle][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        parts.push(rect(x,112,20,38,[C.trim,C.jam,C.mint,C.candle][i%4],{rx:3}));
        parts.push(circle(x+10,104,9,[C.trim,C.jam,C.mint,C.candle][(i+1)%4]));
        parts.push(rect(x,224,20,38,[C.trim,C.jam,C.mint,C.candle][(i+2)%4],{rx:3}));
        parts.push(circle(x+10,216,9,[C.trim,C.jam,C.mint,C.candle][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      parts.push(ellipse(x,y,17,7,[C.trim,C.jam,C.mint,C.candle][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      parts.push(rect(x-52,y-26,104,52,[C.trim,C.jam,C.mint,C.candle][3],{rx:7,opacity:.92}));
      parts.push(rect(x-52,y-26,104,14,[C.trim,C.jam,C.mint,C.candle][0],{rx:7}));
      parts.push(circle(x-26,y+8,10,[C.trim,C.jam,C.mint,C.candle][1]));parts.push(circle(x+2,y+8,10,[C.trim,C.jam,C.mint,C.candle][2]));parts.push(circle(x+30,y+8,10,[C.trim,C.jam,C.mint,C.candle][0]));}
    parts.push(rect(300,8,160,30,[C.trim,C.jam,C.mint,C.candle][3],{rx:15,opacity:.95}));
    parts.push(text(380,29,'BAKERY',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;parts.push(circle(x,492+((i%2)*12),6,[C.trim,C.jam,C.mint,C.candle][i%4],{opacity:.9}));}

    return parts.join('');
  },

  diffs: [
    {
      id: 'S1-K01', kind: 'CONTENT', x: 0.12, y: 0.22,
      title: 'the wall clock', note: 'Its long hand jumped from twelve to six.',
      patch: [{ sel: '#s1-clock-hand', attr: 'transform', to: 'rotate(180 91 132)' }],
    },
    {
      id: 'S1-K02', kind: 'MISSING', x: 0.30, y: 0.15,
      title: 'the pendant lamp', note: 'The middle bulb of the copper lamp has gone out of the reflection.',
      patch: [{ sel: '#s1-lamp-b2', attr: 'style', to: 'display:none' }],
    },
    {
      id: 'S1-K03', kind: 'SHAPE', x: 0.55, y: 0.30,
      title: 'the recipe board', note: 'The sketch changed from a tart to a grinning cat.',
      patch: [
        { sel: '#s1-recipe-tart', attr: 'style', to: 'display:none' },
        { sel: '#s1-recipe-cat', attr: 'style', to: 'display:inline' },
      ],
    },
    {
      id: 'S1-K04', kind: 'SHAPE', x: 0.78, y: 0.24,
      title: 'the moon in the window', note: 'A crescent became a full moon.',
      patch: [
        { sel: '#s1-moon-a', attr: 'style', to: 'display:none' },
        { sel: '#s1-moon-b', attr: 'style', to: 'display:inline' },
      ],
    },
    {
      id: 'S1-K05', kind: 'APPEARED', x: 0.18, y: 0.55,
      title: 'the mixing bowl', note: 'An empty bowl is suddenly full of dough.',
      patch: [
        { sel: '#s1-bowl-empty', attr: 'style', to: 'display:none' },
        { sel: '#s1-bowl-full', attr: 'style', to: 'display:inline' },
      ],
    },
    {
      id: 'S1-K06', kind: 'SHAPE', x: 0.40, y: 0.52,
      title: 'the rolling pin', note: 'Plain wood turned into red-and-white stripes.',
      patch: [
        { sel: '#s1-pin-a', attr: 'style', to: 'display:none' },
        { sel: '#s1-pin-b', attr: 'style', to: 'display:inline' },
      ],
    },
    {
      id: 'S1-K07', kind: 'MISSING', x: 0.62, y: 0.50,
      title: 'the tart', note: 'The cherry on top of the tart is missing.',
      patch: [{ sel: '#s1-tart-cherry', attr: 'style', to: 'display:none' }],
    },
    {
      id: 'S1-K08', kind: 'POSITION', x: 0.85, y: 0.58,
      title: "the cat's tail", note: 'The tail stood straight up; now it hangs over the edge.',
      patch: [
        { sel: '#s1-cat-tail-a', attr: 'style', to: 'display:none' },
        { sel: '#s1-cat-tail-b', attr: 'style', to: 'display:inline' },
      ],
    },
    {
      id: 'S1-K09', kind: 'CONTENT', x: 0.25, y: 0.80,
      title: 'the egg basket', note: 'Five eggs became four.',
      patch: [{ sel: '#s1-egg-5', attr: 'style', to: 'display:none' }],
    },
    {
      id: 'S1-K10', kind: 'COLOR', x: 0.70, y: 0.82,
      title: 'the oven mouth', note: 'The oven was cold and dark; now it glows orange.',
      patch: [
        { sel: '#s1-oven-a', attr: 'style', to: 'display:none' },
        { sel: '#s1-oven-b', attr: 'style', to: 'display:inline' },
      ],
    },
  ],
};
