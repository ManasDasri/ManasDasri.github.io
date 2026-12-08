'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// The footer: pixel art of a lake at the edge of the mountains, at night (dusk in light mode).
// A milky way and a ringed planet over four ridges, pine forest mirrored in the lake, a dock
// and a rowboat, a wooden farmhouse with a windmill turning beside it, and by a stone-ringed
// campfire two people on logs: me with a laptop, and a friend with a mug, whose figure links
// to her site. A cat sleeps by the fire; fireflies drift over the grass.
// While the scene is in view, the two of them chat, a line every few seconds, the last three showing.
// The chat comes in conversations (`sessions`, written before each build by scripts/camp-talk.mjs): one plays, they go quiet for a while, then the next starts.
// Everything is drawn into a canvas at one art pixel per PX css px and scaled up crisp; the
// still parts are drawn once per size and theme, and the fire, smoke, sparks, water, windmill,
// fireflies and stars move at about ten frames a second, only on screen, and hold still with
// reduced motion.

const PX = 2;
const HER_SITE = 'https://anushreekasturi.vercel.app/';

const C = {
  ridge: [[158, 156, 192], [118, 116, 158], [86, 86, 124], [60, 62, 94]], snow: [232, 234, 246],
  pineFar: [44, 52, 74], pineNear: [30, 36, 54], tree: [18, 24, 30], treeLit: [44, 46, 40],
  grass: [36, 48, 42], grass2: [46, 62, 50], grass3: [28, 38, 34], blade: [64, 86, 60],
  wall: [128, 68, 54], plank: [100, 52, 44], roof: [54, 46, 56], shingle: [40, 34, 44], trim: [214, 204, 184],
  steel: [78, 78, 90], stone: [112, 108, 114], stoneHi: [156, 150, 156], log: [92, 60, 40], logDk: [58, 38, 26], logEnd: [176, 132, 88],
  reed: [62, 74, 46], cattail: [112, 70, 40], wood: [102, 76, 56], woodDk: [70, 52, 38], boat: [150, 70, 60],
  flowerP: [240, 120, 160], flowerY: [250, 222, 110], fly: [222, 255, 140],
  red: [214, 64, 40], orange: [255, 122, 26], yellow: [255, 214, 90], white: [255, 246, 214],
};
// sprites; letters are palette keys below, '.' is empty
const ME = [
  '....hhhh......',
  '...hhhhhh.....',
  '...hhhhsss....',
  '...hhhssse....',
  '....hssss.....',
  '.....sss......',
  '...cccccc.....',
  '..cccccccc....',
  '..cccccccccg..',
  '..dccccccsggw.',
  '..dcccccssgwg.',
  '..ddcccjjjlllll',
  '...jjjjjjjjj..',
  '...jjj....jjb.',
  '.ooooooooooo..',
  '..ppppppppp...',
];
const HER = [
  '......hhhh....',
  '.....hhhhhhf..',
  '....essshhhhh.',
  '....sssshhhhh.',
  '.....sssshhhhh',
  '......sshhhhh.',
  '....rrrrrhhhh.',
  '..mm.rrrrrrh..',
  '..mmsrrrrrrr..',
  '...rrrrrrrrr..',
  '...rrrrjjjrr..',
  '..jjjjjjjjjj..',
  '.bbjjj..jjj...',
  '.bb.....bb....',
  '..ooooooooooo.',
  '...ppppppppp..',
];
const CAT = [ // curled up asleep, ears up, tail wrapped round
  '.a.a....',
  '.aaa....',
  'aaaaaaa.',
  'aaaAaAaa',
  '.aaaaaaa',
];
const SPRITE = {
  h: [34, 26, 24], s: [226, 172, 132], e: [30, 24, 24], c: [62, 84, 146], d: [46, 62, 112], j: [42, 46, 72], b: [30, 30, 34],
  g: [120, 160, 255], w: [210, 226, 255], l: [150, 150, 160], o: [92, 60, 40], p: [58, 38, 26],
  r: [196, 86, 104], m: [232, 232, 236], f: [240, 120, 160], a: [226, 140, 64], A: [170, 96, 40],
};

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bayer = (x, y) => (BAYER[((y | 0) & 3) * 4 + ((x | 0) & 3)] + 0.5) / 16;
const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
// a gradient in a few flat steps, dithered between them: the pixel-art look
const steps = (a, b, t, x, y, n = 6) => { const q = Math.max(0, Math.min(1, t)) * n, i = Math.floor(q); return mix(a, b, Math.min(n, i + (q - i > bayer(x, y) ? 1 : 0)) / n); };
const token = (n) => getComputedStyle(document.documentElement).getPropertyValue(`--c-${n}`).trim().split(/\s+/).map(Number);

