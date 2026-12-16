// World 10 · The Old Space Station -- the last mirror: a cockpit that has been
// orbiting for a very long time, a ringed planet in the window, and floating things
// that have forgotten which way is down.
import {
  rect, circle, ellipse, line, path, polygon, text, group, star, pattern, prng,
} from '../props.js';

const C = {
  space: '#0B1022',
  spaceDeep: '#060A16',
  spaceHigh: '#151C3A',
  orange: '#E8843C',
  orangeDark: '#B45E24',
  cream: '#D9D2C3',
  creamDark: '#B0A894',
  cyan: '#63D6D0',
  cyanDark: '#2E8A86',
  planet: '#7A5FA8',
  planetDark: '#5A4286',
  ring: '#D9A441',
  panel: '#1E2438',
  panelLight: '#2C3450',
  metal: '#6E7890',
  metalDark: '#444C60',
  red: '#E4572E',
  yellow: '#F2C230',
  green: '#58C27D',
  white: '#F3F0E8',
  ink: '#05070E',
};

/** The ringed planet, with one ring or two. */
function planet(cx, cy, r, rings) {
  return group({},
    ellipse(cx, cy, r * 1.9, r * 0.5, 'none', { stroke: C.ring, 'stroke-width': r * 0.13, transform: `rotate(-14 ${cx} ${cy})`, opacity: 0.9 }) +
    (rings >= 2 ? ellipse(cx, cy, r * 2.2, r * 0.62, 'none', { stroke: '#F0C878', 'stroke-width': r * 0.07, transform: `rotate(-14 ${cx} ${cy})`, opacity: 0.75 }) : '') +
    circle(cx, cy, r, C.planet, { stroke: C.ink, 'stroke-width': 2 }) +
    path(`M${cx - r} ${cy - r * 0.1} q${r} ${r * 0.4} ${r * 2} 0`, 'none', { stroke: C.planetDark, 'stroke-width': r * 0.2, opacity: 0.8 }) +
    path(`M${cx - r * 0.9} ${cy + r * 0.3} q${r * 0.8} ${r * 0.24} ${r * 1.7} -0.1`, 'none', { stroke: C.planetDark, 'stroke-width': r * 0.14, opacity: 0.6 }) +
    ellipse(cx - r * 0.3, cy - r * 0.32, r * 0.34, r * 0.16, '#9A82C8', { opacity: 0.55 }));
}

/** The floating mug with coffee, or empty. */
function mug(cx, cy, s, full) {
  return group({},
    path(`M${cx - s} ${cy - s * 0.5} L${cx - s * 0.8} ${cy + s * 0.6} L${cx + s * 0.8} ${cy + s * 0.6} L${cx + s} ${cy - s * 0.5} Z`, C.cream, { stroke: C.ink, 'stroke-width': 1.6 }) +
    ellipse(cx, cy - s * 0.5, s, s * 0.24, full ? '#6B4226' : C.creamDark, { stroke: C.ink, 'stroke-width': 1.4 }) +
    path(`M${cx + s * 0.9} ${cy - s * 0.24} q${s * 0.7} ${s * 0.06} ${s * 0.4} ${s * 0.5} q-${s * 0.2} ${s * 0.24} -${s * 0.4} ${s * 0.18}`, 'none', { stroke: C.cream, 'stroke-width': s * 0.22 }) +
    rect(cx - s * 0.74, cy - s * 0.42, s * 1.4, s * 0.2, C.orange, { opacity: 0.85 }) +
    (full ? path(`M${cx - s * 0.4} ${cy - s * 0.8} q${s * 0.2} -${s * 0.4} 0 -${s * 0.6}`, 'none', { stroke: C.white, 'stroke-width': 1.4, opacity: 0.4 }) : ''));
}

/** The little service robot arm, fingers a parameter. */
function robotArm(x, y, s, fingers) {
  const tips = [];
  for (let i = 0; i < fingers; i++) {
    const a = -0.9 + i * 0.55;
    tips.push(path(`M${x} ${y} l${Math.cos(a) * s * 0.9} ${Math.sin(a) * s * 0.9}`, 'none', { stroke: C.metal, 'stroke-width': s * 0.16, 'stroke-linecap': 'round' }));
  }
  return group({},
    rect(x - s * 0.3, y - s * 0.2, s * 0.6, s * 0.5, C.metal, { rx: s * 0.12, stroke: C.ink, 'stroke-width': 1.4 }) +
    tips.join('') +
    circle(x, y, s * 0.12, C.cyan));
}

