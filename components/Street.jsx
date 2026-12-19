import ViewCount from './ViewCount';

const HER_SITE = 'https://anushreekasturi.vercel.app/';
const GROUND = 346;

const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const n1 = (v) => +v.toFixed(1);

function wobble(points, close = true, rough = 1.5) {
  const out = [];
  points.forEach(([x, y], i) => {
    if (!close && i === points.length - 1) return out.push([x, y]);
    const [a, b] = points[(i + 1) % points.length];
    const steps = Math.max(1, Math.round(Math.hypot(a - x, b - y) / 24));
    for (let k = 0; k < steps; k++) {
      const px = x + ((a - x) * k) / steps, py = y + ((b - y) * k) / steps;
      out.push([px + (rnd(px + py * 3.1) - 0.5) * rough, py + (rnd(px * 2.3 + py) - 0.5) * rough]);
    }
  });
  return `M${out.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}${close ? 'Z' : ''}`;
}
const box = (x, y, w, h) => wobble([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
const line = (...p) => wobble(p, false);
const round = (cx, cy, rx, ry = rx) => wobble(Array.from({ length: 16 }, (_, i) => [cx + Math.cos(i / 2.546) * rx, cy + Math.sin(i / 2.546) * ry]), true, 0.7);
const join = (list) => list.join('');
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

const HOUSES = [
  [[68, GROUND], [68, 178], [104, 178], [104, 164], [179, 164], [179, 178], [215, 178], [215, GROUND]],
  [[225, GROUND], [225, 120], [215, 120], [215, 106], [459, 106], [459, 78], [485, 78], [485, 106], [535, 106], [535, 120], [525, 120], [525, GROUND]],
  [[535, GROUND], [535, 192], [690, 192], [690, GROUND]],
];
const FAR = [[-10, 236, 46], [40, 204, 34], [176, 130, 44], [524, 152, 40], [566, 116, 36], [606, 162, 50], [676, 222, 34], [716, 188, 48]];
const DOTS = range(34, (i) => ({ y: 342 - i * 8, w: n1(4.6 * (1 - i / 34) ** 1.15 + 0.35) }));

const sag = ([x, y], [a, b], drop) => (t) => [x + (a - x) * t, y + (b - y) * t + drop * 4 * t * (1 - t)];
const STRINGS = [sag([106, 163], [216, 122], 13), sag([534, 122], [716, 200], 26)];
const BULBS = STRINGS.flatMap((at) => range(6, (i) => at((i + 0.8) / 6.6)));

const SPINES = ['o', 'b', 'y', 'g', 'w', 'p', 'm'];
const books = (x, y, w, seed) => {
  const out = {};
  for (let at = x, i = seed; at < x + w - 4; i++) {
    const wide = 4.5 + rnd(i) * 3.5, tall = 13 + rnd(i + 50) * 7;
    (out[SPINES[Math.floor(rnd(i + 90) * 7)]] ??= []).push(box(at, y - tall, wide, tall));
    at += wide;
  }
  return out;
};
const SHELVES = [281, 316].flatMap((y, i) => Object.entries(books(85, y, 72, i * 40 + 7)));

const AWNING = range(13, (i) => {
  const a = i / 13, b = (i + 1) / 13, top = (t) => 236 + 278 * t, low = (t) => 222 + 306 * t;
  return `M${n1(top(a))} 202L${n1(top(b))} 202L${n1(low(b))} 230q-1 10-${n1(306 / 26)} 10t-${n1(306 / 26)}-10Z`;
});

function leaf(x, y, long, angle) {
  const c = Math.cos(angle), s = Math.sin(angle), p = (u, v) => `${n1(x + c * u - s * v)} ${n1(y + s * u + c * v)}`;
  return `M${p(0, 0)}Q${p(long * 0.5, -long * 0.32)} ${p(long, 0)}Q${p(long * 0.5, long * 0.32)} ${p(0, 0)}Z`;
}
const bush = (x, y, long, count) => join(range(count, (i) => leaf(x, y, long * (0.8 + rnd(x + i) * 0.35), -Math.PI * (0.1 + (0.8 * i) / (count - 1)))));
const pot = (x, y, w) => wobble([[x - w / 2, y - w * 0.85], [x + w / 2, y - w * 0.85], [x + w * 0.36, y], [x - w * 0.36, y]], true, 0.6);
const wheel = (x) => round(x, 331, 14.5);

const PANES = [246, 350, 454].map((x) => [x, 134]);

export default function Street() {
  return (
    <div id="footer" className="street">
      <svg className="street-art" viewBox="0 0 750 400" preserveAspectRatio="xMidYMax slice" role="group" aria-label="A small drawn street with a coffee shop, a bookshop and a plant shop">
        <g aria-hidden="true">
          <g className="st-dots">{DOTS.map(({ y, w }, i) => <path key={y} strokeWidth={w} d={`M${i % 2 ? 4 : 0} ${y}H750`} />)}</g>
          <path className="st-far" d={join(FAR.map(([x, y, w]) => box(x, y, w, GROUND - y)))} />
          <g className="st-sun"><path className="y" d={round(626, 78, 19)} /><path className="n" d={join(range(9, (i) => { const a = i / 1.432; return line([626 + Math.cos(a) * 26, 78 + Math.sin(a) * 26], [626 + Math.cos(a) * 33, 78 + Math.sin(a) * 33]); }))} /></g>
          <path className="st-moon" d="M634 57C619 60 611 73 616 86C621 99 637 103 649 94C636 94 627 86 626 75C625 68 628 61 634 57Z" />
          <path className="st-stars" d="M86 92v8m-4-4h8M172 60v6m-3-3h6M560 58v6m-3-3h6M700 128v8m-4-4h8M128 130v5m-2.5-2.5h5M684 44v5m-2.5-2.5h5" />
          <g className="st-cloud"><path d="M96 98C88 98 86 88 95 86C95 75 110 72 115 80C122 73 134 78 132 87C142 87 142 98 133 98Z" /></g>
          <g className="st-cloud st-cloud-2"><path d="M514 74C507 74 506 66 513 64C514 55 526 54 530 61C537 56 546 61 544 67C552 68 551 74 545 74Z" /></g>

          <path className="st-cut" d={join(HOUSES.map((h) => wobble(h)))} />
          <path className="st-cut" d={`${round(30, 206, 34, 42)}${box(24, 240, 12, 106)}${line([716, GROUND], [716, 196])}${box(706, 178, 20, 24)}`} />

          <g className="st-ink">
            <path className="b" d={wobble(HOUSES[0])} />
            <path className="m2" d={`${box(96, 188, 22, 18)}${box(130, 188, 22, 18)}${box(164, 188, 22, 18)}`} />
            <path className="i" d={box(74, 214, 135, 22)} />
            <path className="glass" d={box(82, 245, 78, 73)} />
            {SHELVES.map(([k, d], i) => <path key={i} className={`${k} thin`} d={join(d)} />)}
            <path className="m" d={`${box(82, 281, 78, 4)}${box(78, 317, 86, 6)}`} />
            <path className="o" d={box(172, 246, 32, 100)} />
            <path className="glass" d={box(178, 253, 20, 42)} />

            <path className="t" d={wobble([[225, GROUND], [225, 118], [525, 118], [525, GROUND]])} />
            <path className="n thin soft" d={join([[236, 130, 8], [300, 170, 16], [332, 128, 9], [322, 138, 14], [402, 166, 18], [412, 174, 14], [430, 130, 14], [506, 150, 12], [232, 160, 10], [240, 168, 12], [508, 168, 12]].map(([x, y, w]) => line([x, y], [x + w, y])))} />
            <path className="m" d={box(459, 78, 26, 28)} />
            <path className="w" d={box(215, 106, 320, 14)} />
            <path className="glass" d={join(PANES.map(([x, y]) => box(x, y, 50, 36)))} />
            <path className="n" d={join(PANES.map(([x, y]) => line([x + 25, y], [x + 25, y + 36])))} />
            <path className="g thin" d={join(PANES.map(([x, y]) => join(range(5, (i) => bush(x + 6 + i * 9.5, y + 37, 9, 3)))))} />
            <path className="m" d={join(PANES.map(([x, y]) => box(x - 4, y + 34, 58, 7)))} />
            <path className="e" d={box(225, 236, 300, 110)} />
            <path className="i" d={box(225, 178, 300, 26)} />

            <path className="glass" d={box(244, 240, 178, 80)} />
          </g>
          <g className="st-ink">
            <path className="n" d={line([333, 238], [333, 250])} />
            <path className="e" d="M320 262C321 252 327 249 333 249C339 249 345 252 346 262Z" />
            <path className="y thin" d="M328 262.5q5 6 10 0Z" />
            <path className="m thin" d="M276 320V300q0-6 4-6M390 320V300q0-6-4-6" />
            <path className="b" d="M279 320C278 305 284 298 296 298C307 298 311 304 317 311L327 312V318L312 320Z" />
            <path className="s" d="M292 299V290H302V299Q297 303 292 299Z" />
            <path className="s" d="M288 282C287 272 293 266 301 267C309 268 311 274 310.5 279L313 283L310.5 285C310 292 305 294 300 294C293 294 289 290 288 282Z" />
            <path className="h" d="M290 289C282 283 283 268 291 263C299 258 311 261 312 270C307 273 302 273 298 272C298 277 296 278 295 281C293 279 291 281 292 284Z" />
            <path className="n thin" d="M302.5 279.5a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0M302.5 279L296 278M304 288.5q3 2 5-.5" />
            <path className="m" d={`${box(312, 313, 42, 5)}M331 318h4v3h-4Z`} />
            <path className="w thin" d="M321 305h8v5q0 3-4 3t-4-3ZM338 305h8v5q0 3-4 3t-4-3Z" />
          </g>
        </g>
        <a href={HER_SITE} target="_blank" rel="noopener noreferrer" aria-label="My friend’s site, in a new tab" className="st-her">
          <rect x="344" y="256" width="48" height="64" fill="transparent" />
          <g className="st-ink">
            <path className="h" d="M356 272C358 260 376 257 383 268C390 279 384 290 389 303C385 309 374 307 370 300Z" />
            <path className="o" d="M387 320C388 305 382 298 370 298C359 298 355 304 349 311L341 312V318L354 320Z" />
            <path className="s" d="M364 299V290H374V299Q369 303 364 299Z" />
            <path className="s" d="M378 282C379 272 373 266 365 267C357 268 355 274 355.5 279L353 283L355.5 285C356 292 361 294 366 294C373 294 377 290 378 282Z" />
            <path className="h" d="M355 274C354 264 364 259 373 262C383 266 384 277 381 290C376 288 374 280 371 273C366 275 360 275 355 274Z" />
            <path className="n thin" d="M359.5 278v2.5M357 288.5q2.5 2.5 5.5 0" />
            <path className="p n" d="M373 268a2.6 2.6 0 1 1 3-3a2.6 2.6 0 1 1 2 4a2.6 2.6 0 1 1-5-1Z" />
          </g>
        </a>
        <g aria-hidden="true">
          <g className="st-steam"><path d="M325 302c-3-3 2-5 0-9" /><path d="M342 302c-3-3 2-5 0-9" /></g>
          <g className="st-steam st-smoke"><path d="M472 74c-9-8 7-13 0-24s3-12 0-20" /></g>
          <g className="st-ink">
            <path className="w" d={box(238, 318, 190, 7)} />
            <path className="n thin soft" d={`${box(250, 331, 48, 10)}${box(309, 331, 48, 10)}${box(368, 331, 48, 10)}`} />
            <path className="o" d={box(444, 246, 58, 100)} />
            <path className="glass" d={box(452, 254, 42, 52)} />
            <path className="w" d={box(460, 270, 27, 15)} />
            <path className="n thin" d="M463 270L473 260L484 270M496 312v8" />
            <path className="w" d={join(AWNING.filter((_, i) => i % 2))} />
            <path className="o" d={join(AWNING.filter((_, i) => i % 2 === 0))} />

            <path className="p" d={wobble(HOUSES[2])} />
            <path className="w" d={box(529, 184, 167, 12)} />
            <path className="g thin" d={`${bush(560, 183, 18, 5)}${bush(590, 183, 12, 5)}${bush(664, 183, 20, 6)}`} />
            <path className="i" d={box(542, 206, 141, 22)} />
            <path className="e" d={box(548, 240, 32, 106)} />
            <path className="glass" d={`${box(554, 247, 20, 44)}${box(592, 240, 86, 78)}`} />
            <path className="n thin" d={`${line([612, 240], [612, 256])}${line([655, 240], [655, 252])}`} />
            <path className="g thin" d={`${bush(608, 302, 22, 5)}${bush(635, 300, 30, 6)}${bush(662, 302, 20, 5)}${[0.5, 1, 1.6, 2.2, 2.7].map((a) => leaf(612, 262, 15, a)).join('')}${[0.4, 1, 1.6, 2.2].map((a) => leaf(655, 258, 12, a)).join('')}`} />
            <path className="o thin" d={`${pot(608, 317, 15)}${pot(635, 317, 18)}${pot(662, 317, 15)}`} />
            <path className="w thin" d={`${box(605, 254, 14, 9)}${box(649, 250, 12, 8)}`} />
            <path className="m" d={box(587, 317, 96, 6)} />

            <path className="m" d={wobble([[25, GROUND], [27, 236], [34, 236], [36, GROUND]])} />
            <path className="g" d="M30 250C6 254-8 234 2 216C-8 196 4 174 18 172C24 158 46 160 50 174C66 180 68 202 58 214C68 234 52 254 30 250Z" />
            <path className="n thin soft" d="M14 196q5-6 10-1M38 188q5-6 10-1M34 218q5-6 10-1M10 226q5-6 10-1M30 250V226l9-10M30 238l-9-9" />
            <path className="i" d={`${box(714, 202, 4, 144)}${box(708, 338, 16, 8)}`} />
            <path className="lamp" d="M707 202L704 182H728L725 202Z" />
            <path className="i" d="M701 183L716 171L731 183Z" />
            <path className="n thin wire" d={join(STRINGS.map((at) => `M${range(13, (i) => at(i / 12).map(n1).join(' ')).join('L')}`))} />
          </g>
          <g className="st-bulbs">
            {[0, 1].map((k) => <path key={k} d={join(BULBS.filter((_, i) => i % 2 === k).map(([x, y]) => `M${n1(x)} ${n1(y + 4)}h0`))} />)}
          </g>
          <g className="st-signs">
            <text x="141.5" y="231">books</text>
            <text x="375" y="198" className="big">the coffee shop</text>
            <text x="612.5" y="223">plants</text>
            <text x="473.5" y="281" className="tiny">open</text>
          </g>

          <path className="st-walk" d={box(-12, GROUND, 774, 22)} />
          <path className="st-road" d="M-12 368H762V412H-12Z" />
          <path className="st-hatch" d={join(range(66, (i) => `M${i * 12 - 30} 402l34-34`))} />
          <path className="st-kerb" d={`${line([-12, GROUND], [762, GROUND])}${line([-12, 368], [762, 368])}`} />
          <path className="st-kerb thin soft" d={join(range(13, (i) => line([i * 62 + 14, 347], [i * 62 + 6, 367])))} />

          <g className="st-ink">
            <path className="spokes" d={`${wheel(88)}${wheel(136)}`} />
            <path className="n thin" d="M88 317v28M74 331h28M78 321l20 20M98 321l-20 20M136 317v28M122 331h28M126 321l20 20M146 321l-20 20" />
            <path className="n bike" d="M88 331L99 306H127L110 331ZM99 306L110 331M96 299L99 306M127 306L124 296M127 306L136 331" />
            <path className="i" d="M89 298q7-3 14 0l-3 3h-8Z" />
            <path className="n" d="M124 296q8-4 11 2" />
            <path className="m thin" d="M129 301h17l-2.5 12h-12Z" />
            <path className="y thin" d="M133 301q-3-7 2-8q4-3 6 1q5 2 2 7Z" />

            <path className="m" d={wobble([[508, 300], [532, 300], [537, 350], [503, 350]])} />
            <path className="i" d={wobble([[511, 305], [529, 305], [532, 341], [508, 341]], true, 0.8)} />
            <path className="g thin" d={`${bush(234, 334, 20, 6)}${bush(697, 334, 22, 6)}`} />
            <path className="y" d={pot(234, 351, 19)} />
            <path className="b" d={pot(697, 351, 19)} />
          </g>
          <g className="st-signs"><text x="520" y="320" className="chalk">no</text><text x="520" y="333" className="chalk">decaf</text></g>
        </g>
      </svg>
      <p className="street-pill">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 7h8.5v3.5a3 3 0 0 1-3 3H5.5a3 3 0 0 1-3-3zM11 8h1a1.7 1.7 0 0 1 0 3.4h-1" /><path className="street-pill-steam" d="M5.3 4.8c-.8-1 .8-1.5 0-2.6M8.3 4.8c-.8-1 .8-1.5 0-2.6" /></svg>
        thanks for dropping by
        <ViewCount />
      </p>
    </div>
  );
}
