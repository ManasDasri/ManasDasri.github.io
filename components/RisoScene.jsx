'use client';

import { useEffect, useRef } from 'react';

// A picture printed like a two-colour risograph: the page's ink (black, or white in dark
// mode) and a fluorescent pink, each laid down as its own rotated halftone screen, a hair out
// of register, with paper grain. One WebGL fragment shader; prints are drawn once per size and theme.
// scene="clouds": the header, drifting night cloud in four blues (not a print; see clouds()).
// scene="sky": a night sky with a spiral galaxy and a ringed planet.
// scene="deep": the footer, the sea cut open with a leviathan drifting below a paper boat.
// Any project's slug: a small print of what that project does (see SCENES).
// Stickers and labels go on top as children.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `
precision highp float;
uniform vec2 res;
uniform float dpr;
uniform float t;
uniform int scene;     // see SCENES below
uniform vec3 ink;
uniform vec3 pop;
uniform vec3 paper;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.03; a *= .5; } return v; }
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

// stars: one chance per cell; the brightest get a four-point glint
float stars(vec2 p, float cell, float chance){
  vec2 c = floor(p / cell), f = p - (c + .5) * cell;
  float h = hash(c);
  if (h < 1. - chance) return 0.;
  vec2 o = (vec2(hash(c + 3.1), hash(c + 7.7)) - .5) * cell * .7;
  vec2 d = abs(f - o);
  float r = .6 + 1.4 * fract(h * 91.);
  float s = step(length(d), r);
  if (fract(h * 37.) > .82) s = max(s, step(d.x, .5) * step(d.y, r * 5.) + step(d.y, .5) * step(d.x, r * 5.));
  return min(s, 1.);
}

// coverage of each ink at p (css px): x = ink, y = pink
vec2 sky(vec2 p, vec2 size){
  float inkC = stars(p, 16., .16) + .05 * step(.9, hash(floor(p / 2.)));
  float popC = 0.;

  // the galaxy, tilted and seen at an angle, two arms winding out of a bright core
  vec2 q = rot(-.32) * (p - size * vec2(.44, .52));
  q.y *= 2.7;
  float r = length(q) / (size.y * .72);
  float th = atan(q.y, q.x);
  float arms = pow(.5 + .5 * cos(2. * th - 9. * log(r + .04)), 2.);
  float dust = fbm(q * .035);
  float g = exp(-r * 3.2) * (.25 + .75 * arms) * (.5 + .9 * dust) + exp(-r * r * 90.) * .9;
  inkC = max(inkC, g * 1.1);
  popC = max(popC, exp(-r * r * 22.) * .85 + arms * exp(-r * 4.) * dust * .5);

  // a ringed planet, lit from the top left; the near half of its ring crosses in front
  vec2 c = size * vec2(.86, .38);
  float R = size.y * .17;
  vec2 d = p - c;
  vec2 rq = rot(.38) * d; rq.y *= 3.6;
  float ringR = length(rq) / R;
  float ring = step(1.45, ringR) * step(ringR, 2.15) * (.55 + .35 * step(.5, fract(ringR * 5.)));
  float front = step(0., rq.y);
  if (length(d) < R){
    float lit = dot(normalize(vec3(d / R, sqrt(max(0., 1. - dot(d, d) / (R * R))))), normalize(vec3(-.6, -.6, .5)));
    inkC = .08 + .8 * smoothstep(-.2, 1., lit);
    popC = smoothstep(.45, .6, fbm(vec2(d.x * .02, d.y * .11) + 3.)) * .8 * smoothstep(-.4, .4, lit);
    if (front > 0.) inkC = max(inkC, ring);
  } else if (ring > 0.) {
    inkC = ring;
  }
  return vec2(clamp(inkC, 0., 1.), popC);
}

float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h); }
float box(vec2 p, vec2 h, float r){ vec2 d = abs(p) - h + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }

// the footer: the sea cut open. Above, a paper boat under a setting planet; below, contour
// lines going down into the dark, and a leviathan drifting through, too big for the frame,
// a wake of bioluminescent pink behind it. It drifts slowly (t).
const float PI = 3.14159;
float wcy(float x){ return .025 * sin(x * 3.1 + .4) + .02 * x * x * sin(x * 5. - t * .7); }  // whale's spine
float wh(float x){                                                                          // its half-height
  float head = sqrt(clamp(x / .13, 0., 1.));
  return .14 * head * (1. - .86 * smoothstep(.2, .88, x)) * (1. - .12 * smoothstep(.0, .2, x) * smoothstep(.3, .1, x));
}
vec2 whale(vec2 q, float px){                     // q: whale units, x 0 head → 1 tail, y down; px: one css px
  float cy = wcy(q.x), h = wh(q.x), y = q.y - cy;
  float inkC = -1., popC = 0.;
  // flippers first, so the body overlaps their root: a long humpback pectoral, swept back
  float fl = seg(q, vec2(.25, cy + .05), vec2(.43, wcy(.43) + .2 + .012 * sin(t * .5)));
  float fw = mix(.026, .007, clamp((q.x - .25) / .18, 0., 1.));
  if (fl < fw) inkC = fl > fw - 1.6 * px ? 1. : .62 + .2 * step(.6, fract(q.x * 60.)) * step(.5, (q.y - cy) / .2);
  // the flukes: two lobes spreading from a thin stock, a notch in the trailing edge
  if (q.x > .84 && q.x < 1.){
    float s = (q.x - .84) / .16, w = .012 + .17 * pow(s, 1.7);
    float tip = 1. - .07 * (1. - abs(y) / max(w, 1e-3)) - .04 * smoothstep(.0, .02, abs(y));
    if (abs(y) < w && q.x < tip) inkC = abs(abs(y) - w) < 1.6 * px || tip - q.x < 1.6 * px ? 1. : .62;
  }
  // a small dorsal fin
  if (q.x > .66 && q.x < .74){
    float top = -h - .025 * sin((q.x - .66) / .08 * PI) * smoothstep(.74, .69, q.x);
    if (y < -h + .5 * px && y > top) inkC = y < top + 1.6 * px ? 1. : .62;
  }
  if (q.x > 0. && q.x < .9 && abs(y) < h){
    float v = y / h;                              // -1 back, 1 belly
    float edge = h - abs(y) < 1.6 * px || q.x < 1.6 * px / max(h, .01) * .02 ? 1. : 0.;
    float back = .58 + .22 * smoothstep(.4, .75, fbm(q * vec2(30., 60.)));          // mottled skin
    float belly = .14 + .7 * step(.82, fract(v * 9.)) * step(.05, q.x) * step(q.x, .5); // throat pleats
    inkC = max(edge, mix(back, belly, smoothstep(.05, .35, v)));
    if (abs(v - .12 - .1 * smoothstep(.0, .25, q.x)) < .03 && q.x < .27 && q.x > .015) inkC = 1.; // the jaw
    float eye = length((q - vec2(.2, cy + .015)) / px);
    if (eye < 3.2) inkC = eye < 1.8 ? 1. : .05;
    float sc = step(.975, hash(floor(q * vec2(260., 260.)))) * step(v, -.35) * step(.04, q.x) * step(q.x, .3); // barnacles
    inkC = max(inkC - sc * .5, 0.);
    popC = .2 * smoothstep(.3, .9, v) * step(q.x, .55);                             // a pale pink belly
  }
  return vec2(inkC, popC);
}