export default {
  id: 'S10',
  number: 10,
  name: 'The Old Space Station',
  place: 'the last cockpit, still orbiting',
  time: 240,
  ambience: 'space',
  palette: [C.space, C.orange, C.cyan, C.planet],
  owner: 'an astronaut who kept a mirror in her helmet locker',
  card: [
    'This mirror spent forty years strapped to the wall of an old station, turning slowly with it.',
    'The astronaut who owned it said the mirror was the only crew member who never complained.',
    'She left a note in the locker: “If you are reading this, the coffee is yours. Mind the screws.”',
  ],
  doodle: { x: 0.05, y: 0.92, lore: 'Jahil has drawn himself in the condensation of the window: a grin, two horns, and a small arrow labelled “SPIRIT (HA).”' },

  build() {
    const p = [];
    const rnd = prng(1010);
    // cabin walls
    p.push(rect(0, 0, 760, 600, C.panel));
    p.push(pattern('s10-rivets', 44, 44, circle(8, 8, 1.6, C.metalDark, { opacity: 0.8 }) + rect(0, 0, 44, 1, C.ink, { opacity: 0.3 })));
    p.push(rect(0, 0, 760, 600, 'url(#s10-rivets)', { opacity: 0.5 }));
    p.push(rect(0, 0, 760, 30, C.ink, { opacity: 0.6 }));

    // the great window, with space beyond
    p.push(rect(36, 34, 688, 300, C.metalDark, { rx: 18, stroke: C.ink, 'stroke-width': 3 }));
    p.push(rect(48, 46, 664, 276, C.space, { rx: 12 }));
    p.push(rect(48, 46, 664, 276, C.spaceHigh, { rx: 12, opacity: 0.35 }));
    for (let i = 0; i < 90; i++) {
      const x = 54 + rnd() * 652;
      const y = 50 + rnd() * 268;
      p.push(circle(x, y, 0.6 + rnd() * 1.5, C.white, { opacity: 0.3 + rnd() * 0.65 }));
    }
    p.push(path('M48 260 Q300 300 712 220', 'none', { stroke: '#2A3560', 'stroke-width': 46, opacity: 0.22 }));

    // the ringed planet, one ring then two (K01)
    p.push(group({ id: 's10-planet-a' }, planet(160, 150, 62, 1)));
    p.push(group({ id: 's10-planet-b', style: 'display:none' }, planet(160, 150, 62, 2)));

    // a cluster of stars: five, then seven (K02)
    const starCluster = (extra) => [[236, 70], [258, 92], [280, 64], [246, 108], [292, 96]]
      .map(([x, y], i) => star(x, y, i % 2 ? 2 : 3, C.white, { opacity: 0.9 })).join('') +
      (extra ? star(300, 74, 2.4, C.white, { opacity: 0.9 }) + star(226, 96, 1.8, C.white, { opacity: 0.9 }) : '');
    p.push(group({ id: 's10-stars-a' }, starCluster(false)));
    p.push(group({ id: 's10-stars-b', style: 'display:none' }, starCluster(true)));

    // the little moon, gone in the reflection (K03)
    p.push(group({ id: 's10-moon' },
      circle(410, 96, 18, '#C8C2B4') + circle(404, 90, 5, '#A8A294') + circle(416, 104, 3, '#A8A294')));

    // window bolts: three along the top, then two (K04)
    for (const x of [200, 380, 560]) p.push(circle(x, 40, 5, C.metal, { id: x === 560 ? 's10-bolt-3' : undefined, stroke: C.ink, 'stroke-width': 1.2 }));
    for (const x of [200, 380, 560]) p.push(circle(x, 328, 5, C.metal, { stroke: C.ink, 'stroke-width': 1.2 }));
    for (const y of [120, 220]) p.push(circle(40, y, 5, C.metal, { stroke: C.ink, 'stroke-width': 1.2 }));
    for (const y of [120, 220]) p.push(circle(720, y, 5, C.metal, { stroke: C.ink, 'stroke-width': 1.2 }));
    // window mullion
    p.push(rect(380, 46, 8, 276, C.metalDark));

    // warning light, top-right: yellow, then red (K05)
    p.push(rect(664, 112, 44, 34, C.panelLight, { rx: 4, stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(ellipse(686, 128, 12, 9, C.yellow, { id: 's10-warning', stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(ellipse(686, 128, 24, 16, C.yellow, { id: 's10-warning-glow', opacity: 0.16, class: 'anim-flicker' }));

    // hanging cables from the ceiling: one curved, one straight (K07)
    p.push(group({ id: 's10-cable-a' },
      path('M250 30 q-40 30 -20 70 q20 36 -8 64', 'none', { stroke: C.metalDark, 'stroke-width': 5, 'stroke-linecap': 'round' }) +
      path('M214 164 l-8 10 l12 2', 'none', { stroke: C.metal, 'stroke-width': 4 })));
    p.push(group({ id: 's10-cable-b', style: 'display:none' },
      line(250, 30, 232, 168, C.metalDark, { 'stroke-width': 5, 'stroke-linecap': 'round' }) +
      path('M224 164 l8 12 l10 -4', 'none', { stroke: C.metal, 'stroke-width': 4 })));
    p.push(path('M560 30 q20 26 4 52', 'none', { stroke: C.metalDark, 'stroke-width': 4 }));

    // the floating mug: full, then empty (K08)
    p.push(group({ id: 's10-mug-a' }, mug(395, 252, 16, true)));
    p.push(group({ id: 's10-mug-b', style: 'display:none' }, mug(395, 252, 16, false)));
    p.push(ellipse(395, 276, 18, 4, C.ink, { opacity: 0.25 }));

    // the astronaut seat, with a belt fastened or loose (K09)
    p.push(rect(474, 350, 150, 160, C.panelLight, { rx: 10, stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(486, 362, 126, 60, C.metalDark, { rx: 8 }));
    p.push(rect(486, 430, 126, 60, C.metalDark, { rx: 8 }));
    p.push(rect(462, 338, 174, 18, C.metal, { rx: 6, stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(group({ id: 's10-belt-a' },
      path('M500 372 q50 20 100 0', 'none', { stroke: C.orange, 'stroke-width': 9, 'stroke-linecap': 'round' }) +
      path('M500 420 q50 -18 100 0', 'none', { stroke: C.orange, 'stroke-width': 9, 'stroke-linecap': 'round' }) +
      rect(544, 384, 14, 14, C.yellow, { rx: 3, stroke: C.ink, 'stroke-width': 1.2 })));
    p.push(group({ id: 's10-belt-b', style: 'display:none' },
      path('M500 372 q20 40 -6 86', 'none', { stroke: C.orange, 'stroke-width': 9, 'stroke-linecap': 'round' }) +
      path('M600 372 q-20 40 6 86', 'none', { stroke: C.orange, 'stroke-width': 9, 'stroke-linecap': 'round' }) +
      rect(494, 456, 14, 14, C.yellow, { rx: 3, stroke: C.ink, 'stroke-width': 1.2 })));

    // helmet on its hook: bright visor, then dark (K10)
    p.push(line(680, 300, 680, 330, C.ink, { 'stroke-width': 2 }));
    p.push(circle(680, 366, 34, C.cream, { stroke: C.ink, 'stroke-width': 2.5 }));
    p.push(group({ id: 's10-visor-a' }, ellipse(680, 362, 24, 18, C.cyan, { opacity: 0.75, stroke: C.ink, 'stroke-width': 1.6 }) + ellipse(672, 356, 7, 4, C.white, { opacity: 0.6 })));
    p.push(group({ id: 's10-visor-b', style: 'display:none' }, ellipse(680, 362, 24, 18, '#0E2230', { stroke: C.ink, 'stroke-width': 1.6 }) + ellipse(672, 356, 7, 4, C.cyan, { opacity: 0.25 })));
    p.push(rect(656, 394, 48, 12, C.metal, { rx: 4, stroke: C.ink, 'stroke-width': 1.2 }));

    // the lower console
    p.push(rect(20, 404, 720, 176, C.panelLight, { rx: 10, stroke: C.ink, 'stroke-width': 2.5 }));
    p.push(rect(20, 404, 720, 14, C.metal, { rx: 4 }));
    p.push(rect(32, 420, 696, 8, C.ink, { opacity: 0.5 }));
    p.push(pattern('s10-scan', 8, 8, rect(0, 0, 4, 8, C.cyan, { opacity: 0.12 })));
    p.push(rect(32, 436, 240, 100, '#0A1A20', { rx: 4, stroke: C.metalDark, 'stroke-width': 2 }));
    p.push(rect(32, 436, 240, 100, 'url(#s10-scan)', { rx: 4 }));

    // star map on the screen, one dot gone (K11)
    p.push(text(42, 452, 'SECTOR 7 · STARCHART', { fill: C.cyan, 'font-family': 'Consolas, monospace', 'font-size': 8, 'letter-spacing': 1 }));
    p.push(circle(60, 470, 1.8, C.cyan) + circle(92, 486, 2.2, C.cyan) + circle(130, 472, 1.6, C.cyan) + circle(160, 500, 2.4, C.cyan) + circle(196, 478, 1.8, C.cyan) + circle(226, 508, 2, C.cyan));
    p.push(path('M60 470 L92 486 L130 472 M160 500 L226 508 M196 478 L226 508', 'none', { stroke: C.cyan, 'stroke-width': 0.8, opacity: 0.5, 'stroke-dasharray': '2 3' }));
    p.push(group({ id: 's10-map-dot' }, circle(248, 492, 2.2, C.cyan)));

    // button rows: one green button turns red (K06)
    const btn = (x, y, color, id) => circle(x, y, 7, color, id ? { id, stroke: C.ink, 'stroke-width': 1.2 } : { stroke: C.ink, 'stroke-width': 1.2 });
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 14; col++) {
        const colors = [C.cyan, C.orange, C.cream, C.cyanDark, C.orangeDark];
        const color = row === 1 && col === 3 ? C.green : colors[(row + col) % colors.length];
        p.push(btn(300 + col * 30, 452 + row * 30, color, row === 1 && col === 3 ? 's10-button' : null));
      }
    }
    // levers and sliders
    for (let i = 0; i < 5; i++) {
      p.push(rect(296 + i * 60, 540, 12, 26, C.metalDark, { rx: 3 }));
      p.push(circle(302 + i * 60, 536 + (i % 3) * 6, 6, C.orange, { stroke: C.ink, 'stroke-width': 1 }));
    }
    for (let i = 0; i < 3; i++) p.push(rect(620 + i * 34, 446, 20, 60, C.ink, { rx: 3 }) + rect(626 + i * 34, 452 + (i * 14), 8, 20, i === 1 ? C.red : C.green, { rx: 2 }));

    // the robot arm on the console, three fingers then two (K13)
    p.push(group({ id: 's10-robot-a' }, robotArm(470, 380, 30, 3)));
    p.push(group({ id: 's10-robot-b', style: 'display:none' }, robotArm(470, 380, 30, 2)));
    p.push(rect(452, 396, 36, 10, C.metalDark, { rx: 3, stroke: C.ink, 'stroke-width': 1.2 }));

    // floating screws: two, then three (K12)
    p.push(ellipse(304, 406, 8, 3, C.metal, { transform: 'rotate(-18 304 406)' }) + ellipse(330, 390, 7, 2.6, C.metal, { transform: 'rotate(22 330 390)' }));
    p.push(group({ id: 's10-screw-3', style: 'display:none' }, ellipse(350, 410, 7.5, 2.8, C.metal, { transform: 'rotate(-8 350 410)' })));

    // the wrench on the floor, gone in the reflection (K14)
    p.push(group({ id: 's10-wrench' },
      path('M600 566 q18 -14 40 -2 l-6 12 q-16 -8 -26 2 Z', C.metal, { stroke: C.ink, 'stroke-width': 1.4 }) +
      circle(596, 570, 9, 'none', { stroke: C.metal, 'stroke-width': 5 }) +
      circle(646, 562, 8, 'none', { stroke: C.metal, 'stroke-width': 5 })));

    // pipes and a gauge along the lower wall
    p.push(path('M0 392 H760', 'none', { stroke: C.metalDark, 'stroke-width': 10 }));
    p.push(path('M0 392 H760', 'none', { stroke: C.metal, 'stroke-width': 4, opacity: 0.6 }));
    p.push(circle(60, 392, 16, C.cream, { stroke: C.ink, 'stroke-width': 2 }) + line(60, 392, 70, 380, C.red, { 'stroke-width': 2 }) + circle(60, 392, 3, C.ink));
    p.push(circle(700, 392, 16, C.cream, { stroke: C.ink, 'stroke-width': 2 }) + line(700, 392, 690, 382, C.red, { 'stroke-width': 2 }) + circle(700, 392, 3, C.ink));

    // a framed photo taped to the wall: the astronaut and the mirror
    p.push(rect(80, 240, 74, 60, C.cream, { rx: 2, transform: 'rotate(-4 117 270)', stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(circle(104, 262, 9, '#E0B48A', { transform: 'rotate(-4 117 270)' }) + rect(96, 270, 16, 18, C.orange, { transform: 'rotate(-4 117 270)' }));
    p.push(ellipse(132, 272, 10, 14, C.cyan, { opacity: 0.6, transform: 'rotate(-4 117 270)' }));
    p.push(text(90, 294, 'CREW: 2', { fill: C.ink, 'font-family': 'Consolas, monospace', 'font-size': 8 }));

    // drifting dust motes
    for (let i = 0; i < 12; i++) p.push(circle(rnd() * 760, 340 + rnd() * 60, 1.4, C.cream, { opacity: 0.25 }));


    // --- density pass: pipes, panels, crates, cables ---
    for(let i=0;i<90;i++){const x=(i*101)%752+4,y=(i*47)%290+6;p.push(circle(x,y,i%8===0?2.2:1.2,C.white,{opacity:.4+((i%5)*.13)}));}
    for(const y of [18,300]){p.push(rect(0,y,760,14,C.metalDark));for(let i=0;i<16;i++)p.push(circle(24+i*48,y+7,4,C.metal,{stroke:C.ink,'stroke-width':1}));}
    for(const x of [18,726]){p.push(rect(x,0,16,330,C.metalDark));for(let i=0;i<7;i++)p.push(circle(x+8,26+i*46,4,C.cyan,{opacity:.85}));}
    p.push(path('M40 330 q120 44 250 12 t300 -8 t150 22','none',{stroke:C.orange,'stroke-width':7,'stroke-linecap':'round',opacity:.9}));
    p.push(path('M30 356 q160 38 330 8 t370 4','none',{stroke:C.cyanDark,'stroke-width':6,'stroke-linecap':'round',opacity:.9}));
    for(const [x,y,w,col] of [[52,382,120,C.cyan],[196,382,96,C.green],[452,382,110,C.yellow],[586,382,124,C.orange]]){
      p.push(rect(x,y,w,64,C.panel,{rx:5,stroke:C.metal,'stroke-width':2}));
      for(let r=0;r<3;r++)p.push(rect(x+10,y+10+r*17,w-20-((r*23)%40),7,col,{opacity:.75,rx:2}));}
    for(const [x,y] of [[86,520],[196,536],[560,526],[664,514]]){
      p.push(rect(x,y,74,52,C.panelLight,{rx:4,stroke:C.metal,'stroke-width':2}));
      p.push(line(x,y+26,x+74,y+26,C.metalDark,{'stroke-width':3}));
      p.push(rect(x+24,y+8,26,12,C.orange,{rx:2}));}
    for(let i=0;i<24;i++){const x=28+((i*61)%706),y=470+((i*31)%108);p.push(circle(x,y,4,[C.cyan,C.green,C.yellow,C.red][i%4],{opacity:.95}));}
    p.push(rect(316,486,128,78,C.panel,{rx:6,stroke:C.cyan,'stroke-width':2}));
    p.push(text(380,512,'AIRLOCK 7',{fill:C.cyan,'font-family':'Consolas, monospace','font-size':13,'text-anchor':'middle'}));
    p.push(circle(380,540,15,'none',{stroke:C.yellow,'stroke-width':4}));
    for(let i=0;i<4;i++)p.push(line(380,525,380,555,C.yellow,{'stroke-width':3,transform:`rotate(${i*45} 380 540)`}));
    p.push(path('M120 120 q60 90 30 180 M640 90 q-50 110 -16 210','none',{stroke:C.metal,'stroke-width':5,opacity:.65}));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;p.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.cyan,C.orange,C.yellow,C.green][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      p.push(rect(sx,150,140,10,[C.cyan,C.orange,C.yellow,C.green][0],{rx:3,opacity:.95}));
      p.push(rect(sx,262,140,10,[C.cyan,C.orange,C.yellow,C.green][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        p.push(rect(x,112,20,38,[C.cyan,C.orange,C.yellow,C.green][i%4],{rx:3}));
        p.push(circle(x+10,104,9,[C.cyan,C.orange,C.yellow,C.green][(i+1)%4]));
        p.push(rect(x,224,20,38,[C.cyan,C.orange,C.yellow,C.green][(i+2)%4],{rx:3}));
        p.push(circle(x+10,216,9,[C.cyan,C.orange,C.yellow,C.green][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      p.push(ellipse(x,y,17,7,[C.cyan,C.orange,C.yellow,C.green][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      p.push(rect(x-52,y-26,104,52,[C.cyan,C.orange,C.yellow,C.green][3],{rx:7,opacity:.92}));
      p.push(rect(x-52,y-26,104,14,[C.cyan,C.orange,C.yellow,C.green][0],{rx:7}));
      p.push(circle(x-26,y+8,10,[C.cyan,C.orange,C.yellow,C.green][1]));p.push(circle(x+2,y+8,10,[C.cyan,C.orange,C.yellow,C.green][2]));p.push(circle(x+30,y+8,10,[C.cyan,C.orange,C.yellow,C.green][0]));}
    p.push(rect(300,8,160,30,[C.cyan,C.orange,C.yellow,C.green][3],{rx:15,opacity:.95}));
    p.push(text(380,29,'SECTOR 7',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;p.push(circle(x,492+((i%2)*12),6,[C.cyan,C.orange,C.yellow,C.green][i%4],{opacity:.9}));}

    return p.join('');
  },

  diffs: [
    { id: 'S10-K01', kind: 'CONTENT', x: 0.21, y: 0.25, title: 'the planet’s rings', note: 'One ring around the planet became two.', patch: [{ sel: '#s10-planet-a', attr: 'style', to: 'display:none' }, { sel: '#s10-planet-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S10-K02', kind: 'CONTENT', x: 0.34, y: 0.14, title: 'the star cluster', note: 'Five stars in the cluster became seven.', patch: [{ sel: '#s10-stars-a', attr: 'style', to: 'display:none' }, { sel: '#s10-stars-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S10-K03', kind: 'MISSING', x: 0.54, y: 0.16, title: 'the small moon', note: 'The little moon beside the planet is gone.', patch: [{ sel: '#s10-moon', attr: 'style', to: 'display:none' }] },
    { id: 'S10-K04', kind: 'CONTENT', x: 0.737, y: 0.067, title: 'the window bolts', note: 'Three bolts along the frame became two.', patch: [{ sel: '#s10-bolt-3', attr: 'style', to: 'display:none' }] },
    { id: 'S10-K05', kind: 'COLOR', x: 0.903, y: 0.213, title: 'the warning light', note: 'The warning light turned from yellow to red.', patch: [{ sel: '#s10-warning', attr: 'fill', to: C.red }] },
    { id: 'S10-K06', kind: 'COLOR', x: 0.486, y: 0.803, title: 'a console button', note: 'One green button is now red.', patch: [{ sel: '#s10-button', attr: 'fill', to: C.red }] },
    { id: 'S10-K07', kind: 'SHAPE', x: 0.303, y: 0.27, title: 'the hanging cable', note: 'The curled cable now hangs straight.', patch: [{ sel: '#s10-cable-a', attr: 'style', to: 'display:none' }, { sel: '#s10-cable-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S10-K08', kind: 'CONTENT', x: 0.52, y: 0.42, title: 'the floating mug', note: 'The mug was full of coffee; now it is empty.', patch: [{ sel: '#s10-mug-a', attr: 'style', to: 'display:none' }, { sel: '#s10-mug-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S10-K09', kind: 'SHAPE', x: 0.723, y: 0.68, title: 'the seat belt', note: 'The belt is no longer fastened across the seat.', patch: [{ sel: '#s10-belt-a', attr: 'style', to: 'display:none' }, { sel: '#s10-belt-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S10-K10', kind: 'COLOR', x: 0.895, y: 0.603, title: 'the helmet visor', note: 'The bright visor has gone dark.', patch: [{ sel: '#s10-visor-a', attr: 'style', to: 'display:none' }, { sel: '#s10-visor-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S10-K11', kind: 'MISSING', x: 0.326, y: 0.82, title: 'the star map', note: 'One dot has vanished from the star chart.', patch: [{ sel: '#s10-map-dot', attr: 'style', to: 'display:none' }] },
    { id: 'S10-K12', kind: 'CONTENT', x: 0.447, y: 0.677, title: 'the floating screws', note: 'Two screws became three.', patch: [{ sel: '#s10-screw-3', attr: 'style', to: 'display:inline' }] },
    { id: 'S10-K13', kind: 'CONTENT', x: 0.618, y: 0.633, title: 'the robot hand', note: 'Three fingers became two.', patch: [{ sel: '#s10-robot-a', attr: 'style', to: 'display:none' }, { sel: '#s10-robot-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S10-K14', kind: 'MISSING', x: 0.82, y: 0.94, title: 'the wrench', note: 'The wrench on the floor is gone.', patch: [{ sel: '#s10-wrench', attr: 'style', to: 'display:none' }] },
  ],
};
