/* 민앤팜 이야기 화면: 농부의 하루, 고흥 칼럼, 남열 해변, 유자청, 계절 박스, 소개 */
(function (W, D) {
'use strict';
var MF = W.MF, I = MF.ico, SET = MF.set, img = MF.img, ai = MF.ai, S = MF.story, el = D.getElementById('mf-home');
var $ = function (s) { return el.querySelector(s); }, all = function (s) { return Array.prototype.slice.call(el.querySelectorAll(s)); };
function btn(h, t, c) { return '<a class="mf-btn ' + (c || '') + '" href="' + h + '">' + t + I.arrow + '</a>'; }
function press(sel, i) { all(sel).forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); }
var KTO = '<p class="mfs-c">사진 ⓒ한국관광콘텐츠랩 (공공누리 제3유형)</p>';
var P = {
day: ['농부의 하루', function () {
  var T = [
    ['5:00', '김 바다로 나가는 새벽', '해보다 먼저 일어납니다. 바람부터 살피고 나갈지 정합니다.', 'd-sea', 1, '#14181F', '#fff'],
    ['7:30', '소 밥부터 챙깁니다', '사람 아침은 그다음입니다. 한 마리씩 얼굴을 보고 지나갑니다.', 'd-barn', 1, '#E9DFC9'],
    ['10:00', '유자를 땁니다', '안개가 걷히면 가위를 듭니다. 꼭지는 짧게 자릅니다.', 'd-yuja', 1, '#F6F2E6'],
    ['14:00', '상자를 닫습니다', '오전에 딴 것을 고르고, 하나씩 담고, 택배차를 기다립니다.', 'pack', 1, '#fff'],
    ['17:30', '하루가 바다로 집니다', '트럭을 세우고 잠깐 봅니다. 내일 날씨가 저기 있습니다.', 'truck', 0, '#EBC39F'],
    ['21:00', '오늘을 적습니다', '이 일기는 이 시간에 씁니다. 못 쓰는 날도 있습니다.', 'write', 0, '#F2E3BF']];
  el.innerHTML = '<section class="mfd-p"><div class="mfd-v"></div><div class="mfd-x"><h1>농부의 하루</h1><div class="mfd-t"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56"/><path d="M60 10v7M60 103v7M10 60h7M103 60h7"/><path class="h" d="M60 60V34"/><path class="m" d="M60 60V20"/></svg><output for="mfd-r"></output></div><h2 aria-live="polite"></h2><p></p><label for="mfd-r">시간을 옮겨 보세요</label><input id="mfd-r" type="range" min="0" max="5" value="1"></div></section>' + (SET.블로그 ? '<section class="mfs-e"><h2>더 긴 일기는 블로그에 있습니다</h2>' + btn(SET.블로그, '블로그 가기') + '</section>' : '');
  var sec = $('.mfd-p'), r = $('#mfd-r');
  T.forEach(function (t) { new Image().src = MF.base + t[3] + '.webp'; });
  var set = function (i) {
    var t = T[i], h = t[0].split(':').map(Number); sec.style.background = t[5]; sec.style.color = t[6] || '#000';
    $('.mfd-v').innerHTML = t[4] ? ai(t[3], t[1] + ' 모델 민') : img(t[3], t[1], 'd'); $('output').textContent = t[0]; $('h2').textContent = t[1]; $('.mfd-x > p').textContent = t[2];
    $('.h').style.transform = 'rotate(' + (h[0] % 12 * 30 + h[1] * .5) + 'deg)'; $('.m').style.transform = 'rotate(' + h[1] * 6 + 'deg)'; r.setAttribute('aria-valuetext', t[0] + ' ' + t[1]);
  };
  r.oninput = function () { set(+r.value); }; set(1);
}],
goheung: ['고흥 칼럼', function () {
  var C = [['새벽 바다', 'd-sea'], ['안개 낀 밭', 'd-yuja'], ['아침 축사', 'd-barn'], ['상자를 닫다', 'pack']];
  el.innerHTML = '<article class="mfc"><header><h1>유자가 익는 계절,<br>고흥의 겨울</h1>' + ai('d-yuja', '유자를 따는 모델 민', 'w') + '</header><div class="mfc-b"><div class="mfc-z" role="group" aria-label="글자 크기"><button type="button">가</button><button type="button">가</button><button type="button">가</button></div>' +
    '<p>겨울이 오면 밭 색이 바뀝니다. 잎은 짙어지고 열매는 노래집니다. 멀리서 보면 나무마다 등을 켜 둔 것 같습니다.</p><p>유자는 손으로 땁니다. 가지에 가시가 있어 두꺼운 장갑을 끼고, 꼭지를 짧게 자릅니다. 꼭지가 길면 상자 안에서 옆에 있는 유자를 찌릅니다.</p>' + img('hero-field', '안개 낀 유자밭의 아침') + '<p>따고 나면 그날 안에 고릅니다. 모양이 고른 것은 생과로, 상처가 있는 것은 청으로 갑니다.</p><p class="mfc-w">글 허클</p>' + btn(MF.go('유자'), '이 글에 나온 유자') + '</div></article>' +
    '<section class="mfm"><div class="mfm-v"></div><div class="mfm-t"><h2>고흥, 바다와 밭 사이</h2><p>새벽에는 바다로 나가고, 해가 뜨면 밭으로 갑니다. 고흥 사람들의 하루는 두 번 시작됩니다.</p></div><div class="mfm-n" role="group" aria-label="장면 고르기">' + C.map(function (c) { return '<button type="button">' + c[0] + '</button>'; }).join('') + '</div></section>' +
    '<section class="mfs-e"><h2>남열로 떠나 볼까요</h2>' + btn(S('travel'), '남열 해변 보기') + '</section>';
  var z = function (i) { press('.mfc-z button', i); $('.mfc-b').style.setProperty('--z', [.9, 1, 1.2][i]); }; all('.mfc-z button').forEach(function (b, i) { b.onclick = function () { z(i); }; }); z(1);
  var sc = function (i) {
    press('.mfm-n button', i); $('.mfm-v').innerHTML = ai(C[i][1], C[i][0] + ' 모델 민', 'w') + (SET.다큐영상 && i === 0 ? '<button type="button" class="mfm-p" aria-label="영상 보기">' + I.play + '</button>' : '');
    var p = $('.mfm-p'); if (p) p.onclick = function () { $('.mfm-v').innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + SET.다큐영상 + '?autoplay=1" title="고흥, 바다와 밭 사이" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>'; };
  };
  all('.mfm-n button').forEach(function (b, i) { b.onclick = function () { sc(i); }; }); sc(0);
}],
travel: ['남열해돋이해수욕장', function () {
  var A = [['해돋이', 'k-sunrise', '바다 위로 떠오르는 해와 해변에 모인 사람들'], ['곶과 전망대', 'k-cape', '초록 곶 위의 고흥우주발사전망대와 바다'], ['여름 해변', 'k-beach', '파라솔이 놓인 여름 백사장'], ['전망대', 'k-tower', '하늘에서 본 고흥우주발사전망대']];
  var F = [['백사장', '길이 700m, 뒤로 곰솔 250여 그루'], ['여는 때', '언제나, 쉬는 날 없음'], ['들어가는 값', '무료'], ['주차', '약 300대'], ['시설', '화장실, 샤워장, 급수대'], ['문의', '영남면사무소 <a href="tel:061-830-6368">061-830-6368</a>']];
  var R = [['해 뜨기 30분 전', '남열해돋이해수욕장', '1월 1일에는 해맞이 행사가 열립니다.'], ['문 여는 시간에', '고흥우주발사전망대', '맨 위층 바닥이 천천히 돌아 바다를 한 바퀴 봅니다.'], ['점심', '과역 기사식당 거리', '삼겹살 백반이 이름난 곳입니다.']];
  el.innerHTML = '<section class="mft"><div class="mft-v"></div><div class="mft-n" role="group" aria-label="사진 고르기">' + A.map(function (a) { return '<button type="button">' + a[0] + '</button>'; }).join('') + '</div>' + KTO + '</section>' +
    '<section class="mft-b"><div><h1>남열해돋이<br>해수욕장</h1><p>앞을 막는 섬이 없어 해가 바다에서 바로 떠오릅니다. 같은 이유로 파도가 높아 서퍼들이 찾습니다.</p>' + btn('https://map.kakao.com/link/search/' + encodeURIComponent('남열해돋이해수욕장'), '지도에서 보기') + '</div><div><dl>' + F.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl><p class="mfs-c">한국관광공사 안내 기준. 가기 전에 전화로 확인하세요.</p></div></section>' +
    '<section class="mft-r"><h2>해 뜨는 날의 반나절</h2><ol>' + R.map(function (r) { return '<li><span>' + r[0] + '</span><h3>' + r[1] + '</h3><p>' + r[2] + '</p></li>'; }).join('') + '</ol></section>' +
    '<section class="mfs-e"><h2>이 바다 가까이에서 난 것들</h2><div class="mfp-r">' + ['김', '미역', '유자'].map(function (k) { return '<a href="' + MF.go(k) + '">' + MF.thumb(k) + k + '</a>'; }).join('') + '</div></section>';
  var set = function (i) { press('.mft-n button', i); $('.mft-v').innerHTML = img(A[i][1], A[i][2], '', 1); }; all('.mft-n button').forEach(function (b, i) { b.onclick = function () { set(i); }; }); set(0);
}],
recipe: ['유자청 담그기', function () {
  var T = [['씻고 말리기', '굵은소금으로 껍질을 문질러 씻고, 물기를 완전히 말립니다. 물이 남으면 상합니다.'], ['씨 빼기', '반으로 갈라 씨를 모두 뺍니다. 씨가 들어가면 쓴맛이 납니다.'], ['채썰기', '껍질을 가늘게 썹니다. 속은 잘게 다져 함께 넣습니다.'], ['설탕에 버무리기', '같은 무게의 설탕을 넣고 고루 섞습니다.'], ['병에 담기', '끓는 물로 소독해 말린 병에 담고, 맨 위를 설탕으로 덮습니다.'], ['기다렸다 마시기', '설탕이 녹으면 냉장고로 옮깁니다. 보름쯤 지나면 맛이 듭니다.']];
  el.innerHTML = '<section class="mfr"><div class="mfr-h"><div><h1>유자청 담그기</h1><p>재료는 유자와 설탕, 둘뿐입니다. 한나절 손을 쓰면 겨울 내내 마십니다.</p><label for="mfr-r">손질한 유자가 얼마나 되나요</label><input id="mfr-r" type="range" min="1" max="10" value="2"><p class="mfr-o" aria-live="polite"></p></div>' + ai('r-yuja', '유자를 써는 모델 민') + '</div>' +
    '<ol>' + T.map(function (t, i) { return '<li><button type="button" aria-pressed="false">' + img('r' + (i + 1), '') + '<b>' + (i + 1) + '. ' + t[0] + '</b><span>' + t[1] + '</span></button></li>'; }).join('') + '</ol><p class="mfr-l" aria-live="polite"></p></section><section class="mfs-e"><h2>유자부터 고르기</h2>' + btn(MF.go('유자'), '유자 보러 가기') + '</section>';
  var r = $('#mfr-r'), up = function () { var k = r.value * .5, t = k < 1 ? '500g' : k + 'kg'; $('.mfr-o').innerHTML = '유자 <b>' + t + '</b>, 설탕 <b>' + t + '</b>, 500ml 병 <b>약 ' + Math.ceil(k * 1.6 / .5) + '개</b>'; r.setAttribute('aria-valuetext', t); }; r.oninput = up; up();
  var left = function () { var n = all('li button[aria-pressed=true]').length; $('.mfr-l').textContent = n === 6 ? '다 됐습니다. 이제 기다리는 일만 남았어요.' : n ? 6 - n + '단계 남았습니다.' : '끝낸 단계를 누르면 줄을 그어 드립니다.'; };
  $('ol').onclick = function (e) { var b = e.target.closest('button'); if (b) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); left(); } }; left();
}],
box: ['계절 박스', function () {
  var B = [['봄', 'b-spring', '김, 미역'], ['여름', 'b-summer', '햇마늘'], ['가을', 'b-autumn', '석류, 햅찹쌀'], ['겨울', 'b-winter', '유자, 유자청']], m = new Date().getMonth(), now = m < 2 || m > 10 ? 3 : m < 5 ? 0 : m < 8 ? 1 : 2;
  el.innerHTML = '<section class="mfb"><div class="mfb-v"></div><div class="mfb-t"><h1>계절마다 한 상자</h1><p>그런 날을 준비하고 있어요.</p><div class="mfb-n" role="group" aria-label="계절 고르기">' + B.map(function (b) { return '<button type="button">' + b[0] + '</button>'; }).join('') + '</div><p class="mfb-i" aria-live="polite"></p><p class="mfs-c">구성은 그해 수확에 따라 조금씩 달라집니다.</p>' + btn(MF.go('박스'), '상자 보러 가기', 'k') + '</div></section>';
  var set = function (i) { press('.mfb-n button', i); $('.mfb-v').innerHTML = ai(B[i][1], B[i][0] + ' 상자와 모델 민'); $('.mfb-i').innerHTML = '<b>' + B[i][0] + ' 상자</b>' + B[i][2]; }; all('.mfb-n button').forEach(function (b, i) { b.onclick = function () { set(i); }; }); set(now);
}],
about: ['민앤팜 소개', function () {
  el.innerHTML = '<section class="mfa"><h1><img class="mfa-l" src="' + MF.base + 'logo.webp" alt="민앤팜 로고 MIN AND THE FARM" width="200" height="146">이력서</h1><dl><div><dt>이름</dt><dd>민앤팜 (minanfarm)</dd></div><div><dt>쓰는 사람</dt><dd>허클</dd></div><div><dt>사는 곳</dt><dd>고흥 · 보성</dd></div><div><dt>준비하는 것</dt><dd>유자, 석류, 마늘, 찹쌀, 김, 미역</dd></div><div><dt>키우는 것</dt><dd>소도 키워요. 여기서 팔지는 않아요.</dd></div><div><dt>잘하는 것</dt><dd>나쁜 해에는 나쁘다고 적어요.</dd></div><div><dt>못하는 것</dt><dd>글씨요. 악필이라 손편지는 못 넣어요.</dd></div><div><dt>하고 싶은 것</dt><dd>아는 농가와 숨은 명소 소개하기</dd></div></dl>' +
    '<div class="mfa-s"><h2>자기소개</h2><p>고흥에서 농사짓는 작은 집이에요. 고흥을 보여 드리고, 고흥의 맛도 보여 드리고 싶어요.</p><p>때가 되면 거둔 것을 직접 보내 드릴게요. 이웃집 농산물도 함께 올리려고 준비하고 있어요. 누가 길렀는지는 꼭 적어 둘게요.</p><p>농사 이야기, 고흥 이야기도 적어요. 물건보다 이야기를 먼저 읽으셔도 좋아요.</p><p class="mfa-n">민앤팜 허클</p></div></section>' +
    '<section class="mfs-e"><h2>면접은 언제든 환영이에요</h2><div>' + (SET.카카오톡 ? btn(SET.카카오톡, '카카오톡 문의', 'k') : '') + btn(MF.shop(), '먹거리 보기') + '</div></section>';
}]
};
P.item = ['미리 보기', function () { /* 아직 팔지 않는 상품의 상세 화면을 미리 봅니다. 주소 예: /index.html?p=item&k=peach */
  var id = (location.search.match(/[?&]k=(\w+)/) || [])[1], k = Object.keys(MF.items).filter(function (x) { return MF.items[x].i === id; })[0] || '복숭아', X = MF.items[k];
  P.item[0] = k; D.title = k + ' | 민앤팜';
  el.innerHTML = '<div class="mfz"><div class="mfz-b"><div class="mfz-i"><h1>' + k + '</h1>' + (MF.wait(k) ? X.when ? '<p class="mfz-w">' + X.when + '</p>' : '' : '<p class="mfz-w now">지금 제철</p>') + '<p>' + X.s + '</p><p class="mfz-g">' + SET.준비중 + '</p>' + (SET.카카오톡 ? btn(SET.카카오톡, '카카오톡으로 소식 받기') : '') + ((X.pics || ['f']).every(MF.own) ? '' : '<p class="mfz-n">사진은 AI로 만든 예시입니다. 받으시는 상품과 모양, 크기가 다를 수 있습니다.</p>') + '</div></div></div>';
  var z = el.firstChild; z.insertBefore(MF.gal(MF.shots(k), k), z.firstChild); z.lastChild.appendChild(MF.goods(k));
}];
/* 고흥을 보다: 이웃 농가, 숨은 명소, 고흥 칼럼. 이야기는 고치는 곳의 [농가: 이름], [명소: 이름], [칼럼: 이름], [일상: 이름] 에서 옵니다 */
function card(h, f, i, t, p, name) { return '<a href="' + h + '">' + MF.pic(f, name || '') + '<div><i>' + i + '</i><h2>' + t + '</h2><p>' + p + '</p><b>이야기 보기' + I.arrow + '</b></div></a>'; }
function cards(k) { return MF.tales.filter(function (t) { return k ? t.kind === k : t.kind !== '일상'; }).map(function (t) { return card(MF.tale(t), t.cover, t.kind + (t.at ? ' · ' + t.at : ''), t.h, t.s, t.name); }).join(''); }
P.column = P.goheung;
P.goheung = ['고흥을 보다', function () {
  var K = ['이웃 농가', '숨은 명소', '고흥 칼럼'], c = (location.search.match(/[?&]c=(\w+)/) || [])[1];
  var own = card(S('column'), 'd-yuja', '고흥 칼럼', '유자가 익는 계절, 고흥의 겨울', '겨울이 오면 밭 색이 바뀝니다.', '유자를 따는 모델 민') + card(S('travel'), 'film-sand', '고흥 칼럼 · 영남면', '앞을 막는 섬이 없는 바다', '남열해돋이해수욕장', '손으로 그린 남열 해변');
  el.innerHTML = '<section class="mfgt"><header><h1>고흥을 보다</h1><p>사람을 만나고, 숨은 곳을 걸어요.</p><div class="mfgt-n" role="group" aria-label="이야기 고르기"><button type="button">모두</button>' + K.map(function (k) { return '<button type="button">' + k + '</button>'; }).join('') + '</div></header><div class="mfgt-l"></div></section>';
  var soon = function (k) { var x = MF.kinds[k]; return '<div class="mfgt-0">' + MF.pic(x[1], '') + '<div><i>' + k + '</i><h2>' + x[3] + '</h2><p>' + x[2] + '</p>' + (SET.블로그 ? btn(SET.블로그, '블로그에서 먼저 보기') : '') + '</div></div>'; };
  var show = function (i) { press('.mfgt-n button', i); var k = K[i - 1]; $('.mfgt-l').innerHTML = (cards(k) || (i === 1 || i === 2 ? soon(k) : '')) + (i === 0 || i === 3 ? own : ''); };
  all('.mfgt-n button').forEach(function (b, i) { b.onclick = function () { show(i); if (W.history.replaceState) history.replaceState(null, '', i ? MF.kind(K[i - 1]) : S('goheung')); }; });
  show(Math.max(0, K.map(function (k) { return MF.kinds[k][0]; }).indexOf(c) + 1));
}];
var day0 = P.day[1]; P.day[1] = function () { day0(); var h = cards('일상'); if (h) el.insertAdjacentHTML('beforeend', '<section class="mfgt"><header><h2>일상 기록</h2></header><div class="mfgt-l">' + h + '</div></section>'); };
P.tale = ['고흥을 보다', function () {
  var k = ''; try { k = decodeURIComponent((location.search.match(/[?&]k=([^&]*)/) || [])[1] || ''); } catch (e) {}
  var n = Math.max(0, MF.tales.map(function (t) { return t.name; }).indexOf(k)), t = MF.tales[n]; if (!t) return P.goheung[1]();
  P.tale[0] = t.h; D.title = t.h + ' | 민앤팜'; var h = '', F = t.flow;
  for (var i = 0; i < F.length; i++) {
    var v = F[i][1], cap = function (c) { return c ? '<figcaption>' + c + '</figcaption>' : ''; };
    if (F[i][0] === '글') h += '<p>' + v.join(' | ') + '</p>';
    else if (F[i][0] === '영상') h += '<figure class="v"><iframe src="https://www.youtube-nocookie.com/embed/' + v[0].replace(/[^\w-]/g, '') + '" title="' + (v[1] || t.h) + '" loading="lazy" allow="encrypted-media; fullscreen" allowfullscreen></iframe>' + cap(v[1]) + '</figure>';
    else if (F[i + 1] && F[i + 1][0] === '사진') { h += '<div class="two">' + [v, F[++i][1]].map(function (x) { return '<figure>' + MF.pic(x[0], x[1] || '') + cap(x[1]) + '</figure>'; }).join('') + '</div>'; }
    else h += '<figure>' + MF.pic(v[0], v[1] || '') + cap(v[1]) + '</figure>';
  }
  var has = t.has.filter(function (x) { return MF.items[x] && !MF.items[x].off; }), rest = MF.tales.slice(n + 1).concat(MF.tales.slice(0, n)).filter(function (x) { return (x.kind === '일상') === (t.kind === '일상'); }), next = rest.filter(function (x) { return x.kind !== t.kind; })[0] || rest[0];
  el.innerHTML = '<article class="mfgy"><header>' + MF.pic(t.cover, t.name, 1) + '<div><i>' + t.kind + (t.at ? ' · ' + t.at : '') + '</i><h1>' + t.h + '</h1><p>' + t.s + '</p></div></header><div class="mfgy-b' + (h ? '' : ' e') + '">' + h + (/^k-/.test(t.cover) || F.some(function (x) { return /^k-/.test(x[1][0]); }) ? KTO.replace('"mfs-c"', '"mfs-c" style="padding:0 var(--px)!important;max-width:none"') : '') + '</div>' +
    (has.length ? '<section class="mfs-e"><h2>' + (t.kind === '이웃 농가' ? '이 집에서 나는 것' : t.kind === '숨은 명소' ? '가까이에서 나는 것' : '이야기에 나온 것') + '</h2><div class="mfp-r">' + has.map(function (x) { return '<a href="' + MF.story('item&k=' + MF.items[x].i) + '">' + MF.thumb(x) + x + '</a>'; }).join('') + '</div></section>' : '') +
    (t.way ? '<section class="mfs-e"><h2>가는 길</h2>' + btn(/^https?:/.test(t.way) ? t.way : 'https://map.kakao.com/link/search/' + encodeURIComponent(t.way), '지도에서 보기') + '</section>' : '') +
    (t.blog ? '<section class="mfs-e"><h2>블로그에 더 있어요</h2>' + btn(t.blog, '블로그에서 이어 읽기') + '</section>' : '') +
    (next ? '<a class="mfgy-n" href="' + MF.tale(next) + '">' + MF.pic(next.cover, '') + '<span><i>다음 이야기 · ' + next.kind + '</i><b>' + next.h + '</b></span></a>' : '') + '</article>';
}];
var X = P[MF.page] || P.day; D.title = X[0] + ' | 민앤팜'; X[1](); el.style.visibility = 'visible'; W.scrollTo(0, 0);
})(window, document);
