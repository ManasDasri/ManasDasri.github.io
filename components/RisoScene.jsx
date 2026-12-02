'use client';

import { useEffect, useRef } from 'react';

// A static picture printed like a two-colour risograph: the page's ink (black, or white in dark
// mode) and a fluorescent pink, each laid down as its own rotated halftone screen, a hair out
// of register, with paper grain. Drawn once per size and theme by one WebGL fragment shader.
// scene="sky": a night sky with a spiral galaxy and a ringed planet (the header).
// scene="land": hills drawn in contour lines under a setting pink planet (the footer).
// Stickers and labels go on top as children.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `
precision highp float;
uniform vec2 res;
uniform float dpr;
uniform int scene;     // 0 sky, 1 land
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

vec2 land(vec2 p, vec2 size){
  float inkC = stars(p, 18., .12);
  float popC = 0.;

  // the planet setting behind the hills, its glow in pink
  vec2 c = size * vec2(.68, .66);
  float R = size.y * .42;
  float r = length(p - c);
  if (r < R){
    vec2 d = (p - c) / R;
    inkC = .06 + .4 * smoothstep(.2, -.9, d.x + d.y);
    popC = .35 + .55 * smoothstep(.45, .62, fbm(vec2(d.x * 2., d.y * 9.)));
  } else {
    popC = exp(-pow((r - R) / 7., 2.)) * .7;
  }

  // two ridges; each hill is shaded with contour lines of its own height
  for (int i = 0; i < 2; i++){
    float k = float(i);
    float top = size.y * (.6 + .16 * k) - size.y * (.12 - k * .04) * fbm(vec2(p.x * .007 + k * 4., k));
    if (p.y > top){
      float h = fbm(p * vec2(.006, .02) + k * 9.) * 9. + p.y * .06;
      float line = step(.82, fract(h));
      float edge = step(p.y - top, 1.6);
      return vec2(max(max(edge, line * .9), .05 + .05 * k), 0.);
    }
  }
  return vec2(inkC, popC);
}

float screen(vec2 px, float ang, float cell, float cov){
  vec2 q = rot(ang) * px;
  vec2 g = (fract(q / cell) - .5) * cell;
  float rad = sqrt(clamp(cov, 0., 1.)) * cell * .7;
  return smoothstep(rad + .7, rad - .7, length(g));
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 p = px / dpr, size = res / dpr;
  vec2 o = vec2(1.1, .8);                       // the pink drum sits slightly off register
  vec2 a = scene == 0 ? sky(p, size) : land(p, size);
  vec2 b = scene == 0 ? sky(p + o, size) : land(p + o, size);
  float cell = 3. * dpr;
  float inkDots = a.x >= .999 ? 1. : screen(px, .785, cell, a.x);
  float popDots = screen(px + 1.7 * dpr, .262, cell, b.y);
  vec3 col = paper;
  col = mix(col, pop, popDots * .92);
  col = mix(col, ink, inkDots * .94);
  col += (hash(px) - .5) * .04;
  gl_FragColor = vec4(col, 1.);
}`;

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
    const u = Object.fromEntries(['res', 'dpr', 'scene', 'ink', 'pop', 'paper'].map((n) => [n, gl.getUniformLocation(prog, n)]));
    gl.uniform1i(u.scene, scene === 'land' ? 1 : 0);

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
    <div className={`relative select-none overflow-hidden ${className}`}>
      <canvas ref={canvas} aria-hidden="true" className="block w-full h-full bg-paper" />
      {children}
    </div>
  );
}
