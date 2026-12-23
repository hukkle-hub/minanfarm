/* ─────────────────────────────────────────────
   민앤팜 홈페이지 · 카페24
   아래 [설정]만 고치면 됩니다. 비워 두면 그 자리는 화면에 나오지 않습니다.
   ───────────────────────────────────────────── */
(function (W, D) {
'use strict';
var SET = {
  /* 상품분류 번호. 카페24 관리자 > 상품 > 분류 관리에서 보이는 번호를 적으세요.
     비워 두면 상품 이름으로 찾아서 보여 줍니다. */
  분류: { 전체: '', 복숭아: '', 마늘: '', 배: '', 양파: '', 사과: '', 비파: '', 유자: '', 석류: '', 찹쌀: '', 김: '', 미역: '', 한우: '', 박스: '' },
  /* 주소를 넣으면 메뉴와 아래쪽에 나타납니다. 예: 'https://www.youtube.com/@이름' */
  유튜브: '', 인스타그램: '', 블로그: '', 카카오톡: '',
  /* 다큐 영상 번호. 유튜브 주소에서 v= 뒤의 글자입니다. 예: 'dQw4w9WgXcQ' */
  다큐영상: '',
  /* 쇼츠 주소. 유튜브에 올린 뒤 번호와 제목을 적으면 '고흥' 칸에 나타납니다. 예: [['abc123', '유자 고르는 법']] */
  쇼츠: [],
  /* 달마다 거두는 것. 농장 사정에 맞게 고치세요. */
  제철: { 1: '김, 미역', 2: '김, 미역', 3: '미역', 4: '미역, 햇양파', 5: '마늘, 양파', 6: '마늘, 양파, 비파', 7: '복숭아, 마늘', 8: '복숭아', 9: '배, 복숭아, 석류', 10: '배, 사과, 석류, 찹쌀', 11: '유자, 사과, 찹쌀', 12: '유자, 김' },
  /* 돌려 보는 여행지. [사진 파일 이름, 이름, 동네, 한 줄]. 직접 찍은 사진(webp)을 올리고 줄을 더하면 됩니다. */
  여행지: [
    ['k-sunrise', '남열해돋이해수욕장', '영남면', '앞을 막는 섬이 없어 바다에서 바로 해가 뜹니다'],
    ['film-tower', '고흥우주발사전망대', '영남면', '손그림. 유자차 한 잔 하던 그 전망대입니다'],
    ['k-cape', '전망대가 선 곶', '영남면', '초록 곶 아래로 바다가 돌아 나갑니다'],
    ['k-beach', '남열의 여름', '영남면', '백사장 700m, 뒤로는 곰솔 숲'],
    ['film-map', '남열 바닷가', '영남면', '손그림. 전망대에서 내려오면 닿는 모래사장입니다'],
    ['k-tower', '하늘에서 본 전망대', '영남면', '맨 위층 바닥이 천천히 돌아 바다를 한 바퀴 봅니다']
  ],
  /* 카페24가 넣어 둔 연습용 상품. 이 말로 시작하는 상품은 첫 화면과 목록에서 감춥니다. 연습용 상품을 지우면 비워도 됩니다. */
  감출상품: ['프레시보', '프레시델리', '유지니', '라핀아트', '노스티아', '올리비아', '프레시모어'],
  /* 모델 민 사진 아래에 적는 말 */
  모델표시: 'AI 모델'
};

var me = D.currentScript, base = me ? me.src.replace(/[^\/]*(\?.*)?$/, '') : '/web/upload/minfarm/';
var ver = '?v=7';
var MF = W.MF = { base: base, set: SET, vids: {} };
var H = D.documentElement, P = location.pathname.replace(/\/{2,}/g, '/');
var PV = (P.match(/^(\/shop\d+)?\/skin-[^\/]+/) || [''])[0]; if (PV) P = P.slice(PV.length) || '/'; /* 관리자 미리보기 주소에서도 똑같이 */
var PG = /^\/(index\.html)?$/.test(P) && (location.search.match(/[?&]p=(\w+)/) || [])[1];
H.className += ' mf' + (PG ? ' mf-story' : '');
function css(h) { var l = D.createElement('link'); l.rel = 'stylesheet'; l.href = h; (D.head || H).appendChild(l); return l; }
MF.page = PG;
css('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css');
css('https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&display=swap');
if (!D.querySelector('link[href*="mf.css"]')) css(base + 'mf.css' + ver);
H.style.setProperty('--ai', '"' + SET.모델표시 + '"');
['truck', 'table', 'write'].forEach(function (x) { H.style.setProperty('--p-' + x, 'url("' + base + x + '.webp")'); });
MF.js = function (f, cb) { var s = D.createElement('script'); s.src = base + f + ver; s.async = false; if (cb) s.onload = cb; D.body.appendChild(s); };
MF.v = function (k, b64) { /* 첫 화면 영상 */
  var b = atob(b64), n = b.length, a = new Uint8Array(n); while (n--) a[n] = b.charCodeAt(n);
  var v = D.getElementById('mf-hv'); if (v) { v.src = URL.createObjectURL(new Blob([a], { type: 'video/mp4' })); if (!MF.calm) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
};
try { MF.calm = W.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
var I = MF.ico = {
  play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
  pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg>',
  bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14v13H5zM9 8V6a3 3 0 016 0v2"/></svg>',
  find: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>',
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 7h18M3 17h18"/></svg>',
  close: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'
};
var img = MF.img = function (f, alt, cls, eager) { return '<img src="' + base + f + '.webp" alt="' + (alt || '') + '"' + (cls ? ' class="' + cls + '"' : '') + (eager ? '' : ' loading="lazy"') + ' decoding="async">'; };
/* 민 사진: 아래쪽에 표시가 붙습니다 */
MF.ai = function (f, alt, cls) { if (/^p-/.test(f)) return '<span class="mf-ph ' + (cls || '') + '">' + img(f, alt) + '</span>'; return '<span class="mf-ai ' + (cls || '') + '">' + img(f, alt) + '</span>'; };
function first(sel) { return D.querySelector(sel); }
function all(sel, r) { return Array.prototype.slice.call((r || D).querySelectorAll(sel)); }
MF.which = function (t) { /* 상품 이름에서 무엇인지 알아냅니다. '배송', '김밥' 같은 말에는 걸리지 않습니다 */
  t = t || ''; return Object.keys(MF.items).filter(function (k) { return k.length > 1 ? t.indexOf(k) >= 0 : new RegExp('(^|[^가-힣])(고흥|신고|나주|햇|꿀|돌|곱창|재래|파래|구운|조미|마른)*' + k + '(?![가-힣])').test(t); })[0];
};
MF.go = function (name) { /* 상품 이름 → 주소 */
  var c = SET.분류[name]; if (c) return '/product/list.html?cate_no=' + c;
  return '/product/search.html?keyword=' + encodeURIComponent(name);
};
MF.shop = function () {
  if (SET.분류.전체) return '/product/list.html?cate_no=' + SET.분류.전체;
  var a = first('#header a[href*="cate_no="], #category a[href*="cate_no="], .xans-layout-category a[href*="cate_no="], #sidebar a[href*="cate_no="]');
  return a ? a.getAttribute('href') : '/product/list.html';
};
var S = MF.story = function (p) { return '/index.html?p=' + p; };

/* ── 위 메뉴 ── */
function header() {
  if (first('.mfh')) return;
  var nav = [['일상', S('day')], ['고흥', S('goheung')], ['먹거리', MF.shop(), 'data-shop'], ['계절 박스', S('box')], ['민앤팜', S('about')]];
  var q = PG ? S(PG) : P + location.search, li = nav.map(function (n) { return '<a href="' + n[1] + '" ' + (n[2] || '') + (q === n[1] ? ' aria-current="page"' : '') + '>' + n[0] + '</a>'; }).join('');
  var h = D.createElement('header'); h.className = 'mfh';
  h.innerHTML = '<a class="mf-skip" href="#contents">본문 바로가기</a><button type="button" class="mfh-m" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mf-draw">' + I.menu + '</button>' +
    '<nav class="mfh-n" aria-label="주요 메뉴">' + li + '</nav><a class="mfh-l" href="/" aria-label="민앤팜 처음으로">MIN&amp;FARM</a>' +
    '<div class="mfh-r"><button type="button" class="mfh-s" aria-label="찾기" aria-expanded="false" aria-controls="mf-find">' + I.find + '</button><a href="/myshop/index.html" class="mfh-u" aria-label="내 곳간">' + I.user + '</a>' +
    '<a href="/order/basket.html" class="mfh-b" aria-label="장바구니">' + I.bag + '<span class="mfh-c EC-Layout-Basket-count"></span></a></div>' +
    '<form id="mf-find" class="mfh-f" action="/product/search.html" method="get" role="search" hidden><label for="mf-q">무엇을 찾으세요</label><input id="mf-q" name="keyword" type="search" autocomplete="off" placeholder="유자, 김, 한우"><button type="submit">찾기</button></form>';
  var d = D.createElement('div'); d.id = 'mf-draw'; d.className = 'mfd'; d.hidden = true;
  d.innerHTML = '<nav aria-label="전체 메뉴">' + li + '</nav><div class="mfd-s"><a href="/myshop/index.html">내 곳간</a><a href="/myshop/order/list.html">주문조회</a><a href="/board/index.html">고객센터</a></div>';
  D.body.insertBefore(d, D.body.firstChild); D.body.insertBefore(h, D.body.firstChild);
  var mb = h.querySelector('.mfh-m'), sb = h.querySelector('.mfh-s'), f = h.querySelector('.mfh-f');
  function menu(on) { d.hidden = !on; mb.setAttribute('aria-expanded', on); mb.setAttribute('aria-label', on ? '메뉴 닫기' : '메뉴 열기'); mb.innerHTML = on ? I.close : I.menu; H.classList.toggle('mf-lock', on); if (on) find(false); }
  function find(on) { f.hidden = !on; sb.setAttribute('aria-expanded', on); if (on) { menu(false); f.querySelector('input').focus(); } }
  mb.onclick = function () { menu(d.hidden); }; sb.onclick = function () { find(f.hidden); };
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!d.hidden) { menu(false); mb.focus(); } if (!f.hidden) { find(false); sb.focus(); } } });
  var n = 0; (function count() { /* 장바구니 숫자는 카페24가 채운 값을 따라갑니다 */
    var o = all('.EC-Layout-Basket-count, .xans-layout-orderbasketcount .count').filter(function (x) { return !h.contains(x) && /\d/.test(x.textContent); })[0], c = h.querySelector('.mfh-c');
    var t = (o ? o.textContent : c.textContent).replace(/\D/g, ''); if (c.textContent !== t) c.textContent = t; c.hidden = !t || t === '0'; if (n++ < 8) setTimeout(count, 700);
  })();
}

