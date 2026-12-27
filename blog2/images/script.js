/* 민앤팜 매거진 · 바깥 라이브러리 없이 움직입니다 */
(function(){
'use strict';
var D=document,B=D.body,MF=window.MF||(window.MF={seg:[],part:function(){return''},set:function(){}});
var BASE=(D.currentScript&&D.currentScript.src||'').replace(/script\.js.*$/,'');
var CALM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function $(s,r){return(r||D).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))}
function on(e,t,f,o){if(e)e.addEventListener(t,f,o)}
function safe(f){try{f()}catch(e){if(window.console)console.warn('[민앤팜 스킨]',e)}}

/* 대표 사진: 티스토리 서버에서 알맞은 크기로 받고, 안 되면 원본을 씁니다 */
function thumb(img,w,h){
  var raw=img.getAttribute('data-raw');if(!raw||img.dataset.ok)return;img.dataset.ok=1;
  if(raw.indexOf('//')===0)raw='https:'+raw;
  var first=/(kakaocdn|daumcdn)\.net/.test(raw)&&raw.indexOf('/thumb/')<0?'https://i1.daumcdn.net/thumb/C'+w+'x'+h+'/?fname='+encodeURIComponent(raw):raw;
  img.onerror=function(){if(img.src!==raw&&first!==raw){first=raw;img.src=raw}else{img.onerror=null;img.remove()}};
  img.src=first;
}
function thumbs(r){$$('.ci img',r).forEach(function(i){
  var b=i.closest('.s-folio,[data-part=folio] .ls,[data-part=farm] .ls,[data-part=spot] .ls')||i.closest('.card:first-child')&&i.closest('.s-vlog,[data-part=vlog] .ls');
  if(i.closest('.s-vlog,[data-part=vlog]'))thumb(i,b?1280:640,b?720:360);else thumb(i,b?1200:640,b?900:480);
})}

/* 머리: 첫 화면 위에서는 투명 */
safe(function(){
  var h=$('#hd'),hero=$('#hero');
  function f(){h.classList.toggle('top',!!hero&&scrollY<hero.offsetHeight-160)}
  f();on(window,'scroll',f,{passive:true});
  var p=B.getAttribute('data-part');$$('.hd-nav a').forEach(function(a){if(p&&a.dataset.nav===p){a.classList.add('on');a.setAttribute('aria-current','page')}});
});

/* 메뉴와 검색 */
safe(function(){
  var last;
  function open(o,b){last=b;o.hidden=false;b.setAttribute('aria-expanded','true');B.classList.add('lock');var t=$('input',o)||$('a,button',o);if(t)t.focus()}
  function close(){$$('.ov').forEach(function(o){o.hidden=true});B.classList.remove('lock');if(last){last.setAttribute('aria-expanded','false');last.focus();last=null}}
  on($('#menuOpen'),'click',function(){open($('#menu'),this)});
  on($('#searchOpen'),'click',function(){open($('#search'),this)});
  $$('[data-close]').forEach(function(x){on(x,'click',close)});
  $$('.ov a').forEach(function(a){on(a,'click',function(){last=null;close()})});
  on(D,'keydown',function(e){
    var o=$('.ov:not([hidden])');if(!o)return;
    if(e.key==='Escape')return close();
    if(e.key==='Tab'){var f=$$('a,button,input',o).filter(function(x){return x.offsetParent}),a=f[0],z=f[f.length-1];
      if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}
  });
  on($('#sf'),'submit',function(e){e.preventDefault();var q=$('#sq').value.trim();if(q)location.href='/search/'+encodeURIComponent(q);else $('#sq').focus()});
});

