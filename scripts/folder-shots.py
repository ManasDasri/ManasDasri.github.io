import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

SHOTS = {
    'sprout': ('sprout', 36, 0, 1110),
    'atmos': ('atmos-dark', 250, 0, 684),
    'flow': ('flow', 20, 0, 1120),
    'forme': ('forme2', 10, 0, 1120),
    'clause-risk-review': ('clause-results', 190, 0, 800),
    'nerv': ('nerv', 80, 0, 960),
    'gradient-works': ('gradient', 20, 0, 1130),
    'velora': ('velora', 0, 0, 1160),
    'kairon': ('kairon-chart', 0, 0, 1000),
    'unclaimed': ('unclaimed-clean', 0, 0, 1110),
    'numo': ('numo-hills', 170, 60, 840),
    'linklab': ('linklab', 10, 118, 1000),
}
W, H = 800, 516
START, MOST, STEP = 0.36, 11, 0.5

src = Path(sys.argv[1])
out = Path(__file__).parent.parent / 'public' / 'folders'
out.mkdir(exist_ok=True)
for name, (shot, x, y, w) in SHOTS.items():
    im = Image.open(src / f'{shot}.png').convert('RGB')
    k = im.width / 1180
    im = im.crop([round(v * k) for v in (x, y, x + w, y + w * H / W)]).resize((W, H), Image.LANCZOS)
    levels = np.stack([np.asarray(im.filter(ImageFilter.GaussianBlur(s * STEP)), float) for s in range(int(MOST / STEP) + 2)])
    t = np.clip((np.arange(H) / H - START) / (0.92 - START), 0, 1) ** 1.35 * MOST / STEP
    lo = t.astype(int)
    f = (t - lo)[:, None, None]
    rows = np.arange(H)
    Image.fromarray((levels[lo, rows] * (1 - f) + levels[lo + 1, rows] * f).round().astype('uint8')).save(out / f'{name}.webp', quality=84, method=6)
