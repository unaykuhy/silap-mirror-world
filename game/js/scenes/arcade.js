// World 4 · Arcade 1987 -- the hero world: carpet, CRT glow, a claw machine and a neon sign
// that remembers the letter E a little differently in the mirror.
import {
  rect, circle, ellipse, line, path, polygon, text, group, pattern, dotTexture, star, variants, swapPatch,
} from '../props.js';

const C = {
  wall: '#2B1144',
  wallDeep: '#1D0A30',
  ceiling: '#140722',
  magenta: '#E23F8B',
  cyan: '#35E0F0',
  purple: '#5B2E8C',
  yellow: '#FFD23F',
  floor: '#17102A',
  floorTile: '#241540',
  glow: '#FF8BD6',
  screen: '#0B1A1E',
  metal: '#4A3B6B',
  metalLight: '#6E5A93',
  ink: '#0B0614',
  cream: '#F3E9D2',
};

function cabinet(x, y, w, h, accent, screenId) {
  return group({},
    rect(x, y, w, h, '#2A1A44', { rx: 6, stroke: C.ink, 'stroke-width': 2 }) +
    rect(x + 6, y + 6, w - 12, h * 0.32, accent, { rx: 4, opacity: 0.9 }) +
    rect(x + 10, y + h * 0.34, w - 20, h * 0.26, C.screen, { rx: 3, stroke: C.ink, 'stroke-width': 2 }) +
    (screenId ? `<g id="${screenId}"></g>` : '') +
    rect(x + 8, y + h * 0.66, w - 16, 16, C.metal, { rx: 3 }) +
    circle(x + w * 0.3, y + h * 0.66 + 8, 5, C.magenta) + circle(x + w * 0.7, y + h * 0.66 + 8, 5, C.cyan) +
    rect(x + 10, y + h * 0.76, w - 20, h * 0.18, '#1A0F30', { rx: 3 }) +
    rect(x + 14, y + h * 0.8, w - 28, 6, accent, { opacity: 0.55, rx: 2 }));
}

function pixelPlane(cx, cy) {
  const px = 5;
  const cells = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0], [-1, 0], [-1, 1], [-1, -1], [0, -1], [1, -1]];
  return cells.map(([x, y]) => rect(cx + x * px, cy + y * px, px, px, C.cyan)).join('') +
    rect(cx + 2 * px, cy - px, px, px, C.yellow);
}

function pixelSnake(cx, cy) {
  const px = 5;
  return [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [1, 2], [1, 3]].map(([x, y], i) =>
    rect(cx - 12 + x * px, cy - 12 + y * px, px, px, i === 0 ? C.yellow : '#7FE07F')).join('');
}

function plush(x, y, s, fill) {
  return group({},
    circle(x, y, s * 0.5, fill, { stroke: C.ink, 'stroke-width': 1.2 }) +
    circle(x - s * 0.3, y - s * 0.42, s * 0.24, fill, { stroke: C.ink, 'stroke-width': 1.2 }) +
    circle(x + s * 0.3, y - s * 0.42, s * 0.24, fill, { stroke: C.ink, 'stroke-width': 1.2 }) +
    circle(x - s * 0.14, y - s * 0.05, 1.6, C.ink) + circle(x + s * 0.14, y - s * 0.05, 1.6, C.ink));
}

