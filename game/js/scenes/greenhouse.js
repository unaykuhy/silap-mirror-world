// World 2 · The Butterfly Greenhouse -- a glass dome at dawn, dew, koi and a very smug snail.
import {
  rect, circle, ellipse, line, path, polygon, text, group, dotTexture, star, butterfly, lantern, variants, swapPatch,
} from '../props.js';

const C = {
  sky: '#F7B7A3',
  skyHigh: '#FBD3C2',
  sun: '#F2C14E',
  hills: '#C9A98A',
  glass: '#DCEEE3',
  iron: '#3E5347',
  ironLight: '#5E7569',
  emerald: '#1F6F4A',
  lime: '#A8D5A2',
  leaf: '#2E8B57',
  leafLight: '#7CC08A',
  terra: '#B5613C',
  terraDark: '#8E4526',
  pond: '#4E8FA8',
  pondDeep: '#2F6B82',
  koi: '#F08A3C',
  koiWhite: '#F7EDD8',
  ink: '#1E2A22',
  floor: '#C98A5E',
  floorDark: '#A96B45',
  bloom: '#E86A8A',
};

function koi(cx, cy, s, flip = false, fill = C.koi) {
  return group({ transform: `translate(${cx} ${cy}) scale(${flip ? -s : s} ${s})` },
    ellipse(0, 0, 11, 5.5, fill, { stroke: C.ink, 'stroke-width': 0.8 }) +
    polygon('-10,-4 -18,0 -10,4', fill, { stroke: C.ink, 'stroke-width': 0.6 }) +
    circle(6, -1.4, 1.1, C.ink) +
    ellipse(1, 0, 4, 2.2, C.koiWhite, { opacity: 0.9 }));
}

