const VERT = 'attribute vec2 p; varying vec2 v; void main() { v = vec2(p.x, -p.y) * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }';
const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D art;
uniform vec2 turn, gaze;
uniform vec3 mood;
vec4 cell(float i, vec2 p) { return texture2D(art, (vec2(mod(i + 0.5, 5.0) - 0.5, floor((i + 0.5) / 5.0)) + clamp(p, 0.004, 0.996)) / vec2(5.0, 4.0)); }
vec4 face(float i, vec2 p) {
  if (i > 0.5) return cell(i, p);
  vec4 iris = cell(2.0, p - gaze * vec2(0.023, 0.014)) * cell(3.0, p).a;
  return iris + cell(1.0, p) * (1.0 - iris.a);
}
void main() {
  vec2 q = (v - vec2(0.5, 0.52)) / vec2(0.36, 0.37);
  float depth = 1.2 * exp(-1.3 * dot(q, q)) - 0.2;
  vec2 p = v - turn * (depth * vec2(0.105, 0.075) + vec2(0.016, 0.01)) * (1.0 - smoothstep(0.69, 0.84, v.y));
  gl_FragColor = mix(face(mood.x, p), face(mood.y, p), mood.z);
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
  const turn = at('turn'), gaze = at('gaze'), mood = at('mood');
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
    gl.uniform3f(mood, s.was, s.is, s.mix);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
