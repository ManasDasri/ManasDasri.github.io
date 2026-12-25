'use client';

import { useEffect } from 'react';

const GAP = { hover: 55, press: 30, release: 30, drop: 260, chime: 0, boing: 0 };
const last = {};
let ctx, out, noise;

export const soundOn = () => {
  try {
    return localStorage.getItem('sound') !== 'off';
  } catch {
    return true;
  }
};

export function wake() {
  if (!ctx) {
    ctx = new AudioContext();
    out = ctx.createGain();
    out.gain.value = 0.8;
    out.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  return Promise.all([ctx.resume(), click ?? loadClick().then((b) => b && ctx.decodeAudioData(b.slice(0))).then((b) => (click ??= b))]);
}

function shape(gain, t, attack, length, peak) {
  gain.setValueAtTime(0.0001, t);
  gain.exponentialRampToValueAtTime(peak, t + attack);
  gain.exponentialRampToValueAtTime(0.0001, t + length);
}

function tone(to, t, from, end, length, peak, attack = 0.004) {
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(end, t + length);
  shape(g.gain, t, attack, length, peak);
  osc.connect(g).connect(to);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

function grain(to, t, from, end, length, peak, q = 1, attack = 0.002) {
  const src = ctx.createBufferSource(), band = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = noise;
  band.type = 'bandpass';
  band.Q.value = q;
  band.frequency.setValueAtTime(from, t);
  band.frequency.exponentialRampToValueAtTime(end, t + length);
  shape(g.gain, t, attack, length, peak);
  src.connect(band).connect(g).connect(to);
  src.start(t, Math.random() * 0.6, length + 0.02);
}

let file, click;
const loadClick = () => (file ??= fetch('/sounds/click.wav').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).catch(() => (file = null)));
function snap(to, t, v, from, peak) {
  if (!click) return;
  const src = ctx.createBufferSource(), g = ctx.createGain();
  src.buffer = click;
  src.playbackRate.value = v;
  g.gain.value = peak;
  src.connect(g).connect(to);
  src.start(t, from, 0.03);
}

const SOUNDS = {
  hover(to, t, v) {
    grain(to, t, 3400 * v, 2800 * v, 0.012, 0.1, 1.2);
    tone(to, t, 1500 * v, 1180 * v, 0.022, 0.02);
  },
  press: (to, t, v) => snap(to, t, v, 0, 0.42),
  release: (to, t, v) => snap(to, t, v, 0.05, 0.24),
  drop(to, t, v) {
    tone(to, t, 430 * v, 1150 * v, 0.09, 0.13);
    tone(to, t + 0.1, 720 * v, 1650 * v, 0.07, 0.06);
  },
  boing(to, t, v) {
    const osc = ctx.createOscillator(), wobble = ctx.createOscillator(), depth = ctx.createGain(), g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150 * v, t);
    osc.frequency.exponentialRampToValueAtTime(260 * v, t + 0.5);
    wobble.frequency.setValueAtTime(26, t);
    wobble.frequency.linearRampToValueAtTime(11, t + 0.55);
    depth.gain.setValueAtTime(75, t);
    depth.gain.linearRampToValueAtTime(4, t + 0.55);
    shape(g.gain, t, 0.006, 0.6, 0.2);
    wobble.connect(depth).connect(osc.frequency);
    osc.connect(g).connect(to);
    [osc, wobble].forEach((o) => { o.start(t); o.stop(t + 0.62); });
  },
  chime(to, t) {
    tone(to, t, 587, 587, 0.35, 0.1);
    tone(to, t + 0.08, 880, 880, 0.5, 0.08);
  },
};

export function play(name, x = innerWidth / 2) {
  const now = performance.now();
  if (ctx?.state !== 'running' || !soundOn() || now - (last[name] ?? -1e4) < GAP[name]) return;
  last[name] = now;
  const pan = ctx.createStereoPanner();
  pan.pan.value = Math.max(-0.7, Math.min(0.7, (x / innerWidth) * 1.4 - 0.7));
  pan.connect(out);
  SOUNDS[name](pan, ctx.currentTime, 0.95 + Math.random() * 0.1);
  setTimeout(() => pan.disconnect(), 900);
}

const HIT = 'a, button, summary, label, input, [cmdk-item], .art-ray, .art-turtle, .art-shark';
const nameOf = (el) => (el.matches('i') ? 'drop' : 'hover');

export default function Sounds() {
  useEffect(() => {
    loadClick();
    let over = null;
    const hit = (e) => e.target.closest?.(HIT);
    const enter = (e) => {
      if (e.pointerType !== 'mouse') return;
      const el = hit(e);
      if (el && el !== over) play(nameOf(el), e.clientX);
      over = el;
    };
    const down = (e) => {
      if (!soundOn()) return;
      const el = hit(e);
      wake().then(() => e.pointerType === 'mouse' && el && !el.matches('.nav-bulb, .bobble') && play('press', e.clientX), () => {});
    };
    const up = (e) => hit(e) && e.pointerType === 'mouse' && play('release', e.clientX);
    const tap = (e) => e.pointerType === 'touch' && hit(e) && play('press', e.clientX);
    const list = [['pointerover', enter], ['pointerdown', down], ['pointerup', up], ['click', tap]];
    list.forEach(([type, fn]) => addEventListener(type, fn, { passive: true }));
    return () => list.forEach(([type, fn]) => removeEventListener(type, fn));
  }, []);
  return null;
}
