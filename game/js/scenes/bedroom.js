// World 9 · The Giant's Bedroom -- a bedroom built for someone enormous, seen at
// midnight: a bed like a hillside, a clock like a church bell, and a sleeper whose
// snore makes the whole room sway.
import {
  rect, circle, ellipse, line, path, polygon, text, group, pattern, dotTexture, star,
} from '../props.js';

const C = {
  wall: '#C9B8E8',
  wallDark: '#B4A0D8',
  wallLight: '#DDD0F2',
  cream: '#F4ECDD',
  teal: '#34666B',
  tealDark: '#234A4E',
  wood: '#54382A',
  woodDark: '#3A2418',
  woodLight: '#7A5238',
  moon: '#A9C7E8',
  moonLight: '#D8E8F8',
  quilt: '#7A5AA8',
  quiltAlt: '#9E82C8',
  sheet: '#F6F1E6',
  rug: '#B57AA0',
  rugAlt: '#D8A8C8',
  ink: '#241A10',
  night: '#1B2444',
  fish: '#F2C230',
  water: '#7FC8D8',
};

function alarmClock(x, y, s, hands) {
  return group({},
    line(x - s * 0.6, y - s * 0.35, x - s * 0.8, y - s * 0.8, C.woodDark, { 'stroke-width': 5 }) +
    line(x + s * 0.6, y - s * 0.35, x + s * 0.8, y - s * 0.8, C.woodDark, { 'stroke-width': 5 }) +
    circle(x - s * 0.8, y - s * 0.8, s * 0.16, C.tealDark) + circle(x + s * 0.8, y - s * 0.8, s * 0.16, C.tealDark) +
    circle(x, y, s, C.teal, { stroke: C.ink, 'stroke-width': 3 }) +
    circle(x, y, s * 0.82, C.cream, { stroke: C.ink, 'stroke-width': 2 }) +
    [0, 1, 2, 3].map((i) => {
      const a = (i / 4) * Math.PI * 2;
      return text(x + Math.sin(a) * s * 0.6, y - Math.cos(a) * s * 0.6 + 5, String(i === 0 ? 12 : i * 3), { fill: C.ink, 'font-family': 'Consolas, monospace', 'font-size': Math.round(s * 0.2), 'text-anchor': 'middle' });
    }).join('') +
    hands +
    rect(x - s * 0.5, y + s * 0.9, s, s * 0.14, C.tealDark, { rx: 3 }));
}

