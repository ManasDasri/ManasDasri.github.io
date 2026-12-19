'use client';

import { useEffect, useRef } from 'react';
import { setup, token } from './RisoScene';

const PX = 2;
const FPS = 12;
const GLYPHS = [
  '000000000000010', '000010000010000', '000000111000000', '000010111010000', '000111000111000', '000101010101000', '001010100010001', '111001011000010',
  '111101101101111', '110010010010111', '111100100100111', '110101101101110', '111100111100100', '101101111101101', '101110100110101',
  '111101111101111', '101111101111101', '110101110101110', '101111111101101', '111101111110101', '101101111111101', '111100111100111',
];

const FRAG = `
precision highp float;
uniform vec2 res;
uniform float t, dark, fed;
uniform vec3 paper, pop;

float hash(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.31); }
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
float bayer(vec2 a){ return bayer2(a * .25) * .0625 + bayer2(a * .5) * .25 + bayer2(a); }

float band(float k, float turn, float r){
  float n = 7. + floor(k * .35), x = fract(turn + hash(vec2(k, 3.)) + t * .16 * pow(k / 4., -1.5) * 3.) * n;
  float f = fract(x); f = f * f * (3. - 2. * f);
  return mix(hash(vec2(floor(x), k)), hash(vec2(mod(floor(x) + 1., n), k)), f);
}

float gas(vec3 p, vec3 d){
  float r = length(p.xz);
  if (r < 2.7 || r > 10.) return 0.;
  float turn = atan(p.z, p.x) / 6.28318, k = r * 4., f = fract(k);
  float streak = mix(band(floor(k), turn, r), band(floor(k) + 1., turn, r), f);
  float fall = smoothstep(2.7, 3.1, r) * pow(1. - (r - 2.7) / 7.3, 1.25);
  vec3 v = vec3(p.z, 0., -p.x) / r * .72 / sqrt(r - 1.);
  float beam = pow(1. / (1. + dot(v, d)), 2.6);
  float wave = exp(-pow((r - 10.5 + fed * 5.) * 1.3, 2.)) * 2.2;
  return fall * (.22 + 1.15 * streak + wave) * beam * 1.1;
}

vec3 trace(vec2 px){
  float focal = min(305., res.x * 1.1);
  vec2 uv = (px - res * vec2(.485, .46)) / focal;
  float a = -.2; uv = mat2(cos(a), -sin(a), sin(a), cos(a)) * uv;
  float e = .15;
  vec3 p = 18. * vec3(0., sin(e), -cos(e));
  vec3 fw = -normalize(p), up = normalize(vec3(0., 1., 0.) - fw * fw.y), rt = cross(up, fw);
  vec3 d = normalize(fw + uv.x * rt + uv.y * up);
  vec3 h = cross(p, d); float h2 = dot(h, h);
  float light = 0., clear = 1., near = 99.;
  for (int i = 0; i < 130; i++){
    float r = length(p);
    near = min(near, r);
    if (r < 1.) return vec3(light, near, 1.);
    if (r > 22.) break;
    float s = r * .055;
    vec3 q = p + d * s;
    if (p.y * q.y < 0.){
      vec3 c = mix(p, q, p.y / (p.y - q.y));
      float g = gas(c, d) * clear;
      light += g;
      if (g > 0.) clear *= .45;
    }
    d += -1.5 * h2 * q / pow(dot(q, q), 2.5) * s;
    p = q;
  }
  return vec3(light, near, 0.);
}

float glyph(float i, vec2 c){
  GLYPH_TABLE
  return 0.;
}

void main(){
  vec2 px = floor(gl_FragCoord.xy), cell = vec2(4., 6.);
  vec2 id = floor(px / cell), in_ = px - id * cell;
  vec3 A = trace((id + vec2(.4, .5)) * cell), B = trace(px + .5);
  float th = bayer(px);
  vec3 orange = vec3(.91, .44, .18), yellow = vec3(.965, .76, .29);
  vec3 hot = mix(vec3(.067, .094, .188), vec3(1., .97, .88), dark);
  vec3 col = paper;
  float halo = B.z > .5 ? 0. : .66 * exp(-(B.y - 1.5) * .4) - .05;
  if (halo > th + .02) col = mix(paper, pop, .85);
  if (B.z > .5) col = mix(hot, paper * .4, dark);
  float L = 1. - exp(-A.x * 1.25);
  float under = 1. - exp(-B.x * 1.1);
  if (under > .06) { col = mix(B.z > .5 ? col : paper, col, step(under, .1)); if (under * .55 > th + .12) col = mix(orange, paper, .45); }
  if (L > .07){
    float tick = floor(t * 1.5 + hash(id) * 9.), pick = hash(id + tick * 1.7);
    float i = L < .4 ? floor(L * 15.) : L < .72 ? 6. + floor(pick * 8.99) : 15. + floor(pick * 6.99);
    float on = in_.x < 3. && in_.y < 5. ? glyph(i, vec2(in_.x, 4. - in_.y)) : 0.;
    vec3 heat = L > .72 ? (B.z > .5 ? vec3(1., .97, .88) : hot) : L > .46 ? mix(orange, yellow, dark) : L > .22 ? orange : mix(pop, orange, .35);
    col = mix(col, heat, on);
  }
  if (B.z < .5 && B.y < 1.72 && B.x < .5) col = hot;
  vec2 far = floor(px / 3.);
  if (L < .03 && B.y > 5. && hash(far + 3.) > .9965){
    vec2 q = abs(px - far * 3. - 1.);
    float big = step(.9984, hash(far + 3.)) * step(.35, fract(t * .13 + hash(far)));
    if (q.x + q.y < .5 + big) col = mix(paper, hot, .85);
  }
  gl_FragColor = vec4(col, 1.);
}`.replace('GLYPH_TABLE', GLYPHS.map((g, i) => `if (i < ${i}.5) return mod(floor(${parseInt([...g].reverse().join(''), 2)}. / exp2(c.x + c.y * 3.)), 2.);`).join('\n  '));

export default function BlackHole({ children }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const gl = el.getContext('webgl', { antialias: false, depth: false });
    const u = setup(gl, FRAG, ['res', 't', 'dark', 'fed', 'pop', 'paper']);
    if (!u) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0, visible = false, fedAt = -1e9;
    const paint = () => {
      clearTimeout(timer);
      if (!visible || document.hidden) return;
      gl.uniform1f(u.t, still ? 40 : 40 + (performance.now() / 1000) % 3600);
      gl.uniform1f(u.fed, Math.min(9, (performance.now() - fedAt) / 1000));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still) timer = setTimeout(() => requestAnimationFrame(paint), 1000 / FPS);
    };
    const dress = () => {
      el.width = Math.ceil(el.clientWidth / PX);
      el.height = Math.ceil(el.clientHeight / PX);
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(u.res, el.width, el.height);
      gl.uniform1f(u.dark, document.documentElement.classList.contains('dark') ? 1 : 0);
      for (const n of ['pop', 'paper']) gl.uniform3fv(u[n], token(n));
      paint();
    };
    const feed = () => { if (!still) fedAt = performance.now(); };
    const ro = new ResizeObserver(dress);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; paint(); });
    io.observe(el);
    el.addEventListener('click', feed);
    window.addEventListener('theme-change', dress);
    document.addEventListener('visibilitychange', paint);
    return () => {
      visible = false;
      clearTimeout(timer);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('click', feed);
      window.removeEventListener('theme-change', dress);
      document.removeEventListener('visibilitychange', paint);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div id="footer" className="hole">
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </div>
  );
}
