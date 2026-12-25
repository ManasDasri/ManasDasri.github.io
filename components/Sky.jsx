'use client';

import { useEffect, useRef } from 'react';

const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
const FRAG = `
precision highp float;
uniform vec2 res;
uniform float dpr;
uniform int layer;

float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return v; }

const vec3 LINE = vec3(.035, .15, .22);
const vec3 BODY = vec3(.975, .985, .985);

float cut(float phase, float gap, float shade){
  float d = abs(fract(phase / gap) - .5) * gap;
  float w = gap * .5 * smoothstep(.12, 1., shade);
  return smoothstep(w + .45, w - .45, d) * step(.1, shade);
}

vec4 puff(float f, vec2 base, vec2 span, float k){
  float t = hash(vec2(f, k)), lift = hash(vec2(f, k + 1.));
  float dome = pow(max(0., 1. - pow(abs(t * 2. - 1.), 2.2)), .75);
  vec2 c = base + vec2((t - .5) * span.x, -span.y * dome * lift * .8);
  return vec4(c, span.y * mix(.27, .15, lift) * (.7 + .6 * hash(vec2(f, k + 2.))), lift);
}
float reach(vec2 d, float r, float f){
  return r + (noise(d * 5.5 / r + f) - .5) * .2 * r + (noise(d * 15. / r + f) - .5) * .06 * r - length(d);
}
vec4 cloud(vec2 p, vec2 base, vec2 span, float k){
  float front = 9.; vec4 hit = vec4(0.); float id = 0.;
  for (int i = 0; i < 54; i++){
    vec4 c = puff(float(i), base, span, k);
    if (c.w < front && length(p - c.xy) < c.z * 1.2 && reach(p - c.xy, c.z, float(i)) > 0.){ front = c.w; hit = c; id = float(i); }
  }
  if (front > 8.) return vec4(0.);
  float shadow = 0.;
  for (int i = 0; i < 54; i++){
    vec4 c = puff(float(i), base, span, k);
    if (c.w < front) shadow = max(shadow, exp(-max(0., length(p - c.xy - vec2(.12, .1) * c.z) - c.z) / (c.z * .2)));
  }
  float edge = reach(p - hit.xy, hit.z, id), rim = 1. - edge / hit.z;
  vec2 d = (p - hit.xy) / hit.z;
  float lee = dot(d, normalize(vec2(.66, .75)));
  float shade = smoothstep(.02, 1.05, lee) * .8 + shadow * .58 + .12 * smoothstep(.75, 1., rim);
  shade += .35 * smoothstep(-.12 * span.y, .1 * span.y, p.y - base.y);
  shade *= .72 + .6 * fbm(p * .025 + id);
  vec2 hub = hit.xy - vec2(.66, .75) * hit.z * .5;
  float ink = cut(length(p - hub) + 2. * noise(p * .05 + id), 3.4, shade);
  ink = max(ink, cut(dot(p, vec2(.78, -.62)) + 1.6 * noise(p * .06), 4.2, shade * 1.4 - .85));
  ink = max(ink, smoothstep(1.5, .5, edge));
  return vec4(mix(BODY, LINE, clamp(ink, 0., 1.)), 1.);
}

vec4 over(vec4 a, vec4 b){ return a.a > .5 ? a : b; }

vec4 moon(vec2 p, vec2 c, float r){
  vec2 d = (p - c) / r;
  float l = length(d);
  if (l > 1.) return vec4(0.);
  float shade = smoothstep(-.35, 1., dot(d, normalize(vec2(.7, .6)))) * .85;
  shade += smoothstep(.5, .62, fbm(d * 2.1 + 4.)) * .42;
  for (int i = 0; i < 11; i++){
    float f = float(i);
    vec2 o = (vec2(hash(vec2(f, 3.)), hash(vec2(f, 5.))) - .5) * 1.5;
    float cr = .05 + .11 * hash(vec2(f, 9.)), q = length(d - o) / cr;
    if (q < 1.) shade += .32 * smoothstep(-.6, .8, dot((d - o) / cr, vec2(-.7, -.6)));
    else if (q < 1.25) shade -= .25;
  }
  float ph = length(p - c + vec2(.7, .6) * r * 1.6);
  float ink = cut(ph, 3.4, shade);
  ink = max(ink, smoothstep(1.4, .4, (1. - l) * r));
  return vec4(mix(BODY, LINE, clamp(ink, 0., 1.)), 1.);
}

float peak(float x, float k, float w){
  float i = floor(x / w), best = 0.;
  for (int j = -1; j < 2; j++){
    float c = i + float(j), cx = (c + .5 + (hash(vec2(c, k)) - .5) * .7) * w;
    float h = .45 + .55 * hash(vec2(c, k + 2.));
    best = max(best, h - abs(x - cx) / w * (.62 + .25 * hash(vec2(c, k + 4.))));
  }
  return best;
}
vec4 range(vec2 p, float base, float tall, float w, float k){
  float jag = (fbm(vec2(p.x * .018, k)) - .5) * .24 + (noise(vec2(p.x * .11, k)) - .5) * .045;
  float h = peak(p.x, k, w) + jag, top = base - tall * h;
  if (p.y < top) return vec4(0.);
  float e = 5., depth = (p.y - top) / tall;
  float x = p.x + (fbm(vec2(p.y * .03, floor(p.x / w) + k)) - .5) * w * .7 * min(1., depth * 3.) + (noise(p * .12) - .5) * 9.;
  float slope = (peak(x + e, k, w) - peak(x - e, k, w)) / (2. * e) * w;
  float rib = fbm(vec2(p.x * .035 + sign(slope) * depth * 2.6, depth * 1.6 + k));
  float shade = (slope < 0. ? .74 : .12) + (rib - .5) * 1.5;
  shade += smoothstep(.55, 1., depth) * .1;
  float lean = slope < 0. ? .5 : -.5;
  float ph = p.y * .82 + p.x * lean + 7. * rib;
  float ink = cut(ph, 3.7, clamp(shade, 0., .95));
  ink = max(ink, smoothstep(1.8, .6, p.y - top));
  return vec4(mix(BODY, LINE, clamp(ink, 0., 1.)), 1.);
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / dpr, s = res / dpr;
  float u = clamp(min(s.x / 1280., s.y / 830.), .5, 1.35);
  bool slim = s.x < 640.;
  vec4 c = vec4(0.);
  if (layer == 0){
    c = moon(p, slim ? vec2(s.x * .76, s.y * .6) : vec2(s.x * .845, s.y * .25), (slim ? 118. : 96.) * u);
  } else if (layer == 1){
    c = cloud(p, vec2(s.x * (slim ? -.02 : .045), s.y * .95), vec2(600., 330.) * u, 4.);
    c = over(c, cloud(p, vec2(s.x * .2, s.y * 1.0), vec2(470., 170.) * u, 11.));
  } else if (layer == 2){
    c = cloud(p, vec2(s.x * (slim ? 1.03 : .97), s.y * .96), vec2(640., 370.) * u, 23.);
    c = over(c, cloud(p, vec2(s.x * .79, s.y * 1.01), vec2(480., 160.) * u, 31.));
  } else {
    c = range(p, s.y * 1.02, 165. * u, 190. * u, 5.);
    c = over(c, range(p, s.y * .97, 215. * u, 330. * u, 2.));
  }
  gl_FragColor = vec4(c.rgb * c.a, c.a);
}`;

