// World 8 · Toy Factory -- a wooden toy works in daylight: conveyor, paint tap, gears,
// and shelves of bears, robots and cars that are almost, but not quite, identical twins.
import {
  rect, circle, ellipse, line, path, polygon, text, group, pattern, star, gear,
} from '../props.js';

const C = {
  wall: '#F4E7D0',
  wallStripe: '#EAD7B8',
  floor: '#E9DCC7',
  floorAlt: '#D8C6A8',
  red: '#D6403A',
  redDark: '#A82E2A',
  blue: '#2E6FB7',
  blueDark: '#1E4E86',
  yellow: '#F2C230',
  wood: '#C08A4E',
  woodDark: '#8A5A30',
  green: '#4E9E5A',
  belt: '#4A4440',
  beltLine: '#6E665E',
  machine: '#7A8A96',
  machineDark: '#55646E',
  ink: '#241A10',
  cream: '#FFF9EC',
  purple: '#8A5AB8',
};

/** A little teddy bear, eyes open or with one button eye. */
function teddy(x, y, s, color, oneEye = false) {
  return group({},
    circle(x - s * 0.55, y - s * 0.62, s * 0.28, color, { stroke: C.ink, 'stroke-width': 1.4 }) +
    circle(x + s * 0.55, y - s * 0.62, s * 0.28, color, { stroke: C.ink, 'stroke-width': 1.4 }) +
    ellipse(x, y, s * 0.62, s * 0.7, color, { stroke: C.ink, 'stroke-width': 1.5 }) +
    circle(x, y - s * 0.42, s * 0.45, color, { stroke: C.ink, 'stroke-width': 1.4 }) +
    ellipse(x, y - s * 0.24, s * 0.18, s * 0.13, C.cream) +
    circle(x, y - s * 0.28, s * 0.06, C.ink) +
    circle(x - s * 0.17, y - s * 0.5, s * 0.07, C.ink) +
    (oneEye ? '' : circle(x + s * 0.17, y - s * 0.5, s * 0.07, C.ink)) +
    ellipse(x - s * 0.3, y + s * 0.3, s * 0.2, s * 0.28, color, { transform: `rotate(-20 ${x - s * 0.3} ${y + s * 0.3})` }) +
    ellipse(x + s * 0.3, y + s * 0.3, s * 0.2, s * 0.28, color, { transform: `rotate(20 ${x + s * 0.3} ${y + s * 0.3})` }) +
    ellipse(x - s * 0.34, y + s * 0.7, s * 0.2, s * 0.14, color, { stroke: C.ink, 'stroke-width': 1.2 }) +
    ellipse(x + s * 0.34, y + s * 0.7, s * 0.2, s * 0.14, color, { stroke: C.ink, 'stroke-width': 1.2 }));
}

/** A tin robot, body colour a parameter. */
function robot(x, y, s, color) {
  return group({},
    rect(x - s * 0.4, y - s * 0.2, s * 0.8, s * 0.8, color, { rx: 4, stroke: C.ink, 'stroke-width': 1.6 }) +
    rect(x - s * 0.32, y - s * 0.8, s * 0.64, s * 0.52, color, { rx: 5, stroke: C.ink, 'stroke-width': 1.6 }) +
    circle(x - s * 0.15, y - s * 0.55, s * 0.09, C.cream) + circle(x + s * 0.15, y - s * 0.55, s * 0.09, C.cream) +
    circle(x - s * 0.15, y - s * 0.55, s * 0.04, C.ink) + circle(x + s * 0.15, y - s * 0.55, s * 0.04, C.ink) +
    rect(x - s * 0.24, y - s * 0.38, s * 0.48, s * 0.1, C.cream, { rx: 2 }) +
    rect(x - s * 0.56, y - s * 0.1, s * 0.16, s * 0.5, color, { rx: 3, stroke: C.ink, 'stroke-width': 1.4 }) +
    rect(x + s * 0.4, y - s * 0.1, s * 0.16, s * 0.5, color, { rx: 3, stroke: C.ink, 'stroke-width': 1.4 }) +
    rect(x - s * 0.28, y + s * 0.6, s * 0.22, s * 0.26, C.machineDark, { rx: 2 }) +
    rect(x + s * 0.06, y + s * 0.6, s * 0.22, s * 0.26, C.machineDark, { rx: 2 }) +
    line(x, y - s * 0.8, x, y - s * 1.02, C.ink, { 'stroke-width': 2 }) +
    circle(x, y - s * 1.06, s * 0.08, C.red) +
    circle(x, y + s * 0.2, s * 0.12, C.yellow) + circle(x, y + s * 0.2, s * 0.05, C.ink));
}

