/* 민앤팜 첫 화면 */
(function (W, D) {
'use strict';
var MF = W.MF, I = MF.ico, $ = function (s) { return D.querySelector(s); }, all = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
var mob = W.innerWidth < 900;
var tall = W.innerWidth < 640; /* 휴대폰은 세로 영상, 태블릿부터 가로 영상 */

/* 영상 */
var v = $('#mf-hv'), b = $('#mf-hb');
if (v) {
  v.poster = MF.base + (tall ? 'hero-m' : 'hero') + '.webp'; v.muted = true;
  var sync = function () { b.innerHTML = v.paused ? I.play : I.pause; b.setAttribute('aria-label', v.paused ? '영상 재생' : '영상 멈추기'); };
  v.addEventListener('play', sync); v.addEventListener('pause', sync); sync();
  b.onclick = function () { if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); };
  var go = function () { MF.js(tall ? 'v-herom.js' : 'v-hero.js'); };
  if (D.readyState === 'complete') go(); else W.addEventListener('load', go);
}
MF.js('mf-film.js');

/* 이웃 농가와 숨은 명소: 가장 위에 적은 이야기 하나씩. 아직 없으면 칸 소개가 나옵니다 */
var tale = D.createElement('section'); tale.id = 'mf-tale'; tale.className = 'mfgt h';
tale.innerHTML = '<header><h2>고흥을 보다</h2><a class="mf-btn" href="' + MF.story('goheung') + '">이야기 모두 보기' + I.arrow + '</a></header><div>' + ['이웃 농가', '숨은 명소'].map(function (k) {
  var t = MF.tales.filter(function (x) { return x.kind === k; })[0], x = MF.kinds[k];
  return '<a href="' + (t ? MF.tale(t) : MF.kind(k)) + '">' + MF.pic(t ? t.cover : x[1], t ? t.name : '') + '<div><i>' + (t ? k + (t.at ? ' · ' + t.at : '') : '준비하고 있어요') + '</i><h3>' + (t ? t.h : k) + '</h3><p>' + (t ? t.s : x[2]) + '</p></div></a>';
}).join('') + '</div>';
$('#mf-film').parentNode.insertBefore(tale, $('#mf-film').nextSibling);

/* 세 칸 메뉴 */
var tabs = all('#mf-tabs [role=tab]');
function pick(i, focus) { tabs.forEach(function (t, k) { var on = k === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; D.getElementById(t.getAttribute('aria-controls')).hidden = !on; }); if (focus) tabs[i].focus(); }
tabs.forEach(function (t, i) {
  t.onclick = function () { pick(i); };
  t.onkeydown = function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, 1); } };
});
pick(0);

/* 달마다 거두는 것 */
var ms = $('#mf-months'), mo = $('#mf-month');
if (ms) {
  var J = MF.set.제철, now = new Date().getMonth() + 1, h = '';
  for (var m = 1; m <= 12; m++) h += '<button type="button" data-m="' + m + '">' + m + '월</button>';
  ms.innerHTML = h;
  var show = function (n) { all('button', ms).forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.m === n); }); mo.innerHTML = '<b>' + n + '월</b> ' + (J[n] || '쉬어 가는 달입니다'); };
  ms.onclick = function (e) { var x = e.target.closest('button'); if (x) show(+x.dataset.m); }; show(now);
}
all('[data-go]').forEach(function (a) { a.href = MF.go(a.dataset.go); });
var six = $('#mf-p3 .mfx-f'); if (six) { var sx = D.createElement('div'); sx.className = 'mfx-6'; sx.innerHTML = '<h3>새로 준비하는 것</h3>' + MF.six('', 1); six.parentNode.insertBefore(sx, six.nextSibling); }
/* 진열한 상품이 없으면 제목까지 숨깁니다 */
var sale = $('#mf-sale'); if (sale && !sale.querySelector('.prdList li a[href*="product"]')) sale.hidden = true;

/* 쇼츠 */
var sh = $('#mf-shorts'), S = MF.set.쇼츠;
if (sh && S.length) { sh.hidden = false; sh.querySelector('div').innerHTML = S.map(function (x) { return '<a href="https://www.youtube.com/shorts/' + x[0] + '" target="_blank" rel="noopener"><span class="mf-ai"><img src="https://i.ytimg.com/vi/' + x[0] + '/oardefault.jpg" alt="" loading="lazy"></span><b>' + x[1] + '</b></a>'; }).join(''); }

/* 손으로 돌리는 여행지 */
var ring = $('#mf-ring');
if (ring) {
  var T = MF.set.여행지, n = T.length, st = 360 / n, rot = 0, drag = null, hover = false, seen = false, R, st0 = $('#mf-stage');
  ring.innerHTML = T.map(function (t) { return '<figure>' + MF.img(t[0], t[1], '', 1).replace('<img', '<img draggable="false"' + (/^k-/.test(t[0]) ? ' class="k"' : '')) + '</figure>'; }).join('');
  var cards = all('figure', ring);
  var draw = function (quick) {
    var w = ring.offsetWidth; R = Math.max(w * .6, w / 2 / Math.tan(Math.PI / n) + 24);
    ring.style.transition = quick || MF.calm ? 'none' : ''; ring.style.transform = 'translateZ(' + -R + 'px) rotateY(' + rot + 'deg)';
    cards.forEach(function (c, i) { var d = ((i * st + rot) % 360 + 540) % 360 - 180; c.style.transform = 'rotateY(' + i * st + 'deg) translateZ(' + R + 'px)'; c.style.opacity = Math.max(.15, 1 - Math.abs(d) / 140).toFixed(2); });
    var f = ((Math.round(-rot / st) % n) + n) % n, t = T[f], el = $('#mf-spot'), h = '<p>' + (f + 1) + ' / ' + n + ' · ' + t[2] + '</p><h3>' + t[1] + '</h3><p>' + t[3] + '</p>'; if (el._h !== h) el.innerHTML = el._h = h;
  };
  var snap = function (d) { rot = Math.round(rot / st) * st + d * st; draw(); };
  $('#mf-prev').onclick = function () { snap(1); }; $('#mf-next').onclick = function () { snap(-1); };
  st0.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, r: rot }; try { st0.setPointerCapture(e.pointerId); } catch (x) {} });
  st0.addEventListener('pointermove', function (e) { if (drag) { rot = drag.r + (e.clientX - drag.x) * (mob ? .4 : .22); draw(1); } });
  var end = function () { if (drag) { drag = null; snap(0); } };
  st0.addEventListener('pointerup', end); st0.addEventListener('pointercancel', end);
  $('#mf-tour').addEventListener('mouseenter', function () { hover = true; }); $('#mf-tour').addEventListener('mouseleave', function () { hover = false; });
  $('#mf-tour').addEventListener('focusin', function () { hover = true; }); $('#mf-tour').addEventListener('focusout', function () { hover = false; });
  if (W.IntersectionObserver) new IntersectionObserver(function (x) { seen = x[0].isIntersecting; }).observe(st0);
  W.addEventListener('resize', function () { draw(1); }); draw(1);
  if (!MF.calm) setInterval(function () { if (!drag && !hover && seen && !D.hidden) snap(-1); }, 4200);
}
})(window, document);
