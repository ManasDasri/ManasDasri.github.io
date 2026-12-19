import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import os from 'node:os';

const [, , W = '750', H = '400', SPP = '32', out = 'cafe.f32', pw = process.cwd()] = process.argv;
const { chromium } = createRequire(`${pw}/`)('playwright-core');
const root = `${os.homedir()}/Library/Caches/ms-playwright/`;
const dir = root + readdirSync(root).filter((d) => /^chromium-\d+$/.test(d)).sort().pop();
const mac = readdirSync(dir).find((d) => d.startsWith('chrome-mac'));
const app = readdirSync(`${dir}/${mac}`).find((d) => d.endsWith('.app'));
const browser = await chromium.launch({
  executablePath: `${dir}/${mac}/${app}/Contents/MacOS/${app.replace('.app', '')}`,
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage();
page.on('console', (m) => console.log(m.text()));
const scene = readFileSync(new URL('./scene.glsl', import.meta.url), 'utf8');
const b64 = await page.evaluate(async ({ scene, W, H, SPP }) => {
  const gl = new OffscreenCanvas(8, 8).getContext('webgl2');
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  console.log(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  gl.getExtension('EXT_color_buffer_float');
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const program = (src) => {
    const p = gl.createProgram(), fs = sh(gl.FRAGMENT_SHADER, src);
    gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(p,0,1); }'));
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(p));
    gl.useProgram(p);
    return p;
  };
  const px = new Float32Array(4), G = [187, 77, 224];
  const bake = program(scene.replace('#version 300 es', '#version 300 es\n#define BAKE'));
  const grid = gl.createTexture(), gfb = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_3D, grid);
  gl.texStorage3D(gl.TEXTURE_3D, 1, gl.RG32F, ...G);
  gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER, gfb);
  gl.viewport(0, 0, G[0], G[1]);
  for (let z = 0; z < G[2]; z++) {
    gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, grid, 0, z);
    gl.uniform1i(gl.getUniformLocation(bake, 'layer'), z);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, px);
  }
  const prog = program(scene);
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_3D, grid);
  gl.uniform1i(gl.getUniformLocation(prog, 'grid'), 2);
  gl.activeTexture(gl.TEXTURE0);
  const make = () => {
    const tex = [0, 1].map(() => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, W, H);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      return t;
    });
    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    tex.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0));
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    return { tex, fb };
  };
  let a = make(), b = make();
  gl.viewport(0, 0, W, H);
  gl.uniform1i(gl.getUniformLocation(prog, 'prevLamp'), 0);
  gl.uniform1i(gl.getUniformLocation(prog, 'prevDay'), 1);
  gl.uniform2f(gl.getUniformLocation(prog, 'res'), W, H);
  const uf = gl.getUniformLocation(prog, 'frame');
  gl.enable(gl.SCISSOR_TEST);
  const TILE = 200, t0 = performance.now();
  for (let s = 0; s < SPP; s++) {
    a.tex.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
    gl.bindFramebuffer(gl.FRAMEBUFFER, b.fb);
    gl.uniform1i(uf, s);
    for (let y = 0; y < H; y += TILE) {
      for (let x = 0; x < W; x += TILE) {
        gl.scissor(x, y, TILE, TILE);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.readPixels(x, y, 1, 1, gl.RGBA, gl.FLOAT, px);
      }
    }
    if (gl.isContextLost()) throw new Error('context lost at sample ' + s);
    [a, b] = [b, a];
    if (s % 16 === 1) { console.log(`${s}/${SPP} ${((performance.now() - t0) / 1000).toFixed(1)}s`); await new Promise((r) => setTimeout(r)); }
  }
  console.log(`done ${((performance.now() - t0) / 1000).toFixed(1)}s`);
  if (gl.isContextLost()) throw new Error('context lost');
  gl.bindFramebuffer(gl.FRAMEBUFFER, a.fb);
  const buf = new Float32Array(W * H * 8);
  [0, 1].forEach((i) => { gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); gl.readPixels(0, 0, W, H, gl.RGBA, gl.FLOAT, buf, W * H * 4 * i); });
  for (let i = 0; i < buf.length; i++) buf[i] /= SPP;
  const blob = new Blob([buf]);
  return new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(blob); });
}, { scene, W: +W, H: +H, SPP: +SPP });
writeFileSync(out, Buffer.from(b64, 'base64'));
await browser.close();
