export const PX = 2;

const NIGHT = {
  amb: [0.5, 0.57, 0.8],
  sky: [[13, 14, 34], [24, 24, 62], [48, 40, 96], [92, 64, 124], [146, 92, 132]],
  haze: [104, 76, 128],
  far: [[104, 92, 148], [80, 70, 126]],
  rock: [[112, 106, 160], [84, 80, 134], [62, 58, 108]],
  snow: [[230, 234, 252], [142, 148, 204]],
  hill: [[58, 56, 100], [44, 44, 84]],
  pines: [[38, 44, 78], [22, 28, 52]],
  water: [20, 26, 62], glint: [206, 218, 255], mist: [150, 140, 196],
  planet: [[36, 48, 120], [84, 112, 214], [150, 176, 255], [226, 234, 255]],
  ring: [[206, 216, 255], [128, 146, 226]],
  fire: 1,
};
const DAY = {
  amb: [1, 0.96, 0.95],
  sky: [[228, 228, 244], [226, 218, 242], [238, 214, 232], [250, 212, 214], [255, 220, 198]],
  haze: [250, 214, 212],
  far: [[208, 188, 216], [190, 172, 208]],
  rock: [[186, 168, 204], [160, 146, 190], [132, 124, 174]],
  snow: [[255, 253, 252], [212, 206, 236]],
  hill: [[142, 144, 176], [122, 128, 162]],
  pines: [[98, 116, 138], [66, 88, 106]],
  water: [134, 142, 190], glint: [255, 252, 250], mist: [255, 234, 230],
  planet: [[96, 116, 206], [130, 152, 232], [178, 194, 250], [240, 244, 255]],
  ring: [[150, 166, 236], [186, 196, 244]],
  fire: 0.5,
};

const C = {
  grass: [[54, 82, 62], [66, 100, 70], [80, 120, 78], [108, 150, 88]],
  dirt: [[104, 78, 58], [128, 98, 72], [84, 62, 48]],
  stone: [[92, 90, 104], [130, 128, 142], [176, 174, 186]],
  log: [[92, 52, 40], [128, 74, 54], [158, 98, 68]], logEnd: [206, 156, 106],
  roof: [[58, 48, 68], [76, 64, 86], [100, 86, 110], [134, 118, 142]],
  trim: [222, 208, 182], brick: [[104, 60, 56], [150, 84, 72], [176, 108, 88]],
  steel: [[96, 98, 116], [148, 150, 168]], vane: [226, 218, 200],
  wood: [[70, 50, 40], [108, 80, 60], [146, 112, 82]],
  boat: [[112, 48, 48], [168, 74, 64], [220, 176, 128]],
  pine: [[14, 23, 30], [20, 35, 38], [32, 53, 50]], trunk: [66, 46, 38],
  reed: [[66, 86, 54], [96, 114, 66]], cattail: [128, 80, 50],
  petals: [[244, 128, 166], [252, 222, 120], [204, 178, 255], [250, 244, 240]],
  fly: [222, 255, 140],
};
const GLOW = { window: [255, 206, 112], windowLow: [255, 160, 74], red: [206, 58, 44], orange: [255, 122, 36], yellow: [255, 206, 84], white: [255, 248, 218], ember: [255, 96, 40] };

const ME = [
  '.....hhhhh........',
  '...hhhHHhhhh......',
  '..hhhHHhhhhhh.....',
  '..hhhhhhhhhhh.....',
  '...hhhhhhsshh.....',
  '....hhsSssess.....',
  '....hhSssssss.....',
  '......Ssssxx......',
  '......SxssP.......',
  '.......Sxxx.......',
  '.....iiiSi........',
  '....vvviiv........',
  '...uvVVvviv.......',
  '...uvVvvvvvv......',
  '...uvVvuvvvv..k...',
  '...iiiiuiiii..k...',
  '...uvvvuuvvssGk...',
  '....uvvvvvvssGk...',
  '....uuvvvJkkkkk...',
  '....jjJJJJJJJJJ...',
  '...jjjjjjjjjjjjj..',
  '...oooooooo..jjj..',
  '...opooooop..jjj..',
  '....pppppp...jj...',
  '.............bbb..',
  '.............wwww.',
];
const HER = [
  '.......hhhh.......',
  '......hhHHhh......',
  '.....hhhhHhhh.....',
  '.....sshhhhhh.....',
  '.....sshshhfh.....',
  '.....sesShfyfh....',
  '....ssssShhfhh....',
  '.....nssShhhhh....',
  '......ssShhhhh....',
  '.......SShhhhhh...',
  '......rrrrhhhhh...',
  '.....rRrrrrhhhh...',
  '.....rRrrrrrhhh...',
  '.mm..rRrrrrrhhh...',
  '.mMmrrRrrqrrhhh...',
  '.mmmssrrqqrrhh....',
  '..m.ssrqqrrrhh....',
  '.....qqrrrrrrh....',
  '...jjJJJJrrqj.....',
  '..jjjjjjjjjjjjj...',
  '..jjj..oooooooo...',
  '..jjj..opooooop...',
  '...jj...pppppp....',
  '..bbb.............',
  '.wwww.............',
];
const CAT = [
  '.a..a......',
  '.aaaa......',
  '.eaea.aaa..',
  '.awwaaAaAa.',
  '..aaaaaAaa.',
  '..wwaawwaa.',
];
const SPRITE = {
  h: [52, 38, 40], H: [92, 66, 62], s: [232, 178, 138], S: [194, 134, 106], e: [34, 26, 30],
  c: [74, 102, 176], C: [104, 136, 210], d: [50, 70, 130], j: [56, 60, 94], J: [82, 88, 126], b: [44, 42, 50],
  g: [62, 54, 74], L: [206, 226, 255], k: [142, 148, 176], o: [132, 88, 58], p: [80, 54, 40],
  r: [206, 92, 112], R: [234, 128, 140], q: [158, 64, 92], m: [240, 238, 236], M: [204, 196, 206], n: [150, 70, 66], t: [232, 236, 248], P: [246, 148, 124], G: [196, 220, 255], f: [250, 138, 176], y: [255, 226, 130],
  v: [62, 66, 94], V: [98, 104, 138], u: [40, 43, 64], i: [244, 230, 204], x: [160, 108, 86],
  a: [232, 148, 72], A: [184, 104, 48], w: [252, 232, 206],
};
const PANES = [[11, -20, 19, 12], [16, -42, 9, 8], [68, -20, 10, 9]];
export const WHO = { w: HER[0].length, h: HER.length };

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bayer = (x, y) => (BAYER[((y | 0) & 3) * 4 + ((x | 0) & 3)] + 0.5) / 16;
const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const hash = (x, y) => rnd(x * 0.731 + y * 57.31);
const ease = (t) => t * t * (3 - 2 * t);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const pick = (list, t, x, y) => list[clamp(Math.floor(t * list.length + (bayer(x, y) - 0.5) * 0.9), 0, list.length - 1)];
function wave(x, s = 0) { const i = Math.floor(x), f = ease(x - i); return rnd(i + s * 17.3) * (1 - f) + rnd(i + 1 + s * 17.3) * f; }
function cloud(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j);
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}
const fbm = (x, y) => cloud(x, y) * 0.55 + cloud(x * 2.1 + 9, y * 2.1) * 0.29 + cloud(x * 4.3, y * 4.3 + 5) * 0.16;
function ramp(list, t) { const q = clamp(t) * (list.length - 1), i = Math.min(list.length - 2, Math.floor(q)); return mix(list[i], list[i + 1], q - i); }