/** A toy car with a given number of wheels. */
function toyCar(x, y, s, color, wheels = 4) {
  return group({},
    path(`M${x - s} ${y} q0 -${s * 0.42} ${s * 0.4} -${s * 0.46} l${s * 0.3} -${s * 0.34} l${s * 0.7} 0 l${s * 0.34} ${s * 0.34} q${s * 0.38} 0.05 ${s * 0.38} ${s * 0.46} Z`, color, { stroke: C.ink, 'stroke-width': 1.6 }) +
    polygon(`${x - s * 0.42},${y - s * 0.48} ${x - s * 0.16},${y - s * 0.76} ${x + s * 0.26},${y - s * 0.76} ${x + s * 0.46},${y - s * 0.48}`, '#BFE3F2', { stroke: C.ink, 'stroke-width': 1.2 }) +
    circle(x - s * 0.56, y + s * 0.14, s * 0.2, C.ink) + circle(x - s * 0.56, y + s * 0.14, s * 0.09, C.cream) +
    circle(x + s * 0.58, y + s * 0.14, s * 0.2, C.ink) + circle(x + s * 0.58, y + s * 0.14, s * 0.09, C.cream) +
    (wheels >= 3 ? circle(x - s * 0.14, y + s * 0.16, s * 0.18, C.ink) + circle(x - s * 0.14, y + s * 0.16, s * 0.08, C.cream) : '') +
    (wheels >= 4 ? circle(x + s * 0.2, y + s * 0.16, s * 0.18, C.ink) + circle(x + s * 0.2, y + s * 0.16, s * 0.08, C.cream) : ''));
}

/** A rocking horse with an optional tail. */
function rockingHorse(x, y, s) {
  return group({},
    path(`M${x - s} ${y + s * 0.5} q${s * 0.5} ${-s * 0.3} ${s} 0 q${s * 0.5} ${s * 0.3} ${s} 0`, 'none', { stroke: C.woodDark, 'stroke-width': 4, 'stroke-linecap': 'round' }) +
    ellipse(x, y, s * 0.5, s * 0.34, C.wood, { stroke: C.ink, 'stroke-width': 1.4 }) +
    path(`M${x + s * 0.34} ${y - s * 0.14} q${s * 0.2} ${-s * 0.5} ${s * 0.34} ${-s * 0.5} q${s * 0.12} ${s * 0.1} ${s * 0.06} ${s * 0.28}`, 'none', { stroke: C.wood, 'stroke-width': s * 0.28, 'stroke-linecap': 'round' }) +
    circle(x + s * 0.7, y - s * 0.62, s * 0.04, C.ink) +
    line(x - s * 0.4, y + s * 0.2, x - s * 0.4, y + s * 0.48, C.woodDark, { 'stroke-width': 4 }) +
    line(x + s * 0.34, y + s * 0.2, x + s * 0.34, y + s * 0.46, C.woodDark, { 'stroke-width': 4 }) +
    rect(x - s * 0.28, y - s * 0.22, s * 0.34, s * 0.1, C.red, { rx: 2 }) +
    group({ id: 's8-horse-tail' }, path(`M${x - s * 0.5} ${y - s * 0.1} q${-s * 0.4} ${s * 0.2} ${-s * 0.34} ${s * 0.5}`, 'none', { stroke: C.woodDark, 'stroke-width': s * 0.14, 'stroke-linecap': 'round' })));
}

