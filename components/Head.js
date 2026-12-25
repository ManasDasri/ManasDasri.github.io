const SIDE = 25;
const NODES = SIDE * SIDE;
const VERT = `
attribute vec2 home, a, b, c, d, past, now;
uniform vec2 part, sway;
varying vec2 u, from, to;
void main() {
  u = home / 6080.0;
  from = past / 6080.0;
  to = now / 6080.0;
  const vec2 pivot = vec2(0.505, 0.8);
  vec2 p = mix(mix(a, b, part.x), mix(c, d, part.x), part.y) / 6080.0 - pivot;
  float co = cos(sway.x), si = sin(sway.x);
  p = mat2(co, si, -si, co) * p + pivot + vec2(0.0, sway.y);
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
}`;
const FRAG = `
precision highp float;
varying vec2 u, from, to;
uniform sampler2D art;
uniform vec3 mood, view;
vec4 cell(float i, vec2 p) {
  vec2 inside = step(vec2(0.003), p) * step(p, vec2(0.997));
  return texture2D(art, (vec2(mod(i + 0.5, 6.0) - 0.5, floor((i + 0.5) / 6.0)) + clamp(p, 0.003, 0.997)) / vec2(6.0, 5.0)) * inside.x * inside.y;
}
vec4 face(float i, vec4 seen) {
  if (i < 0.5) return seen;
  if (i > 15.5) return cell(i, u);
  vec2 l = (u - vec2(0.379, 0.49)) / vec2(0.098, 0.075), r = (u - vec2(0.634, 0.49)) / vec2(0.098, 0.075);
  return mix(seen, cell(i, u), 1.0 - smoothstep(0.7, 1.0, min(length(l), length(r))));
}
float shuts(float i) { return abs(i - 15.0) < 0.5 ? 1.0 : 0.0; }
void main() {
  vec4 seen = mix(cell(view.x, from), cell(view.y, to), view.z);
  float lid = clamp((u.y - 0.42) / 0.15, 0.0, 1.0);
  float shut = shuts(mood.y), opens = shuts(mood.x) * (1.0 - shut);
  float line = mix(lid, 1.0 - lid, opens);
  float k = mix(mood.z, smoothstep(line - 0.08, line + 0.08, mood.z * 1.16 - 0.08), max(shut, opens));
  gl_FragColor = mix(face(mood.x, seen), face(mood.y, seen), k);
}`;

const spread = (raw) => {
  const nine = new Int16Array(raw), size = NODES * 2, all = new Int16Array(size * 16);
  all.set(nine.subarray(0, size));
  for (let n = 0; n < 15; n++) {
    const x = (n % 5) / 2, y = Math.floor(n / 5) / 2 + 0.5;
    const [a, b, c, d] = [[Math.floor(x), Math.floor(y)], [Math.ceil(x), Math.floor(y)], [Math.floor(x), Math.ceil(y)], [Math.ceil(x), Math.ceil(y)]].map(([u, v]) => (v * 3 + u + 1) * size);
    for (let i = 0; i < size; i++) all[(n + 1) * size + i] = (nine[a + i] + nine[b + i] + nine[c + i] + nine[d + i]) / 4;
  }
  return all;
};

export const stay = (v, old) => (Math.abs(v - old) > 0.6 ? Math.round(v) : old);

export function paintHead(canvas, ready) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return () => {};
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, code]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  ['home', 'a', 'b', 'c', 'd', 'past', 'now'].forEach((name, i) => gl.bindAttribLocation(program, i, name));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  const at = (name) => gl.getUniformLocation(program, name);
  const part = at('part'), view = at('view'), mood = at('mood'), sway = at('sway');
  const faces = [];
  for (let y = 0; y < SIDE - 1; y++) for (let x = 0; x < SIDE - 1; x++) {
    const i = y * SIDE + x;
    faces.push(i, i + 1, i + SIDE, i + 1, i + SIDE + 1, i + SIDE);
  }
  const point = (slot, pose) => gl.vertexAttribPointer(slot, 2, gl.SHORT, false, 0, pose * NODES * 4);
  const img = new Image();
  img.src = '/art/head.webp';
  let loaded = false;
  Promise.all([img.decode(), fetch('/art/head.bin').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))]).then(([, mesh]) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, spread(mesh), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW);
    for (let i = 0; i < 7; i++) gl.enableVertexAttribArray(i);
    point(0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    loaded = true;
    ready();
  }).catch(() => {});
  return (s) => {
    if (!loaded || gl.isContextLost()) return;
    const x = (Math.max(-1, Math.min(1, s.hx)) + 1) * 2, y = Math.max(-1, Math.min(1, s.hy)) + 1;
    const col = Math.min(3, Math.floor(x)), row = Math.min(1, Math.floor(y)), first = row * 5 + col;
    if (s.fade === 1) {
      const next = stay(y, Math.floor(s.seen / 5)) * 5 + stay(x, s.seen % 5);
      if (next !== s.seen) Object.assign(s, { past: s.seen, seen: next, fade: 0 });
    }
    [first, first + 1, first + 5, first + 6, s.past, s.seen].forEach((pose, i) => point(i + 1, pose + 1));
    gl.uniform3f(view, s.past, s.seen, s.fade);
    gl.uniform2f(part, x - col, y - row);
    gl.uniform2f(sway, (s.turn * Math.PI) / 180, s.y / 280);
    gl.uniform3f(mood, s.was, s.is, s.mix);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0);
  };
}