// where things sit, in art pixels; shared by the drawing and the hover targets
function layout(W, H) {
  const hz = Math.round(H * 0.5), shore = Math.round(H * 0.67);
  const fire = { x: Math.round(W * 0.36), y: Math.round(H * 0.9) };
  return {
    hz, shore, fire,
    me: { x: fire.x - 27, y: fire.y - 13 },
    her: { x: fire.x + 11, y: fire.y - 13 },
    cat: { x: fire.x + 26, y: fire.y - 1 },
    house: { x: Math.round(W * 0.56), y: Math.round(H * 0.85), w: 46, h: 20 },
    mill: { x: Math.round(W * 0.56) + 62, y: Math.round(H * 0.8), h: Math.round(H * 0.3) },
    dock: Math.round(W * 0.86),
    planet: { x: Math.round(W * 0.8), y: Math.round(H * 0.2), r: Math.max(6, Math.round(H * 0.075)) },
  };
}

function makeCanvas(W, H) {
  const img = new ImageData(W, H), d = img.data;
  return {
    img, d,
    set(x, y, c) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= W || y >= H) return; const i = (y * W + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; },
    get(x, y) { const i = (Math.max(0, Math.min(H - 1, y | 0)) * W + Math.max(0, Math.min(W - 1, x | 0))) * 4; return [d[i], d[i + 1], d[i + 2]]; },
  };
}

// a pine: tiers of jagged needles, widest at the bottom
function pine(set, x0, base, h, col, seed, lit) {
  const tiers = Math.max(2, Math.round(h / 7));
  for (let y = 0; y < h; y++) {
    const ty = y / h, tier = (ty * tiers) % 1;
    const w = Math.round((0.12 + 0.88 * ty) * h * 0.24 * (0.55 + 0.45 * tier));
    for (let k = -w; k <= w; k++) {
      if (Math.abs(k) === w && rnd(seed + y * 3 + k) > 0.55) continue;
      set(x0 + k, base - h + y, lit && k > w * 0.4 && rnd(seed + y + k * 7) > 0.5 ? lit : col);
    }
  }
  for (let y = 0; y < Math.max(2, h * 0.1); y++) set(x0, base - y, C.logDk);
}

