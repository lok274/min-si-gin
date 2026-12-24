import './styles.css'

const questions = [
  {
    topic: '自我介紹',
    prompt: '可唔可以用一分鐘介紹下自己？',
    hint: '由你而家做緊嘅嘢講起，揀一項同職位有關嘅經驗，再講你想帶嚟咩貢獻。',
  },
  {
    topic: '經驗分享',
    prompt: '講一次你遇到困難，又點樣處理。',
    hint: '簡單交代當時嘅情況，重點講你做咗咩同最後有咩結果。',
  },
  {
    topic: '職位動機',
    prompt: '你點解想申請呢份工？',
    hint: '講一個令你對職位有興趣嘅具體原因，再連返你嘅經驗或者目標。',
  },
]

const app = document.querySelector('#app')
const roomImage = `${import.meta.env.BASE_URL}room.webp`
let leavePage = () => {}

function shell(content) {
  app.innerHTML = `
    <header class="site-header">
      <div class="container header-row">
        <a class="brand" href="#" aria-label="面試見首頁">
          <span class="brand-mark" aria-hidden="true"><i></i></span>
          面試見
        </a>
      </div>
    </header>
    <main class="container" id="main">${content}</main>
  `
}

function headingFocus() {
  app.querySelector('h1').focus()
}

function showHome() {
  shell(`
    <section class="hero">
      <div class="hero-copy">
        <p class="kicker"><span></span>廣東話面試練習</p>
        <h1 tabindex="-1">下一場面試，<br><em>由練習開始。</em></h1>
        <p class="intro">用三條常見問題練習點樣組織答案。<br class="desktop-break">想先適應面試氣氛，可以由 3D 等候室入場。</p>
        <div class="hero-actions">
          <a class="button primary" href="#practice">開始三題速練 <span aria-hidden="true">→</span></a>
          <a class="button secondary" href="#waiting-room"><i class="door-icon" aria-hidden="true"></i> 3D 等候室</a>
        </div>
      </div>
      <figure class="hero-figure">
        <img src="${roomImage}" width="1200" height="880" alt="有梳化、盆栽同面試室門嘅 3D 等候室">
        <figcaption><span aria-hidden="true"></span>3D 等候室預覽</figcaption>
      </figure>
    </section>
    <section class="topics" aria-labelledby="topics-heading">
      <h2 id="topics-heading">三條示範題</h2>
      <ol>
        ${questions.map(({ topic }, index) => `
          <li><span class="topic-index" aria-hidden="true">${index + 1}</span>${topic}</li>
        `).join('')}
      </ol>
    </section>
  `)
}

function showWaitingRoom() {
  shell(`
    <a class="back-link" href="#"><span aria-hidden="true">←</span> 返回首頁</a>
    <section class="room-layout">
      <div class="room-copy">
        <h1 tabindex="-1">3D 等候室</h1>
        <p class="intro">等面試室門口嘅提示燈亮起，就可以撳「入內」。</p>
        <p class="room-status" data-state="waiting" role="status"><i aria-hidden="true"></i><span>準備緊等候室…</span></p>
        <div class="room-actions">
          <button class="button primary" type="button" id="enter" disabled>入內 <span aria-hidden="true">→</span></button>
          <a href="#practice" class="text-link">跳過等候室</a>
        </div>
      </div>
      <div class="room-stage" id="room-stage">
        <img src="${roomImage}" width="1200" height="880" alt="" aria-hidden="true">
        <div class="room-canvas" aria-hidden="true"></div>
      </div>
    </section>
  `)

  const canvas = app.querySelector('.room-canvas')
  const status = app.querySelector('.room-status')
  const enter = app.querySelector('#enter')
  const lifecycle = new AbortController()
  const { signal } = lifecycle
  let room
  let readyTimer

  function setStatus(state, message) {
    status.dataset.state = state
    status.querySelector('span').textContent = message
  }

  function useFallback() {
    room?.dispose()
    room = undefined
    canvas.hidden = true
    clearTimeout(readyTimer)
    setStatus('ready', '未能顯示 3D，可以直接入內')
    enter.disabled = false
  }

  async function loadRoom() {
    try {
      const { mountWaitingRoom } = await import('./waiting-room.js')
      if (signal.aborted) return
      room = mountWaitingRoom(canvas, useFallback)
      setStatus('waiting', '等候提示燈亮起')
      readyTimer = window.setTimeout(() => {
        room.setReady()
        setStatus('ready', '提示燈已亮，可以入內')
        enter.disabled = false
      }, 2200)
    } catch {
      if (!signal.aborted) useFallback()
    }
  }

  enter.addEventListener('click', async () => {
    enter.disabled = true
    setStatus('opening', '門打開緊…')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    await room?.openDoor(reduceMotion)
    if (!signal.aborted) window.location.replace('#practice')
  }, { signal })

  leavePage = () => {
    lifecycle.abort()
    clearTimeout(readyTimer)
    room?.dispose()
  }
  loadRoom()
}

