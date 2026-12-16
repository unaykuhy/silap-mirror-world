// World 6 · Desert Observatory -- a brass dome on a dune at night, a campfire, a tent,
// and a sky so full of stars that the constellation has to be counted twice.
import {
  rect, circle, ellipse, line, path, polygon, text, group, dotTexture, star, prng,
} from '../props.js';

const C = {
  sky: '#1B2350',
  skyDeep: '#121838',
  skyHigh: '#2A3468',
  sand: '#E0B45C',
  sandDark: '#C49440',
  sandLight: '#F0CE86',
  brick: '#9C5A3C',
  brickDark: '#7A422C',
  brass: '#C9A227',
  brassLight: '#E8C860',
  fire: '#FF8A3D',
  fireCore: '#FFD98E',
  star: '#FFF4D6',
  tent: '#8E4A3A',
  tentDark: '#6E3428',
  teal: '#4E8C86',
  ink: '#241A10',
  cream: '#F3E9D2',
};

/** A cactus with arms and a crown of petals; the flower is its own element. */
function saguaro(x, baseY, h, flower) {
  return group({},
    rect(x - 16, baseY - h, 32, h, '#4E8C5A', { rx: 16, stroke: C.ink, 'stroke-width': 2 }) +
    path(`M${x - 16} ${baseY - h * 0.55} q-40 0 -40 -34 l0 -30`, 'none', { stroke: '#4E8C5A', 'stroke-width': 24, 'stroke-linecap': 'round' }) +
    path(`M${x + 16} ${baseY - h * 0.4} q38 0 38 -30 l0 -22`, 'none', { stroke: '#4E8C5A', 'stroke-width': 22, 'stroke-linecap': 'round' }) +
    path(`M${x - 8} ${baseY - h} l0 ${-h * 0.6} M${x + 8} ${baseY - h} l0 ${-h * 0.5}`, 'none', { stroke: '#3E7348', 'stroke-width': 2, opacity: 0.7 }) +
    [0, 1, 2, 3, 4].map((i) => line(x - 8, baseY - 14 - i * 26, x - 20, baseY - 18 - i * 26, '#3E7348', { 'stroke-width': 1.6 })).join('') +
    (flower
      ? group({ id: 's6-flower' },
        circle(x, baseY - h - 8, 11, '#F27D9D', { stroke: C.ink, 'stroke-width': 1.4 }) +
        circle(x, baseY - h - 8, 5, C.fireCore) +
        ellipse(x - 10, baseY - h - 2, 7, 4, '#F27D9D', { transform: `rotate(-24 ${x - 10} ${baseY - h - 2})` }) +
        ellipse(x + 10, baseY - h - 2, 7, 4, '#F27D9D', { transform: `rotate(24 ${x + 10} ${baseY - h - 2})` }))
      : group({ id: 's6-flower' }, '') + group({ id: 's6-flower-gone', style: 'display:none' }, '')));
}

/** The camel, in profile, one hump or two. */
function camel(x, y, s, humps) {
  const hump = humps === 2
    ? path(`M${x - s * 0.5} ${y - s * 0.4} q${s * 0.16} ${-s * 0.5} ${s * 0.3} 0 q${s * 0.16} ${-s * 0.5} ${s * 0.3} 0`, 'none', { stroke: C.sandDark, 'stroke-width': s * 0.34, 'stroke-linecap': 'round' })
    : path(`M${x - s * 0.4} ${y - s * 0.4} q${s * 0.22} ${-s * 0.62} ${s * 0.44} 0`, 'none', { stroke: C.sandDark, 'stroke-width': s * 0.34, 'stroke-linecap': 'round' });
  return group({},
    hump +
    ellipse(x, y - s * 0.06, s * 0.56, s * 0.28, C.sandDark, { stroke: C.ink, 'stroke-width': 1.6 }) +
    rect(x - s * 0.46, y - s * 0.04, s * 0.1, s * 0.5, C.sandDark) + rect(x + s * 0.36, y - s * 0.04, s * 0.1, s * 0.5, C.sandDark) +
    path(`M${x + s * 0.5} ${y - s * 0.2} q${s * 0.16} ${-s * 0.4} ${s * 0.3} ${-s * 0.34} q${s * 0.16} ${s * 0.04} ${s * 0.1} ${s * 0.18}`, 'none', { stroke: C.sandDark, 'stroke-width': s * 0.2, 'stroke-linecap': 'round' }) +
    circle(x + s * 0.82, y - s * 0.54, s * 0.09, C.ink) +
    polygon(`${x - s * 0.62} ${y - s * 0.08} ${x - s * 0.72} ${y + s * 0.12} ${x - s * 0.56} ${y + s * 0.1}`, C.sandDark) +
    rect(x - s * 0.24, y - s * 0.3, s * 0.28, s * 0.12, C.teal, { rx: 3 }) +
    path(`M${x - s * 0.24} ${y - s * 0.24} q${s * 0.14} ${s * 0.12} ${s * 0.28} 0`, 'none', { stroke: C.brass, 'stroke-width': 2 }));
}

