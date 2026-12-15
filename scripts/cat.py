import math
import sys
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageDraw

GW, GH, SS, UNIT, X0, TOP, EL = 360, 280, 2, 132.0, -1.24, 1.36, 0.16
VIEW = np.array([0, -math.sin(EL), -math.cos(EL)])


def ell(p, c, r):
    q = p - np.array(c)
    r = np.array(r)
    a = np.linalg.norm(q / r, axis=-1)
    return a * (a - 1) / (np.linalg.norm(q / (r * r), axis=-1) + 1e-9)


def cap(p, a, b, ra, rb):
    a = np.array(a, float)
    ba = np.array(b, float) - a
    pa = p - a
    h = np.clip((pa @ ba) / (ba @ ba), 0, 1)
    return np.linalg.norm(pa - h[..., None] * ba, axis=-1) - (ra + (rb - ra) * h)


def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def ear(p, s):
    a, b = np.array([s * 0.165, 0.13, -0.03]), np.array([s * 0.265, 0.385, 0.0])
    ax = b - a
    size = np.linalg.norm(ax)
    ax /= size
    side = np.cross(ax, [0, 0, 1.0])
    side /= np.linalg.norm(side)
    q = p - a
    t = q @ ax
    u = np.clip(t / size, 0, 1)
    wide, deep = np.abs(q @ side), q @ np.cross(side, ax)
    return np.maximum(np.maximum(wide - 0.125 * (1 - u ** 1.5) - 0.012, np.abs(deep + 0.3 * wide) - 0.02 - 0.035 * (1 - u)), np.maximum(-t - 0.1, t - size)) * 0.7


def local(p, o):
    q = p - np.array(o['head'])
    c, s = math.cos(o['roll']), math.sin(o['roll'])
    q = np.stack([q[..., 0] * c + q[..., 1] * s, -q[..., 0] * s + q[..., 1] * c, q[..., 2]], -1)
    c, s = math.cos(o['yaw']), math.sin(o['yaw'])
    return np.stack([q[..., 0] * c - q[..., 2] * s, q[..., 1], q[..., 0] * s + q[..., 2] * c], -1)


def skull(q):
    d = ell(q, (0, 0.015, 0), (0.285, 0.235, 0.26))
    for s in (-1, 1):
        d = smin(d, ell(q, (s * 0.135, -0.07, 0.1), (0.135, 0.11, 0.13)), 0.07)
    for s in (-1, 1):
        d = smin(d, ell(q, (s * 0.044, -0.098, 0.235), (0.066, 0.05, 0.062)), 0.03)
        d = smin(d, ear(q, s), 0.03)
    d = smin(d, ell(q, (0, -0.02, 0.22), (0.045, 0.085, 0.07)), 0.05)
    return smin(d, ell(q, (0, -0.15, 0.185), (0.06, 0.035, 0.06)), 0.03)