vec2 deep(vec2 p, vec2 size){
  float Y0 = size.y * .34 + 1.6 * sin(p.x * .045 + t * .9) + 1.1 * sin(p.x * .11 - t * 1.3); // the surface
  float inkC = 0., popC = 0.;

  // the planet, setting into the sea, and its glow
  vec2 c = vec2(size.x * .76, size.y * .34);
  float R = size.y * .25, r = length(p - c);

  if (p.y < Y0){
    inkC = stars(p, 17., .13);
    if (r < R){
      vec2 d = (p - c) / R;
      inkC = .06 + .42 * smoothstep(.15, -.9, d.x + d.y);
      popC = .35 + .55 * smoothstep(.45, .62, fbm(vec2(d.x * 2., d.y * 9.)));
    } else popC = exp(-pow((r - R) / 8., 2.)) * .75;
    // a paper boat on the swell
    vec2 b = (p - vec2(size.x * .27, Y0 - 1.)) / 1.5;
    float tilt = .06 * sin(t * .9);
    b = rot(tilt) * b;
    float hull = step(b.y, 0.) * step(-9., b.y) * step(abs(b.x), 17. + b.y * .9);
    float sail = step(b.y, -9.) * step(-27., b.y) * step(abs(b.x - 2.), (b.y + 27.) * .55);
    if (hull + sail > 0.){
      inkC = .12; popC = 0.;
      bool rim = abs(b.y) < 1.4 || abs(b.y + 9.) < 1.2 || abs(abs(b.x) - (17. + b.y * .9)) < 1.4 * step(-9., b.y)
              || abs(abs(b.x - 2.) - (b.y + 27.) * .55) < 1.3 * step(b.y, -9.) || abs(b.x - 2.) < .8 * step(b.y, -9.);
      if (rim) inkC = 1.;
    }
    return vec2(inkC, popC);
  }

  float depth = (p.y - Y0) / (size.y - Y0);       // 0 at the surface, 1 at the bottom
  if (abs(p.y - Y0) < 1.5) return vec2(1., 0.);    // the waterline

  // the planet's broken reflection, then light shafts falling through the water
  float refl = step(abs(p.x - c.x), R * (1. - depth * 3.)) * step(.55, noise(vec2(p.x * .09, p.y * .5 + t * .6)));
  popC = refl * .7 * (1. - depth * 3.);
  float shaft = smoothstep(.5, .85, noise(vec2((p.x + p.y * .7) * .02 + t * .03, 2.))) * smoothstep(.0, .15, depth);
  popC = max(popC, shaft * .16 * (1. - depth));
  // contour lines, closer and darker the deeper it goes
  float h = fbm(p * vec2(.005, .02) + vec2(t * .01, 0.)) * 4. + depth * (8. + 10. * depth);
  inkC = .03 + .14 * depth * depth + step(.86 - .1 * depth, fract(h)) * (.28 + .5 * depth);

  // the leviathan
  float L = max(size.x * .84, 360.);
  vec2 o = vec2(size.x * .05 + 14. * sin(t * .06), Y0 + (size.y - Y0) * .4 + 4. * sin(t * .11));
  vec2 w = whale(rot(.09) * (p - o) / L, 1. / L);   // nosing up a little
  if (w.x >= 0.){ inkC = w.x; popC = w.y; }

  // its wake: rising bubbles and pinpricks of bioluminescence trailing off the tail
  vec2 tail = o + vec2(L * .98, wcy(.98) * L + L * .09);
  vec2 cell = floor(p / 9.), f = p - cell * 9. - 4.5;
  float hh = hash(cell);
  float wake = exp(-pow((p.y - tail.y + (p.x - tail.x) * .25) / 46., 2.)) * smoothstep(tail.x - L * .35, tail.x, p.x);
  float glow = .5 + .5 * sin(t * 1.7 + hh * 40.);
  if (hh > .965 - .2 * wake && length(f) < 1.1 + 1.6 * hh * wake) popC = max(popC, .6 + .4 * glow);
  // plankton, faint and everywhere
  if (hh > .985 && length(f) < 1.) popC = max(popC, .45 * glow);
  // bubbles from the blowhole, rising
  vec2 bh = o + vec2(L * .12, (wcy(.12) - wh(.12)) * L - L * .01);
  for (int i = 0; i < 6; i++){
    float k = float(i), ph = fract(t * .09 + k / 6.);
    vec2 bp = bh + vec2(8. * sin(k * 2.3 + t * .8) + k * 3., -ph * (bh.y - Y0));
    float br = 1.5 + 2.5 * fract(k * .37);
    if (abs(length(p - bp) - br) < .8) inkC = 1.;
  }
  return vec2(clamp(inkC, 0., 1.), popC);
}