function layout(W, H) {
  const hz = Math.round(H * 0.5), shore = Math.round(H * 0.67);
  const fire = { x: Math.round(W * 0.36), y: Math.round(H * 0.9) };
  const dock = Math.round(W * 0.21), wide = W > 260;
  const house = { x: Math.round(W * 0.56), y: Math.round(H * 0.855) };
  return {
    hz, shore, fire, dock, wide, house,
    boat: wide ? { x: Math.round(W * 0.15), y: shore - 21 } : { x: Math.round(W * 0.3), y: shore - 10 },
    me: { x: fire.x - 36, y: fire.y - 19 },
    her: { x: fire.x + 19, y: fire.y - 18 },
    cat: { x: fire.x + 39, y: fire.y + 2 },
    mill: { x: house.x + 103, y: shore + 9, h: Math.round(H * 0.32) },
    lamp: { x: dock + 2, y: shore - 13 },
    planet: { x: Math.round(W * 0.8), y: Math.round(H * 0.2), r: Math.max(8, Math.round(H * 0.08)) },
  };
}

function makeCanvas(W, H) {
  const img = new ImageData(W, H), d = img.data;
  const at = (x, y) => (y * W + x) * 4;
  return {
    img, d,
    set(x, y, c) { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; const i = at(x, y); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; },
    blend(x, y, c, k) { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; const i = at(x, y); for (let j = 0; j < 3; j++) d[i + j] += (c[j] - d[i + j]) * k; },
    get(x, y) { const i = at(clamp(Math.round(x), 0, W - 1), clamp(Math.round(y), 0, H - 1)); return [d[i], d[i + 1], d[i + 2]]; },
  };
}

function pine(set, x0, base, h, col, seed, hi) {
  const tiers = Math.max(2, Math.round(h / 4));
  for (let y = 0; y < h; y++) {
    const q = y / h, w = Math.round(q * h * 0.3 * (0.55 + 0.45 * ((q * tiers) % 1)));
    for (let k = -w; k <= w; k++) set(x0 + k, base - h + y, hi && k === w && rnd(seed + y) > 0.4 ? hi : col);
  }
}

function bigPine(set, x0, base, h, seed, spread = 0.25) {
  const tiers = Math.round(h / 10);
  for (let y = 0; y < h * 0.95; y++) for (let k = -2; k <= 2; k++) if (Math.abs(k) < 1 + (y < h * 0.4 ? 1.5 : 0)) set(x0 + k, base - y, C.trunk);
  for (let n = tiers; n >= 0; n--) {
    const q = n / tiers, y0 = base - h + q * h * 0.88, deep = (h / tiers) * 1.5;
    for (const side of [-1, 1]) {
      const len = Math.round(2 + h * spread * q ** 0.85 * (0.78 + 0.4 * rnd(seed + n * 3 + side)));
      for (let k = 0; k <= len; k++) {
        const a = k / len, top = y0 + a * len * 0.34 + a * a * 2 + wave(k * 0.4, seed + n) * 2;
        const thick = (1 - a * 0.85) * deep + rnd(seed + n * 41 + k * 3 + side) * 4;
        for (let j = 0; j < thick; j++) {
          const t = j / thick, x = x0 + side * k;
          set(x, top + j, t < 0.22 - a * 0.05 ? pick(C.pine, 0.95, x, top + j) : t < 0.55 ? pick(C.pine, 0.5, x, top + j) : C.pine[0]);
        }
      }
    }
  }
}

