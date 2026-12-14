(() => {
  const credit = '<div class="intro-credit">인트로 음악 〈<a href="https://audionautix.com/Music/Serenity.mp3" target="_blank" rel="noopener">Serenity</a>〉 · <a href="https://audionautix.com/" target="_blank" rel="noopener">Jason Shaw (Audionautix)</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · 발췌 및 음량 조정, 내레이션 혼합</div>'
  document.querySelector('#info').addEventListener('click', () => {
    document.querySelector('dialog section').insertAdjacentHTML('beforeend',credit)
  })
  let current
  const time = s => Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2,'0')
  function mount(){
    current?.pause()
    current = null
    const list = document.querySelector('main ol, main #items')
    if(!list || list.querySelector('.intro-row')) return
    const classic = list.id === 'items'
    const row = document.createElement(classic ? 'div' : 'li')
    row.className = 'intro-row'
    row.innerHTML = `
      <button class="intro-toggle" type="button" aria-label="인트로 재생">
        <svg class="intro-symbol" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path class="intro-go" d="M6 3.5v17l14-8.5z"/><path class="intro-stop" d="M5 4h5v16H5zM14 4h5v16h-5z"/>
        </svg>
        <span class="intro-art" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M3 16v4m5-9v14m5-19v24m5-17v10m5-15v20m5-16v12m5-8v4"/>
        </svg></span>
        <span class="${classic?'name':''}">인트로</span>
      </button>
      <input class="intro-seek" type="range" aria-label="인트로 재생 위치" min="0" step="0.1" value="0" max="34.75" disabled>
      <span class="intro-time">0:35</span>
      <audio preload="none" src="intro.mp3"></audio>
      <div class="intro-warning" role="alert" hidden>음원을 불러오지 못했어요. 재생 버튼을 다시 눌러 주세요.</div>
      ${credit}`
    list.prepend(row)
    const audio = current = row.querySelector('audio')
    const button = row.querySelector('button')
    const seek = row.querySelector('input')
    const clock = row.querySelector('.intro-time')
    const warning = row.querySelector('.intro-warning')
    function state(){
      const playing = !audio.paused && !audio.ended
      row.classList.toggle('is-playing',playing)
      button.setAttribute('aria-label', playing ? '인트로 일시 정지' : '인트로 재생')
    }
    function update(){
      if(!Number.isFinite(audio.duration)) return
      seek.disabled = false
      seek.max = audio.duration
      seek.value = audio.currentTime
      clock.textContent = time(Math.ceil(audio.duration-audio.currentTime))
      seek.setAttribute('aria-valuetext',time(audio.currentTime)+' / '+time(Math.ceil(audio.duration)))
    }
    function failed(){
      warning.hidden = false
      state()
    }
    button.onclick = () => {
      if(!audio.paused) {audio.pause();return}
      warning.hidden = true
      if(audio.error) audio.load()
      audio.play().catch(e=>{ if(e.name!=='AbortError') failed() })
    }
    seek.oninput = () => { audio.currentTime = Number(seek.value); update() }
    audio.onplay = () => {row.classList.add('was-played');state()}
    audio.onpause = state
    audio.onended = () => {audio.currentTime = 0;state();update()}
    audio.onloadedmetadata = audio.ontimeupdate = update
    audio.onerror = failed
  }
  document.addEventListener('play', event => {
    if(event.target instanceof HTMLMediaElement)
      document.querySelectorAll('audio,video').forEach(el=>{if(el!==event.target) el.pause()})
  }, true)
  addEventListener('hashchange',mount)
  addEventListener('pagehide',()=>current?.pause())
  mount()
})()