// ---------- one small print per project ----------
// med-eeg: seven channels of EEG, a gamma burst in pink
float burstAt(float x){ return exp(-pow((x - .62) / .06, 2.)); }
float eegSignal(float x, float k){
  float alpha = sin(x * 58. + k * 1.7) * .22 + sin(x * 23. + k * 2.9) * .18;
  float drift = (noise(vec2(x * 9. + k * 7., 0.)) - .5) * .7;
  float jitter = (noise(vec2(x * 160. + k * 31., 0.)) - .5) * .22;
  float gamma = burstAt(x) * sin(x * 420. + k) * (.55 + .45 * sin(k * 1.3)) * 1.3;
  return (alpha + drift + jitter + gamma) * .55;
}
vec2 eeg(vec2 p, vec2 size){
  vec2 uv = p / size;
  float rowH = .8 / 7.;
  float lw = 1.5 / size.y;
  for (int j = 0; j < 7; j++){
    float k = float(6 - j);
    float line = .06 + rowH * (k + 1.) - eegSignal(uv.x, k) * rowH;
    if (uv.y >= line - lw){
      if (uv.y < line + lw) return vec2(1., 0.);
      float depth = (uv.y - line) / rowH;
      float b = burstAt(uv.x) * step(2., mod(k + 1., 3.) + 1.);
      return vec2(.42 * exp(-depth * 2.2) * (1. - b * .6), b * .75 * exp(-depth * 1.4));
    }
  }
  return vec2(step(.985, fract(uv.x * 24.)) * .12, 0.);
}

// forme: a planet's glowing rim rising from the bottom
vec2 planet(vec2 p, vec2 size){
  vec2 uv = p / size;
  vec2 s = vec2((uv.x - .5) * size.x / size.y, uv.y);
  vec2 d = s - vec2(0., 2.25);
  float R = 1.75, r = length(d);
  if (r > R) return vec2(max(.05, stars(p, 14., .14)), exp(-pow((r - R) / .06, 2.)) * .6);
  float lit = dot(normalize(d), normalize(vec2(-.9, -1.)));
  float shadow = 1. - smoothstep(-.5, 1., lit);
  return vec2(.15 + .75 * shadow, smoothstep(.42, .62, fbm(vec2(d.x * 2.5, d.y * 9.))) * (.3 + .6 * (1. - shadow)));
}

// clause-risk-review: two contract pages, risky clauses highlighted
vec2 clause(vec2 p, vec2 size){
  vec2 h = vec2(size.y * .3, size.y * .4);
  vec2 qb = rot(.09) * (p - size * .5 - vec2(h.x * .9, 4.));
  vec2 q = rot(-.04) * (p - size * .5 + vec2(h.x * .5, 0.));
  float bb = box(qb, h, 3.), b = box(q, h, 3.);
  if (b < 0.){
    if (b > -1.) return vec2(1., 0.);
    float x = q.x + h.x - 12., y = q.y + h.y - 14.;
    float row = floor(y / 9.), fy = fract(y / 9.);
    float len = h.x * 2. - 24. - 40. * step(.65, hash(vec2(row, 9.))) * hash(vec2(row, 3.));
    float inkC = 0., popC = 0.;
    if (row >= 0. && y < h.y * 2. - 26.){
      if (x > 0. && x < len && fy < .45) inkC = .8 * step(.14, fract(x / 21. + hash(vec2(row, 1.))));
      if (step(.8, hash(vec2(row, 17.))) > 0. && x > -3. && x < len + 3. && fy < .8) popC = .85;
    }
    return vec2(inkC, popC);
  }
  if (box(q - vec2(4., 6.), h, 3.) < 0. && bb > 0.) return vec2(.35, 0.);
  if (bb < 0.) return vec2(bb > -1. ? 1. : .1 + .5 * step(.6, fract((qb.y + h.y) / 9.)) * step(12., qb.x + h.x) * step(qb.x, h.x - 12.) * .5, 0.);
  return vec2(.05 * step(.5, hash(floor(p / 3.))), 0.);
}

// sprout: a dependency tree growing up from one root
vec2 node(float i, vec2 size){
  float lvl = floor(log2(i + 1.) + .001);
  float n = pow(2., lvl), k = i - (n - 1.);
  float x = .5 + ((k + .5) / n - .5) * (.3 + .2 * lvl);
  return size * vec2(x + (hash(vec2(i, 2.)) - .5) * .04, .86 - lvl * .23 + (hash(vec2(i, 5.)) - .5) * .06);
}
vec2 tree(vec2 p, vec2 size){
  float inkC = .05 * step(.55, fract((p.x + p.y) / 6.)) * step(size.y * .9, p.y);   // soil
  float popC = 0.;
  for (int j = 1; j < 15; j++){
    float i = float(j);
    if (seg(p, node(i, size), node(floor((i - 1.) / 2.), size)) < 1.1) inkC = 1.;
  }
  for (int j = 0; j < 15; j++){
    float i = float(j);
    float d = length(p - node(i, size));
    float R = j > 6 ? 6. : 7.5;
    if (d < R){
      inkC = d > R - 1.5 ? 1. : (j > 6 ? .1 : .55);
      popC = j > 6 && d <= R - 1.5 ? .9 : 0.;
    }
  }
  return vec2(inkC, popC);
}

