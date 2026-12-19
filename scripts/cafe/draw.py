import json
import sys
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image

geo, light, out = (Path(p) for p in sys.argv[1:4])
meta = json.loads(Path(__file__).with_name('frames.json').read_text())
W, H = meta['size']
GW, GH = W * 2, H * 2
PAD = 96

INK = '#111830'
FILL = {
    0: '#20285e', 1: '#f7eedd', 2: '#d9a06a', 3: '#2b5a50', 4: '#c98850', 5: '#d98a62', 6: '#3f8f6f', 7: '#fff3c4', 8: '#eeb58c', 9: '#3b2c33',
    10: '#70c4fa', 11: '#4a6fb5', 12: '#ffffff', 13: '#e8702e', 14: '#3a3350', 15: '#ffffff', 16: '#4a2f2a', 17: '#dfe3ea', 19: '#a0db94', 20: '#e8702e',
    21: INK, 22: '#f6c24a', 23: '#ffe08a', 24: '#f6c24a', 25: INK, 26: INK, 27: '#f59a9a', 28: '#f2cf9a', 29: '#e0a86c', 30: '#ffffff', 31: '#f6c24a',
    32: '#2f6f60', 33: '#f6c8a2', 34: '#5a3430', 35: '#5a3430', 36: '#3f8f6f', 37: '#7c2b2b', 38: '#ffffff', 39: '#f6c24a', 40: '#ffffff', 41: '#3f8f6f',
    42: INK, 43: INK, 44: '#ffffff', 45: '#7cc47a', 112: '#70c4fa', 137: '#e88a6e',
}
BOOKS = ['#e8702e', '#70c4fa', '#f6c24a', '#a0db94', '#f7eedd', '#f59a9a', '#3f8f6f']
FACE = [26, 27, 37, 40, 42, 43, 137]
GLOW = [7, 22, 23]


