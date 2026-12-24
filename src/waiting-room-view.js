import { sceneStage } from './scene-view.js'

export function waitingRoomContent(courseName) {
  return `
    <div class="waiting-room">
      <div class="waiting-room-course">
        <p class="eyebrow">所選課程</p>
        <h3>${courseName}</h3>
      </div>
      <p class="waiting-room-instruction">等門口嘅提示燈亮起，再撳「入內」開始三題速練。</p>
      ${sceneStage('waiting', { className: 'waiting-room-stage' })}
      <p class="waiting-room-status" data-state="waiting" role="status">
        <span aria-hidden="true"></span><strong>等候提示燈亮起</strong>
      </p>
      <div class="actions waiting-room-actions">
        <button class="cta" type="button" data-room-enter disabled>入內 <span aria-hidden="true">→</span></button>
        <button class="back" type="button" data-room-skip>跳過等候室</button>
      </div>
    </div>
  `
}

export function mountWaitingRoomView(host, sceneView, onEnter) {
  const status = host.querySelector('.waiting-room-status')
  const enter = host.querySelector('[data-room-enter]')
  const skip = host.querySelector('[data-room-skip]')
  const lifecycle = new AbortController()
  const { signal } = lifecycle
  let readyTimer
  let entering = false

  function setStatus(state, message) {
    status.dataset.state = state
    status.querySelector('strong').textContent = message
  }

  function ready(message) {
    if (signal.aborted || !host.open || entering) return
    clearTimeout(readyTimer)
    sceneView.setReady(true)
    setStatus('ready', message)
    enter.disabled = false
  }

  readyTimer = window.setTimeout(() => ready('提示燈已亮，可以入內'), 1700)
  sceneView.show(host, { onStatic: () => ready('未能顯示 3D，可以直接入內') })

  function finish() {
    if (!signal.aborted && host.open) onEnter()
  }

  enter.addEventListener('click', () => {
    entering = true
    enter.disabled = true
    setStatus('opening', '門打開緊…')
    if (!sceneView.play('door', finish)) finish()
  }, { signal })
  skip.addEventListener('click', finish, { signal })

  return () => {
    lifecycle.abort()
    clearTimeout(readyTimer)
    sceneView.cancel()
  }
}
