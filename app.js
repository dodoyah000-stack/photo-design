const $=s=>document.querySelector(s),main=$('main'),d=$('dialog')
const paths={head:'M3 17v-6a9 9 0 0118 0v6M3 13h4v8H5a2 2 0 01-2-2zM21 13h-4v8h2a2 2 0 002-2z',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',list:'M4 5h1m4 0h12M4 12h1m4 0h12M4 19h1m4 0h12',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'}
const icon=k=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
function modal(html){$('dialog section').innerHTML=html;d.showModal()}
$('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}
$('#info').onclick=()=>modal('<div class="clubLogo">'+document.querySelector(".brand").innerHTML+'</div><h2>빛이 머문 자리</h2><p>서울디지털콘텐츠고등학교<br>2026 사진디자인반 동아리 사진전</p><p>흔들리는 꽃과 달빛이 내려앉은 바다, 매일 지나던 거리와 기차 창밖의 풍경. 네 학생이 사진에 담은 순간을 여덟 편의 글로 들려줍니다.</p><p>이규헌 · 이하율 · 이한호 · 전한빛</p><p>작품을 선택하면 사진과 글을 볼 수 있습니다.<br>재생 버튼이 있는 작품은 학생의 목소리로 들을 수 있습니다.</p><img width="160" src="00.png" alt="전시 전체 QR"><a href="labels.pdf">전시 QR 인쇄</a>')
let grid=false,slide=1
function hero(){let w=works[slide];$('.hero').innerHTML=`<img class="cover c${w.n}" src="${w.n}.webp" alt="${w.alt}"><div class="inside wrap"><div class="eyebrow">2026 PHOTO & POETRY</div><h1>빛이 머문 자리</h1><p>서울디지털콘텐츠고등학교 동아리 사진전</p><div class="controls"><a href="#${w.n}">${w.title}　·　${w.author}</a><button aria-label="이전 사진">${icon('left')}</button><button aria-label="다음 사진">${icon('right')}</button></div></div>`;document.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>{slide=(slide+(i?1:works.length-1))%works.length;hero();document.querySelectorAll('.controls button')[i].focus({preventScroll:true})})}
function layout(){ $('#items').className=grid?'grid':'';document.querySelectorAll('.tools button').forEach((b,i)=>{b.setAttribute('aria-pressed',grid===!!i);b.onclick=()=>{grid=!!i;layout()}})}
function render(){d.close();let i=works.findIndex(w=>'#'+w.n===location.hash),w=works[i];document.title=(w?w.title+' | ':'')+'빛이 머문 자리';scrollTo(0,0)
if(!w){main.innerHTML=`<section class="hero"></section><section class="wrap"><div class="bar"><h2>${icon('head')} 오디오 가이드<span class="count">${works.length}</span></h2><div class="tools"><button aria-label="목록 보기">${icon('list')}</button><button aria-label="격자 보기">${icon('grid')}</button></div></div><div id="items">${works.map(x=>`<a class="row" href="#${x.n}"><span class="num">${x.n}</span><img src="${x.n}.webp" alt=""><div><span class="name">${x.title}</span><span class="author">${x.author}</span></div>${icon('right')}</a>`).join('')}</div></section>`;hero();layout();return}
main.innerHTML=`<div class="wrap"><article><nav><a href="#">${icon('left')} 작품 목록</a><button id="qr">작품 QR</button></nav><p class="meta">${w.n}　 /　 ${w.author}</p><h1>${w.title}</h1><p class="sub">${w.sub}</p><button class="photo" aria-label="사진 크게 보기"><img src="${w.n}.webp" alt="${w.alt}"></button><small>${w.n==='07'?w.alt+' · 2026. 8. 11. 오후 3시 5분':'사진과 시 · '+w.author}</small><div class="listen">${icon('head')}${w.audio?'<audio aria-label="'+w.title+' 낭독 듣기" controls preload="metadata" src="'+w.audio+'"></audio>':'낭독 음원 준비 중'}</div><div class="poem ${w.n==='07'?'prose':''}"></div><nav class="end"><a href="#${works[(i+works.length-1)%works.length].n}">← 이전 작품</a><a href="#">전체 목록</a><a href="#${works[(i+1)%works.length].n}">다음 작품 →</a></nav></article></div>`
$('.poem').textContent=w.body;$('.photo').onclick=()=>modal(`<img class="large" src="${w.n}.webp" alt="${w.alt}">`);$('#qr').onclick=()=>modal(`<h2>${w.title}</h2>${w.author}<img width="270" src="${w.n}.png" alt="작품 QR"><a download="${w.title}.png" href="${w.n}.png">QR 저장</a>`)}
function refreshExhibit(){
 document.querySelectorAll('main audio').forEach(a=>a.pause())
 render()
 const a=document.querySelector('main audio')
 if(a){
 const credit=document.createElement('small')
 credit.style.cssText='display:block;text-align:center;font-size:13px;line-height:1.7;margin:12px 0;opacity:.84'
 credit.textContent='낭독 이한호  ·  '+({'05':'Kiss the Sky — Aakash Gandhi','06':'Heavenly — Aakash Gandhi','08':'전시를 위해 만든 반주'}[location.hash.slice(1)]||'')
 const holder=a.closest('.listen')||a
 holder.after(credit)
 }
}
onhashchange=refreshExhibit;refreshExhibit()
