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

MF.home=function(){var b=document.body;if(b.id!=='tt-body-index'||b.classList.contains('paged')){var h=document.getElementById('home');h.parentNode.removeChild(h)}};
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
