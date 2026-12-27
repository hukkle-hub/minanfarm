/* 민앤팜 첫 화면 축제 그림: 바다 위 불꽃, 밤길 등불. 실제 장소를 그린 것이 아니라 분위기만 그립니다 */
(function (W, D) {
'use strict';
var MF = W.MF, RND = function (n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
var COL = [['255,213,92', '255,244,205'], ['255,150,84', '255,226,180'], ['255,255,255', '255,240,200'], ['246,201,69', '255,170,90'], ['255,118,96', '255,214,150']];
/* 불꽃: [가로, 세로, 터지는 때(초), 크기, 색] */
var F = [[.70, .27, .6, .34, 0], [.40, .30, 1.4, .22, 2], [.88, .20, 2.0, .22, 1], [.56, .17, 2.9, .26, 4], [.80, .36, 3.5, .19, 2], [.34, .17, 4.1, .20, 3], [.93, .40, 4.7, .16, 3], [.68, .30, 5.75, .42, 0], [.93, .15, 6.05, .24, 2], [.42, .16, 6.15, .22, 4], [.90, .52, 6.3, .15, 1]], HOLD = 6.75;
function fire(g, w, h, t) {
  var H = h * .74, u = Math.min(w, h * 1.1), a = g.createLinearGradient(0, 0, 0, H);
  a.addColorStop(0, '#04060c'); a.addColorStop(.7, '#0d1320'); a.addColorStop(1, '#241d22'); g.fillStyle = a; g.fillRect(0, 0, w, h);
  g.save(); g.beginPath(); g.rect(0, 0, w, H); g.clip(); bursts(g, w, h, u, t); g.restore();
  /* 물에 비친 빛: 위를 뒤집어 물결로 흔듭니다 */
  a = g.createLinearGradient(0, H, 0, h); a.addColorStop(0, '#15151d'); a.addColorStop(1, '#05070b'); g.fillStyle = a; g.fillRect(0, H, w, h - H);
  g.globalCompositeOperation = 'lighter';
  F.forEach(function (f, i) { var s = t - f[2], p = s < 0 ? 0 : Math.max(0, 1 - s / 2.1); if (!p) return; for (var k = 0; k < 46; k++) { var y = H + (h - H) * Math.pow(k / 46, 1.25), d = (RND(i * 60 + k) - .5) * u * f[3] * (.35 + k / 46), l = u * f[3] * (.12 + .5 * RND(k + i * 9)); g.fillStyle = 'rgba(' + COL[f[4]][0] + ',' + (p * .26 * (1 - k / 56)).toFixed(3) + ')'; g.fillRect(w * f[0] + d - l / 2 + Math.sin(t * 2 + k) * 4, y, l, 1.6 + k * .05); } });
  g.globalCompositeOperation = 'source-over';
}
function bursts(g, w, h, u, t) {
  g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  F.forEach(function (f, i) {
    var x = w * f[0], y = h * f[1], R = u * f[3], c = COL[f[4]], s = t - f[2];
    if (s < 0 && s > -.65) { var q = 1 + s / .65, y1 = h * .74 + (y - h * .74) * (1 - Math.pow(1 - q, 2)), G = g.createLinearGradient(0, y1, 0, y1 + h * .1); G.addColorStop(0, 'rgba(255,232,180,.9)'); G.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = G; g.fillRect(x - 1, y1, 2, h * .1); return; }
    if (s < 0 || s > 2.3) return;
    var fade = Math.max(0, 1 - Math.pow(s / 2.3, 2.2)), N = 190, gl = g.createRadialGradient(x, y, 0, x, y, R * 1.5); gl.addColorStop(0, 'rgba(' + c[0] + ',' + (.5 * fade * Math.max(.35, 1 - s)).toFixed(3) + ')'); gl.addColorStop(1, 'rgba(' + c[0] + ',0)'); g.fillStyle = gl; g.fillRect(x - R * 1.5, y - R * 1.5, R * 3, R * 3);
    for (var k = 0; k < N; k++) {
      var an = k * 2.39996, z = 1 - 2 * (k + .5) / N, r = Math.sqrt(1 - z * z) * R * (.93 + .14 * RND(k + i * 200)), e = function (v) { return 1 - Math.pow(1 - Math.min(1, v / 1.5), 3.2); }, gr = function (v) { return v * v * R * .085; };
      var e1 = e(s), e0 = e(Math.max(0, s - .46)), vx = Math.cos(an) * r, vy = z * R, X = x + vx * e1, Y = y + vy * e1 + gr(s), X0 = x + vx * e0, Y0 = y + vy * e0 + gr(Math.max(0, s - .46));
      var L = g.createLinearGradient(X0, Y0, X, Y); L.addColorStop(0, 'rgba(' + c[0] + ',0)'); L.addColorStop(1, 'rgba(' + c[k % 3 ? 0 : 1] + ',' + (.95 * fade).toFixed(3) + ')'); g.strokeStyle = L; g.lineWidth = Math.max(1.1, u / 430); g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X, Y); g.stroke();
      if (RND(k + Math.floor(t * 14)) > .35 || s < .5) { g.fillStyle = 'rgba(' + c[1] + ',' + fade.toFixed(3) + ')'; g.beginPath(); g.arc(X, Y, u / 380, 0, 7); g.fill(); }
    }
  });
  g.globalCompositeOperation = 'source-over';
}
/* 청사초롱: 뒤에서 앞으로 네 줄 */
function lamp(g, w, h, t) {
  var a = g.createLinearGradient(0, 0, 0, h); a.addColorStop(0, '#070a14'); a.addColorStop(.6, '#10131f'); a.addColorStop(1, '#0a0a0c'); g.fillStyle = a; g.fillRect(0, 0, w, h);
  var u = Math.min(w, h);
  [[.034, .62, 17, 6, .5], [.05, .50, 12, 4, .7], [.075, .34, 8, 1.6, .9], [.125, .12, 5, 0, 1]].forEach(function (r, j) {
    var S = u * r[0];
    var P = []; for (var i = 0; i < r[2]; i++) { var fx = (i + .5 + (RND(i + j * 31) - .5) * .3) / r[2], sag = Math.sin(fx * Math.PI); P.push([w * fx, h * (r[1] * .55 + sag * r[1] * .55), Math.sin(t * 1.1 + i * 1.7 + j) * .05]); }
    g.strokeStyle = 'rgba(190,170,140,' + .3 * r[4] + ')'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-9, h * r[1] * .35); P.forEach(function (p) { g.lineTo(p[0], p[1]); }); g.lineTo(w + 9, h * r[1] * .35); g.stroke();
    var c = pic(S, r[3] * u / 700, r[4], j); P.forEach(function (p) { g.save(); g.translate(p[0], p[1]); g.rotate(p[2]); g.drawImage(c, -c.width / 2, -c._y); g.restore(); });
  });
}
/* 등 하나를 미리 그려 두고 찍어 씁니다. 매번 흐리게 그리면 휴대폰이 버거워합니다 */
var KEEP = {};
function pic(S, blur, al, j) {
  var c = KEEP[j]; if (c && c._s === S) return c;
  c = KEEP[j] = D.createElement('canvas'); c._s = S; c.width = Math.ceil(S * 4.6 + blur * 6); c._y = Math.ceil(S * 1.2 + blur * 3); c.height = Math.ceil(S * 4.9 + blur * 6);
  var q = c.getContext('2d'); if (blur) q.filter = 'blur(' + blur + 'px)'; one(q, c.width / 2, c._y, S, 0, al); return c;
}
function one(g, x, y, S, rot, al) {
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = al; var H = S * 1.55, y0 = S * .5, b = S * .5;
  g.globalCompositeOperation = 'lighter'; var G = g.createRadialGradient(0, y0 + H / 2, 0, 0, y0 + H / 2, S * 2.1); G.addColorStop(0, 'rgba(255,170,90,.34)'); G.addColorStop(1, 'rgba(255,120,60,0)'); g.fillStyle = G; g.fillRect(-S * 2.2, y0 + H / 2 - S * 2.2, S * 4.4, S * 4.4); g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(200,180,150,.6)'; g.lineWidth = Math.max(1, S * .02); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, y0); g.stroke();
  var body = function (a, z, c0, c1) { var s = function (v) { return b * (.86 + .06 * Math.sin(Math.PI * v)); }; g.beginPath(); for (var i = 0; i <= 10; i++) { var v = a + (z - a) * i / 10; g[i ? 'lineTo' : 'moveTo'](-s(v), y0 + H * v); } for (i = 10; i >= 0; i--) { v = a + (z - a) * i / 10; g.lineTo(s(v), y0 + H * v); } g.closePath(); var L = g.createRadialGradient(0, y0 + H * .52, S * .04, 0, y0 + H * .5, S * .78); L.addColorStop(0, '#ffd99a'); L.addColorStop(.5, c0); L.addColorStop(1, c1); g.fillStyle = L; g.fill(); };
  body(0, .66, '#ff6a3c', '#7c120f'); body(.66, 1, '#6d86b4', '#13264f');
  g.strokeStyle = 'rgba(60,10,8,.28)'; g.lineWidth = Math.max(.6, S * .012); [-.5, 0, .5].forEach(function (k) { g.beginPath(); g.moveTo(b * .86 * k, y0); g.quadraticCurveTo(b * .98 * k, y0 + H / 2, b * .86 * k, y0 + H); g.stroke(); });
  g.fillStyle = '#2a1a10'; g.fillRect(-b * .9, y0 - S * .04, b * 1.8, S * .06); g.fillRect(-b * .9, y0 + H - S * .02, b * 1.8, S * .06); g.fillRect(-S * .012, y0 + H, S * .024, S * .4); g.fillStyle = '#a3271f'; g.fillRect(-S * .03, y0 + H + S * .18, S * .06, S * .3);
  g.restore();
}
/* 열 때마다 한 번 움직이고 멈춥니다. 움직임을 줄이는 설정이면 멈춘 그림만 나옵니다 */
MF.fest = function (c) {
  var g = c.getContext('2d'), kind = c.dataset.fest === '등불' ? lamp : fire, end = kind === lamp ? 9 : HOLD, t0 = 0, run = c._r = (c._r || 0) + 1;
  var size = function () { var q = Math.min(1.5, W.devicePixelRatio || 1), w = c.clientWidth * q, h = c.clientHeight * q; if (w && (c.width !== Math.round(w) || c.height !== Math.round(h))) { c.width = Math.round(w); c.height = Math.round(h); } };
  var draw = function (t) { size(); if (c.width) kind(g, c.width, c.height, t); };
  if (!c._w) { c._w = 1; W.addEventListener('resize', function () { if (c._end) draw(c._end); }); }
  c._end = 0; if (MF.calm) { draw(end); setTimeout(function () { draw(end); c._end = end; }, 1000); return; }
  var step = function (n) { if (run !== c._r || !c.closest('.on')) return; t0 = t0 || n; var t = Math.min(end, (n - t0) / 1000); draw(t); if (t < end) W.requestAnimationFrame(step); else c._end = end; };
  W.requestAnimationFrame(step);
};
})(window, document);