export default {
  id: 'S9',
  number: 9,
  name: "The Giant's Bedroom",
  place: 'the room of the sleeping giant',
  time: 180,
  ambience: 'bedroom',
  palette: [C.wall, C.teal, C.quilt, C.cream],
  owner: 'a giant who collected tiny things',
  card: [
    'This mirror was a porthole in the bedroom of a giant who collected tiny things in a shoebox.',
    'Every night the giant snored, and every night the reflections rattled like teacups.',
    'The shoebox is labelled, in enormous handwriting: “PEOPLE, AND OTHER SMALL THINGS”.',
  ],
  doodle: { x: 0.72, y: 0.94, lore: 'Jahil has drawn himself as a tiny monster under the giant’s bed, with a lantern and a very self-satisfied grin.' },

  build() {
    const p = [];
    // wallpaper with a sprig pattern and a wainscot
    p.push(rect(0, 0, 760, 600, C.wall));
    p.push(dotTexture('s9-grain', '#8A76B8', 0.2, 9, 1));
    p.push(rect(0, 0, 760, 470, 'url(#s9-grain)'));
    p.push(rect(0, 0, 760, 26, C.wallDark));
    p.push(rect(0, 448, 760, 22, C.wallDark));
    p.push(rect(0, 470, 760, 130, C.wood));
    for (let i = 0; i < 8; i++) p.push(rect(i * 96, 470, 3, 130, C.woodDark, { opacity: 0.6 }));
    p.push(rect(0, 470, 760, 6, C.woodLight));

    // window, top-right, with the moon and stars (K04)
    p.push(rect(596, 54, 136, 150, C.woodDark, { rx: 4 }));
    p.push(rect(604, 62, 120, 134, C.night, { rx: 2 }));
    p.push(circle(700, 96, 26, C.moonLight));
    p.push(circle(712, 88, 22, C.night));
    p.push(circle(668, 120, 2.4, C.cream) + group({ id: 's9-star-2' }, circle(650, 142, 2.6, C.cream)));
    p.push(rect(660, 62, 6, 134, C.woodDark) + rect(604, 124, 120, 6, C.woodDark));
    p.push(rect(590, 204, 148, 12, C.woodLight, { rx: 2 }));
    p.push(path('M604 206 q60 22 120 0', 'none', { stroke: C.moon, 'stroke-width': 4, opacity: 0.35 }));

    // the painting on the wall: a ship, then a cat (K03)
    p.push(rect(392, 54, 112, 86, C.woodDark, { rx: 2, stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(400, 62, 96, 70, C.wallLight, { rx: 1 }));
    p.push(group({ id: 's9-painting-a' },
      rect(410, 108, 76, 18, C.teal, { opacity: 0.7 }) +
      path('M424 106 L424 84 L448 92 L448 106 Z', C.cream, { stroke: C.ink, 'stroke-width': 1.2 }) +
      line(424, 84, 424, 74, C.woodDark, { 'stroke-width': 1.6 }) +
      polygon('424,74 438,78 424,82', C.cream) +
      path('M408 110 q12 8 24 0 q12 8 24 0 q12 8 24 0', 'none', { stroke: C.tealDark, 'stroke-width': 2 })));
    p.push(group({ id: 's9-painting-b', style: 'display:none' },
      ellipse(448, 102, 26, 20, '#E08A3C', { stroke: C.ink, 'stroke-width': 1.2 }) +
      circle(448, 84, 16, '#E08A3C', { stroke: C.ink, 'stroke-width': 1.2 }) +
      polygon('436,74 438,62 446,72', '#E08A3C', { stroke: C.ink, 'stroke-width': 1 }) +
      polygon('452,72 458,61 462,74', '#E08A3C', { stroke: C.ink, 'stroke-width': 1 }) +
      circle(442, 84, 2, C.ink) + circle(454, 84, 2, C.ink) +
      path('M444 90 q4 4 8 0', 'none', { stroke: C.ink, 'stroke-width': 1.2 }) +
      path('M470 112 q14 -8 10 -22', 'none', { stroke: '#E08A3C', 'stroke-width': 5, 'stroke-linecap': 'round' })));

    // nightstand and the enormous alarm clock (K01)
    p.push(rect(64, 244, 128, 168, C.wood, { rx: 4, stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(58, 236, 140, 14, C.woodLight, { rx: 3, stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(rect(76, 292, 104, 46, C.woodDark, { rx: 2 }));
    p.push(circle(128, 315, 4, C.cream));
    p.push(rect(76, 352, 104, 50, C.woodDark, { rx: 2 }));
    p.push(circle(128, 377, 4, C.cream));
    p.push(group({ id: 's9-clock-a' }, alarmClock(128, 184, 44,
      line(128, 184, 128, 152, C.ink, { 'stroke-width': 3, 'stroke-linecap': 'round' }) +
      line(128, 184, 116, 205, C.ink, { 'stroke-width': 4, 'stroke-linecap': 'round' }))));
    p.push(group({ id: 's9-clock-b', style: 'display:none' }, alarmClock(128, 184, 44,
      line(128, 184, 128, 152, C.ink, { 'stroke-width': 3, 'stroke-linecap': 'round' }) +
      line(128, 184, 107, 196, C.ink, { 'stroke-width': 4, 'stroke-linecap': 'round' }))));

    // the great bed
    p.push(rect(196, 118, 372, 322, C.wood, { rx: 8, stroke: C.ink, 'stroke-width': 2.5 }));
    p.push(rect(204, 126, 356, 90, C.woodLight, { rx: 6 }));
    p.push(path('M226 200 q60 -34 120 0 q60 34 120 0 q40 -22 80 0', 'none', { stroke: C.woodDark, 'stroke-width': 3, opacity: 0.7 }));
    p.push(rect(186, 250, 392, 30, C.woodLight, { rx: 4, stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(186, 280, 392, 168, C.sheet, { rx: 6, stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(186, 330, 392, 118, C.quilt, { rx: 6 }));
    // quilt pattern: stars, then checks (K06)
    p.push(group({ id: 's9-quilt-a' }, pattern('s9-stars', 44, 44, star(22, 22, 11, C.quiltAlt)) + rect(186, 330, 392, 118, 'url(#s9-stars)', { opacity: 0.9 })));
    p.push(group({ id: 's9-quilt-b', style: 'display:none' }, pattern('s9-checks', 44, 44, rect(0, 0, 22, 22, C.quiltAlt) + rect(22, 22, 22, 22, C.quiltAlt)) + rect(186, 330, 392, 118, 'url(#s9-checks)', { opacity: 0.9 })));
    p.push(path('M186 424 q98 24 196 0 q98 -24 196 0', 'none', { stroke: C.quiltAlt, 'stroke-width': 4, opacity: 0.6 }));
    p.push(rect(186, 442, 392, 8, C.woodDark));
    p.push(rect(206, 450, 14, 42, C.woodDark) + rect(544, 450, 14, 42, C.woodDark));

    // pillow: round, then square (K02)
    p.push(group({ id: 's9-pillow-a' }, ellipse(284, 290, 64, 34, C.cream, { stroke: C.ink, 'stroke-width': 2 }) + ellipse(284, 290, 40, 18, '#E8E0CF', { opacity: 0.6 })));
    p.push(group({ id: 's9-pillow-b', style: 'display:none' }, rect(220, 258, 128, 64, C.cream, { rx: 10, stroke: C.ink, 'stroke-width': 2 }) + rect(236, 272, 96, 36, '#E8E0CF', { rx: 8, opacity: 0.6 })));

    // the sleeper under the quilt: a big lump with a nightcap
    p.push(ellipse(430, 320, 96, 40, C.sheet, { opacity: 0.9 }));
    p.push(path('M380 318 q30 -60 70 -50 q50 12 46 56 Z', C.wallLight, { stroke: C.ink, 'stroke-width': 1.6, opacity: 0.9 }));
    p.push(ellipse(470, 292, 34, 22, '#E0B48A', { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(path('M438 282 q30 -34 62 -18 l-14 12 q-22 -8 -48 6 Z', C.teal, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(circle(510, 258, 8, C.cream, { stroke: C.ink, 'stroke-width': 1.2 }));
    p.push(path('M452 296 q6 4 12 0', 'none', { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(text(520, 282, 'z', { fill: C.wallDark, 'font-family': 'Georgia, serif', 'font-size': 22, class: 'anim-zzz' }) + text(538, 262, 'z', { fill: C.wallDark, 'font-family': 'Georgia, serif', 'font-size': 15, class: 'anim-zzz' }));

    // dressing table, left, with mirror, comb (K08) and drawer (K10)
    p.push(rect(18, 352, 132, 12, C.wood, { stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(rect(28, 364, 10, 86, C.woodDark) + rect(130, 364, 10, 86, C.woodDark));
    p.push(ellipse(84, 318, 50, 42, C.woodDark, { stroke: C.ink, 'stroke-width': 2 }));
    p.push(ellipse(84, 318, 42, 34, C.moonLight, { stroke: C.ink, 'stroke-width': 1.2 }));
    p.push(ellipse(84, 318, 32, 24, C.moon, { opacity: 0.5 }));
    p.push(path('M66 306 q-4 14 2 24', 'none', { stroke: C.cream, 'stroke-width': 3, opacity: 0.6, 'stroke-linecap': 'round' }));
    p.push(group({ id: 's9-comb' },
      rect(30, 342, 34, 8, '#C08A4E', { rx: 3, stroke: C.ink, 'stroke-width': 1 }) +
      [0, 1, 2, 3, 4, 5].map((i) => line(32 + i * 5.5, 350, 32 + i * 5.5, 358, C.woodDark, { 'stroke-width': 1.4 })).join('')));
    p.push(ellipse(104, 344, 12, 6, '#D8A8C8', { stroke: C.ink, 'stroke-width': 1 }));
    // drawer: shut, then open with a cloth
    p.push(group({ id: 's9-drawer-a' },
      rect(30, 400, 108, 30, C.woodDark, { rx: 3, stroke: C.ink, 'stroke-width': 1.4 }) +
      circle(84, 415, 4, C.cream)));
    p.push(group({ id: 's9-drawer-b', style: 'display:none' },
      rect(30, 400, 108, 30, C.woodDark, { rx: 3, stroke: C.ink, 'stroke-width': 1.4 }) +
      rect(38, 404, 92, 18, '#2A1A10', { rx: 2 }) +
      circle(84, 415, 4, C.cream) +
      path('M58 420 q-8 26 2 40 q14 6 24 -2 q-10 -20 -2 -38 Z', '#D8A8C8', { stroke: C.ink, 'stroke-width': 1, opacity: 0.9 })));

    // aquarium on the chest, right: two fish, then three (K07)
    p.push(rect(590, 320, 116, 12, C.wood, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(rect(598, 332, 10, 54, C.woodDark) + rect(688, 332, 10, 54, C.woodDark));
    p.push(rect(574, 226, 146, 96, '#B9E6F2', { rx: 6, stroke: C.ink, 'stroke-width': 2, opacity: 0.55 }));
    p.push(rect(574, 290, 146, 32, C.water, { rx: 4, opacity: 0.55 }));
    p.push(ellipse(600, 318, 22, 8, C.wallDark) + ellipse(640, 320, 18, 7, C.wallDark) + ellipse(690, 318, 20, 8, C.wallDark));
    for (let i = 0; i < 5; i++) p.push(path(`M${600 + i * 18} 300 q4 -18 8 0`, 'none', { stroke: '#4E8C5A', 'stroke-width': 3 }));
    p.push(circle(612, 250, 4, C.cream, { opacity: 0.8 }) + circle(618, 240, 3, C.cream, { opacity: 0.8 }));
    p.push(ellipse(618, 278, 12, 7, C.fish, { stroke: C.ink, 'stroke-width': 1 }) + polygon('606,278 598,272 598,284', C.fish) + circle(622, 276, 1.4, C.ink));
    p.push(ellipse(668, 286, 11, 6, '#F27D9D', { stroke: C.ink, 'stroke-width': 1 }) + polygon('658,286 650,281 650,291', '#F27D9D'));
    p.push(group({ id: 's9-fish-3', style: 'display:none' },
      ellipse(646, 264, 10, 6, '#7FD8A2', { stroke: C.ink, 'stroke-width': 1 }) + polygon('656,264 664,259 664,269', '#7FD8A2')));
    p.push(rect(566, 320, 162, 12, C.woodLight, { rx: 3, stroke: C.ink, 'stroke-width': 1.6 }));

    // socks on the floor: two pairs, then three (one odd) (K05)
    p.push(group({ id: 's9-socks-a' },
      path('M48 528 q-6 22 10 30 q20 6 26 -12 l-4 -22 Z', C.cream, { stroke: C.ink, 'stroke-width': 1.4 }) +
      path('M86 520 q-4 24 12 32 q20 4 24 -14 l-6 -20 Z', C.teal, { stroke: C.ink, 'stroke-width': 1.4 }) +
      rect(50, 508, 18, 22, C.cream, { rx: 4 }) + rect(88, 500, 18, 22, C.teal, { rx: 4 })));
    p.push(group({ id: 's9-socks-b', style: 'display:none' },
      path('M48 528 q-6 22 10 30 q20 6 26 -12 l-4 -22 Z', C.cream, { stroke: C.ink, 'stroke-width': 1.4 }) +
      path('M86 520 q-4 24 12 32 q20 4 24 -14 l-6 -20 Z', C.teal, { stroke: C.ink, 'stroke-width': 1.4 }) +
      path('M120 528 q-2 22 12 28 q18 4 22 -14 l-8 -18 Z', C.quiltAlt, { stroke: C.ink, 'stroke-width': 1.4 }) +
      rect(50, 508, 18, 22, C.cream, { rx: 4 }) + rect(88, 500, 18, 22, C.teal, { rx: 4 }) + rect(122, 510, 16, 20, C.quiltAlt, { rx: 4 })));

    // the great rug: circles, then stars (K09)
    p.push(path('M180 500 Q380 470 580 500 L560 588 Q380 566 200 588 Z', C.rug, { stroke: C.ink, 'stroke-width': 2 }));
    p.push(group({ id: 's9-rug-a' },
      path('M210 514 Q380 490 550 514 L534 574 Q380 552 226 574 Z', 'none', { stroke: C.rugAlt, 'stroke-width': 3 }) +
      circle(380, 540, 26, 'none', { stroke: C.rugAlt, 'stroke-width': 3 }) +
      circle(380, 540, 12, 'none', { stroke: C.rugAlt, 'stroke-width': 2 })));
    p.push(group({ id: 's9-rug-b', style: 'display:none' },
      path('M210 514 Q380 490 550 514 L534 574 Q380 552 226 574 Z', 'none', { stroke: C.rugAlt, 'stroke-width': 3 }) +
      star(380, 540, 26, C.rugAlt) + star(310, 528, 12, C.rugAlt) + star(450, 528, 12, C.rugAlt)));

    // slippers the size of boats
    p.push(path('M604 510 q-10 34 22 40 q40 6 44 -26 l-10 -18 Z', C.tealDark, { stroke: C.ink, 'stroke-width': 2 }));
    p.push(path('M614 512 q22 -14 44 2', 'none', { stroke: C.teal, 'stroke-width': 4 }));
    p.push(path('M676 502 q-6 30 20 34 q34 4 36 -24 l-10 -14 Z', C.tealDark, { stroke: C.ink, 'stroke-width': 2 }));

    // a toy block and a book left on the floor, giant-sized
    p.push(rect(146, 486, 34, 34, C.quilt, { rx: 3, stroke: C.ink, 'stroke-width': 1.6 }) + text(163, 510, 'S', { fill: C.cream, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 20, 'text-anchor': 'middle', 'font-weight': 'bold' }));
    p.push(rect(434, 480, 70, 10, C.red ?? '#B5533C', { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }));

    // moonlight falling across the floor
    p.push(path('M604 212 L640 212 L560 600 L470 600 Z', C.moon, { opacity: 0.12 }));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;p.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.quilt,C.teal,C.moon,C.cream][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      p.push(rect(sx,150,140,10,[C.quilt,C.teal,C.moon,C.cream][0],{rx:3,opacity:.95}));
      p.push(rect(sx,262,140,10,[C.quilt,C.teal,C.moon,C.cream][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        p.push(rect(x,112,20,38,[C.quilt,C.teal,C.moon,C.cream][i%4],{rx:3}));
        p.push(circle(x+10,104,9,[C.quilt,C.teal,C.moon,C.cream][(i+1)%4]));
        p.push(rect(x,224,20,38,[C.quilt,C.teal,C.moon,C.cream][(i+2)%4],{rx:3}));
        p.push(circle(x+10,216,9,[C.quilt,C.teal,C.moon,C.cream][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      p.push(ellipse(x,y,17,7,[C.quilt,C.teal,C.moon,C.cream][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      p.push(rect(x-52,y-26,104,52,[C.quilt,C.teal,C.moon,C.cream][3],{rx:7,opacity:.92}));
      p.push(rect(x-52,y-26,104,14,[C.quilt,C.teal,C.moon,C.cream][0],{rx:7}));
      p.push(circle(x-26,y+8,10,[C.quilt,C.teal,C.moon,C.cream][1]));p.push(circle(x+2,y+8,10,[C.quilt,C.teal,C.moon,C.cream][2]));p.push(circle(x+30,y+8,10,[C.quilt,C.teal,C.moon,C.cream][0]));}
    p.push(rect(300,8,160,30,[C.quilt,C.teal,C.moon,C.cream][3],{rx:15,opacity:.95}));
    p.push(text(380,29,'BEDROOM',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;p.push(circle(x,492+((i%2)*12),6,[C.quilt,C.teal,C.moon,C.cream][i%4],{opacity:.9}));}

    return p.join('');
  },

  diffs: [
    { id: 'S9-K01', kind: 'CONTENT', x: 0.168, y: 0.307, title: 'the alarm clock', note: 'The clock reads 08:00 instead of 07:00.', patch: [{ sel: '#s9-clock-a', attr: 'style', to: 'display:none' }, { sel: '#s9-clock-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S9-K02', kind: 'SHAPE', x: 0.374, y: 0.483, title: 'the pillow', note: 'The round pillow became square.', patch: [{ sel: '#s9-pillow-a', attr: 'style', to: 'display:none' }, { sel: '#s9-pillow-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S9-K03', kind: 'SHAPE', x: 0.59, y: 0.165, title: 'the wall painting', note: 'The ship in the painting became a cat.', patch: [{ sel: '#s9-painting-a', attr: 'style', to: 'display:none' }, { sel: '#s9-painting-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S9-K04', kind: 'CONTENT', x: 0.855, y: 0.237, title: 'the window stars', note: 'Two stars outside became one.', patch: [{ sel: '#s9-star-2', attr: 'style', to: 'display:none' }] },
    { id: 'S9-K05', kind: 'CONTENT', x: 0.13, y: 0.887, title: 'the socks', note: 'Two pairs of socks became three, one of them lonely.', patch: [{ sel: '#s9-socks-a', attr: 'style', to: 'display:none' }, { sel: '#s9-socks-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S9-K06', kind: 'SHAPE', x: 0.42, y: 0.64, title: 'the quilt', note: 'The stars on the quilt turned into checks.', patch: [{ sel: '#s9-quilt-a', attr: 'style', to: 'display:none' }, { sel: '#s9-quilt-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S9-K07', kind: 'CONTENT', x: 0.85, y: 0.44, title: 'the aquarium', note: 'Two fish became three.', patch: [{ sel: '#s9-fish-3', attr: 'style', to: 'display:inline' }] },
    { id: 'S9-K08', kind: 'MISSING', x: 0.062, y: 0.583, title: 'the comb', note: 'The comb on the dressing table is gone.', patch: [{ sel: '#s9-comb', attr: 'style', to: 'display:none' }] },
    { id: 'S9-K09', kind: 'SHAPE', x: 0.5, y: 0.9, title: 'the rug', note: 'The circles on the rug became stars.', patch: [{ sel: '#s9-rug-a', attr: 'style', to: 'display:none' }, { sel: '#s9-rug-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S9-K10', kind: 'SHAPE', x: 0.11, y: 0.69, title: 'the drawer', note: 'The shut drawer is open, with a cloth hanging out.', patch: [{ sel: '#s9-drawer-a', attr: 'style', to: 'display:none' }, { sel: '#s9-drawer-b', attr: 'style', to: 'display:inline' }] },
  ],
};