// gradient-works: gradient descent zigzagging down a loss surface
float loss(vec2 u){ vec2 q = rot(.5) * (u - vec2(.62, .55)); return q.x * q.x * 1.2 + q.y * q.y * 6. + .03 * sin(u.x * 11.) * sin(u.y * 9.); }
vec2 descent(vec2 p, vec2 size){
  vec2 u = vec2((p.x - size.x * .5) / size.y + .5, p.y / size.y);
  float f = loss(u);
  float inkC = .05 + step(.86, fract(sqrt(f) * 9.)) * .85, popC = 0.;
  vec2 w = vec2(-.35, .12);
  for (int i = 0; i < 18; i++){
    vec2 g = vec2(loss(w + vec2(.001, 0.)) - loss(w - vec2(.001, 0.)), loss(w + vec2(0., .001)) - loss(w - vec2(0., .001))) / .002;
    vec2 nw = w - g * .135;
    if (seg(u, w, nw) * size.y < 1.) inkC = 1.;
    if (length(u - w) * size.y < 4.) { popC = .95; inkC = .2; }
    w = nw;
  }
  vec2 m = (u - vec2(.62, .55)) * size.y;
  if (max(abs(m.x), abs(m.y)) < 6. && min(abs(m.x), abs(m.y)) < 1.) inkC = 1.;
  return vec2(inkC, popC);
}

// flow: four people in a study call, one of them speaking
vec2 call(vec2 p, vec2 size){
  float g = 10., tw = (size.x - 5. * g) / 4., th = size.y - 2. * g;
  float i = clamp(floor((p.x - g) / (tw + g)), 0., 3.);
  vec2 c = vec2(g + tw * .5 + i * (tw + g), size.y * .5);
  vec2 q = p - c;
  float b = box(q, vec2(tw, th) * .5, 8.);
  if (b > 0.) return vec2(0., 0.);
  bool talk = i == 1.;
  if (b > -1.2 || (talk && b > -3.)) return talk ? vec2(.1, 1.) : vec2(1., 0.);
  float head = length(q - vec2(0., -th * .1)) - th * .15;
  float body = length((q - vec2(0., th * .42)) / vec2(1.4, 1.)) - th * .24;
  float inkC = min(head, body) < 0. ? .6 + .3 * (hash(vec2(i, 4.)) - .5) : .08;
  return vec2(inkC, talk ? .22 : 0.);
}

// atmos: a city's air-quality field between streets, with sensors on it
vec2 aqi(vec2 p, vec2 size){
  vec2 q = rot(.2) * p;
  float street = step(min(abs(fract(q.x / 46.) - .5), abs(fract(q.y / 34.) - .5)) * 40., 1.);
  float f = fbm(p * .006 + 3.) + .25 * exp(-length(p - size * vec2(.38, .55)) / 90.);
  float inkC = max(street * .3, smoothstep(.45, .9, f) * .55 + step(.9, fract(f * 11.)) * .8);
  float popC = 0.;
  vec2 cell = floor(p / 70.), o = (vec2(hash(cell), hash(cell + 4.)) * .6 + .2) * 70.;
  float d = length(p - cell * 70. - o);
  if (hash(cell + 9.) > .45){
    if (d < 4.) { popC = .95; inkC = 0.; }
    else if (abs(d - 8.) < .9) inkC = 1.;
  }
  return vec2(inkC, popC);
}

