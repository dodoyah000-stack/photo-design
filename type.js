;(()=>{
const variants=[
 ['mix','고딕과 명조','IBM Plex Sans KR 제목 · 을유1945 본문','plex','eul'],
 ['plex','IBM Plex Sans KR','또렷하고 현대적인 고딕','plex','plex'],
 ['aone','고딕 A1','간결하고 담백한 고딕','aone','aone'],
 ['noto','노토 산스 KR','균형 잡힌 고딕','noto','noto'],
 ['eul','을유1945','문학 작품에 어울리는 명조','eul','eul'],
 ['sun','순바탕','편안하게 읽히는 책 본문체','sun','sun'],
 ['busan','부산단디명조','획의 대비가 선명한 명조','busan','busan'],
 ['mapo','마포금빛나루','손글씨의 느낌이 있는 명조','mapo','mapo']
]
const q=new URLSearchParams(location.search),key=q.get('font')||'mix',v=variants.find(x=>x[0]===key)||variants[0],catalog=document.querySelector('#samples'),classic=location.pathname.endsWith('classic.html')||q.get('view')==='classic',base=classic?'classic.html':'./'
function apply(el,x){el.style.setProperty('--heading','F'+x[3]+',Fnoto,sans-serif');el.style.setProperty('--reading','F'+x[4]+',Fnoto,serif');if(x[0]==='mapo')el.classList.add('single')}
if(catalog){
 document.body.classList.toggle('paper',classic)
 const w=works.find(x=>'#'+x.n===location.hash)||works[1]
 document.querySelector('#back').href=base+'?font='+v[0]+location.hash
 document.querySelector('#switch').href='fonts.html?view='+(classic?'music':'classic')+'&font='+v[0]+location.hash
 document.querySelector('#switch').textContent=classic?'어두운 배경 보기':'밝은 배경 보기'
 variants.forEach((x,i)=>{
 const box=document.createElement('section');apply(box,x)
 const url=base+'?font='+x[0]
 box.innerHTML=`<div class="tag">0${i+1}　${x[1]}${i===0?'　·　추천':''}</div><small>${x[2]}</small><h2>${w.title}</h2><div class="sample"></div><div class="links"><a href="${url}#${w.n}">작품에 적용 →</a><a href="${url}">목록 보기</a></div>`
 box.querySelector('.sample').textContent=w.n==='02'?w.body.split('\n').slice(2,5).join('\n'):w.body.split('\n\n')[0].split('\n').slice(0,3).join('\n')
 catalog.append(box)
 });return
}
apply(document.documentElement,v)
const link=document.createElement('a');link.className='fontLink';link.textContent='글꼴 비교';document.querySelector('#info').before(link)
function syncType(){
 const other=document.querySelector('#classic,#modern')
 other.textContent=classic?'뮤직 보기':'미술관 보기'
 other.href=(classic?'./':'classic.html')+'?font='+v[0]+location.hash
 link.href='fonts.html?view='+(classic?'classic':'music')+'&font='+v[0]+location.hash
}
syncType();addEventListener('hashchange',syncType)
})()