/* ── 아래쪽: 사업자 정보는 카페24에 등록한 내용이 그대로 나옵니다 ── */
function footer() {
  if (first('.mff')) return;
  var sns = [['유튜브', SET.유튜브], ['인스타그램', SET.인스타그램], ['블로그', SET.블로그], ['카카오톡 문의', SET.카카오톡]].filter(function (x) { return x[1]; });
  function col(t, a) { return '<div><h2>' + t + '</h2>' + a.map(function (x) { return '<a href="' + x[1] + '"' + (/^http/.test(x[1]) ? ' target="_blank" rel="noopener"' : '') + (x[2] || '') + '>' + x[0] + '</a>'; }).join('') + '</div>'; }
  var f = D.createElement('div'); f.className = 'mff';
  f.innerHTML = '<p class="mff-l">MIN&amp;FARM</p>' + col('먹거리', [['스토어', MF.shop(), ' data-shop'], ['계절 박스', S('box')], ['한우', MF.go('한우')]]) +
    col('이야기', [['농부의 하루', S('day')], ['고흥 칼럼', S('goheung')], ['남열 해변', S('travel')], ['유자청 담그기', S('recipe')]]) +
    col('민앤팜', [['소개', S('about')], ['내 곳간', '/myshop/index.html'], ['주문조회', '/myshop/order/list.html']]) + (sns.length ? col('밖에서', sns) : '');
  var o = first('#footer'); if (o) o.parentNode.insertBefore(f, o); else D.body.appendChild(f);
  var c = D.createElement('p'); c.className = 'mff-c'; c.innerHTML = '모델 민은 AI로 만들었습니다. 손그림은 한국관광공사 사진을 바탕으로 그렸습니다. 원본 사진 ⓒ한국관광콘텐츠랩 (공공누리 제1유형)';
  if (o) o.parentNode.insertBefore(c, o.nextSibling); else D.body.appendChild(c);
}

/* ── 쇼핑 화면 ── */
function before(html, cls) { var c = first('#contents') || first('#container') || D.body, d = D.createElement('div'); d.className = cls; d.innerHTML = html; c.insertBefore(d, c.firstChild); if (cls !== 'mfl') { var t = first('#contents .titleArea'); if (t) t.style.setProperty('display', 'none', 'important'); } return d; }
function title() { var t = first('#contents .titleArea h2, #contents .titleArea h1'); return t && t.textContent.trim(); }
var PP = P.replace(/^\/shop\d+(?=\/)/, '');
function on(re) { return re.test(PP); } /* 주소는 꼭 맨 앞부터 맞춥니다: /board/product/list.html 은 상품 목록이 아닙니다 */

