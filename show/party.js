/* Celebrations: drawn on one small canvas, sounds made here (no files). Runs only while something is flying. */
const Party = (() => {
  const W = 960, H = 540, cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.id = 'party';
  const g = cv.getContext('2d'), R = Math.random; let bits = [], acts = [], raf = 0, t0 = 0, ac = null;
  const COL = ['#C9A84C', '#F5F2EE', '#3FA45B', '#5C86C9', '#D2473A', '#E5B53A'];
  function loop(t) {
    const dt = Math.min(.05, (t - t0) / 1000 || .016); t0 = t; g.clearRect(0, 0, W, H);
    acts = acts.filter(a => { a.t += dt; a.draw(a.t); return a.t < a.len; });
    bits = bits.filter(b => {
      b.life -= dt; if (b.life <= 0 || b.y > H + 30) return false;
      b.vy += b.g * dt; b.vx *= b.drag; b.vy *= b.drag; b.x += b.vx * dt; b.y += b.vy * dt;
      g.globalAlpha = Math.min(1, b.life * 1.6); g.fillStyle = b.c;
      if (b.paper) { b.a += b.s * dt; g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.scale(1, Math.cos(b.a * 2.3)); g.fillRect(-b.r, -b.r * .6, b.r * 2, b.r * 1.2); g.restore(); }
      else { g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill(); }
      g.globalAlpha = 1; return true;
    });
    if (bits.length || acts.length) raf = requestAnimationFrame(loop); else { raf = 0; g.clearRect(0, 0, W, H); }
  }
  const go = () => { if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(loop); } };
  const act = (len, draw) => { acts.push({ t: 0, len, draw }); go(); };
  const at = (s, f) => setTimeout(f, s * 1000);
  function confetti() {
    const cannon = (x, dir) => { for (let i = 0; i < 70; i++) { const p = 260 + R() * 520; const a = -Math.PI / 2 + dir * (.12 + R() * .75); bits.push({ x, y: H + 5, vx: Math.cos(a) * p, vy: Math.sin(a) * p * 1.15, g: 330, drag: .985, r: 4 + R() * 5, c: COL[i % 6], a: R() * 6, s: 3 + R() * 7, life: 3.4 + R(), paper: 1 }); } };
    cannon(0, 1); cannon(W, -1); at(.25, () => { cannon(W * .33, .5); cannon(W * .67, -.5); go(); });
    for (let i = 0; i < 70; i++) bits.push({ x: R() * W, y: -R() * 260, vx: -30 + R() * 60, vy: 60 + R() * 90, g: 60, drag: .995, r: 4 + R() * 5, c: COL[i % 6], a: R() * 6, s: 2 + R() * 6, life: 5.5, paper: 1 });
    go();
  }
  function burst(x, y, c) { for (let i = 0; i < 96; i++) { const a = i / 96 * 6.283 * 3, p = [340, 230, 130][i % 3] + R() * 60; bits.push({ x, y, vx: Math.cos(a) * p, vy: Math.sin(a) * p, g: 95, drag: .968, r: 2.4 + R() * 2.4, c: i % 5 ? c : '#FFF6D8', life: 1.3 + R() * .9 }); } go(); }
  function fireworks(n = 7) {
    for (let i = 0; i < n; i++) at(i * .38, () => {
      const x = W * (.12 + R() * .76), y = H * (.12 + R() * .36), c = COL[(i * 5) % 6]; if (i % 2 === 0) noise(.5, 2200, .05, 'bandpass', .3);
      act(.5, t => { const q = t / .5; g.strokeStyle = '#FFE9A8'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, H - (H - y) * Math.max(0, q - .16)); g.lineTo(x, H - (H - y) * q); g.stroke(); });
      at(.5, () => { burst(x, y, c); noise(.55, 160, .5, 'lowpass'); noise(.35, 5000, .06, 'highpass', .1); });
    });
  }
  /* ---------- balls ---------- */
  const BALL = {
    baseball(r) { g.fillStyle = '#FBFAF5'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = '#C9322B'; g.lineWidth = Math.max(1, r * .055); for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * 1.25, 0, r * .95, s < 0 ? -.72 : Math.PI - .72, s < 0 ? .72 : Math.PI + .72); g.stroke(); for (let k = -4; k <= 4; k++) { const a = (s < 0 ? 0 : Math.PI) + k * .16, x = s * r * 1.25 + Math.cos(a) * r * .95, y = Math.sin(a) * r * .95; g.beginPath(); g.moveTo(x - r * .09, y - r * .06); g.lineTo(x + r * .09, y + r * .06); g.stroke(); } } },
    basketball(r) { g.fillStyle = '#D9772B'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.save(); g.clip(); g.strokeStyle = '#2A1608'; g.lineWidth = Math.max(1.5, r * .07); g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.moveTo(0, -r); g.lineTo(0, r); g.stroke(); for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * 1.3, 0, r * .9, 0, 7); g.stroke(); } g.restore(); },
    soccer(r) { g.fillStyle = '#FAFAFA'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = '#16181D'; const pent = (x, y, q, o) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = o + i * 1.2566; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); }; pent(0, 0, r * .36, -1.57); for (let i = 0; i < 5; i++) { const a = -1.57 + i * 1.2566; pent(Math.cos(a) * r * .95, Math.sin(a) * r * .95, r * .34, a + 3.14); g.strokeStyle = '#16181D'; g.lineWidth = r * .05; g.beginPath(); g.moveTo(Math.cos(a) * r * .36, Math.sin(a) * r * .36); g.lineTo(Math.cos(a) * r * .65, Math.sin(a) * r * .65); g.stroke(); } g.restore(); },
    hockey(r) { g.fillStyle = '#08090B'; g.beginPath(); g.ellipse(0, r * .22, r, r * .5, 0, 0, 7); g.fill(); g.fillRect(-r, -r * .12, r * 2, r * .34); g.fillStyle = '#34373F'; g.beginPath(); g.ellipse(0, -r * .12, r, r * .5, 0, 0, 7); g.fill(); }
  };
  function cross(kind) { /* hit at bottom left, comes right at the camera, gone top right */
    const tail = [];
    act(1.5, t => {
      const q = t / 1.5, x = -60 + q * (W + 200), y = H * .86 - Math.sin(q * 2.5) * H * .66, r = 12 + 108 * Math.pow(Math.sin(Math.min(1, q * 1.08) * Math.PI), 2);
      tail.push([x, y, r]); if (tail.length > 9) tail.shift();
      tail.forEach(([a, b, c], i) => { g.globalAlpha = i * .035; g.fillStyle = '#fff'; g.beginPath(); g.arc(a, b, c * .9, 0, 7); g.fill(); }); g.globalAlpha = 1;
      g.save(); g.translate(x, y); g.rotate(kind === 'hockey' ? -.25 + q * .5 : t * 11); BALL[kind](r); g.restore();
    });
    act(.16, t => { g.fillStyle = `rgba(255,255,255,${.55 * (1 - t / .16)})`; g.fillRect(0, 0, W, H); });
  }
  function hoop() {
    const hx = 640, hy = 210, rx = 74;
    act(3, t => {
      const inn = Math.min(1, t / .3, (3 - t) / .3); g.globalAlpha = inn;
      g.fillStyle = '#F5F2EE'; g.fillRect(hx - 115, hy - 150, 230, 140); g.strokeStyle = '#C9322B'; g.lineWidth = 6; g.strokeRect(hx - 42, hy - 88, 84, 62);
      const sw = t > 1.15 && t < 1.9 ? Math.sin((t - 1.15) * 13) * 16 * (1.9 - t) : 0;
      const rim = (a, b) => { g.strokeStyle = '#E2602B'; g.lineWidth = 8; g.beginPath(); g.ellipse(hx, hy, rx, 17, 0, a, b); g.stroke(); };
      rim(Math.PI, 6.283);
      if (t < 2.1) { let x, y, r; if (t < 1.1) { const q = t / 1.1; x = -50 + q * (hx + 50); y = (1 - q) * (1 - q) * 520 + 2 * q * (1 - q) * -190 + q * q * (hy - 4); r = 62 - q * 14; } else { x = hx; y = hy + (t - 1.1) * (t - 1.1) * 520 + (t - 1.1) * 130; r = 48; } g.save(); g.translate(x, y); g.rotate(-t * 6); BALL.basketball(r); g.restore(); }
      g.strokeStyle = '#fff'; g.lineWidth = 2.5; for (let i = 0; i <= 8; i++) { const a = -rx + i * rx / 4; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + a, hy + 8); g.quadraticCurveTo(hx + a * .8 + sw, hy + 60, hx + Math.max(-40, Math.min(40, (a + s * 37) * .55)) + sw, hy + 112); g.stroke(); } }
      rim(0, Math.PI); g.globalAlpha = 1;
    });
  }
  /* ---------- sound ---------- */
  let on = true, vol = 1;
  function ctx() { ac = ac || new AudioContext(); if (ac.state === 'suspended') ac.resume(); return ac; }
  function noise(len, freq, v, type = 'bandpass', attack = .004, wob = 0) {
    if (!on) return; try {
      const c = ctx(), b = c.createBuffer(1, c.sampleRate * len, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
      const s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(), n = c.currentTime; s.buffer = b; f.type = type; f.frequency.value = freq; f.Q.value = .8;
      a.gain.setValueAtTime(.0001, n); a.gain.exponentialRampToValueAtTime(v * vol, n + attack); a.gain.exponentialRampToValueAtTime(.0001, n + len);
      if (wob) { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = wob; q.gain.value = freq * .28; o.connect(q).connect(f.frequency); o.start(); o.stop(n + len); }
      s.connect(f).connect(a).connect(c.destination); s.start();
    } catch (_) {}
  }
  function tone(f1, f2, len, v, type = 'sine') { if (!on) return; try { const c = ctx(), o = c.createOscillator(), a = c.createGain(), n = c.currentTime; o.type = type; o.frequency.setValueAtTime(f1, n); o.frequency.exponentialRampToValueAtTime(f2, n + len); a.gain.setValueAtTime(v, n); a.gain.exponentialRampToValueAtTime(.0001, n + len); o.connect(a).connect(c.destination); o.start(); o.stop(n + len); } catch (_) {} }
  function cheer() { noise(3.6, 900, .34, 'bandpass', .45, 5.3); noise(3.4, 1700, .2, 'bandpass', .6, 7.1); noise(3, 480, .25, 'bandpass', .35, 3.7); for (let i = 0; i < 7; i++) at(.25 + R() * 1.7, () => tone(900 + R() * 500, 1500 + R() * 700, .28, .022, 'triangle')); for (let i = 0; i < 26; i++) at(.3 + R() * 2.6, () => noise(.05, 1500 + R() * 1200, .12)); }
  const crack = () => { noise(.09, 2600, 1, 'bandpass', .001); noise(.05, 900, .8, 'bandpass', .001); tone(1250, 420, .07, .5, 'triangle'); };
  const PLAY = {
    baseball() { crack(); cross('baseball'); at(.55, cheer); at(1.3, () => fireworks(6)); },
    basketball() { hoop(); at(1.1, () => noise(.45, 4200, .5, 'bandpass', .03)); at(1.4, cheer); at(1.8, () => fireworks(5)); },
    soccer() { tone(150, 55, .16, .9); noise(.06, 700, .5); cross('soccer'); at(.5, cheer); at(1.3, () => fireworks(6)); },
    hockey() { noise(.06, 1900, .9, 'bandpass', .001); cross('hockey'); at(.9, () => { [311, 370, 466].forEach(f => tone(f, f * .995, 1.5, .09, 'sawtooth')); act(1.5, t => { g.fillStyle = `rgba(210,40,30,${.22 * Math.abs(Math.sin(t * 8))})`; g.fillRect(0, 0, W, H); }); }); at(1, cheer); at(1.4, () => fireworks(6)); }
  };
  return { el: cv, run(what, sport, sound) { on = sound; if (what === 'confetti') { confetti(); noise(.16, 900, .5); } else if (what === 'fireworks') { fireworks(9); at(.9, cheer); } else if (PLAY[sport]) PLAY[sport](); }, stop() { bits = []; acts = []; } };
})();
