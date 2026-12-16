// World 7 · The Underground Station -- a tiled platform, a train that keeps arriving,
// a busker with an empty hat, and pigeons who consider the bench their property.
import {
  rect, circle, ellipse, line, path, polygon, text, group, pattern, dotTexture, star,
} from '../props.js';

const C = {
  tile: '#2E7D7B',
  tileLight: '#3E9694',
  tileDark: '#1F5A58',
  grout: '#173F3E',
  cream: '#EDE6D6',
  yellow: '#F0C419',
  steel: '#8A97A8',
  steelDark: '#5E6A7A',
  lamp: '#FFD9A0',
  floor: '#6E625A',
  floorDark: '#574C45',
  train: '#3E7C8C',
  trainDark: '#2A5A68',
  trainLight: '#6FB0BE',
  trainWindow: '#122A33',
  ink: '#241A10',
  red: '#C0392B',
  green: '#58C27D',
};

function pigeon(x, y, s, flip = 1) {
  return group({ transform: `scale(${flip} 1) translate(${flip === 1 ? 0 : -x * 2} 0)` },
    ellipse(x, y, s, s * 0.62, '#9AA3B2', { stroke: C.ink, 'stroke-width': 1.2 }) +
    circle(x + s * 0.8, y - s * 0.5, s * 0.4, '#8792A3', { stroke: C.ink, 'stroke-width': 1.2 }) +
    polygon(`${x + s * 1.14},${y - s * 0.52} ${x + s * 1.44},${y - s * 0.44} ${x + s * 1.14},${y - s * 0.32}`, C.yellow) +
    circle(x + s * 0.9, y - s * 0.58, s * 0.08, C.ink) +
    path(`M${x - s * 0.5} ${y - s * 0.2} q${-s * 0.5} ${-s * 0.3} ${-s * 0.7} ${s * 0.1}`, 'none', { stroke: '#7A8494', 'stroke-width': s * 0.22 }) +
    line(x, y + s * 0.5, x, y + s * 0.9, '#C08A4E', { 'stroke-width': 1.6 }) +
    line(x + s * 0.4, y + s * 0.5, x + s * 0.4, y + s * 0.9, '#C08A4E', { 'stroke-width': 1.6 }));
}