def rgb(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255


def resize(a, w, h):
    return np.stack([np.asarray(Image.fromarray(a[..., i].astype(np.float32)).resize((w, h), Image.BICUBIC)) for i in range(a.shape[-1])], -1)


def mean(a, n):
    for ax in (0, 1):
        first, last = np.take(a, [0], ax), np.take(a, [-1], ax)
        p = np.cumsum(np.concatenate([np.repeat(first, n + 1, ax), a, np.repeat(last, n, ax)], ax, dtype=np.float64), ax)
        a = (np.take(p, np.arange(2 * n + 1, p.shape[ax]), ax) - np.take(p, np.arange(0, p.shape[ax] - 2 * n - 1), ax)) / (2 * n + 1)
    return a


def fat(m, n):
    return mean(m.astype(np.float32), n) * (2 * n + 1) ** 2 > 0.5


@lru_cache(None)
def noise(cell, seed):
    q = np.random.default_rng(seed).normal(size=(GH // cell + 4, GW // cell + 4)).astype(np.float32)
    big = Image.fromarray(q).resize(((GW // cell + 4) * cell, (GH // cell + 4) * cell), Image.BICUBIC)
    return np.asarray(big)[cell:cell + GH, cell:cell + GW]


def read(folder, name, w, h):
    return np.fromfile(folder / f'{name}.f32', np.float32).reshape(4, h, w, 4)[:, ::-1]


def shape(a):
    ids = np.rint(a[0, ..., 0]).astype(int)
    ids[a[0, ..., 3] < 0.5] = 0
    return dict(ids=ids, z=a[3, ..., 3], nor=a[3, ..., :3], alb=np.clip(a[2, ..., :3], 0, 1))


def lit(a, w, h):
    v = np.stack([(a[k, ..., :3] / np.maximum(a[2, ..., :3], 0.04)).mean(-1) for k in (0, 1)], -1)
    return resize(mean(mean(np.clip(v, 0, 6), 2), 2), w, h)


def jump(a, test):
    m = np.zeros(a.shape[:2], bool)
    for ax in (0, 1):
        m |= test(a, np.roll(a, -1, ax))
    return m


def paint(f, x0, y0, shiver=None):
    h, w = f['ids'].shape
    field = lambda cell, seed: noise(cell, seed)[y0:y0 + h, x0:x0 + w]
    yy, xx = np.mgrid[y0:y0 + h, x0:x0 + w]
    ids, alb, L2 = f['ids'], f['alb'], f['light']
    glass, book, top = ids == 0, ids == 18, alb.max(-1)
    on = lambda *k: np.isin(ids, k)
    bulb = mean((ids == 23).astype(np.float32), 4) > 0.22
    clip = np.isin(ids, [24, 27]) & (mean((ids == 34).astype(np.float32), 14) > 0.3)

    plain = np.where(on(*FACE), 8, np.where(on(44), 10, np.where(on(33), 8, ids)))
    plain = np.where(clip, 34, plain)
    shade = (alb ** 0.4545 * 7).astype(int)
    spine = np.where(book, 1000 + shade[..., 0] * 64 + shade[..., 1] * 8 + shade[..., 2], 0)
    sprig = fat(on(45, 41), 3)
    edge = (jump(plain, lambda a, b: a != b) | (jump(f['z'], lambda a, b: np.abs(a - b) > 0.05) & ~glass))
    face = fat(on(*FACE, 44) | clip, 3)
    fold = (jump(f['nor'], lambda a, b: (a * b).sum(-1) < 0.5) | jump(spine, lambda a, b: a != b)) & ~glass & ~face & ~sprig
    ink = fat(edge & ~sprig, 3) | fat(fold, 1) | (edge & sprig)
    dark = top < mean(top, 6) * 0.78
    ink |= on(32) & dark
    mortar = on(5) & (alb[..., 1] / np.maximum(alb[..., 0], 0.01) > 0.62)
    ink |= mortar & (field(90, 9) > 0.3)
    ink = (ink & ~fat(bulb, 1) & ~clip).astype(np.float32)
    dx, dy = field(34, 11) * 2.4, field(34, 12) * 2.4
    if shiver is not None:
        seed, keep = shiver
        dx, dy = dx + field(26, seed) * 1.3 * keep, dy + field(26, seed + 1) * 1.3 * keep
    ink = ink[np.clip((yy - y0 + dy).round().astype(int), 0, h - 1), np.clip((xx - x0 + dx).round().astype(int), 0, w - 1)][..., None]

    flat = np.ones((h, w, 3))
    for k, v in FILL.items():
        flat[ids == k] = rgb(v)
    flat[book] = np.stack([rgb(b) for b in BOOKS])[(shade[..., 0] * 5 + shade[..., 1] * 3 + shade[..., 2])[book] % 7]
    warm = alb[..., 1] / np.maximum(alb[..., 0], 0.01)
    flat[on(28) & (warm < 0.42)] = rgb('#e8702e')
    flat[on(25) & (alb.mean(-1) > 0.3)] = 1
    flat[on(36) & (warm < 1.2)] = rgb('#8cc9ab')
    floor = on(2)
    flat[floor] *= (1 + np.clip((top / np.maximum(mean(top, 40), 0.01) - 1) * 0.6, -0.14, 0.14))[floor][:, None]
    flat[clip] = rgb('#ffb3b3')
    flat[bulb] = rgb('#ffe08a')
    flat[on(45)] *= (1 + 0.14 * np.sign(field(16, 41)))[on(45)][:, None]

    stroke = (xx + yy + field(60, 21) * 5) % 15 < 4.2
    cross = (xx - yy + field(60, 23) * 5) % 15 < 4.2
    quiet = glass | on(*GLOW, *FACE, 25) | face | bulb
    looks = {}
    for look in ('night', 'day'):
        night = look == 'night'
        L = (L2[..., 0] if night else L2[..., 0] * 0.9 + L2[..., 1] * 2.2 + 0.18) + field(160, 5) * 0.015
        lo, hi = (0.13, 0.36) if night else (0.3, 0.55)
        c = flat.copy()
        if night:
            amb = np.clip(0.33 + 0.98 * np.sqrt(np.clip(L, 0, 1)), 0, 1.02)
            amb = (np.floor(amb * 6 + field(50, 31) * 0.05) / 6)[..., None]
            c = c * (amb * np.array([1, 0.96, 0.88]) + (1 - amb) * np.array([0.2, 0.24, 0.56]))
            c[on(*GLOW) | bulb] = flat[on(*GLOW) | bulb]
        for mask in ((L < hi) & stroke & ~quiet, (L < lo) & cross & ~quiet):
            c[mask] = c[mask] * 0.62 + rgb(INK) * 0.2
        a = np.where(glass & ~bulb, 0, 1)[..., None].astype(float)
        c = c * a
        if night:
            halo = f['halo'] * field(50, 33).clip(-1, 1) * 0.03 + f['halo']
            ring = ((halo > 0.05) * 0.13 + (halo > 0.24) * 0.17)[..., None] * (~(on(*GLOW) | bulb))[..., None]
            c, a = c * (1 - ring) + rgb('#ffc64a') * ring, a + (1 - a) * ring
        looks[look] = np.concatenate([c * (1 - ink) + rgb(INK) * ink, a * (1 - ink) + ink], -1)
    return looks


def shrink(a):
    a = np.clip(a.reshape(a.shape[0] // 2, 2, a.shape[1] // 2, 2, 4).mean((1, 3)), 0, 1)
    a[..., :3] = np.where(a[..., 3:] > 1e-3, a[..., :3] / np.maximum(a[..., 3:], 1e-3), 0)
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA')


out.mkdir(parents=True, exist_ok=True)
room = shape(read(geo, 'room', GW, GH))
room['light'] = lit(read(light, 'room', W // 2, H // 2), GW, GH)
lamps = np.where(np.isin(room['ids'], [7]), 1.0, 0.0)[::8, ::8]
for _ in range(3):
    lamps = mean(lamps, 5)
room['halo'] = resize((lamps / lamps.max())[..., None], GW, GH)[..., 0]
for look, a in paint(room, 0, 0).items():
    shrink(a).save(out / f'{look}.webp', quality=84, method=6)

for who, p in meta['people'].items():
    x, y, w, h = (v * 2 for v in p['box'])
    win = np.s_[y - PAD:y + h + PAD, x - PAD:x + w + PAD]
    yy, xx = np.mgrid[-PAD:h + PAD, -PAD:w + PAD]
    keep = np.clip(np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)) / 40, 0, 1)
    sheets = {k: Image.new('RGBA', (p['box'][2] * len(p['frames']), p['box'][3])) for k in ('night', 'day')}
    for i in range(len(p['frames'])):
        f = {k: v[win].copy() for k, v in room.items()}
        part = shape(read(geo, f'{who}-{i}', w, h))
        bw, bh = round(p['box'][2] / 2), round(p['box'][3] / 2)
        part['light'] = lit(read(light, f'{who}-{i}', bw, bh), w, h)
        for k, v in part.items():
            f[k][PAD:PAD + h, PAD:PAD + w] = v
        for look, a in paint(f, x - PAD, y - PAD, (100 + (i % 3) * 2, keep)).items():
            sheets[look].paste(shrink(a[PAD:PAD + h, PAD:PAD + w]), (p['box'][2] * i, 0))
    for look, s in sheets.items():
        s.save(out / f'{who}-{look}.webp', quality=84, method=6)
