'use client';

import { useEffect, useRef } from 'react';

// A static picture printed like a two-colour risograph: the page's ink (black, or white in dark
// mode) and a fluorescent pink, each laid down as its own rotated halftone screen, a hair out
// of register, with paper grain. Drawn once per size and theme by one WebGL fragment shader.
// scene="eeg": an EEG montage as a ridgeline, one channel per row, with a burst of gamma
//   activity picked out in pink (the kind of signal Med-EEG looks for).
// scene="planet": a planet's rim rising from the bottom, its bands printed in pink.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `
precision highp float;
uniform vec2 res;
uniform float dpr;
uniform int scene;     // 0 eeg, 1 planet
uniform vec3 ink;
uniform vec3 pop;
uniform vec3 paper;

const int CH = 9;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(float x){ float i = floor(x), f = fract(x); return mix(hash(vec2(i, 0.)), hash(vec2(i + 1., 0.)), f * f * (3. - 2. * f)); }
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a * noise2(p); p *= 2.03; a *= .5; } return v; }

// the burst: where along the trace it happens
float burstAt(float x){ return exp(-pow((x - .63) / .05, 2.)); }

// one channel's voltage at x (0..1), in units of row height
float signal(float x, float k){
  float alpha = sin(x * 58. + k * 1.7) * .22 + sin(x * 23. + k * 2.9) * .18;
  float drift = (noise(x * 9. + k * 7.) - .5) * .7;
  float jitter = (noise(x * 160. + k * 31.) - .5) * .22;
  float gamma = burstAt(x) * sin(x * 420. + k) * (.55 + .45 * sin(k * 1.3)) * 1.3;
  return (alpha + drift + jitter + gamma) * .55;
}

// coverage of each ink at uv (0..1, y down): x = ink, y = pink
vec2 eeg(vec2 uv){
  float rowH = .7 / float(CH);
  float lw = 1.6 * dpr / res.y;          // the trace's half-width
  // front rows are lower on the page; the first row (from the front) whose trace is above the
  // pixel hides everything behind it
  for (int j = 0; j < CH; j++){
    float k = float(CH - 1 - j);
    float base = .24 + rowH * (k + 1.);
    float line = base - signal(uv.x, k) * rowH;
    if (uv.y >= line - lw){
      if (uv.y < line + lw) return vec2(1., 0.);
      // under the trace: a printed fill that fades with depth, pink where the burst is
      float depth = (uv.y - line) / rowH;
      float shade = .42 * exp(-depth * 2.2);
      float b = burstAt(uv.x) * step(2., mod(k + 1., 3.) + 1.); // two channels in three carry it
      return vec2(shade * (1. - b * .6), b * .75 * exp(-depth * 1.4));
    }
  }
  // above every trace: faint ticks, like chart paper
  return vec2(step(.985, fract(uv.x * 24.)) * .12, 0.);
}

vec2 planet(vec2 uv){
  float aspect = res.x / res.y;
  vec2 s = vec2((uv.x - .5) * aspect, uv.y);
  vec2 d = s - vec2(0., 2.25);
  float R = 1.75, r = length(d);
  if (r > R){
    float glow = exp(-pow((r - R) / .06, 2.)) * .5;
    float star = step(.996, hash(floor(uv * res / (4. * dpr))));
    return vec2(max(.06, star), glow);
  }
  float lit = clamp(dot(normalize(d), normalize(vec2(-.9, -1.))), -1., 1.);
  float bands = fbm(vec2(d.x * 2.5, d.y * 9.));
  float shadow = 1. - smoothstep(-.5, 1., lit);
  return vec2(.15 + .75 * shadow, smoothstep(.42, .62, bands) * (.3 + .6 * (1. - shadow)));
}

float screen(vec2 px, float ang, float cell, float cov){
  float cs = cos(ang), sn = sin(ang);
  vec2 q = mat2(cs, -sn, sn, cs) * px;
  vec2 g = (fract(q / cell) - .5) * cell;
  float rad = sqrt(clamp(cov, 0., 1.)) * cell * .7;
  return smoothstep(rad + .7, rad - .7, length(g));
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 uv = px / res;
  float cell = 3.2 * dpr;
  vec2 o = vec2(1.1 * dpr) / res;               // the pink drum sits slightly off register
  vec2 a = scene == 0 ? eeg(uv) : planet(uv);
  vec2 b = scene == 0 ? eeg(uv + o) : planet(uv + o);
  float inkDots = a.x >= .999 ? 1. : screen(px, .785, cell, a.x);
  float popDots = screen(px + 1.7 * dpr, .262, cell, b.y);
  vec3 col = paper;
  col = mix(col, pop, popDots * .92);
  col = mix(col, ink, inkDots * .94);
  col += (hash(px) - .5) * .04;
  gl_FragColor = vec4(col, 1.);
}`;

export default function RisoScene({ scene = 'eeg', className = '', children }) {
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
    const u = Object.fromEntries(['res', 'dpr', 'scene', 'ink', 'pop', 'paper'].map((n) => [n, gl.getUniformLocation(prog, n)]));
    gl.uniform1i(u.scene, scene === 'planet' ? 1 : 0);

    const token = (n) => getComputedStyle(document.documentElement).getPropertyValue(`--c-${n}`).trim().split(/\s+/).map((v) => v / 255);
    let raf = 0;
    const draw = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        el.width = Math.round(el.clientWidth * dpr);
        el.height = Math.round(el.clientHeight * dpr);
        gl.viewport(0, 0, el.width, el.height);
        gl.uniform2f(u.res, el.width, el.height);
        gl.uniform1f(u.dpr, dpr);
        gl.uniform3fv(u.ink, token('text'));
        gl.uniform3fv(u.pop, token('pop'));
        gl.uniform3fv(u.paper, token('paper'));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      });
    };

    const ro = new ResizeObserver(draw);
    ro.observe(el);
    window.addEventListener('theme-change', draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('theme-change', draw);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [scene]);

  return (
    <div className={`relative select-none ${className}`}>
      <canvas ref={canvas} aria-hidden="true" className="block w-full h-full bg-paper" />
      {children}
    </div>
  );
}
