const stageDescriptions = {
  campus: '從考生視角望向校園入口，學校門外掛有面試日指示牌',
  study: '校園自修室，書桌上擺放面試準備文件',
  reception: '從考生視角望向校園報到櫃位，職員坐喺櫃位後面',
  waiting: '從考生座位望向面試室門口，旁邊有兩位考生等候',
  interview: '李老師和陳老師坐在面試桌對面',
  exit: '面試結束後從校園走廊望向學校出口',
}

const still = (name, mobile = false) => `${import.meta.env.BASE_URL}scenes/${name}${mobile ? '-mobile' : ''}.webp`

export function sceneStage(name, options = {}) {
  const { className = '', note = '' } = options
  return `<div class="campus-stage ${className}" data-campus-stage="${name}">
    <span class="campus-picture" role="img" aria-label="${stageDescriptions[name]}"></span>
    ${note ? `<span class="art-note">${note}</span>` : ''}
    <button type="button" class="quiet small campus-skip" data-skip-transition hidden>跳過過場</button>
  </div>`
}

export function createSceneView() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const backdrop = document.querySelector('#scene-backdrop')
  const host = backdrop.querySelector('.campus-model')
  const mobileStill = backdrop.querySelector('source')
  const desktopStill = backdrop.querySelector('img')
  let current
  let world
  let loading
  let staticOnly = false
  let onComplete

  function setMode(mode) {
    backdrop.dataset.sceneMode = mode
    if (current) current.stage.dataset.sceneMode = mode
  }

  function setStill(name, ready) {
    const image = name === 'waiting' && ready ? 'waiting-ready' : name
    mobileStill.srcset = still(image, true)
    desktopStill.src = still(image)
  }

  function finishMotion() {
    const complete = onComplete
    onComplete = undefined
    complete?.()
  }

  function useStatic() {
    if (staticOnly) return
    staticOnly = true
    setMode('static')
    const previous = world
    world = undefined
    previous?.dispose()
    current?.onStatic?.()
    finishMotion()
  }

  function present() {
    if (!current || !current.stage.isConnected) return
    if (staticOnly) {
      setMode('static')
      current.onStatic?.()
    } else if (world) {
      try {
        world.present(host, current.name, { ...current, fullScreen: true })
        if (!staticOnly) setMode('live')
      } catch {
        useStatic()
      }
    }
  }

  function show(container, options = {}) {
    const stage = container.querySelector('[data-campus-stage]')
    if (!stage) return
    const name = options.name || stage.dataset.campusStage
    const picture = stage.querySelector('.campus-picture')
    if (current?.stage !== stage && current) delete current.stage.dataset.sceneMode
    backdrop.dataset.campusScene = name
    setStill(name, options.ready)
    picture.setAttribute('aria-label', stageDescriptions[name])
    current = { ...options, stage, name }
    present()
    if (staticOnly || world || loading) return

    loading = import('./scene-world.js').then(({ createSceneWorld }) => {
      world = createSceneWorld(useStatic)
      present()
    }).catch(useStatic)
  }

  return {
    show,
    setReady(value) {
      if (current) {
        current.ready = value
        if (current.name === 'waiting') setStill(current.name, value)
      }
      world?.setReady(value)
    },
    play(effect, complete) {
      if (!world || staticOnly || reducedMotion.matches) return false
      onComplete = complete
      if (world.play(effect, finishMotion)) return true
      onComplete = undefined
      return false
    },
    skip() {
      world?.cancel()
      finishMotion()
    },
    cancel() {
      world?.cancel()
      onComplete = undefined
    },
  }
}
