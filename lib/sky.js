const NIGHT = ['#0a0b33', '#33406e', '#4a5aa0', '#6e7fbf', '#b9c8f2'];
const DAWN = ['#1f1d4d', '#5a4478', '#a8648a', '#e0917f', '#f8cfa4'];
const DAY = ['#17468f', '#2560ad', '#3f7fc8', '#78a9dd', '#cfe2f4'];
const DUSK = ['#1d1747', '#54306e', '#a1476f', '#dd7452', '#f6b877'];
const KEYS = [[0, NIGHT, 1], [5, NIGHT, 1], [6.3, DAWN, 0], [8, DAY, 0], [16.5, DAY, 0], [18.3, DUSK, 0], [19.6, NIGHT, 1], [24, NIGHT, 1]];

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export function skyAt(hour) {
  const i = KEYS.findIndex(([h]) => h > hour);
  const [h0, from, n0] = KEYS[i - 1], [h1, to, n1] = KEYS[i];
  const k = (hour - h0) / (h1 - h0), mix = (a, b) => a + (b - a) * k;
  const end = to.flatMap(channels);
  return { colors: from.flatMap(channels).map((c, j) => mix(c, end[j])), night: mix(n0, n1) };
}

export function hourIn(timeZone, now = new Date()) {
  const [h, m] = now.toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).split(':').map(Number);
  return h + m / 60;
}