export default {
  id: 'S7',
  number: 7,
  name: 'The Underground Station',
  place: 'platform six, after hours',
  time: 210,
  ambience: 'subway',
  palette: [C.tile, C.cream, C.yellow, C.train],
  owner: 'a station master who knew every timetable by heart',
  card: [
    'The mirror waited at the end of a platform where the last train was always twelve minutes away.',
    'The station master polished it every morning and told it the day’s delays, as if it might pass them on.',
    'Some nights a busker played to nobody, and the pigeons applauded with their feet.',
  ],
  doodle: { x: 0.05, y: 0.86, lore: 'Jahil has drawn himself as a graffiti tag on a tile: a crooked grin and the words “I WAS HERE” in handwriting no one can read.' },

  build() {
    const p = [];
    // wall of teal tiles with grout lines
    p.push(rect(0, 0, 760, 600, C.grout));
    p.push(pattern('s7-tiles', 48, 34,
      rect(0, 0, 48, 34, C.grout) +
      rect(2, 2, 44, 30, C.tile, { rx: 3 }) +
      rect(4, 4, 40, 8, C.tileLight, { rx: 2, opacity: 0.5 })));
    p.push(rect(0, 0, 760, 330, 'url(#s7-tiles)'));
    p.push(rect(0, 322, 760, 16, C.tileDark));
    p.push(rect(0, 328, 760, 4, C.cream, { opacity: 0.5 }));

    // ceiling and its hanging lamps (one disappears: K03)
    p.push(rect(0, 0, 760, 22, '#142B2B'));
    const lamp = (x) => group({},
      line(x, 22, x, 82, C.ink, { 'stroke-width': 2 }) +
      path(`M${x - 22} 82 h44 l8 14 h-60 Z`, C.steelDark, { stroke: C.ink, 'stroke-width': 1.5 }) +
      ellipse(x, 100, 16, 5, C.lamp) +
      circle(x, 100, 22, C.lamp, { opacity: 0.12 }));
    p.push(lamp(60) + lamp(180) + lamp(300));
    p.push(group({ id: 's7-lamp4' }, lamp(410)));

    // pillars, tiled with a painted band
    for (const x of [20, 218, 428, 664]) {
      p.push(rect(x, 0, 30, 330, C.tileDark, { stroke: C.ink, 'stroke-width': 1.4 }));
      p.push(rect(x + 4, 0, 22, 330, C.tile, { opacity: 0.8 }));
      p.push(rect(x - 3, 300, 36, 22, C.steelDark, { stroke: C.ink, 'stroke-width': 1.2 }));
    }

    // route board, top-left: LIN 4 becomes LIN 6 (K01)
    p.push(rect(44, 44, 140, 58, '#10201F', { rx: 4, stroke: C.steel, 'stroke-width': 2.5 }));
    p.push(text(56, 64, 'PLATFORM 6 · NORTH', { fill: C.cream, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 9, 'letter-spacing': 1 }));
    p.push(group({ id: 's7-lin-4' }, text(56, 90, 'LIN 4', { fill: C.yellow, 'font-family': 'Consolas, monospace', 'font-size': 22, 'font-weight': 'bold', 'letter-spacing': 2 })));
    p.push(group({ id: 's7-lin-6', style: 'display:none' }, text(56, 90, 'LIN 6', { fill: C.yellow, 'font-family': 'Consolas, monospace', 'font-size': 22, 'font-weight': 'bold', 'letter-spacing': 2 })));
    p.push(rect(156, 72, 20, 20, C.yellow, { rx: 2, opacity: 0.9 }) + text(166, 87, '6', { fill: C.ink, 'font-family': 'Consolas, monospace', 'font-size': 14, 'text-anchor': 'middle', 'font-weight': 'bold' }));

    // station clock at 10:10, then 03:40 (K02)
    p.push(circle(200, 90, 36, C.cream, { stroke: C.steelDark, 'stroke-width': 5 }));
    p.push(circle(200, 90, 30, C.cream, { stroke: C.ink, 'stroke-width': 1.2 }));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      p.push(circle(200 + Math.sin(a) * 24, 90 - Math.cos(a) * 24, i % 3 === 0 ? 2.2 : 1.1, C.ink));
    }
    p.push(group({ id: 's7-clock-a' },
      line(200, 90, 200, 68, C.ink, { 'stroke-width': 3.2, 'stroke-linecap': 'round' }) +
      line(200, 90, 218, 90, C.ink, { 'stroke-width': 2.4, 'stroke-linecap': 'round' })));
    p.push(group({ id: 's7-clock-b', style: 'display:none' },
      line(200, 90, 200, 108, C.ink, { 'stroke-width': 3.2, 'stroke-linecap': 'round' }) +
      line(200, 90, 178, 104, C.ink, { 'stroke-width': 2.4, 'stroke-linecap': 'round' })));
    p.push(circle(200, 90, 3, C.red));
    p.push(line(200, 54, 200, 44, C.steelDark, { 'stroke-width': 3 }));

    // the train, right: carriage body, windows, stripe, number plate (K04), door (K05)
    p.push(rect(462, 84, 298, 306, C.train, { rx: 8, stroke: C.ink, 'stroke-width': 2.5 }));
    p.push(rect(462, 84, 298, 22, C.trainDark, { rx: 8 }));
    p.push(rect(462, 120, 298, 10, C.yellow, { opacity: 0.9 }));
    p.push(rect(462, 300, 298, 12, C.trainDark));
    p.push(rect(470, 370, 290, 20, C.steelDark, { rx: 3 }));
    // windows along the carriage
    for (const x of [478, 520, 700]) {
      p.push(rect(x, 140, 34, 54, C.trainWindow, { rx: 5, stroke: C.ink, 'stroke-width': 1.8 }));
      p.push(rect(x + 4, 144, 10, 46, C.trainLight, { opacity: 0.25, rx: 3 }));
    }
    // number plate: 07 -> 01 (K04)
    p.push(rect(548, 96, 50, 22, C.cream, { rx: 3, stroke: C.ink, 'stroke-width': 1.5 }));
    p.push(group({ id: 's7-num-07' }, text(573, 113, '07', { fill: C.ink, 'font-family': 'Consolas, monospace', 'font-size': 16, 'text-anchor': 'middle', 'font-weight': 'bold' })));
    p.push(group({ id: 's7-num-01', style: 'display:none' }, text(573, 113, '01', { fill: C.ink, 'font-family': 'Consolas, monospace', 'font-size': 16, 'text-anchor': 'middle', 'font-weight': 'bold' })));

    // the sliding door: open (left) with a lit interior, closed (right) (K05)
    p.push(group({ id: 's7-door-a' },
      rect(596, 168, 88, 172, '#0E2026', { rx: 4, stroke: C.ink, 'stroke-width': 2 }) +
      rect(604, 176, 30, 74, C.trainLight, { opacity: 0.18, rx: 3 }) +
      rect(648, 176, 28, 74, C.trainLight, { opacity: 0.18, rx: 3 }) +
      rect(608, 258, 64, 12, C.steel, { rx: 2 }) +
      rect(610, 280, 60, 8, C.steelDark, { rx: 2 }) +
      path('M620 330 l0 -20 M660 330 l0 -20', 'none', { stroke: C.yellow, 'stroke-width': 3 })));
    p.push(group({ id: 's7-door-b', style: 'display:none' },
      rect(596, 168, 88, 172, C.trainDark, { rx: 4, stroke: C.ink, 'stroke-width': 2 }) +
      rect(600, 172, 40, 164, C.train, { rx: 3, stroke: C.ink, 'stroke-width': 1.2 }) +
      rect(640, 172, 40, 164, C.train, { rx: 3, stroke: C.ink, 'stroke-width': 1.2 }) +
      line(620, 172, 620, 336, C.ink, { 'stroke-width': 2 }) +
      rect(606, 210, 28, 44, C.trainWindow, { rx: 3 }) + rect(646, 210, 28, 44, C.trainWindow, { rx: 3 }) +
      circle(616, 280, 3, C.yellow) + circle(664, 280, 3, C.yellow)));

    // platform floor with big tiles; one tile is the odd one (K11)
    p.push(rect(0, 338, 760, 262, C.floor));
    p.push(pattern('s7-floor', 76, 52,
      rect(0, 0, 76, 52, C.floorDark) + rect(2, 2, 72, 48, C.floor)));
    p.push(rect(0, 338, 760, 262, 'url(#s7-floor)'));
    p.push(rect(0, 338, 760, 8, C.steelDark));
    p.push(rect(0, 380, 760, 3, C.cream, { opacity: 0.18 }));

    // the yellow platform edge and its sign (K12)
    p.push(rect(0, 548, 760, 16, C.yellow));
    p.push(rect(0, 564, 760, 36, '#3A332E'));
    p.push(group({ id: 's7-mind-sign' },
      rect(404, 528, 128, 26, C.yellow, { rx: 3, stroke: C.ink, 'stroke-width': 1.5 }) +
      text(468, 546, 'MIND THE GAP', { fill: C.ink, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 11, 'text-anchor': 'middle', 'font-weight': 'bold', 'letter-spacing': 1 })));

    // bench, centre-left, with newspaper (K06) and pigeons (K07)
    p.push(rect(120, 356, 180, 14, '#8A5A34', { rx: 3, stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(rect(120, 330, 180, 12, '#8A5A34', { rx: 3, stroke: C.ink, 'stroke-width': 1.6, opacity: 0.9 }));
    p.push(rect(132, 370, 10, 46, C.steelDark) + rect(278, 370, 10, 46, C.steelDark));
    p.push(rect(132, 310, 8, 22, C.steelDark) + rect(280, 310, 8, 22, C.steelDark));
    p.push(group({ id: 's7-paper' },
      polygon('148 356 196 352 200 366 152 370', C.cream, { stroke: C.ink, 'stroke-width': 1 }) +
      line(156, 360, 188, 358, C.steelDark, { 'stroke-width': 1.2 }) + line(156, 364, 182, 362, C.steelDark, { 'stroke-width': 1.2 })));
    p.push(group({ id: 's7-pigeon-2' }, pigeon(248, 342, 11, 1)));

    // busker, coat and cap, with a hat on the floor (K08)
    p.push(ellipse(58, 500, 26, 6, '#2A241E', { opacity: 0.5 }));
    p.push(path('M44 388 q-14 50 -8 96 l40 0 q8 -48 -6 -96 Z', '#5A3A6B', { stroke: C.ink, 'stroke-width': 2 }));
    p.push(circle(58, 372, 20, '#E0B48A', { stroke: C.ink, 'stroke-width': 2 }));
    p.push(path('M38 366 q20 -22 40 0 l-4 -10 q-16 -12 -32 0 Z', '#3A2A1A', { stroke: C.ink, 'stroke-width': 1.5 }));
    p.push(circle(52, 372, 2, C.ink) + circle(64, 372, 2, C.ink));
    p.push(path('M52 380 q6 4 12 0', 'none', { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(rect(34, 420, 10, 34, '#5A3A6B') + rect(72, 420, 10, 34, '#5A3A6B'));
    p.push(ellipse(92, 446, 20, 9, '#5A3A6B', { stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(line(104, 442, 120, 420, C.ink, { 'stroke-width': 2 }));
    p.push(rect(112, 400, 12, 24, '#8A5A34', { rx: 2, stroke: C.ink, 'stroke-width': 1.2 }));
    // the hat: coins, then empty
    p.push(group({ id: 's7-hat-a' },
      ellipse(110, 478, 24, 9, '#3A2A1A', { stroke: C.ink, 'stroke-width': 1.5 }) +
      rect(96, 462, 28, 16, '#3A2A1A', { rx: 8, stroke: C.ink, 'stroke-width': 1.5 }) +
      circle(104, 470, 3, C.yellow) + circle(112, 469, 3, C.yellow) + circle(108, 475, 2.5, C.yellow) + circle(118, 473, 2.5, C.yellow)));
    p.push(group({ id: 's7-hat-b', style: 'display:none' },
      ellipse(110, 478, 24, 9, '#3A2A1A', { stroke: C.ink, 'stroke-width': 1.5 }) +
      rect(96, 462, 28, 16, '#3A2A1A', { rx: 8, stroke: C.ink, 'stroke-width': 1.5 })));

    // ticket machine, screen green then red (K09)
    p.push(rect(340, 330, 58, 116, C.steel, { rx: 5, stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(346, 338, 46, 30, '#10201F', { rx: 3, stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(group({ id: 's7-screen-green' }, rect(350, 342, 38, 22, C.green, { rx: 2, opacity: 0.85 }) + text(369, 357, 'OK', { fill: C.ink, 'font-family': 'Consolas, monospace', 'font-size': 12, 'text-anchor': 'middle' })));
    p.push(group({ id: 's7-screen-red', style: 'display:none' }, rect(350, 342, 38, 22, C.red, { rx: 2, opacity: 0.85 }) + text(369, 357, '!', { fill: C.ink, 'font-family': 'Consolas, monospace', 'font-size': 13, 'text-anchor': 'middle' })));
    p.push(rect(350, 378, 38, 8, C.ink, { rx: 2 }) + rect(350, 394, 38, 24, C.steelDark, { rx: 2 }));
    for (let i = 0; i < 3; i++) p.push(circle(358 + i * 12, 406, 3, C.cream));
    p.push(rect(350, 428, 38, 6, C.ink, { rx: 2 }));

    // litter bin, lid open then closed (K10)
    p.push(rect(408, 414, 52, 66, '#4E7C5A', { rx: 4, stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(412, 430, 44, 4, '#2E5A3E') + rect(412, 446, 44, 4, '#2E5A3E') + rect(412, 462, 44, 4, '#2E5A3E'));
    p.push(group({ id: 's7-bin-open' }, path('M404 414 q6 -24 60 -14 l-4 14 Z', '#3E6A4A', { stroke: C.ink, 'stroke-width': 1.8 }) + ellipse(434, 412, 28, 5, '#243F2E')));
    p.push(group({ id: 's7-bin-shut', style: 'display:none' }, rect(404, 406, 60, 10, '#3E6A4A', { rx: 3, stroke: C.ink, 'stroke-width': 1.6 })));

    // a stack of crates and a mop by the pillar
    p.push(rect(470, 430, 44, 30, '#8A5A34', { stroke: C.ink, 'stroke-width': 1.4 }) + rect(476, 436, 32, 3, C.ink, { opacity: 0.4 }));
    p.push(rect(474, 460, 36, 24, '#8A5A34', { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(line(526, 410, 536, 486, C.wood, { 'stroke-width': 4 }));
    p.push(path('M520 480 l24 -4 l4 16 l-28 4 Z', '#B9A06A', { stroke: C.ink, 'stroke-width': 1.2 }));

    // the odd floor tile, one shade off its neighbours (K11)
    p.push(rect(162, 490, 72, 48, C.floorDark, { id: 's7-floor-tile' }));

    // ceiling wires and a hanging "EXIT" sign
    p.push(path('M0 14 q120 30 240 6 q140 -26 260 8', 'none', { stroke: '#0E1A1A', 'stroke-width': 3 }));
    p.push(rect(640, 44, 76, 26, '#1E5A3A', { rx: 3, stroke: C.ink, 'stroke-width': 1.5 }));
    p.push(text(678, 62, 'EXIT', { fill: '#B8F0C8', 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 12, 'text-anchor': 'middle', 'letter-spacing': 2 }));
    p.push(line(660, 22, 660, 44, C.ink, { 'stroke-width': 1.6 }) + line(696, 22, 696, 44, C.ink, { 'stroke-width': 1.6 }));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;p.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.tile,C.yellow,C.cream,C.train][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      p.push(rect(sx,150,140,10,[C.tile,C.yellow,C.cream,C.train][0],{rx:3,opacity:.95}));
      p.push(rect(sx,262,140,10,[C.tile,C.yellow,C.cream,C.train][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        p.push(rect(x,112,20,38,[C.tile,C.yellow,C.cream,C.train][i%4],{rx:3}));
        p.push(circle(x+10,104,9,[C.tile,C.yellow,C.cream,C.train][(i+1)%4]));
        p.push(rect(x,224,20,38,[C.tile,C.yellow,C.cream,C.train][(i+2)%4],{rx:3}));
        p.push(circle(x+10,216,9,[C.tile,C.yellow,C.cream,C.train][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      p.push(ellipse(x,y,17,7,[C.tile,C.yellow,C.cream,C.train][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      p.push(rect(x-52,y-26,104,52,[C.tile,C.yellow,C.cream,C.train][3],{rx:7,opacity:.92}));
      p.push(rect(x-52,y-26,104,14,[C.tile,C.yellow,C.cream,C.train][0],{rx:7}));
      p.push(circle(x-26,y+8,10,[C.tile,C.yellow,C.cream,C.train][1]));p.push(circle(x+2,y+8,10,[C.tile,C.yellow,C.cream,C.train][2]));p.push(circle(x+30,y+8,10,[C.tile,C.yellow,C.cream,C.train][0]));}
    p.push(rect(300,8,160,30,[C.tile,C.yellow,C.cream,C.train][3],{rx:15,opacity:.95}));
    p.push(text(380,29,'PLATFORM',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;p.push(circle(x,492+((i%2)*12),6,[C.tile,C.yellow,C.cream,C.train][i%4],{opacity:.9}));}

    return p.join('');
  },

  diffs: [
    { id: 'S7-K01', kind: 'CONTENT', x: 0.13, y: 0.145, title: 'the route board', note: 'The board reads LIN 6 instead of LIN 4.', patch: [{ sel: '#s7-lin-4', attr: 'style', to: 'display:none' }, { sel: '#s7-lin-6', attr: 'style', to: 'display:inline' }] },
    { id: 'S7-K02', kind: 'CONTENT', x: 0.263, y: 0.15, title: 'the station clock', note: 'The clock jumped from 10:10 to 03:40.', patch: [{ sel: '#s7-clock-a', attr: 'style', to: 'display:none' }, { sel: '#s7-clock-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S7-K03', kind: 'CONTENT', x: 0.54, y: 0.183, title: 'the ceiling lamps', note: 'Four lamps became three: the last one is gone.', patch: [{ sel: '#s7-lamp4', attr: 'style', to: 'display:none' }] },
    { id: 'S7-K04', kind: 'CONTENT', x: 0.754, y: 0.183, title: 'the carriage number', note: 'The plate on the train changed from 07 to 01.', patch: [{ sel: '#s7-num-07', attr: 'style', to: 'display:none' }, { sel: '#s7-num-01', attr: 'style', to: 'display:inline' }] },
    { id: 'S7-K05', kind: 'SHAPE', x: 0.842, y: 0.45, title: 'the train door', note: 'The open door is now shut tight.', patch: [{ sel: '#s7-door-a', attr: 'style', to: 'display:none' }, { sel: '#s7-door-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S7-K06', kind: 'MISSING', x: 0.197, y: 0.617, title: 'the newspaper', note: 'The folded newspaper on the bench is gone.', patch: [{ sel: '#s7-paper', attr: 'style', to: 'display:none' }] },
    { id: 'S7-K07', kind: 'CONTENT', x: 0.33, y: 0.60, title: 'the pigeons', note: 'Two pigeons became one.', patch: [{ sel: '#s7-pigeon-2', attr: 'style', to: 'display:none' }] },
    { id: 'S7-K08', kind: 'CONTENT', x: 0.145, y: 0.783, title: 'the busker’s hat', note: 'The coins in the hat are gone.', patch: [{ sel: '#s7-hat-a', attr: 'style', to: 'display:none' }, { sel: '#s7-hat-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S7-K09', kind: 'COLOR', x: 0.486, y: 0.595, title: 'the ticket screen', note: 'The screen turned from green to red.', patch: [{ sel: '#s7-screen-green', attr: 'style', to: 'display:none' }, { sel: '#s7-screen-red', attr: 'style', to: 'display:inline' }] },
    { id: 'S7-K10', kind: 'SHAPE', x: 0.571, y: 0.74, title: 'the litter bin', note: 'The bin lid, open on the left, is closed.', patch: [{ sel: '#s7-bin-open', attr: 'style', to: 'display:none' }, { sel: '#s7-bin-shut', attr: 'style', to: 'display:inline' }] },
    { id: 'S7-K11', kind: 'COLOR', x: 0.26, y: 0.857, title: 'a floor tile', note: 'One darker tile now matches the rest of the floor.', patch: [{ sel: '#s7-floor-tile', attr: 'fill', to: C.floor }] },
    { id: 'S7-K12', kind: 'MISSING', x: 0.616, y: 0.885, title: 'the gap sign', note: 'The “MIND THE GAP” sign has vanished.', patch: [{ sel: '#s7-mind-sign', attr: 'style', to: 'display:none' }] },
  ],
};
