const stageDescriptions = {
  campus: '從考生視角望向校園入口，學校門外掛有面試日指示牌',
  study: '校園自修室，書桌上擺放面試準備文件',
  reception: '從考生視角望向校園報到櫃位，職員坐喺櫃位後面',
  waiting: '從考生座位望向面試室門口，旁邊有兩位考生等候',
  interview: '李老師和陳老師坐在面試桌對面',
  exit: '面試結束後從校園走廊望向學校出口',
}

const still = (name, mobile = false) => `${import.meta.env?.BASE_URL ?? './'}scenes/${name}${mobile ? '-mobile' : ''}.webp`

export function sceneStage(name, options = {}) {
  const { className = '', note = '' } = options
  return `<div class="campus-stage ${className}" data-campus-stage="${name}">
    <span class="campus-picture" role="img" aria-label="${stageDescriptions[name]}"></span>
    ${note ? `<span class="art-note">${note}</span>` : ''}
  </div>`
}

export function createSceneView({ view = window, loadWorld = () => import('./scene-world.js') } = {}) {
  const { document, navigator } = view
  const reducedMotion = view.matchMedia('(prefers-reduced-motion: reduce)')
  const reducedData = view.matchMedia('(prefers-reduced-data: reduce)')
  const selector = document.querySelector('#scene-mode')
  const feedback = document.querySelector('#scene-feedback')
  const backdrop = document.querySelector('#scene-backdrop')
  const host = backdrop.querySelector('.campus-model')
  const mobileStill = backdrop.querySelector('source')
  const desktopStill = backdrop.querySelector('img')
  let current
  let world
  let loading
  let staticOnly = reducedMotion.matches || reducedData.matches || navigator.connection?.saveData === true
  let autoMode = !staticOnly && selector.querySelector?.('option[value=auto]') != null
  let onComplete
  let stillName

  selector.value = staticOnly ? 'static' : autoMode ? 'auto' : 'live'
  selector.addEventListener('change', () => {
    feedback.textContent = ''
    autoMode = selector.value === 'auto'
    if (selector.value === 'static') return useStatic()
    staticOnly = false
    present()
  })

  function setMode(mode) {
    backdrop.dataset.sceneMode = mode
    if (current) current.stage.dataset.sceneMode = mode
  }

  function setStill(name, ready) {
    const image = name === 'waiting' && ready ? 'waiting-ready' : name
    if(stillName===image)return
    stillName=image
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
    autoMode = false
    selector.value = 'static'
    setMode('static')
    const previous = world
    world = undefined
    previous?.dispose()
    delete host.dataset.roomModel
    current?.onStatic?.()
    finishMotion()
  }

  function onFailure() {
    if (staticOnly) return
    feedback.textContent = '暫時未能顯示 3D，已轉用靜態場景。你可以繼續練習。'
    useStatic()
  }

  function present() {
    if (!current || !current.stage.isConnected) return
    if (autoMode && current.name === 'campus') {
      if (world) {
        world.dispose()
        world = undefined
        delete host.dataset.roomModel
      }
      setMode('static')
      return
    }
    if (staticOnly) {
      setMode('static')
      current.onStatic?.()
    } else if (world) {
      try {
        world.present(host, current.name, { ...current, fullScreen: true })
        if (!staticOnly) setMode('live')
      } catch {
        onFailure()
      }
    } else if (!loading) {
      // A user can switch back to static mode while the 3D module is in flight.
      loading = loadWorld().then(({ createSceneWorld }) => {
        if (staticOnly || !current?.stage.isConnected || (autoMode && current.name==='campus')) return
        world = createSceneWorld(onFailure)
        present()
      }).catch(onFailure).finally(() => { loading = undefined })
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