function paintSky(W, H, L, K, paper, night) {
  const s = makeCanvas(W, H), { set, blend, get } = s;
  for (let y = 0; y < L.hz; y++) for (let x = 0; x < W; x++) {
    const t = clamp((y / L.hz) ** 1.25 * 1.1);
    const q = Math.floor(t * 18 + bayer(x, y)) / 18;
    let c = ramp(K.sky, q);
    if (night) {
      const off = (y - L.hz * 0.2 - x * 0.2 - (fbm(x * 0.03, 3) - 0.5) * 16) / (H * 0.12);
      const gas = Math.exp(-off * off) * (0.35 + fbm(x * 0.055 + 3, y * 0.075) * 1.25);
      const lane = Math.exp(-((off - 0.12) ** 2) * 14) * clamp(fbm(x * 0.07 + 30, y * 0.1 + 8) * 2.4 - 0.6);
      const g = Math.floor(clamp(gas - lane * 0.7) * 6 + bayer(x, y) * 0.9) / 6;
      c = mix(c, g > 0.62 ? [214, 178, 226] : [122, 104, 190], g * 0.5);
      const r = hash(x * 3.1, y * 7.7);
      if (r > 0.9925 - gas * 0.035) c = mix(c, rnd(x + y * 3) > 0.75 ? [255, 222, 190] : [214, 226, 255], 0.3 + 0.7 * rnd(x * 5 + y) ** 2);
    } else {
      const f = fbm(x * 0.022 + 4, y * 0.12 + 2), q2 = clamp((f - 0.52) * 5 - Math.abs(y / L.hz - 0.45) * 1.4);
      if (q2 > bayer(x, y) * 0.7) c = mix(c, [255, 255, 255], 0.55);
    }
    set(x, y, mix(paper, c, Math.floor(clamp(y / (L.hz * 0.3)) * 8 + bayer(x, y)) / 8));
  }

  const P = L.planet, R = P.r, tilt = 0.28;
  for (let y = -R * 2; y <= R * 2; y++) for (let x = -R * 3; x <= R * 3; x++) {
    const r = Math.hypot(x, y), v = y + x * tilt, ring = Math.hypot(x, v * 3.6) / R;
    const halo = clamp(1 - (r - R) / (R * 1.5));
    if (r > R && halo > 0 && halo * 0.5 > bayer(x, y)) blend(P.x + x, P.y + y, K.planet[2], night ? 0.1 : 0.16);
    const band = ring > 1.36 && ring < 1.72 ? 0 : ring > 1.82 && ring < 2.2 ? 1 : -1;
    if (r <= R + 0.2) {
      const nx = x / R, ny = y / R, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
      let l = clamp(-nx * 0.52 - ny * 0.5 + nz * 0.62);
      l += Math.sin(v * 1.15 + Math.sin(x * 0.25)) * 0.07;
      if (v < 0 && v > -R * 0.3) l -= 0.2;
      set(P.x + x, P.y + y, pick(K.planet, l, x, y));
    }
    if (band >= 0 && (r > R || v > 0)) blend(P.x + x, P.y + y, K.ring[band], (band ? 0.75 : 0.95) * (x > R * 0.7 && v < 0 ? 0.6 : 1));
  }

  const tops = new Int16Array(W).fill(L.hz);
  const mountain = (px, py, left, right, seed, tones, snow, haze) => {
    for (let x = 0; x < W; x++) {
      const dx = x - px, dist = Math.abs(dx);
      const rough = ((wave(x * 0.22, seed) - 0.5) * 7 + (wave(x * 0.7, seed + 2) - 0.5) * 3) * Math.min(1, dist / 7);
      const edge = Math.round(py + dist * (dx < 0 ? left : right) + rough);
      if (edge >= L.hz) continue;
      tops[x] = Math.min(tops[x], edge);
      for (let y = Math.max(0, edge); y < L.hz; y++) {
        const d = y - py;
        const ridge = px + (wave(d * 0.13, seed + 5) - 0.5) * Math.min(26, d * 1.1) - d * 0.12;
        const fan = wave((dx / (5 + Math.max(0, d) * 0.3)) * 5.2 + wave(d * 0.1, seed + 3) * 1.6, seed + 9);
        const lit = x < ridge;
        let tone = lit ? (fan > 0.66 ? 1 : 0) : fan > 0.7 ? 1 : 2;
        if (!lit && y - edge < 2) tone = 1;
        let c = tones[Math.min(tones.length - 1, tone)];
        const line = snow * (0.75 + wave(x * 0.5, seed + 4) * 0.8) - dist * 0.16 + (fan > 0.6 ? 5 : -2);
        if (snow && d < line) c = K.snow[tone === 0 || (lit && fan < 0.8) ? 0 : 1];
        const fog = clamp(haze + ((y / L.hz - 0.55) / 0.45) * 0.5);
        set(x, y, mix(c, K.haze, Math.floor(fog * 7 + bayer(x, y)) / 7));
      }
    }
  };
  const range = (gap, seed, hi, vary, slope, tones, snow, haze) => {
    const list = [];
    for (let i = -1; i < W / gap + 1; i++) {
      const x = Math.round((i + 0.5 + (rnd(i + seed) - 0.5) * 0.9) * gap);
      let y = Math.round(H * (hi + vary * rnd(i * 3 + seed)));
      if (Math.abs(x - P.x) < R * 2.4) y = Math.max(y, P.y + Math.round(R * 0.75));
      list.push([x, y, slope * (0.8 + 0.45 * rnd(i + seed + 1)), slope * (0.8 + 0.45 * rnd(i + seed + 2)), seed + i * 11]);
    }
    list.sort((a, b) => a[1] - b[1]).forEach((m) => mountain(...m, tones, snow, haze));
  };
  range(38, 21, 0.24, 0.1, 0.62, K.far, 0, 0.34);
  range(56, 4, 0.14, 0.18, 0.7, K.rock, 17, 0.02);

  for (const [i, b, a, fr] of [[0, 0.37, 0.07, 0.035], [1, 0.41, 0.06, 0.05]]) for (let x = 0; x < W; x++) {
    const y0 = Math.round(H * (b + a * wave(x * fr, i + 30)) - rnd(x * 3 + i) * 2 - (x % 3 === i ? 1.4 : 0));
    tops[x] = Math.min(tops[x], y0);
    for (let y = y0; y < L.hz; y++) {
      const speck = hash(x, Math.floor((y + (x % 3)) / 2)) > 0.72 ? 0.12 : 0;
      set(x, y, mix(K.hill[i], K.haze, Math.floor((speck + clamp((y - y0) / (H * 0.12)) * 0.34) * 8 + bayer(x, y)) / 8));
    }
  }
  const lift = mix(K.pines[1], K.haze, 0.22);
  for (let x = -4; x < W + 4; x += 3 + Math.floor(rnd(x) * 3)) pine(set, x, L.hz - 1, 8 + Math.floor(rnd(x + 40) * 7 + wave(x * 0.05, 8) * 4), mix(K.pines[0], K.haze, 0.1), x);
  for (let x = 0; x < W; x++) for (let y = 0; y < 5; y++) if (y / 5 > bayer(x, y) * 1.1) blend(x, L.hz - 5 + y, K.mist, 0.34);
  for (let x = -2; x < W + 4; x += 3 + Math.floor(rnd(x + 9) * 5)) pine(set, x, L.hz, 5 + Math.floor(rnd(x + 70) * 6 + wave(x * 0.04, 12) * 6), K.pines[1], x + 500, lift);
  for (let x = 0; x < W; x++) { set(x, L.hz - 1, K.pines[1]); if (rnd(x * 1.3) > 0.5) set(x, L.hz - 2, K.pines[1]); }
  return { ...s, get, tops };
}