// velora: a price path, then the cone of where it could go
float price(float x){ return .55 - (fbm(vec2(x * 5., 1.)) - .5) * .7 - (noise(vec2(x * 90., 3.)) - .5) * .05; }
vec2 cone(vec2 p, vec2 size){
  vec2 uv = p / size;
  float s = .55, lw = 1.4 / size.y;
  if (uv.x < s) return vec2(abs(uv.y - price(uv.x)) < lw ? 1. : .03, 0.);
  float t = (uv.x - s) / (1. - s), m = price(s) - .08 * t, sp = .4 * sqrt(t), d = abs(uv.y - m);
  float inkC = d < sp * .33 ? .42 : d < sp * .66 ? .24 : d < sp ? .1 : 0.;
  float popC = d < lw * 1.2 && fract(uv.x * 60.) < .55 ? 1. : d < sp * .33 ? .25 : 0.;
  if (abs(uv.x - s) * size.x < .7 && fract(uv.y * 30.) < .5) inkC = .8;
  return vec2(inkC, popC);
}

// analogue-risk: candles today, and the window from the past that looks most like them
float P(float i){ return .2 + .6 * fbm(vec2(i * .09, 7.)); }
vec2 candles(vec2 p, vec2 size){
  float cw = 12., i = floor(p.x / cw), x = p.x - (i + .5) * cw;
  float o = P(i - 1.), c = P(i), hi = max(o, c) + .03 * hash(vec2(i, 1.)), lo = min(o, c) - .03 * hash(vec2(i, 2.));
  float y = 1. - p.y / size.y;
  float n = floor(size.x / cw);
  float popC = (i > n - 9. || (i > n * .25 && i < n * .25 + 8.)) ? .28 : 0.;
  float inkC = .02;
  if (abs(x) < .7 && y > lo && y < hi) inkC = 1.;
  if (abs(x) < 3.5 && y > min(o, c) && y < max(o, c)) inkC = c < o ? 1. : (abs(x) > 2.5 || abs(y - o) * size.y < 1. || abs(y - c) * size.y < 1. ? 1. : .05);
  return vec2(inkC, popC);
}

// unclaimed: a wall of issue cards; the claimed ones are struck through, the open ones in pink
vec2 issues(vec2 p, vec2 size){
  vec2 cs = vec2(118., 44.), g = vec2(10., 10.);
  vec2 cell = floor(p / (cs + g)), f = p - cell * (cs + g) - g * .5;
  vec2 q = f - cs * .5;
  float b = box(q, cs * .5, 6.);
  if (b > 0.) return vec2(.04 * step(.5, hash(floor(p / 3.))), 0.);
  float h = hash(cell);
  bool open = h > .72;
  if (b > -1.2) return vec2(1., 0.);
  float inkC = .06, popC = open ? .3 : 0.;
  // the issue's dot and two lines of title
  if (length(f - vec2(13., 14.)) < 4.5) { if (open) { popC = 1.; inkC = 0.; } else inkC = .9; }
  float line1 = step(abs(f.y - 14.), 2.) * step(24., f.x) * step(f.x, 24. + 70. * (.5 + .5 * hash(cell + 1.)));
  float line2 = step(abs(f.y - 28.), 1.6) * step(24., f.x) * step(f.x, 24. + 50. * (.4 + .6 * hash(cell + 2.)));
  inkC = max(inkC, max(line1 * .85, line2 * .45));
  // claimed: a stroke through the card, and a "dibs" hatch
  if (!open){
    if (abs(q.y + q.x * .25) < 1.3) inkC = 1.;
    inkC = max(inkC, .1 * step(.5, fract((f.x + f.y) / 6.)));
  }
  return vec2(inkC, popC);
}

// the header: a night sky of drifting cloud in four blues, after feralui.dev's "Night sky"
// gradient (Ice Hanada #B9C8F2, Glazed Azure #6E7FBF, Clear Hanada #4A5AA0, Storm Blue #33406E)
vec3 clouds(vec2 p, vec2 size){
  vec2 uv = p / size.y;
  vec2 q = uv * 2.2 + vec2(t * .075, t * .012);                        // the wind
  vec2 w = vec2(fbm(q + vec2(0., t * .045)), fbm(q + vec2(5.2, 1.3) - t * .035)); // the churn
  float v = fbm(q + 1.8 * w) * 1.35 - (p.y / size.y) * .55 + .02;
  vec3 col = vec3(.039, .043, .2);
  col = mix(col, vec3(.2, .251, .431), smoothstep(.05, .3, v));
  col = mix(col, vec3(.29, .353, .627), smoothstep(.28, .5, v));
  col = mix(col, vec3(.431, .498, .749), smoothstep(.48, .7, v));
  col = mix(col, vec3(.725, .784, .949), smoothstep(.68, .95, v));
  return col;
}

