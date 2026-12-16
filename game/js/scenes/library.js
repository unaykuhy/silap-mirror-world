// World 5 · The Flying Library -- a library riding a hot-air balloon at dusk:
// floating shelves, a rope ladder, an owl who is pretending not to watch, and books
// that keep drifting off the shelves as if they have somewhere to be.
import {
  rect, circle, ellipse, line, path, polygon, text, group, dotTexture, star, book, lantern,
} from '../props.js';

const C = {
  night: '#2A2140',
  nightDeep: '#1C1630',
  plum: '#3A2C56',
  gold: '#D9A441',
  goldLight: '#F0C878',
  paper: '#EFE3C8',
  paperDim: '#D8C8A4',
  blue: '#3C5A99',
  teal: '#6FB3A8',
  tealDeep: '#4A857C',
  red: '#B5533C',
  green: '#5E8C5A',
  wood: '#6B4226',
  woodDark: '#4A2C18',
  ink: '#241A10',
  cream: '#F3E9D2',
};

/** A row of books standing on a shelf, with one book addressable by id. */
function bookRow(x, y, colors, idAt = -1, idName = '') {
  let out = '';
  let xx = x;
  colors.forEach((color, i) => {
    const w = 11 + ((i * 7) % 9);
    const h = 34 + ((i * 11) % 16);
    out += book(xx, y - h, w, h, color, C.paperDim, i === idAt ? { id: idName } : {});
    xx += w + 3;
  });
  return out;
}

/** A small open book, pages fanned, used for the books in flight. */
function openBook(cx, cy, s, cover, tilt = 0) {
  return group({ transform: `rotate(${tilt} ${cx} ${cy})` },
    path(`M${cx - s} ${cy - s * 0.3} Q${cx - s * 0.4} ${cy - s * 0.55} ${cx} ${cy - s * 0.2} Q${cx + s * 0.4} ${cy - s * 0.55} ${cx + s} ${cy - s * 0.3} L${cx + s} ${cy + s * 0.35} Q${cx + s * 0.4} ${cy + s * 0.12} ${cx} ${cy + s * 0.45} Q${cx - s * 0.4} ${cy + s * 0.12} ${cx - s} ${cy + s * 0.35} Z`, C.paper, { stroke: C.ink, 'stroke-width': 1.4 }) +
    path(`M${cx} ${cy - s * 0.2} L${cx} ${cy + s * 0.45}`, 'none', { stroke: C.ink, 'stroke-width': 1.1, opacity: 0.6 }) +
    path(`M${cx - s * 0.85} ${cy - s * 0.22} L${cx - s * 0.85} ${cy + s * 0.28}`, 'none', { stroke: cover, 'stroke-width': 4, 'stroke-linecap': 'round' }) +
    path(`M${cx + s * 0.85} ${cy - s * 0.22} L${cx + s * 0.85} ${cy + s * 0.28}`, 'none', { stroke: cover, 'stroke-width': 4, 'stroke-linecap': 'round' }));
}

