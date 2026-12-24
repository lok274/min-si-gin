const roomImage = `${import.meta.env.BASE_URL}room.webp`

export function waitingRoomContent(courseName) {
  return `
    <div class="waiting-room">
      <div class="waiting-room-course">
        <p class="eyebrow">所選課程</p>
        <h3>${courseName}</h3>
      </div>
      <p class="waiting-room-instruction">等門口嘅提示燈亮起，再撳「入內」開始三題速練。</p>
      <div class="waiting-room-stage" aria-hidden="true">
        <img src="${roomImage}" width="1200" height="880" alt="">
        <div class="waiting-room-canvas"></div>
      </div>
      <p class="waiting-room-status" data-state="waiting" role="status">
        <span aria-hidden="true"></span><strong>準備緊等候室…</strong>
      </p>
      <div class="actions waiting-room-actions">
        <button class="cta" type="button" data-room-enter disabled>入內 <span aria-hidden="true">→</span></button>
        <button class="back" type="button" data-room-skip>跳過等候室</button>
      </div>
    </div>
  `
}

export function mountWaitingRoomView(host, onEnter) {
  const canvas = host.querySelector('.waiting-room-canvas')
  const status = host.querySelector('.waiting-room-status')
  const enter = host.querySelector('[data-room-enter]')
  const skip = host.querySelector('[data-room-skip]')
  const lifecycle = new AbortController()
  const { signal } = lifecycle
  let room
  let readyTimer

  function setStatus(state, message) {
    status.dataset.state = state
    status.querySelector('strong').textContent = message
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
    if (room) {
      setStatus('opening', '門打開緊…')
      await room.openDoor(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    }
    if (!signal.aborted) onEnter()
  }, { signal })
  skip.addEventListener('click', onEnter, { signal })
  loadRoom()

  return () => {
    lifecycle.abort()
    clearTimeout(readyTimer)
    room?.dispose()
  }
}
