'use client';

import { useEffect, useRef } from 'react';

// The theme switch: a small Earth-like planet with a moon. In light mode its day side faces you;
// click and the sun swings round behind it, the planet turns to its night side (city lights,
// a thin rim of atmosphere), and the theme changes halfway. Three.js loads after the page, and
// the planet's maps are painted from noise on first load, so there are no image files.
const VERT = `
varying vec3 vN; varying vec2 vUv; varying vec3 vV;
void main(){
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = `
varying vec3 vN; varying vec2 vUv; varying vec3 vV;
uniform sampler2D day, night, clouds;
uniform vec3 sun;
uniform float drift;
void main(){
  vec3 n = normalize(vN);
  float l = dot(n, sun);
  float lit = smoothstep(-.12, .25, l);
  vec4 d = texture2D(day, vUv);
  float c = texture2D(clouds, vUv + vec2(drift, 0.)).r;
  vec3 dayCol = mix(d.rgb, vec3(1.), c * .85) * (.08 + .92 * max(l, 0.));
  // sunlight glints off the sea
  vec3 h = normalize(sun + vV);
  dayCol += vec3(1., .95, .85) * pow(max(dot(n, h), 0.), 40.) * d.a * .6 * (1. - c);
  vec3 nightCol = texture2D(night, vUv).rgb * (1. - c * .8) * 1.4;
  vec3 col = mix(nightCol, dayCol, lit);
  // the atmosphere, brightest at the edge and on the lit side
  float rim = pow(1. - max(dot(n, vV), 0.), 2.5);
  col += vec3(.3, .55, 1.) * rim * (.25 + .9 * smoothstep(-.3, .6, l));
  gl_FragColor = vec4(col, 1.);
}`;

// value noise, for painting the maps
function noise2(seed) {
  const p = new Uint8Array(512), r = (i) => ((Math.sin(i * 127.1 + seed * 311.7) * 43758.5453) % 1 + 1) % 1;
  for (let i = 0; i < 256; i++) p[i] = p[i + 256] = Math.floor(r(i) * 256);
  const h = (x, y) => p[(p[x & 255] + y) & 255] / 255;
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}
// fbm on a sphere, so the map wraps with no seam at the date line
function sphereFbm(n, lon, lat, scale, oct = 5) {
  const x = Math.cos(lat) * Math.cos(lon), y = Math.cos(lat) * Math.sin(lon), z = Math.sin(lat);
  let v = 0, a = 0.5, f = scale;
  for (let i = 0; i < oct; i++) { v += a * (n(x * f + 10, y * f + z * f * 0.7 + 3) * 0.5 + n(y * f + 5, z * f - x * f * 0.6 + 7) * 0.5); f *= 2.1; a *= 0.5; }
  return v;
}
function paint(THREE) {
  const W = 256, H = 128;
  const make = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const day = make(), night = make(), cloud = make();
  const dd = day.getContext('2d').createImageData(W, H), nd = night.getContext('2d').createImageData(W, H), cd = cloud.getContext('2d').createImageData(W, H);
  const land = noise2(1), lights = noise2(2), sky = noise2(3);
  for (let y = 0; y < H; y++) {
    const lat = (0.5 - y / H) * Math.PI, polar = Math.abs(lat) / (Math.PI / 2);
    for (let x = 0; x < W; x++) {
      const lon = (x / W) * Math.PI * 2, i = (y * W + x) * 4;
      const e = sphereFbm(land, lon, lat, 1.6) - 0.5;
      const ice = polar > 0.82 + e * 0.3;
      let r, g, b, sea = 0;
      if (ice) [r, g, b] = [236, 240, 245];
      else if (e > 0.02) {
        const k = Math.min(1, (e - 0.02) * 5), dry = Math.abs(lat) < 0.5 ? 0.6 : 0.2;
        [r, g, b] = [70 + 90 * k * dry + 40 * k, 105 + 40 * k - 30 * dry, 55 + 25 * k];
      } else {
        const k = Math.min(1, -e * 6);
        [r, g, b] = [14 + 20 * (1 - k), 52 + 50 * (1 - k), 110 + 50 * (1 - k)];
        sea = 255;
      }
      dd.data.set([r, g, b, sea], i);
      // cities: clustered specks on land away from the ice
      const city = !ice && e > 0.03 && sphereFbm(lights, lon, lat, 6, 3) > 0.58 ? Math.min(1, (sphereFbm(lights, lon, lat, 14, 2) - 0.35) * 3) : 0;
      nd.data.set([255 * city, 190 * city, 110 * city, 255], i);
      const cl = Math.max(0, Math.min(1, (sphereFbm(sky, lon, lat, 2.4) - 0.47) * 4));
      cd.data.set([255 * cl, 255 * cl, 255 * cl, 255], i);
    }
  }
  day.getContext('2d').putImageData(dd, 0, 0);
  night.getContext('2d').putImageData(nd, 0, 0);
  cloud.getContext('2d').putImageData(cd, 0, 0);
  const tex = (c) => { const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t; };
  return { day: tex(day), night: tex(night), clouds: tex(cloud) };
}
function moonMap(THREE) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64;
  const g = c.getContext('2d'), d = g.createImageData(128, 64), n = noise2(9);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 128; x++) {
    const v = 120 + 90 * (sphereFbm(n, (x / 128) * Math.PI * 2, (0.5 - y / 64) * Math.PI, 2.5, 4) - 0.5);
    d.data.set([v, v, v * 0.98, 255], (y * 128 + x) * 4);
  }
  g.putImageData(d, 0, 0);
  // a few craters
  for (let i = 0; i < 14; i++) {
    const x = (i * 53) % 128, y = 8 + ((i * 29) % 48), r = 2 + (i % 4);
    g.fillStyle = 'rgba(40,40,40,.35)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.arc(x - 0.6, y - 0.6, r * 0.7, 0, 7); g.fill();
  }
  return new THREE.CanvasTexture(c);
}

export default function ThemePlanet({ dark, onToggle, label }) {
  const box = useRef(null);
  const api = useRef(null);
  const darkRef = useRef(dark);

  useEffect(() => {
    let gone = false, raf = 0, cleanup = () => {};
    import('three').then((THREE) => {
      if (gone) return;
      const el = box.current;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(3, devicePixelRatio || 1));
      renderer.setSize(el.clientWidth, el.clientHeight);
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
      camera.position.set(0, 0.35, 5.4);
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld(); // the sun is passed to the shader in view space

      const maps = paint(THREE);
      const uniforms = { ...Object.fromEntries(Object.entries(maps).map(([k, v]) => [k, { value: v }])), sun: { value: new THREE.Vector3() }, drift: { value: 0 } };
      const planet = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32), new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms }));
      planet.rotation.z = 0.4; // the planet's tilt
      const moon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 32, 16), new THREE.MeshStandardMaterial({ map: moonMap(THREE), roughness: 1 }));
      const light = new THREE.DirectionalLight(0xffffff, 2.4);
      scene.add(planet, moon, light, new THREE.AmbientLight(0xffffff, 0.04));

      // the sun's angle round the planet: 0 in front (day), PI behind (night)
      let angle = darkRef.current ? Math.PI : 0, from = angle, to = angle, start = 0, t = 0, switched = true, last = 0;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const render = () => {
        const s = new THREE.Vector3(Math.sin(angle) * 0.95 + 0.3, 0.35, Math.cos(angle)).normalize();
        light.position.copy(s).multiplyScalar(10);
        uniforms.sun.value.copy(s).transformDirection(camera.matrixWorldInverse);
        planet.rotation.y = t * 0.25;
        uniforms.drift.value = t * 0.004;
        moon.position.set(Math.cos(t * 0.6) * 1.75, 0.25 + Math.sin(t * 0.6) * 0.35, Math.sin(t * 0.6) * 1.75);
        moon.rotation.y = -t * 0.6;
        renderer.render(scene, camera);
      };
      const frame = (now) => {
        raf = 0;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
        last = now;
        if (!reduced) t += dt;
        if (from !== to) {
          const k = Math.min(1, (now - start) / 900);
          const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          angle = from + (to - from) * e;
          if (!switched && k >= 0.5) { switched = true; api.current.onHalf?.(); }
          if (k >= 1) from = to;
        }
        render();
        if (!document.hidden && (!reduced || from !== to)) raf = requestAnimationFrame(frame);
      };
      const go = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };
      api.current = {
        // each switch turns the sun half a circle further, always the same way
        spin(onHalf) {
          from = angle;
          to = from + Math.PI;
          start = performance.now();
          switched = false;
          api.current.onHalf = onHalf;
          go();
        },
        // switched some other way (the command palette): face the right side
        sync() {
          const isDark = document.documentElement.classList.contains('dark');
          darkRef.current = isDark;
          if (from === to && Math.round(angle / Math.PI) % 2 !== (isDark ? 1 : 0)) angle = from = to = angle + Math.PI;
          render();
        },
      };
      const vis = () => go();
      document.addEventListener('visibilitychange', vis);
      window.addEventListener('theme-change', api.current.sync);
      go();
      cleanup = () => {
        cancelAnimationFrame(raf);
        document.removeEventListener('visibilitychange', vis);
        window.removeEventListener('theme-change', api.current.sync);
        renderer.dispose();
        renderer.domElement.remove();
      };
    });
    return () => { gone = true; cleanup(); };
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(e) => {
        const btn = e.currentTarget;
        darkRef.current = !darkRef.current;
        if (!api.current) return onToggle(btn); // WebGL not ready yet: just switch
        api.current.spin(() => onToggle(btn));
      }}
      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-raised"
    >
      <span ref={box} aria-hidden="true" className="block w-7 h-7 [&>canvas]:block" />
    </button>
  );
}
