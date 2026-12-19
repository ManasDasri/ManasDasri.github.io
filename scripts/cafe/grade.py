import sys
import numpy as np
from PIL import Image

src, w, h, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
buf = np.fromfile(src, np.float32).reshape(2, h, w, 4)[:, ::-1]
lamp, alpha, day = buf[0, ..., :3], buf[0, ..., 3:], buf[1, ..., :3]


def blur(a, r):
    k = 4
    hh, ww = a.shape[0] // k * k, a.shape[1] // k * k
    small = np.pad(a[:hh, :ww].reshape(hh // k, k, ww // k, k, 3).mean((1, 3)), ((0, 0), (0, 0), (0, 0)))
    n = int(3 * r / k) + 1
    g = np.exp(-0.5 * (np.arange(-n, n + 1) * k / r) ** 2)
    g /= g.sum()
    for ax in (0, 1):
        small = np.apply_along_axis(np.convolve, ax, small, g, 'same')
    size = (a.shape[1], a.shape[0])
    return np.stack([np.asarray(Image.fromarray(small[..., i].astype(np.float32)).resize(size, Image.BICUBIC)) for i in range(3)], -1)


def tone(x):
    x = np.maximum(x, 0)
    return np.clip(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), 0, 1) ** (1 / 2.2)


def despeckle(a):
    p = np.pad(a, ((1, 1), (1, 1), (0, 0)), 'edge')
    near = np.sort(np.stack([p[1 + dy:p.shape[0] - 1 + dy, 1 + dx:p.shape[1] - 1 + dx] for dy in (-1, 0, 1) for dx in (-1, 0, 1) if dy or dx]), 0)
    return np.minimum(a, near[6] * 1.15 + 0.01)


lamp, day = despeckle(lamp), despeckle(day)
looks = {
    'night': lamp * 0.95 + day * np.array([0.05, 0.075, 0.13]),
    'day': lamp * np.array([1.45, 1.62, 1.95]) + day * np.array([1.0, 0.99, 0.97]) * 4.5,
}
for name, x in looks.items():
    x = x.astype(np.float32)
    bright = np.maximum(x - 1.6, 0)
    x = x + blur(np.minimum(bright, 8), w / 110) * 0.28 + blur(np.minimum(bright, 8), w / 32) * 0.22
    a = np.clip(np.maximum(alpha[..., 0], 1 - np.exp(-blur(np.minimum(bright, 8), w / 32).max(-1) * 0.5)), 0, 1)[..., None]
    rgb = np.where(a > 1e-3, tone(x / np.maximum(a, 1e-3)), 0)
    img = Image.fromarray((np.concatenate([rgb, a], -1) * 255 + 0.5).astype(np.uint8), 'RGBA')
    img.save(f'{out}-{name}.webp', quality=82, method=6)
    flat = Image.new('RGBA', img.size, (24, 30, 58, 255) if name == 'night' else (196, 206, 214, 255))
    flat.alpha_composite(img)
    flat.convert('RGB').save(f'{out}-{name}-flat.png')