function showPractice() {
  const answers = questions.map(() => '')
  let currentQuestion = 0

  function renderQuestion(focus = true) {
    const { topic, prompt, hint } = questions[currentQuestion]
    const lastQuestion = currentQuestion === questions.length - 1

    shell(`
      <a class="back-link" href="#"><span aria-hidden="true">←</span> 返回首頁</a>
      <section class="practice" aria-label="三題速練">
        <div class="practice-heading">
          <p class="kicker"><span></span>三題速練 · 示範題</p>
          <p>第 ${currentQuestion + 1} / ${questions.length} 題</p>
        </div>
        <div class="progress" aria-hidden="true">
          ${questions.map((_, index) => `<span class="${index <= currentQuestion ? 'active' : ''}"></span>`).join('')}
        </div>
        <form class="question-card">
          <p class="question-topic">${topic}</p>
          <h1 tabindex="-1">${prompt}</h1>
          <p class="hint">${hint}</p>
          <label for="answer">答案筆記 <span>（選填）</span></label>
          <textarea id="answer" rows="5" placeholder="可以先講一次，再寫低幾個重點。"></textarea>
          <div class="practice-actions">
            ${currentQuestion > 0 ? '<button class="button secondary" id="previous" type="button">上一題</button>' : ''}
            <button class="button primary" type="submit">${lastQuestion ? '完成速練' : '下一題'} <span aria-hidden="true">→</span></button>
          </div>
        </form>
      </section>
    `)

    const answer = app.querySelector('#answer')
    answer.value = answers[currentQuestion]
    answer.addEventListener('input', () => { answers[currentQuestion] = answer.value })
    app.querySelector('form').addEventListener('submit', (event) => {
      event.preventDefault()
      if (lastQuestion) {
        renderComplete()
        return
      }
      currentQuestion += 1
      renderQuestion()
    })
    app.querySelector('#previous')?.addEventListener('click', () => {
      currentQuestion -= 1
      renderQuestion()
    })
    if (focus) headingFocus()
  }

  function renderComplete() {
    shell(`
      <section class="practice complete">
        <div class="question-card">
          <p class="kicker"><span></span>三題速練</p>
          <h1 tabindex="-1">完成速練</h1>
          <p class="hint">三條示範題都練完喇。</p>
          <div class="practice-actions">
            <button type="button" class="button secondary" id="review">重溫題目</button>
            <a class="button primary" href="#">返回首頁 <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    `)
    app.querySelector('#review').addEventListener('click', () => {
      currentQuestion = 0
      renderQuestion()
    })
    headingFocus()
  }

  renderQuestion(false)
}

function renderPage(focus = true) {
  leavePage()
  leavePage = () => {}
  switch (location.hash) {
    case '#waiting-room':
      showWaitingRoom()
      break
    case '#practice':
      showPractice()
      break
    default:
      showHome()
  }
  window.scrollTo(0, 0)
  if (focus) headingFocus()
}

window.addEventListener('hashchange', () => renderPage())
renderPage(false)