export default {
  id: 'S8',
  number: 8,
  name: 'The Toy Factory',
  place: 'the toy works',
  time: 225,
  ambience: 'factory',
  palette: [C.red, C.yellow, C.blue, C.green],
  owner: 'a toymaker whose toys were never quite the same twice',
  card: [
    'The mirror hung in the office of a toymaker who claimed every toy was one of a kind.',
    'The workers suspected the truth: the mirror was where the toys went to be argued about.',
    'On Fridays the conveyor ran backwards and everyone pretended not to notice.',
  ],
  doodle: { x: 0.86, y: 0.93, lore: 'Jahil has signed himself on the floor in paint: a smiley with a crack through one eye and a footprint next to it that is definitely his.' },

  build() {
    const p = [];
    // wall with candy stripes and a wainscot
    p.push(rect(0, 0, 760, 600, C.wall));
    p.push(pattern('s8-stripes', 40, 600, rect(0, 0, 20, 600, C.wallStripe)));
    p.push(rect(0, 0, 760, 340, 'url(#s8-stripes)'));
    p.push(rect(0, 320, 760, 22, C.wood));
    p.push(rect(0, 320, 760, 6, C.woodDark));
    // floor with wide planks
    p.push(rect(0, 342, 760, 258, C.floor));
    for (let i = 0; i < 10; i++) p.push(rect(0, 350 + i * 26, 760, 2, C.floorAlt, { opacity: 0.8 }));
    for (let i = 0; i < 9; i++) p.push(line(20 + i * 88, 342, 20 + i * 88, 600, C.floorAlt, { 'stroke-width': 2, opacity: 0.5 }));

    // hanging lanterns: two, then three (K04)
    const lampion = (x, color) => line(x, 0, x, 26, C.ink, { 'stroke-width': 1.6 }) +
      ellipse(x, 40, 12, 16, color, { stroke: C.ink, 'stroke-width': 1.4 }) +
      ellipse(x, 40, 5, 9, C.cream, { opacity: 0.5 }) +
      rect(x - 5, 54, 10, 4, C.woodDark, { rx: 1 });
    p.push(lampion(210, C.red) + lampion(250, C.yellow));
    p.push(group({ id: 's8-lantern3', style: 'display:none' }, lampion(170, C.blue)));

    // big gear, top-left, four teeth then five (K01)
    p.push(group({ id: 's8-gear-a' }, gear(90, 110, 50, 4, C.machine, { class: 'anim-slow-spin' })));
    p.push(group({ id: 's8-gear-b', style: 'display:none' }, gear(90, 110, 50, 5, C.machine, { class: 'anim-slow-spin' })));
    p.push(circle(90, 110, 8, C.machineDark));

    // a second small gear meshed in, and a drive shaft
    p.push(gear(146, 140, 26, 6, C.machineDark));
    p.push(line(90, 110, 90, 300, C.machineDark, { 'stroke-width': 6, opacity: 0.7 }));

    // control panel, top-right: one light changes red to green (K02)
    p.push(rect(560, 60, 140, 96, C.machine, { rx: 6, stroke: C.ink, 'stroke-width': 2 }));
    p.push(rect(568, 68, 124, 34, '#21303A', { rx: 3, stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(text(578, 90, 'LINE 08 · RUN', { fill: '#8FE8A8', 'font-family': 'Consolas, monospace', 'font-size': 11 }));
    p.push(circle(582, 122, 8, C.green, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(circle(610, 122, 8, C.yellow, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(circle(638, 122, 8, C.red, { id: 's8-panel-light', stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(rect(656, 114, 34, 16, C.machineDark, { rx: 2 }));
    p.push(circle(666, 122, 4, C.cream) + circle(680, 122, 4, C.cream));

    // pipes running along the wall and the paint tap with its drip (K05)
    p.push(path('M0 30 H300 Q330 30 330 60 V180', 'none', { stroke: C.machineDark, 'stroke-width': 12, 'stroke-linecap': 'round' }));
    p.push(path('M0 30 H300 Q330 30 330 60 V180', 'none', { stroke: C.machine, 'stroke-width': 6, 'stroke-linecap': 'round' }));
    p.push(rect(302, 170, 56, 16, C.machineDark, { rx: 4 }));
    p.push(ellipse(330, 196, 10, 16, C.red, { id: 's8-paint-drip', stroke: C.ink, 'stroke-width': 1.2 }));
    p.push(ellipse(330, 220, 5, 8, C.red, { id: 's8-paint-drop', opacity: 0.9 }));

    // conveyor frame and belt
    p.push(rect(30, 356, 700, 18, C.machineDark, { rx: 4, stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(rect(30, 378, 700, 56, C.belt));
    p.push(pattern('s8-belt', 26, 56, rect(0, 0, 12, 56, C.beltLine, { opacity: 0.5 })));
    p.push(rect(30, 378, 700, 56, 'url(#s8-belt)', { class: 'anim-belt' }));
    p.push(rect(30, 428, 700, 12, C.machineDark, { rx: 3 }));
    for (const x of [60, 130, 200, 270, 340, 410, 480, 550, 620, 690]) p.push(circle(x, 446, 7, C.machineDark, { stroke: C.ink, 'stroke-width': 1.2 }));
    for (const x of [70, 240, 420, 600]) p.push(rect(x, 430, 8, 60, C.machineDark));

    // toys on the belt, order swapped (K03)
    p.push(group({ id: 's8-order-a' },
      teddy(160, 322, 30, C.red) + toyCar(320, 330, 38, C.blue, 4) + robot(500, 322, 36, C.machineDark)));
    p.push(group({ id: 's8-order-b', style: 'display:none' },
      toyCar(160, 330, 38, C.blue, 4) + teddy(320, 322, 30, C.red) + robot(500, 322, 36, C.machineDark)));
    // extra toys on the belt; the green car loses a wheel (K08)
    p.push(teddy(640, 322, 26, C.yellow));
    p.push(group({ id: 's8-wheels-a' }, toyCar(70, 332, 30, C.green, 4)));
    p.push(group({ id: 's8-wheels-b', style: 'display:none' }, toyCar(70, 332, 30, C.green, 3)));

    // teddy on the left shelf: two button eyes, then one (K06)
    p.push(rect(16, 236, 132, 10, C.wood, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(group({ id: 's8-bear-a' }, teddy(72, 196, 28, C.wood)));
    p.push(group({ id: 's8-bear-b', style: 'display:none' }, teddy(72, 196, 28, C.wood, true)));
    p.push(rect(16, 286, 132, 10, C.wood, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(teddy(38, 262, 18, C.green) + teddy(100, 262, 18, C.purple));
    p.push(rect(16, 326, 8, 40, C.woodDark) + rect(140, 326, 8, 40, C.woodDark));

    // right shelf with the ball (K13)
    p.push(rect(660, 236, 92, 10, C.wood, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(circle(706, 210, 24, C.red, { stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(ellipse(698, 202, 8, 5, C.cream, { opacity: 0.5 }));
    p.push(group({ id: 's8-ball-star', style: 'display:none' }, star(706, 210, 12, C.yellow)));
    p.push(rect(660, 296, 92, 10, C.wood, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(toyCar(700, 282, 24, C.yellow, 4));

    // robot on a stool, grey then purple (K07)
    p.push(rect(470, 300, 60, 10, C.wood, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(rect(486, 310, 8, 30, C.woodDark) + rect(506, 310, 8, 30, C.woodDark));
    p.push(group({ id: 's8-robot-a' }, robot(500, 258, 34, C.machineDark)));
    p.push(group({ id: 's8-robot-b', style: 'display:none' }, robot(500, 258, 34, C.purple)));

    // block tower on the table, five then four (K09)
    p.push(rect(536, 306, 96, 10, C.wood, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(rect(548, 316, 8, 34, C.woodDark) + rect(612, 316, 8, 34, C.woodDark));
    p.push(rect(556, 292, 22, 14, C.blue, { rx: 2, stroke: C.ink, 'stroke-width': 1 }));
    p.push(rect(556, 278, 22, 14, C.red, { rx: 2, stroke: C.ink, 'stroke-width': 1 }));
    p.push(rect(556, 264, 22, 14, C.yellow, { rx: 2, stroke: C.ink, 'stroke-width': 1 }));
    p.push(rect(556, 250, 22, 14, C.green, { rx: 2, stroke: C.ink, 'stroke-width': 1 }));
    p.push(group({ id: 's8-block-top' }, rect(556, 236, 22, 14, C.blue, { rx: 2, stroke: C.ink, 'stroke-width': 1 }) + text(567, 247, 'A', { fill: C.cream, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 9, 'text-anchor': 'middle' })));

    // gift box with a ribbon, cross then curl (K10)
    p.push(rect(92, 466, 62, 56, C.green, { rx: 3, stroke: C.ink, 'stroke-width': 1.8 }));
    p.push(rect(92, 452, 62, 18, C.blue, { rx: 3, stroke: C.ink, 'stroke-width': 1.8 }));
    p.push(group({ id: 's8-gift-a' },
      rect(118, 452, 10, 70, C.yellow, { stroke: C.ink, 'stroke-width': 1 }) +
      rect(92, 490, 62, 8, C.yellow, { stroke: C.ink, 'stroke-width': 1 }) +
      path('M123 452 q-18 -18 -4 -26 q16 8 4 26 Z', C.yellow, { stroke: C.ink, 'stroke-width': 1.2 })));
    p.push(group({ id: 's8-gift-b', style: 'display:none' },
      rect(118, 452, 10, 70, C.yellow, { stroke: C.ink, 'stroke-width': 1 }) +
      path('M123 452 q-18 -18 -4 -26 q16 8 4 26 Z', C.yellow, { stroke: C.ink, 'stroke-width': 1.2 }) +
      path('M123 456 q20 -12 30 -30 q-24 2 -32 24 q-8 -16 -28 -18 q8 20 30 24 Z', C.yellow, { stroke: C.ink, 'stroke-width': 1.2 })));

    // drum with sticks, one then two (K11)
    p.push(ellipse(300, 508, 36, 12, C.cream, { stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(rect(264, 508, 72, 40, C.red, { stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(ellipse(300, 548, 36, 12, C.redDark, { stroke: C.ink, 'stroke-width': 1.6 }));
    p.push(path('M268 516 l64 24 M332 516 l-64 24', 'none', { stroke: C.cream, 'stroke-width': 2, opacity: 0.7 }));
    p.push(line(282, 496, 264, 470, C.wood, { 'stroke-width': 4, 'stroke-linecap': 'round' }));
    p.push(group({ id: 's8-stick-2', style: 'display:none' }, line(318, 496, 336, 470, C.wood, { 'stroke-width': 4, 'stroke-linecap': 'round' })));

    // rocking horse, with a tail then without (K12)
    p.push(rockingHorse(608, 470, 62));

    // scattered toys on the floor
    p.push(polygon('400 540 432 528 440 560 406 572', C.blue, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(text(420, 554, 'B', { fill: C.cream, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 14, 'text-anchor': 'middle', 'font-weight': 'bold' }));
    p.push(circle(470, 556, 12, C.yellow, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(path('M470 544 a12 12 0 0 1 0 24', 'none', { stroke: C.red, 'stroke-width': 3 }));
    p.push(ellipse(540, 570, 20, 7, C.purple, { opacity: 0.4 }));

    // a workbench in the corner with tools
    p.push(rect(196, 330, 150, 8, C.woodDark));
    p.push(rect(202, 338, 8, 60, C.woodDark) + rect(332, 338, 8, 60, C.woodDark));
    p.push(rect(214, 312, 10, 22, C.machine, { rx: 2 }) + rect(232, 318, 8, 16, C.machineDark, { rx: 2 }));
    p.push(circle(320, 322, 10, C.machine, { stroke: C.ink, 'stroke-width': 1.4 }) + circle(320, 322, 4, C.ink));
    p.push(line(300, 330, 312, 318, C.wood, { 'stroke-width': 3 }));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;p.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.red,C.blue,C.yellow,C.green][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      p.push(rect(sx,150,140,10,[C.red,C.blue,C.yellow,C.green][0],{rx:3,opacity:.95}));
      p.push(rect(sx,262,140,10,[C.red,C.blue,C.yellow,C.green][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        p.push(rect(x,112,20,38,[C.red,C.blue,C.yellow,C.green][i%4],{rx:3}));
        p.push(circle(x+10,104,9,[C.red,C.blue,C.yellow,C.green][(i+1)%4]));
        p.push(rect(x,224,20,38,[C.red,C.blue,C.yellow,C.green][(i+2)%4],{rx:3}));
        p.push(circle(x+10,216,9,[C.red,C.blue,C.yellow,C.green][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      p.push(ellipse(x,y,17,7,[C.red,C.blue,C.yellow,C.green][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      p.push(rect(x-52,y-26,104,52,[C.red,C.blue,C.yellow,C.green][3],{rx:7,opacity:.92}));
      p.push(rect(x-52,y-26,104,14,[C.red,C.blue,C.yellow,C.green][0],{rx:7}));
      p.push(circle(x-26,y+8,10,[C.red,C.blue,C.yellow,C.green][1]));p.push(circle(x+2,y+8,10,[C.red,C.blue,C.yellow,C.green][2]));p.push(circle(x+30,y+8,10,[C.red,C.blue,C.yellow,C.green][0]));}
    p.push(rect(300,8,160,30,[C.red,C.blue,C.yellow,C.green][3],{rx:15,opacity:.95}));
    p.push(text(380,29,'TOY WORKS',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;p.push(circle(x,492+((i%2)*12),6,[C.red,C.blue,C.yellow,C.green][i%4],{opacity:.9}));}

    return p.join('');
  },

  diffs: [
    { id: 'S8-K01', kind: 'CONTENT', x: 0.118, y: 0.183, title: 'the big gear', note: 'The gear had four teeth; now it has five.', patch: [{ sel: '#s8-gear-a', attr: 'style', to: 'display:none' }, { sel: '#s8-gear-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S8-K02', kind: 'COLOR', x: 0.839, y: 0.203, title: 'a panel light', note: 'One light on the control panel turned from red to green.', patch: [{ sel: '#s8-panel-light', attr: 'fill', to: C.green }] },
    { id: 'S8-K03', kind: 'POSITION', x: 0.30, y: 0.55, title: 'the conveyor order', note: 'The bear and the car traded places on the belt.', patch: [{ sel: '#s8-order-a', attr: 'style', to: 'display:none' }, { sel: '#s8-order-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S8-K04', kind: 'CONTENT', x: 0.221, y: 0.067, title: 'the lanterns', note: 'Two paper lanterns became three.', patch: [{ sel: '#s8-lantern3', attr: 'style', to: 'display:inline' }] },
    { id: 'S8-K05', kind: 'COLOR', x: 0.434, y: 0.327, title: 'the paint drip', note: 'The drip from the tap changed from red to blue.', patch: [{ sel: '#s8-paint-drip', attr: 'fill', to: C.blue }, { sel: '#s8-paint-drop', attr: 'fill', to: C.blue }] },
    { id: 'S8-K06', kind: 'CONTENT', x: 0.095, y: 0.327, title: 'the teddy’s eyes', note: 'Two button eyes became one.', patch: [{ sel: '#s8-bear-a', attr: 'style', to: 'display:none' }, { sel: '#s8-bear-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S8-K07', kind: 'COLOR', x: 0.658, y: 0.43, title: 'the robot', note: 'The grey robot turned purple.', patch: [{ sel: '#s8-robot-a', attr: 'style', to: 'display:none' }, { sel: '#s8-robot-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S8-K08', kind: 'CONTENT', x: 0.092, y: 0.565, title: 'the toy car', note: 'The car lost a wheel: four became three.', patch: [{ sel: '#s8-wheels-a', attr: 'style', to: 'display:none' }, { sel: '#s8-wheels-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S8-K09', kind: 'CONTENT', x: 0.746, y: 0.404, title: 'the block tower', note: 'Five blocks became four.', patch: [{ sel: '#s8-block-top', attr: 'style', to: 'display:none' }] },
    { id: 'S8-K10', kind: 'SHAPE', x: 0.163, y: 0.80, title: 'the gift ribbon', note: 'The crossed ribbon became a curly bow.', patch: [{ sel: '#s8-gift-a', attr: 'style', to: 'display:none' }, { sel: '#s8-gift-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S8-K11', kind: 'CONTENT', x: 0.435, y: 0.783, title: 'the drum', note: 'One drumstick became two.', patch: [{ sel: '#s8-stick-2', attr: 'style', to: 'display:inline' }] },
    { id: 'S8-K12', kind: 'MISSING', x: 0.77, y: 0.773, title: 'the rocking horse', note: 'The horse’s tail is gone.', patch: [{ sel: '#s8-horse-tail', attr: 'style', to: 'display:none' }] },
    { id: 'S8-K13', kind: 'SHAPE', x: 0.929, y: 0.35, title: 'the ball', note: 'The plain ball on the shelf now has a star on it.', patch: [{ sel: '#s8-ball-star', attr: 'style', to: 'display:inline' }] },
  ],
};
