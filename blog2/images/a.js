/* 주소와 카테고리 이름을 보고 화면 종류를 미리 정합니다 (깜빡임 방지) */
(function(){
var b=document.body,d=b.dataset;
function seg(){try{return decodeURIComponent(location.pathname).split('/').filter(Boolean)}catch(e){return[]}}
window.MF={
seg:seg(),
part:function(name){
var n=String(name||'').split('/')[0].trim();
return !n?'':n===d.vlog?'vlog':n===d.farm?'farm':n===d.spot?'spot':n===d.column?'column':({'브이로그':'vlog','칼럼':'column','포트폴리오':'folio'})[n]||'';
},
set:function(p){if(p)b.setAttribute('data-part',p)}
};
if(MF.seg[0]==='category')MF.set(MF.part(MF.seg[1]));
if(b.id==='tt-body-index'&&/[?&]page=([2-9]|\d\d)/.test(location.search))b.classList.add('paged');
})();


/* ───────── 문구와 그림은 여기서 고칩니다 ───────── */
var TOP=`
<nav class="hd-nav" aria-label="주 메뉴"><a href="/category/일상" data-nav="vlog">일상</a><a href="/category/이웃 농가" data-nav="farm">이웃 농가</a><a href="/category/숨은 명소" data-nav="spot">숨은 명소</a><a href="/category/고흥 칼럼" data-nav="column">고흥 칼럼</a></nav>
<button class="ic hd-menu" type="button" id="menuOpen" aria-label="메뉴 열기" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button>
<a class="logo" href="/"><img src="{B}ear-b.png" alt="" width="34" height="33"><span>minanfarm</span></a><div class="hd-r">
<a class="hd-shop" href="https://minanfarm.cafe24.com/" target="_blank" rel="noopener">쇼핑몰</a>
<button class="ic" type="button" id="searchOpen" aria-label="검색 열기" aria-expanded="false" aria-controls="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/></svg></button></div>
`;
var SEARCH=`
<button class="ic ov-x" type="button" data-close aria-label="검색 닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button><form class="sf" id="sf" action="/search" role="search"><label for="sq">무엇을 찾으세요?</label><div><input id="sq" type="search" autocomplete="off" placeholder="나로우주센터, 남열, 녹동">
<button type="submit">검색</button></div></form>
`;
var MENU=`
<button class="ic ov-x" type="button" data-close aria-label="메뉴 닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button>
<nav class="mn-a" aria-label="전체 메뉴"><a href="/category/일상">일상</a><a href="/category/이웃 농가">이웃 농가</a><a href="/category/숨은 명소">숨은 명소</a><a href="/category/고흥 칼럼">고흥 칼럼</a><a href="https://minanfarm.cafe24.com/" target="_blank" rel="noopener">쇼핑몰</a></nav>
`;
var HOME=`
<section class="cv" aria-label="첫 화면">
<div class="cv-p" role="img" aria-label="고흥우주발사전망대 손그림. 선으로 그린 뒤 색이 번집니다"><img src="{B}g-line.jpg" alt=""><img class="c" src="{B}g-tower.jpg" alt=""></div>
<div class="cv-t"><h1>고흥을<br>적습니다</h1>
<p>사람과 길, 바다를<br>글과 그림으로 남겨요.</p></div></section>
<section class="wk" aria-label="고흥 이야기">
<article class="w1" data-feed="spot" data-max="2"><a class="wi" href="/category/숨은 명소"><img src="{B}g-sand.jpg" alt="손으로 그린 고흥의 해변" loading="lazy"></a>
<div class="wt"><h2><a href="/category/숨은 명소">숨은 명소</a></h2>
<p>동네 사람만 아는 고흥을 보여 드려요.</p><div class="fd"></div><p class="fb">첫 이야기를 준비하고 있어요</p></div></article>
<article class="w2" data-feed="farm" data-max="2"><a class="wi" href="/category/이웃 농가"><img src="{B}g-gate.jpg" alt="손으로 그린 시골집 대문" loading="lazy"></a>
<div class="wt"><h2><a href="/category/이웃 농가">이웃 농가</a></h2>
<p>아는 농가를 찾아가 밭과 사람을 담아요.</p><div class="fd"></div><p class="fb">첫 이야기를 준비하고 있어요</p></div></article>
<article class="w3" data-feed="vlog" data-max="2"><a class="wi" href="/category/일상"><img src="{B}g-room.jpg" alt="손으로 그린 전망대 창가" loading="lazy"></a>
<div class="wt"><h2><a href="/category/일상">일상</a></h2>
<p>밭에서, 바다에서, 외양간에서 보낸 하루예요.</p><div class="fd"></div><p class="fb">첫 이야기를 준비하고 있어요</p></div></article>
<article class="w4">
<div class="wt"><h2><a href="/category/고흥 칼럼">고흥 칼럼</a></h2>
<p>사람과 길, 계절에 대해 천천히 써요.</p><a class="more" href="/category/고흥 칼럼">모두 읽기</a></div><a class="wi" href="/category/고흥 칼럼"><img src="{B}g-map.jpg" alt="손으로 그린 고흥 남쪽 바다와 들판" loading="lazy"></a></article></section>
<section class="by" id="maehwa">
<p><b>쓰는 사람, 허클</b>고흥에서 농사지으며<br>보고 들은 것을 적어요.</p><div><img src="{B}face.jpg" alt="단발머리 모델 민" loading="lazy">
<p><b>가끔 나오는 사람, 민</b>글 속 사진에 나와요.<br>AI로 만든 모델이에요.</p></div></section>
`;
var FOOT=`
<a class="logo" href="/"><img src="{B}logo-w.png" alt="MIN AND THE FARM" width="150" height="110"><span>minanfarm</span></a>
<div class="ft-c">
<p><b>이야기</b><a href="/category/일상">일상</a><a href="/category/이웃 농가">이웃 농가</a><a href="/category/숨은 명소">숨은 명소</a><a href="/category/고흥 칼럼">고흥 칼럼</a></p>
<p><b>둘러보기</b><a href="/tag">태그</a><a href="/guestbook">방명록</a><a href="/rss">RSS</a></p>
<p><b>링크</b><a href="https://minanfarm.cafe24.com/" target="_blank" rel="noopener">쇼핑몰</a></p></div>
<div class="ft-b">
<p>이 사이트의 모델 민은 AI로 만든 가상인물입니다.</p>
<p>전망대와 바닷가 손그림은 한국관광공사 사진을 바탕으로 그렸습니다. 원본 사진 ⓒ한국관광콘텐츠랩 (공공누리 제1유형)</p>
<p>© minanfarm</p></div>
`;
/* ─────────────────────────────────────────── */
(function(){
var BASE=(document.currentScript&&document.currentScript.src||'').replace(/a\.js.*$/,'');
function $(i){return document.getElementById(i)}
function h(x){return x.split('{B}').join(BASE)}
MF.top=function(){$('hd').innerHTML=h(TOP);$('search').innerHTML=h(SEARCH);$('menu').insertAdjacentHTML('afterbegin',h(MENU))};
MF.home=function(){var b=document.body,e=$('home');if(b.id!=='tt-body-index'||b.classList.contains('paged'))e.parentNode.removeChild(e);else e.innerHTML=h(HOME)};
MF.foot=function(){$('ft').innerHTML=h(FOOT)};
})();
MF.list=function(){
var b=document.body,s=document.getElementById('ls'),st=s.dataset.style,t=s.querySelector('h1'),k=MF.seg[0];
if(b.id==='tt-body-index')return;
if(k==='category'){
if(/^(vlog|farm|spot|column|folio|basic)$/.test(st))MF.set(st);
var n=MF.seg.slice(1);if(n.length>1){t.textContent=n[n.length-1]}
}else if(k==='tag'||b.id==='tt-body-tag'){
var g=(MF.seg[1]||s.dataset.name||'').replace(/\s/g,'');
b.setAttribute('data-tag',g==='만드는법'?'make':g==='깨알상식'?'fact':g==='상품이야기'?'item':'');
t.textContent={만드는법:'만드는 법',깨알상식:'깨알 상식',상품이야기:'상품 이야기'}[g]||'#'+(MF.seg[1]||s.dataset.name);
}else if(k==='search'||b.id==='tt-body-search'){t.textContent='‘'+s.dataset.name+'’ 검색 결과'}
};
MF.post=function(){MF.set(MF.part(document.getElementById('post').dataset.cat)||'basic')};