/* 첫 화면: 네 장면이 7초마다 바뀌고, 민이 움직입니다 */
safe(function(){
  var H=$('#hero');if(!H)return;
  var S=$$('.hs',H),T=$$('.hb button:not(.hp)',H),P=$('#heroPause'),cur=0,stop=CALM,vis=true,tm,left=7000,t0,vids={};
  var TALL='(max-width:760px),(max-width:1024px) and (orientation:portrait)',save=navigator.connection&&navigator.connection.saveData,MO=B.hasAttribute('data-motion')&&!CALM&&!save;
  MF.v=function(k,b64){
    var w=vids[k];if(!w||w.el)return;
    var s=atob(b64),n=s.length,u=new Uint8Array(n);while(n--)u[n]=s.charCodeAt(n);
    var v=D.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;
    v.src=URL.createObjectURL(new Blob([u],{type:'video/mp4'}));
    on(v,'playing',function(){v.classList.add('go')});on(v,'error',function(){v.remove()});
    var im=$$('img',w.slide);im[im.length-1].insertAdjacentElement('afterend',v);w.el=v;run();
  };
  function key(s){return matchMedia(TALL).matches?s.dataset.vm:s.dataset.v} /* 휴대폰은 첫 장면만 움직여 데이터를 아낍니다 */
  function load(s){if(!MO||!s)return;var k=key(s);if(!k||vids[k])return;vids[k]={slide:s};var c=D.createElement('script');c.src=BASE+'v-'+k+'.js';c.async=true;c.charset='utf-8';D.head.appendChild(c)}
  function run(){
    Object.keys(vids).forEach(function(k){var w=vids[k];if(!w.el)return;
      if(!stop&&vis&&w.slide===S[cur]){var p=w.el.play();if(p&&p.catch)p.catch(function(){})}else w.el.pause()});
  }
  function tick(){clearTimeout(tm);H.classList.toggle('play',!stop&&vis);H.classList.toggle('stop',stop);if(!stop&&vis){tm=setTimeout(function(){go(cur+1)},7000)}}
  function go(i){
    cur=(i+S.length)%S.length;
    S.forEach(function(s,n){var o=n===cur;s.classList.toggle('on',o);s.inert=!o;if(o)s.removeAttribute('aria-hidden');else s.setAttribute('aria-hidden','true')});
    T.forEach(function(b,n){b.classList.toggle('on',n===cur);b.setAttribute('aria-pressed',n===cur)});
    var tone=S[cur].dataset.tone;H.dataset.tone=tone;$('#hd').dataset.tone=tone;
    load(S[cur]);tick();run();
    setTimeout(function(){load(S[(cur+1)%S.length])},2500);
  }
  T.forEach(function(b,n){on(b,'click',function(){go(n)})});
  on(P,'click',function(){stop=!stop;P.setAttribute('aria-label',stop?'움직임 다시 켜기':'움직임 멈추기');tick();run()});
  var x0=null;
  on(H,'touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  on(H,'touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>50)go(cur+(d<0?1:-1))},{passive:true});
  if('IntersectionObserver'in window)new IntersectionObserver(function(r){vis=r[0].isIntersecting;tick();run()},{threshold:.15}).observe(H);
  on(D,'visibilitychange',function(){vis=!D.hidden;tick();run()});
  if(D.readyState==='complete')go(0);else{tick();$('#hd').dataset.tone='dark';on(window,'load',function(){go(cur)})}
});