function rib(x1, y1, cx, cy, x2, y2, color) {
  return path(`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, 'none', { stroke: color, 'stroke-width': 4 });
}

export default {
  id: 'S2',
  number: 2,
  name: 'The Butterfly Greenhouse',
  place: 'the glass dome',
  time: 210,
  ambience: 'greenhouse',
  palette: [C.glass, C.emerald, C.bloom, C.terra],
  owner: 'a gardener who kept butterflies instead of bees',
  card: [
    'A glass dome once owned by a gardener who talked to her butterflies by name.',
    'She swore the dome reflected one more butterfly each morning than it held.',
    'The iron ribs still remember her ladder.',
  ],
  doodle: { x: 0.47, y: 0.965, lore: 'Jahil has drawn himself as a snail on the tile, with a shell that is definitely a tiny mirror. He thinks it is subtle.' },

  build() {
    const parts = [];
    // dawn sky and sun
    parts.push(rect(0, 0, 760, 600, C.sky));
    parts.push(rect(0, 0, 760, 210, C.skyHigh));
    parts.push(circle(560, 190, 46, C.sun, { opacity: 0.85 }));
    parts.push(circle(560, 190, 66, C.sun, { opacity: 0.16 }));
    // far hills
    parts.push(path('M0 300 Q120 236 260 292 T520 280 T760 300 L760 460 L0 460 Z', C.hills, { opacity: 0.5 }));

    // the glass dome: panes, then iron ribs
    parts.push(path('M0 460 Q0 20 380 20 Q760 20 760 460 Z', C.glass, { opacity: 0.42 }));
    for (let i = 1; i < 7; i++) {
      const t = i / 7;
      parts.push(line(380, 20, 760 * t, 460, C.glass, { 'stroke-width': 2, opacity: 0.5 }));
      parts.push(line(380, 20, 760 * (1 - t), 460, C.glass, { 'stroke-width': 2, opacity: 0.5 }));
    }
    for (let i = 1; i <= 4; i++) {
      const yy = 20 + i * 96;
      parts.push(path(`M0 ${460 - i * 18} Q380 ${yy + 120} 760 ${460 - i * 18}`, 'none', { stroke: C.glass, 'stroke-width': 2, opacity: 0.4 }));
    }
    // K01: the centre rib, one pane cracked apart on the left, whole and tight on the right
    parts.push(variants('s2-rib',
      rib(380, 22, 372, 190, 380, 460, C.iron) +
        path('M368 120 l-10 18 12 14 -8 20', 'none', { stroke: C.glass, 'stroke-width': 3, opacity: 0.95 }),
      rib(380, 22, 372, 190, 380, 460, C.iron) +
        path('M372 118 l-3 20 4 16 -2 18', 'none', { stroke: C.glass, 'stroke-width': 1.4, opacity: 0.5 })));
    // outer ribs
    parts.push(rib(0, 458, 40, 120, 380, 20, C.iron));
    parts.push(rib(760, 458, 720, 120, 380, 20, C.iron));
    parts.push(rib(0, 458, 140, 60, 380, 20, C.ironLight));
    parts.push(rib(760, 458, 620, 60, 380, 20, C.ironLight));
    parts.push(circle(380, 20, 8, C.iron));

    // hanging plants, top-left
    for (const [x, len] of [[54, 60], [96, 96], [138, 74]]) {
      parts.push(line(x, 24, x, 24 + len, C.ink, { 'stroke-width': 1.6 }));
      parts.push(path(`M${x - 14} ${24 + len} q14 22 28 0 z`, C.terra, { stroke: C.ink, 'stroke-width': 1.5 }));
      for (let i = 0; i < 4; i++) parts.push(ellipse(x - 12 + i * 8, 30 + len + 8 + (i % 2) * 6, 5, 9, i % 2 ? C.leaf : C.leafLight, { transform: `rotate(${-30 + i * 20} ${x - 12 + i * 8} ${30 + len})` }));
    }
    // K02: the hanging pot -- brick red on the left, deep blue on the right
    parts.push(line(106, 24, 106, 156, C.ink, { 'stroke-width': 1.6 }));
    parts.push(variants('s2-pot',
      path('M92 158 q14 18 28 0 z', C.terra, { stroke: C.ink, 'stroke-width': 1.6 }) + ellipse(106, 158, 14, 5, C.terraDark),
      path('M92 158 q14 18 28 0 z', '#2E4E8F', { stroke: C.ink, 'stroke-width': 1.6 }) + ellipse(106, 158, 14, 5, '#22386A')));
    parts.push(path('M96 156 q-10 -18 -2 -30 M106 156 q2 -20 10 -28 M112 156 q10 -12 6 -24', 'none', { stroke: C.leaf, 'stroke-width': 3, 'stroke-linecap': 'round' }));
    parts.push(circle(94, 126, 4, C.bloom) + circle(116, 128, 4, C.bloom));

    // K03: the big butterfly -- four wing spots on the left, two on the right
    parts.push(variants('s2-bfly',
      butterfly(243, 228, 44, '#5B8FD9', '#8FC7F0') +
        circle(224, 210, 4, '#F7EDD8') + circle(262, 210, 4, '#F7EDD8') + circle(228, 246, 3.5, '#F7EDD8') + circle(258, 246, 3.5, '#F7EDD8'),
      butterfly(243, 228, 44, '#5B8FD9', '#8FC7F0') +
        circle(224, 210, 4, '#F7EDD8') + circle(262, 210, 4, '#F7EDD8')));
    parts.push(group({ class: 'anim-sway' }, butterfly(90, 120, 16, '#E8A0C0', '#F2C4D8') + butterfly(640, 120, 14, '#F2C14E', '#F7DA8E')));

    // K04: the watering can -- upright on the left, tipped and pouring on the right
    parts.push(rect(470, 194, 64, 8, C.iron, { rx: 2 }));
    const canUpright = group({},
      rect(486, 176, 34, 18, '#7FA8A0', { rx: 3, stroke: C.ink, 'stroke-width': 1.5 }) +
      path('M520 180 l14 6', 'none', { stroke: '#7FA8A0', 'stroke-width': 4 }) +
      path('M490 176 q8 -10 16 0', 'none', { stroke: C.ink, 'stroke-width': 2 }));
    const canTipped = group({},
      group({ transform: 'rotate(38 500 190)' },
        rect(486, 176, 34, 18, '#7FA8A0', { rx: 3, stroke: C.ink, 'stroke-width': 1.5 }) +
        path('M520 180 l14 6', 'none', { stroke: '#7FA8A0', 'stroke-width': 4 })) +
      path('M524 196 q6 16 2 30', 'none', { stroke: '#7FB8D0', 'stroke-width': 3, 'stroke-dasharray': '4 5' }));
    parts.push(variants('s2-can', canUpright, canTipped));

    // K05: the hanging lantern -- lit on the left, cold and grey on the right
    parts.push(variants('s2-lant',
      group({}, line(638, 20, 638, 132, C.ink, { 'stroke-width': 1.6 }) + lantern(638, 130, 34, '#F2C14E', '#FFE9A3')),
      group({}, line(638, 20, 638, 132, C.ink, { 'stroke-width': 1.6 }) + lantern(638, 130, 34, '#8A97A8', '#B8C2CF'))));

    // K06: the cactus -- two buds on the left, three on the right
    parts.push(rect(120, 348, 64, 10, C.terra, { rx: 2, stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(path('M128 358 h48 l-6 26 h-36 z', C.terra, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(rect(144, 300, 16, 58, C.leaf, { rx: 8, stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(path('M144 326 q-18 0 -18 -18 q0 -6 8 -6 q10 0 10 14', C.leaf, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(variants('s2-cactus',
      circle(152, 296, 5, C.bloom) + circle(138, 306, 4, C.bloom),
      circle(152, 296, 5, C.bloom) + circle(138, 306, 4, C.bloom) + circle(160, 308, 4, C.bloom)));
    for (const [x, y] of [[150, 316], [152, 330], [148, 344]]) parts.push(line(x, y, x, y + 5, C.lime, { 'stroke-width': 1.2 }));

    // K07: the pond -- two koi on the left, three on the right
    parts.push(ellipse(342, 348, 78, 30, '#B0BFA8', { stroke: C.ink, 'stroke-width': 2 }));
    parts.push(ellipse(342, 348, 68, 24, C.pond, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(ellipse(342, 344, 52, 14, C.pondDeep, { opacity: 0.55 }));
    parts.push(variants('s2-koi',
      koi(318, 344, 1) + koi(360, 354, 0.9, true, C.koiWhite),
      koi(318, 344, 1) + koi(360, 354, 0.9, true, C.koiWhite) + koi(348, 338, 0.7, false, '#E8C24E')));
    parts.push(ellipse(342, 348, 30, 6, 'none', { stroke: '#BFE3EA', 'stroke-width': 1.2 }));
    parts.push(path('M300 364 q10 8 22 4', 'none', { stroke: C.lime, 'stroke-width': 3 }));

    // K08: the iron bench -- three legs on the left, two on the right
    parts.push(rect(496, 348, 108, 8, C.iron, { rx: 2 }));
    parts.push(rect(500, 330, 100, 5, C.iron, { rx: 2 }));
    parts.push(rect(500, 340, 100, 5, C.iron, { rx: 2 }));
    parts.push(rect(500, 355, 6, 56, C.iron));
    parts.push(rect(596, 355, 6, 56, C.iron));
    parts.push(group({ id: 's2-bench-leg' }, rect(548, 355, 6, 56, C.iron)));
    parts.push(rect(496, 356, 108, 4, C.ironLight));

    // K09: the butterfly net on the right wall -- there on the left, gone on the right
    parts.push(variants('s2-net',
      group({}, line(690, 300, 668, 352, '#8A5A34', { 'stroke-width': 4 }) +
        ellipse(668, 366, 22, 16, 'none', { stroke: '#E8E2D2', 'stroke-width': 2 }) +
        path('M648 360 q20 26 40 0', 'none', { stroke: '#E8E2D2', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' })),
      group({}, line(690, 300, 690, 316, C.iron, { 'stroke-width': 2 }))));

    // K10: the snail on the lower leaf -- there on the left, gone on the right
    parts.push(path('M236 480 q30 -18 62 0 q-30 26 -62 0 z', C.leafLight, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(variants('s2-snail',
      group({}, circle(268, 484, 8, '#D9A66C', { stroke: C.ink, 'stroke-width': 1.2 }) +
        circle(268, 484, 4, '#B9804A') + path('M276 488 q8 4 10 -2', 'none', { stroke: C.ink, 'stroke-width': 1.6 }) +
        line(282, 484, 284, 478, C.ink, { 'stroke-width': 1 })),
      group({})));

    // K11: the sunflower -- head facing left on the left, right on the right
    parts.push(rect(418, 476, 46, 10, C.terra, { rx: 2, stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(path('M422 486 h38 l-5 22 h-28 z', C.terra, { stroke: C.ink, 'stroke-width': 1.5 }));
    parts.push(path('M441 476 q-2 -40 0 -56', 'none', { stroke: C.leaf, 'stroke-width': 5 }));
    parts.push(path('M441 440 q-16 -6 -20 -20', 'none', { stroke: C.leaf, 'stroke-width': 4 }));
    parts.push(path('M441 450 q16 -4 22 -16', 'none', { stroke: C.leaf, 'stroke-width': 4 }));
    parts.push(variants('s2-sun',
      group({}, ellipse(432, 416, 12, 14, C.sun, { stroke: C.ink, 'stroke-width': 1.5 }) + circle(428, 416, 5, '#8A5A34') +
        polygon('444,408 456,402 448,416', C.sun, { stroke: C.ink, 'stroke-width': 1 })),
      group({}, ellipse(450, 416, 12, 14, C.sun, { stroke: C.ink, 'stroke-width': 1.5 }) + circle(454, 416, 5, '#8A5A34') +
        polygon('438,408 426,402 434,416', C.sun, { stroke: C.ink, 'stroke-width': 1 }))));

    // K12: broken pot shards on the tiles -- there on the left, swept clean on the right
    parts.push(rect(0, 520, 760, 80, C.floor));
    parts.push(dotTexture('s2-tiles', '#7A4326', 0.2, 40, 1.1));
    parts.push(rect(0, 520, 760, 80, 'url(#s2-tiles)'));
    for (let x = 0; x < 760; x += 40) parts.push(line(x, 520, x, 600, C.floorDark, { 'stroke-width': 1.4 }));
    for (let y = 520; y <= 600; y += 26) parts.push(line(0, y, 760, y, C.floorDark, { 'stroke-width': 1.4 }));
    parts.push(rect(0, 514, 760, 8, C.terraDark));
    parts.push(variants('s2-shards',
      group({}, polygon('596,520 610,512 616,524 600,530', C.terra, { stroke: C.ink, 'stroke-width': 1 }) +
        polygon('614,526 626,520 630,532 618,534', C.terraDark, { stroke: C.ink, 'stroke-width': 1 }) +
        ellipse(606, 530, 4, 2, '#3A2517') + path('M620 536 q8 4 6 10', 'none', { stroke: '#3A2517', 'stroke-width': 2 })),
      group({})));

    // a few idle sparkles of dew
    parts.push(star(486, 82, 5, '#F7EDD8', { opacity: 0.8 }));
    parts.push(star(210, 84, 4, '#F7EDD8', { opacity: 0.7 }));
    parts.push(star(700, 70, 4, '#F7EDD8', { opacity: 0.6 }));


    // --- density pass: benches, pots, blooms everywhere ---
    for(const bx of [36,250,470]){
      parts.push(rect(bx,404,210,14,C.iron,{rx:3}));
      parts.push(rect(bx+12,418,10,42,C.iron));parts.push(rect(bx+188,418,10,42,C.iron));
      for(let i=0;i<5;i++){const x=bx+26+i*40;
        parts.push(path(`M${x-13} 404 h26 l-4 24 h-18 z`,i%2?C.terra:C.terraDark,{stroke:C.ink,'stroke-width':1.4}));
        for(let j=0;j<5;j++)parts.push(ellipse(x-12+j*6,388-((j%2)*10),5,13,j%2?C.leaf:C.leafLight,{transform:`rotate(${-36+j*18} ${x-12+j*6} 400)`}));
        parts.push(circle(x,372,6,[C.bloom,C.sun,'#F2F0E6'][i%3],{stroke:C.ink,'stroke-width':1.1}));}}
    for(let i=0;i<46;i++){const x=24+((i*83)%712),y=470+((i*37)%104);
      parts.push(ellipse(x,y,7,12,i%3?C.leaf:C.emerald,{opacity:.9,transform:`rotate(${((i*29)%70)-35} ${x} ${y})`}));
      if(i%3===0)parts.push(circle(x,y-12,5,[C.bloom,C.sun,'#FFFFFF'][i%3],{stroke:C.ink,'stroke-width':.9}));}
    for(const [x,y,s,col] of [[150,210,15,'#E86A8A'],[300,150,12,'#F2C14E'],[520,240,14,'#7FB8E8'],[668,300,12,'#B48AE8'],[210,320,11,'#F2997A']])
      parts.push(group({class:'anim-sway'},ellipse(x-9,y,11,7,col,{transform:`rotate(-32 ${x-9} ${y})`})+ellipse(x+9,y,11,7,col,{transform:`rotate(32 ${x+9} ${y})`})+rect(x-2,y-8,4,16,C.ink,{rx:2})));
    for(const x of [60,180,420,600,712]){
      parts.push(line(x,26,x,86,C.ink,{'stroke-width':1.6}));
      parts.push(path(`M${x-16} 86 q16 26 32 0 z`,C.terra,{stroke:C.ink,'stroke-width':1.5}));
      for(let j=0;j<6;j++)parts.push(path(`M${x} 92 q${-18+j*7} ${26+((j%3)*12)} ${-24+j*9} ${44+((j%2)*16)}`,'none',{stroke:j%2?C.leaf:C.leafLight,'stroke-width':3,'stroke-linecap':'round'}));}
    parts.push(rect(330,470,100,54,C.iron,{rx:5}));
    parts.push(text(380,494,'SEEDS',{fill:C.sun,'font-family':'Georgia, serif','font-size':13,'text-anchor':'middle'}));
    for(let i=0;i<4;i++)parts.push(rect(342+i*22,502,15,15,[C.bloom,C.sun,C.leafLight,C.terra][i],{rx:2}));
    parts.push(ellipse(120,548,66,18,C.pond,{opacity:.75}));parts.push(ellipse(650,552,74,19,C.pond,{opacity:.75}));
    for(const [x,y] of [[100,546],[142,552],[626,550],[676,556]])parts.push(ellipse(x,y,15,6,C.leafLight,{stroke:C.emerald,'stroke-width':1.2}));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;parts.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.leaf,C.bloom,C.sun,C.terra][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      parts.push(rect(sx,150,140,10,[C.leaf,C.bloom,C.sun,C.terra][0],{rx:3,opacity:.95}));
      parts.push(rect(sx,262,140,10,[C.leaf,C.bloom,C.sun,C.terra][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        parts.push(rect(x,112,20,38,[C.leaf,C.bloom,C.sun,C.terra][i%4],{rx:3}));
        parts.push(circle(x+10,104,9,[C.leaf,C.bloom,C.sun,C.terra][(i+1)%4]));
        parts.push(rect(x,224,20,38,[C.leaf,C.bloom,C.sun,C.terra][(i+2)%4],{rx:3}));
        parts.push(circle(x+10,216,9,[C.leaf,C.bloom,C.sun,C.terra][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      parts.push(ellipse(x,y,17,7,[C.leaf,C.bloom,C.sun,C.terra][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      parts.push(rect(x-52,y-26,104,52,[C.leaf,C.bloom,C.sun,C.terra][3],{rx:7,opacity:.92}));
      parts.push(rect(x-52,y-26,104,14,[C.leaf,C.bloom,C.sun,C.terra][0],{rx:7}));
      parts.push(circle(x-26,y+8,10,[C.leaf,C.bloom,C.sun,C.terra][1]));parts.push(circle(x+2,y+8,10,[C.leaf,C.bloom,C.sun,C.terra][2]));parts.push(circle(x+30,y+8,10,[C.leaf,C.bloom,C.sun,C.terra][0]));}
    parts.push(rect(300,8,160,30,[C.leaf,C.bloom,C.sun,C.terra][3],{rx:15,opacity:.95}));
    parts.push(text(380,29,'GREENHOUSE',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;parts.push(circle(x,492+((i%2)*12),6,[C.leaf,C.bloom,C.sun,C.terra][i%4],{opacity:.9}));}

    return parts.join('');
  },

  diffs: [
    { id: 'S2-K01', kind: 'SHAPE', x: 0.50, y: 0.12, title: 'a dome rib', note: 'One pane of the dome was cracked apart; now it sits whole and tight.', patch: swapPatch('s2-rib') },
    { id: 'S2-K02', kind: 'COLOR', x: 0.14, y: 0.30, title: 'the hanging pot', note: 'The pot changed from brick red to deep blue.', patch: swapPatch('s2-pot') },
    { id: 'S2-K03', kind: 'CONTENT', x: 0.32, y: 0.38, title: 'the big butterfly', note: 'Four wing spots became two.', patch: swapPatch('s2-bfly') },
    { id: 'S2-K04', kind: 'POSITION', x: 0.66, y: 0.34, title: 'the watering can', note: 'The can tipped over and is pouring a thin stream.', patch: swapPatch('s2-can') },
    { id: 'S2-K05', kind: 'COLOR', x: 0.84, y: 0.30, title: 'the hanging lantern', note: 'The lantern was lit yellow; now it is cold and grey.', patch: swapPatch('s2-lant') },
    { id: 'S2-K06', kind: 'SHAPE', x: 0.20, y: 0.62, title: 'the cactus', note: 'The cactus grew a third bud.', patch: swapPatch('s2-cactus') },
    { id: 'S2-K07', kind: 'CONTENT', x: 0.45, y: 0.58, title: 'the pond', note: 'Two koi became three.', patch: swapPatch('s2-koi') },
    { id: 'S2-K08', kind: 'MISSING', x: 0.72, y: 0.60, title: 'the iron bench', note: 'One of the bench’s three legs is gone.', patch: [{ sel: '#s2-bench-leg', attr: 'style', to: 'display:none' }] },
    { id: 'S2-K09', kind: 'MISSING', x: 0.88, y: 0.55, title: 'the butterfly net', note: 'The net that hung on the wall has vanished.', patch: swapPatch('s2-net') },
    { id: 'S2-K10', kind: 'MISSING', x: 0.35, y: 0.82, title: 'the snail', note: 'The snail on the leaf is gone.', patch: swapPatch('s2-snail') },
    { id: 'S2-K11', kind: 'POSITION', x: 0.58, y: 0.80, title: 'the sunflower', note: 'Its head turned from left to right.', patch: swapPatch('s2-sun') },
    { id: 'S2-K12', kind: 'MISSING', x: 0.80, y: 0.84, title: 'the broken pot', note: 'The shards and their spill are swept clean away.', patch: swapPatch('s2-shards') },
  ],
};
