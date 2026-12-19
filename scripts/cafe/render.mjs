import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import os from 'node:os';

const [, , out, pw, scaleArg = '1', sppArg = '120', only = ''] = process.argv;
const FRAMES = JSON.parse(readFileSync(new URL('./frames.json', import.meta.url)));
const S = +scaleArg, W = Math.round(FRAMES.size[0] * S), H = Math.round(FRAMES.size[1] * S);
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
mkdirSync(out, { recursive: true });

await page.evaluate(({ scene, W, H }) => {
  const gl = new OffscreenCanvas(8, 8).getContext('webgl2');
  gl.getExtension('EXT_color_buffer_float');
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const program = (src) => {
    const p = gl.createProgram(), fs = sh(gl.FRAGMENT_SHADER, src);
    gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(p,0,1); }'));
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(p));
    return p;
  };
  const near = (target) => [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((f) => gl.texParameteri(target, f, gl.NEAREST));
  const px = new Float32Array(4), G = [187, 77, 224];
  const bake = program(scene.replace('#version 300 es', '#version 300 es\n#define BAKE'));
  const prog = program(scene);
  const grid = gl.createTexture(), gfb = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_3D, grid);
  gl.texStorage3D(gl.TEXTURE_3D, 1, gl.RG32F, ...G);
  near(gl.TEXTURE_3D);

  const c = new OffscreenCanvas(380, 600), g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, 380, 600);
  g.fillStyle = g.strokeStyle = '#fff';
  g.textAlign = 'center';
  [['today', 66, 110], ['flat white', 46, 220], ['filter', 46, 290], ['ship it', 46, 360], ['no decaf', 46, 430]].forEach(([t, size, y]) => { g.font = `${size}px Chalkduster`; g.fillText(t, 190, y); });
  g.lineWidth = 5;
  g.beginPath(); g.moveTo(90, 142); g.quadraticCurveTo(190, 156, 292, 138); g.stroke();
  g.beginPath(); g.moveTo(150, 492); g.lineTo(156, 548); g.lineTo(214, 548); g.lineTo(222, 492); g.closePath(); g.moveTo(220, 504); g.quadraticCurveTo(256, 512, 216, 534); g.stroke();
  const board = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, board);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const make = () => {
    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    const tex = [0, 1, 2, 3].map((i) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, W, H);
      near(gl.TEXTURE_2D);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0);
      return t;
    });
    gl.drawBuffers([0, 1, 2, 3].map((i) => gl.COLOR_ATTACHMENT0 + i));
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('framebuffer');
    return { tex, fb };
  };
  let a = make(), b = make();
  const at = (p, n) => gl.getUniformLocation(p, n);

  globalThis.shoot = async ({ name, pose, box, spp, lines }) => {
    const t0 = performance.now();
    gl.disable(gl.SCISSOR_TEST);
    gl.useProgram(bake);
    gl.uniform1fv(at(bake, 'pose'), pose);
    gl.activeTexture(gl.TEXTURE5);
    gl.bindTexture(gl.TEXTURE_3D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, gfb);
    gl.viewport(0, 0, G[0], G[1]);
    for (let z = 0; z < G[2]; z++) {
      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, grid, 0, z);
      gl.uniform1i(at(bake, 'layer'), z);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (z % 8 === 0) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, px);
    }
    gl.useProgram(prog);
    gl.uniform1fv(at(prog, 'pose'), pose);
    ['prevLamp', 'prevDay', 'prevAlb', 'prevGeo', 'board', 'grid'].forEach((n, i) => gl.uniform1i(at(prog, n), i));
    gl.uniform2f(at(prog, 'res'), W, H);
    gl.uniform1i(at(prog, 'lines'), lines ? 1 : 0);
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, board);
    gl.activeTexture(gl.TEXTURE5);
    gl.bindTexture(gl.TEXTURE_3D, grid);
    gl.viewport(0, 0, W, H);
    gl.enable(gl.SCISSOR_TEST);
    gl.clearColor(0, 0, 0, 0);
    gl.scissor(0, 0, W, H);
    for (const t of [a, b]) { gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb); gl.clear(gl.COLOR_BUFFER_BIT); }
    const [bx, by, bw, bh] = box, TILE = 100;
    const uf = at(prog, 'frame');
    for (let s = 0; s < spp; s++) {
      a.tex.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
      gl.bindFramebuffer(gl.FRAMEBUFFER, b.fb);
      gl.uniform1i(uf, s);
      for (let y = 0; y < bh; y += TILE) for (let x = 0; x < bw; x += TILE) {
        gl.scissor(bx + x, H - by - bh + y, Math.min(TILE, bw - x), Math.min(TILE, bh - y));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.readPixels(bx + x, H - by - bh + y, 1, 1, gl.RGBA, gl.FLOAT, px);
      }
      if (gl.isContextLost()) throw new Error('context lost');
      [a, b] = [b, a];
      if (s === 3 && bw === W) console.log(`${name}: ${((performance.now() - t0) / 4000).toFixed(1)}s a sample`);
      await new Promise((r) => setTimeout(r));
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, a.fb);
    const n = bw * bh * 4, buf = new Float32Array(n * 4), part = new Float32Array(n);
    for (let i = 0; i < 4; i++) { gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); gl.readPixels(bx, H - by - bh, bw, bh, gl.RGBA, gl.FLOAT, part); buf.set(part, n * i); }
    for (let i = 0; i < buf.length; i++) buf[i] /= spp;
    console.log(`${name}: ${((performance.now() - t0) / 1000).toFixed(1)}s`);
    return new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(new Blob([buf])); });
  };
}, { scene: readFileSync(new URL('./scene.glsl', import.meta.url), 'utf8'), W, H });

const REST = [0, 0, 0, 0, 0, 0, 0, 0];
const jobs = [{ name: 'room', pose: REST, box: [0, 0, W, H], spp: +sppArg }];
for (const [who, { box, frames }] of Object.entries(FRAMES.people)) {
  const px = box.map((v) => Math.round(v * S));
  frames.forEach((f, i) => jobs.push({ name: `${who}-${i}`, box: px, spp: +sppArg, pose: REST.map((_, k) => f[k] ?? 0) }));
}
if (sppArg === 'lines') jobs.forEach((j) => Object.assign(j, { spp: 1, lines: true }));
for (const job of jobs.filter((j) => (!only || only.split(',').includes(j.name)) && !existsSync(`${out}/${j.name}.f32`))) {
  writeFileSync(`${out}/${job.name}.f32`, Buffer.from(await page.evaluate((j) => globalThis.shoot(j), job), 'base64'));
}
await browser.close();