float screen(vec2 px, float ang, float cell, float cov){
  vec2 q = rot(ang) * px;
  vec2 g = (fract(q / cell) - .5) * cell;
  float rad = sqrt(clamp(cov, 0., 1.)) * cell * .7;
  return smoothstep(rad + .7, rad - .7, length(g));
}

vec2 pick(vec2 p, vec2 size){
  if (scene == 0) return sky(p, size);
  if (scene == 1) return deep(p, size);
  if (scene == 2) return eeg(p, size);
  if (scene == 3) return planet(p, size);
  if (scene == 4) return clause(p, size);
  if (scene == 5) return tree(p, size);
  if (scene == 6) return descent(p, size);
  if (scene == 7) return call(p, size);
  if (scene == 8) return aqi(p, size);
  if (scene == 9) return cone(p, size);
  if (scene == 10) return candles(p, size);
  return issues(p, size);
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 p = px / dpr, size = res / dpr;
  if (scene == 12){ gl_FragColor = vec4(clouds(p, size) + (hash(px) - .5) * .08, 1.); return; }
  vec2 o = vec2(1.1, .8);                       // the pink drum sits slightly off register
  vec2 a = pick(p, size), b = pick(p + o, size);
  float cell = 3. * dpr;
  float inkDots = a.x >= .999 ? 1. : screen(px, .785, cell, a.x);
  float popDots = screen(px + 1.7 * dpr, .262, cell, b.y);
  vec3 col = paper;
  col = mix(col, pop, popDots * .92);
  col = mix(col, ink, inkDots * .94);
  col += (hash(px) - .5) * .04;
  gl_FragColor = vec4(col, 1.);
}`;

// the header and footer, then one print per project (by slug, or name when it has no page)
const SCENES = { sky: 0, deep: 1, 'med-eeg': 2, forme: 3, 'clause-risk-review': 4, sprout: 5, 'gradient-works': 6, flow: 7, atmos: 8, velora: 9, 'Analogue Risk': 10, unclaimed: 11, clouds: 12 };
export const hasArt = (key) => key in SCENES;

export default function RisoScene({ scene = 'sky', className = '', children }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const gl = el.getContext('webgl', { antialias: false });
    if (!gl) return; // no WebGL: the paper-coloured box stays

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['res', 'dpr', 't', 'scene', 'ink', 'pop', 'paper'].map((n) => [n, gl.getUniformLocation(prog, n)]));
    gl.uniform1i(u.scene, SCENES[scene] ?? 0);

    const token = (n) => getComputedStyle(document.documentElement).getPropertyValue(`--c-${n}`).trim().split(/\s+/).map((v) => v / 255);
    // the clouds and the deep drift (about 30 frames a second, only on screen); everything else is drawn once
    const moving = (scene === 'clouds' || scene === 'deep') && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now() - 20000;
    let raf = 0, last = 0, visible = true;
    const frame = (now) => {
      raf = 0;
      if (moving && now - last < 33) return schedule();
      last = now;
      gl.uniform1f(u.t, moving ? (now - start) / 1000 : 20);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (moving) schedule();
    };
    function schedule() {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    }
    const draw = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round(el.clientHeight * dpr);
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(u.res, el.width, el.height);
      gl.uniform1f(u.dpr, dpr);
      gl.uniform3fv(u.ink, token('text'));
      gl.uniform3fv(u.pop, token('pop'));
      gl.uniform3fv(u.paper, token('paper'));
      last = 0;
      schedule();
    };

    const ro = new ResizeObserver(draw);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      schedule();
    });
    io.observe(el);
    window.addEventListener('theme-change', draw);
    document.addEventListener('visibilitychange', schedule);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('theme-change', draw);
      document.removeEventListener('visibilitychange', schedule);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [scene]);

  return (
    <div className={`relative select-none overflow-hidden ${className}`}>
      <canvas ref={canvas} aria-hidden="true" className="block w-full h-full bg-paper" />
      {children}
    </div>
  );
}