function paintLand(W, H, L) {
  const fg = makeCanvas(W, H), f = fg.set;
  const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) f(x + i, y + j, typeof c === 'function' ? c(i, j) : c); };

  const bank = (x) => L.shore + Math.round((wave(x * 0.06, 3) - 0.5) * 3);
  for (let x = 0; x < W; x++) for (let y = bank(x); y < H; y++) {
    const q = (y - L.shore) / (H - L.shore);
    const n = fbm(x * 0.07, y * 0.17) * 0.95 + 0.16 - q * 0.28;
    f(x, y, y === bank(x) ? C.grass[2] : pick(C.grass.slice(0, 3), n, x, y));
  }
  for (let i = 0; i < W * 1.5; i++) {
    const x = Math.floor(rnd(i * 5.1) * W), q = rnd(i * 2.7), y = Math.round(L.shore + 3 + q * (H - L.shore - 4)), big = q > 0.45;
    const c = C.grass[rnd(i + 2) > 0.6 ? 3 : 2];
    f(x, y, c); f(x, y - 1, c); f(x - 1, y - (big ? 2 : 1), c); f(x + 1, y - 1, C.grass[2]); if (big) f(x + 2, y - 2, c);
    f(x, y + 1, C.grass[0]); f(x + 1, y + 1, C.grass[0]);
  }
  for (let i = 0; i < W / 9; i++) {
    const cx = rnd(i * 8.3) * W, cy = L.shore + 6 + rnd(i * 4.9) * (H - L.shore - 10), c = C.petals[Math.floor(rnd(i + 5) * 4)];
    for (let k = 0; k < 3 + rnd(i) * 4; k++) {
      const x = Math.round(cx + (rnd(i * 9 + k) - 0.5) * 13), y = Math.round(cy + (rnd(i * 7 + k) - 0.5) * 5);
      f(x, y, c); if (cy > H * 0.82) { f(x - 1, y, c); f(x + 1, y, c); f(x, y - 1, c); f(x, y, C.petals[1]); }
      f(x, y + 1, C.grass[3]);
    }
  }

  for (let x = 3; x < W * 0.34; x += 1 + Math.floor(rnd(x) * 3)) {
    if (L.wide && x > L.dock - 38 && x < L.dock + 8) continue;
    const h = 5 + Math.floor(rnd(x + 3) * 9), lean = rnd(x) > 0.5 ? 1 : -1;
    for (let k = 0; k < h; k++) f(x + (k > h * 0.65 ? lean : 0), bank(x) - k, C.reed[k > h * 0.5 ? 1 : 0]);
    if (rnd(x + 8) > 0.66) { for (let k = 0; k < 4; k++) f(x, bank(x) - h + k, C.cattail); f(x, bank(x) - h - 1, C.reed[1]); }
  }

  const jy = L.shore - 5, jx = L.dock - 34;
  if (L.wide) for (let x = jx; x <= L.dock + 4; x++) {
    f(x, jy, C.wood[(x - jx) % 5 === 4 ? 0 : 2]); f(x, jy + 1, C.wood[(x - jx) % 5 === 4 ? 0 : 1]); f(x, jy + 2, C.wood[0]);
    if ((x - jx) % 11 < 2) for (let k = 3; k < 7; k++) f(x, jy + k, C.wood[(x - jx) % 11 ? 0 : 1]);
  }
  if (L.wide) { rect(L.lamp.x, L.lamp.y + 3, 1, 5, C.wood[1]); rect(L.lamp.x - 1, L.lamp.y - 1, 3, 1, C.wood[0]); }
  const { x: bx, y: by } = L.boat;
  for (let x = -9; x <= 9; x++) {
    const up = Math.round((x / 9) ** 4 * 2), dn = 5 - Math.round((x / 9) ** 4 * 3);
    for (let y = -up; y < dn; y++) f(bx + x, by + y, y === -up ? C.boat[2] : y > dn - 2 ? C.boat[0] : C.boat[1]);
  }
  for (let x = -7; x <= 7; x++) { if (x % 4) f(bx + x, by + 5, C.boat[0]); if (x % 3 === 0 && Math.abs(x) < 6) f(bx + x, by + 7, C.boat[0]); }
  rect(bx - 4, by - 1, 3, 1, C.wood[2]); rect(bx + 2, by - 1, 3, 1, C.wood[2]);
  for (let k = 0; k < 9; k++) f(bx - 2 + k, by + 1 - Math.round(k * 0.6), C.wood[2]);

  const M = L.mill, top = M.y - M.h;
  for (let k = -9; k <= 9; k++) f(M.x + k, M.y, C.grass[0]);
  for (let y = 0; y < M.h; y++) {
    const w = Math.round(1 + (y / M.h) * 7), step = y % 9, k = Math.round(-w + (step / 9) * 2 * w);
    f(M.x + k, top + y, C.steel[0]); f(M.x - k, top + y, C.steel[0]);
    if (!step) for (let i = -w; i <= w; i++) f(M.x + i, top + y, C.steel[0]);
    f(M.x - w, top + y, C.steel[1]); f(M.x + w, top + y, C.steel[0]);
  }
  rect(M.x + 1, top - 1, 8, 1, C.steel[0]);
  for (let k = 0; k < 5; k++) rect(M.x + 8 + (k > 2 ? 1 : 0), top - 3 + k, 4, 1, k % 2 ? C.boat[1] : C.vane);

  const Hs = L.house, gy = Hs.y, X = Hs.x;
  for (let x = X + 86; x < W; x++) {
    const y = gy - 3 + Math.round((x - X - 86) * 0.05), post = (x - X) % 13;
    f(x, y - 8, C.wood[2]); f(x, y - 7, C.wood[0]); f(x, y - 4, C.wood[1]); f(x, y - 3, C.wood[0]);
    if (post < 2) for (let k = 0; k < 13; k++) f(x, y - 11 + k, C.wood[post ? 0 : k ? 1 : 2]);
  }
  const logs = (shade) => (i, j) => {
    const row = Math.floor(j / 4), k = j % 4, grain = hash((i + row * 7) >> 2, row * 5 + k) > 0.74;
    return mix(C.log[k === 0 ? 2 : k === 3 ? 0 : 1], C.log[0], (grain ? 0.45 : 0) + shade * 0.42 + (j < 4 ? 0.45 - j * 0.08 : 0));
  };
  for (let x = -6; x < 92; x++) for (let y = 1; y < 6; y++) if (bayer(x, y) > y * 0.17) f(X + x, gy + y, C.grass[0]);
  rect(X, gy - 28, 41, 29, logs(0));
  rect(X + 41, gy - 28, 43, 29, logs(1));
  rect(X - 1, gy - 2, 86, 4, (i, j) => C.stone[j === 0 ? 2 : (i + (j >> 1) * 3) % 6 === 0 || j === 3 ? 0 : 1]);
  for (let j = 0; j < 26; j += 4) for (const x of [-2, 39, 83]) { rect(X + x, gy - 28 + j, 3, 3, C.logEnd); f(X + x + 1, gy - 27 + j, C.log[2]); f(X + x, gy - 26 + j, C.log[1]); }
  for (let j = 0; j < 25; j++) { const w = Math.round(j * 0.84); for (let x = -w; x <= w; x++) f(X + 20 + x, gy - 53 + j, mix(C.log[(x + 40) % 4 === 0 ? 0 : 1], C.log[0], hash(x + 40, j >> 2) * 0.35 + (j < 7 ? 0.3 : 0))); }
  rect(X + 1, gy - 29, 39, 1, C.wood[0]);

  const brickTop = gy - 70;
  rect(X + 60, brickTop, 10, 24, (i, j) => (j % 4 === 3 || (i + (j >> 2) % 2 * 2) % 5 === 4 ? C.brick[0] : mix(C.brick[i < 3 ? 2 : 1], C.brick[0], hash(i >> 2, j >> 2) * 0.5 + (i > 7 ? 0.4 : 0))));
  rect(X + 59, brickTop - 2, 12, 3, (i, j) => C.stone[j === 0 ? 2 : j === 1 ? 1 : 0]); rect(X + 62, brickTop - 4, 2, 2, C.brick[1]); rect(X + 66, brickTop - 4, 2, 2, C.brick[1]);
  for (let j = 0; j < 30; j++) {
    const l = Math.round(20 + j * 0.84), y = gy - 56 + j, row = j >> 2;
    for (let x = l; x < l + 43; x++) {
      const i = x - l + row * 3, tile = hash(Math.floor(i / 5), row), moss = fbm(i * 0.14 + 20, j * 0.2 + 9) > 0.64 && tile > 0.35;
      const c = j === 0 ? C.roof[3] : j % 4 === 3 || i % 5 === 0 ? C.roof[0] : mix(C.roof[1], C.roof[j % 4 === 0 ? 3 : 2], tile * 0.8);
      f(X + x, y, moss && j % 4 !== 3 ? mix(c, C.grass[1], 0.55) : c);
    }
  }
  for (let x = 43; x < 88; x++) { f(X + x, gy - 26, C.trim); f(X + x, gy - 25, C.wood[0]); if (x < 84) f(X + x, gy - 24, C.log[0]); }
  for (let j = 0; j < 30; j++) for (const d of [-1, 1]) {
    const x = Math.round(20 + d * j * 0.84), y = gy - 56 + j;
    f(X + x, y, C.roof[3]); f(X + x, y + 1, C.trim); f(X + x, y + 2, C.trim); f(X + x, y + 3, C.wood[0]); if (Math.abs(x - 20) < 21) f(X + x, y + 4, C.log[0]);
  }
  for (const [x, y, w, h] of PANES) {
    rect(X + x - 2, gy + y - 2, w + 4, h + 4, (i, j) => (i === 0 || j === 0 ? C.trim : i === w + 3 || j === h + 3 ? C.wood[1] : C.trim));
    rect(X + x - 3, gy + y + h + 2, w + 6, 1, C.wood[0]);
    rect(X + x, gy + y, w, h, GLOW.window);
  }
  for (const x of [5, 32]) rect(X + x, gy - 21, 4, 14, (i, j) => (j % 3 === 2 ? C.pine[1] : C.pine[2]));
  rect(X + 10, gy - 6, 21, 3, (i, j) => (j === 2 ? C.wood[0] : j ? C.wood[1] : i % 4 === 1 ? C.petals[0] : i % 4 === 3 ? C.petals[1] : C.grass[3]));
  rect(X + 63, gy - 20, 3, 4, GLOW.window);
  rect(X + 47, gy - 24, 15, 24, C.trim);
  rect(X + 49, gy - 22, 11, 22, (i, j) => (i % 4 === 3 ? C.wood[0] : mix(C.wood[1], C.wood[0], hash(i >> 2, j >> 2) * 0.4)));
  rect(X + 51, gy - 19, 7, 5, C.wood[0]); f(X + 58, gy - 10, C.petals[1]); f(X + 58, gy - 9, C.petals[1]);
  rect(X + 45, gy, 19, 2, (i, j) => C.stone[j ? 1 : 2]); rect(X + 43, gy + 2, 23, 2, (i, j) => C.stone[j ? 0 : 2]);
  rect(X + 68, gy - 7, 15, 8, C.wood[0]);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5 - (j & 1); i++) { const x = X + 68 + i * 3 + (j & 1), y = gy - 1 - j * 3; rect(x, y, 2, 2, C.logEnd); f(x + 1, y + 1, C.log[2]); }

  const F = L.fire;
  for (let i = 0; i < 10; i++) {
    const t = (i + 0.5) / 10, x = X + 54 + (F.x + 54 - X - 54) * t, y = gy + 6 + Math.sin(t * Math.PI * 0.9) * 6 + t * 2;
    for (let k = -3; k <= 3; k++) { f(x + k, y, C.stone[1]); if (Math.abs(k) < 3) f(x + k, y - 1, C.stone[2]); f(x + k, y + 1, C.stone[0]); }
  }
  for (let y = -11; y <= 11; y++) for (let x = -54; x <= 54; x++) {
    const e = (x / 49) ** 2 + ((y - 1) / 9.5) ** 2 + (cloud(x * 0.22 + 60, y * 0.4 + 60) - 0.5) * 0.5;
    if (e < 0.86 || (e < 1.05 && bayer(x, y) > (e - 0.86) * 5)) f(F.x + x, F.y + y, pick([C.dirt[2], C.dirt[0], C.dirt[1]], 0.25 + fbm(x * 0.12 + 40, y * 0.25 + 40) * 0.7, x, y));
  }
  for (const [cx, w] of [[-26, 12], [26, 12], [44, 7]]) for (let y = 4; y < 8; y++) for (let x = -w; x <= w; x++) if ((x / w) ** 2 + ((y - 5.5) / 2.2) ** 2 < 1) f(F.x + cx + x, F.y + y, C.dirt[2]);
  for (let y = -3; y <= 3; y++) for (let x = -7; x <= 7; x++) if ((x / 7.5) ** 2 + (y / 3.2) ** 2 < 1) f(F.x + x, F.y + 1 + y, hash(x, y) > 0.7 ? C.stone[1] : C.wood[0]);
  for (let a = 0; a < 13; a++) {
    const th = (a / 13) * Math.PI * 2 - 1.4, x = Math.round(F.x + Math.cos(th) * 9), y = Math.round(F.y + 1 + Math.sin(th) * 3.6);
    rect(x - 1, y - 1, 3, 2, (i, j) => C.stone[j ? (i ? 0 : 1) : i === 1 ? 2 : 1]);
  }
  const sprite = (S, o, side) => S.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '.') return;
    const open = side && (row[x + side] ?? '.') === '.' && y < S.length - 5 && !'kGm'.includes(ch);
    f(o.x + x, o.y + y, open ? mix(SPRITE[ch], [255, 206, 140], 0.4) : SPRITE[ch]);
  }));
  sprite(ME, L.me, 1);
  sprite(HER, L.her, -1);
  sprite(CAT, L.cat, 0);

  bigPine(f, 4, H + 6, Math.round(H * 0.97), 900, L.wide ? 0.2 : 0.13);
  bigPine(f, W - 5, H + 6, Math.round(H * 0.9), 1200, L.wide ? 0.2 : 0.11);
  for (let x = 0; x < W; x++) {
    const near = Math.abs(x - F.x) < 60 ? 0.35 : 1, h = (2 + wave(x * 0.09, 44) * 9 + rnd(x * 2.3) * 5) * near;
    const lean = (rnd(x + 4) - 0.5) * 0.7;
    for (let k = 0; k < h; k++) f(x + k * lean, H - 1 - k, k > h * 0.7 ? C.grass[0] : C.pine[k > h * 0.35 ? 1 : 0]);
  }
  return fg;
}