let press;
function make() {
  const c = document.createElement('canvas'), gl = c.getContext('webgl', { antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  return { c, gl, at: (n) => gl.getUniformLocation(prog, n) };
}

export default function Sky({ children }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current, plates = [...el.querySelectorAll('canvas')];
    let id = 0, wide = 0;
    const engrave = () => {
      const w = el.clientWidth, h = el.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      if (!w || (wide === w && matchMedia('(hover: none)').matches)) return;
      wide = w;
      if (!press || press.gl.isContextLost()) press = make();
      if (!press) return;
      const { c, gl, at } = press;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(at('res'), c.width, c.height);
      gl.uniform1f(at('dpr'), dpr);
      plates.forEach((plate) => {
        gl.uniform1i(at('layer'), +plate.dataset.layer);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        plate.width = c.width;
        plate.height = c.height;
        plate.getContext('2d').drawImage(c, 0, 0);
      });
      el.dataset.done = '';
    };
    engrave();
    const ro = new ResizeObserver(() => { clearTimeout(id); id = setTimeout(engrave, 120); });
    ro.observe(el);

    if (matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return () => ro.disconnect();
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0;
    const step = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      el.style.setProperty('--px', x.toFixed(3));
      el.style.setProperty('--py', y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.004 ? requestAnimationFrame(step) : 0;
    };
    const move = (e) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      raf ||= requestAnimationFrame(step);
    };
    el.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <div ref={box} className="sky">
      <div className="sky-air" aria-hidden="true" />
      <canvas data-layer="0" className="sky-plate sky-moon" aria-hidden="true" />
      {children}
      <canvas data-layer="3" className="sky-plate sky-peaks" aria-hidden="true" />
      <canvas data-layer="1" className="sky-plate sky-left" aria-hidden="true" />
      <canvas data-layer="2" className="sky-plate sky-right" aria-hidden="true" />
      <div className="sky-mist" aria-hidden="true" />
    </div>
  );
}