// the parts that don't move: sky (without its stars' twinkle), ridges, far forest; and,
// separately, the near shore and everything on it (with alpha, laid over the water each frame)
function paintStill(W, H, dark) {
  const L = layout(W, H);
  const paper = token('paper');
  const sky = makeCanvas(W, H), fg = makeCanvas(W, H);
  const amb = dark ? 0.62 : 0.95; // how much light the night leaves on things
  const top = dark ? [16, 18, 40] : [228, 228, 242], low = dark ? [74, 58, 108] : [252, 206, 188];

  for (let y = 0; y < L.hz; y++) for (let x = 0; x < W; x++) {
    let c = steps(top, low, (y / L.hz) ** 1.6, x, y, 7);
    // the milky way, a dusty band across the sky
    if (dark) {
      const band = Math.exp(-(((y - L.hz * 0.15 - x * 0.22) / (H * 0.09)) ** 2));
      const dust = rnd(x * 31 + y * 17) * 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(x * 0.21 + Math.sin(y * 0.3) * 2));
      if (dust < band * 0.55) c = mix(c, [150, 150, 210], 0.12 + 0.18 * band);
      if (rnd(x * 13 + y * 71) > 1 - band * 0.06) c = [230, 230, 255];
    }
    // thin clouds low in the sky
    const cl = Math.sin(x * 0.03 + y * 0.4) + Math.sin(x * 0.011 - 2) * 1.4;
    if (y > L.hz * 0.55 && y < L.hz * 0.8 && cl > 1.6 && (y & 1)) c = mix(c, dark ? [110, 96, 150] : [255, 226, 214], 0.5);
    // melt the top into the page
    sky.set(x, y, steps(paper, c, y / (L.hz * 0.35), x, y, 5));
  }
  // the ringed planet, lit from the left, with bands
  const P = L.planet, pc = dark ? [120, 150, 255] : [70, 100, 220];
  for (let y = -P.r * 2; y <= P.r * 2; y++) for (let x = -P.r * 3; x <= P.r * 3; x++) {
    const r = Math.hypot(x, y), ring = Math.hypot(x, (y + x * 0.28) * 3.4);
    const onRing = ring > P.r * 1.45 && ring < P.r * 2.15 && Math.floor(ring * 1.3) % 4 !== 0;
    if (r <= P.r && !(onRing && y + x * 0.28 > 0)) {
      const lit = 0.5 + 0.5 * ((-x - y * 0.8) / (P.r * 1.3));
      const band = Math.floor((y + P.r) * 1.4 + Math.sin(x * 0.5)) % 4 === 0 ? 0.15 : 0;
      sky.set(P.x + x, P.y + y, steps(scale(pc, 0.35), mix(pc, [255, 255, 255], 0.35 + band), lit, x, y, 5));
    } else if (onRing && (r > P.r || y + x * 0.28 > 0)) sky.set(P.x + x, P.y + y, mix(pc, [255, 255, 255], 0.45 - (ring > P.r * 1.8 ? 0.2 : 0)));
  }
  // four ridges, paler further back, rocks striped, facets toward the planet lit, snow on the far peaks
  [[0.16, 0.2, 0.04, 1], [0.26, 0.16, 0.06, 2], [0.34, 0.13, 0.09, 3], [0.42, 0.08, 0.14, 4]].forEach(([b, a, f, s], i) => {
    const topY = (x) => Math.round(H * (b + a * (0.5 + 0.32 * Math.sin(x * f + s * 4) + 0.16 * Math.sin(x * f * 2.9 + s) + 0.1 * Math.abs(Math.sin(x * f * 6.1 + s * 2)))));
    const col = mix(scale(C.ridge[i], dark ? 0.55 : 1), low, 0.12 * (3 - i));
    for (let x = 0; x < W; x++) {
      const y0 = topY(x), slope = topY(x + 2) - topY(x - 2);
      for (let y = y0; y < L.hz; y++) {
        let c = col;
        if (slope > 0 && y - y0 < 10 + slope * 3) c = mix(col, low, 0.22 * (1 - bayer(x, y) * 0.6));
        if (rnd(x * 1.7 + s) > 0.9 && (y + x) % 3 === 0) c = scale(c, 0.9);
        if (i < 2 && y - y0 < 5 - Math.abs(slope) + (rnd(x + s * 9) * 3) && y0 < H * (b + a * 0.55)) c = scale(C.snow, dark ? 0.7 : 1);
        sky.set(x, y, c);
      }
    }
  });
  // forest on the far shore, two rows
  for (let x = -4; x < W + 4; x += 3 + Math.floor(rnd(x) * 3)) pine(sky.set, x, L.hz - 2, 6 + Math.floor(rnd(x + 40) * 8), scale(C.pineFar, amb), x);
  for (let x = -2; x < W + 4; x += 2 + Math.floor(rnd(x + 9) * 4)) pine(sky.set, x, L.hz, 4 + Math.floor(rnd(x + 70) * 7), scale(C.pineNear, amb), x + 500);

  // ---- the near shore (fg) ----
  const f = fg.set, A = (c) => scale(c, amb);
  for (let y = L.shore; y < H; y++) for (let x = 0; x < W; x++) {
    const n = rnd(Math.floor(x / 3) * 7 + Math.floor(y / 2) * 13);
    f(x, y, A(n > 0.8 ? C.grass2 : n < 0.15 ? C.grass3 : steps(C.grass, C.grass3, (y - L.shore) / (H - L.shore), x, y, 3)));
  }
  for (let x = 0; x < W; x++) { // a ragged edge and blades of grass
    const e = Math.floor(rnd(x * 3.3) * 2.2);
    for (let k = 0; k < e; k++) f(x, L.shore - 1 - k, A(C.grass));
    if (rnd(x + 77) > 0.55) for (let k = 0; k < 1 + rnd(x + 5) * 3; k++) f(x, L.shore - 2 - k, A(C.blade));
  }
  for (let i = 0; i < W * 0.5; i++) { // tufts, flowers and pebbles over the ground
    const x = Math.floor(rnd(i * 5.1) * W), y = L.shore + 3 + Math.floor(rnd(i * 2.7) * (H - L.shore - 4)), r = rnd(i + 11);
    if (r < 0.6) { f(x, y, A(C.blade)); f(x - 1, y + 1, A(C.blade)); f(x + 1, y + 1, A(C.blade)); }
    else if (r < 0.8) { f(x, y, A(r < 0.7 ? C.flowerP : C.flowerY)); f(x, y + 1, A(C.blade)); }
    else { f(x, y, A(C.stone)); f(x + 1, y, A(C.stone)); f(x, y - 1, A(C.stoneHi)); }
  }
  // reeds and cattails at the water's edge
  for (let x = 4; x < W * 0.28; x += 1 + Math.floor(rnd(x) * 3)) {
    const h = 4 + Math.floor(rnd(x + 3) * 8);
    for (let k = 0; k < h; k++) f(x + (k > h * 0.7 && rnd(x) > 0.5 ? 1 : 0), L.shore - k, A(C.reed));
    if (rnd(x + 8) > 0.6) for (let k = 0; k < 3; k++) f(x, L.shore - h + k, A(C.cattail));
  }
  // the dock running out into the lake, and a rowboat tied to it
  const jy = L.shore - 4;
  for (let x = L.dock - 34; x <= L.dock + 4; x++) {
    f(x, jy, A(x % 4 ? C.wood : C.woodDk)); f(x, jy + 1, A(C.woodDk));
    if ((x - L.dock) % 9 === 0) for (let k = 2; k < 7; k++) f(x, jy + k, A(C.woodDk));
  }
  f(L.dock - 33, jy - 1, A(C.woodDk)); f(L.dock - 33, jy - 2, A(C.woodDk));
  const bx = L.dock - 46, by = L.shore - 6;
  for (let y = 0; y < 4; y++) for (let x = -7 + y; x <= 7 - y; x++) f(bx + x, by + y, A(y === 0 ? C.logEnd : x < -3 || x > 3 ? C.boat : scale(C.boat, 0.8)));
  for (let x = -5; x <= 5; x++) if (x % 3 === 0) f(bx + x, by - 1, A(C.wood));

  // the windmill: a lattice tower; its blades turn (drawn each frame)
  const M = L.mill;
  for (let y = 0; y < M.h; y++) {
    const w = Math.round(1 + (y / M.h) * 6);
    f(M.x - w, M.y - M.h + y, A(C.steel)); f(M.x + w, M.y - M.h + y, A(C.steel));
    if (y % 6 < 1) for (let k = -w; k <= w; k++) f(M.x + k, M.y - M.h + y, A(C.steel));
    if (y % 6 >= 1) { const k = Math.round(-w + ((y % 6) / 6) * 2 * w); f(M.x + k, M.y - M.h + y, A(C.steel)); f(M.x - k, M.y - M.h + y, A(C.steel)); }
  }
  for (let k = 0; k < 7; k++) f(M.x + k + 1, M.y - M.h - 1, A(C.steel)); // tail vane
  for (let k = 0; k < 4; k++) f(M.x + 7, M.y - M.h - 3 + k, A(C.trim));

  // the fence, running off to the right
  for (let x = L.house.x + L.house.w + 2; x < W; x++) {
    const y = L.house.y - 2 + Math.round((x - L.house.x) * 0.04);
    f(x, y - 5, A(C.wood)); f(x, y - 2, A(C.wood));
    if ((x - L.house.x) % 7 === 0) for (let k = 0; k < 8; k++) f(x, y - 7 + k, A(C.woodDk));
  }
  // the farmhouse: plank walls, shingled gable, brick chimney, porch, two lit windows and a door
  const Hs = L.house;
  for (let y = 0; y < Hs.h; y++) for (let x = 0; x < Hs.w; x++) f(Hs.x + x, Hs.y - y, A(y % 3 === 0 ? C.plank : C.wall));
  for (let x = 0; x < Hs.w; x += 15) for (let y = 0; y < Hs.h; y++) f(Hs.x + x, Hs.y - y, A(C.plank));
  const peak = Math.round(Hs.w / 2) + 3;
  for (let j = 0; j < peak; j++) for (let x = -3 + j; x < Hs.w + 3 - j; x++) {
    const y = Hs.y - Hs.h - j;
    f(Hs.x + x, y, A(j % 3 === 0 || (x + (Math.floor(j / 3) % 2) * 2) % 4 === 0 ? C.shingle : C.roof));
  }
  for (let x = -3; x < Hs.w + 3; x++) f(Hs.x + x, Hs.y - Hs.h, A(C.trim));
  for (let y = 0; y < 9; y++) for (let x = 0; x < 4; x++) f(Hs.x + Hs.w - 11 + x, Hs.y - Hs.h - 8 - y, A((y + (x > 1 ? 1 : 0)) % 3 === 0 ? [90, 50, 44] : [140, 70, 58]));
  for (let x = -1; x < 5; x++) f(Hs.x + Hs.w - 11 + x, Hs.y - Hs.h - 17, A(C.trim));
  // the porch over the door, posts, and the door
  for (let x = 22; x < 40; x++) f(Hs.x + x, Hs.y - 12, A(C.trim)), f(Hs.x + x, Hs.y - 11, A(C.roof));
  for (let y = 0; y < 11; y++) f(Hs.x + 22, Hs.y - y, A(C.trim)), f(Hs.x + 39, Hs.y - y, A(C.trim));
  for (let y = 0; y < 9; y++) for (let x = 0; x < 6; x++) f(Hs.x + 28 + x, Hs.y - y, A(x === 0 || y === 8 ? C.trim : C.woodDk));
  // a path of stones from the porch to the fire
  for (let i = 0; i < 9; i++) {
    const t = i / 8, x = Math.round(Hs.x + 30 + (L.fire.x + 14 - Hs.x - 30) * t), y = Math.round(Hs.y + 2 + Math.sin(t * Math.PI) * 4 + t * 2);
    f(x, y, A(C.stone)); f(x + 1, y, A(C.stone)); f(x + 2, y, A(C.stone)); f(x + 1, y - 1, A(C.stoneHi));
  }
  // two big pines framing the scene
  pine(f, 6, H, Math.round(H * 0.92), A(C.tree), 900, A(C.treeLit));
  pine(f, W - 8, H, Math.round(H * 0.86), A(C.tree), 1200, null);
  pine(f, W - 26, H, Math.round(H * 0.5), A(C.tree), 1300, null);
  // the fire's clearing: trodden earth worn out of the grass, a bed of ash, and a ring of stones
  const F = L.fire, dirt = [86, 66, 50], dirtDk = [64, 50, 40], ash = [74, 70, 70];
  for (let y = -12; y <= 8; y++) for (let x = -40; x <= 40; x++) {
    const e = (x / 38) ** 2 + (y / 9) ** 2 + (rnd(x * 3 + y * 17) - 0.5) * 0.25;
    if (e < 1) f(F.x + x, F.y + y, A(e > 0.8 ? (bayer(x, y) > 0.5 ? dirt : C.grass3) : rnd(x * 7 + y) > 0.85 ? dirtDk : dirt));
  }
  for (let y = -3; y <= 3; y++) for (let x = -8; x <= 8; x++) if ((x / 8) ** 2 + (y / 3) ** 2 < 1) f(F.x + x, F.y + y, A(rnd(x + y * 9) > 0.7 ? [96, 90, 88] : ash));
  for (let a = 0; a < 22; a++) {
    const th = (a / 22) * Math.PI * 2, x = Math.round(F.x + Math.cos(th) * 10), y = Math.round(F.y + 0.5 + Math.sin(th) * 3.8);
    const front = Math.sin(th) > 0;
    f(x, y, A(front ? C.stone : scale(C.stone, 0.8))); f(x + 1, y, A(C.stone)); if (front) f(x, y - 1, A(C.stoneHi));
  }
  // the two of us, on logs, and the cat
  const sprite = (S, o) => S.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') f(o.x + x, o.y + y, A(SPRITE[ch])); }));
  sprite(ME, L.me);
  sprite(HER, L.her);
  sprite(CAT, L.cat);
  return { L, sky, fg };
}

