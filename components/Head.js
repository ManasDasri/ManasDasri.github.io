const VERT = 'attribute vec2 p; varying vec2 v; void main() { v = vec2(p.x, -p.y) * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }';
const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D art;
uniform vec2 turn, gaze;
uniform vec3 mood;
uniform vec2 sway;
vec4 cell(float i, vec2 p) { return texture2D(art, (vec2(mod(i + 0.5, 5.0) - 0.5, floor((i + 0.5) / 5.0)) + clamp(p, 0.004, 0.996)) / vec2(5.0, 4.0)); }
vec4 face(float i, vec2 p) {
  if (i > 0.5) return cell(i, p);
  vec4 iris = cell(2.0, p - gaze * vec2(0.023, 0.014)) * cell(3.0, p).a * step(p.y, 0.6);
  return iris + cell(1.0, p) * (1.0 - iris.a);
}
float shuts(float i) { return abs(i - 4.0) < 0.5 || abs(i - 8.0) < 0.5 ? 1.0 : 0.0; }
void main() {
  const vec2 pivot = vec2(0.505, 0.75);
  float c = cos(sway.x), s = sin(sway.x);
  vec2 h = mat2(c, -s, s, c) * (v - pivot - vec2(0.0, sway.y)) + pivot;
  float depth = 1.0 - smoothstep(0.52, 1.3, length((h - vec2(0.505, 0.54)) / vec2(0.38, 0.36)));
  vec2 p = h - turn * (depth * vec2(0.044, 0.03) + vec2(0.014, 0.008));
  float lid = clamp((p.y - 0.42) / 0.15, 0.0, 1.0);
  float shut = shuts(mood.y), opens = shuts(mood.x) * (1.0 - shut);
  float line = mix(lid, 1.0 - lid, opens);
  float k = mix(mood.z, smoothstep(line - 0.08, line + 0.08, mood.z * 1.16 - 0.08), max(shut, opens));
  vec4 head = mix(face(mood.x, p), face(mood.y, p), k);
  vec4 neck = cell(3.0, v) * step(0.6, v.y);
  vec4 hair = cell(2.0, p) * step(0.6, p.y);
  gl_FragColor = head + (1.0 - head.a) * (neck + (1.0 - neck.a) * hair);
}`;

export function paintHead(canvas, src, ready) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return () => {};
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, code]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.bindAttribLocation(program, 0, 'p');
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = (name) => gl.getUniformLocation(program, name);
  const turn = at('turn'), gaze = at('gaze'), mood = at('mood'), sway = at('sway');
  let loaded = false;
  const img = new Image();
  img.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    loaded = true;
    ready();
  };
  img.src = src;
  return (s) => {
    if (!loaded || gl.isContextLost()) return;
    gl.uniform2f(turn, s.hx, s.hy);
    gl.uniform2f(gaze, s.ex, s.ey);
    gl.uniform2f(sway, (s.turn * Math.PI) / 180, s.y / 280);
    gl.uniform3f(mood, s.was, s.is, s.mix);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