/** The owl: round body, ear tufts, and eyes that may be open or shut. */
function owl(cx, cy, s, eyesOpen) {
  const eyes = eyesOpen
    ? circle(cx - s * 0.28, cy - s * 0.12, s * 0.22, C.goldLight, { stroke: C.ink, 'stroke-width': 1.4 }) +
      circle(cx + s * 0.28, cy - s * 0.12, s * 0.22, C.goldLight, { stroke: C.ink, 'stroke-width': 1.4 }) +
      circle(cx - s * 0.28, cy - s * 0.12, s * 0.09, C.ink) + circle(cx + s * 0.28, cy - s * 0.12, s * 0.09, C.ink)
    : path(`M${cx - s * 0.44} ${cy - s * 0.12} q${s * 0.16} ${s * 0.16} ${s * 0.32} 0`, 'none', { stroke: C.ink, 'stroke-width': 2.4, 'stroke-linecap': 'round' }) +
      path(`M${cx + s * 0.12} ${cy - s * 0.12} q${s * 0.16} ${s * 0.16} ${s * 0.32} 0`, 'none', { stroke: C.ink, 'stroke-width': 2.4, 'stroke-linecap': 'round' });
  return group({},
    ellipse(cx, cy, s * 0.7, s * 0.85, C.plum, { stroke: C.ink, 'stroke-width': 1.6 }) +
    path(`M${cx - s * 0.5} ${cy - s * 0.5} l${s * 0.18} ${-s * 0.34} l${s * 0.22} ${s * 0.3} Z`, C.plum, { stroke: C.ink, 'stroke-width': 1.4 }) +
    path(`M${cx + s * 0.5} ${cy - s * 0.5} l${-s * 0.18} ${-s * 0.34} l${-s * 0.22} ${s * 0.3} Z`, C.plum, { stroke: C.ink, 'stroke-width': 1.4 }) +
    ellipse(cx, cy + s * 0.12, s * 0.45, s * 0.5, C.paperDim, { opacity: 0.5 }) +
    eyes +
    polygon(`${cx},${cy + s * 0.12} ${cx - s * 0.1},${cy + s * 0.28} ${cx + s * 0.1},${cy + s * 0.28}`, C.gold, { stroke: C.ink, 'stroke-width': 1 }) +
    path(`M${cx - s * 0.3} ${cy + s * 0.62} l${s * 0.12} ${s * 0.14} M${cx + s * 0.3} ${cy + s * 0.62} l${-s * 0.12} ${s * 0.14}`, 'none', { stroke: C.gold, 'stroke-width': 2, 'stroke-linecap': 'round' }));
}

