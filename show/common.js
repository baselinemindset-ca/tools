/* Core 4 Show: shared by screen.html (what athletes see) and control.html (Kris's buttons) */
const CH = 'core4-show';
const RUNGS = {
  calming:     { name: 'Calming',     p: [6, 2, 8] },
  stabilizing: { name: 'Stabilizing', p: [4, 2, 4] },
  ready:       { name: 'Ready',       p: [3, 1, 3] },
  releasing:   { name: 'Releasing',   p: [2, 1, 2] }
};
/* The middle window: slides or Kris's camera sit behind this hole in OBS */
const CENTER = { x: 300, y: 48, w: 1320, h: 742 };

/* Seats keep their place when someone new joins, so cameras lined up in OBS stay lined up. */
function seatMap(n) {
  const big = n <= 17;
  const w = big ? 256 : 220, h = big ? 144 : 124;
  const rows = big ? 6 : 7, gapY = big ? 24 : 20, x0 = 22, y0 = big ? 48 : 46;
  const xr = 1920 - x0 - w, out = [];
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * (h + gapY);
    out.push({ x: x0, y, w, h, side: 'L' }, { x: xr, y, w, h, side: 'R' });
  }
  const k = big ? 5 : 6, g = big ? 10 : 12;
  const bx = (1920 - (k * w + (k - 1) * g)) / 2;
  const by = y0 + (rows - 1) * (h + gapY);
  for (let i = 0; i < k; i++) out.push({ x: Math.round(bx + i * (w + g)), y: by, w, h, side: 'B' });
  return out;
}
function initials(n) {
  const p = String(n).trim().split(/\s+/);
  return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
}
