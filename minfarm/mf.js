/* ─────────────────────────────────────────────
   민앤팜 홈페이지 · 카페24
   글, 사진, 제철, 주소는 카페24 디자인 편집창의 '민앤팜 고치는 곳'에서 고칩니다.
   아래 값은 그곳에 적지 않았을 때 쓰는 기본값입니다.
   ───────────────────────────────────────────── */
(function (W, D) {
'use strict';
var SET = {
  /* 상품분류 번호. 카페24 관리자 > 상품 > 분류 관리에서 보이는 번호를 적으세요.
     비워 두면 상품 이름으로 찾아서 보여 줍니다. */
  분류: { 전체: '', 복숭아: '', 마늘: '', 배: '', 양파: '', 사과: '', 비파: '', 유자: '', 석류: '', 찹쌀: '', 김: '', 미역: '', 한우: '', 박스: '' },
  /* 주소를 넣으면 메뉴와 아래쪽에 나타납니다. 예: 'https://www.youtube.com/@이름' */
  유튜브: '', 인스타그램: '', 블로그: 'https://minanfarm.tistory.com', 카카오톡: '',
  /* 첫 화면 열두 달. 달: [큰 글, 작은 글, 사진]. 적지 않은 달은 제철 표를 보고 저절로 채웁니다 */
  첫화면: {},
  /* 고흥 축제. 달: [이름, 때, 곳, 정해진 날짜, 그 날짜가 맞는 마지막 날, 한 줄, 그림].
     '때'나 날짜에 '월'이 들어가고 그림도 적혀 있으면 그 달은 축제가 크게 나오고, 아니면 먹거리 아래에 작게 나옵니다.
     그림: 사진 이름, 사진 주소, 불꽃, 등불. 이름의 / 는 줄바꿈입니다 */
  축제: {
    1: [['남열/해맞이', '1월 1일', '남열해돋이해수욕장', '', '', '바다에서 바로 올라오는 새해 첫 해.', 'k-sunrise'], ['해창만 고흥 굴 축제', '1월 초', '해창만 오토캠핑장', '1월 2일', '2027-01-02']],
    4: [['녹동항 드론쇼', '토요일 밤', '녹동항']],
    5: [['녹동바다/불꽃축제', '5월 초', '녹동항', '', '', '밤바다 위로 터지는 불꽃.', '불꽃'], ['고흥우주항공축제', '5월 초', '나로우주센터']],
    6: [['녹동항 드론쇼', '토요일 밤', '녹동항']], 7: [['녹동항 드론쇼', '토요일 밤', '녹동항']],
    8: [['고흥/국가유산 야행', '8월 말', '흥양현읍성', '', '', '등불 켜고 걷는 옛 고을의 밤.', '등불']],
    9: [['녹동항 드론쇼', '토요일 밤', '녹동항']], 10: [['녹동항 드론쇼', '토요일 밤', '녹동항']],
    11: [['고흥/유자축제', '11월 초중순', '풍양면 한동리', '', '', '유자밭 사이를 걷고, 따고, 담가요.', 'd-yuja']]
  },
  /* 다큐 영상 번호. 유튜브 주소에서 v= 뒤의 글자입니다. 예: 'dQw4w9WgXcQ' */
  다큐영상: '',
  /* 쇼츠 주소. 유튜브에 올린 뒤 번호와 제목을 적으면 '고흥' 칸에 나타납니다. 예: [['abc123', '유자 고르는 법']] */
  쇼츠: [],
  /* 달마다 거두는 것. 농장 사정에 맞게 고치세요. */
  제철: { 1: '김, 미역', 2: '김, 미역', 3: '미역', 4: '미역, 햇양파', 5: '마늘, 양파', 6: '비파, 복숭아, 마늘, 양파', 7: '복숭아, 마늘', 8: '복숭아', 9: '배, 복숭아, 석류', 10: '배, 사과, 석류, 찹쌀', 11: '유자, 사과, 찹쌀', 12: '유자, 김' },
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
  모델표시: 'AI 모델',
  빈상자: '상자가 아직 비었어요. 제철부터 구경해 보세요.', 준비중: '저희도 때를 기다려요'
};

var me = D.currentScript, base = me ? me.src.replace(/[^\/]*(\?.*)?$/, '') : '/web/upload/minfarm/';
var ver = '?v=14';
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
['truck', 'table', 'write'].forEach(function (x) { H.style.setProperty('--p-' + x, 'url("' + base + x + '.webp")'); });
/* 브라우저 탭과 휴대폰 홈 화면 아이콘 */
(function () { all('link[rel~=icon], link[rel=apple-touch-icon]').forEach(function (l) { l.remove(); }); var L = function (rel, f, s) { var l = D.createElement('link'); l.rel = rel; l.href = base + f; if (s) l.setAttribute('sizes', s); (D.head || H).appendChild(l); }; L('icon', 'icon-48.png', '48x48'); L('icon', 'icon-192.png', '192x192'); L('apple-touch-icon', 'icon-180.png', '180x180'); })();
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
  /* 아래는 한 벌로 그린 아이콘입니다. IC(그림)으로 만듭니다 */
  close: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'
};
MF.own = function (f) { return /^(https?:)?\/|\.(jpe?g|png|webp|gif)(\?|$)/i.test(f); }; /* 직접 올린 사진의 주소인지 */
MF.src = function (f) { return MF.own(f) ? f : base + f + '.webp'; };
function IC(d) { return '<svg class="mfic" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + d + '</svg>'; }
var IS = MF.icons = {
  상자: IC('<path d="M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9M7.5 6l9 4"/>'),
  트럭: IC('<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>'),
  주문: IC('<path d="M5 3h14v18l-2.3-1.6L14.300 21 12 19.400 9.700 21l-2.400-1.600L5 21zM8.500 8h7M8.500 12h7M8.500 16h4"/>'),
  적립금: IC('<circle cx="12" cy="12" r="9"/><path d="M7.500 9l2 6.500L12 9l2.500 6.500 2-6.500M6.500 11.500h11"/>'),
  쿠폰: IC('<path d="M3 6h18v4a2 2 0 000 4v4H3v-4a2 2 0 000-4zM14 6v2.500M14 11v2M14 15.500V18"/>'),
  주소: IC('<path d="M12 21.500S5 15 5 9.800a7 7 0 0114 0C19 15 12 21.500 12 21.500z"/><circle cx="12" cy="9.800" r="2.500"/>'),
  찜: IC('<path d="M12 20.500S3.500 15.500 3.500 9.300A4.600 4.600 0 0112 6.800a4.600 4.600 0 018.500 2.500c0 6.200-8.500 11.200-8.500 11.200z"/>'),
  글: IC('<path d="M4 20l1.200-4.800L16.500 3.900l3.600 3.600L8.800 18.800zM14 6.400l3.600 3.600"/>'),
  공지: IC('<path d="M4 10v4h3l8 5V5l-8 5zM18 9.500a4 4 0 010 5"/><path d="M8 14.500l1.200 5"/>'),
  문의: IC('<path d="M3 5h18v12h-9l-5 4v-4H3zM8 9.500h8M8 13h5"/>'),
  물음: IC('<circle cx="12" cy="12" r="9"/><path d="M9.300 9.500a2.800 2.800 0 115 1.700c-.9 1-2.300 1.400-2.300 2.800M12 17v.1"/>'),
  후기: IC('<path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6L3.400 9.800l6-.8z"/>'),
  시계: IC('<circle cx="12" cy="12" r="9"/><path d="M12 6.500V12l3.800 2.300"/>'),
  사람: IC('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'),
  나가기: IC('<path d="M14 4H5v16h9M10 12h11M17.500 8.500L21 12l-3.500 3.500"/>'),
  전화: IC('<path d="M5 3.500h4l1.800 4.800-2.300 1.700a12 12 0 005.500 5.500l1.700-2.300 4.800 1.800v4C20.500 21 3 21 3 5.500c0-1 1-2 2-2z"/>'),
  교환: IC('<path d="M4 9h14l-3.500-3.500M20 15H6l3.500 3.500"/>'),
  카드: IC('<path d="M3 6h18v12H3zM3 10h18M6.500 14.500h4"/>')
};
MF.pickIcon = function (t) { var m = [[/공지/, '공지'], [/후기|좋아요/, '후기'], [/주문|취소/, '주문'], [/적립|예치/, '적립금'], [/쿠폰/, '쿠폰'], [/주소/, '주소'], [/위시|관심|마음/, '찜'], [/게시|내가 쓴/, '글'], [/최근/, '시계'], [/자주|FAQ/, '물음'], [/문의|상담/, '문의'], [/회원|정보 수정|아이디|비밀번호/, '사람'], [/로그아웃/, '나가기'], [/배송/, '트럭'], [/교환|반품|환불/, '교환'], [/기타/, '물음'], [/결제/, '카드'], [/이용/, '상자']]; for (var i = 0; i < m.length; i++) if (m[i][0].test(t)) return IS[m[i][1]]; return ''; };
var img = MF.img = function (f, alt, cls, eager) { return '<img src="' + MF.src(f) + '" alt="' + (alt || '') + '"' + (cls ? ' class="' + cls + '"' : '') + (eager ? '' : ' loading="lazy"') + ' decoding="async">'; };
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
  var nav = [['먹거리', MF.shop(), 'data-shop'], ['계절 박스', S('box')], ['고흥', S('goheung')], ['일상', S('day')], ['민앤팜', S('about')]];
  var q = PG ? S(PG) : P + location.search, li = nav.map(function (n) { return '<a href="' + n[1] + '" ' + (n[2] || '') + (q === n[1] ? ' aria-current="page"' : '') + '>' + n[0] + '</a>'; }).join('');
  var h = D.createElement('header'); h.className = 'mfh';
  h.innerHTML = '<a class="mf-skip" href="#contents">본문 바로가기</a><button type="button" class="mfh-m" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mf-draw">' + I.menu + '</button>' +
    '<nav class="mfh-n" aria-label="주요 메뉴">' + li + '</nav><a class="mfh-l" href="/" aria-label="민앤팜 처음으로"><img src="' + base + 'ear-w.webp" alt="" width="34" height="33"><span>minanfarm</span></a>' +
    '<div class="mfh-r"><button type="button" class="mfh-s" aria-label="찾기" aria-expanded="false" aria-controls="mf-find">' + I.find + '</button><a href="/myshop/index.html" class="mfh-u" aria-label="내 곳간">' + I.user + '</a>' +
    '<a href="/order/basket.html" class="mfh-b" aria-label="장바구니">' + I.bag + '<span class="mfh-c EC-Layout-Basket-count"></span></a></div>' +
    '<form id="mf-find" class="mfh-f" action="/product/search.html" method="get" role="search" hidden><label for="mf-q">무엇을 찾으세요</label><input id="mf-q" name="keyword" type="search" autocomplete="off" placeholder="유자, 김, 석류"><button type="submit">찾기</button></form>';
  var d = D.createElement('div'); d.id = 'mf-draw'; d.className = 'mfd'; d.hidden = true;
  d.innerHTML = '<nav aria-label="전체 메뉴">' + li.replace(/(<a [^>]*>고흥<\/a>)/, '$1<div class="mfd-k">' + ['이웃 농가', '숨은 명소', '고흥 칼럼'].map(function (k) { return '<a href="' + MF.kind(k) + '">' + k + '</a>'; }).join('') + '</div>') + '</nav><div class="mfd-s"><a href="/myshop/index.html">내 곳간</a><a href="/myshop/order/list.html">주문조회</a><a href="/board/free/list.html?board_no=1">공지사항</a><a href="/board/index.html">고객센터</a></div>';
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
  f.innerHTML = '<p class="mff-l"><img src="' + base + 'logo-w.webp" alt="MIN AND THE FARM" width="150" height="110"><span>minanfarm</span></p>' + col('먹거리', [['스토어', MF.shop(), ' data-shop'], ['계절 박스', S('box')]].concat(MF.items.한우.off ? [] : [['한우', MF.go('한우')]])) +
    col('이야기', [['농부의 하루', S('day')], ['이웃 농가', MF.kind('이웃 농가')], ['숨은 명소', MF.kind('숨은 명소')], ['고흥 칼럼', MF.kind('고흥 칼럼')], ['유자청 담그기', S('recipe')]]) +
    col('민앤팜', [['소개', S('about')], ['내 곳간', '/myshop/index.html'], ['공지사항', '/board/free/list.html?board_no=1'], ['고객센터', '/board/index.html'], ['주문조회', '/myshop/order/list.html']]) + (sns.length ? col('밖에서', sns) : '');
  var o = first('#footer'); if (o) o.parentNode.insertBefore(f, o); else D.body.appendChild(f);
  var c = D.createElement('p'); c.className = 'mff-c'; c.innerHTML = '모델 민은 AI로 만들었습니다. 손그림은 한국관광공사 사진을 바탕으로 그렸습니다. 원본 사진 ⓒ한국관광콘텐츠랩 (공공누리 제1유형)';
  if (o) o.parentNode.insertBefore(c, o.nextSibling); else D.body.appendChild(c);
}

/* ── 쇼핑 화면 ── */
function before(html, cls) { var c = first('#contents') || first('#container') || D.body, d = D.createElement('div'); d.className = cls; d.innerHTML = html; c.insertBefore(d, c.firstChild); if (cls !== 'mfl') { var t = first('#contents .titleArea'); if (t) t.style.setProperty('display', 'none', 'important'); } return d; }
/* 민이 나오는 화면 머리: 사진 왼쪽 빈 자리에 제목을 놓습니다. dark는 어두운 사진 */
function top0(pic, h, p, dark) { return before(MF.ai(pic, '모델 민') + '<div><h1>' + h + '</h1><p>' + p + '</p></div>', 'mfj ' + pic + (dark ? ' d' : '')); }
/* 아이콘이 붙는 작은 머리 */
function top1(ic, h, p) { return before('<span>' + IS[ic] + '</span><h1>' + h + '</h1>' + (p ? '<p>' + p + '</p>' : ''), 'mfk mfj1'); }
/* 비어 있는 목록에 민을 놓습니다 */
MF.none = function () { all('#contents .ec-base-prdEmpty, #contents .message, #contents .empty').forEach(function (e) { if (e.querySelector('.mf-ai') || !e.textContent.trim() || e.closest('.displaynone') || e.closest('.mfe')) return; e.classList.add('mf-em'); e.insertAdjacentHTML('afterbegin', MF.ai('t-think', '생각하는 모델 민')); }); };
function title() { var t = first('#contents .titleArea h2, #contents .titleArea h1'); return t && t.textContent.trim(); }
var PP = P.replace(/^\/shop\d+(?=\/)/, '');
function on(re) { return re.test(PP); } /* 주소는 꼭 맨 앞부터 맞춥니다: /board/product/list.html 은 상품 목록이 아닙니다 */

function list() {
  var q = ''; try { q = decodeURIComponent((location.search.match(/[?&]keyword=([^&]*)/) || [])[1] || '').replace(/\+/g, ' '); } catch (e) {}
  var t = title() || '먹거리', item = MF.which(q) || MF.which(t), X = MF.items[item];
  H.classList.add('mf-list');
  var whole = !item && !q && (t === '먹거리' || t.length > 14 || t.length < 2 || /전체|상품\s*목록/.test(t)); /* 전체 화면은 제철 칸으로 시작합니다 */
  var L0 = before((whole ? '' : '<div class="mfl-h">' + img(X ? (X.cut || X.f ? 'x-' + X.i : MF.face(item)) : 'hero-field', X ? item : '안개 낀 유자밭의 아침', '', 1) + '<div><h1>' + (item || (t === '먹거리' || t.length > 14 || t.length < 2 ? '고흥의 먹거리' : t)) + '</h1><p>' + (X ? X.s : '농부가 직접 고른 것만 보냅니다.') + '</p></div></div>') +
    '<nav class="mfl-n" aria-label="먹거리 종류"><a href="' + MF.shop() + '" data-shop' + (whole ? ' aria-current="page"' : '') + '>' + img('i-all', '') + '<span>전체</span></a>' + MF.order().map(function (k) { return '<a href="' + MF.go(k) + '"' + (item === k ? ' aria-current="page"' : '') + '>' + MF.thumb(k) + '<span>' + k + '</span></a>'; }).join('') + '</nav>', 'mfl');
  if (whole) L0.insertBefore(MF.season(), L0.firstChild);
  MF.empty = function () { /* 진열한 상품이 아직 없을 때 */
    if (all('#contents .prdList > li').length) return;
    H.classList.add('mf-none'); var d = D.createElement('div'); d.className = 'mfl-0';
    d.innerHTML = '<h2>' + (item ? item + ', 준비하고 있습니다' : q ? '찾으시는 것이 아직 없습니다' : '다음에 나올 것') + '</h2>' + (X ? '<p><a class="mf-btn k" href="' + S('item&k=' + X.i) + '">' + item + ' 미리 보기' + I.arrow + '</a></p>' : '') + MF.six(item, 0, whole); first('#contents').appendChild(d);
  };
}
/* 지금 달에 나는 것부터 가까운 순서로. 위쪽 '제철' 표를 따릅니다 */
MF.month = new Date().getMonth() + 1;
MF.wait = function (k) { for (var n = 0; n < 12; n++) { var m = (MF.month - 1 + n) % 12 + 1; if ((SET.제철[m] || '').split(',').some(function (t) { return MF.which(t.trim()) === k; })) return n; } return 99; };
MF.order = function () { return Object.keys(MF.items).filter(function (k) { return !MF.items[k].off; }).map(function (k, i) { var n = MF.wait(k), q = n > 11 ? [] : SET.제철[(MF.month - 1 + n) % 12 + 1].split(',').map(function (t) { return MF.which(t.trim()); }); return [n, q.indexOf(k) * 100 + i, k]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (a) { return a[2]; }); };
MF.six = function (no, cut, later) { return '<div class="mfl-6">' + MF.order().filter(function (k) { return k !== no && MF.wait(k) < 99 && (!cut || MF.items[k].cut) && (!later || MF.wait(k)); }).slice(0, 6).map(function (k) { var X = MF.items[k], n = MF.wait(k); return '<a href="' + S('item&k=' + X.i) + '">' + MF.pic(MF.face(k), k) + '<h3>' + k + '</h3><p' + (n ? '>' + (X.when || (MF.month - 1 + n) % 12 + 1 + '월부터') : ' class="now">지금 제철') + '</p></a>'; }).join('') + '</div>'; };
/* 상품 사진 넘겨 보기. 사진은 위에 멈춰 있고, 사진 위에서 밀면 사진만 넘어갑니다. 사진은 [그림 태그, 모양] */
MF.gal = function (list, name) {
  var g = D.createElement('div'); g.className = 'mfu';
  g.innerHTML = '<div class="mfu-s" tabindex="0" role="group" aria-label="' + name + ' 사진 ' + list.length + '장">' + list.map(function (x) { return '<figure' + (x[1] ? ' class="' + x[1] + '"' : '') + '>' + x[0] + '</figure>'; }).join('') + '</div>' +
    (list.length > 1 ? '<div class="mfu-d">' + list.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-label="사진 ' + (i + 1) + '"></button>'; }).join('') + '</div><button type="button" class="mfu-a p" data-n="-1" aria-label="이전 사진">' + I.arrow + '</button><button type="button" class="mfu-a" data-n="1" aria-label="다음 사진">' + I.arrow + '</button>' : '');
  var r = g.firstChild, now = 0, /* 위아래로 넘깁니다 */ slow = W.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var mark = function () { now = Math.max(0, Math.min(list.length - 1, Math.round(r.scrollTop / (r.clientHeight || 1)))); all('.mfu-d button', g).forEach(function (b, i) { if (i === now) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); all('.mfu-a', g).forEach(function (b) { b.disabled = +b.dataset.n < 0 ? !now : now === list.length - 1; }); };
  var go = function (n) { r.scrollTo({ top: n * r.clientHeight, behavior: slow ? 'auto' : 'smooth' }); };
  g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) go(b.dataset.i ? +b.dataset.i : now + +b.dataset.n); });
  r.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' && now < list.length - 1) { e.preventDefault(); go(Math.min(list.length - 1, now + 1)); } if (e.key === 'ArrowUp' && now) { e.preventDefault(); go(Math.max(0, now - 1)); } });
  var last = 0; r.addEventListener('wheel', function (e) { /* 마우스 바퀴 한 번에 한 장. 끝 장에서는 화면이 이어서 내려갑니다 */
    var n = now + (e.deltaY > 0 ? 1 : -1); if (!e.deltaY || e.ctrlKey || ((n < 0 || n >= list.length) && Date.now() - last > 500)) return;
    e.preventDefault(); if (Date.now() - last > 500 && Math.abs(e.deltaY) > 3) { last = Date.now(); go(n); }
  }, { passive: false });
  r.addEventListener('scroll', mark, { passive: true }); W.addEventListener('resize', function () { r.scrollTop = now * r.clientHeight; }); mark();
  return g;
};
MF.pic = function (f, alt, eager) { /* 모델 민이 나온 사진에만 'AI 모델' 표시를 붙입니다 */
  return /^(n|c|d|r|b)-|^hanwoo$/.test(f) ? MF.ai(f, alt).replace(eager ? 'loading="lazy"' : '~', '') : '<span class="mf-ph">' + img(f, alt, '', eager) + '</span>';
};
MF.face = function (k) { var X = MF.items[k]; return X.face || (X.cut || X.f ? 'f-' + X.i : X.me); }; /* 대표 사진 */
MF.thumb = function (k) { var X = MF.items[k]; return img(X.thumb || (X.f ? 'j-' : 'i-') + X.i, ''); }; /* 작은 그림 */
MF.shots = function (k) { /* 아직 팔지 않는 상품의 사진. 모델이 나온 사진에는 표시가 붙습니다 */
  var X = MF.items[k];
  return (X.pics || ['f-' + X.i, 'x-' + X.i, X.me, 'o-' + X.i]).map(function (f, i) { var me = /^(n|c|d|r|b)-|^hanwoo$/.test(f), t = i ? k + ' 사진 ' + (i + 1) : k; return [me ? MF.ai(f, '모델 민과 ' + k) : img(f, t, '', !i), /^(branch|sea)$/.test(f) ? 'c' : /^x-/.test(f) && X.cut ? 'x' : '']; });
};
/* 제철 칸. 큰 달 숫자와 열두 달 줄, 그달에 나는 것을 크게 보여 줍니다. 달을 누르면 바뀝니다 */
MF.season = function (note) {
  var el = D.createElement('section'); el.className = 'mfje'; el.setAttribute('aria-label', '달마다 제철');
  var of = function (m) { return (SET.제철[m] || '').split(',').map(function (t) { return MF.which(t.trim()); }).filter(function (k) { return k && !MF.items[k].off; }); };
  var h = ''; for (var m = 1; m <= 12; m++) h += '<button type="button" data-m="' + m + '" aria-label="' + m + '월">' + m + '</button>';
  el.innerHTML = '<div class="mfje-t">' + (note ? '<p class="mfje-0">' + note + '</p>' : '') + '<h1 aria-live="polite"></h1><p class="mfje-n"></p><div class="mfje-m" role="group" aria-label="달 고르기">' + h + '</div></div><div class="mfje-c"></div>';
  var c = el.lastChild, set = function (n) {
    var L = of(n), now = n === MF.month;
    el.querySelector('h1').innerHTML = '<b>' + n + '</b>월'; el.querySelector('.mfje-n').textContent = now ? '지금 고흥에서 나는 것' : '이달에 나는 것';
    all('.mfje-m button', el).forEach(function (b) { var x = +b.dataset.m; b.setAttribute('aria-pressed', x === n); b.classList.toggle('now', x === MF.month); });
    c.className = 'mfje-c n' + Math.min(L.length, 4); c.scrollLeft = 0;
    c.innerHTML = L.map(function (k) { var X = MF.items[k], f = X.face || X.big || MF.face(k); return '<a href="' + S('item&k=' + X.i) + '">' + MF.pic(f, '', 1) + '<strong>' + k + '</strong><i>' + (now ? '지금 제철' : n + '월 제철') + '</i></a>'; }).join('');
  };
  el.querySelector('.mfje-m').onclick = function (e) { var b = e.target.closest('button'); if (b) set(+b.dataset.m); }; set(MF.month);
  return el;
};
/* 그림과 글을 줄 맞춰 놓습니다. s는 그림을 왼쪽에 작게, n은 순서 번호 */
MF.rows = function (a, cls, n) { return '<ol class="mfy-e ' + cls + (n ? ' n' : '') + (a[0][2] ? '' : ' t') + '">' + a.map(function (e) { return '<li>' + (e[2] ? '<span>' + img(e[2], '') + '</span>' : '') + '<div><h3>' + e[0] + '</h3><p>' + e[1] + '</p></div></li>'; }).join('') + '</ol>'; };
/* 움직이는 사진: 사진 여러 장이 천천히 다가가며 이어집니다. 누르면 그 자리로 다가갑니다 */
MF.move = function (box, L, title) {
  var N = 7, still = W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, run = !still, t = 0, last = 0, vis = true, look = null, e = 0;
  var P = L.map(function (x) { var q = (x[2] || '').split(',').map(parseFloat); return { x: (isNaN(q[0]) ? 50 : q[0]) / 100, y: (isNaN(q[1]) ? 50 : q[1]) / 100, z: Math.min(4, Math.max(1.05, q[2] || 1.18)) }; });
  box.innerHTML = '<div class="mfmv-s" role="group" aria-label="' + (title || '움직이는 사진') + '">' + L.map(function (x) { return '<img src="' + MF.src(x[0]) + '" alt="' + (x[1] || '') + '" loading="lazy" draggable="false">'; }).join('') + '<p aria-live="off"></p><button type="button"></button></div>' + (title ? '<h2>' + title + '</h2>' : '');
  var st = box.firstChild, im = all('img', st), cap = st.querySelector('p'), b = st.querySelector('button'), was = -1;
  function draw() {
    var n = L.length, i = Math.floor(t / N) % n, u = (t % N) / N, W0 = st.clientWidth, H0 = st.clientHeight;
    im.forEach(function (m, j) {
      var on = j === i ? Math.min(1, u * N / 1.1) : j === (i + n - 1) % n && u * N < 1.1 && n > 1 && t > N * .5 ? 1 : 0; if (t < 1.1 && j === i) on = 1;
      m.style.opacity = on; m.style.zIndex = j === i ? 2 : 1; if (!on) return;
      var v = j === i ? u : 1, k = v * v * (3 - 2 * v), q = P[j], z = 1 + (q.z - 1) * k, x = .5 + (q.x - .5) * k, y = .5 + (q.y - .5) * k;
      if (j === i && look) { var g = e * e * (3 - 2 * e); z += (Math.max(z, 2.4) - z) * g; x += (look[0] - x) * g; y += (look[1] - y) * g; }
      var ra = m.naturalWidth / m.naturalHeight || 1.5, iw = Math.max(W0, H0 * ra), ih = iw / ra, hx = W0 / (2 * z * iw), hy = H0 / (2 * z * ih); /* 자리는 사진 기준이라 휴대폰과 PC가 같은 곳을 봅니다 */
      x = Math.max(hx, Math.min(1 - hx, x)); y = Math.max(hy, Math.min(1 - hy, y)); m.style.width = iw + 'px'; m.style.height = ih + 'px';
      m.style.transform = 'translate(' + (W0 / 2 - x * z * iw).toFixed(2) + 'px,' + (H0 / 2 - y * z * ih).toFixed(2) + 'px) scale(' + z.toFixed(4) + ')';
    });
    if (was !== i) { was = i; cap.textContent = im[i].alt; cap.hidden = !im[i].alt; }
  }
  function btn() { b.innerHTML = run ? I.pause : I.play; b.setAttribute('aria-label', run ? '사진 멈추기' : '사진 움직이기'); }
  function loop(n) { var d = Math.min(.05, (n - last) / 1000); last = n; if (vis && !D.hidden) { if (look) e = Math.min(1, e + d / .9); else if (e > 0) e = Math.max(0, e - d / .7); if (run && !look) t += d; if (run || look || e > 0) draw(); } requestAnimationFrame(loop); }
  b.onclick = function (ev) { ev.stopPropagation(); run = !run; look = null; btn(); draw(); };
  st.onclick = function (ev) { var r = st.getBoundingClientRect(), i = Math.floor(t / N) % L.length, m = im[i].getBoundingClientRect(); look = look ? null : [(ev.clientX - m.left) / m.width, (ev.clientY - m.top) / m.height]; if (still) { e = look ? 1 : 0; } draw(); };
  if (W.IntersectionObserver) new IntersectionObserver(function (a) { vis = a[a.length - 1].isIntersecting; }).observe(st);
  MF._move = function (v) { t = v; run = false; look = null; e = 0; btn(); draw(); }; btn(); if (still) t = N * .6; draw(); W.addEventListener('resize', draw); requestAnimationFrame(loop);
};
MF.goods = function (k, real) { /* 설명, 먹는 방법, 고르기와 보관. 상세 화면(real)과 미리 보기가 같이 씁니다 */
  var X = MF.items[k], s = D.createElement('section'), eat = X.eat || (X.w && X.w.t) || [], n = !X.eat && X.w && X.w.n, dl = function (a) { return '<dl>' + a.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>'; };
  s.className = 'mfp mfy'; s.setAttribute('aria-label', k + ' 이야기');
  s.innerHTML = '<section class="mfy-r"><h2>설명</h2><div><p class="mfy-h">' + (X.h || k).replace('<br>', ' ') + '</p>' + (X.say ? '<p>' + X.say + '</p>' : '') + (X.fact ? dl(X.fact) : '') + '</div></section>' +
    '<section class="mfy-r" id="mf-eat"><h2>' + (X.eatT || '먹는 방법') + '</h2><div>' + 
    (eat.length ? MF.rows(eat, n || eat.length > 3 ? 's' : '', n) : '') +
    (X.link ? '<a href="' + X.link[1] + '" class="mf-btn">' + X.link[0] + I.arrow + '</a>' : '') + (X.warn ? '<p class="mfp-x"><strong>꼭 지켜 주세요.</strong> ' + X.warn + '</p>' : '') + (X.eat && X.w ? '<div class="mfp-w"></div>' : '') + '</div></section>' +
    (X.move && X.move.length ? '<div class="mfmv"></div>' : '') +
    MF.tales.filter(function (t) { return t.kind === '이웃 농가' && t.has.indexOf(k) >= 0; }).slice(0, 1).map(function (t) { return '<section class="mfy-r"><h2>기른 사람</h2><a class="mfgy-w" href="' + MF.tale(t) + '">' + MF.pic(t.cover, t.name) + '<span><i>' + (t.at || t.kind) + '</i><b>' + t.name + '</b><u>이야기 보기</u></span></a></section>'; }).join('') +
    (X.tip ? '<section class="mfy-r"><h2>깨알 상식</h2><div class="mfy-t">' + MF.ai(['t-fact', 't-ok', 't-think'][Object.keys(MF.items).indexOf(k) % 3], '모델 민') + '<div><h3>' + X.tip[0] + '</h3><p>' + X.tip[1] + '</p></div></div></section>' : '') +
    (X.know && X.know.length ? '<details class="mfy-r"><summary><h2>고르기와 보관</h2></summary><div>' + dl(X.know) + '</div></details>' : '') +
    (X.box ? '<details class="mfy-r"><summary><h2>상자를 받으시면</h2></summary><div><h3>' + X.box[0] + '</h3><p>' + X.box[1] + '</p></div></details>' : '') +
    (eat.some(function (e) { return e[2] && !MF.own(e[2]); }) ? '<p class="mfq-n">먹는 방법의 그림은 AI로 그렸습니다.</p>' : '') +
    '<section class="mfy-r l"><h2>곳간에 더 있는 것</h2><div class="mfp-r">' + MF.order().filter(function (x) { return x !== k; }).map(function (x) { return '<a href="' + MF.go(x) + '">' + MF.thumb(x) + x + '</a>'; }).join('') + '</div></section>';
  var w = s.querySelector('.mfp-w'); if (w) MF.widget(w, X.w); w = s.querySelector('.mfmv'); if (w) MF.move(w, X.move, X.moveT); return s;
};
function detail() {
  H.classList.add('mf-detail');
  var n = first('.infoArea h1, .infoArea h2, .headingArea h1, .headingArea h2'), k = MF.which(n ? n.textContent : D.title), X = MF.items[k], area = first('.infoArea');
  var ia = first('.imgArea'), pics = []; /* 사진을 여러 장 올린 상품은 넘겨 보게 합니다. 한 장이면 원래대로 둡니다 */
  if (ia) {
    all('.xans-product-mobileimage li img, .listImg li img', ia).forEach(function (m) { var u = (m.getAttribute('data-src') || m.getAttribute('src') || ''), b = u.replace(/\/(small|tiny|medium)\//, '/big/'), id = b.split('?')[0].split('/').pop(); if (/icon|noimg|^$/i.test(id) || pics.some(function (x) { return x[1] === id; })) return; pics.push([b, id, u]); });
    if (pics.length > 1) { var nm = n ? n.textContent.trim().replace(/"/g, '') : '상품', gl = MF.gal(pics.map(function (x, i) { return ['<img src="' + x[0] + '" alt="' + nm + (i ? ' ' + (i + 1) : '') + '"' + (i ? ' loading="lazy"' : '') + '>', '']; }), nm); all('img', gl).forEach(function (m, i) { m.onerror = function () { m.onerror = null; m.src = pics[i][2]; }; }); ia.insertBefore(gl, ia.firstChild); H.classList.add('mf-gal'); }
  }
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
  if (X) { var s = MF.goods(k, 1); if (at) at.insertBefore(s, at.firstChild); else (first('.xans-product-detail') || first('#contents')).appendChild(s); }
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
  var tabs = [['prdDetail', X ? '설명' : '상세'], X && ['mf-eat', '먹는 방법'], info && ['prdInfo', '배송·교환'], r && ['prdReview', '후기' + num('#prdReview')], q && ['prdQnA', '문의' + num('#prdQnA')]].filter(Boolean);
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
  var li = [['새 소식이 있나요', '공지사항', g(/공지/)], ['드셔 보신 이야기', '상품 후기', '/board/product/list.html?board_no=4'], ['주문한 것이 어디쯤인가요', '주문조회', '/myshop/order/list.html'], ['상품이 궁금해요', '상품 문의', g(/Q&A|문의/)], ['자주 묻는 것부터 볼게요', '자주 묻는 것', g(/FAQ|이용안내/)], ['주문과 배송은 어떻게 하나요', '이용안내', '/shopinfo/guide.html']].filter(function (x) { return x[2]; });
  before('<div class="mfg"><div><h1>무엇을<br>도와드릴까요</h1><p>글로 남기셔도 되고, 전화로 바로 물어보셔도 됩니다.</p>' + (tel ? '<a class="mf-btn k" href="tel:' + tel + '">' + tel + '</a>' : '') + '</div>' + MF.ai('t-ok', '엄지를 든 모델 민') + '</div><nav class="mfg-n" aria-label="도움말">' + li.map(function (x) { return '<a href="' + x[2] + '">' + MF.pickIcon(x[1]) + '<span>' + x[0] + '</span><b>' + x[1] + I.arrow + '</b></a>'; }).join('') + '</nav>', 'mfk0');
}
/* 목록의 날짜는 하루까지만 */
function days() { all('#contents .ec-base-table td').forEach(function (d) { if (d.children.length) return; var m = d.textContent.trim().match(/^(\d{4})-(\d\d)-(\d\d) \d\d:\d\d(:\d\d)?$/); if (m) d.textContent = m[1] + '.' + m[2] + '.' + m[3]; }); }
/* 장바구니: 해외배송을 쓰지 않으면 그 칸을 감추고, 비었을 때 고를 것을 보여 줍니다 */
function cart() {
  H.classList.add('mf-cart'); if (!all('.xans-order-basketpackage .ec-base-prdInfo').length) { H.classList.add('mf-cart0'); var z = before('<h2>다음에 나올 것</h2>' + MF.six('', 0, 1), 'mfl-0'); z.parentNode.insertBefore(MF.season(SET.빈상자), z); return; }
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
    el.classList.add('r'); el.innerHTML = '<h3 class="mfy-q">' + w.q + '</h3>' + MF.rows(w.t, 's', w.n);
  } else {
    el.innerHTML = '<h3><label for="' + id + '">' + w.q + '</label></h3><div class="mfw-c"><input type="range" id="' + id + '" min="' + w.r[0] + '" max="' + w.r[1] + '" value="' + w.r[2] + '"><output for="' + id + '" aria-live="polite"></output></div>';
    var r = el.querySelector('input'), o = el.querySelector('output'), up = function () { o.innerHTML = w.f(+r.value); r.setAttribute('aria-valuetext', o.textContent); }; r.oninput = up; up();
  }
};
MF.items = {
  복숭아: { i: 'peach', say: '받은 날보다 하루 이틀 뒤가 더 맛있기도 합니다. 실온에 두면 향이 올라오고, 꼭지 쪽이 살짝 말랑해지면 드실 때입니다.', eat: [['그대로', '흐르는 물에 솜털을 문질러 씻고, 껍질째 드시거나 얇게 벗겨 썹니다.', 'e-peach1'], ['요거트에', '한 입 크기로 썰어 플레인 요거트에 올립니다. 따로 단 것을 넣지 않아도 됩니다.', 'e-peach2'], ['조림', '껍질과 씨를 빼고 설탕을 조금 넣어 약한 불에 졸입니다. 식혀서 냉장고에 두고 드세요.', 'e-peach3']], cut: 1, me: 'n-peach', when: '보통 7~9월', h: '손대면<br>자국이 남는 것', s: '그래서 살살 다룹니다.', fact: [['제철', '보통 7~9월'], ['먹기 좋을 때', '향이 진해지고 꼭지 쪽이 살짝 말랑할 때'], ['두는 곳', '서늘한 실온. 먹기 한 시간 전에만 냉장고']],
    tip: ['차게 두는 건 한 시간만', '냉장고에 오래 두면 단맛이 줄고 살이 질겨집니다. 먹기 한 시간쯤 전에 넣어 두세요.'],
    w: { q: '지금 어떤 상태인가요', t: [['아직 단단해요', '신문지에 하나씩 싸서 바람 통하는 실온에 하루 이틀 두세요. 겹쳐 쌓지 않습니다.', 'e-peach4'], ['향이 올라와요', '가장 좋을 때입니다. 한 시간만 차게 했다가 바로 드세요.', 'e-peach5'], ['많이 물러졌어요', '껍질과 씨를 빼고 썰어 얼리세요. 우유나 요거트와 갈면 좋습니다.', 'e-peach6']] },
    box: ['받으시면 먼저 꺼내 주세요', '상자에 둔 채로 두면 눌린 쪽부터 무릅니다. 하나씩 꺼내 겹치지 않게 놓아 주세요.'], know: [['고르기', '꼭지 쪽까지 색이 고르게 돌고 향이 나는 것이 좋습니다. 눌러 보지 말고 향으로 고르세요.'], ['씻기', '흐르는 물에 솜털을 살살 문질러 씻습니다.']], warn: '복숭아 알레르기가 있으면 드시지 마세요. 솜털이 닿아 가려우면 물로 씻어 내세요.' },
  마늘: { i: 'garlic', say: '국, 무침, 구이에 빠지지 않습니다. 잘 말려 걸어 두면 하나씩 떼어 쓸 수 있습니다.', eat: [['통으로 굽기', '껍질째 윗부분만 조금 자르고 기름을 두른 뒤, 180도에서 40분쯤 말랑해질 때까지 굽습니다.', 'e-garlic1'], ['편으로 볶기', '얇게 썰어 찬 기름에 넣고 약한 불로 천천히 볶습니다. 노릇해지면 바로 건지세요. 더 두면 씁니다.', 'e-garlic2'], ['장아찌', '깐 마늘을 식초물에 며칠 담가 매운맛을 뺀 뒤, 간장과 식초, 설탕을 끓여 식힌 물에 담급니다. 냉장고에 두고 드세요.', 'e-garlic3']], cut: 1, me: 'n-garlic', when: '보통 5~6월 수확', h: '걸어 두면<br>든든한 것', s: '한 접은 백 통입니다.', fact: [['거두는 때', '보통 5~6월'], ['고르기', '단단하고 쪽이 또렷한 것'], ['두는 곳', '바람 통하는 그늘에 걸어서']],
    tip: ['통마늘은 바람 통하는 그늘에', '비닐에 담아 두면 습기가 찹니다. 망에 넣어 걸어 두는 쪽이 오래갑니다.'],
    w: { q: '어디에 두실래요', t: [['베란다', '바람이 통하는 그늘에 걸어 두세요. 비닐에 넣어 두면 금방 싹이 나고 무릅니다.', 'e-garlic4'], ['냉장고', '깐 마늘은 물기를 닦고, 키친타월을 깐 밀폐 용기에 담으세요. 타월이 젖으면 갈아 줍니다.', 'e-garlic5'], ['냉동실', '다져서 봉투에 얇게 펴 얼리세요. 반쯤 얼었을 때 젓가락으로 금을 그어 두면 톡톡 떼어 씁니다.', 'e-garlic6']] },
    box: ['받으시면 상자는 열어 두세요', '닫힌 상자 안은 습기가 찹니다. 망이나 바구니로 옮겨 바람을 쐬어 주세요.'], know: [['쉽게 까기', '쪽을 떼어 미지근한 물에 잠깐 담갔다가 까면 껍질이 잘 벗겨집니다.'], ['싹이 나면', '싹을 떼고 드셔도 됩니다. 향은 조금 약해집니다.']], warn: '기름에 담근 생마늘은 실온에 두지 마세요. 식중독 위험이 있어 냉장하고 빨리 드셔야 합니다.' },
  배: { i: 'pear', say: '물이 많고 시원합니다. 그냥 깎아 먹어도, 갈아서 고기에 넣어도 좋습니다.', cut: 1, me: 'n-pear', when: '보통 9~10월', h: '한 입에<br>물이 가득', s: '두 손으로 받쳐 들어야 하는 크기입니다.', fact: [['제철', '보통 9~10월'], ['고르기', '묵직하고 껍질이 맑은 황갈색인 것'], ['두는 곳', '하나씩 종이에 싸서 냉장고']],
    tip: ['사과와는 따로 두세요', '사과에서 나오는 에틸렌이 배를 빨리 무르게 합니다. 칸을 나눠 두는 것이 좋습니다.'],
    w: { q: '배 한 개로 무엇을 할까요', t: [['그냥 먹기', '껍질 가까운 쪽이 답니다. 껍질은 얇게 깎고, 씨 둘레는 넉넉히 도려내세요.', 'e-pear1'], ['고기 재우기', '갈아서 양념에 넣으면 고기가 부드러워집니다. 오래 두면 흐물거리니 반나절을 넘기지 마세요.', 'e-pear2'], ['배숙', '윗부분을 뚜껑처럼 자르고 속을 파낸 뒤 생강 한 쪽과 꿀을 넣어 푹 찝니다.', 'e-pear3']] },
    box: ['하나씩 다시 싸 두세요', '받은 뒤 종이나 키친타월로 하나씩 싸서 냉장고 채소 칸에 넣으면 오래갑니다.'], know: [['깎은 뒤', '설탕물이나 소금물에 잠깐 담그면 색이 덜 변합니다.'], ['남은 배', '갈아서 한 번 쓸 만큼씩 얼려 두면 불고기 할 때 편합니다.']], warn: '배숙에 넣는 꿀은 돌이 지나지 않은 아기에게 먹이지 마세요.' },
  양파: { i: 'onion', say: '생으로는 맵고 익히면 답니다. 볶음, 국, 구이에 두루 들어갑니다.', eat: [['달게 볶기', '약한 불에서 갈색이 될 때까지 천천히 저으면 단맛이 진해집니다.', 'e-onion1'], ['굽기', '두툼하게 썰어 팬에 그대로 올려 굽고 소금을 조금 뿌립니다.', 'e-onion2'], ['장아찌', '한 입 크기로 썰어 담고, 간장과 식초, 설탕, 물을 같은 양으로 끓여 붓습니다. 식으면 냉장고에 두고 다음 날부터 드세요.', 'e-onion3']], cut: 1, me: 'n-onion', when: '보통 4~6월 수확', h: '껍질을 벗기면<br>매번 처음', s: '국에도 볶음에도 먼저 들어갑니다.', fact: [['거두는 때', '보통 4~6월'], ['고르기', '껍질이 바싹 마르고 목이 단단한 것'], ['두는 곳', '망에 넣어 바람 통하는 그늘']],
    tip: ['감자와는 따로 두세요', '같이 두면 서로 빨리 상합니다. 양파는 망에 넣어 걸어 두는 것이 가장 좋습니다.'],
    w: { q: '눈물 덜 나게 써는 법', n: 1, t: [['차게 하기', '썰기 전에 냉장고에 30분쯤 넣어 두면 매운 기운이 덜 날립니다.', 'e-onion4'], ['잘 드는 칼', '무딘 칼은 양파를 으깨서 더 맵습니다. 칼을 갈고 단번에 써세요.', 'e-onion5'], ['뿌리는 마지막에', '뿌리 쪽을 남겨 두고 썰다가 맨 끝에 잘라 내세요.', 'e-onion6']] },
    box: ['상자째 두지 마세요', '아래쪽부터 눌리고 습기가 찹니다. 망이나 바구니에 나눠 담아 주세요.'], know: [['자른 뒤', '랩으로 싸서 냉장고에 두고 며칠 안에 드세요.'], ['매울 때', '썰어서 찬물에 10분쯤 담그면 부드러워집니다.'] ] },
  사과: { i: 'apple', say: '아삭하게 그냥 먹고, 남으면 굽거나 잼으로 만듭니다.', cut: 1, me: 'n-apple', when: '보통 9~11월', h: '깨무는<br>소리까지', s: '아침에 하나, 가방에 하나.', fact: [['제철', '보통 9~11월'], ['고르기', '묵직하고 꼭지가 마르지 않은 것'], ['두는 곳', '봉지에 담아 냉장고, 다른 과일과 따로']],
    tip: ['혼자 두면 다 좋습니다', '사과는 에틸렌을 많이 내보냅니다. 봉지에 담아 묶어 두면 옆에 있는 과일이 덜 무릅니다.'],
    w: { q: '오늘은 어떻게 드실래요', t: [['깎아 두기', '물 한 컵에 소금 한 꼬집을 풀어 1분만 담갔다 건지세요. 색이 덜 변합니다.', 'e-apple1'], ['굽기', '씨를 도려낸 자리에 버터와 계피를 조금 넣고, 180도에서 30분쯤 말랑해질 때까지 굽습니다.', 'e-apple2'], ['잼', '껍질 벗긴 사과 무게의 절반만큼 설탕을 넣고 약한 불에서 저어 줍니다. 레몬즙은 마지막에 넣습니다.', 'e-apple3']] },
    box: ['상한 것부터 골라내세요', '하나가 무르면 옆으로 번집니다. 받으시면 한 번씩 돌려 보고 넣어 주세요.'], know: [['껍질째', '흐르는 물에 문질러 씻으면 껍질째 드셔도 됩니다.'], ['겉이 미끌하면', '사과가 스스로 내는 왁스 성분일 수 있습니다. 씻어서 드시면 됩니다.']], warn: '씨는 먹지 말고 버려 주세요.' },
  비파: { i: 'loquat', say: '따뜻한 남쪽에서 자라는 과일입니다. 나오는 때가 짧고 무르기 쉬워 제철에 드시는 것이 좋습니다.', eatT: '까서 먹는 법', cut: 1, me: 'n-loquat', when: '보통 6월', h: '남쪽에서만<br>잠깐', s: '겨울에 꽃이 피고 초여름에 익습니다.', fact: [['제철', '보통 6월'], ['맛', '살구처럼 새콤하고 달콤합니다'], ['두는 곳', '서늘한 실온에서 이틀, 사흘']],
    tip: ['껍질은 손으로 벗깁니다', '꼭지 반대쪽 배꼽에서 꼭지 쪽으로 당기면 바나나처럼 벗겨집니다. 칼이 필요 없습니다.'],
    w: { q: '비파 까는 법', n: 1, t: [['배꼽 떼기', '꼭지 반대쪽 별 모양을 손톱으로 떼어 냅니다.', 'e-loquat1'], ['껍질 벗기기', '그 자리에서 꼭지 쪽으로 얇게 당겨 벗깁니다.', 'e-loquat2'], ['씨 빼기', '반으로 갈라 크고 매끈한 씨를 빼내고, 안쪽 얇은 막도 걷어 냅니다.', 'e-loquat3']] },
    box: ['오래 두지 마세요', '멍이 잘 드는 과일입니다. 받으시면 겹치지 않게 펴 놓고 며칠 안에 드세요.'], know: [['색이 변하면', '벗겨 두면 금방 갈색이 됩니다. 먹기 직전에 까세요.'], ['솜털', '흐르는 물에 살살 문지르면 떨어집니다.'], ['많을 때', '씨를 빼고 설탕에 졸여 두면 요거트에 얹어 먹기 좋습니다.']], warn: '씨는 먹거나 달여 드시지 마세요. 몸에 해로운 성분이 들어 있습니다.' },
  유자: { i: 'yuzu', big: 'd-yuja', f: 1, say: '그냥 먹기에는 시고 씁니다. 껍질에 향이 모여 있어 청이나 차로 담가 드십니다.', eat: [['유자차', '유자청 두 숟가락에 뜨거운 물을 붓고 저어 드세요. 껍질까지 같이 드시면 됩니다.', 'e-yuzu1'], ['유자청', '씨를 빼고 껍질을 얇게 채 썰어, 같은 무게의 설탕에 버무려 병에 담습니다.', 'e-yuzu2'], ['껍질 한 꼬집', '곱게 썬 껍질을 생선구이나 맑은 국에 조금 올리면 향이 살아납니다.', 'e-yuzu3']], pics: ['f-yuzu', 'x-yuzu', 'c-yuja', 'g-yuzu', 'd-yuja', 'b-winter'], me: 'c-yuja', scene: 'i-yuzu', h: '안개 걷힌 밭에서<br>오는 노란 것', s: '울퉁불퉁해도 향은 진합니다. 껍질째 다 씁니다.', tip: ['유자는 껍질째 씁니다', '향이 껍질에 모여 있습니다. 청도 차도 껍질을 얇게 썰어 함께 넣으세요.'], link: ['유자청 담그기', '/index.html?p=recipe'],
    w: { q: '유자가 얼마나 있으세요', r: [1, 10, 2], f: function (v) { var k = v * .5; return '유자 <b>' + (k < 1 ? '500g' : k + 'kg') + '</b>이면 설탕도 같은 무게, 500ml 병 <b>약 ' + Math.ceil(k * 1.6 / .5) + '개</b>'; } },
    know: [['고르기', '묵직하고 향이 진한 것이 좋습니다. 겉이 울퉁불퉁한 것은 괜찮습니다.'], ['보관', '하나씩 종이에 싸서 냉장고에 둡니다. 오래 두려면 껍질을 썰어 얼리세요.']] },
  석류: { i: 'pome', say: '알을 떼어 그냥 드시거나 즙을 냅니다. 새콤한 맛이 먼저 오고 단맛이 뒤에 남습니다.', eatT: '알 꺼내 먹는 법', big: 'c-pome', f: 1, pics: ['f-pome', 'x-pome', 'c-pome', 'g-pome', 'b-autumn'], me: 'c-pome', scene: 'branch', h: '다 익으면<br>저절로 벌어집니다', s: '가을 햇볕을 다 먹고 나서야 속을 보여 줍니다.', tip: ['뒤집어서 두드리세요', '반으로 갈라 뒤집어 들고 숟가락으로 두드리면 알이 톡톡 떨어집니다.'],
    w: { q: '손 안 물들이고 까는 법', n: 1, t: [['꼭지 도려내기', '왕관처럼 생긴 쪽을 뚜껑 따듯 얕게 잘라 냅니다. 깊이 넣으면 알이 터집니다.', 'p1'], ['골 따라 칼집', '속에 보이는 흰 막을 따라 껍질에만 칼집을 냅니다.', 'p2'], ['꽃처럼 벌리기', '두 손으로 천천히 벌리면 칸칸이 갈라집니다. 물 담은 그릇 안에서 하면 튀지 않아요.', 'p3'], ['알 털어 내기', '뒤집어 껍질을 톡톡 두드리면 알이 떨어집니다. 흰 막은 물에 뜨니 걷어 내세요.', 'p4']] },
    know: [['고르기', '묵직하고 껍질이 팽팽한 것이 즙이 많습니다.'], ['보관', '통째로는 서늘한 곳이나 냉장고에, 알은 떼어 얼려도 좋습니다.']] },
  찹쌀: { i: 'rice', say: '찰기가 많은 쌀입니다. 찰밥, 떡, 죽에 쓰고 평소 밥에 조금 섞어도 좋습니다.', big: 'p-rice', f: 1, pics: ['f-rice', 'x-rice', 'n-rice', 'g-rice', 'b-autumn'], me: 'p-rice', scene: 'field', wide: 1, h: '한 솥 가득<br>찰진 가을', s: '밥에 한 줌만 섞어도 달라집니다.', tip: ['물은 적게 잡으세요', '찹쌀은 미리 불리고, 멥쌀밥보다 물을 적게 잡으면 질지 않습니다.'],
    w: { q: '무엇을 해 드실래요', t: [['찰밥', '찹쌀은 미리 불리고 팥은 따로 삶아 둡니다. 멥쌀밥보다 물을 적게 잡으세요. 팥 삶은 물로 지으면 색이 곱습니다.', 'd1'], ['인절미', '불린 찹쌀을 푹 쪄서 뜨거울 때 찧습니다. 손에 소금물을 묻히면 덜 붙어요. 콩고물은 먹기 직전에 묻힙니다.', 'd2'], ['약밥', '찐 찹쌀에 간장, 흑설탕, 참기름을 버무리고 밤과 대추를 넣어 한 번 더 찝니다. 식으면 네모나게 썹니다.', 'd3'], ['찹쌀죽', '불린 찹쌀을 거칠게 갈아 약한 불에서 천천히 저어 줍니다.', 'd4']] },
    know: [['보관', '밀폐 용기에 담아 서늘한 곳이나 냉장고에 둡니다.']] },
  김: { i: 'gim', say: '구워서 밥을 싸 먹고, 국에 넣거나 무쳐 먹기도 합니다.', eat: [['굽기', '마른 팬을 약한 불에 달궈 한 장씩 앞뒤로 살짝 굽습니다. 초록빛이 돌면 됩니다.', 'e-gim1'], ['싸 먹기', '구운 김에 따뜻한 밥을 얹고 간장을 조금 찍습니다.', 'e-gim2'], ['김국', '맑은 국물이 끓으면 구운 김을 부수어 넣고 달걀을 풀어 줍니다.', 'e-gim3']], big: 'c-gim', f: 1, pics: ['f-gim', 'x-gim', 'c-gim', 'g-gim', 'n-gim', 'd-sea'], me: 'c-gim', scene: 'racks', wide: 1, h: '바다를<br>한 장씩', s: '한 톳은 백 장입니다.', tip: ['마른 김은 냉동실로', '봉지를 꼭 닫아 얼려 두세요. 쉽게 눅눅해지지 않고, 꺼내서 바로 구우면 됩니다.'],
    w: { q: '하루에 몇 장씩 드세요', r: [1, 20, 6], f: function (v) { return '하루 <b>' + v + '장</b>이면 한 톳으로 <b>' + Math.floor(100 / v) + '일</b>'; } },
    know: [['보관', '습기를 피해 밀봉하고, 오래 두려면 냉동실에 넣습니다.'], ['눅눅해지면', '마른 팬이나 약한 불에 살짝 구우면 다시 바삭해집니다.']] },
  미역: { i: 'miyeok', say: '말린 미역은 물에 불리면 크게 늘어납니다. 국, 무침, 냉국에 두루 씁니다.', eat: [['미역국', '불린 미역을 참기름에 볶다가 한우 양지와 물을 넣고 오래 끓입니다. 간은 국간장으로 마지막에 합니다.', 'e-miyeok1'], ['초무침', '불린 미역을 살짝 데쳐 찬물에 헹구고, 오이와 함께 식초와 설탕으로 무칩니다.', 'e-miyeok2'], ['냉국', '찬물에 식초와 국간장으로 간하고, 데친 미역과 오이를 넣어 얼음을 띄웁니다.', 'e-miyeok3']], big: 'p-miyeok', f: 1, pics: ['f-miyeok', 'x-miyeok', 'p-miyeok', 'g-miyeok'], me: 'p-miyeok', scene: 'sea', h: '줄에 매달려<br>자란 것', s: '바닷속으로 자라서, 국그릇에서 다시 펴집니다.', tip: ['적다 싶게 불리세요', '물을 먹으면 열 배 안팎으로 늘어납니다. 양을 적게 잡고 시작하세요.'],
    w: { q: '몇 분이 드세요', r: [1, 8, 4], f: function (v) { return '<b>' + v + '명</b>이면 마른 미역 <b>' + v * 5 + 'g</b>쯤 불리세요'; } },
    know: [['불리기', '찬물에 담가 부드러워지면 여러 번 헹굽니다.'], ['보관', '마른 상태로 밀봉해 서늘하고 어두운 곳에 둡니다.'], ['어울리는 것', '한우 양지를 넣고 오래 끓이면 국물이 깊어집니다.']] },
  한우: { i: 'beef', say: '부위마다 굽는 법과 맛이 다릅니다. 무엇을 해 드실지 먼저 정하고 고르시면 쉽습니다.', eatT: '부위마다 먹는 법', big: 'hanwoo', f: 1, pics: ['f-beef', 'x-beef', 'hanwoo', 'g-beef', 'r-beef', 'd-barn'], me: 'hanwoo', scene: 'i-beef', h: '어느 부위로<br>드릴까요', s: '받은 날 드시는 게 가장 좋습니다.', tip: ['굽기 전에 물기부터', '키친타월로 겉의 물기를 닦고 구우세요. 겉이 노릇하게 잘 구워집니다.'],
    w: { q: '부위마다 이렇게 드세요', t: [['등심', '기름과 살이 고르게 섞여 굽는 향이 진합니다. 소금만으로 충분합니다.', 'e-beef1'], ['채끝', '결이 곧고 두툼하게 썰기 좋아 스테이크로 즐겨 드십니다.', 'e-beef2'], ['안심', '기름이 적고 부드럽습니다. 아이나 어르신 상에 어울립니다.', 'e-beef3'], ['양지', '오래 끓일수록 국물이 깊어집니다. 미역국에 넣어 보세요.', 'e-beef4'], ['불고기', '얇게 썰어 볶음이나 전골로 드세요. 양념은 재우기 직전에 하는 편이 좋습니다.', 'e-beef5']] },
    know: [['보관', '받으면 바로 냉장하고, 며칠 안에 못 드시면 한 번 먹을 만큼 나눠 얼립니다.'], ['녹일 때', '냉장고에서 천천히 녹이세요. 실온에 오래 두지 않습니다.']] }
};
/* 기본 디자인의 영어 단추를 우리말로 */
var KO = { 'BUY IT NOW': '바로 구매', CART: '장바구니', 'WISH LIST': '관심상품', 'SOLD OUT': '품절', 'TOTAL': '합계', '(QUANTITY)': '(수량)', REVIEW: '상품후기', 'Q&A': '상품문의', LIST: '목록', WRITE: '쓰기', 'PAYMENT INFO': '결제 안내', 'DELIVERY INFO': '배송 안내', 'EXCHANGE INFO': '교환 및 반품 안내', 'SERVICE INFO': '서비스 문의', EVENT: '이벤트', 'REGULAR DELIVERY': '정기배송' };
function ko() { var c = first('#contents'); if (!c || first('#mf-home')) return; var w = D.createTreeWalker(c, 4), n; while ((n = w.nextNode())) { var t = n.nodeValue.trim(); if (KO[t] && !/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(n.parentNode.nodeName)) n.nodeValue = n.nodeValue.replace(t, KO[t]); } }
function board0() { /* 게시판 번호: 1 공지, 3 자주 묻는 것, 4 후기, 6 문의 */
  var no = (location.search.match(/[?&]board_no=(\d+)/) || P.match(/^\/article\/[^\/]+\/(\d+)\//) || [])[1], t = title() || '';
  if (!no) no = /공지/.test(t) ? '1' : /자주|FAQ/i.test(t) ? '3' : /후기|REVIEW/i.test(t) ? '4' : /문의|Q&A/i.test(t) ? '6' : '';
  if (on(/write|modify|reply/)) return top0('w-faq', no === '4' ? '이야기를<br>들려주세요' : '편하게<br>적어 주세요', no === '4' ? '좋았던 점도, 아쉬웠던 점도 다 읽습니다.' : '짧게 적으셔도 됩니다. 농부가 직접 읽습니다.');
  if (on(/list\.html/)) {
    if (no === '1') return top0('w-notice', '알려<br>드립니다', '쉬는 날과 배송, 새로 나온 것을 여기에 적습니다.');
    if (no === '3') return top0('w-faq', '자주<br>묻는 것', '많이 물어보신 것부터 모았습니다.');
    if (no === '4') return top0('w-review', '드셔 보신<br>이야기', '좋았던 점도, 아쉬웠던 점도 다 읽습니다.', 1);
    if (no === '6') return top0('w-qna', '무엇이<br>궁금하세요', '농부가 직접 답해 드립니다.');
  }
  if (no === '1') { var b = all('#contents .boardRead, #contents .xans-board-read, #contents form').pop(); if (b) b.insertAdjacentHTML('afterend', '<div class="mfj2">' + MF.ai('t-ok', '모델 민') + '<p><b>민앤팜 드림</b>더 궁금한 것은 문의에 남겨 주세요.</p><a class="mf-btn" href="/board/product/list.html?board_no=6">문의하기' + I.arrow + '</a></div>'); }
}
function deco() {
  if (on(/^\/product\/(list|search)\.html/) || on(/^\/category\//) || on(/^\/product\/list/)) return list();
  if (on(/^\/product\/detail\.html/) || on(/^\/product\/[^\/]+\/\d+/)) return detail();
  if (on(/^\/order\/basket\.html/)) return cart();
  if (on(/^\/board\/(index\.html)?$/)) return help();
  if (on(/^\/order\/order_result\.html/)) return before('<div><h1>고맙습니다.<br>이제 밭으로 갑니다.</h1><p>주문하신 것을 고르고 담아 보내 드리겠습니다. 어디쯤 왔는지는 주문조회에서 보실 수 있어요.</p><a class="mf-btn" href="/myshop/order/list.html">상자 어디쯤인지 보기' + I.arrow + '</a></div>' + MF.ai('thanks', '상자를 안고 웃는 모델 민'), 'mfo');
  if (on(/^\/member\/login\.html/)) { var h = new Date().getHours(); H.classList.add('mf-door'); return before(img('gate', '유자나무가 있는 시골집 대문') + '<h1>들어오세요</h1><p>' + (h < 5 ? '늦은 밤이네요. 편히 보고 가세요.' : h < 11 ? '아침부터 반갑습니다. 차 한 잔 하고 가세요.' : h < 17 ? '마침 쉬는 참이었어요.' : h < 21 ? '저녁은 드셨어요? 잠깐 앉았다 가세요.' : '하루 고생하셨어요. 불 켜 뒀습니다.') + '</p>', 'mfs'); }
  if (on(/^\/member\/(join|agreement|check)\.html/)) { H.classList.add('mf-door'); return before(img('write', '마루에 앉아 공책에 글을 쓰는 민') + '<h1>첫인사를 나눌까요</h1>', 'mfs'); }
  if (on(/^\/member\/(mall_agreement|privacy)\.html/)) { H.classList.add('mf-doc'); return; }
  if (on(/^\/member\/join_result\.html/)) { H.classList.add('mf-door'); return top0('w-about', '반갑습니다', '이제 한 식구입니다. 천천히 둘러보세요.'); }
  if (on(/^\/member\//)) { H.classList.add('mf-door'); if (on(/find|passwd/)) { var tt = title() || '아이디 찾기'; return top1('사람', tt, '가입하실 때 적으신 것으로 찾아 드립니다.'); } return; }
  if (on(/^\/board\/|^\/article\/|^\/myshop\//)) days();
  if (on(/^\/(board|article)\//)) { H.classList.add('mf-board'); return board0(); }
  if (on(/^\/myshop\//)) H.classList.add('mf-my');
  if (on(/^\/shopinfo\/guide/)) top0('w-guide', '이렇게 보내<br>드립니다', '주문과 배송, 교환을 한곳에 적었습니다.');
  if (on(/^\/shopinfo\/company/)) top0('w-about', '민앤팜<br>입니다', '고흥에서 기르고, 고흥에서 보냅니다.');
  if (on(/^\/shopinfo\//)) { H.classList.add('mf-doc'); all('#contents .ec-base-fold h2, #contents .ec-base-fold h3').forEach(function (h) { var c = MF.pickIcon(h.textContent); if (c && !h.querySelector('svg')) h.insertAdjacentHTML('afterbegin', c); }); all('#contents .ec-base-fold').forEach(function (f, i) { var c = f.querySelector('.contents'); if (c && !c.textContent.replace(/배송\s*(방법|지역|비용|기간|안내)\s*:/g, '').trim() && !c.querySelector('img')) f.style.display = 'none'; else if (i) f.classList.remove('selected'); }); all('#contents .ec-base-table tr').forEach(function (r) { var d = r.querySelector('td'); if (d && !d.textContent.trim()) r.style.display = 'none'; }); all('#contents .info').forEach(function (d) { var t = d.previousElementSibling; if (!d.textContent.trim() && !d.querySelector('img')) { d.style.display = 'none'; if (t && t.classList.contains('titleArea')) t.style.setProperty('display', 'none', 'important'); } }); return; }
  if (on(/^\/myshop\/index\.html/) || PP === '/myshop/') return before(img('truck', '상자를 가득 실은 파란 트럭') + '<h1>내 곳간</h1><p>받으신 것과 오고 있는 것이 여기 모입니다.</p>', 'mfk'), myIcons();
  if (on(/^\/myshop\/order\/list\.html/)) return before(img('truck', '상자를 가득 실은 파란 트럭') + '<h1>오고 있는 상자</h1><p>주문하신 것이 어디쯤인지 보여 드립니다.</p>', 'mfk');
  var M = [[/order\/detail/, '주문', '주문하신 내용', ''], [/mileage/, '적립금', '적립금', '모인 것과 쓰신 것을 보여 드립니다.'], [/coupon/, '쿠폰', '쿠폰', '받으신 쿠폰이 여기 모입니다.'], [/addr/, '주소', '받으실 곳', '자주 보내시는 주소를 적어 두세요.'], [/wish/, '찜', '마음에 둔 것', '담아 두신 것을 잊지 않고 있습니다.'], [/likeit/, '후기', '좋아하신 것', ''], [/board_list/, '글', '내가 쓴 글', '남겨 주신 글과 답을 모았습니다.'], [/deposits/, '적립금', '예치금', '']];
  if (on(/^\/myshop\//)) for (var i = 0; i < M.length; i++) if (on(M[i][0])) return top1(M[i][1], M[i][2], M[i][3]);
  if (on(/^\/product\/recent_view/)) return top1('시계', '최근에 보신 것', '');
}
function myIcons() { all('#contents a').forEach(function (a) { var t = a.textContent.trim(); if (!t || t.length > 14 || a.querySelector('svg, img') || a.children.length > 1 || !a.closest('li') || a.closest('.mfk')) return; var c = MF.pickIcon(t); if (c && a.getBoundingClientRect().width > 200) { a.insertAdjacentHTML('afterbegin', c); a.classList.add('mfic-a'); } }); }
/* 민앤팜 고치는 곳(id가 mf-edit인 글)을 읽어 위의 기본값을 바꿉니다. 모르는 줄은 그냥 지나가므로 잘못 적어도 화면이 깨지지 않습니다 */
MF.read = function (text) {
  var esc = function (v) { return v.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var out = [], now; (text || '').split(/\r?\n/).forEach(function (l) {
    l = l.trim(); if (!l || l.charAt(0) === '#') return; var m = l.match(/^\[\s*(.+?)\s*\]$/); if (m) { out.push(now = { 이름: m[1], 줄: [] }); return; }
    m = l.match(/^([^:：]+)[:：]\s*(.*)$/); if (m && now) now.줄.push([m[1].replace(/\s/g, ''), m[2].split(/\s*[|｜]\s*/).map(function (x) { return esc(x.trim()); })]);
  }); return out;
};
/* 이야기 칸: 이름 → 주소, 표지, 소개, 아직 글이 없을 때 */
MF.kinds = { '이웃 농가': ['farm', 'hero-field', '아는 농가를 찾아가 밭과 사람을 담아요.', '첫 이야기를 준비하고 있어요'], '숨은 명소': ['spot', 'film-map', '동네 사람만 아는 고흥을 보여 드려요.', '첫 이야기를 준비하고 있어요'], '고흥 칼럼': ['read', 'd-yuja', '', ''], 일상: ['', 'd-sea', '', ''] };
MF.kind = function (k) { return MF.story('goheung&c=' + MF.kinds[k][0]); };
MF.tales = []; MF.tale = function (t) { return MF.story('tale&k=' + encodeURIComponent(t.name)); };
MF.edit = function (text) {
  var ONE = { 한줄: 's', 제목: 'h', 설명: 'say', 제철글: 'when', 먹는방법제목: 'eatT', 주의: 'warn' }, TWO = { 깨알상식: 'tip', 받으시면: 'box', 버튼: 'link' }, MANY = { 표: 'fact', 고르기와보관: 'know' }; /* 움직이는 사진: 사진 | 글 | 다가갈 곳(가로,세로,배율) */
  var some = function (v) { return v.some(Boolean); }, http = function (v) { return /^(https?:\/\/|\/)/.test(v) ? v : ''; };
  MF.read(text).forEach(function (S0, no) {
    var name = S0.이름.replace(/\s/g, ''), L = {}; S0.줄.forEach(function (x) { (L[x[0]] = L[x[0]] || []).push(x[1]); });
    var list = function (k) { return (L[k] || []).filter(some); }, one = function (k) { return L[k][0].join(' | '); };
    if (name === '기본') {
      ['유튜브', '인스타그램', '블로그', '카카오톡'].forEach(function (k) { if (L[k] && (one(k) || k !== '블로그')) SET[k] = http(one(k)); });
      for (var fm = 1; fm <= 12; fm++) if (L['첫화면' + fm + '월']) SET.첫화면[fm] = L['첫화면' + fm + '월'][0];
      for (fm = 1; fm <= 12; fm++) if (L['축제' + fm + '월']) SET.축제[fm] = list('축제' + fm + '월').filter(function (x) { return x[0]; }).map(function (x) { return [x[0], x[1] || '', x[2] || '', '', '', x[3] || '', x[4] || '']; }); /* 축제 5월: 이름 | 때 | 곳 | 한 줄 | 그림. 비워 두면 그 달 축제가 사라집니다 */
      ['다큐영상', '모델표시', '빈상자', '준비중'].forEach(function (k) { if (L[k] && (one(k) || k === '다큐영상')) SET[k] = one(k); });
      if (L.감출상품) SET.감출상품 = one('감출상품').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      if (L.쇼츠) SET.쇼츠 = list('쇼츠').map(function (x) { return [x[0], x[1] || '']; });
      if (L.포인트색 && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(one('포인트색'))) H.style.setProperty('--y', one('포인트색'));
      return;
    }
    if (name === '제철') { for (var m = 1; m <= 12; m++) if (L[m + '월']) SET.제철[m] = one(m + '월'); return; }
    if (name === '분류번호') { Object.keys(L).forEach(function (k) { SET.분류[k] = one(k).replace(/\D/g, ''); }); return; }
    if (name === '여행지') { var T = list('여행지').filter(function (x) { return x[1]; }).map(function (x) { return [x[0], x[1], x[2] || '', x[3] || '']; }); if (T.length > 2) SET.여행지 = T; return; }
    var tm = S0.이름.match(/^(농가|명소|일상|칼럼)\s*[:：]\s*(.+)$/); /* 이웃 농가와 숨은 명소. 글, 사진, 영상은 적은 순서대로 이어집니다 */
    if (tm) {
      var flow = S0.줄.filter(function (x) { return /^(글|사진|영상)$/.test(x[0]) && x[1].some(Boolean); }), kind = { 농가: '이웃 농가', 명소: '숨은 명소', 일상: '일상', 칼럼: '고흥 칼럼' }[tm[1]], cover = flow.filter(function (x) { return x[0] === '사진'; })[0]; if (L.보이기 && /^(아니|숨|x|no|n$)/i.test(one('보이기'))) return;
      var tn = tm[2].replace(/[<>&"]/g, ''), g = function (k) { return L[k] ? one(k) : ''; };
      MF.tales.push({ kind: kind, blog: http(g('블로그')), name: tn, h: g('제목') || tn, at: g('동네'), s: g('한줄'), way: g('가는길'), cover: cover ? cover[1][0] : MF.kinds[kind][1], flow: flow.filter(function (x) { return x !== cover; }), has: g('나는것').split(',').map(function (x) { return x.trim(); }).filter(Boolean) }); return;
    }
    var X = MF.items[name];
    if (!X) { if (!L.한줄 && !L.설명 && !L.사진) return; X = MF.items[name] = { i: 'new' + no, s: '', say: '', h: name, me: 'hero-field', pics: ['hero-field'], face: 'hero-field', thumb: 'hero-field' }; } /* 새 먹거리 */
    Object.keys(ONE).forEach(function (k) { if (L[k]) X[ONE[k]] = one(k); });
    Object.keys(TWO).forEach(function (k) { if (L[k]) X[TWO[k]] = L[k][0][1] ? [L[k][0][0], L[k][0].slice(1).join(' | ')] : null; });
    if (L.움직이는사진) X.move = list('움직이는사진').filter(function (x) { return x[0]; }); if (L.움직이는사진제목) X.moveT = one('움직이는사진제목');
    Object.keys(MANY).forEach(function (k) { if (L[k]) X[MANY[k]] = list(k).map(function (x) { return [x[0], x.slice(1).join(' | ')]; }); });
    if (X.link && !http(X.link[1])) X.link = null; if (X.fact && !X.fact.length) X.fact = null;
    var step = function (x) { return x[2] ? [x[0], x[1] || '', x[2]] : [x[0], x[1] || '']; };
    if (L.먹는방법) { var e = list('먹는방법').map(step); if (!X.eat && X.w && X.w.t) X.w.t = e; else X.eat = e; }
    if (X.eat && (L.도움말 || L.도움말제목)) { var t = list('도움말').map(step), w = X.w || {}; if (w.r) { if (L.도움말제목 && one('도움말제목')) w.q = one('도움말제목'); } else X.w = t.length ? { q: L.도움말제목 ? one('도움말제목') : w.q || '알아 두면 좋은 것', t: t, n: w.n } : null; }
    var f = list('사진').map(function (x) { return x[0]; }); if (f.length) { var was = X.pics ? X.pics[0] : 'f-' + X.i; X.pics = f; if (f[0] !== was) { X.face = f[0]; if (X.thumb || MF.own(f[0])) X.thumb = f[0]; delete X.big; } }
    if (L.보이기) X.off = /^(아니|숨|x|no|n$)/i.test(one('보이기'));
  });
};
function run() {
  var ed = D.getElementById('mf-edit'); if (ed) try { MF.edit(ed.textContent); } catch (e) { if (W.console) console.warn('민앤팜 고치는 곳을 읽지 못해 기본값으로 보여 줍니다', e); }
  H.style.setProperty('--ai', '"' + SET.모델표시.replace(/&quot;/g, '') + '"');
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
  if (MF.empty) MF.empty(); MF.none();
  ko();
  H.classList.add('mf-ok');
}
if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
})(window, document);