export function paintStill(W, H, night, paper) {
  const L = layout(W, H), K = night ? NIGHT : DAY;
  const sky = paintSky(W, H, L, K, paper, night), raw = paintLand(W, H, L), fg = makeCanvas(W, H);
  const heat = new Float32Array(W * H), Hs = L.house, F = L.fire;
  const pool = (x, y, cx, cy, rx, ry) => clamp(1 - Math.hypot((x - cx) / rx, (y - cy) / ry)) ** 1.5;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, j = i * 4;
    if (!raw.d[j + 3]) continue;
    const dusk = 1.12 - 0.3 * clamp((y - L.shore) / (H - L.shore));
    let warm = y > Hs.y ? pool(x, y, Hs.x + 20, Hs.y + 2, 34, 13) * 0.9 + pool(x, y, Hs.x + 56, Hs.y + 2, 24, 12) * 0.8 : pool(x, y, Hs.x + 64, Hs.y - 18, 17, 17) * 0.75;
    if (L.wide) warm += pool(x, y, L.lamp.x, L.lamp.y + 4, 17, 10) * 0.8;
    warm = (Math.floor(warm * 6 + bayer(x, y)) / 6) * K.fire;
    for (let k = 0; k < 3; k++) fg.d[j + k] = raw.d[j + k] * (K.amb[k] * dusk + warm * [1, 0.62, 0.26][k]);
    fg.d[j + 3] = 255;
    const r = Math.hypot(x - F.x, (y - F.y + 4) * 1.75) / 86;
    if (r < 1) heat[i] = (Math.floor((1 - r) ** 1.9 * 14 + bayer(x, y)) / 14) * K.fire * 1.5;
  }
  return { L, K, sky, fg, raw, heat, night };
}