function paint(ctx, W, H, t, still, dark) {
  const { L, sky, fg } = still;
  const out = makeCanvas(W, H), d = out.d;
  d.set(sky.d);
  const set = out.set, get = out.get;

  // stars, a few twinkling, fewer at dusk
  for (let i = 0; i < W * (dark ? 0.5 : 0.18); i++) {
    const x = Math.floor(rnd(i) * W), y = Math.floor(rnd(i + 99) * L.hz * 0.75);
    if (y < L.hz * 0.12) continue;
    const tw = rnd(i + 7) > 0.8 ? 0.5 + 0.5 * Math.sin(t * 2.4 + i) : 1;
    const c = mix(get(x, y), dark ? [255, 255, 255] : [120, 120, 150], (0.4 + 0.6 * rnd(i + 3)) * tw);
    set(x, y, c);
    if (rnd(i + 5) > 0.95 && tw > 0.7) { const g = mix(get(x + 1, y), c, 0.5); set(x - 1, y, g); set(x + 1, y, g); set(x, y - 1, g); set(x, y + 1, g); }
  }
  // now and then, a shooting star
  const sp = (t % 9) / 1.2;
  if (dark && sp < 1) for (let k = 0; k < 10; k++) set(W * 0.15 + sp * W * 0.35 - k * 2, H * 0.06 + sp * H * 0.14 - k * 0.8, mix([255, 255, 255], get(0, 0), k / 10));

  // the lake: everything above mirrored, deeper and bluer, broken by ripples and glints
  const water = dark ? [20, 26, 60] : [120, 130, 180];
  for (let y = L.hz; y < L.shore; y++) {
    const depth = (y - L.hz) / (L.shore - L.hz);
    const wob = Math.round(Math.sin(y * 1.9 + t * 1.8) * (0.5 + depth * 1.6));
    for (let x = 0; x < W; x++) {
      const src = sky.get(x + wob, 2 * L.hz - y - 1);
      set(x, y, steps(src, water, 0.28 + depth * 0.32, x, y, 4));
    }
    if (rnd(y * 3.1) > 0.45) {
      const gx = Math.floor(((rnd(y) * W + t * 4 * (rnd(y + 2) > 0.5 ? 1 : -1)) % W + W) % W);
      for (let k = 0; k < 2 + rnd(y + 8) * 6; k++) set(gx + k, y, mix(get(gx + k, y), [230, 236, 255], 0.5));
    }
  }
  // the shore and everything on it
  for (let i = 0; i < d.length; i += 4) if (fg.d[i + 3]) { d[i] = fg.d[i]; d[i + 1] = fg.d[i + 1]; d[i + 2] = fg.d[i + 2]; d[i + 3] = 255; }

  // windmill blades
  const M = L.mill, cx = M.x, cy = M.y - M.h - 1;
  for (let b = 0; b < 8; b++) {
    const a = t * 0.9 + (b / 8) * Math.PI * 2;
    for (let r = 2; r < 10; r++) set(cx + Math.cos(a) * r, cy + Math.sin(a) * r, scale(C.trim, dark ? 0.62 : 0.95));
  }
  set(cx, cy, C.steel);
  // lit windows and the porch lantern, flickering a little
  const Hs = L.house, warm = mix(C.orange, C.yellow, 0.5 + 0.15 * Math.sin(t * 3.1));
  for (const wx of [5, 12]) for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++)
    set(Hs.x + wx + x, Hs.y - 15 + y, x === 2 || y === 2 ? scale(C.trim, dark ? 0.6 : 0.9) : y < 2 ? C.yellow : warm);
  set(Hs.x + 36, Hs.y - 8, C.yellow); set(Hs.x + 36, Hs.y - 9, warm);
  for (let y = 1; y < 5; y++) for (let x = -2; x < 16; x++) if (bayer(x, y) < 0.35 - y * 0.06) set(Hs.x + 4 + x, Hs.y + y, mix(get(Hs.x + 4 + x, Hs.y + y), C.orange, 0.4));
  // chimney smoke
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.18 + i / 14) % 1;
    const sx = Hs.x + Hs.w - 9 + Math.sin(ph * 5 + i) * 2 + ph * 14, sy = Hs.y - Hs.h - 18 - ph * 30;
    const c = mix(get(sx, sy), dark ? [150, 150, 170] : [150, 150, 160], 0.6 * (1 - ph));
    set(sx, sy, c); if (ph < 0.6) set(sx + 1, sy, c);
  }

  // the laptop screen: lines of code flickering, and its light on my face
  const me = L.me;
  for (let k = 0; k < 3; k++) if (rnd(Math.floor(t * 4) + k) > 0.4) set(me.x + 11 + (k % 2), me.y + 8 + k, k === 1 ? [255, 255, 255] : [160, 200, 255]);
  set(me.x + 8, me.y + 3, [190, 200, 255]); set(me.x + 8, me.y + 4, mix(SPRITE.s, [140, 170, 255], 0.5));
  // steam from her mug
  const her = L.her;
  for (let i = 0; i < 4; i++) { const ph = (t * 0.6 + i / 4) % 1; const sx = her.x + 2.5 + Math.sin(ph * 6 + i), sy = her.y + 6 - ph * 8; set(sx, sy, mix(get(sx, sy), [255, 255, 255], 0.5 * (1 - ph))); }
  // the cat's tail flicks now and then
  const flick = Math.sin(t * 1.3) > 0.85 ? -1 : 0, cat = scale(SPRITE.a, dark ? 0.62 : 0.95);
  set(L.cat.x + 8, L.cat.y + 3 + flick, cat); set(L.cat.x + 9, L.cat.y + 2 + flick, cat);

  // the fire's light on everything near, then the fire: crossed logs, layered flame, embers, sparks
  const F = L.fire;
  const R = 34 + Math.sin(t * 7) * 1.5;
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
    const r = Math.hypot(x, y * 1.5);
    if (r > R) continue;
    const px = Math.round(F.x + x), py = Math.round(F.y - 4 + y);
    if (py < L.shore - 14 || py >= H) continue;
    const k = (1 - r / R) ** 2 * (dark ? 0.55 : 0.32);
    if (k > bayer(px, py) * 0.08) set(px, py, mix(get(px, py), C.orange, k));
  }

  for (let k = -5; k <= 5; k++) { set(F.x + k, F.y - Math.round(k * 0.3), C.log); set(F.x + k, F.y + 1 - Math.round(-k * 0.3), C.logDk); }
  set(F.x - 5, F.y + 1, C.logEnd); set(F.x + 5, F.y - 1, C.logEnd);
  const tick = Math.floor(t * 10);
  for (let x = -4; x <= 4; x++) {
    const h = Math.max(1, Math.round((10 - Math.abs(x) * 2.1) * (0.6 + 0.5 * rnd(x * 9 + tick))));
    for (let y = 0; y < h; y++) {
      const q = y / h, core = Math.abs(x) < 2 && q < 0.55;
      set(F.x + x, F.y - 1 - y, core ? (q < 0.25 ? C.white : C.yellow) : q > 0.75 ? C.red : C.orange);
    }
  }
  for (let i = 0; i < 4; i++) if (rnd(i + tick * 3) > 0.5) set(F.x - 3 + i * 2, F.y, C.orange);
  for (let i = 0; i < 9; i++) {
    const ph = (t * 0.55 + i / 9) % 1, sx = F.x + Math.sin(i * 3 + ph * 6) * (2 + ph * 4), sy = F.y - 10 - ph * 34;
    set(sx, sy, mix(C.yellow, get(sx, sy), ph));
  }
  // fireflies over the grass and the water's edge
  for (let i = 0; i < 12; i++) {
    if (Math.sin(t * (1.5 + rnd(i) * 2) + i * 4) < 0.2) continue;
    const x = (rnd(i + 30) * W + Math.sin(t * 0.4 + i) * 10 + W) % W, y = L.shore - 8 + rnd(i + 60) * (H - L.shore) * 0.8 + Math.sin(t * 0.7 + i * 2) * 4;
    set(x, y, C.fly);
    if (dark) { const g = mix(get(x + 1, y), C.fly, 0.35); set(x + 1, y, g); set(x - 1, y, g); set(x, y + 1, g); set(x, y - 1, g); }
  }

  ctx.putImageData(out.img, 0, 0);
}