function list() {
  var q = ''; try { q = decodeURIComponent((location.search.match(/[?&]keyword=([^&]*)/) || [])[1] || '').replace(/\+/g, ' '); } catch (e) {}
  var t = title() || '먹거리', item = MF.which(q) || MF.which(t), X = MF.items[item];
  H.classList.add('mf-list');
  before('<div class="mfl-h">' + img(X && X.cut ? 'x-' + X.i : 'hero-field', X && X.cut ? '자른 ' + item : '안개 낀 유자밭의 아침', '', 1) + '<div><h1>' + (item || (t === '먹거리' || t.length > 14 || t.length < 2 ? '고흥의 먹거리' : t)) + '</h1><p>' + (X ? X.s : '농부가 직접 고른 것만 보냅니다.') + '</p></div></div>' +
    '<nav class="mfl-n" aria-label="먹거리 종류"><a href="' + MF.shop() + '" data-shop>전체</a>' + MF.order().map(function (k) { return '<a href="' + MF.go(k) + '"' + (item === k ? ' aria-current="page"' : '') + '>' + k + '</a>'; }).join('') + '</nav>', 'mfl');
  MF.empty = function () { /* 진열한 상품이 아직 없을 때 */
    if (all('#contents .prdList > li').length) return;
    H.classList.add('mf-none'); var d = D.createElement('div'); d.className = 'mfl-0';
    d.innerHTML = '<h2>' + (item ? item + ', 준비하고 있습니다' : q ? '찾으시는 것이 아직 없습니다' : MF.month + '월, 지금 제철부터') + '</h2>' + (X && X.cut ? '<p><a class="mf-btn k" href="' + S('item&k=' + X.i) + '">' + item + ' 미리 보기' + I.arrow + '</a></p>' : '') + MF.six(item); first('#contents').appendChild(d);
  };
}
/* 지금 달에 나는 것부터 가까운 순서로. 위쪽 '제철' 표를 따릅니다 */
MF.month = new Date().getMonth() + 1;
MF.wait = function (k) { for (var n = 0; n < 12; n++) { var m = (MF.month - 1 + n) % 12 + 1; if ((SET.제철[m] || '').split(',').some(function (t) { return MF.which(t.trim()) === k; })) return n; } return 99; };
MF.order = function () { return Object.keys(MF.items).map(function (k, i) { return [MF.wait(k), i, k]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (a) { return a[2]; }); };
MF.six = function (no, cut) { return '<div class="mfl-6">' + MF.order().filter(function (k) { return k !== no && MF.wait(k) < 99 && (!cut || MF.items[k].cut); }).slice(0, 6).map(function (k) { var X = MF.items[k], n = MF.wait(k); return '<a href="' + S('item&k=' + X.i) + '">' + (X.cut ? '<span class="mf-ph">' + img('f-' + X.i, k) + '</span>' : MF.ai(X.me, k)) + '<h3>' + k + '</h3><p' + (n ? '>' + (X.when || (MF.month - 1 + n) % 12 + 1 + '월부터') : ' class="now">지금 제철') + '</p></a>'; }).join('') + '</div>'; };
MF.goods = function (k) { /* 상품 이야기. 상세 화면과 미리 보기가 같이 씁니다 */
  var X = MF.items[k], s = D.createElement('section'); s.className = 'mfp' + (X.cut ? ' mfq' : ''); s.setAttribute('aria-label', k + ' 이야기');
  s.innerHTML = (X.cut ? '<div class="mfq-h">' + img('x-' + X.i, '자른 ' + k) + '<div><h2>' + X.h + '</h2><p>' + X.s + '</p></div></div><dl class="mfq-s">' + X.fact.map(function (a) { return '<div><dt>' + a[0] + '</dt><dd>' + a[1] + '</dd></div>'; }).join('') + '</dl>'
    : '<div class="mfp-t">' + img(X.scene, '', X.wide ? 'w' : '') + '<h2>' + X.h + '</h2><p>' + X.s + '</p></div>') + '<div class="mfp-w"></div>' +
    '<div class="mfp-m">' + MF.ai(X.me, k + ' 소개하는 모델 민') + '<div><h3>' + X.tip[0] + '</h3><p>' + X.tip[1] + '</p>' + (X.link ? '<a href="' + X.link[1] + '" class="mf-btn">' + X.link[0] + I.arrow + '</a>' : '') + '</div></div>' +
    (X.cut ? '<div class="mfq-o">' + img('o-' + X.i, '상자에 담긴 ' + k) + '<div><h3>' + X.box[0] + '</h3><p>' + X.box[1] + '</p></div></div>' : '') +
    '<h3 class="mfp-k">알아 두실 것</h3><dl>' + X.know.map(function (a) { return '<div><dt>' + a[0] + '</dt><dd>' + a[1] + '</dd></div>'; }).join('') + '</dl>' + (X.warn ? '<p class="mfp-x"><strong>꼭 지켜 주세요.</strong> ' + X.warn + '</p>' : '') +
    (X.cut ? '<p class="mfq-n">사진은 AI로 만든 예시입니다. 받으시는 상품과 모양, 크기가 다를 수 있습니다.</p>' : '') +
    '<h3 class="mfp-k">곳간에 더 있는 것</h3><div class="mfp-r">' + MF.order().filter(function (x) { return x !== k; }).map(function (x) { return '<a href="' + MF.go(x) + '">' + img('i-' + MF.items[x].i, '') + x + '</a>'; }).join('') + '</div>';
  MF.widget(s.querySelector('.mfp-w'), X.w); return s;
};
function detail() {
  H.classList.add('mf-detail');
  var n = first('.infoArea h1, .infoArea h2, .headingArea h1, .headingArea h2'), k = MF.which(n ? n.textContent : D.title), X = MF.items[k], area = first('.infoArea');
  if (area) {
    if (n && X) { var p = D.createElement('p'); p.className = 'mfi-s'; p.textContent = X.s; n.parentNode.appendChild(p); }
    all('.xans-product-detaildesign tr', area).forEach(function (tr) { /* 가격은 크게, 배송은 한 줄로 */
      var t = tr.querySelector('th'), v = tr.querySelector('td'); t = t ? t.textContent.replace(/\s/g, '') : ''; v = v ? v.textContent.trim() : '';
      tr.classList.add(/^할인판매가|^최적할인/.test(t) ? 'mfi-sale' : /^판매가/.test(t) ? 'mfi-price' : /소비자가|정가/.test(t) ? 'mfi-old' : /^상품명|국내.해외/.test(t) || !v ? 'mfi-no' : 'mfi-row');
    });
    if (!all('.xans-product-option select, .ec-product-button, .ec-product-radio', area).length) area.classList.add('mfi-1');
    all('.guideArea .info', area).forEach(function (g) { var c = g.cloneNode(true); all('.displaynone', c).forEach(function (x) { x.remove(); }); if (/^\(?최소주문수량1개이상\)?$/.test(c.textContent.replace(/\s/g, ''))) g.style.display = 'none'; });
    var act = first('.productAction'), bar = first('#orderFixArea');
    if (act && bar) { if (W.IntersectionObserver) new IntersectionObserver(function (e) { H.classList.toggle('mf-bar', !e[0].isIntersecting); }).observe(act); else H.classList.add('mf-bar'); }
  }
  var box = first('.xans-product-additional'), at = first('#prdDetail');
  if (X) { var s = MF.goods(k); if (at) at.insertBefore(s, at.firstChild); else (first('.xans-product-detail') || first('#contents')).appendChild(s); }
  if (!box || !at) return;
  /* 배송·교환 안내: 적어 둔 것만 보이고, 배송만 펼쳐 둡니다 */
  all('#prdInfo .ec-base-fold').forEach(function (f) {
    var h = f.querySelector('h2, h3'), c = f.querySelector('.contents'), t = h ? h.textContent.trim() : ''; if (!h || !c) return;
    all('.delivery li', c).forEach(function (li) { var m = li.textContent.split(':'), v = m.slice(1).join(':').trim(); if (!v) { li.remove(); return; } var ht = li.innerHTML; li.innerHTML = '<b>' + m[0].trim() + '</b><span>' + ht.slice(ht.indexOf(':') + 1) + '</span>'; });
    if (!c.textContent.trim() && !c.querySelector('img')) { f.style.display = 'none'; return; }
    h.textContent = KO[t] || t; if (/DELIVERY|배송/.test(t)) f.classList.add('mf-first', 'selected'); else f.classList.remove('selected');
    h.parentNode.setAttribute('tabindex', '0'); h.parentNode.setAttribute('role', 'button'); h.parentNode.addEventListener('keydown', function (e) { if (e.key === 'Enter') this.click(); });
  });
  function board(id, name, go, none, pic) {
    var b = first(id); if (!b) return 0; var in0 = b.querySelector('.board_title'); if (!in0 || (in0.parentNode.classList.contains('displaynone'))) { b.classList.add('mf-off'); return 0; }
    var h = in0.querySelector('h2'); if (h) h.textContent = name; all('a', in0).forEach(function (a) { var t = a.textContent.trim(); if (t === 'LIST') a.textContent = '전체 보기'; if (t === 'WRITE') a.textContent = go; });
    if (!all('tbody tr', b).length) { b.classList.add('mf-none0'); var e = D.createElement('div'); e.className = 'mfe'; e.innerHTML = MF.ai(pic, '모델 민') + '<p>' + none + '</p>'; in0.parentNode.insertBefore(e, in0.nextSibling); }
    return 1;
  }
  var num = function (h) { var a = first('.xans-product-additional a[href="' + h + '"] span'); a = a ? a.textContent.replace(/\D/g, '') : ''; return a && a !== '0' ? ' <i>' + a + '</i>' : ''; };
  var r = board('#prdReview', '후기', '후기 쓰기', '아직 후기가 없습니다.<br>드셔 보신 이야기를 들려주세요.', 't-ok'), q = board('#prdQnA', '문의', '문의하기', '궁금한 것을 남겨 주시면<br>농부가 답해 드립니다.', 't-think');
  var info = first('#prdInfo'); if (info) { var h2 = D.createElement('h2'); h2.className = 'mfh2'; h2.textContent = '배송과 교환'; info.insertBefore(h2, info.firstChild); }
  var tabs = [['prdDetail', X ? '이야기' : '상세'], info && ['prdInfo', '배송·교환'], r && ['prdReview', '후기' + num('#prdReview')], q && ['prdQnA', '문의' + num('#prdQnA')]].filter(Boolean);
  var nav = D.createElement('nav'); nav.className = 'mfn'; nav.setAttribute('aria-label', '상품 안내'); nav.innerHTML = tabs.map(function (t) { return '<a href="#' + t[0] + '">' + t[1] + '</a>'; }).join('');
  box.insertBefore(nav, at); H.classList.add('mf-det2');
  var mark = function () { var y = nav.getBoundingClientRect().bottom + 40, c = tabs[0][0]; tabs.forEach(function (t) { var e = D.getElementById(t[0]); if (e && e.getBoundingClientRect().top <= y) c = t[0]; }); all('a', nav).forEach(function (a) { if (a.hash === '#' + c) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); };
  mark(); W.addEventListener('scroll', mark, { passive: true });
  all('.xans-product-relation').forEach(function (x) { if (!x.querySelector('.prdList li img')) x.style.display = 'none'; var t = x.querySelector('.relation_title'); if (t) t.textContent = '같이 담으면 좋은 것'; });
}
/* 고객센터 첫 화면 */
function help() {
  H.classList.add('mf-help');
  var f = first('#footer'), tel = ((f ? f.textContent : '').match(/0\d{1,2}-\d{3,4}-\d{4}/) || [''])[0], url = {};
  all('.boardMain .board, .boardMain [class*="xans-board"]').forEach(function (b) { var h = b.querySelector('h3'), a = b.querySelector('a[href*="list.html"]'), t = h ? h.textContent.trim() : ''; if (!t) return; if (a) url[t] = a.getAttribute('href'); if (!b.querySelector('tbody a')) b.classList.add('mf-off'); all('td', b).forEach(function (d) { var m = d.textContent.trim().match(/^(\d{4})-(\d\d)-(\d\d) \d\d:\d\d(:\d\d)?$/); if (m) d.textContent = m[1] + '.' + m[2] + '.' + m[3]; }); });
  var g = function (re) { return Object.keys(url).filter(function (k) { return re.test(k); }).map(function (k) { return url[k]; })[0]; };
  var li = [['주문한 것이 어디쯤인가요', '주문조회', '/myshop/order/list.html'], ['상품이 궁금해요', '상품 문의', g(/Q&A|문의/)], ['자주 묻는 것부터 볼게요', '자주 묻는 것', g(/FAQ|이용안내/)], ['주문과 배송은 어떻게 하나요', '이용안내', '/shopinfo/guide.html']].filter(function (x) { return x[2]; });
  before('<div class="mfg"><div><h1>무엇을<br>도와드릴까요</h1><p>글로 남기셔도 되고, 전화로 바로 물어보셔도 됩니다.</p>' + (tel ? '<a class="mf-btn k" href="tel:' + tel + '">' + tel + '</a>' : '') + '</div>' + MF.ai('t-ok', '엄지를 든 모델 민') + '</div><nav class="mfg-n" aria-label="도움말">' + li.map(function (x) { return '<a href="' + x[2] + '"><span>' + x[0] + '</span><b>' + x[1] + I.arrow + '</b></a>'; }).join('') + '</nav>', 'mfk0');
}
/* 목록의 날짜는 하루까지만 */
function days() { all('#contents .ec-base-table td').forEach(function (d) { if (d.children.length) return; var m = d.textContent.trim().match(/^(\d{4})-(\d\d)-(\d\d) \d\d:\d\d(:\d\d)?$/); if (m) d.textContent = m[1] + '.' + m[2] + '.' + m[3]; }); }
/* 장바구니: 해외배송을 쓰지 않으면 그 칸을 감추고, 비었을 때 고를 것을 보여 줍니다 */
function cart() {
  H.classList.add('mf-cart'); if (!all('.xans-order-basketpackage .ec-base-prdInfo').length) { H.classList.add('mf-cart0'); before('<p class="mfl-e">상자가 비어 있습니다</p><h1>' + MF.month + '월,<br>지금 제철부터</h1>' + MF.six(), 'mfl-0'); return; }
  before(img('table', '고흥에서 난 것이 놓인 긴 상') + '<h1>상자에 담은 것</h1><p>빠진 것이 없는지 한 번 더 봐 주세요.</p>', 'mfk');
  var tb = first('.xans-order-tabinfo'); if (tb && all('a', tb).some(function (a) { return /해외배송상품\s*\(0\)/.test(a.textContent); })) tb.classList.add('mf-off');
  if (!tb || tb.classList.contains('mf-off')) all('#contents .ec-base-help li').forEach(function (l) { if (/해외배송/.test(l.textContent)) l.style.display = 'none'; });
  all('.xans-order-basketpackage a').forEach(function (a) { if (/견적서|해외장바구니/.test(a.textContent)) a.classList.add('mf-off'); });
}
/* 누르면 바뀌는 그림(tabs)과 계산(calc) */
MF.widget = function (el, w) {
  if (!w) { el.remove(); return; }
  var id = 'w' + Math.random().toString(36).slice(2, 7);
  if (w.t) {
    var pic = w.t[0][2];
    el.innerHTML = '<h3>' + w.q + '</h3><div class="mfw' + (pic ? ' p' : '') + '">' + (pic ? '<div class="mfw-i"></div>' : '') + '<div><div class="mfw-b" role="group" aria-label="' + w.q + '">' + w.t.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + (w.n ? (i + 1) + '. ' : '') + x[0] + '</button>'; }).join('') + '</div><p id="' + id + '" aria-live="polite"></p></div></div>';
    var set = function (i) { all('button', el).forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); el.querySelector('#' + id).textContent = w.t[i][1]; if (pic) el.querySelector('.mfw-i').innerHTML = img(w.t[i][2], w.t[i][0]); };
    el.onclick = function (e) { var b = e.target.closest('button'); if (b) set(+b.dataset.i); }; set(0);
  } else {
    el.innerHTML = '<h3><label for="' + id + '">' + w.q + '</label></h3><div class="mfw-c"><input type="range" id="' + id + '" min="' + w.r[0] + '" max="' + w.r[1] + '" value="' + w.r[2] + '"><output for="' + id + '" aria-live="polite"></output></div>';
    var r = el.querySelector('input'), o = el.querySelector('output'), up = function () { o.innerHTML = w.f(+r.value); r.setAttribute('aria-valuetext', o.textContent); }; r.oninput = up; up();
  }
};
MF.items = {
  복숭아: { i: 'peach', cut: 1, me: 'n-peach', when: '보통 7~9월', h: '손대면<br>자국이 남는 것', s: '그래서 살살 다룹니다.', fact: [['제철', '보통 7~9월'], ['먹기 좋을 때', '향이 진해지고 꼭지 쪽이 살짝 말랑할 때'], ['두는 곳', '서늘한 실온. 먹기 한 시간 전에만 냉장고']],
    tip: ['차게 두는 건 한 시간만', '냉장고에 오래 두면 단맛이 줄고 살이 질겨집니다. 먹기 한 시간쯤 전에 넣어 두세요.'],
    w: { q: '지금 어떤 상태인가요', t: [['아직 단단해요', '신문지에 하나씩 싸서 바람 통하는 실온에 하루 이틀 두세요. 겹쳐 쌓지 않습니다.'], ['향이 올라와요', '가장 좋을 때입니다. 한 시간만 차게 했다가 바로 드세요.'], ['많이 물러졌어요', '껍질과 씨를 빼고 썰어 얼리세요. 우유나 요거트와 갈면 좋습니다.']] },
    box: ['받으시면 먼저 꺼내 주세요', '상자에 둔 채로 두면 눌린 쪽부터 무릅니다. 하나씩 꺼내 겹치지 않게 놓아 주세요.'], know: [['고르기', '꼭지 쪽까지 색이 고르게 돌고 향이 나는 것이 좋습니다. 눌러 보지 말고 향으로 고르세요.'], ['씻기', '흐르는 물에 솜털을 살살 문질러 씻습니다.']], warn: '복숭아 알레르기가 있으면 드시지 마세요. 솜털이 닿아 가려우면 물로 씻어 내세요.' },
  마늘: { i: 'garlic', cut: 1, me: 'n-garlic', when: '보통 5~6월 수확', h: '걸어 두면<br>든든한 것', s: '한 접은 백 통입니다.', fact: [['거두는 때', '보통 5~6월'], ['고르기', '단단하고 쪽이 또렷한 것'], ['두는 곳', '바람 통하는 그늘에 걸어서']],
    tip: ['통마늘은 바람 통하는 그늘에', '비닐에 담아 두면 습기가 찹니다. 망에 넣어 걸어 두는 쪽이 오래갑니다.'],
    w: { q: '어디에 두실래요', t: [['베란다', '바람이 통하는 그늘에 걸어 두세요. 비닐에 넣어 두면 금방 싹이 나고 무릅니다.'], ['냉장고', '깐 마늘은 물기를 닦고, 키친타월을 깐 밀폐 용기에 담으세요. 타월이 젖으면 갈아 줍니다.'], ['냉동실', '다져서 봉투에 얇게 펴 얼리세요. 반쯤 얼었을 때 젓가락으로 금을 그어 두면 톡톡 떼어 씁니다.']] },
    box: ['받으시면 상자는 열어 두세요', '닫힌 상자 안은 습기가 찹니다. 망이나 바구니로 옮겨 바람을 쐬어 주세요.'], know: [['쉽게 까기', '쪽을 떼어 미지근한 물에 잠깐 담갔다가 까면 껍질이 잘 벗겨집니다.'], ['싹이 나면', '싹을 떼고 드셔도 됩니다. 향은 조금 약해집니다.']], warn: '기름에 담근 생마늘은 실온에 두지 마세요. 식중독 위험이 있어 냉장하고 빨리 드셔야 합니다.' },
  배: { i: 'pear', cut: 1, me: 'n-pear', when: '보통 9~10월', h: '한 입에<br>물이 가득', s: '두 손으로 받쳐 들어야 하는 크기입니다.', fact: [['제철', '보통 9~10월'], ['고르기', '묵직하고 껍질이 맑은 황갈색인 것'], ['두는 곳', '하나씩 종이에 싸서 냉장고']],
    tip: ['사과와는 따로 두세요', '사과에서 나오는 에틸렌이 배를 빨리 무르게 합니다. 칸을 나눠 두는 것이 좋습니다.'],
    w: { q: '배 한 개로 무엇을 할까요', t: [['그냥 먹기', '껍질 가까운 쪽이 답니다. 껍질은 얇게 깎고, 씨 둘레는 넉넉히 도려내세요.'], ['고기 재우기', '갈아서 양념에 넣으면 고기가 부드러워집니다. 오래 두면 흐물거리니 반나절을 넘기지 마세요.'], ['배숙', '윗부분을 뚜껑처럼 자르고 속을 파낸 뒤 생강 한 쪽과 꿀을 넣어 푹 찝니다.']] },
    box: ['하나씩 다시 싸 두세요', '받은 뒤 종이나 키친타월로 하나씩 싸서 냉장고 채소 칸에 넣으면 오래갑니다.'], know: [['깎은 뒤', '설탕물이나 소금물에 잠깐 담그면 색이 덜 변합니다.'], ['남은 배', '갈아서 한 번 쓸 만큼씩 얼려 두면 불고기 할 때 편합니다.']], warn: '배숙에 넣는 꿀은 돌이 지나지 않은 아기에게 먹이지 마세요.' },
  양파: { i: 'onion', cut: 1, me: 'n-onion', when: '보통 4~6월 수확', h: '껍질을 벗기면<br>매번 처음', s: '국에도 볶음에도 먼저 들어갑니다.', fact: [['거두는 때', '보통 4~6월'], ['고르기', '껍질이 바싹 마르고 목이 단단한 것'], ['두는 곳', '망에 넣어 바람 통하는 그늘']],
    tip: ['감자와는 따로 두세요', '같이 두면 서로 빨리 상합니다. 양파는 망에 넣어 걸어 두는 것이 가장 좋습니다.'],
    w: { q: '눈물 덜 나게 써는 법', n: 1, t: [['차게 하기', '썰기 전에 냉장고에 30분쯤 넣어 두면 매운 기운이 덜 날립니다.'], ['잘 드는 칼', '무딘 칼은 양파를 으깨서 더 맵습니다. 칼을 갈고 단번에 써세요.'], ['뿌리는 마지막에', '뿌리 쪽을 남겨 두고 썰다가 맨 끝에 잘라 내세요.']] },
    box: ['상자째 두지 마세요', '아래쪽부터 눌리고 습기가 찹니다. 망이나 바구니에 나눠 담아 주세요.'], know: [['자른 뒤', '랩으로 싸서 냉장고에 두고 며칠 안에 드세요.'], ['매울 때', '썰어서 찬물에 10분쯤 담그면 부드러워집니다.'], ['달게 볶기', '약한 불에서 갈색이 될 때까지 천천히 저으면 단맛이 진해집니다.']] },
  사과: { i: 'apple', cut: 1, me: 'n-apple', when: '보통 9~11월', h: '깨무는<br>소리까지', s: '아침에 하나, 가방에 하나.', fact: [['제철', '보통 9~11월'], ['고르기', '묵직하고 꼭지가 마르지 않은 것'], ['두는 곳', '봉지에 담아 냉장고, 다른 과일과 따로']],
    tip: ['혼자 두면 다 좋습니다', '사과는 에틸렌을 많이 내보냅니다. 봉지에 담아 묶어 두면 옆에 있는 과일이 덜 무릅니다.'],
    w: { q: '오늘은 어떻게 드실래요', t: [['깎아 두기', '물 한 컵에 소금 한 꼬집을 풀어 1분만 담갔다 건지세요. 색이 덜 변합니다.'], ['굽기', '씨를 도려낸 자리에 버터와 계피를 조금 넣고, 180도에서 30분쯤 말랑해질 때까지 굽습니다.'], ['잼', '껍질 벗긴 사과 무게의 절반만큼 설탕을 넣고 약한 불에서 저어 줍니다. 레몬즙은 마지막에 넣습니다.']] },
    box: ['상한 것부터 골라내세요', '하나가 무르면 옆으로 번집니다. 받으시면 한 번씩 돌려 보고 넣어 주세요.'], know: [['껍질째', '흐르는 물에 문질러 씻으면 껍질째 드셔도 됩니다.'], ['겉이 미끌하면', '사과가 스스로 내는 왁스 성분일 수 있습니다. 씻어서 드시면 됩니다.']], warn: '씨는 먹지 말고 버려 주세요.' },
  비파: { i: 'loquat', cut: 1, me: 'n-loquat', when: '보통 6월', h: '남쪽에서만<br>잠깐', s: '겨울에 꽃이 피고 초여름에 익습니다.', fact: [['제철', '보통 6월'], ['맛', '살구처럼 새콤하고 달콤합니다'], ['두는 곳', '서늘한 실온에서 이틀, 사흘']],
    tip: ['껍질은 손으로 벗깁니다', '꼭지 반대쪽 배꼽에서 꼭지 쪽으로 당기면 바나나처럼 벗겨집니다. 칼이 필요 없습니다.'],
    w: { q: '비파 까는 법', n: 1, t: [['배꼽 떼기', '꼭지 반대쪽 별 모양을 손톱으로 떼어 냅니다.'], ['껍질 벗기기', '그 자리에서 꼭지 쪽으로 얇게 당겨 벗깁니다.'], ['씨 빼기', '반으로 갈라 크고 매끈한 씨를 빼내고, 안쪽 얇은 막도 걷어 냅니다.']] },
    box: ['오래 두지 마세요', '멍이 잘 드는 과일입니다. 받으시면 겹치지 않게 펴 놓고 며칠 안에 드세요.'], know: [['색이 변하면', '벗겨 두면 금방 갈색이 됩니다. 먹기 직전에 까세요.'], ['솜털', '흐르는 물에 살살 문지르면 떨어집니다.'], ['많을 때', '씨를 빼고 설탕에 졸여 두면 요거트에 얹어 먹기 좋습니다.']], warn: '씨는 먹거나 달여 드시지 마세요. 몸에 해로운 성분이 들어 있습니다.' },
  유자: { i: 'yuzu', me: 'c-yuja', scene: 'i-yuzu', h: '안개 걷힌 밭에서<br>오는 노란 것', s: '울퉁불퉁해도 향은 진합니다. 껍질째 다 씁니다.', tip: ['유자는 껍질째 씁니다', '향이 껍질에 모여 있습니다. 청도 차도 껍질을 얇게 썰어 함께 넣으세요.'], link: ['유자청 담그기', '/index.html?p=recipe'],
    w: { q: '유자가 얼마나 있으세요', r: [1, 10, 2], f: function (v) { var k = v * .5; return '유자 <b>' + (k < 1 ? '500g' : k + 'kg') + '</b>이면 설탕도 같은 무게, 500ml 병 <b>약 ' + Math.ceil(k * 1.6 / .5) + '개</b>'; } },
    know: [['고르기', '묵직하고 향이 진한 것이 좋습니다. 겉이 울퉁불퉁한 것은 괜찮습니다.'], ['보관', '하나씩 종이에 싸서 냉장고에 둡니다. 오래 두려면 껍질을 썰어 얼리세요.']] },
  석류: { i: 'pome', me: 'c-pome', scene: 'branch', h: '다 익으면<br>저절로 벌어집니다', s: '가을 햇볕을 다 먹고 나서야 속을 보여 줍니다.', tip: ['뒤집어서 두드리세요', '반으로 갈라 뒤집어 들고 숟가락으로 두드리면 알이 톡톡 떨어집니다.'],
    w: { q: '손 안 물들이고 까는 법', n: 1, t: [['꼭지 도려내기', '왕관처럼 생긴 쪽을 뚜껑 따듯 얕게 잘라 냅니다. 깊이 넣으면 알이 터집니다.', 'p1'], ['골 따라 칼집', '속에 보이는 흰 막을 따라 껍질에만 칼집을 냅니다.', 'p2'], ['꽃처럼 벌리기', '두 손으로 천천히 벌리면 칸칸이 갈라집니다. 물 담은 그릇 안에서 하면 튀지 않아요.', 'p3'], ['알 털어 내기', '뒤집어 껍질을 톡톡 두드리면 알이 떨어집니다. 흰 막은 물에 뜨니 걷어 내세요.', 'p4']] },
    know: [['고르기', '묵직하고 껍질이 팽팽한 것이 즙이 많습니다.'], ['보관', '통째로는 서늘한 곳이나 냉장고에, 알은 떼어 얼려도 좋습니다.']] },
  찹쌀: { i: 'rice', me: 'p-rice', scene: 'field', wide: 1, h: '한 솥 가득<br>찰진 가을', s: '밥에 한 줌만 섞어도 달라집니다.', tip: ['물은 적게 잡으세요', '찹쌀은 미리 불리고, 멥쌀밥보다 물을 적게 잡으면 질지 않습니다.'],
    w: { q: '무엇을 해 드실래요', t: [['찰밥', '찹쌀은 미리 불리고 팥은 따로 삶아 둡니다. 멥쌀밥보다 물을 적게 잡으세요. 팥 삶은 물로 지으면 색이 곱습니다.', 'd1'], ['인절미', '불린 찹쌀을 푹 쪄서 뜨거울 때 찧습니다. 손에 소금물을 묻히면 덜 붙어요. 콩고물은 먹기 직전에 묻힙니다.', 'd2'], ['약밥', '찐 찹쌀에 간장, 흑설탕, 참기름을 버무리고 밤과 대추를 넣어 한 번 더 찝니다. 식으면 네모나게 썹니다.', 'd3'], ['찹쌀죽', '불린 찹쌀을 거칠게 갈아 약한 불에서 천천히 저어 줍니다.', 'd4']] },
    know: [['보관', '밀폐 용기에 담아 서늘한 곳이나 냉장고에 둡니다.']] },
  김: { i: 'gim', me: 'c-gim', scene: 'racks', wide: 1, h: '바다를<br>한 장씩', s: '한 톳은 백 장입니다. 그림은 옛 방식으로 김을 말리는 풍경입니다.', tip: ['마른 김은 냉동실로', '봉지를 꼭 닫아 얼려 두세요. 쉽게 눅눅해지지 않고, 꺼내서 바로 구우면 됩니다.'],
    w: { q: '하루에 몇 장씩 드세요', r: [1, 20, 6], f: function (v) { return '하루 <b>' + v + '장</b>이면 한 톳으로 <b>' + Math.floor(100 / v) + '일</b>'; } },
    know: [['보관', '습기를 피해 밀봉하고, 오래 두려면 냉동실에 넣습니다.'], ['눅눅해지면', '마른 팬이나 약한 불에 살짝 구우면 다시 바삭해집니다.']] },
  미역: { i: 'miyeok', me: 'p-miyeok', scene: 'sea', h: '줄에 매달려<br>자란 것', s: '바닷속으로 자라서, 국그릇에서 다시 펴집니다.', tip: ['적다 싶게 불리세요', '물을 먹으면 열 배 안팎으로 늘어납니다. 양을 적게 잡고 시작하세요.'],
    w: { q: '몇 분이 드세요', r: [1, 8, 4], f: function (v) { return '<b>' + v + '명</b>이면 마른 미역 <b>' + v * 5 + 'g</b>쯤 불리세요'; } },
    know: [['불리기', '찬물에 담가 부드러워지면 여러 번 헹굽니다.'], ['보관', '마른 상태로 밀봉해 서늘하고 어두운 곳에 둡니다.'], ['어울리는 것', '한우 양지를 넣고 오래 끓이면 국물이 깊어집니다.']] },
  한우: { i: 'beef', me: 'hanwoo', scene: 'i-beef', h: '어느 부위로<br>드릴까요', s: '받은 날 드시는 게 가장 좋습니다.', tip: ['굽기 전에 물기부터', '키친타월로 겉의 물기를 닦고 구우세요. 겉이 노릇하게 잘 구워집니다.'],
    w: { q: '부위마다 이렇게 드세요', t: [['등심', '기름과 살이 고르게 섞여 굽는 향이 진합니다. 소금만으로 충분합니다.'], ['채끝', '결이 곧고 두툼하게 썰기 좋아 스테이크로 즐겨 드십니다.'], ['안심', '기름이 적고 부드럽습니다. 아이나 어르신 상에 어울립니다.'], ['양지', '오래 끓일수록 국물이 깊어집니다. 미역국에 넣어 보세요.'], ['불고기', '얇게 썰어 볶음이나 전골로 드세요. 양념은 재우기 직전에 하는 편이 좋습니다.']] },
    know: [['보관', '받으면 바로 냉장하고, 며칠 안에 못 드시면 한 번 먹을 만큼 나눠 얼립니다.'], ['녹일 때', '냉장고에서 천천히 녹이세요. 실온에 오래 두지 않습니다.']] }
};
/* 기본 디자인의 영어 단추를 우리말로 */
var KO = { 'BUY IT NOW': '바로 구매', CART: '장바구니', 'WISH LIST': '관심상품', 'SOLD OUT': '품절', 'TOTAL': '합계', '(QUANTITY)': '(수량)', REVIEW: '상품후기', 'Q&A': '상품문의', LIST: '목록', WRITE: '쓰기', 'PAYMENT INFO': '결제 안내', 'DELIVERY INFO': '배송 안내', 'EXCHANGE INFO': '교환 및 반품 안내', 'SERVICE INFO': '서비스 문의', EVENT: '이벤트', 'REGULAR DELIVERY': '정기배송' };
function ko() { var c = first('#contents'); if (!c || first('#mf-home')) return; var w = D.createTreeWalker(c, 4), n; while ((n = w.nextNode())) { var t = n.nodeValue.trim(); if (KO[t] && !/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(n.parentNode.nodeName)) n.nodeValue = n.nodeValue.replace(t, KO[t]); } }
function deco() {
  if (on(/^\/product\/(list|search)\.html/) || on(/^\/category\//) || on(/^\/product\/list/)) return list();
  if (on(/^\/product\/detail\.html/) || on(/^\/product\/[^\/]+\/\d+/)) return detail();
  if (on(/^\/order\/basket\.html/)) return cart();
  if (on(/^\/board\/(index\.html)?$/)) return help();
  if (on(/^\/order\/order_result\.html/)) return before('<div><h1>고맙습니다.<br>이제 밭으로 갑니다.</h1><p>주문하신 것을 고르고 담아 보내 드리겠습니다. 어디쯤 왔는지는 주문조회에서 보실 수 있어요.</p><a class="mf-btn" href="/myshop/order/list.html">상자 어디쯤인지 보기' + I.arrow + '</a></div>' + MF.ai('thanks', '상자를 안고 웃는 모델 민'), 'mfo');
  if (on(/^\/member\/login\.html/)) { var h = new Date().getHours(); H.classList.add('mf-door'); return before(img('gate', '유자나무가 있는 시골집 대문') + '<h1>들어오세요</h1><p>' + (h < 5 ? '늦은 밤이네요. 편히 보고 가세요.' : h < 11 ? '아침부터 반갑습니다. 차 한 잔 하고 가세요.' : h < 17 ? '마침 쉬는 참이었어요.' : h < 21 ? '저녁은 드셨어요? 잠깐 앉았다 가세요.' : '하루 고생하셨어요. 불 켜 뒀습니다.') + '</p>', 'mfs'); }
  if (on(/^\/member\/(join|agreement|check)\.html/)) { H.classList.add('mf-door'); return before(img('write', '마루에 앉아 공책에 글을 쓰는 민') + '<h1>첫인사를 나눌까요</h1>', 'mfs'); }
  if (on(/^\/member\/(mall_agreement|privacy)\.html/)) { H.classList.add('mf-doc'); return; }
  if (on(/^\/member\//)) { H.classList.add('mf-door'); return; }
  if (on(/^\/board\/|^\/article\/|^\/myshop\//)) days();
  if (on(/^\/(board|article)\//)) { H.classList.add('mf-board'); return; }
  if (on(/^\/myshop\//)) H.classList.add('mf-my');
  if (on(/^\/shopinfo\//)) { H.classList.add('mf-doc'); all('#contents .ec-base-fold').forEach(function (f, i) { var c = f.querySelector('.contents'); if (c && !c.textContent.replace(/배송\s*(방법|지역|비용|기간|안내)\s*:/g, '').trim() && !c.querySelector('img')) f.style.display = 'none'; else if (i) f.classList.remove('selected'); }); all('#contents .ec-base-table tr').forEach(function (r) { var d = r.querySelector('td'); if (d && !d.textContent.trim()) r.style.display = 'none'; }); all('#contents .info').forEach(function (d) { var t = d.previousElementSibling; if (!d.textContent.trim() && !d.querySelector('img')) { d.style.display = 'none'; if (t && t.classList.contains('titleArea')) t.style.setProperty('display', 'none', 'important'); } }); return; }
  if (on(/^\/myshop\/index\.html/) || PP === '/myshop/') return before(img('truck', '상자를 가득 실은 파란 트럭') + '<h1>내 곳간</h1><p>받으신 것과 오고 있는 것이 여기 모입니다.</p>', 'mfk');
  if (on(/^\/myshop\/order\/list\.html/)) return before(img('truck', '상자를 가득 실은 파란 트럭') + '<h1>오고 있는 상자</h1><p>주문하신 것이 어디쯤인지 보여 드립니다.</p>', 'mfk');
}
function run() {
  if (!first('#mf-home, #contents, #container, #wrap')) return; /* 작은 창은 그대로 */
  header(); footer();
  all('[data-shop]').forEach(function (a) { a.href = MF.shop(); });
  all('img[data-f]').forEach(function (i) { i.src = base + (W.innerWidth < 900 && i.dataset.m || i.dataset.f) + '.webp'; });
  if (first('#mf-home')) { H.classList.add('mf-home'); MF.js(PG ? 'mf-story.js' : 'mf-home.js'); }
  else { H.classList.add('mf-shop'); try { deco(); } catch (e) { if (W.console) console.warn('민앤팜 꾸미기', e); } }
  if (PV) { /* 관리자 미리보기 안에서만: 링크를 눌러도 미리보기에 머뭅니다 */
    var stay = function (u) { return u && u.charAt(0) === '/' && u.charAt(1) !== '/' && !/^\/(skin-|shop\d+\/skin-|web\/)/.test(u) ? PV + u : null; };
    D.addEventListener('click', function (e) { var x = e.target.closest && e.target.closest('a[href]'), u = x && stay(x.getAttribute('href')); if (u) x.setAttribute('href', u); }, true);
    D.addEventListener('submit', function (e) { var u = stay(e.target.getAttribute('action')); if (u) e.target.setAttribute('action', u); }, true);
  }
  all('.prdList > li').forEach(function (li) { var n = li.querySelector('.name, .description a'), t = n ? n.textContent.replace(/^[^:]*:\s*/, '').trim() : ''; if (SET.감출상품.some(function (x) { return t.indexOf(x) === 0; })) li.remove(); });
  all('#footer li').forEach(function (li) { if (/0000-000-0000/.test(li.textContent)) { var b = li; while (b.parentNode.id !== 'footer' && !/고객센터|기본정보/.test(b.parentNode.textContent)) b = b.parentNode; b.style.display = 'none'; } }); /* 아직 넣지 않은 계좌 칸 */
  all('#footer a').forEach(function (a) { if (a.querySelector('img') && !/ftc|esc|kcp|inicis|toss/i.test(a.href)) a.style.display = 'none'; });
  all('#footer *').forEach(function (x) { if (!x.children.length && x.textContent.trim() === 'SNS') x.style.display = 'none'; });
  all('#wrap button, #wrap a').forEach(function (b) { if (b.textContent.trim() !== '네비게이션') return; var x = b; while (x.parentNode && x.parentNode.id !== 'wrap' && x.parentNode !== D.body) x = x.parentNode; if (!x.querySelector('#contents') && !x.classList.contains('mfh')) x.style.setProperty('display', 'none', 'important'); }); /* 카페24 기본 아래 메뉴 줄 */
  if (MF.empty) MF.empty();
  ko();
  H.classList.add('mf-ok');
}
if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
})(window, document);
