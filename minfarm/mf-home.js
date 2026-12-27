/* 민앤팜 첫 화면 */
(function (W, D) {
'use strict';
var MF = W.MF, I = MF.ico, $ = function (s) { return D.querySelector(s); }, all = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
var mob = W.innerWidth < 900;
var tall = W.innerWidth < 640; /* 휴대폰은 세로 영상, 태블릿부터 가로 영상 */

/* ── 열두 달: 이번 달은 크게 열려 있고, 나머지 달은 좁은 틈으로 보입니다. 누르면 그 달이 열립니다 ── */
var home = $('#mf-home'), SET = MF.set, STO = MF.story, NOW = MF.month;
var el = function (tag, cls, h) { var x = D.createElement(tag); x.className = cls; x.innerHTML = h; return x; };
var bat = function (w) { var c = w.charCodeAt(w.length - 1) - 44032; return c >= 0 && c % 28 > 0; };
/* 달마다 앞에 세울 먹거리. 제철 표에 없으면 표의 첫 번째 것이 나옵니다 */
var PICK = { 1: '김', 2: '미역', 3: '미역', 4: '양파', 5: '마늘', 6: '비파', 7: '복숭아', 8: '복숭아', 9: '배', 10: '석류', 11: '유자', 12: '유자' };
/* 상품 표에 없는 먹거리를 앞에 세울 때. 달: [이름, 사진]. 제철 표에서 그 달을 고치면 표를 따릅니다 */
var MORE = { 8: ['햅쌀', 'x-rice', '복숭아'] }, MSHOT = { 11: ['d-yuja', 'x-yuzu'] };
/* 먹거리마다 [열렸을 때, 틈으로 보일 때] 사진 */
var SHOT = { 유자: ['hero', 'x-yuzu'], 김: ['c-gim', 'x-gim'], 미역: ['x-miyeok', 'x-miyeok'], 양파: ['x-onion', 'x-onion'], 마늘: ['c-garlic', 'x-garlic'], 비파: ['x-loquat', 'x-loquat'], 복숭아: ['n-peach', 'x-peach'], 배: ['n-pear', 'x-pear'], 석류: ['c-pome', 'x-pome'], 사과: ['n-apple', 'x-apple'], 찹쌀: ['x-rice', 'x-rice'] };
var LINE = { 유자: '청으로도 차로도 좋아요.' };
function month(m) {
  if (MORE[m] && SET.제철[m] === MORE[m][2]) return ['', MORE[m][0]];
  var L = (SET.제철[m] || '').split(',').map(function (t) { t = t.trim(); return [MF.which(t), t]; }).filter(function (x) { return x[0] && !MF.items[x[0]].off; });
  return L.filter(function (x) { return x[0] === PICK[m]; })[0] || L[0];
}
/* 그 달의 고흥 축제 */
var DAY = new Date(Date.now() + 324e5).toISOString().slice(0, 10);
var when = function (f) { return f[4] && DAY <= f[4] ? f[3] : f[1] || ''; }, plain = function (f) { return f[0].replace(/\//g, ' ').replace('바다 불꽃', '바다불꽃').replace('고흥 유자축제', '고흥유자축제'); };
/* 이번 달에 이미 끝난 축제는 뺍니다. 날짜가 'O월 O일'로 끝날 때만 압니다 */
var gone = function (f, m) { var d = (f[3] || f[1] || '').match(/(\d+)일$/); return m === NOW && !!d && +DAY.slice(8) > +d[1]; };
function feasts(m) { return (SET.축제[m] || []).filter(function (f) { return !gone(f, m); }); }
function fest(F) { return F.length ? '<ul class="f">' + F.map(function (f) { return '<li><b>' + plain(f) + '</b><span>' + when(f) + (f[2] ? ', ' + f[2] : '') + '</span></li>'; }).join('') + '</ul>' : ''; }
/* 축제가 주인공인 달 */
function feast(m, n, F, x, thin) {
  var f = F[0], p = f[6], art = /^(불꽃|등불)$/.test(p), T = m === NOW ? 'h1' : 'h2', k = x[1], X = MF.items[k];
  return '<div class="mfyr-p z' + (/^k-/.test(p) ? ' k' : '') + '" style="--n:' + n + '"><img class="s" src="' + MF.src(thin) + '" alt=""><div class="b">' + (art ? '<canvas data-fest="' + p + '" role="img" aria-label="' + plain(f) + '"></canvas>' : '<img data-src="' + MF.src(p) + '" alt="' + plain(f) + '">') + '</div>' +
    '<button type="button" class="f" aria-label="' + m + '월 ' + plain(f) + ' 보기"><i>' + m + '</i></button>' +
    '<div class="t"><p class="d">' + when(f) + '</p><' + T + '>' + f[0].replace(/\//g, '<br>') + '</' + T + '><p>' + (f[5] ? f[5] + '<br>' : '') + f[2] + '</p>' + fest(F.slice(1)) + '<a class="mf-btn w" href="' + (k ? STO('item&k=' + X.i) : MF.shop()) + '">' + m + '월 먹거리, ' + x[2] + '</a></div>' +
    (/^k-/.test(p) ? '<span class="ai">사진 ⓒ한국관광콘텐츠랩</span>' : /^d-/.test(p) ? '<span class="ai">' + SET.모델표시 + ' 민</span>' : '') + '</div>';
}
var year = el('section', 'mfyr', ''); year.setAttribute('aria-label', '열두 달 먹거리와 축제');
var six = [], was = '';
for (var q = 0; q < 12; q++) { var m = (NOW - 1 + q) % 12 + 1, it = month(m); if (it) { six.push([m, it[0], it[1], was === it[0]]); was = it[0]; } }
year.style.setProperty('--c', six.length);
year.innerHTML = six.map(function (x, n) {
  var m = x[0], k = x[1], X = MF.items[k] || {}, E = SET.첫화면[m] || [], now = m === NOW, P = !k ? [MORE[m][1], MORE[m][1]] : MSHOT[m] || SHOT[k] || [MF.face(k), MF.face(k)], big = x[3] && k === '미역' ? 'p-miyeok' : P[0], thin = x[3] && k === '미역' ? 'p-miyeok' : P[1];
  var FS = feasts(m), big1 = FS.filter(function (f) { return f[6] && /월/.test(when(f)); })[0];
  if (big1 && !E[0]) return feast(m, n, [big1].concat(FS.filter(function (f) { return f !== big1; })), x, thin);
  if (!FS.length && now) FS = feasts(NOW % 12 + 1); /* 이번 달에 없으면 다음 달 축제를 미리 */
  if (E[2]) big = thin = E[2]; else if (X.pics && MF.own(X.pics[0])) big = thin = X.pics[0];
  var h = E[0] || (now ? '지금은 ' + x[2] + ' 철이에요' : x[2] + (bat(x[2]) ? '이 ' : '가 ') + (x[3] ? '이어져요' : '나와요')), s = E[1] || (now ? LINE[k] || X.s || '' : SET.준비중 + '.');
  var vid = now && big === 'hero', T = now ? 'h1' : 'h2';
  return '<div class="mfyr-p' + (big === 'hero' ? ' h' : '') + (x[3] ? ' r' : '') + '" style="--n:' + n + '"><img class="s" src="' + MF.src(thin) + '" alt=""' + (n > 5 && tall ? ' loading="lazy"' : '') + '>' +
    '<div class="b">' + (vid ? '<video id="mf-hv" muted loop playsinline preload="none" aria-label="유자를 손에 든 단발머리 모델 민"></video>' : '<img data-src="' + MF.src(big) + '" alt="' + x[2] + '">') + '</div>' +
    '<button type="button" aria-label="' + m + '월 ' + x[2] + ' 보기"><i>' + m + '</i></button>' +
    '<div class="t"><p class="n"><b>' + m + '</b>월</p><' + T + '>' + h + '</' + T + '><p>' + s + '</p>' + fest(FS) + '<a class="mf-btn w" href="' + (k ? STO('item&k=' + X.i) + '">' + x[2] : MF.shop() + '">먹거리') + ' 보기</a></div>' +
    (/^(hero|n-|c-|d-)/.test(big) ? '<span class="ai">' + SET.모델표시 + ' 민</span>' : '') + (vid ? '<button type="button" id="mf-hb"></button>' : '') + '</div>';
}).join('');
var months = all('.mfyr-p', year), old = $('.mfv');
function openMonth(n) {
  months.forEach(function (p, k) {
    var on = k === n, i = p.querySelector('.b img'), b = p.querySelector('button'); p.classList.toggle('on', on); b.setAttribute('aria-expanded', on); b.tabIndex = on ? -1 : 0;
    if (on && i && !i.src) i.src = i.dataset.src;
    var c = p.querySelector('canvas'); if (on && c) { if (MF.fest) MF.fest(c); else MF.js('mf-fest.js', function () { MF.fest(c); }); }
  });
  if (v) { if (n) v.pause(); else if (v.src && !MF.calm) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
}
if (old) old.parentNode.replaceChild(year, old); else home.insertBefore(year, home.firstChild);

/* 열린 달의 영상 */
var v = $('#mf-hv'), b = $('#mf-hb');
if (v) {
  v.poster = MF.base + (tall ? 'hero-m' : 'hero') + '.webp'; v.muted = true;
  var sync = function () { b.innerHTML = v.paused ? I.play : I.pause; b.setAttribute('aria-label', v.paused ? '영상 재생' : '영상 멈추기'); };
  v.addEventListener('play', sync); v.addEventListener('pause', sync); sync();
  b.onclick = function () { if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); };
  var go = function () { if (months[0].className.indexOf('on') < 0) { b.closest('.mfyr-p').querySelector('button').addEventListener('click', go2, { once: true }); return; } go2(); }, go2 = function () { MF.js(tall ? 'v-herom.js' : 'v-hero.js'); };
  if (D.readyState === 'complete') go(); else W.addEventListener('load', go);
}
/* 다음 달 축제가 이레 안으로 다가오면 그 달을 먼저 펼칩니다 */
var soon = feasts(NOW % 12 + 1).some(function (f) { var d = when(f).match(/(\d+)일$/), a = new Date(DAY); return d && f[1] && (Date.UTC(a.getUTCFullYear(), a.getUTCMonth() + 1, +d[1]) - a) / 864e5 <= 7; });
openMonth(soon && six.length > 1 ? 1 : 0);
months.forEach(function (p, n) { p.querySelector('button').onclick = function () { openMonth(n); }; });

/* 고흥 먹거리: 지금 나는 것부터 가까운 달 순서 */
var food = el('section', 'mfx mffo', '<div class="mfx-h"><h2>고흥 먹거리</h2><a class="mf-btn" href="' + MF.shop() + '">모두 보기</a></div><div>' + MF.order().filter(function (k) { return MF.wait(k) < 99; }).slice(0, 8).map(function (k) {
  var n = MF.wait(k); return '<a href="' + STO('item&k=' + MF.items[k].i) + '">' + MF.pic(MF.face(k), '') + '<p><strong>' + k + '</strong>' + (n ? '<i>' + ((NOW - 1 + n) % 12 + 1) + '월에 나와요</i>' : '<i class="now">지금 제철</i>') + '</p></a>';
}).join('') + '</div>');
/* 유자청 담그기 */
var cook = el('section', 'mfck', MF.ai('r-yuja', '유자를 써는 모델 민') + '<div><h2>유자청 담그기</h2><ol>' + [['r1', '껍질째 깨끗이 씻어요'], ['r2', '반으로 갈라 씨를 빼요'], ['r3', '껍질을 얇게 채 썰어요'], ['r5', '설탕에 버무려 병에 담아요']].map(function (x) { return '<li>' + MF.img(x[0], '') + x[1] + '</li>'; }).join('') + '</ol><a class="mf-btn" href="' + STO('recipe') + '">만드는 법 보기</a></div>');
/* 계절 상자 */
var SE = NOW < 3 || NOW > 11 ? ['겨울', 'b-winter'] : NOW < 6 ? ['봄', 'b-spring'] : NOW < 9 ? ['여름', 'b-summer'] : ['가을', 'b-autumn'];
var box = el('section', 'mfbx', '<div><h2>' + SE[0] + ' 상자</h2><p>그 계절에 나는 것만<br>한 상자에 모아요.</p><a class="mf-btn o" href="' + STO('box') + '">계절 박스 보기</a></div>' + MF.ai(SE[1], SE[0] + ' 상자를 여는 모델 민'));
var head = el('header', 'mfgh', '<h2>이 맛이 나는 곳, 고흥</h2><a class="mf-btn" href="' + STO('goheung') + '">이야기 모두 보기' + I.arrow + '</a>');
var film = $('#mf-film'), sale0 = $('#mf-sale');
[food, sale0, cook, box, head, film].reduce(function (a, x) { if (!x) return a; a.parentNode.insertBefore(x, a.nextSibling); return x; }, year);
MF.js('mf-film.js');

/* 이웃 농가와 숨은 명소: 가장 위에 적은 이야기 하나씩. 아직 없으면 칸 소개가 나옵니다 */
var tale = D.createElement('section'); tale.id = 'mf-tale'; tale.className = 'mfgt h';
tale.innerHTML = '<div>' + ['이웃 농가', '숨은 명소'].map(function (k) {
  var t = MF.tales.filter(function (x) { return x.kind === k; })[0], x = MF.kinds[k];
  return '<a href="' + (t ? MF.tale(t) : MF.kind(k)) + '">' + MF.pic(t ? t.cover : x[1], t ? t.name : '') + '<div><i>' + (t ? k + (t.at ? ' · ' + t.at : '') : '준비하고 있어요') + '</i><h3>' + (t ? t.h : k) + '</h3><p>' + (t ? t.s : x[2]) + '</p></div></a>';
}).join('') + '</div>' + (SET.블로그 ? '<p class="mfbl">긴 이야기는 블로그에 적어요<a class="mf-btn" href="' + SET.블로그 + '" target="_blank" rel="noopener">블로그 가기</a></p>' : '');
film.parentNode.insertBefore(tale, film.nextSibling);

/* 예전 세 칸 메뉴는 위 순서(먹거리 → 고흥 → 일상)로 합쳤습니다. 농부의 하루만 남기고 접습니다 */
var tb = $('#mf-tabs'); if (tb) tb.hidden = true;
var d1 = $('#mf-p1'); if (d1) { d1.hidden = false; d1.removeAttribute('role'); }
all('[data-go]').forEach(function (a) { a.href = MF.go(a.dataset.go); });
/* 진열한 상품이 없으면 제목까지 숨깁니다 */
var sale = $('#mf-sale'); if (sale && !sale.querySelector('.prdList li a[href*="product"]')) sale.hidden = true;

/* 쇼츠 */
var sh = $('#mf-shorts'), S = MF.set.쇼츠;
if (sh && S.length) { sh.hidden = false; tale.parentNode.insertBefore(sh, tale.nextSibling); sh.querySelector('div').innerHTML = S.map(function (x) { return '<a href="https://www.youtube.com/shorts/' + x[0] + '" target="_blank" rel="noopener"><span class="mf-ai"><img src="https://i.ytimg.com/vi/' + x[0] + '/oardefault.jpg" alt="" loading="lazy"></span><b>' + x[1] + '</b></a>'; }).join(''); }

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
home.classList.add('y');
})(window, document);
