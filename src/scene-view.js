const stageDescriptions = {
  campus: '從考生視角望向校園入口，學校門外掛有面試日指示牌',
  study: '校園自修室，書桌上擺放面試準備文件',
  reception: '從考生視角望向校園報到櫃位，職員坐喺櫃位後面',
  waiting: '從考生座位望向面試室門口，旁邊有兩位考生等候',
  interview: '李老師和陳老師坐在面試桌對面',
  exit: '面試結束後從校園走廊望向學校出口',
}

const still = name => `${import.meta.env.BASE_URL}scenes/${name}.webp`

export function sceneStage(name, options = {}) {
  const { className = '', note = '' } = options
  return `<div class="campus-stage ${className}" data-campus-stage="${name}">
    <div class="campus-picture" role="img" aria-label="${stageDescriptions[name]}">
      <img src="${still(name)}" width="1200" height="640" alt="">
      <div class="campus-model" aria-hidden="true"></div>
    </div>
    ${note ? `<span class="art-note">${note}</span>` : ''}
    <button type="button" class="quiet small campus-skip" data-skip-transition hidden>跳過過場</button>
  </div>`
}

export function createSceneView() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let current
  let world
  let loading
  let staticOnly = false
  let onComplete

  function finishMotion() {
    const complete = onComplete
    onComplete = undefined
    complete?.()
  }

  function useStatic() {
    if (staticOnly) return
    staticOnly = true
    if (current) current.stage.dataset.sceneMode = 'static'
    const previous = world
    world = undefined
    previous?.dispose()
    current?.onStatic?.()
    finishMotion()
  }

  function present() {
    if (!current || !current.stage.isConnected) return
    if (staticOnly) {
      current.stage.dataset.sceneMode = 'static'
      current.onStatic?.()
    } else if (world) {
      try {
        world.present(current.stage.querySelector('.campus-model'), current.name, current)
        if (!staticOnly) current.stage.dataset.sceneMode = 'live'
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
    picture.querySelector('img').src = still(name === 'waiting' && options.ready ? 'waiting-ready' : name)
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
        if (current.name === 'waiting') {
          current.stage.querySelector('img').src = still(value ? 'waiting-ready' : 'waiting')
        }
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
