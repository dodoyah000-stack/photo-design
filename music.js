const $=s=>document.querySelector(s),d=$('dialog'),main=$('main')
const paths={play:'M6 3v18l15-9Z',next:'M4 4v16l12-8Z M18 4v16',prev:'M20 4v16L8 12Z M6 4v16',shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c1.7 0 2.9-1.2 4-3m4-6c1.4-2 2.5-3 4-3h3m-3-3 3 3-3 3',qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4v4h-3M14 19v2M21 14h.1',back:'M20 12H4m7-7-7 7 7 7',more:'M5 12h.1M12 12h.1M19 12h.1',expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',head:'M3 16v-5a9 9 0 0118 0v5M3 13h4v8H4l-1-1zM21 13h-4v8h3l1-1z'}
const ic=k=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="${['play','next','prev'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='more'?3.6:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
function show(s){$('dialog section').innerHTML=s;d.showModal()}
$('#close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}
$('#info').onclick=()=>show('<div class="clubLogo">'+document.querySelector(".brand").innerHTML+'</div><h2>빛이 머문 자리</h2><p>서울디지털콘텐츠고등학교<br>2026 사진디자인반 동아리 사진전</p><p>친구와 함께 든 불꽃, 노을 진 거리, 흔들리는 꽃과 달이 뜬 바다. 다섯 학생이 사진에 담은 순간을 아홉 편의 글로 들려줍니다.</p><p>서현 · 이하율 · 이규헌 · 이한호 · 전한빛</p><a href="labels.pdf?v=sequence2">전시 QR 인쇄</a>')
function qr(w){let n=w?.n||'00',title=w?.title||'빛이 머문 자리';show(`<h2>${title}</h2><p>${w?.author||'전체 작품 안내'}</p><img width="245" src="${n}.png" alt="관람용 QR"><a download="${title}.png" href="${n}.png">QR 이미지 저장</a>`)}
const colors={'01':'#424332','02':'#263f59','03':'#692315','04':'#45453f','05':'#514049','06':'#263f50','07':'#334737','08':'#553a31','09':'#52372e'}
const sequence=i=>String(i+1).padStart(2,'0')
function render(){
 d.close();let i=works.findIndex(w=>'#'+w.n===location.hash),w=works[i]
 document.title=(w?w.title+' | ':'')+'빛이 머문 자리'
 document.body.style.setProperty('--tone',colors[w?.n]||'#762612')
 if(!w){
 main.innerHTML=`<section class="album"><a href="#03" class="art" aria-label="표지 작품 저물어 가는 하루의 끝"><img src="03.webp" alt="${works.find(x=>x.n==='03').alt}"></a><div><div class="label">2026　 PHOTO & POETRY</div><h1>빛이 머문 자리</h1><strong>서울디지털콘텐츠고등학교 동아리 사진전</strong><p>오디오 가이드　·　작가 ${new Set(works.map(x=>x.author)).size}명　·　작품 ${works.length}편</p><div class="actions"><a class="start" href="#${works[0].n}">${ic('play')} 감상 시작</a><button id="shuffle">${ic('shuffle')} 랜덤 감상</button><button class="round" id="qr" aria-label="전시 QR" title="전시 QR">${ic('qr')}</button></div></div></section><div class="heading"><h2>작품 목록</h2><span>${ic('head')} ${works.some(x=>x.audio)?'오디오 가이드':'낭독 준비 중'}</span></div><ol>${works.map((x,i)=>`<li><a class="track" href="#${x.n}"><span class="number">${sequence(i)}</span><img src="${x.n}.webp" alt=""><div><b>${x.title}</b><small>${x.author}</small></div><span class="line">${x.body.split('\n')[0]}</span></a><button class="more" aria-label="${x.title} 작품 QR 및 메뉴">${ic('more')}</button></li>`).join('')}</ol>`
 $('#shuffle').onclick=()=>location.hash=works[Math.floor(Math.random()*works.length)].n
 document.querySelectorAll('.more').forEach((b,j)=>b.onclick=()=>{let x=works[j];show(`<h2>${x.title}</h2><p>${x.author}</p><a class="choice" href="#${x.n}">작품 감상</a><button class="choice" id="showqr">${ic('qr')} 작품 QR 보기</button>`);$('#showqr').onclick=()=>{d.close();qr(x)}})
 }else{
 main.innerHTML=`<nav><a href="#">${ic('back')} 작품 목록</a><span>${sequence(i)} / ${String(works.length).padStart(2,"0")}</span><button id="qr">${ic('qr')} 작품 QR</button></nav><article><section class="player"><button class="photo" aria-label="사진 전체 보기"><img src="${w.n}.webp" alt="${w.alt}">${ic('expand')}</button><h1>${w.title}</h1><p>${w.author}</p>${w.audio?'<audio aria-label="'+w.title+' 낭독 듣기" controls preload="metadata" src="'+w.audio+'"></audio>':''}<div class="transport"><a href="#${works[(i+works.length-1)%works.length].n}" aria-label="이전 작품">${ic('prev')}</a>${w.audio?ic('head'):'<button disabled aria-label="낭독 준비 중">'+ic('play')+'</button>'}<a href="#${works[(i+1)%works.length].n}" aria-label="다음 작품">${ic('next')}</a></div>${w.audio?'':'<small>낭독 음원 준비 중</small>'}</section><section class="lyrics"><h2>${w.n==='07'?'작품 읽기':'시 읽기'}</h2>${w.sub?'<p>'+w.sub+'</p>':''}${w.n==='07'?'<small>달리는 기차 안, 창문 너머 · 2026. 8. 11. 오후 3시 5분</small>':''}<div class="text">${w.body}</div><a class="choice" href="#${works[(i+1)%works.length].n}">다음 작품　${works[(i+1)%works.length].title} →</a></section></article>`
 $('.photo').onclick=()=>show(`<img class="full" src="${w.n}.webp" alt="${w.alt}">`)
 }
 $('#qr').onclick=()=>qr(w);window.scrollTo(0,0)
}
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