export function paint(ctx, W, H, t, still) {
  const { L, K, sky, fg, raw, heat, night } = still;
  const out = makeCanvas(W, H), d = out.d, { set, blend } = out;
  d.set(sky.d);
  const open = (x, y) => y < (sky.tops[clamp(Math.round(x), 0, W - 1)] ?? 0) - 1;

  if (night) for (let i = 0; i < W * 0.16; i++) {
    const x = Math.floor(rnd(i + 0.3) * W), y = Math.floor(L.hz * (0.14 + rnd(i + 99) * 0.6));
    if (!open(x, y) || Math.hypot(x - L.planet.x, (y - L.planet.y) * 1.6) < L.planet.r * 2.3) continue;
    const tw = 0.55 + 0.45 * Math.sin(t * (1 + rnd(i) * 2) + i * 2), c = rnd(i + 5) > 0.7 ? [255, 226, 196] : [226, 234, 255];
    blend(x, y, c, 0.35 + 0.65 * tw);
    if (rnd(i + 8) > 0.82) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { blend(x + a, y + b, c, 0.55 * tw); if (tw > 0.8) blend(x + a * 2, y + b * 2, c, 0.2); }
  }
  const sp = (t % 11) / 1.1;
  if (night && sp < 1) for (let k = 0; k < 18; k++) { const x = W * 0.2 + sp * W * 0.32 - k * 1.6, y = H * 0.08 + sp * H * 0.13 - k * 0.65; if (open(x, y)) blend(x, y, [255, 255, 255], (1 - k / 18) * Math.sin(sp * Math.PI)); }

  for (let y = L.hz; y < L.shore + 2; y++) {
    const q = (y - L.hz) / (L.shore - L.hz), wob = Math.round(Math.sin(y * 1.7 + t * 1.5) * (0.4 + q * 1.8) + Math.sin(y * 0.6 - t) * q);
    const src = Math.max(0, 2 * L.hz - y * 1 - 1 - Math.round(q * 22)), k = 0.24 + q * 0.3;
    for (let x = 0; x < W; x++) {
      const a = (src * W + clamp(x + wob, 0, W - 1)) * 4, b = (y * W + x) * 4;
      for (let j = 0; j < 3; j++) d[b + j] = sky.d[a + j] + (K.water[j] - sky.d[a + j]) * k;
      d[b + 3] = 255;
    }
    for (let n = 0; n < W / 60; n++) {
      const s = y * 7 + n * 31, len = 3 + rnd(s) * (4 + q * 14);
      if (rnd(s + 1) < 0.55) continue;
      const x0 = (((rnd(s + 2) * W + t * (rnd(s + 3) - 0.5) * 7) % W) + W) % W, fade = 0.5 + 0.5 * Math.sin(t * 0.8 + s);
      for (let i = 0; i < len; i++) blend(x0 + i, y, K.glint, 0.16 * fade);
    }
    const spread = 4 + q * 13;
    for (let i = -spread; i <= spread; i++) {
      const g = Math.sin(i * 0.9 + y * 2.3 + t * 2.2) + Math.sin(i * 0.33 - y * 1.1 - t * 1.4);
      if (g > 0.65 + Math.abs(i / spread) * 1.1) blend(L.planet.x + i, y, K.planet[3], 0.6 - q * 0.15);
    }
    const ly = y - (L.shore - 8);
    if (L.wide && ly >= 0) for (let i = -2; i <= 2; i++) if (Math.sin(y * 2 + i + t * 3) > Math.abs(i) * 0.5 - 0.2) blend(L.lamp.x - 5 + i, y, GLOW.yellow, 0.4 * K.fire);
  }
  for (let y = 0; y < 5; y++) for (let x = 0; x < W; x++) {
    const m = fbm(x * 0.035 + t * 0.06, y * 0.3 + 70);
    if (m * 1.5 - y * 0.14 - 0.2 > bayer(x, y)) blend(x, L.hz + y, K.mist, 0.2);
  }

  const flick = 0.92 + 0.07 * Math.sin(t * 7) + 0.05 * Math.sin(t * 11.3 + 1);
  for (let i = 0, n = W * H; i < n; i++) {
    const j = i * 4;
    if (!fg.d[j + 3]) continue;
    const h = heat[i] * flick;
    d[j] = fg.d[j] + raw.d[j] * h; d[j + 1] = fg.d[j + 1] + raw.d[j + 1] * h * 0.52; d[j + 2] = fg.d[j + 2] + raw.d[j + 2] * h * 0.26; d[j + 3] = 255;
  }

  const M = L.mill, cx = M.x, cy = M.y - M.h - 1, vane = C.vane.map((v, i) => v * K.amb[i] * 1.1), dim = vane.map((v) => v * 0.72);
  for (let b = 0; b < 10; b++) {
    const a = t * 0.7 + (b / 10) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
    for (let r = 3; r < 12; r += 0.7) { set(cx + ca * r, cy + sa * r, vane); if (r > 6) set(cx + ca * r - sa, cy + sa * r + ca, dim); }
  }
  set(cx, cy, GLOW.red);

  const Hs = L.house, X = Hs.x, gy = Hs.y, hum = 0.94 + 0.06 * Math.sin(t * 2.3);
  const lit = (x, y, c) => { if (x < W && raw.d[(y * W + x) * 4] === GLOW.window[0] && raw.d[(y * W + x) * 4 + 2] === GLOW.window[2]) set(x, y, c); };
  PANES.forEach(([x, y, w, h], n) => {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const bar = i === w >> 1 || (w > 15 && (i === 4 || i === 14)) || j === Math.floor(h * 0.45);
      const drape = n !== 1 && (i < 3 - (j >> 2) || i > w - 4 + (j >> 2));
      lit(X + x + i, gy + y + j, bar ? C.wood[0] : drape ? mix([196, 84, 80], GLOW.windowLow, 0.25) : mix(GLOW.windowLow, GLOW.window, clamp((1 - j / h) * 1.2) * hum));
    }
  });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) lit(X + 63 + i, gy - 20 + j, j === 0 ? C.wood[0] : i === 1 ? GLOW.white : GLOW.yellow);
  const lamp = L.lamp;
  if (L.wide) for (let j = 0; j < 3; j++) for (let i = -1; i < 2; i++) set(lamp.x + i, lamp.y + j, i ? GLOW.windowLow : j === 1 ? GLOW.white : GLOW.window);
  if (L.wide) for (let y = -6; y <= 8; y++) for (let x = -8; x <= 8; x++) { const g = (1 - Math.hypot(x, y - 1) / 8) * 0.42 * K.fire; if (g > bayer(x, y) * 0.3) blend(lamp.x + x, lamp.y + y, GLOW.orange, g * hum); }
  for (let i = 0; i < 16; i++) {
    const p = (t * 0.09 + i / 16) % 1, r = 1 + p * 3.4;
    const sx = X + 65 + Math.sin(p * 5 + t * 0.2) * 2.5 + p * p * 26, sy = gy - 74 - p * 40;
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r && bayer(sx + x, sy + y) > p * 0.9) blend(sx + x, sy + y, night ? [156, 150, 190] : [255, 255, 255], 0.62 * (1 - p));
  }

  const { me, her, cat, fire: F } = L;
  const glow = rnd(Math.floor(t * 3)) > 0.35 ? [222, 236, 255] : [164, 198, 255];
  for (const [x, y] of [[13, 15], [13, 16], [13, 17]]) set(me.x + x, me.y + y, glow);
  for (const [x, y, k] of [[12, 6, 0.3], [10, 9, 0.2], [11, 13, 0.3], [11, 14, 0.35], [11, 15, 0.25], [12, 16, 0.45], [12, 17, 0.45], [11, 19, 0.4], [13, 19, 0.4]]) blend(me.x + x, me.y + y, glow, k);
  if (t % 4.3 < 0.2) set(me.x + 10, me.y + 5, out.get(me.x + 9, me.y + 6));
  if ((t + 1.7) % 5.1 < 0.2) set(her.x + 6, her.y + 5, out.get(her.x + 7, her.y + 5));
  for (let i = 0; i < 6; i++) { const p = (t * 0.35 + i / 6) % 1; blend(her.x + 1.5 + Math.sin(p * 7 + i) * 1.2, her.y + 12 - p * 9, [255, 255, 255], 0.6 * (1 - p)); }
  const tail = Math.sin(t * 1.2) > 0.6 ? 1 : 0, fur = SPRITE.a.map((v, i) => v * (K.amb[i] + [0.5, 0.3, 0.13][i] * K.fire));
  set(cat.x + 10, cat.y + 4, fur); set(cat.x + 11, cat.y + 3 - tail, fur); set(cat.x + 11, cat.y + 2 - tail, fur);
  if (Math.sin(t * 0.9) < 0.75) { set(cat.x + 1, cat.y + 2, SPRITE.A.map((v) => v * 0.7)); set(cat.x + 3, cat.y + 2, SPRITE.A.map((v) => v * 0.7)); }

  for (let y = -26; y <= 10; y++) for (let x = -28; x <= 28; x++) { const g = (1 - Math.hypot(x / 28, (y + 8) / 18)) * 0.3 * K.fire * flick; if (g > bayer(x, y) * 0.22) blend(F.x + x, F.y + y, GLOW.orange, g); }
  for (let k = -6; k <= 6; k++) {
    const a = F.y + 2 - Math.round(k * 0.28), b = F.y + 2 + Math.round(k * 0.28);
    set(F.x + k, a, C.log[1]); set(F.x + k, a + 1, C.log[0]); set(F.x + k, b, Math.abs(k) < 4 && rnd(k + Math.floor(t * 5)) > 0.4 ? GLOW.ember : C.log[2]); set(F.x + k, b + 1, C.log[0]);
  }
  for (const s of [-1, 1]) { set(F.x + 6 * s, F.y + 4, C.logEnd); set(F.x + 6 * s, F.y, C.logEnd); }
  const beat = Math.floor(t * 10) / 10;
  for (const [ox, w, h, s] of [[-3, 2.4, 7, 1], [3, 2.3, 6, 2], [0, 4.1, 14, 3]]) {
    const tall = h * (0.86 + 0.2 * wave(beat * 3, s));
    for (let y = 0; y < tall; y++) {
      const q = y / tall, sway = Math.sin(beat * 4 + q * 4 + s * 2) * q * 2.4, half = w * Math.sin(Math.PI * (0.34 + q * 0.66)) ** 0.9 * (1.05 - q * 0.25);
      for (let x = -7; x <= 7; x++) {
        const v = 1 - Math.abs(x - sway) / Math.max(0.4, half) - (cloud(x * 0.5 + s * 9, y * 0.35 - beat * 5 + 200) - 0.4) * 0.5 * q;
        if (v < 0.04) continue;
        const z = v * 1.25 - q * 0.75;
        set(F.x + ox + x, F.y + 2 - y, z > 0.5 ? GLOW.white : z > 0.16 ? GLOW.yellow : z > -0.26 ? GLOW.orange : GLOW.red);
      }
    }
  }
  for (let i = 0; i < 14; i++) {
    const p = (t * (0.3 + rnd(i) * 0.25) + i / 14) % 1;
    blend(F.x + Math.sin(i * 3 + p * 6) * (2 + p * 9), F.y - 7 - p * 42, p < 0.4 ? GLOW.yellow : GLOW.ember, (1 - p) * 0.95);
  }
  for (let i = 0; i < 14; i++) {
    const on = Math.sin(t * (0.8 + rnd(i)) + i * 4);
    if (on < 0) continue;
    const x = (rnd(i + 30) * W + Math.sin(t * 0.4 + i) * 10 + W) % W, y = L.shore - 6 + rnd(i + 60) * (H - L.shore) * 0.85 + Math.sin(t * 0.7 + i * 2) * 4;
    blend(x, y, C.fly, 0.4 + on * 0.6);
    if (night) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) blend(x + a, y + b, C.fly, 0.3 * on);
  }
  ctx.putImageData(out.img, 0, 0);
}