export default {
  id: 'S5',
  number: 5,
  name: 'The Flying Library',
  place: 'the library on a balloon',
  time: 210,
  ambience: 'library',
  palette: [C.night, C.gold, C.teal, C.paper],
  owner: 'a librarian who lent books to the wind',
  card: [
    'This mirror was carried aboard a library that sailed between towns on a great balloon.',
    'The librarian believed a book returned late was still a book returned, and the wind agreed.',
    'On quiet evenings the shelves rearranged themselves, and nobody was ever sure why.',
  ],
  doodle: { x: 0.06, y: 0.94, lore: 'Jahil has folded himself into a bookmark, grinning over the top of a paragraph. The paragraph is about him.' },

  build() {
    const p = [];
    // dusk sky and paper grain
    p.push(rect(0, 0, 760, 600, C.night));
    p.push(dotTexture('s5-grain', '#8A76B8', 0.2, 8, 0.8));
    p.push(rect(0, 0, 760, 600, 'url(#s5-grain)'));
    p.push(rect(0, 0, 760, 24, C.nightDeep));

    // far-off town lights along the bottom of the sky
    for (let i = 0; i < 14; i++) p.push(rect(18 + i * 54, 500 - ((i * 37) % 30), 10 + ((i * 13) % 22), 14 + ((i * 7) % 10), '#241C3C', { opacity: 0.8 }));
    for (let i = 0; i < 11; i++) p.push(circle(30 + i * 68, 486 - ((i * 29) % 22), 1.6, C.goldLight, { opacity: 0.7 }));

    // moon, top-right: crescent to half (K03)
    p.push(group({ id: 's5-moon-a' },
      circle(441, 120, 34, '#F2E2AE') + circle(455, 110, 17, C.night) + circle(430, 132, 4, '#D8C68A', { opacity: 0.6 })));
    p.push(group({ id: 's5-moon-b', style: 'display:none' },
      path('M441 86 A34 34 0 0 1 441 154 Z', '#F2E2AE') + circle(430, 110, 3, '#D8C68A', { opacity: 0.6 })));
    for (const [x, y, r] of [[80, 70, 2], [120, 180, 1.6], [320, 60, 1.8], [500, 60, 1.5], [700, 220, 2], [620, 130, 1.4], [250, 210, 1.5]]) {
      p.push(star(x, y, r, C.goldLight, { opacity: 0.8 }));
    }

    // the great balloon envelope, top-left, with a stitched patch (K01)
    p.push(ellipse(200, 150, 160, 112, C.red, { stroke: C.ink, 'stroke-width': 2.5 }));
    p.push(path('M40 150 Q200 96 360 150', 'none', { stroke: C.gold, 'stroke-width': 5, opacity: 0.85 }));
    p.push(path('M60 196 Q200 148 340 196', 'none', { stroke: C.gold, 'stroke-width': 3, opacity: 0.6 }));
    p.push(path('M110 60 Q200 300 290 60', 'none', { stroke: C.paper, 'stroke-width': 4, opacity: 0.25 }));
    p.push(rect(176, 244, 48, 8, C.woodDark, { rx: 2 }));
    p.push(path('M96 236 L176 252 M304 236 L224 252', 'none', { stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(150, 252, 100, 54, C.wood, { rx: 3, stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(158, 260, 84, 30, C.woodDark));
    p.push(bookRow(162, 290, [C.teal, C.gold, C.blue, C.paper]));
    p.push(group({ id: 's5-patch-a' },
      rect(112, 96, 36, 32, C.blue, { rx: 3, stroke: C.paperDim, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }) +
      line(118, 102, 142, 122, C.paperDim, { 'stroke-width': 1 }) + line(142, 102, 118, 122, C.paperDim, { 'stroke-width': 1 })));
    p.push(group({ id: 's5-patch-b', style: 'display:none' }, ''));

    // flag on its pole (K02): left-facing pennant, then right-facing
    p.push(line(258, 40, 258, 128, C.woodDark, { 'stroke-width': 3.5 }));
    p.push(circle(258, 38, 4, C.gold));
    p.push(group({ id: 's5-flag-a' }, path('M258 46 L316 60 L258 76 Z', C.teal, { stroke: C.ink, 'stroke-width': 1.4 })));
    p.push(group({ id: 's5-flag-b', style: 'display:none' }, path('M258 46 L200 60 L258 76 Z', C.teal, { stroke: C.ink, 'stroke-width': 1.4 })));

    // a small cloud at the right, gone in the reflection (K04)
    p.push(group({ id: 's5-cloud' },
      ellipse(608, 84, 34, 16, '#5A4A7A', { opacity: 0.9 }) +
      ellipse(588, 80, 20, 13, '#5A4A7A', { opacity: 0.9 }) +
      ellipse(628, 78, 18, 12, '#5A4A7A', { opacity: 0.9 })));

    // flying books, three on the left, four on the right (K07)
    p.push(group({ id: 's5-flight-a' },
      openBook(360, 262, 18, C.red, -12) + openBook(404, 292, 15, C.teal, 10) + openBook(436, 250, 13, C.gold, -20)));
    p.push(group({ id: 's5-flight-b', style: 'display:none' },
      openBook(360, 262, 18, C.red, -12) + openBook(404, 292, 15, C.teal, 10) + openBook(436, 250, 13, C.gold, -20) + openBook(380, 318, 12, C.blue, 22)));

    // floating shelf, left, with one book changing colour (K05)
    p.push(rect(24, 286, 180, 10, C.wood, { stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(path('M40 296 l-10 20 M188 296 l10 20', 'none', { stroke: C.woodDark, 'stroke-width': 4 }));
    p.push(bookRow(32, 286, [C.teal, C.gold, C.red, C.blue, C.paper, C.green], 2, 's5-book-red'));

    // the owl on its perch (K06)
    p.push(rect(206, 288, 52, 8, C.wood, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(line(232, 296, 232, 316, C.woodDark, { 'stroke-width': 3 }));
    p.push(group({ id: 's5-owl-a' }, owl(232, 250, 34, true)));
    p.push(group({ id: 's5-owl-b', style: 'display:none' }, owl(232, 250, 34, false)));

    // hanging shelf, right, with a few more books
    p.push(line(660, 24, 660, 168, C.woodDark, { 'stroke-width': 2 }));
    p.push(rect(560, 168, 180, 9, C.wood, { stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(bookRow(570, 168, [C.paper, C.blue, C.gold, C.teal, C.red]));
    p.push(bookRow(600, 244, [C.green, C.paper, C.gold], 1, 's5-book-shelf2'));

    // telescope on its tripod (K08)
    p.push(group({ id: 's5-telescope' },
      path('M548 322 L562 258 L576 322', 'none', { stroke: C.woodDark, 'stroke-width': 5, 'stroke-linecap': 'round' }) +
      line(562, 322, 562, 300, C.woodDark, { 'stroke-width': 4 }) +
      group({ transform: 'rotate(-32 562 290)' },
        rect(540, 282, 46, 14, C.gold, { rx: 5, stroke: C.ink, 'stroke-width': 1.6 }) +
        rect(580, 280, 12, 18, C.goldLight, { rx: 3, stroke: C.ink, 'stroke-width': 1.4 }) +
        circle(536, 289, 8, C.blue, { stroke: C.ink, 'stroke-width': 1.4 }))));

    // little side cabinet far right with the lantern (K09)
    p.push(rect(656, 300, 76, 64, C.wood, { rx: 3, stroke: C.ink, 'stroke-width': 1.8 }));
    p.push(line(656, 330, 732, 330, C.woodDark, { 'stroke-width': 2 }));
    p.push(circle(694, 316, 3, C.gold) + circle(694, 348, 3, C.gold));
    p.push(rect(676, 372, 36, 8, C.woodDark, { rx: 2 }));

    // the reading table
    p.push(rect(236, 436, 330, 16, C.wood, { stroke: C.ink, 'stroke-width': 1.8 }));
    p.push(rect(236, 452, 330, 7, C.woodDark));
    p.push(rect(262, 459, 12, 84, C.woodDark));
    p.push(rect(528, 459, 12, 84, C.woodDark));
    p.push(rect(262, 500, 278, 6, C.wood));

    // stack of books on the table: four left, three right (K11)
    p.push(group({ id: 's5-stack-a' },
      rect(318, 420, 74, 8, C.teal, { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }) +
      rect(322, 412, 66, 8, C.red, { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }) +
      rect(316, 404, 76, 8, C.gold, { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }) +
      rect(324, 396, 62, 8, C.blue, { rx: 2, stroke: C.ink, 'stroke-width': 1.2 })));
    p.push(group({ id: 's5-stack-b', style: 'display:none' },
      rect(318, 420, 74, 8, C.teal, { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }) +
      rect(322, 412, 66, 8, C.red, { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }) +
      rect(316, 404, 76, 8, C.gold, { rx: 2, stroke: C.ink, 'stroke-width': 1.2 })));

    // ink pot and quill: full on the left, spilled on the right (K12)
    p.push(group({ id: 's5-ink-a' },
      path('M516 428 h30 l-4 20 h-22 Z', '#2C2340', { stroke: C.ink, 'stroke-width': 1.5 }) +
      rect(512, 424, 38, 6, C.gold, { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }) +
      line(540, 424, 556, 392, C.paper, { 'stroke-width': 3 }) +
      path('M552 398 q10 -8 14 -18 q-12 4 -18 14 Z', C.paperDim, { stroke: C.ink, 'stroke-width': 1 })));
    p.push(group({ id: 's5-ink-b', style: 'display:none' },
      path('M516 428 h30 l-4 20 h-22 Z', '#2C2340', { stroke: C.ink, 'stroke-width': 1.5 }) +
      rect(512, 424, 38, 6, C.gold, { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }) +
      line(540, 424, 556, 392, C.paper, { 'stroke-width': 3 }) +
      path('M552 398 q10 -8 14 -18 q-12 4 -18 14 Z', C.paperDim, { stroke: C.ink, 'stroke-width': 1 }) +
      path('M500 448 q22 -8 52 2 q18 6 40 2 q-8 10 -34 8 q-30 -2 -58 -4 Z', '#1B1428', { opacity: 0.85 }) +
      ellipse(530, 452, 12, 3, '#1B1428')));

    // the table lantern on the cabinet (K09): lit, then dark
    p.push(group({ id: 's5-lamp-lit' }, lantern(694, 322, 22, C.gold, C.goldLight) +
      ellipse(694, 350, 5, 8, C.goldLight) + circle(694, 350, 12, C.goldLight, { opacity: 0.25 })));
    p.push(group({ id: 's5-lamp-dark', style: 'display:none' }, lantern(694, 322, 22, '#6A5A3A', '#3A3428')));

    // rope ladder, left-bottom: six rungs, then five (K10)
    p.push(line(136, 380, 136, 548, C.paperDim, { 'stroke-width': 2.4 }));
    p.push(line(168, 380, 168, 548, C.paperDim, { 'stroke-width': 2.4 }));
    for (let i = 0; i < 6; i++) {
      p.push(rect(136, 396 + i * 26, 32, 5, C.wood, { id: i === 2 ? 's5-rung-3' : undefined, rx: 2 }));
    }

    // the rug, woven teal with a gold border
    p.push(path('M60 548 Q380 520 700 548 L700 596 Q380 570 60 596 Z', C.tealDeep, { stroke: C.ink, 'stroke-width': 2 }));
    p.push(path('M84 556 Q380 532 676 556 L676 586 Q380 562 84 586 Z', 'none', { stroke: C.gold, 'stroke-width': 3, opacity: 0.8 }));
    p.push(path('M120 566 Q380 546 640 566 M120 578 Q380 558 640 578', 'none', { stroke: C.teal, 'stroke-width': 2, opacity: 0.7 }));

    // a reading chair by the table
    p.push(rect(196, 468, 48, 52, C.plum, { rx: 6, stroke: C.ink, 'stroke-width': 1.8 }));
    p.push(rect(188, 452, 64, 26, C.plum, { rx: 8, stroke: C.ink, 'stroke-width': 1.8 }));
    p.push(rect(200, 520, 8, 26, C.woodDark) + rect(232, 520, 8, 26, C.woodDark));
    p.push(rect(206, 478, 28, 22, C.gold, { opacity: 0.4, rx: 3 }));

    // a small hanging lantern by the balloon
    p.push(line(470, 24, 470, 84, C.woodDark, { 'stroke-width': 1.6 }));
    p.push(ellipse(470, 100, 12, 16, C.gold, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(ellipse(470, 100, 6, 10, C.goldLight, { opacity: 0.85 }));
    p.push(rect(462, 84, 16, 5, C.woodDark, { rx: 1 }));

    // a cat asleep on the lower shelf
    p.push(ellipse(470, 506, 26, 10, '#E08A3C', { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(circle(492, 500, 9, '#E08A3C', { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(polygon('486,494 488,484 494,492', '#E08A3C', { stroke: C.ink, 'stroke-width': 1 }));
    p.push(polygon('494,492 498,483 502,493', '#E08A3C', { stroke: C.ink, 'stroke-width': 1 }));
    p.push(path('M486 502 q4 3 8 0 M496 502 q4 3 8 0', 'none', { stroke: C.ink, 'stroke-width': 1.2 }));

    // scattered page and a teacup on the floor
    p.push(polygon('580 540 640 532 650 566 588 576', C.paper, { stroke: C.ink, 'stroke-width': 1, opacity: 0.9 }));
    for (let i = 0; i < 4; i++) p.push(line(590, 546 + i * 6, 638, 542 + i * 6, C.paperDim, { 'stroke-width': 1.2, opacity: 0.7 }));
    p.push(ellipse(300, 556, 16, 6, C.cream, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(path('M316 552 q10 2 0 8', 'none', { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(path('M292 548 q4 -8 8 0 M300 546 q4 -8 8 0', 'none', { stroke: C.paperDim, 'stroke-width': 1.4, opacity: 0.7 }));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;p.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.gold,C.teal,C.red,C.paper][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      p.push(rect(sx,150,140,10,[C.gold,C.teal,C.red,C.paper][0],{rx:3,opacity:.95}));
      p.push(rect(sx,262,140,10,[C.gold,C.teal,C.red,C.paper][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        p.push(rect(x,112,20,38,[C.gold,C.teal,C.red,C.paper][i%4],{rx:3}));
        p.push(circle(x+10,104,9,[C.gold,C.teal,C.red,C.paper][(i+1)%4]));
        p.push(rect(x,224,20,38,[C.gold,C.teal,C.red,C.paper][(i+2)%4],{rx:3}));
        p.push(circle(x+10,216,9,[C.gold,C.teal,C.red,C.paper][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      p.push(ellipse(x,y,17,7,[C.gold,C.teal,C.red,C.paper][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      p.push(rect(x-52,y-26,104,52,[C.gold,C.teal,C.red,C.paper][3],{rx:7,opacity:.92}));
      p.push(rect(x-52,y-26,104,14,[C.gold,C.teal,C.red,C.paper][0],{rx:7}));
      p.push(circle(x-26,y+8,10,[C.gold,C.teal,C.red,C.paper][1]));p.push(circle(x+2,y+8,10,[C.gold,C.teal,C.red,C.paper][2]));p.push(circle(x+30,y+8,10,[C.gold,C.teal,C.red,C.paper][0]));}
    p.push(rect(300,8,160,30,[C.gold,C.teal,C.red,C.paper][3],{rx:15,opacity:.95}));
    p.push(text(380,29,'LIBRARY',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;p.push(circle(x,492+((i%2)*12),6,[C.gold,C.teal,C.red,C.paper][i%4],{opacity:.9}));}

    return p.join('');
  },

  diffs: [
    { id: 'S5-K01', kind: 'APPEARED', x: 0.12, y: 0.18, title: 'the balloon patch', note: 'A stitched patch on the balloon has vanished.', patch: [{ sel: '#s5-patch-a', attr: 'style', to: 'display:none' }, { sel: '#s5-patch-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S5-K02', kind: 'POSITION', x: 0.34, y: 0.16, title: 'the pennant', note: 'The flag on the pole turned to face the other way.', patch: [{ sel: '#s5-flag-a', attr: 'style', to: 'display:none' }, { sel: '#s5-flag-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S5-K03', kind: 'SHAPE', x: 0.58, y: 0.20, title: 'the moon', note: 'A crescent became a half moon.', patch: [{ sel: '#s5-moon-a', attr: 'style', to: 'display:none' }, { sel: '#s5-moon-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S5-K04', kind: 'MISSING', x: 0.80, y: 0.14, title: 'the small cloud', note: 'The little cloud at the right is gone.', patch: [{ sel: '#s5-cloud', attr: 'style', to: 'display:none' }] },
    { id: 'S5-K05', kind: 'COLOR', x: 0.10, y: 0.48, title: 'a book on the shelf', note: 'One red book turned green.', patch: [{ sel: '#s5-book-red', attr: 'fill', to: C.green }] },
    { id: 'S5-K06', kind: 'SHAPE', x: 0.30, y: 0.44, title: 'the owl', note: 'The owl’s eyes are shut in the reflection.', patch: [{ sel: '#s5-owl-a', attr: 'style', to: 'display:none' }, { sel: '#s5-owl-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S5-K07', kind: 'CONTENT', x: 0.52, y: 0.46, title: 'the flying books', note: 'Three books in flight became four.', patch: [{ sel: '#s5-flight-a', attr: 'style', to: 'display:none' }, { sel: '#s5-flight-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S5-K08', kind: 'ROTATE', x: 0.74, y: 0.42, title: 'the telescope', note: 'The telescope now points at the floor instead of the sky.', patch: [{ sel: '#s5-telescope', attr: 'transform', to: 'rotate(180 562 290)' }] },
    { id: 'S5-K09', kind: 'COLOR', x: 0.90, y: 0.50, title: 'the lantern', note: 'The lantern on the cabinet has gone dark.', patch: [{ sel: '#s5-lamp-lit', attr: 'style', to: 'display:none' }, { sel: '#s5-lamp-dark', attr: 'style', to: 'display:inline' }] },
    { id: 'S5-K10', kind: 'CONTENT', x: 0.20, y: 0.72, title: 'the rope ladder', note: 'The ladder lost a rung: six gaps became five.', patch: [{ sel: '#s5-rung-3', attr: 'style', to: 'display:none' }] },
    { id: 'S5-K11', kind: 'CONTENT', x: 0.46, y: 0.70, title: 'the book stack', note: 'Four books on the table became three.', patch: [{ sel: '#s5-stack-a', attr: 'style', to: 'display:none' }, { sel: '#s5-stack-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S5-K12', kind: 'SHAPE', x: 0.70, y: 0.74, title: 'the ink pot', note: 'The ink was full; now it has spilled across the table.', patch: [{ sel: '#s5-ink-a', attr: 'style', to: 'display:none' }, { sel: '#s5-ink-b', attr: 'style', to: 'display:inline' }] },
  ],
};