/* 첫 화면의 세 갈래: 카테고리 목록을 읽어 와 채웁니다 */
safe(function(){
  var F=$$('[data-feed]');if(!F.length)return;
  function pick(doc,cat){
    var c=$$('.lists .card',doc);if(cat)c=c.filter(function(x){return MF.part(x.dataset.cat)===cat});
    var seen={};return c.filter(function(x){var a=$('a',x),h=a&&a.getAttribute('href');if(!h||seen[h])return false;return seen[h]=1});
  }
  function fill(s,cards){
    var fd=$('.fd',s);if(!cards.length)return;fd.textContent='';
    cards.slice(0,+s.dataset.max).forEach(function(c){var n=D.importNode(c,true);n.classList.remove('alt','dup');$$('img',n).forEach(function(i){delete i.dataset.ok;i.removeAttribute('data-ok')});fd.appendChild(n)});
    thumbs(fd);
  }
  F.forEach(function(s){
    var k=s.dataset.feed,name=B.dataset[k];if(!name)return;
    fill(s,pick(D,k));
    var key='mf:'+k,old;try{old=JSON.parse(sessionStorage.getItem(key))}catch(e){}
    function use(html){var d=new DOMParser().parseFromString(html,'text/html');fill(s,pick(d))}
    if(old&&Date.now()-old.t<3e5)return use(old.h);
    fetch('/category/'+encodeURIComponent(name),{credentials:'same-origin'}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(t){
      var d=new DOMParser().parseFromString(t,'text/html'),c=pick(d).slice(0,+s.dataset.max);if(!c.length)return;
      fill(s,c);try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),h:'<div class="lists">'+c.map(function(x){return x.outerHTML}).join('')+'</div>'}))}catch(e){}
    }).catch(function(){});
  });
});

/* 목록이 두 벌 나오면 하나만 남깁니다 */
safe(function(){
  var L=$('.lists');if(!L)return;
  var a=$$('.ls .card',L),b=$$('.card.alt',L);
  /* '내용' 목록으로 설정된 카테고리도 같은 모양으로 */
  if(b.length&&!$('.ls',L)&&B.id!=='tt-body-index'){
    var n0=MF.seg[1]?MF.seg[MF.seg.length-1]:'글 목록',sec=D.createElement('section'),k0=MF.seg[0];sec.className='ls';
    sec.innerHTML='<header class="lh"><div class="lh-p"></div><div class="lh-t"><h1></h1></div></header><div class="cards"></div>';
    $('h1',sec).textContent=k0==='tag'?'#'+n0:k0==='search'?'‘'+n0+'’ 검색 결과':n0;
    L.insertBefore(sec,b[0]);b.forEach(function(x){x.classList.remove('alt');$('.cards',sec).appendChild(x)});a=b;b=[];
  }
  if(MF.seg[0]==='search'&&$('.em p',L))$('.em p',L).textContent='찾는 글이 없습니다.';
  if(a.length&&b.length)b.forEach(function(x){x.classList.add('dup')});
  else if(b.length)L.classList.add('alt');
  if(B.id==='tt-body-index'&&!a.length&&!b.length&&!$('.nt',L)){var n=$('.new',L);if(n)n.remove()}
  if($$('.pgn .n').length<2)$$('.pgn').forEach(function(x){x.hidden=true});$$('.pgn .n').forEach(function(x){if($('.selected',x)||x.classList.contains('selected')){x.classList.add('sel');x.setAttribute('aria-current','page')}});
  thumbs(L);
});