const QUIET = 15 * 60 * 1000; // after a conversation they sit quietly this long before the next

export default function Campfire({ sessions = [], children }) {
  const canvas = useRef(null);
  const [spots, setSpots] = useState(null); // where the two of us are, in % of the scene
  const [inView, setInView] = useState(false); // the chat runs while the scene is mostly in view
  const [said, setSaid] = useState(0); // lines said so far in this conversation; the last three show
  const [session, setSession] = useState(-1); // which conversation; picked at random on arrival
  const [quiet, setQuiet] = useState(false); // between conversations, just the night
  const talk = sessions[session] ?? [];

  const [tabShown, setTabShown] = useState(true); // the tab is the one in front; in the background the chat waits
  const chat = useRef(null), tops = useRef(new Map());

  useEffect(() => { if (sessions.length) setSession(Math.floor(Math.random() * sessions.length)); }, [sessions]);
  // each line comes after a beat as long as it takes to read the last one, give or take. After
  // the last line they go quiet (the bubbles fade a little later), then start the next conversation
  useEffect(() => {
    if (quiet) {
      const id = setTimeout(() => { setQuiet(false); setSaid(0); setSession((i) => (i + 1) % sessions.length); }, QUIET);
      return () => clearTimeout(id);
    }
    if (!inView || !tabShown || !talk.length) return;
    const last = said ? talk[said - 1] : '';
    const beat = said ? 1400 + last.length * 45 + Math.random() * 1200 : 900;
    const id = setTimeout(() => (said < talk.length ? setSaid((n) => n + 1) : setQuiet(true)), said < talk.length ? beat : beat + 6000);
    return () => clearTimeout(id);
  }, [inView, tabShown, said, talk, quiet, sessions.length]);
  useEffect(() => {
    const on = () => setTabShown(!document.hidden);
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);
  const shown = quiet ? [] : Array.from({ length: Math.min(3, said) }, (_, k) => said - Math.min(3, said) + k).map((i) => [talk[i], `${session}-${i}`, i]);

  // the bubbles that stay glide up to their new places rather than jumping (FLIP)
  useLayoutEffect(() => {
    const els = [...(chat.current?.children ?? [])];
    for (const el of els) {
      const was = tops.current.get(el.dataset.k), now = el.offsetTop;
      if (was != null && was !== now) el.animate([{ transform: `translateY(${was - now}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }
    tops.current = new Map(els.map((el) => [el.dataset.k, el.offsetTop]));
  });

  useEffect(() => {
    const el = canvas.current, ctx = el.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = 0, visible = true, W = 0, H = 0, still = null, dark = false;
    const t0 = performance.now();
    const draw = (now) => paint(ctx, W, H, reduced ? 4 : (now - t0) / 1000, still, dark);
    const frame = (now) => {
      raf = 0;
      if (now - last > 100) { last = now; draw(now); }
      if (!reduced) schedule();
    };
    function schedule() { if (!raf && visible && !document.hidden && still) raf = requestAnimationFrame(frame); }
    const rebuild = () => {
      W = el.width = Math.ceil(el.clientWidth / PX);
      H = el.height = Math.ceil(el.clientHeight / PX);
      if (!W || !H) return;
      dark = document.documentElement.classList.contains('dark');
      still = paintStill(W, H, dark);
      const at = (o, w, h) => ({ left: `${(o.x / W) * 100}%`, top: `${(o.y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` });
      setSpots({ her: at(still.L.her, 14, 16), chat: { left: `${(still.L.fire.x / W) * 100}%`, bottom: `${(1 - (still.L.me.y - 4) / H) * 100}%` } });
      last = 0;
      draw(performance.now());
      schedule();
    };
    const ro = new ResizeObserver(rebuild);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; setInView(e.intersectionRatio > 0.5); schedule(); }, { threshold: [0, 0.5] });
    io.observe(el);
    window.addEventListener('theme-change', rebuild);
    document.addEventListener('visibilitychange', schedule);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('theme-change', rebuild);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, []);

  return (
    <div id="footer" className="camp relative select-none overflow-hidden h-[320px] sm:h-[400px]">
      <canvas ref={canvas} aria-hidden="true" className="block w-full h-full bg-paper [image-rendering:pixelated]" />
      {spots && (
        <>
          <a className="camp-who" style={spots.her} href={HER_SITE} target="_blank" rel="noopener noreferrer" aria-label="My friend’s site, in a new tab" />
          <div className="camp-chat" style={spots.chat} ref={chat}>
            {shown.map(([line, key, i], k) => (
              <p key={key} data-k={key} className={`camp-line ${i % 2 ? 'her' : 'me'}${k === 0 && shown.length === 3 ? ' old' : ''}`}>{line}</p>
            ))}
            {quiet && <p className="camp-line camp-hush">they’re quiet for a while, just enjoying the night</p>}
          </div>
        </>
      )}
      {children}
    </div>
  );
}
