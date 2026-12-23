/* 민앤팜 손그림 영화: 전망대에서 모래사장까지 */
(function () {
const MF = window.MF;
const mob = window.innerWidth < 900;
const GEO = mob ? {"girlR": {"u": 0.63, "v": 0.62, "w": 0.86, "p": 1.28}, "cup": [0.51, 0.455], "nearR": {"u": 0.5, "v": 0.8261270653176633, "w": 1.0, "p": 1.32}, "sandR": {"u": 0.44, "v": 0.625, "w": 0.42, "p": 1}, "foamL": [[0.342, 0.5463], [0.3747, 0.569], [0.3933, 0.597], [0.412, 0.6232], [0.4178, 0.6478], [0.4265, 0.6723], [0.4232, 0.6967], [0.412, 0.7265]], "towR": {"u": 0.5, "v": 0.665, "w": 0.9, "fade": 1}} : {"girlR": {"u": 0.63, "v": 0.62, "w": 0.86, "p": 1.28}, "cup": [0.51, 0.455], "nearR": {"u": 0.5, "v": 0.8261270653176633, "w": 1.0, "p": 1.32}, "sandR": {"u": 0.44, "v": 0.625, "w": 0.42, "p": 1}, "foamL": [[0.342, 0.5463], [0.3747, 0.569], [0.3933, 0.597], [0.412, 0.6232], [0.4178, 0.6478], [0.4265, 0.6723], [0.4232, 0.6967], [0.412, 0.7265]], "towR": {"u": 0.5, "v": 0.5, "w": 1.05}};
/* ── 줌 하나로 이어지는 손그림 영화. 자동 재생(film)과 손으로 하는 줌(man)이 같은 장면을 씁니다 ── */
const cineS = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const cineE = (t) => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
class Cine {
  constructor(host, o) {
    Object.assign(this, { host, T: 0, q: 0, mode: 'film', play: false, ux: 0, uy: 0, mix: 1, snap: null, tw: null, vq: 0, vx: 0, vy: 0, ptr: new Map(), ph: 0, bars: 0, idle: 0, rest: 0, veil: 0, lp: 0, halt: false, look: null, img: {}, on: false, vis: true, dirty: true, eng: 0 }, o);
    this.L = this.segs.map((s) => Math.log(s.z1 / s.z0)); this.end = this.L.reduce((a, b) => a + b, 0);
    this.stops = [0]; let a = 0; this.L.forEach((l, i) => { a += l; this.stops.push(i < this.L.length - 1 ? a + .03 : this.end); });
    this.wheel = this.wheel.bind(this);
  }
  get reduce() { return this.host.reduce; }
  st() { return this.host.state[this.key]; }
  set(o) { this.host.setState({ [this.key]: Object.assign({}, this.st(), o) }); }
  init() {
    for (const k in this.src) { const im = new Image(); im.onload = () => { this.img[k] = im; this.dirty = true; if (!this.on && this.need.every((n) => this.img[n])) { this.on = true; if (this.reduce) { this.mode = 'man'; this.q = this.stops[1]; this.T = this.tq(this.q); this.set({ man: true }); } else { this.play = true; this.set({ play: true }); } } }; im.src = this.src[k]; }
    this.bind(); const loop = (n) => { this.tick(n); this.raf = requestAnimationFrame(loop); }; this.raf = requestAnimationFrame(loop);
  }
  bind() {
    const el = document.getElementById(this.id); if (!el || el === this.el) return; if (this.el) this.el.removeEventListener('wheel', this.wheel);
    this.el = el; el.addEventListener('wheel', this.wheel, { passive: false }); if (this.io) this.io.disconnect();
    if (window.IntersectionObserver) { this.io = new IntersectionObserver((e) => { this.vis = e[e.length - 1].isIntersecting; }, { threshold: this.th || 0 }); this.io.observe(el); }
  }
  stop() { if (this.raf) cancelAnimationFrame(this.raf); if (this.io) this.io.disconnect(); if (this.el) this.el.removeEventListener('wheel', this.wheel); }
  geo() { const W = this.el.clientWidth || 1, H = this.el.clientHeight || 1, sW = Math.max(W, H * 1.5); return { W, H, sW, sH: sW / 1.5 }; }
  /* 줌 깊이 q ↔ 장면 시간 T */
  seg(q) { let a = 0; for (let i = 0; i < this.L.length; i++) { if (q < a + this.L[i] || i === this.L.length - 1) return { i, u: Math.max(0, Math.min(1, (q - a) / this.L[i])), a }; a += this.L[i]; } }
  tq(q) { const s = this.seg(q), P = this.segs[s.i].t; for (let k = 0; k < P.length - 1; k++) if (s.u <= P[k + 1][0]) return P[k][1] + (P[k + 1][1] - P[k][1]) * (s.u - P[k][0]) / (P[k + 1][0] - P[k][0]); return P[P.length - 1][1]; }
  qt(T) { let lo = 0, hi = this.end; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (this.tq(m) < T) lo = m; else hi = m; } return (lo + hi) / 2; }
  keyAt(K, t) {
    const n = K.length; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[n - 1][0]) return K[n - 1].slice(1); let i = 0; while (t > K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], h = b[0] - a[0], u = (t - a[0]) / h, u2 = u * u, u3 = u2 * u, m = (j, c) => (j <= 0 || j >= n - 1) ? 0 : (K[j + 1][c] - K[j - 1][c]) / (K[j + 1][0] - K[j - 1][0]);
    return [1, 2, 3].map((c) => (2 * u3 - 3 * u2 + 1) * a[c] + (u3 - 2 * u2 + u) * h * m(i, c) + (-2 * u3 + 3 * u2) * b[c] + (u3 - u2) * h * m(i + 1, c));
  }
  wpan(s) { const n = this.segs.length; return (s.i ? cineS(0, .1, s.u) : 1) * (s.i < n - 1 ? 1 - cineS(.6, 1, s.u) : 1); }
  cams() {
    const out = {}, s = this.seg(this.q), w = this.wpan(s);
    this.segs.forEach((g, i) => {
      let c; if (this.mode === 'film') c = this.keyAt(this.keys[g.n], this.T);
      else { const u = i < s.i ? 1 : i > s.i ? 0 : s.u, e = cineS(0, 1, u), to = g.focus ? g.focus() : g.to; c = [g.from[0] + (to[0] - g.from[0]) * e, g.from[1] + (to[1] - g.from[1]) * e, g.z0 * Math.pow(g.z1 / g.z0, u)]; const k = i === s.i ? w : i > s.i ? w * .22 : 0; c[0] += this.ux * k; c[1] += this.uy * k; }
      if (this.mix < 1 && this.snap && this.snap[g.n]) { const p = this.snap[g.n], e = cineS(0, 1, this.mix); c = [p[0] + (c[0] - p[0]) * e, p[1] + (c[1] - p[1]) * e, Math.exp(Math.log(p[2]) + (Math.log(c[2]) - Math.log(p[2])) * e)]; }
      out[g.n] = c;
    });
    return out;
  }
  lim(x, y, z) { const g = this.geo(), mx = g.W / (2 * g.sW * z), my = g.H / (2 * g.sH * z); return [Math.max(mx, Math.min(1 - mx, x)), Math.max(my, Math.min(1 - my, y))]; }
  view(c, b) { const k = this.reduce ? 0 : (b === undefined ? 1 : b), z = Math.max(1, c[2]), p = this.lim(c[0] + Math.sin(this.idle * .42) * .0032 * k / Math.sqrt(z), c[1] + Math.sin(this.idle * .31) * .0024 * k / Math.sqrt(z), z); return { x: p[0], y: p[1], z }; }
  /* 영화 → 손 조작 */
  grab() {
    if (this.mode === 'film') { this.snap = this.cams(); this.mix = this.reduce ? 1 : 0; this.q = this.qt(Math.max(this.tq(0), this.T)); this.T = this.tq(this.q); this.mode = 'man'; this.ux = this.uy = 0; this.onGrab && this.onGrab(); }
    this.play = false; const s = this.st(); if (s.play || !s.man) this.set({ play: false, man: true });
  }
  toggle() {
    if (this.play) { this.play = false; this.set({ play: false }); return; }
    if (this.mode === 'man') { this.snap = this.cams(); this.mix = 0; this.mode = 'film'; this.tw = null; this.vq = 0; } if (this.T > this.D - 1.2) { this.T = 0; this.mix = 1; }
    this.onPlay && this.onPlay(); this.play = true; this.set({ play: true, photo: false });
  }
  /* 손을 떼고 잠시 지나면 그 자리에서 영화가 이어집니다 */
  resume() { this.rest = 0; this.look = null; this.toggle(); }
  halted() { if (this.play) { this.halt = true; this.play = false; this.set({ play: false }); } else { this.halt = false; this.resume(); } }
  /* 누른 곳: 문(전망대·창·모래사장)이면 그 안으로, 그 밖이면 그 자리로 */
  tap(px, py) {
    this.bind(); if (!isFinite(px) || !isFinite(py)) px = py = .5;
    this.grab(); this.rest = 0; const s = this.seg(this.q), S = this.segs[s.i], g = this.geo(), c = this.cams()[S.n], p = this.lim(c[0], c[1], c[2]);
    const U = p[0] + (px - .5) * g.W / (g.sW * c[2]), V = p[1] + (py - .5) * g.H / (g.sH * c[2]), D = S.door; this.halt = false;
    if (this.look && Math.hypot(px - .5, py - .5) < .16) { this.look = null; this.glide(s.a + this.L[s.i] * .06, 0, 0); return; }
    if (this.q > this.end - .05 || (D && U > D[0] && U < D[2] && V > D[1] && V < D[3])) { this.look = null; this.step(1); return; }
    const l = this.L[s.i], q = Math.min(s.a + l * .56, Math.max(this.q, s.a + l * .3) + (this.look ? .12 : .2)), u = (q - s.a) / l, e = cineS(0, 1, u), to = S.focus ? S.focus() : S.to, k = this.lim(U, V, S.z0 * Math.pow(S.z1 / S.z0, u));
    this.look = [U, V]; this.glide(q, k[0] - S.from[0] - (to[0] - S.from[0]) * e, k[1] - S.from[1] - (to[1] - S.from[1]) * e);
  }
  glide(q, x, y) { this.vq = 0; if (this.reduce) { this.q = q; this.ux = x; this.uy = y; this.dirty = true; return; } this.tw = { a: this.q, b: q, t: 0, d: 1.5, ux: this.ux, uy: this.uy, tx: x, ty: y, g: 1 }; }
  zoom(dq, px, py) {
    this.grab(); const q0 = this.q, q1 = Math.max(0, Math.min(this.end, q0 + dq)); if (q1 === q0) return false;
    const a = this.seg(q0), b = this.seg(q1), g = this.geo();
    if (a.i === b.i) { const S = this.segs[a.i], za = S.z0 * Math.exp(q0 - a.a), zb = S.z0 * Math.exp(q1 - a.a), k = Math.exp(-Math.abs(q1 - q0) * 1.3); this.ux = (this.ux + (px - .5) * g.W / g.sW * (1 / za - 1 / zb)) * k; this.uy = (this.uy + (py - .5) * g.H / g.sH * (1 / za - 1 / zb)) * k; } else this.ux = this.uy = 0;
    this.q = q1; this.clamp(); this.dirty = true; return true;
  }
  clamp() { const s = this.seg(this.q), g = this.segs[s.i], e = cineS(0, 1, s.u), to = g.focus ? g.focus() : g.to, x = g.from[0] + (to[0] - g.from[0]) * e, y = g.from[1] + (to[1] - g.from[1]) * e, l = this.lim(x + this.ux, y + this.uy, g.z0 * Math.pow(g.z1 / g.z0, s.u)); this.ux = l[0] - x; this.uy = l[1] - y; }
  pan(dx, dy) { this.grab(); const s = this.seg(this.q), g = this.geo(), z = this.segs[s.i].z0 * Math.exp(this.q - s.a); this.ux -= dx / (g.sW * z); this.uy -= dy / (g.sH * z); this.clamp(); this.dirty = true; }
  step(dir) {
    this.grab(); const q = this.q; let to; if (dir > 0) { to = this.stops.find((s) => s > q + .12); if (to === undefined) to = 0; } else { to = 0; for (const s of this.stops) if (s < q - .12) to = s; }
    if (this.reduce) { this.q = to; this.ux = this.uy = 0; this.dirty = true; return; } this.vq = 0;
    this.tw = { a: q, b: to, t: 0, d: Math.min(4.2, 1 + Math.abs(to - q) * .75), ux: this.ux, uy: this.uy };
  }
  wheel(e) {
    const r = this.el.getBoundingClientRect(), now = e.timeStamp, eng = now - this.eng < 1500 || this.held; if (!e.ctrlKey) return;
    if (!e.ctrlKey && e.deltaY > 0 && this.q <= 0 && this.mode === 'man') { this.eng = 0; return; } e.preventDefault(); this.eng = now; this.tw = null;
    this.zoom(-e.deltaY * (e.ctrlKey ? .012 : e.deltaY > 0 ? .0035 : .0026), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  }
  tick(now) {
    this.bind(); if (!this.el) return; const dt = Math.min(.05, (now - (this.last || now)) / 1000); this.last = now; if (!this.vis || document.hidden) return; if (!this.reduce) { this.idle += dt; this.dirty = true; }
    if (this.mix < 1) { this.mix = Math.min(1, this.mix + dt / .9); this.dirty = true; }
    if (this.play) { this.T = Math.min(this.D, this.T + dt); this.dirty = true; if (this.T >= this.D) { this.veil += dt / .9; if (this.veil >= 1.9) { this.T = 0; this.lp = 1; this.mix = 1; } } }
    if (this.T < this.D && this.veil > 0) { this.veil = this.mode === 'man' ? Math.max(0, this.veil - dt * 4) : 0; this.dirty = true; }
    if (this.mode === 'man') {
      if (this.tw) { const w = this.tw; w.t = Math.min(1, w.t + dt / w.d); const e = cineE(w.t); this.q = w.a + (w.b - w.a) * e; if (w.g) { this.ux = w.ux + (w.tx - w.ux) * e; this.uy = w.uy + (w.ty - w.uy) * e; } else { const k = Math.pow(1 - w.t, 3); this.ux = w.ux * k; this.uy = w.uy * k; } if (w.t >= 1) this.tw = null; }
      if (this.hold) { const h = this.hold; h.t += dt; if (h.t > .32 && !h.off) { h.v = Math.min(1.1, (h.v || 0) + dt * 2.4); if (!this.zoom(h.v * dt, h.x, h.y)) h.v = 0; } }
      else if (Math.abs(this.vq) > .02 && !this.ptr.size) { this.zoom(this.vq * dt, .5, .5); this.vq *= Math.exp(-dt * 4.5); }
      if (!this.ptr.size && (Math.abs(this.vx) > 3 || Math.abs(this.vy) > 3)) { this.pan(this.vx * dt, this.vy * dt); const f = Math.exp(-dt * 4); this.vx *= f; this.vy *= f; }
      this.T = this.tq(this.q);
      if (this.ptr.size || this.tw || this.hold) this.rest = 0; else if (!this.halt && !this.reduce && !this.play) { this.rest += dt; if (this.rest > 4) this.resume(); }
    } else if (this.hold && !this.hold.off) { this.hold.t += dt; if (this.hold.t > .32) this.grab(); }
    this.walk && this.walk(dt);
    const pt = this.st().photo ? 1 : 0, bt = this.play && !this.reduce && this.titleO() < .05 ? 1 : 0, go = (v, t, k) => Math.abs(v - t) > .002 ? (this.reduce ? t : v + (t - v) * Math.min(1, dt * k)) : t; this.ph = go(this.ph, pt, 6); this.bars = go(this.bars, bt, 4);
    const sc = this.scene(this.T), last = this.mode === 'man' ? this.q > this.end - .05 : this.T > this.D - .3, s = this.st(); if (sc !== s.sc || last !== s.last) this.set({ sc, last });
    const cv = document.getElementById(this.id + '-cv'); if (!cv || (!this.dirty && cv.dataset.ok)) return; this.dirty = false; this.draw(cv);
  }
  draw(cv) {
    const g = this.geo(), W = g.W, H = g.H, dpr = Math.min(window.devicePixelRatio || 1, W < 600 ? 2 : 1.5), w = Math.round(W * dpr), h = Math.round(H * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } cv.dataset.ok = '1';
    const x = cv.getContext('2d'); this.g = g; this.x = x; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.imageSmoothingQuality = 'high'; x.globalAlpha = 1; x.fillStyle = '#F6F1E4'; x.fillRect(0, 0, W, H);
    this.paint(x, this.cams(), g);
    if (this.veil > .9) { x.globalAlpha = Math.min(1, (this.veil - .9) * 1.25); x.fillStyle = '#F6F1E4'; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
    const bar = this.bars * (W < 600 ? 44 : 56); if (bar > .5) { x.globalAlpha = 1; x.fillStyle = '#000000'; x.fillRect(0, 0, W, bar); x.fillRect(0, H - bar, W, bar); }
    const E = (n) => document.getElementById(this.id + n), ti = E('-title'); if (ti) ti.style.opacity = (this.st().photo ? 0 : this.titleO() * (this.lp && this.mode === 'film' ? Math.min(1, this.T / .8) : 1)).toFixed(3);
    const su = E('-sub'); if (su) { let o = 0; this.subs.forEach((q) => { o = Math.max(o, cineS(q[0], q[0] + .7, this.T) * (1 - cineS(q[1] - .7, q[1], this.T))); }); su.style.opacity = (o * this.bars).toFixed(3); }
    const pr = E('-dot'); if (pr) pr.style.left = (100 * (this.mode === 'man' ? this.q / this.end : this.qt(Math.max(this.tq(0), this.T)) / this.end)).toFixed(2) + '%';
    
  }
  put(im, c, r, x1) { if (!im) return; const g = this.g, x = x1 || this.x, p = r.p || 1, sc = 1 + (c.z - 1) * p, ww = g.sW * r.w * sc, hh = ww * im.naturalHeight / im.naturalWidth, cx = g.W / 2 + ((r.u - .5) * sc - (c.x - .5) * c.z * p) * g.sW, cy = g.H / 2 + ((r.v - .5) * sc - (c.y - .5) * c.z * p) * g.sH; x.drawImage(im, cx - ww / 2, cy - hh / 2, ww, hh); }
  pt(c, u, v, p) { const g = this.g, k = p || 1, sc = 1 + (c.z - 1) * k; return [g.W / 2 + ((u - .5) * sc - (c.x - .5) * c.z * k) * g.sW, g.H / 2 + ((v - .5) * sc - (c.y - .5) * c.z * k) * g.sH]; }
  wipe(p, fn) {
    if (p <= 0) return; if (p >= 1) { fn(); return; } const x = this.x, { W, H } = this.g, cv = this._w || (this._w = document.createElement('canvas')), k = x.canvas; if (cv.width !== k.width || cv.height !== k.height) { cv.width = k.width; cv.height = k.height; }
    const m = cv.getContext('2d'); m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, cv.width, cv.height); m.setTransform(x.getTransform()); m.imageSmoothingQuality = 'high'; fn(m);
    const e = p * 1.4, gr = m.createLinearGradient(0, 0, W, H * .35); gr.addColorStop(Math.max(0, Math.min(1, e - .4)), '#000000'); gr.addColorStop(Math.max(0, Math.min(1, e)), 'rgba(0,0,0,0)'); m.globalCompositeOperation = 'destination-in'; m.fillStyle = gr; m.fillRect(0, 0, W, H); m.globalCompositeOperation = 'source-over';
    x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(cv, 0, 0); x.restore();
  }
  wash(o) { if (o > 0) { this.x.globalAlpha = 1; this.x.fillStyle = 'rgba(255,251,240,' + o + ')'; this.x.fillRect(0, 0, this.g.W, this.g.H); } }
  ev(pre) {
    const P = this.ptr, rel = (e) => { const r = this.el.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }, ig = (e) => e.target !== e.currentTarget && e.target.closest && e.target.closest('a,button,input'), s = this.st() || {};
    return {
      [pre + 'down']: (e) => { if (ig(e) || e.button > 0) return; const [x, y] = rel(e); this.tw = null; this.vq = this.vx = this.vy = 0; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.mv = 0; this.lt = e.timeStamp; this.held = true; this.hold = P.size === 1 ? { t: 0, x, y } : null; try { this.el.setPointerCapture(e.pointerId); } catch (r) {} },
      [pre + 'move']: (e) => {
        const p = P.get(e.pointerId); if (!p) { return; } const dx = e.clientX - p.x, dy = e.clientY - p.y, r = this.el.getBoundingClientRect(), t = Math.max(8, e.timeStamp - this.lt) / 1000;
        if (P.size === 2) { const o = [...P.entries()].find((q) => q[0] !== e.pointerId)[1], d0 = Math.hypot(p.x - o.x, p.y - o.y); p.x = e.clientX; p.y = e.clientY; const d1 = Math.hypot(p.x - o.x, p.y - o.y); this.mv = 99; this.hold = null; this.pan(dx / 2, dy / 2); if (d0 > 8) { const dq = Math.log(d1 / d0) * 1.25; this.zoom(dq, ((p.x + o.x) / 2 - r.left) / r.width, ((p.y + o.y) / 2 - r.top) / r.height); this.vq = this.vq * .7 + dq / t * .3; this.lt = e.timeStamp; } return; }
        this.mv += Math.abs(dx) + Math.abs(dy); if (this.mv < 8) return; if (this.hold && this.hold.t <= .32) this.hold = null; p.x = e.clientX; p.y = e.clientY; this.lt = e.timeStamp; this.pan(dx, dy); this.vx = this.vx * .6 + dx / t * .4; this.vy = this.vy * .6 + dy / t * .4;
      },
      [pre + 'up']: (e) => { if (!P.delete(e.pointerId)) return; const h = this.hold; this.hold = null; this.eng = e.timeStamp; if (e.timeStamp - this.lt > 90) { this.vx = this.vy = 0; } if (e.type === 'pointercancel') { this.vq = 0; return; } if (h && h.v) { this.vq = h.v; return; } if (P.size) { this.vx = this.vy = 0; return; } if (this.mv < 8) { this.vx = this.vy = 0; const p = rel(e); this.tap(p[0], p[1]); } this.vq = Math.max(-3, Math.min(3, this.vq)); },
      [pre + 'leave']: () => { this.held = false; this.eng = 0; }, [pre + 'menu']: (e) => { if (!ig(e)) e.preventDefault(); },
      [pre + 'key']: (e) => { if (ig(e)) return; const d = { ArrowLeft: [90, 0], ArrowRight: [-90, 0] }[e.key]; if (d) this.pan(d[0], d[1]); else if (e.key === '+' || e.key === '=' || e.key === 'ArrowUp' || e.key === 'Enter') this.step(1); else if (e.key === '-' || e.key === 'ArrowDown') this.step(-1); else if (e.key === ' ') this.halted(); else return; e.preventDefault(); },
      [pre + 'play']: () => this.halted(), [pre + 'photo']: () => { this.play = false; this.set({ photo: !s.photo, play: false }); },
      [pre + 'PL']: s.play ? '손그림 영화 멈추기' : '손그림 영화 재생', [pre + 'P1']: !!s.play, [pre + 'P0']: !s.play, [pre + 'phL']: s.photo ? '그림으로' : '실제 사진', [pre + 'phOn']: s.photo ? 'true' : 'false', [pre + 'ph']: !!s.photo,
      [pre + 'subT']: this.subT[s.sc] || '', [pre + 'curs']: 'pointer'
    };
  }
}
const KEYS_M = { A: [[0, .5, .52, 1.0], [3, .5, .5, 1.05], [5, .51, .5, 1.6], [6.8, .518, .503, 4.6]],
      B: [[5, .70, .62, 1.75], [8.5, .67, .56, 1.3], [11.5, .62, .52, 1.12], [13, .52, .5, 1.6], [15, .5, .5, 5]],
      M: [[5, .30, .47, 1.3], [12, .40, .47, 1.2], [15, .44, .48, 1.08], [19, .56, .50, 1.1], [23, .52, .58, 1.6], [28, .476, .655, 2.6], [31, .478, .662, 2.85]] };
const KEYS_D = { A: [[0, .46, .64, 1.12], [2.7, .43, .405, 1.12], [5, .485, .34, 1.7], [6.8, .521, .311, 5]],
      B: [[5, .66, .60, 1.55], [8.5, .56, .55, 1.24], [11.5, .49, .51, 1.1], [13, .48, .5, 1.6], [15, .48, .5, 5]],
      M: [[5, .34, .47, 1.3], [12, .42, .47, 1.2], [15, .45, .48, 1.1], [19, .54, .50, 1.14], [23, .52, .58, 1.7], [28, .45, .64, 2.65], [31, .445, .645, 2.85]] };
class SeaFilm extends Cine {
  constructor(host, id, m, src) {
    super(host, Object.assign({ id, key: 'sea', src, need: ['tower', 'line'], D: 31, th: 0,
      subT: ['', '7층 창가에 앉아, 유자차 한 잔', '창밖으로 남열 해변이 한눈에', '햇볕이 내려앉은 모래사장까지'], subs: [[6.6, 12.6], [15, 20.6], [22.8, 27.8]],
      keys: m ? KEYS_M : KEYS_D,
      segs: [{ n: 'A', door: m ? [.38, .1, .63, 1] : [.33, 0, .6, 1], z0: m ? 1 : 1.12, z1: m ? 4.4 : 4.8, from: m ? [.5, .5] : [.43, .405], to: m ? [.518, .503] : [.521, .311], t: [[0, 3.5], [.68, 5.4], [1, 6.75]] },
        { n: 'B', door: m ? [0, 0, .54, .95] : [0, 0, .58, .95], z0: 1.1, z1: 5, from: m ? [.62, .52] : [.49, .51], to: m ? [.44, .5] : [.48, .5], t: [[0, 6.75], [.62, 13.5], [1, 14.85]] },
        { n: 'M', door: [.36, .52, .58, .78], z0: 1.08, z1: 3.3, from: m ? [.44, .48] : [.45, .48], to: m ? [.480, .672] : [.455, .652], t: [[0, 14.85], [1, 31]] }] }, GEO));
  }
  scene(T) { return T < 5.9 ? 0 : T < 14 ? 1 : T < 23.4 ? 2 : 3; }
  titleO() { return !this.on ? 1 : this.mode === 'man' ? Math.max(0, 1 - this.q * 3.2) : 1 - cineS(4.2, 5.2, this.T); }
  paint(x, K, g) {
    const { W, H } = g, S = cineS, T = this.T, I = this.img, ph = this.ph, F = { u: .5, v: .5, w: 1 }, R = this.towR, RP = { u: R.u - .002 * R.w, v: R.v - .13 * R.w, w: 1.24 * R.w }, oA = 1 - S(5.5, 6.6, T), oB = S(5.4, 6.2, T) * (1 - S(13.6, 14.7, T));
    if (T > 5.3) {
      const c = this.view(K.M), d = S(1.55, 2.15, c.z); this.put(I.map, c, F); this.gull(x, c, W, 1 - S(1.9, 2.5, c.z)); this.put(I.near, c, this.nearR);
      if (d > 0) { x.globalAlpha = d; this.put(I.sand, c, this.sandR); x.globalAlpha = 1; } if (d > .3) this.foam(x, c, d);
      const heat = S(1.2, 2.9, c.z) * (1 - ph), sp = this.pt(c, .93, .22), sun = x.createRadialGradient(sp[0], sp[1], 0, sp[0], sp[1], g.sW * (.42 + .5 * heat)); sun.addColorStop(0, 'rgba(255,236,178,' + (.4 + Math.sin(this.idle * .8) * .04) * (1 - .55 * heat) + ')'); sun.addColorStop(1, 'rgba(255,226,150,0)');
      x.globalAlpha = 1 - ph; x.fillStyle = sun; x.fillRect(0, 0, W, H); if (heat > 0) { x.globalCompositeOperation = 'soft-light'; x.fillStyle = 'rgba(255,190,80,' + (.16 * heat) + ')'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; }
      x.globalAlpha = 1; if (ph > 0 && T >= 14) { x.globalAlpha = ph; this.put(I.phMap, c, F); x.globalAlpha = 1; }
    }
    if (oB > 0) { const c = this.view(K.B); x.globalAlpha = oB * (1 - ph); this.put(I.room, c, F); this.put(I.girl, c, this.girlR); this.steam(x, c, g, W, H, oB * (1 - ph)); if (ph > 0) { x.globalAlpha = oB * ph; this.put(I.phRoom, c, F); } x.globalAlpha = 1; }
    if (oA > 0) {
      const c = this.view(K.A), man = this.reduce || this.mode === 'man', col = man ? 2 : (T - 1.2) / 1.7, lin = man ? 2 : T / 1.7; if (T > 5.4) x.globalAlpha = oA;
      if (col < 1) { this.wipe(lin, (q) => this.put(I.line, c, R, q)); this.wipe(col, (q) => this.put(I.tower, c, R, q)); } else this.put(I.tower, c, R);
      if (ph > 0) { x.globalAlpha = oA * ph; this.put(I.phTower, c, RP); }
      if (R.fade) { const y0 = this.pt(c, .5, R.v - R.w / 2)[1], y1 = this.pt(c, .5, R.v - R.w / 2 + R.w * .062)[1]; x.globalAlpha = oA * (1 - ph); const q = x.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#F6F1E4'); q.addColorStop(1, 'rgba(246,241,228,0)'); x.fillStyle = q; if (y1 > 0) x.fillRect(0, 0, W, y1); }
      x.globalAlpha = 1;
    }
    this.wash(Math.max(0, 1 - Math.abs(T - 14.1) / .75) * .5 + Math.max(0, 1 - Math.abs(T - 6) / .6) * .35);
  }
  gull(x, c, W, o) {
    if (o <= 0) return; x.save(); x.strokeStyle = '#3B3A38'; x.lineCap = 'round';
    for (let i = 0; i < 5; i++) { const t = this.idle * (.011 + i * .0017) + i * .21, u = .02 + (t % 1) * .8, v = .30 + i * .022 + Math.sin(t * 9 + i) * .012, q = this.pt(c, u, v), r = (5 + i * 1.4) * c.z * (W < 500 ? .75 : 1.15), f = Math.sin(this.idle * (5 + i * .6) + i * 2) * .45 + .35; x.globalAlpha = o * .8 * (1 - this.ph) * Math.min(1, (t % 1) * 8, (1 - t % 1) * 8); x.lineWidth = Math.max(1, r * .16); x.beginPath(); x.moveTo(q[0] - r, q[1] - r * f); x.quadraticCurveTo(q[0] - r * .4, q[1] - r * .35 * f - r * .1, q[0], q[1]); x.quadraticCurveTo(q[0] + r * .4, q[1] - r * .35 * f - r * .1, q[0] + r, q[1] - r * f); x.stroke(); }
    x.restore();
  }
  foam(x, c, d) {
    const L = this.foamL; if (!L) return; const t = this.idle, N = 90; x.save(); x.lineCap = 'round'; x.strokeStyle = '#FFFDF6';
    const at = (q) => { const f = q * (L.length - 1), i = Math.min(L.length - 2, Math.floor(f)), u = f - i, g = (j) => L[Math.max(0, Math.min(L.length - 1, j))], h = (k) => { const p0 = g(i - 1)[k], p1 = g(i)[k], p2 = g(i + 1)[k], p3 = g(i + 2)[k]; return .5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u); }; return [h(0), h(1)]; };
    for (let n = 0; n < 2; n++) { const ph = (t * .11 + n * .5) % 1, off = .020 * (1 - ph) * (1 - ph) - .003, a = Math.pow(Math.sin(Math.PI * ph), .8);
      for (let i = 0; i < N; i++) { const q = i / N, m = .5 + .5 * Math.sin(i * .37 + n * 2.1) * Math.sin(i * .113 + 1.3), w = (Math.sin(i * .55 + n * 4) + Math.sin(i * .21 + t * .5)) * .0009, p = at(q), r = at(Math.min(1, q + 1.15 / N)), s0 = this.pt(c, p[0] - off + w, p[1] + off * .15), s1 = this.pt(c, r[0] - off + w, r[1] + off * .15); x.globalAlpha = d * a * (.2 + .7 * m) * Math.min(1, q * 7, (1 - q) * 7) * (1 - this.ph); x.lineWidth = (.9 + 2.6 * m) * c.z * .6; x.beginPath(); x.moveTo(s0[0], s0[1]); x.lineTo(s1[0], s1[1]); x.stroke(); } }
    x.restore();
  }
  steam(x, c, g, W, H, o) {
    const R = this.girlR, p = R.p, sc = 1 + (c.z - 1) * p, u = R.u + (this.cup[0] - .5) * R.w, v = R.v + (this.cup[1] - .5) * R.w, cx = W / 2 + ((u - .5) * sc - (c.x - .5) * c.z * p) * g.sW, cy = H / 2 + ((v - .5) * sc - (c.y - .5) * c.z * p) * g.sH, r = g.sW * R.w * sc * .1;
    if (cx < -r || cx > W + r) return;
    x.save();
    for (let i = 0; i < 3; i++) { const t = (this.idle * .2 + i / 3) % 1; for (let j = 0; j < 16; j++) { const q = j / 15, y = cy - r * (t * .7 + q * 1.1), X = cx + (i - 1) * r * .2 + Math.sin(q * 5 + this.idle * 1.1 + i * 2) * r * .13 * (.3 + q), rr = r * (.1 + .16 * q), a = o * Math.sin(Math.PI * t) * Math.sin(Math.PI * Math.min(1, q + .12)) * .13; const gr = x.createRadialGradient(X, y, 0, X, y, rr); gr.addColorStop(0, 'rgba(255,255,255,' + Math.max(0, a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.globalAlpha = 1; x.fillStyle = gr; x.fillRect(X - rr, y - rr, rr * 2, rr * 2); } }
    x.restore();
  }
}
MF.film = function () {
  const el = document.getElementById('mf-film'); if (!el) return;
  const $ = (n) => document.getElementById('mf-film-' + n), btn = $('btn');
  const host = { state: { sea: { sc: 0 } }, reduce: false, setState(o) { Object.assign(this.state, o); sync(); } };
  let mq; try { mq = window.matchMedia('(prefers-reduced-motion: reduce)'); host.reduce = mq.matches; } catch (e) {}
  const film = new SeaFilm(host, 'mf-film', mob, {tower: MF.base + 'film-tower.webp', line: MF.base + 'film-line.webp', room: MF.base + 'film-room.webp', girl: MF.base + 'film-girl.webp', map: MF.base + 'film-map.webp', near: MF.base + 'film-near.webp', sand: MF.base + 'film-sand.webp'});
  const ev = (n) => (e) => film.ev('s')['s' + n](e);
  function sync() { const v = film.ev('s'); $('sub').textContent = v.ssubT; btn.setAttribute('aria-label', v.sPL); btn.innerHTML = v.sP1 ? MF.ico.pause : MF.ico.play; }
  el.addEventListener('pointerdown', ev('down')); el.addEventListener('pointermove', ev('move')); el.addEventListener('pointerup', ev('up')); el.addEventListener('pointercancel', ev('up'));
  el.addEventListener('pointerleave', ev('leave')); el.addEventListener('contextmenu', ev('menu')); el.addEventListener('keydown', ev('key'));
  btn.addEventListener('click', () => film.ev('s').splay());
  film.init(); sync(); MF._film = film;
};
MF.film();
})();