/* 글 화면 */
safe(function(){
  var P=$('#post'),C=$('#body');if(!P||!C)return;
  var part=B.getAttribute('data-part'),st=$('#stage');
  function box(e){while(e.parentNode&&e.parentNode!==C)e=e.parentNode;return e}

  /* 민이 나오는 사진에는 가상인물 표시 (설명글에 '모델 민'라고 적은 사진) */
  if(B.hasAttribute('data-virtual')){
    var hit=0;
    $$('figure',C).forEach(function(f){
      var cap=$('figcaption',f),im=$('img',f),t=(cap?cap.textContent:'')+(im?im.alt:'');
      if(!im||!/모델\s*민|가상인물/.test(t))return;hit++;
      var w=D.createElement('span');w.className='v-b';im.parentNode.insertBefore(w,im);w.appendChild(im);
    });
    if(hit){var n=D.createElement('p');n.className='v-in';n.textContent='이 글의 사진 속 모델 민은 AI로 만든 가상인물입니다.';C.insertBefore(n,C.firstChild)}
  }
  /* 일상: 첫 영상을 맨 위 넓은 화면으로 */
  if(part==='vlog'){
    var v=$$('iframe,video',C).filter(function(x){return x.localName==='video'||/youtu|kakao|vimeo|tv\.naver/.test(x.src||x.dataset.src||'')})[0];
    if(v){var f=v.closest('figure');st.appendChild(f&&C.contains(f)?f:v)}
  }
  /* 이웃 농가, 숨은 명소: 첫 사진은 크게, 첫 표는 옆 정보로 */
  if(/^(farm|spot|folio)$/.test(part)){
    var tb=$('table',C),k=Array.prototype.slice.call(C.children);
    if(tb&&k.indexOf(box(tb))<4){var tw=box(tb);$('#info').appendChild(tb);if(tw!==tb&&!tw.textContent.trim())tw.remove()}
    var fi=$('figure.imageblock',C);if(fi&&k.indexOf(box(fi))<4)st.appendChild(fi);
  }
  if(part==='vlog'){
    var dark=function(){var h=$('.ph',P);P.style.setProperty('--dark',(h.offsetTop+h.offsetHeight-P.offsetTop)+'px')};
    dark();on(window,'resize',dark);on(window,'load',dark);if('ResizeObserver'in window)new ResizeObserver(dark).observe($('.ph',P));
  }
  $$('table',C).forEach(function(t){var w=D.createElement('div');w.className='tw';t.parentNode.insertBefore(w,t);w.appendChild(t)});

  /* 읽는 시간: 1분에 500자 */
  var cp=C.cloneNode(true);$$('style,script,noscript,template,svg',cp).forEach(function(x){x.parentNode.removeChild(x)});var len=cp.textContent.replace(/\s+/g,'').length;if(len>500&&part!=='vlog')$('#rt').textContent='읽는 데 '+Math.max(1,Math.round(len/500))+'분';

  /* 차례 */
  var hs=$$('h2,h3',C).filter(function(h){return h.textContent.trim()});
  if(hs.length>2&&part!=='vlog'){
    var d=D.createElement('details'),links=[];d.open=innerWidth>=1280;d.innerHTML='<summary>차례</summary>';
    hs.forEach(function(h,i){if(!h.id)h.id='s'+(i+1);var a=D.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;a.className=h.localName;d.appendChild(a);links.push(a)});
    $('#toc').appendChild(d);
    on(window,'resize',function(){if(innerWidth>=1280)d.open=true});
    var spy=function(){var n=0;hs.forEach(function(h,i){if(h.getBoundingClientRect().top<160)n=i});links.forEach(function(a,i){a.classList.toggle('on',i===n)})};
    spy();on(window,'scroll',spy,{passive:true});
  }
  /* 어디까지 읽었는지 */
  var bar=$('#bar');on(window,'scroll',function(){var r=C.getBoundingClientRect(),t=r.height-innerHeight*.6;bar.style.width=Math.max(0,Math.min(1,(innerHeight*.4-r.top)/Math.max(1,t)))*100+'%'},{passive:true});

  $$('.tags',P).forEach(function(t){Array.prototype.slice.call(t.childNodes).forEach(function(n){if(n.nodeType===3)n.remove()})});
  on($('#copy'),'click',function(){
    var b=this,u=location.origin+location.pathname;
    function ok(m){b.textContent=m;setTimeout(function(){b.textContent='주소 복사'},1800)}
    function old(){var i=D.createElement('input');i.value=u;D.body.appendChild(i);i.select();var r=false;try{r=D.execCommand('copy')}catch(e){}i.remove();ok(r?'복사했습니다':'주소창에서 복사해 주세요')}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(function(){ok('복사했습니다')},old);else old();
  });
});
safe(function(){$$('.pg .body table').forEach(function(t){var w=D.createElement('div');w.className='tw';t.parentNode.insertBefore(w,t);w.appendChild(t)})});
})();