export default {
  id: 'S4',
  number: 4,
  name: 'Arcade 1987',
  place: 'the neon arcade',
  time: 225,
  ambience: 'arcade',
  palette: [C.magenta, C.cyan, C.purple, C.yellow],
  owner: 'a kid who never spent a token she won',
  card: [
    'The mirror hung by the change desk of an arcade that closed in 1987 and refused to notice.',
    'Its owner kept every high score by heart, and swears the cabinet screens blinked at her.',
    'The carpet is still soft in the places where everyone stood.',
  ],
  doodle: { x: 0.07, y: 0.94, lore: 'Jahil has drawn himself as a high-score entry: three letters, one wink. He refuses to say which three.' },

  build() {
    const parts = [];
    // room: ceiling, wall, carpet
    parts.push(rect(0, 0, 760, 600, C.wall));
    parts.push(rect(0, 0, 760, 42, C.ceiling));
    parts.push(dotTexture('s4-grid', '#7A5AA8', 0.16, 24, 0.8));
    parts.push(rect(0, 42, 760, 318, 'url(#s4-grid)'));
    parts.push(rect(0, 0, 760, 6, '#0A0412'));
    for (const x of [80, 380, 670]) parts.push(rect(x, 0, 5, 40, '#2A1A44'));
    // carpet floor with its pattern
    parts.push(rect(0, 360, 760, 240, C.floor));
    parts.push(pattern('s4-carpet', 64, 64,
      rect(0, 0, 64, 64, C.floor) +
      polygon('32,4 60,32 32,60 4,32', C.floorTile) +
      polygon('32,18 46,32 32,46 18,32', C.magenta, { opacity: 0.45 }) +
      circle(32, 32, 3, C.cyan, { opacity: 0.6 })));
    parts.push(rect(0, 360, 760, 240, 'url(#s4-carpet)'));
    parts.push(rect(0, 352, 760, 10, '#0E0818'));

    // the neon sign, letter by letter, so one letter can change
    const letters = ['A', 'R', 'K', 'A', 'D'];
    parts.push(group({}, letters.map((ch, i) => text(22 + i * 24, 104, ch, { fill: C.magenta, 'font-family': 'Trebuchet MS, sans-serif', 'font-weight': 'bold', 'font-size': 38, opacity: 0.28 }) +
      text(22 + i * 24, 104, ch, { fill: '#FFB3DE', 'font-family': 'Trebuchet MS, sans-serif', 'font-weight': 'bold', 'font-size': 38, stroke: C.magenta, 'stroke-width': 1.4 })).join('') +
      group({ id: 's4-neon-e' }, text(142, 104, 'E', { fill: '#FFB3DE', 'font-family': 'Trebuchet MS, sans-serif', 'font-weight': 'bold', 'font-size': 38, stroke: C.magenta, 'stroke-width': 1.4 })) +
      group({ id: 's4-neon-o', style: 'display:none' }, text(142, 104, 'O', { fill: '#FFB3DE', 'font-family': 'Trebuchet MS, sans-serif', 'font-weight': 'bold', 'font-size': 38, stroke: C.magenta, 'stroke-width': 1.4 })) +
      line(20, 110, 168, 110, C.cyan, { 'stroke-width': 3, class: 'anim-flicker' })));

    // high score board
    parts.push(rect(168, 44, 132, 58, '#100A1E', { rx: 4, stroke: C.cyan, 'stroke-width': 2 }));
    parts.push(text(176, 62, 'HIGH SCORE', { fill: C.cyan, 'font-family': 'Consolas, monospace', 'font-size': 9, 'letter-spacing': 1 }));
    parts.push(variants('s4-scoreboard',
      text(234, 88, '099 800', { fill: C.yellow, 'font-family': 'Consolas, monospace', 'font-size': 22, 'text-anchor': 'middle', 'letter-spacing': 1 }),
      text(234, 88, '009 800', { fill: C.yellow, 'font-family': 'Consolas, monospace', 'font-size': 22, 'text-anchor': 'middle', 'letter-spacing': 1 })));
    parts.push(text(176, 98, 'JAH', { fill: C.magenta, 'font-family': 'Consolas, monospace', 'font-size': 9 }));

    // centre cabinet, with the screen that changes
    parts.push(cabinet(340, 30, 120, 250, C.purple, null));
    parts.push(rect(352, 60, 96, 52, C.screen, { rx: 3, stroke: C.ink, 'stroke-width': 2 }));
    parts.push(variants('s4-screen', pixelPlane(400, 86), pixelSnake(400, 86)));
    parts.push(rect(352, 60, 96, 52, 'none', { stroke: C.cyan, 'stroke-width': 1, opacity: 0.35, rx: 3 }));
    parts.push(text(400, 52, 'STAR RAIDER', { fill: C.cyan, 'font-family': 'Consolas, monospace', 'font-size': 8, 'text-anchor': 'middle' }));

    // the claw machine
    parts.push(rect(70, 190, 108, 160, '#3A1F5E', { rx: 6, stroke: C.ink, 'stroke-width': 2 }));
    parts.push(rect(78, 200, 92, 96, '#B9E6F2', { rx: 4, stroke: C.ink, 'stroke-width': 2, opacity: 0.35 }));
    parts.push(line(124, 198, 124, 240, C.metal, { 'stroke-width': 3 }));
    parts.push(path('M112 240 l12 10 12 -10', 'none', { stroke: C.metalLight, 'stroke-width': 3 }));
    parts.push(variants('s4-claw', plush(104, 276, 20, '#F2B233') + plush(142, 280, 18, '#E86A8A'),
      plush(104, 276, 20, '#F2B233') + plush(142, 280, 18, '#E86A8A') + plush(124, 262, 16, '#7FD8A2')));
    parts.push(rect(78, 292, 92, 8, C.metal, { rx: 2 }));
    parts.push(rect(80, 306, 88, 34, '#1A0F30', { rx: 3 }));
    parts.push(circle(100, 324, 6, C.magenta) + circle(124, 324, 6, C.cyan) + rect(144, 318, 16, 6, C.yellow, { rx: 2 }));
    parts.push(text(124, 184, 'CLAW', { fill: C.cyan, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 11, 'text-anchor': 'middle', 'letter-spacing': 2 }));

    // pedestal console with the joystick
    parts.push(rect(252, 268, 74, 82, '#2A1A44', { rx: 5, stroke: C.ink, 'stroke-width': 2 }));
    parts.push(rect(248, 260, 82, 14, C.metal, { rx: 4, stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(ellipse(278, 270, 5, 3, C.ink));
    parts.push(variants('s4-joy',
      group({}, line(289, 266, 289, 246, C.metalLight, { 'stroke-width': 4 }) + circle(289, 243, 9, '#E8404A', { stroke: C.ink, 'stroke-width': 1.5 }) + circle(286, 240, 3, '#FFB3A8')),
      group({}, line(289, 266, 289, 246, C.metalLight, { 'stroke-width': 4 }) + circle(289, 243, 9, '#3B8FE8', { stroke: C.ink, 'stroke-width': 1.5 }) + circle(286, 240, 3, '#B3D8FF'))));
    parts.push(circle(314, 266, 6, C.yellow, { stroke: C.ink, 'stroke-width': 1.2 }));

    // the pinball table
    parts.push(polygon('400,256 512,256 496,352 416,352', '#3A1F5E', { stroke: C.ink, 'stroke-width': 2 }));
    parts.push(polygon('406,262 506,262 492,346 420,346', '#241540'));
    parts.push(polygon('428,270 484,270 478,296 434,296', C.cyan, { opacity: 0.22 }));
    parts.push(circle(448, 328, 4, C.metalLight) + circle(466, 334, 4, C.metalLight));
    parts.push(rect(448, 260, 12, 88, '#2A1A44', { rx: 2, opacity: 0.55 }));
    parts.push(variants('s4-pinball',
      circle(456, 268, 6, C.cream, { stroke: C.ink, 'stroke-width': 1.2 }) + line(456, 274, 456, 336, C.cream, { 'stroke-width': 1, 'stroke-dasharray': '2 3' }),
      group({}, circle(456, 268, 6, '#241540', { stroke: C.ink, 'stroke-width': 1.2 }))));
    parts.push(text(456, 364, 'PINBALL', { fill: C.yellow, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 9, 'text-anchor': 'middle', 'letter-spacing': 1.5 }));

    // cashier desk with tokens
    parts.push(rect(580, 250, 112, 84, '#3A1F5E', { rx: 4, stroke: C.ink, 'stroke-width': 2 }));
    parts.push(rect(574, 244, 124, 12, C.metal, { rx: 3, stroke: C.ink, 'stroke-width': 1.5 }));
    const tokenStack = (x, n) => group({}, Array.from({ length: n }, (_, i) => ellipse(x, 240 - i * 5, 8, 3, C.yellow, { stroke: '#B08A1A', 'stroke-width': 1 })).join(''));
    parts.push(variants('s4-tokens', tokenStack(623, 4), tokenStack(623, 2)));
    parts.push(rect(590, 300, 92, 10, '#1A0F30', { rx: 2 }));
    parts.push(text(636, 326, 'TOKENS', { fill: C.magenta, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 10, 'text-anchor': 'middle', 'letter-spacing': 2 }));

    // right cabinet
    parts.push(cabinet(700, 160, 60, 190, C.cyan, null));
    parts.push(rect(708, 196, 44, 44, C.screen, { rx: 2, stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(rect(714, 210, 8, 8, C.yellow) + rect(726, 220, 8, 8, C.cyan) + rect(738, 204, 8, 8, C.magenta));

    // monster poster, upside down on the right
    parts.push(variants('s4-poster',
      group({}, rect(636, 84, 64, 68, '#F3E9D2', { stroke: C.ink, 'stroke-width': 2 }) + circle(668, 112, 16, '#7FD8A2', { stroke: C.ink, 'stroke-width': 1.5 }) + circle(662, 108, 4, C.ink) + circle(674, 108, 4, C.ink) + path('M658 122 q10 8 20 0', 'none', { stroke: C.ink, 'stroke-width': 2 }) + text(668, 146, 'MONSTER', { fill: C.ink, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 8, 'text-anchor': 'middle' })),
      group({}, group({ transform: 'rotate(180 668 118)' }, rect(636, 84, 64, 68, '#F3E9D2', { stroke: C.ink, 'stroke-width': 2 }) + circle(668, 112, 16, '#7FD8A2', { stroke: C.ink, 'stroke-width': 1.5 }) + circle(662, 108, 4, C.ink) + circle(674, 108, 4, C.ink) + path('M658 122 q10 8 20 0', 'none', { stroke: C.ink, 'stroke-width': 2 }) + text(668, 146, 'MONSTER', { fill: C.ink, 'font-family': 'Trebuchet MS, sans-serif', 'font-size': 8, 'text-anchor': 'middle' })))));

    // hanging lamp (one bulb changes)
    parts.push(line(562, 42, 562, 62, C.ink, { 'stroke-width': 2 }));
    parts.push(path('M550 62 h24 l6 12 h-36 z', C.metal, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(variants('s4-lamp',
      circle(556, 80, 5, '#5A4A2E') + circle(568, 80, 5, '#5A4A2E'),
      circle(556, 80, 5, '#5A4A2E') + circle(568, 80, 5, C.yellow) + circle(568, 80, 12, C.yellow, { opacity: 0.2 })));

    // vending machine
    parts.push(rect(486, 356, 76, 120, '#3A1F5E', { rx: 5, stroke: C.ink, 'stroke-width': 2 }));
    parts.push(rect(492, 364, 50, 78, '#9FD8E8', { rx: 3, opacity: 0.35, stroke: C.ink, 'stroke-width': 1.5 }));
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const canColor = row === 1 && col === 1 ? 'id' : null;
        parts.push(rect(498 + col * 15, 372 + row * 22, 9, 16, canColor ? C.magenta : [C.cyan, C.magenta, C.yellow][(row + col) % 3], { rx: 2, id: canColor ? 's4-vending-can' : undefined }));
      }
    }
    parts.push(rect(548, 372, 10, 40, '#1A0F30', { rx: 2 }) + rect(548, 420, 10, 12, C.yellow, { rx: 2 }));
    parts.push(rect(494, 450, 60, 14, '#1A0F30', { rx: 2 }));

    // bar stool (flips)
    parts.push(variants('s4-stool',
      group({}, ellipse(365, 400, 30, 9, '#E8404A', { stroke: C.ink, 'stroke-width': 1.5 }) + rect(361, 408, 8, 52, C.metal) + path('M340 456 q25 -12 50 0', 'none', { stroke: C.metal, 'stroke-width': 5 }) + rect(362, 380, 6, 18, '#E8404A')),
      group({}, ellipse(365, 400, 30, 9, '#E8404A', { stroke: C.ink, 'stroke-width': 1.5 }) + rect(361, 408, 8, 52, C.metal) + path('M340 456 q25 -12 50 0', 'none', { stroke: C.metal, 'stroke-width': 5 }) + rect(362, 380, 6, 18, '#E8404A', { transform: 'rotate(180 365 390)' }))));

    // one carpet tile with a different motif
    parts.push(variants('s4-carpet-tile',
      group({}, rect(160, 386, 44, 44, C.floorTile) + star(182, 408, 16, C.magenta, { opacity: 0.5 })),
      group({}, rect(160, 386, 44, 44, C.floorTile) + polygon('182,392 198,408 182,424 166,408', C.magenta, { opacity: 0.5 }))));

    // floor arrow sticker
    parts.push(variants('s4-arrow',
      group({}, polygon('640,424 640,440 668,440 668,448 654,432', C.yellow, { opacity: 0.85 })),
      group({}, polygon('668,424 668,440 640,440 640,448 654,432', C.yellow, { opacity: 0.85 }))));

    // a couple of loose stars and a cable
    parts.push(star(320, 62, 6, C.yellow, { opacity: 0.8 }));
    parts.push(star(540, 34, 5, C.cyan, { opacity: 0.7 }));
    parts.push(path('M0 20 q40 18 80 6 q40 -12 80 8', 'none', { stroke: '#0A0412', 'stroke-width': 4 }));


    // --- density pass: a lived-in arcade, wall to wall ---
    for (let i=0;i<26;i++){const x=18+i*29;parts.push(circle(x,58+((i%2)*10),4,[C.magenta,C.cyan,C.yellow][i%3],{opacity:.9}));parts.push(line(x,42,x,54+((i%2)*10),C.ink,{'stroke-width':1.4}));}
    parts.push(cabinet(196,150,86,200,C.magenta,null));
    parts.push(rect(208,196,62,46,C.screen,{rx:3,stroke:C.ink,'stroke-width':2}));
    for(let r=0;r<4;r++)for(let c=0;c<5;c++)parts.push(rect(214+c*11,202+r*10,7,7,[C.cyan,C.magenta,C.yellow][(r+c)%3],{opacity:.9}));
    parts.push(text(239,182,'GALAXY',{'fill':C.yellow,'font-family':'Consolas, monospace','font-size':9,'text-anchor':'middle'}));
    parts.push(cabinet(462,120,92,224,C.cyan,null));
    parts.push(rect(474,168,68,52,C.screen,{rx:3,stroke:C.ink,'stroke-width':2}));
    for(let r=0;r<5;r++)parts.push(rect(480,176+r*9,56-(r*7),5,[C.magenta,C.cyan,C.yellow,'#7FE07F',C.magenta][r],{opacity:.85}));
    parts.push(text(508,156,'TURBO',{'fill':C.cyan,'font-family':'Consolas, monospace','font-size':9,'text-anchor':'middle'}));
    for(const [x,y,t,col] of [[24,150,'1UP',C.cyan],[24,214,'HI!',C.yellow],[716,66,'88',C.magenta],[660,190,'GO',C.cyan]]){
      parts.push(rect(x,y,44,54,'#160B28',{rx:3,stroke:col,'stroke-width':2}));
      parts.push(text(x+22,y+34,t,{fill:col,'font-family':'Consolas, monospace','font-size':15,'text-anchor':'middle','font-weight':'bold'}));}
    parts.push(rect(300,120,118,10,C.metal,{rx:3}));
    for(let i=0;i<6;i++){parts.push(circle(312+i*19,108,8,[C.magenta,C.cyan,C.yellow][i%3],{stroke:C.ink,'stroke-width':1.4}));parts.push(circle(309+i*19,105,2,C.cream));}
    parts.push(text(359,146,'PRIZES',{fill:C.cream,'font-family':'Trebuchet MS, sans-serif','font-size':9,'text-anchor':'middle','letter-spacing':2}));
    for(let i=0;i<34;i++){const x=30+((i*67)%700),y=392+((i*41)%180);parts.push(ellipse(x,y,9,3.4,C.yellow,{opacity:.75,stroke:'#B08A1A','stroke-width':.8}));}
    for(const x of [120,330,560,700]){parts.push(ellipse(x,368,86,12,C.magenta,{opacity:.14}));parts.push(ellipse(x,368,52,8,C.cyan,{opacity:.12}));}
    parts.push(rect(0,344,760,8,'#0E0818'));
    for(let i=0;i<19;i++)parts.push(rect(8+i*40,346,22,4,i%2?C.magenta:C.cyan,{opacity:.8}));
    parts.push(path('M40 600 q60 -70 150 -78 M720 600 q-70 -64 -160 -72','none',{stroke:C.cyan,'stroke-width':3,opacity:.35}));
    parts.push(rect(14,470,120,84,'#241040',{rx:6,stroke:C.purple,'stroke-width':2}));
    parts.push(text(74,496,'TOKENS 4/£1',{fill:C.yellow,'font-family':'Consolas, monospace','font-size':11,'text-anchor':'middle'}));
    parts.push(circle(48,526,13,C.yellow,{stroke:C.ink,'stroke-width':1.5}));parts.push(circle(78,526,13,C.magenta,{stroke:C.ink,'stroke-width':1.5}));parts.push(circle(106,526,13,C.cyan,{stroke:C.ink,'stroke-width':1.5}));
    parts.push(rect(612,470,128,84,'#241040',{rx:6,stroke:C.purple,'stroke-width':2}));
    parts.push(text(676,494,'WINNER',{fill:C.magenta,'font-family':'Consolas, monospace','font-size':12,'text-anchor':'middle'}));
    for(let i=0;i<5;i++)parts.push(star(632+i*22,526,9,C.yellow));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;parts.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.magenta,C.cyan,C.yellow,C.purple][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      parts.push(rect(sx,150,140,10,[C.magenta,C.cyan,C.yellow,C.purple][0],{rx:3,opacity:.95}));
      parts.push(rect(sx,262,140,10,[C.magenta,C.cyan,C.yellow,C.purple][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        parts.push(rect(x,112,20,38,[C.magenta,C.cyan,C.yellow,C.purple][i%4],{rx:3}));
        parts.push(circle(x+10,104,9,[C.magenta,C.cyan,C.yellow,C.purple][(i+1)%4]));
        parts.push(rect(x,224,20,38,[C.magenta,C.cyan,C.yellow,C.purple][(i+2)%4],{rx:3}));
        parts.push(circle(x+10,216,9,[C.magenta,C.cyan,C.yellow,C.purple][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      parts.push(ellipse(x,y,17,7,[C.magenta,C.cyan,C.yellow,C.purple][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      parts.push(rect(x-52,y-26,104,52,[C.magenta,C.cyan,C.yellow,C.purple][3],{rx:7,opacity:.92}));
      parts.push(rect(x-52,y-26,104,14,[C.magenta,C.cyan,C.yellow,C.purple][0],{rx:7}));
      parts.push(circle(x-26,y+8,10,[C.magenta,C.cyan,C.yellow,C.purple][1]));parts.push(circle(x+2,y+8,10,[C.magenta,C.cyan,C.yellow,C.purple][2]));parts.push(circle(x+30,y+8,10,[C.magenta,C.cyan,C.yellow,C.purple][0]));}
    parts.push(rect(300,8,160,30,[C.magenta,C.cyan,C.yellow,C.purple][3],{rx:15,opacity:.95}));
    parts.push(text(380,29,'ARCADE',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;parts.push(circle(x,492+((i%2)*12),6,[C.magenta,C.cyan,C.yellow,C.purple][i%4],{opacity:.9}));}

    return parts.join('');
  },

  diffs: [
    { id: 'S4-K01', kind: 'CONTENT', x: 0.10, y: 0.15, title: 'the neon sign', note: 'ARKADE reads ARKADO: the last letter changed.', patch: [
      { sel: '#s4-neon-e', attr: 'style', to: 'display:none' },
      { sel: '#s4-neon-o', attr: 'style', to: 'display:inline' },
    ] },
    { id: 'S4-K02', kind: 'CONTENT', x: 0.30, y: 0.12, title: 'the high score', note: 'The top score dropped from 099 800 to 009 800.', patch: swapPatch('s4-scoreboard') },
    { id: 'S4-K03', kind: 'SHAPE', x: 0.52, y: 0.14, title: 'the centre screen', note: 'The little ship on the screen became a snake.', patch: swapPatch('s4-screen') },
    { id: 'S4-K04', kind: 'COLOR', x: 0.74, y: 0.12, title: 'the hanging lamp', note: 'Its second bulb was dark; now it is lit.', patch: swapPatch('s4-lamp') },
    { id: 'S4-K05', kind: 'ROTATE', x: 0.90, y: 0.20, title: 'the monster poster', note: 'The poster hangs upside down.', patch: swapPatch('s4-poster') },
    { id: 'S4-K06', kind: 'CONTENT', x: 0.16, y: 0.45, title: 'the claw machine', note: 'Two plush toys became three.', patch: swapPatch('s4-claw') },
    { id: 'S4-K07', kind: 'COLOR', x: 0.38, y: 0.42, title: 'the joystick', note: 'The ball changed from red to blue.', patch: swapPatch('s4-joy') },
    { id: 'S4-K08', kind: 'MISSING', x: 0.60, y: 0.44, title: 'the pinball', note: 'The ball is gone from the launch lane.', patch: swapPatch('s4-pinball') },
    { id: 'S4-K09', kind: 'CONTENT', x: 0.82, y: 0.40, title: 'the token stacks', note: 'Four and two tokens became one and one.', patch: swapPatch('s4-tokens') },
    { id: 'S4-K10', kind: 'SHAPE', x: 0.24, y: 0.68, title: 'a carpet tile', note: 'One tile’s star became a diamond.', patch: swapPatch('s4-carpet-tile') },
    { id: 'S4-K11', kind: 'ROTATE', x: 0.48, y: 0.66, title: 'the bar stool', note: 'The stool turned to face the other way.', patch: swapPatch('s4-stool') },
    { id: 'S4-K12', kind: 'COLOR', x: 0.68, y: 0.70, title: 'the vending machine', note: 'One soda can changed from red to green.', patch: [{ sel: '#s4-vending-can', attr: 'fill', to: '#58C27D' }] },
    { id: 'S4-K13', kind: 'POSITION', x: 0.86, y: 0.72, title: 'the floor arrow', note: 'The sticker arrow now points right instead of left.', patch: swapPatch('s4-arrow') },
  ],
};
