/* Core 4 Show: shared by screen.html (what athletes see) and control.html (Kris's buttons) */
const QS = new URLSearchParams(location.search);
const PRACTICE = QS.has('practice');
/* each practice tab gets its own channel, so two open tabs can't fight over the screen */
const CH = 'core4-show' + (QS.get('practice') || '');
const RUNGS = {
  calming:     { name: 'Calming',     p: [6, 2, 8] },
  stabilizing: { name: 'Stabilizing', p: [4, 2, 4] },
  ready:       { name: 'Ready',       p: [3, 1, 3] },
  releasing:   { name: 'Releasing',   p: [2, 1, 2] }
};
/* The middle window: slides or Kris's camera sit behind this hole in OBS */
const CENTER = { x: 300, y: 48, w: 1320, h: 800 };

/* Kris's own camera: circle, bottom left, bigger than the seats. In OBS the camera goes at X 22, Y 728, 330 x 330. */
const ME = { x: 22, y: 728, d: 330 };

/* Where Kris's camera sits in each view. The OBS scene names must match exactly. */
const VIEW = {
  games: { scene: 'HQ Games', x: ME.x, y: ME.y, w: ME.d, h: ME.d, r: ME.d / 2 },
  left:  { scene: 'HQ Left',  x: 40, y: 60, w: 860, h: 960, r: 30 },
  right: { scene: 'HQ Right', x: 1020, y: 60, w: 860, h: 960, r: 30 },
  solo:  { scene: 'HQ Just Me', x: 24, y: 24, w: 1872, h: 1032, r: 30 }
};
/* big picture: fills the screen, Kris stays in the circle, same OBS scene as games */
VIEW.pic = { ...VIEW.games };
/* Kris full screen with the team across the top and bottom */
VIEW.team = { ...VIEW.solo, scene: 'HQ Team' };
const KEYS = { ArrowUp: 'games', ArrowLeft: 'left', ArrowRight: 'right', ArrowDown: 'team', '0': 'solo' };

/* Seats keep their place when someone new joins, so cameras lined up in OBS stay lined up.
   Left column stops above Kris's circle; the bottom row starts to the right of it. */
function seatMap(n) {
  const z = n <= 14 ? { w: 256, h: 144, p: 168, y: 48, l: 4, r: 6, b: 4, g: 24 }
    : n <= 17 ? { w: 220, h: 124, p: 136, y: 46, l: 5, r: 7, b: 5, g: 30 }
    : { w: 190, h: 107, p: 115, y: 44, l: 6, r: 8, b: 6, g: 18 };
  const out = [], xr = 1898 - z.w;
  for (let i = 0; i < z.r; i++) {
    const y = z.y + i * z.p;
    if (i < z.l) out.push({ x: 22, y, w: z.w, h: z.h, side: 'L' });
    out.push({ x: xr, y, w: z.w, h: z.h, side: 'R' });
  }
  /* bottom row fills the space beside Kris's circle, so those cameras are the biggest */
  const g = 16, bw = Math.floor((1244 - (z.b - 1) * g) / z.b), bh = Math.round(bw * 9 / 16);
  for (let i = 0; i < z.b; i++) out.push({ x: 376 + i * (bw + g), y: 1056 - bh, w: bw, h: bh, side: 'B' });
  return out;
}
function teamMap(n) {
  const top = Math.ceil(n / 2), w = Math.min(232, Math.floor((1840 - (top - 1) * 10) / Math.max(1, top))), h = Math.round(w * 9 / 16), out = [];
  for (let i = 0; i < n; i++) { /* same left-right order as the games view: evens on top */
    const t = i % 2 === 0, k = t ? top : n - top, j = i >> 1, x0 = (1920 - (k * w + (k - 1) * 10)) / 2;
    out.push({ x: Math.round(x0 + j * (w + 10)), y: t ? 38 : 1042 - h, w, h, side: t ? 'T' : 'B' });
  }
  return out;
}
const placeSeats = (v, n) => v === 'team' ? teamMap(n) : seatMap(n);
const LOOKS = { navy: 'Navy (Week 1)', teal: 'Board teal (Week 2)', blue: 'Board blue (Week 3)', purple: 'Board purple (Week 4)', gold: 'Board gold (Week 5)', night: 'Black and gold', cream: 'Cream and gold' };
const HQKEY = /^(n|b|c|f|h|a|PageDown|PageUp)$/;
/* what the next click brings up on the Identity Engine */
const ENGINE = ['Free', 'In sports, they come together', 'The Overlap', 'Feel it', 'Breathe', 'Release', 'The whole engine'];
const SPORTS = { baseball: 'Home run', basketball: 'Swish', soccer: 'Goal', hockey: 'Goal and horn' };
function ytId(u) { const m = String(u).trim().match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/|^)([\w-]{11})(?![\w-])/); return m ? m[1] : ''; }
function secs(t) { t = String(t == null ? '' : t).trim(); if (!t) return 0; return t.split(':').reduce((a, b) => a * 60 + (parseFloat(b) || 0), 0); }
function initials(n) {
  const p = String(n).trim().split(/\s+/);
  return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
}