def tail(o):
    t = np.linspace(0, 1, 13)[:, None]
    a, b, c, d = np.array(o['tail'], float)
    return (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d


def paw(p, at):
    x, y, z = at
    d = ell(p, at, (0.092, 0.06, 0.105))
    for s in (-1, 0, 1):
        d = smin(d, ell(p, (x + s * 0.048, y - 0.012, z + 0.075 - 0.012 * abs(s)), (0.03, 0.038, 0.04)), 0.012)
    return d


def scene(p, o):
    d = ell(p, (0.24, 0.33, 0), (0.56, 0.325, 0.36))
    d = smin(d, ell(p, (-0.14, 0.34, 0.02), (0.33, 0.33, 0.33)), 0.16)
    d = smin(d, ell(p, (0.74, 0.35, 0.04), (0.37, 0.375, 0.37)), 0.16)
    d = smin(d, ell(p, (-0.1, 0.45, 0.2), (0.13, 0.2, 0.14)), 0.09)
    d = smin(d, ell(p, (0.72, 0.23, 0.33), (0.31, 0.26, 0.16)), 0.035)
    d = smin(d, cap(p, (0.88, 0.07, 0.42), (0.47, 0.055, 0.56), 0.075, 0.055), 0.03)
    d = smin(d, paw(p, (0.38, 0.05, 0.58)), 0.03)
    hx, hy, hz = o['head']
    if o['awake']:
        d = smin(d, cap(p, (-0.2, 0.36, 0.08), (hx + 0.07, hy - 0.1, hz - 0.12), 0.29, 0.185), 0.12)
        d = smin(d, ell(p, (-0.36, 0.28, 0.2), (0.21, 0.25, 0.2)), 0.1)
    else:
        d = smin(d, cap(p, (-0.2, 0.36, 0.08), (hx + 0.1, hy + 0.02, hz - 0.14), 0.27, 0.2), 0.1)
    for shoulder, elbow, at in o['legs']:
        d = smin(d, cap(p, shoulder, elbow, 0.12, 0.085), 0.08)
        d = smin(d, cap(p, elbow, (at[0] + 0.02, at[1] + 0.02, at[2] - 0.05), 0.085, 0.066), 0.02)
        d = smin(d, paw(p, at), 0.025)
    d = smin(d, skull(local(p, o)), 0.035)
    pts = tail(o)
    r = np.linspace(0.08, 0.058, 13)
    t = np.full(d.shape, 1e9)
    for i in range(12):
        t = np.minimum(t, cap(p, pts[i], pts[i + 1], r[i], r[i + 1]))
    return smin(d, t, 0.06)


def noise(x, y, s=0):
    xi, yi = np.floor(x), np.floor(y)
    fx, fy = x - xi, y - yi
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    h = lambda a, b: np.modf(np.abs(np.sin(a * 127.1 + b * 311.7 + s * 74.7) * 43758.5453))[0]
    return (h(xi, yi) * (1 - fx) + h(xi + 1, yi) * fx) * (1 - fy) + (h(xi, yi + 1) * (1 - fx) + h(xi + 1, yi + 1) * fx) * fy


def ramp(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def fur(P, q, o):
    x, y, z = P.T
    u, v, w = q.T
    face = skull(q) < 0.02
    warp = noise(x * 4, y * 4, 5) * 1.6 + noise(x * 11, y * 9, 6) * 0.7
    band = np.sin((x + 0.16 * np.sin(y * 5 + 1) + 0.1 * (y - 0.3)) * 31 + warp)
    broken = ramp(0.3, 0.62, noise(x * 7 + 3, y * 5, 8))
    stripe = ramp(0.25, 0.75, band) * (0.45 + 0.55 * broken) * ramp(0.06, 0.24, y)
    coat = 0.66 - 0.2 * ramp(0.42, 0.7, y) + 0.24 * ramp(0.26, 0.05, y)
    coat = coat * (1 - 0.66 * stripe)
    far = np.linalg.norm(P[:, None] - tail(o)[None], axis=-1)
    near = np.exp(-((far / 0.05) ** 2))
    along = (near * np.arange(13)).sum(1) / (near.sum(1) + 1e-9)
    ring = np.where((np.sin(along * 2.3) > 0.1) & (along < 10.4), 0.62, 0.22)
    coat = np.where((far.min(1) < 0.12) & (along > 2) & (x > 0.8), ring, coat)
    for _, elbow, at in o['legs']:
        near = np.linalg.norm(P - np.array(at), axis=-1)
        coat = np.where(near < 0.2, np.maximum(coat, 1.0 - 0.4 * ramp(0.13, 0.2, near)), coat)
    coat = np.where((x < 0.52) & (x > 0.25) & (y < 0.14) & (z > 0.4), 1.0, coat)
    if o['awake']:
        hx, hy, _ = o['head']
        bib = ramp(0.2, 0.1, np.abs(x - hx - 0.1 - 0.06 * noise(y * 14, x * 5, 2))) * ramp(hy - 0.12, hy - 0.2, y) * ramp(0.1, 0.2, z)
        coat = coat * (1 - bib) + 1.0 * bib
    c = np.full(len(P), 0.66) - 0.14 * ramp(0.0, 0.2, v)
    m = np.sin(np.abs(u) * 62 + 1.2 + 1.5 * noise(u * 9, v * 9, 3)) * ramp(0.06, 0.1, v) * ramp(0.16, 0.13, np.abs(u))
    c = c * (1 - 0.6 * ramp(0.2, 0.7, m))
    cheek = ramp(0.45, 0.85, np.sin((v + 0.22 * np.abs(u)) * 62)) * ramp(0.16, 0.2, np.abs(u)) * ramp(0.07, 0.03, v)
    c = c * (1 - 0.55 * cheek)
    white = np.maximum(ramp(1.15, 0.8, (u / 0.125) ** 2 + ((v + 0.12) / 0.075) ** 2), ramp(0.03, 0.012, np.abs(u)) * ramp(0.13, 0.05, v) * 0.7)
    c = c * (1 - white) + 1.0 * white
    c = np.where((v > 0.15) & (np.abs(u) > 0.15), np.maximum(c, 0.82), c)
    for s in (-1, 1):
        k = np.clip((v - 0.13) / 0.255, 0, 1)
        inner = (v > 0.165) & (np.abs(u - s * (0.165 + 0.1 * k) + s * 0.012) < 0.068 * (1 - k ** 1.4)) & (k < 0.86) & (w > -0.06)
        c = np.where(inner, 0.3 + 0.35 * ramp(0.5, 0.75, noise(u * 90, v * 12, 4)), c)
        e = ((u - s * 0.118) / 0.088) ** 2 + ((v - 0.025) / 0.062) ** 2
        c = np.where((e < 1.25) & (w > 0.1), np.maximum(c, 0.85), c)
    return np.where(face, c, coat), face


def face_lines(c, q, face, o):
    u, v, w = q.T
    front = face & (w > 0.08)
    for s in (-1, 1):
        x, y = u - s * 0.118, v - 0.025
        if o['awake'] and not o['blink']:
            e = y - s * x * 0.28
            lid = 0.05 * np.sqrt(np.clip(1 - (x / 0.07) ** 2, 0, 1))
            c = np.where(front & (np.abs(e) < lid + 0.012) & (np.abs(x) < 0.08), 0.0, c)
            c = np.where(front & (np.abs(e) < lid), 0.78 + 0.22 * ramp(0.02, -0.03, e), c)
            px, py = x + 0.006, e + 0.008
            c = np.where(front & ((px / 0.026) ** 2 + (py / 0.045) ** 2 < 1) & (np.abs(e) < lid), 0.0, c)
            c = np.where(front & ((px + 0.012) ** 2 + (py - 0.02) ** 2 < 0.0095 ** 2), 1.0, c)
        else:
            arc = y + 0.022 - 0.026 * (x / 0.07) ** 2 - s * x * 0.2
            c = np.where(front & (np.abs(arc) < 0.0085) & (np.abs(x) < 0.074), 0.0, c)
    nose = (np.abs(u) < np.clip(0.03 + (v + 0.066) * 0.9, 0, 0.032)) & (np.abs(v + 0.066) < 0.02)
    c = np.where(front & nose, 0.12, c)
    smile = v + 0.112 + 0.016 * np.sin(np.clip(np.abs(u) / 0.066, 0, 1) * math.pi)
    c = np.where(front & (np.abs(u) < 0.066) & (np.abs(smile) < 0.0055), 0.05, c)
    return np.where(front & (np.abs(u) < 0.0045) & (v < -0.08) & (v > -0.115), 0.05, c)


def render(o):
    w, h = GW * SS, GH * SS
    X, Y = np.meshgrid(X0 + (np.arange(w) + 0.5) / (UNIT * SS), TOP - (np.arange(h) + 0.5) / (UNIT * SS))
    tuft = (noise(X * 95 + Y * 30, Y * 34 - X * 10) - 0.5) * 0.026
    org = np.stack([X, Y + 3 * math.sin(EL), np.full_like(X, 3 * math.cos(EL))], -1)
    t = np.full_like(X, 1.7)
    live, hit = np.ones_like(X, bool), np.zeros_like(X, bool)
    for _ in range(64):
        d = scene(org[live] + VIEW * t[live][:, None], o) + tuft[live]
        t[live] += d * 0.85
        at = np.where(live)
        done = d < 0.002
        hit[at[0][done], at[1][done]] = True
        stop = done | (t[live] > 4.2)
        live[at[0][stop], at[1][stop]] = False
        if not live.any():
            break
    P = org[hit] + VIEW * t[hit][:, None]
    e = 0.006
    N = np.stack([scene(P + np.eye(3)[i] * e, o) - scene(P - np.eye(3)[i] * e, o) for i in range(3)], -1)
    N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-9
    q = local(P, o)
    x, y, z = P.T
    coat, face = fur(P, q, o)
    k = np.where(face, 0.45, 1.0)
    lay = x * 0.94 + y * 0.35
    comb = y * 0.94 - x * 0.35
    f1 = (noise(lay * 22, comb * 105 + z * 30, 1) - 0.5) * k
    f2 = (noise(lay * 44, comb * 190 + z * 50, 2) - 0.5) * k
    M = N + np.stack([f2 * 0.35, f1 * 0.95 + f2 * 0.7, f1 * 0.2], -1)
    M /= np.linalg.norm(M, axis=-1, keepdims=True)
    L = np.array([-0.5, 0.78, 0.55])
    L /= np.linalg.norm(L)
    lit = np.clip(M @ L * 0.68 + 0.32, 0, 1)
    ao = np.ones(len(P))
    for s, g in ((0.04, 0.45), (0.1, 0.4), (0.22, 0.35)):
        ao -= g * np.clip(1 - scene(P + N * s, o) / s, 0, 1)
    shade = np.ones(len(P))
    for s in (0.05, 0.1, 0.18, 0.28, 0.4):
        shade = np.minimum(shade, np.clip(0.4 + scene(P + N * 0.02 + L * s, o) / (s * 0.4), 0.4, 1))
    rim = np.clip(1 + N @ VIEW, 0, 1) ** 2.2
    c = coat * (1 + 0.5 * f1) * (lit * shade * 1.3 + 0.1) * np.clip(ao, 0.1, 1) + rim * 0.3 * np.clip(N[:, 1] + 0.5, 0, 1)
    c = face_lines(c, q, face, o)
    img, a = np.zeros((h, w)), hit.astype(float)
    img[hit] = np.clip(c, 0, 1)
    img, a = (v.reshape(GH, SS, GW, SS).sum((1, 3)) for v in (img, a))
    return np.where(a > 0, img / np.maximum(a, 1), 0), a >= SS * SS / 2


def whiskers(o):
    im = Image.new('1', (GW, GH))
    d = ImageDraw.Draw(im)
    hx, hy, hz = o['head']
    c, s = math.cos(o['roll']), math.sin(o['roll'])
    for side in (-1, 1):
        for k, (rise, long) in enumerate(((0.035, 0.27), (-0.012, 0.29), (-0.06, 0.25))):
            pts = []
            for i in range(9):
                f = i / 8
                u, v = side * (0.085 + long * f), -0.085 - 0.014 * k + rise * f - 0.05 * f * f
                x, y = hx + u * c - v * s, hy + u * s + v * c
                pts.append(((x - X0) * UNIT, (TOP - y + (hz + 0.2 * (1 - f)) * math.tan(EL)) * UNIT))
            d.line(pts, fill=1)
    return np.array(im)


def atkinson(lum, mask):
    a = np.clip((lum - 0.03) * 1.12, 0, 1) ** 0.82
    out = np.zeros(a.shape, bool)
    for y in range(GH):
        for x in np.where(mask[y])[0]:
            v = a[y, x] > 0.5
            out[y, x] = v
            e = (a[y, x] - v) / 8
            for dx, dy in ((1, 0), (2, 0), (-1, 1), (0, 1), (1, 1), (0, 2)):
                if 0 <= x + dx < GW and y + dy < GH:
                    a[y + dy, x + dx] += e
    return out


def pose(row, k):
    s, lag = math.sin(k / 4 * math.pi), math.sin(k / 4 * math.pi - 0.9)
    o = dict(awake=row > 0, blink=k == 6, tail=[(1.0, 0.24, 0.12), (1.26, 0.2, 0.56), (1.07 + 0.04 * lag, -0.2, 0.6), (1.0 + 0.15 * s, -0.5, 0.58)])
    if not row:
        o.update(head=(-0.66, 0.265, 0.42), roll=0.16, yaw=0.12)
        o['legs'] = [((-0.1, 0.25, 0.28), (-0.22, 0.085, 0.46), (-0.56, 0.05, 0.72)), ((-0.35, 0.22, 0.1), (-0.7, 0.085, 0.22), (-1.06, 0.055, 0.5))]
        return o
    up = lambda n: 0.17 if row == n else -0.02
    o.update(head=(-0.54, 0.7 - 0.012 * (row == 2), 0.3), roll=0.05 if row == 1 else -0.03, yaw=0.1)
    o['legs'] = [((-0.2, 0.32, 0.28), (-0.28, 0.2, 0.42), (-0.34, 0.05 + up(1), 0.68)), ((-0.5, 0.32, 0.16), (-0.66, 0.2, 0.36), (-0.8, 0.05 + up(2), 0.62))]
    return o


def cell(o, light):
    lum, mask = o['r']
    bits, hair = o['bits'].copy(), whiskers(o)
    if light:
        q = np.pad(mask, 1)
        bits &= q[:-2, 1:-1] & q[2:, 1:-1] & q[1:-1, :-2] & q[1:-1, 2:]
    ink, paper = ((240, 240, 236, 255), (10, 10, 10, 255)) if not light else ((250, 250, 249, 255), (16, 16, 16, 255))
    c = np.zeros((GH, GW, 4), np.uint8)
    c[mask & bits], c[mask & ~bits] = ink, paper
    c[hair & ~mask] = paper if light else ink
    c[hair & mask] = ink if not light else paper
    return c


if __name__ == '__main__':
    grid = [[pose(r, k) for k in range(8)] for r in range(3)]
    if len(sys.argv) > 2:
        grid = [[grid[0][0]], [grid[1][2]], [grid[2][5]]]
    flat = sum(grid, [])
    with Pool() as pool:
        for o, r in zip(flat, pool.map(render, flat)):
            o['r'], o['bits'] = r, atkinson(*r)
    for name in ('dark', 'light'):
        rows = [np.hstack([cell(o, name == 'light') for o in row]) for row in grid]
        Image.fromarray(np.vstack(rows)).quantize(4, dither=0).save(f'{sys.argv[1]}/cat-{name}.png', optimize=True)