export default {
  id: 'S6',
  number: 6,
  name: 'Desert Observatory',
  place: 'the dome on the dunes',
  time: 195,
  ambience: 'desert',
  palette: [C.sky, C.sand, C.fire, C.brass],
  owner: 'an astronomer who mapped stars he could not name',
  card: [
    'The mirror belonged to an astronomer who kept a dome in the desert and a camel named Comet.',
    'He catalogued the sky for forty years and left one page blank on purpose, for whatever he had missed.',
    'Jahil filled the blank page with a constellation shaped like a wink.',
  ],
  doodle: { x: 0.93, y: 0.9, lore: 'Jahil drew himself riding the camel, badly, with too many legs. The camel looks embarrassed.' },

  build() {
    const p = [];
    const rnd = prng(606);
    // night sky with a soft band of dust
    p.push(rect(0, 0, 760, 600, C.sky));
    p.push(rect(0, 0, 760, 200, C.skyHigh, { opacity: 0.6 }));
    p.push(rect(0, 200, 760, 140, C.skyDeep, { opacity: 0.5 }));
    p.push(path('M0 120 Q300 190 760 60 L760 150 Q320 260 0 200 Z', '#39406E', { opacity: 0.28 }));
    p.push(dotTexture('s6-grain', '#0B1030', 0.28, 7, 0.9));
    p.push(rect(0, 0, 760, 600, 'url(#s6-grain)'));
    for (let i = 0; i < 110; i++) {
      const x = rnd() * 760;
      const y = rnd() * 330;
      const r = 0.6 + rnd() * 1.8;
      p.push(circle(x, y, r, C.star, { opacity: 0.35 + rnd() * 0.6, class: i % 9 === 0 ? 'anim-twinkle' : '' }));
    }

    // moon, full on the left, crescent on the right (K03)
    p.push(group({ id: 's6-moon-a' },
      circle(430, 80, 30, '#F4E9C0') + circle(420, 72, 5, '#E2D4A2') + circle(440, 92, 3.5, '#E2D4A2') + circle(436, 68, 2.5, '#E2D4A2')));
    p.push(group({ id: 's6-moon-b', style: 'display:none' },
      circle(430, 80, 30, '#F4E9C0') + circle(444, 72, 25, C.skyHigh)));

    // a constellation, one extra star on the left (K01)
    p.push(path('M72 84 L108 62 L146 78 L164 108 L130 124', 'none', { stroke: C.star, 'stroke-width': 1, opacity: 0.5, 'stroke-dasharray': '3 4' }));
    for (const [x, y, r] of [[72, 84, 2.6], [108, 62, 2.2], [146, 78, 2.8], [164, 108, 2.2], [130, 124, 2.4]]) p.push(star(x, y, r, C.star));
    p.push(group({ id: 's6-consteall' }, star(94, 104, 2, C.star, { opacity: 0.9 })));

    // shooting star, left only (K02)
    p.push(group({ id: 's6-shoot' },
      line(300, 44, 258, 86, C.star, { 'stroke-width': 2.4, 'stroke-linecap': 'round' }) +
      line(300, 44, 274, 70, C.star, { 'stroke-width': 1, opacity: 0.5 }) +
      circle(300, 44, 3, C.star)));

    // dunes, three layers
    p.push(path('M0 330 Q180 300 380 336 T760 320 L760 600 L0 600 Z', C.sandDark));
    p.push(path('M0 368 Q220 330 460 380 T760 356 L760 600 L0 600 Z', C.sand));
    p.push(path('M0 470 Q240 430 500 476 T760 452 L760 600 L0 600 Z', C.sandLight));
    p.push(path('M120 372 q60 -8 120 0', 'none', { stroke: C.sandDark, 'stroke-width': 2, opacity: 0.4 }));
    p.push(path('M420 392 q70 -8 140 0', 'none', { stroke: C.sandDark, 'stroke-width': 2, opacity: 0.4 }));

    // the dome, right, with its slit (K04)
    p.push(ellipse(610, 310, 200, 170, C.brick, { stroke: C.ink, 'stroke-width': 2.5 }));
    p.push(path('M410 310 A200 170 0 0 1 810 310 Z', C.brick, { stroke: C.ink, 'stroke-width': 2.5 }));
    for (let i = 0; i < 9; i++) {
      p.push(path(`M${410 + i * 22} 300 Q610 ${90 + i * 4} ${810 - i * 22} 300`, 'none', { stroke: C.brickDark, 'stroke-width': 1.5, opacity: 0.6 }));
    }
    p.push(rect(410, 300, 400, 18, C.brickDark, { rx: 2 }));
    p.push(rect(500, 318, 90, 120, C.brickDark, { rx: 3 }));
    p.push(rect(508, 326, 74, 104, '#241A10', { rx: 2 }));
    p.push(circle(545, 380, 4, C.brass));
    // the slit: open shows sky, closed shows panels
    p.push(group({ id: 's6-slit-a' },
      path('M540 160 Q610 96 680 160 L668 210 Q610 176 552 210 Z', '#0E1430', { stroke: C.ink, 'stroke-width': 2 }) +
      star(610, 150, 3, C.star) + star(590, 172, 2, C.star)));
    p.push(group({ id: 's6-slit-b', style: 'display:none' },
      path('M540 160 Q610 96 680 160 L668 210 Q610 176 552 210 Z', '#7A422C', { stroke: C.ink, 'stroke-width': 2 }) +
      path('M610 104 L610 190 M566 132 L610 170 L654 132', 'none', { stroke: C.brickDark, 'stroke-width': 2 })));

    // the great telescope, poking out of the dome on a tripod (K07)
    p.push(group({ id: 's6-scope' },
      line(520, 280, 500, 360, C.brass, { 'stroke-width': 7, 'stroke-linecap': 'round' }) +
      line(556, 280, 556, 368, C.brass, { 'stroke-width': 7, 'stroke-linecap': 'round' }) +
      group({ id: 's6-scope-leg3' }, line(538, 280, 590, 356, C.brass, { 'stroke-width': 7, 'stroke-linecap': 'round' })) +
      group({ transform: 'rotate(-28 540 270)' },
        rect(500, 258, 100, 26, C.brass, { rx: 12, stroke: C.ink, 'stroke-width': 2 }) +
        rect(592, 252, 22, 38, C.brassLight, { rx: 6, stroke: C.ink, 'stroke-width': 2 }) +
        rect(488, 262, 18, 18, C.brickDark, { rx: 4, stroke: C.ink, 'stroke-width': 1.5 }) +
        circle(540, 271, 4, C.ink))));

    // the tent, left, door closed or open (K06)
    p.push(path('M120 420 L225 254 L330 420 Z', C.tent, { stroke: C.ink, 'stroke-width': 2.5 }));
    p.push(path('M225 254 L330 420 L290 420 L225 300 Z', C.tentDark, { opacity: 0.6 }));
    p.push(path('M120 420 L225 254 L192 420 Z', C.tentDark, { opacity: 0.4 }));
    p.push(line(225, 254, 225, 208, C.wood, { 'stroke-width': 3 }));
    p.push(path('M225 208 l34 10 -34 12 Z', C.teal, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(group({ id: 's6-door-a' },
      path('M196 420 L225 320 L254 420 Z', C.tentDark, { stroke: C.ink, 'stroke-width': 2 }) +
      line(225, 330, 225, 414, C.brass, { 'stroke-width': 1.4, opacity: 0.5 })));
    p.push(group({ id: 's6-door-b', style: 'display:none' },
      path('M196 420 L225 320 L254 420 Z', '#3A1F18', { stroke: C.ink, 'stroke-width': 2 }) +
      path('M196 420 L225 320 L206 420 Z', C.tentDark, { stroke: C.ink, 'stroke-width': 1.6 }) +
      path('M254 420 L225 320 L244 420 Z', C.tentDark, { stroke: C.ink, 'stroke-width': 1.6 }) +
      rect(214, 372, 10, 14, C.fire, { opacity: 0.55, rx: 3 })));

    // the cactus at the far left, its flower a difference (K05)
    p.push(saguaro(74, 440, 176, true));
    p.push(group({ id: 's6-cactus-flower-hide', style: 'display:none' }, ''));

    // the campfire, big flame or small (K08)
    p.push(ellipse(392, 498, 70, 16, C.sandDark, { opacity: 0.6 }));
    p.push(path('M340 500 L444 500 L430 486 L354 486 Z', C.wood, { stroke: C.ink, 'stroke-width': 2 }));
    p.push(path('M352 490 L432 498 M432 490 L352 498', 'none', { stroke: C.woodDark, 'stroke-width': 6, 'stroke-linecap': 'round' }));
    p.push(group({ id: 's6-fire-a' },
      path('M392 470 q-34 -26 -18 -58 q6 18 20 18 q-4 -30 14 -40 q-2 26 16 36 q16 12 6 34 q-8 18 -38 10 Z', C.fire, { class: 'anim-fire' }) +
      path('M392 468 q-16 -14 -8 -32 q4 10 12 10 q0 -16 8 -22 q0 14 10 20 q8 8 2 18 q-6 10 -24 6 Z', C.fireCore, { class: 'anim-fire' })));
    p.push(group({ id: 's6-fire-b', style: 'display:none' },
      path('M392 490 q-16 -12 -8 -28 q4 8 10 8 q-2 -14 8 -20 q0 12 8 18 q8 6 2 16 q-6 10 -20 6 Z', C.fire, { class: 'anim-fire' }) +
      path('M392 488 q-8 -6 -4 -16 q4 4 6 4 q0 -8 6 -10 q0 8 4 10 q4 4 0 10 q-4 4 -12 2 Z', C.fireCore, { class: 'anim-fire' })));
    p.push(circle(392, 470, 42, C.fire, { opacity: 0.12 }));
    p.push(circle(372, 520, 4, C.brass) + circle(412, 524, 3, C.brass));

    // table with map and hourglass (K09, K10)
    p.push(rect(330, 430, 190, 12, C.wood, { stroke: C.ink, 'stroke-width': 1.8 }));
    p.push(rect(338, 442, 10, 66, C.woodDark) + rect(500, 442, 10, 66, C.woodDark));

    // hourglass: upright, then turned over (K09)
    p.push(group({ id: 's6-glass-a' },
      rect(320, 378, 34, 6, C.wood, { rx: 2 }) + rect(320, 424, 34, 6, C.wood, { rx: 2 }) +
      path('M324 384 L350 384 L338 402 L350 420 L324 420 L336 402 Z', '#B9D8E8', { opacity: 0.55, stroke: C.ink, 'stroke-width': 1.2 }) +
      path('M327 418 L347 418 L337 404 Z', C.sandDark) + path('M330 388 L344 388 L337 396 Z', C.sandDark, { opacity: 0.7 })));
    p.push(group({ id: 's6-glass-b', style: 'display:none' },
      rect(320, 378, 34, 6, C.wood, { rx: 2 }) + rect(320, 424, 34, 6, C.wood, { rx: 2 }) +
      path('M324 384 L350 384 L338 402 L350 420 L324 420 L336 402 Z', '#B9D8E8', { opacity: 0.55, stroke: C.ink, 'stroke-width': 1.2 }) +
      path('M327 386 L347 386 L337 400 Z', C.sandDark) + path('M331 416 L343 416 L337 408 Z', C.sandDark, { opacity: 0.7 })));

    // star map: rolled, then open (K10)
    p.push(group({ id: 's6-map-a' },
      rect(430, 410, 74, 14, C.paper, { rx: 7, stroke: C.ink, 'stroke-width': 1.5 }) +
      ellipse(430, 417, 5, 8, C.paperDim, { stroke: C.ink, 'stroke-width': 1.2 }) +
      ellipse(504, 417, 5, 8, C.paperDim, { stroke: C.ink, 'stroke-width': 1.2 }) +
      line(446, 417, 488, 417, C.teal, { 'stroke-width': 2 })));
    p.push(group({ id: 's6-map-b', style: 'display:none' },
      polygon('424 418 512 402 520 434 432 446', C.paper, { stroke: C.ink, 'stroke-width': 1.4 }) +
      circle(456, 424, 2.4, C.teal) + circle(482, 416, 2, C.teal) + circle(498, 428, 2.6, C.teal) + circle(444, 434, 1.8, C.teal) +
      path('M456 424 L482 416 L498 428 M444 434 L456 424', 'none', { stroke: C.teal, 'stroke-width': 1, 'stroke-dasharray': '3 3' }) +
      path('M430 440 q30 -8 70 -4', 'none', { stroke: C.brass, 'stroke-width': 1.2, opacity: 0.6 })));

    // a candle stub on the table
    p.push(rect(392, 414, 8, 16, C.cream, { rx: 2, stroke: C.ink, 'stroke-width': 1 }));
    p.push(ellipse(396, 409, 3, 5, C.fireCore));
    p.push(circle(396, 407, 8, C.fireCore, { opacity: 0.2 }));

    // camel at right, one hump or two (K11)
    p.push(group({ id: 's6-camel-a' }, camel(600, 500, 74, 1)));
    p.push(group({ id: 's6-camel-b', style: 'display:none' }, camel(600, 500, 74, 2)));

    // flag by the dome
    p.push(line(704, 214, 704, 330, C.woodDark, { 'stroke-width': 3 }));
    p.push(path('M704 218 l40 12 -40 12 Z', C.teal, { stroke: C.ink, 'stroke-width': 1.4 }));

    // scattered rocks and a tiny scorpion
    for (const [x, y, s] of [[180, 520, 12], [260, 556, 18], [470, 540, 10], [700, 540, 16], [90, 560, 14]]) {
      p.push(ellipse(x, y, s, s * 0.55, C.sandDark, { stroke: C.ink, 'stroke-width': 1.4 }));
      p.push(ellipse(x - s * 0.3, y - s * 0.2, s * 0.4, s * 0.2, C.sand, { opacity: 0.7 }));
    }
    p.push(path('M250 500 q10 -10 20 0 q10 10 20 0', 'none', { stroke: '#8A4A2E', 'stroke-width': 2.4 }));
    p.push(circle(250, 500, 3, '#8A4A2E') + path('M270 500 l-8 -8 M270 500 l8 -8', 'none', { stroke: '#8A4A2E', 'stroke-width': 1.6 }));

    // a tuft of dry grass
    for (let i = 0; i < 6; i++) p.push(path(`M${310 + i * 8} 556 q${-4 + i} -22 ${-10 + i * 3} -34`, 'none', { stroke: C.sandDark, 'stroke-width': 1.6 }));

    // a small lantern by the tent
    p.push(line(352, 420, 352, 448, C.woodDark, { 'stroke-width': 1.4 }));
    p.push(polygon('342 448 362 448 366 470 338 470', C.brass, { stroke: C.ink, 'stroke-width': 1.4 }));
    p.push(ellipse(352, 459, 5, 7, C.fireCore, { opacity: 0.9 }));


    // --- density pass: a whole camp under a crowded sky ---
    for(let i=0;i<110;i++){const x=(i*97)%752+4,y=(i*53)%300+8;p.push(circle(x,y,i%7===0?2.4:1.3,C.star,{opacity:.45+((i%5)*.12)}));}
    for(const [x,y] of [[90,70],[250,44],[470,86],[650,52],[700,150],[150,160]])p.push(star(x,y,7,C.star,{opacity:.9}));
    for(const cx of [44,690]){
      p.push(rect(cx,330,26,150,C.teal,{rx:13,stroke:C.ink,'stroke-width':2}));
      p.push(path(`M${cx} 386 q-34 4 -30 -38`, 'none',{stroke:C.teal,'stroke-width':17,'stroke-linecap':'round'}));
      p.push(path(`M${cx+26} 406 q34 4 30 -44`,'none',{stroke:C.teal,'stroke-width':17,'stroke-linecap':'round'}));
      p.push(circle(cx+13,322,8,'#E86A8A',{stroke:C.ink,'stroke-width':1.4}));}
    for(let i=0;i<26;i++){const x=20+((i*89)%720),y=486+((i*43)%96);
      p.push(ellipse(x,y,16+((i%4)*6),8+((i%3)*3),i%2?C.sandDark:C.brick,{opacity:.9}));
      if(i%4===0)p.push(path(`M${x} ${y-6} q4 -18 12 -24 M${x} ${y-6} q-6 -16 -14 -20`,'none',{stroke:C.teal,'stroke-width':3,'stroke-linecap':'round'}));}
    p.push(polygon('86,470 196,470 141,382',C.tent,{stroke:C.ink,'stroke-width':2}));
    p.push(polygon('122,470 160,470 141,414',C.tentDark));
    p.push(line(141,382,141,470,C.ink,{'stroke-width':2}));
    for(let i=0;i<7;i++)p.push(circle(100+i*14,452,4,C.fireCore,{opacity:.95}));
    p.push(rect(560,452,92,58,C.brick,{rx:4,stroke:C.ink,'stroke-width':2}));
    p.push(line(560,481,652,481,C.brickDark,{'stroke-width':3}));p.push(line(606,452,606,510,C.brickDark,{'stroke-width':3}));
    p.push(text(606,442,'SUPPLIES',{fill:C.cream,'font-family':'Georgia, serif','font-size':10,'text-anchor':'middle'}));
    for(const [x,y] of [[300,520],[452,540],[220,556]]){
      p.push(ellipse(x,y,44,12,C.ink,{opacity:.55}));
      for(let j=0;j<6;j++)p.push(path(`M${x-34+j*13} ${y} q7 -${26+((j%3)*12)} 14 0 z`,j%2?C.fire:C.fireCore,{opacity:.95}));}
    p.push(path('M0 600 Q190 520 380 566 T760 548 L760 600 Z',C.sandDark,{opacity:.65}));
    p.push(path('M0 600 Q240 548 470 580 T760 574 L760 600 Z',C.sand,{opacity:.8}));
    for(let i=0;i<16;i++)p.push(ellipse(36+i*46,574+((i%3)*8),18,4,C.sandLight,{opacity:.7}));


    // --- density pass 2: foreground frame, bunting, shelves, clutter ---
    for(let i=0;i<24;i++){const x=16+i*32;p.push(polygon(`${x},0 ${x+16},0 ${x+8},26`,[C.fire,C.brass,C.teal,C.cream][i%4],{opacity:.92}));}
    for(const sx of [8,612]){
      p.push(rect(sx,150,140,10,[C.fire,C.brass,C.teal,C.cream][0],{rx:3,opacity:.95}));
      p.push(rect(sx,262,140,10,[C.fire,C.brass,C.teal,C.cream][1],{rx:3,opacity:.95}));
      for(let i=0;i<5;i++){const x=sx+16+i*27;
        p.push(rect(x,112,20,38,[C.fire,C.brass,C.teal,C.cream][i%4],{rx:3}));
        p.push(circle(x+10,104,9,[C.fire,C.brass,C.teal,C.cream][(i+1)%4]));
        p.push(rect(x,224,20,38,[C.fire,C.brass,C.teal,C.cream][(i+2)%4],{rx:3}));
        p.push(circle(x+10,216,9,[C.fire,C.brass,C.teal,C.cream][(i+3)%4]));}}
    for(let i=0;i<40;i++){const x=18+((i*71)%724),y=520+((i*29)%66);
      p.push(ellipse(x,y,17,7,[C.fire,C.brass,C.teal,C.cream][i%4],{opacity:.55}));}
    for(const [x,y] of [[70,560],[690,560],[380,578]]){
      p.push(rect(x-52,y-26,104,52,[C.fire,C.brass,C.teal,C.cream][3],{rx:7,opacity:.92}));
      p.push(rect(x-52,y-26,104,14,[C.fire,C.brass,C.teal,C.cream][0],{rx:7}));
      p.push(circle(x-26,y+8,10,[C.fire,C.brass,C.teal,C.cream][1]));p.push(circle(x+2,y+8,10,[C.fire,C.brass,C.teal,C.cream][2]));p.push(circle(x+30,y+8,10,[C.fire,C.brass,C.teal,C.cream][0]));}
    p.push(rect(300,8,160,30,[C.fire,C.brass,C.teal,C.cream][3],{rx:15,opacity:.95}));
    p.push(text(380,29,'OBSERVATORY',{fill:'#1A1426','font-family':'Georgia, serif','font-size':15,'text-anchor':'middle','letter-spacing':3,'font-weight':'bold'}));
    for(let i=0;i<18;i++){const x=26+i*42;p.push(circle(x,492+((i%2)*12),6,[C.fire,C.brass,C.teal,C.cream][i%4],{opacity:.9}));}

    return p.join('');
  },

  diffs: [
    { id: 'S6-K01', kind: 'MISSING', x: 0.124, y: 0.173, title: 'the constellation', note: 'One star of the constellation has gone out.', patch: [{ sel: '#s6-consteall', attr: 'style', to: 'display:none' }] },
    { id: 'S6-K02', kind: 'MISSING', x: 0.395, y: 0.073, title: 'the shooting star', note: 'The falling star is missing from the reflection.', patch: [{ sel: '#s6-shoot', attr: 'style', to: 'display:none' }] },
    { id: 'S6-K03', kind: 'SHAPE', x: 0.566, y: 0.133, title: 'the moon', note: 'The full moon thinned into a crescent.', patch: [{ sel: '#s6-moon-a', attr: 'style', to: 'display:none' }, { sel: '#s6-moon-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S6-K04', kind: 'SHAPE', x: 0.80, y: 0.24, title: 'the dome slit', note: 'The dome’s opening is closed in the reflection.', patch: [{ sel: '#s6-slit-a', attr: 'style', to: 'display:none' }, { sel: '#s6-slit-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S6-K05', kind: 'MISSING', x: 0.097, y: 0.43, title: 'the cactus flower', note: 'The pink bloom at the top of the cactus is gone.', patch: [{ sel: '#s6-flower', attr: 'style', to: 'display:none' }] },
    { id: 'S6-K06', kind: 'SHAPE', x: 0.296, y: 0.62, title: 'the tent door', note: 'The tent flap, shut on the left, now stands open.', patch: [{ sel: '#s6-door-a', attr: 'style', to: 'display:none' }, { sel: '#s6-door-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S6-K07', kind: 'CONTENT', x: 0.73, y: 0.53, title: 'the telescope tripod', note: 'Three legs became two: one is gone.', patch: [{ sel: '#s6-scope-leg3', attr: 'style', to: 'display:none' }] },
    { id: 'S6-K08', kind: 'SHAPE', x: 0.516, y: 0.79, title: 'the campfire', note: 'The fire burned tall; now it is small.', patch: [{ sel: '#s6-fire-a', attr: 'style', to: 'display:none' }, { sel: '#s6-fire-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S6-K09', kind: 'ROTATE', x: 0.443, y: 0.67, title: 'the hourglass', note: 'The hourglass was turned upside down.', patch: [{ sel: '#s6-glass-a', attr: 'style', to: 'display:none' }, { sel: '#s6-glass-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S6-K10', kind: 'SHAPE', x: 0.62, y: 0.70, title: 'the star map', note: 'The rolled map is spread open on the table.', patch: [{ sel: '#s6-map-a', attr: 'style', to: 'display:none' }, { sel: '#s6-map-b', attr: 'style', to: 'display:inline' }] },
    { id: 'S6-K11', kind: 'CONTENT', x: 0.79, y: 0.81, title: 'the camel', note: 'The camel grew a second hump.', patch: [{ sel: '#s6-camel-a', attr: 'style', to: 'display:none' }, { sel: '#s6-camel-b', attr: 'style', to: 'display:inline' }] },
  ],
};
