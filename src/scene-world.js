import * as THREE from 'three'
import { createCampusScene } from './campus-scenes.js'
import { releaseScene } from './scene-models.js'

const motionTime = { walk: 1250, door: 1500, nod: 430 }
const ease = (value, start, end) => THREE.MathUtils.smoothstep(value, start, end)

export function createSceneWorld(onFailure) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
  // Bound the backing buffer on narrow, high-density screens.
  renderer.setPixelRatio(Math.min(window.innerWidth < 900 ? 1.25 : 1.5, window.devicePixelRatio))
  let lastWidth, lastHeight
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.95
  renderer.domElement.className = 'campus-canvas'

  const camera = new THREE.PerspectiveCamera(37, 1, 0.06, 50)
  const seat = new THREE.Vector3()
  const gaze = new THREE.Vector3()
  const movingTarget = new THREE.Vector3()
  const positionOffset = new THREE.Vector3()
  const doorGoal = new THREE.Vector3()
  const doorLook = new THREE.Vector3()
  const cache = new Map()
  let host
  let active
  let speaker
  let fullScreen = false
  let frameId = 0
  let disposed = false

  function resetPose() {
    if (!active) return
    camera.position.copy(seat)
    camera.lookAt(gaze)
    if (active.door) active.door.hinge.rotation.y = 0
    for (const [name, actor] of Object.entries(active.people || {})) {
      const teacher = name === 'lee' || name === 'chan'
      const attentive = teacher && name === speaker
      actor.head.rotation.x = attentive ? 0 : teacher ? 0.08 : 0.045
      actor.head.rotation.y = attentive
        ? Math.atan2(seat.x - actor.model.position.x, seat.z - actor.model.position.z) - actor.model.rotation.y
        : teacher ? (name === 'lee' ? -0.10 : 0.09) : 0
    }
  }

  function render() {
    if (disposed || !active || !host?.isConnected) return
    renderer.render(active.scene, camera)
  }

  function draw() {
    try { render() } catch { onFailure() }
  }

  // Resize may cross the mobile breakpoint without entering a new room.
  // The current room is always the most recently used entry.
  function trimRooms(limit) {
    for (const [name,room] of cache) {
      if (cache.size <= limit) break
      if (room === active) continue
      room.cancelModelLoad?.()
      releaseScene(room.scene)
      cache.delete(name)
    }
  }

  function resize() {
    const width = host?.clientWidth
    const height = host?.clientHeight
    if (disposed || !width || !height || !active) return
    const narrowScreen = window.innerWidth < 900
    if (narrowScreen) trimRooms(2)
    const ratio = Math.min(narrowScreen ? 1.25 : 1.5, window.devicePixelRatio)
    if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio)
    camera.aspect = width / height
    if (fullScreen) {
      const narrow = width < 900
      const heightScale = Math.max(1, 1.63 / camera.aspect) * (narrow ? 1 : active.camera.fullScale ?? 1)
      const halfFov = THREE.MathUtils.degToRad(active.camera.fov * 0.5)
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(halfFov) * heightScale))
      camera.setViewOffset(width, height, narrow ? 0 : -width * (active.camera.fullOffset ?? 0.17),
        narrow ? height * 0.24 : -height * 0.035, width, height)
    } else {
      camera.clearViewOffset()
      camera.fov = active.camera.fov * THREE.MathUtils.clamp(1.54 / camera.aspect, 1, 1.25)
    }
    camera.updateProjectionMatrix()
    if(width!==lastWidth || height!==lastHeight){
      renderer.setSize(width, height, false)
      lastWidth=width
      lastHeight=height
    }
    draw()
  }

  const observer = new ResizeObserver(resize)
  renderer.domElement.addEventListener('webglcontextlost', onFailure, { once: true })

  function cancel() {
    cancelAnimationFrame(frameId)
    frameId = 0
  }

  function present(element, name, options) {
    cancel()
    if (!cache.has(name)) {
      if (window.innerWidth < 900) trimRooms(1)
      const room = createCampusScene(name)
      cache.set(name, room)
      room.modelReady?.then(loaded => {
        if (!loaded || active !== room || disposed) return
        host.dataset.roomModel = room.modelSource
        draw()
      })
    }
    active = cache.get(name)
    cache.delete(name)
    cache.set(name,active)
    speaker = options.speaker
    fullScreen = Boolean(options.fullScreen)
    seat.set(...active.camera.position)
    gaze.set(...active.camera.target)
    resetPose()
    active.door?.setReady(Boolean(options.ready))
    if (host !== element) {
      observer.disconnect()
      host = element
      host.append(renderer.domElement)
      observer.observe(host)
    }
    if (active.modelSource) host.dataset.roomModel = active.modelSource
    else delete host.dataset.roomModel
    resize()
  }

  function play(effect, onComplete) {
    const actor = active?.people?.[speaker]
    if (!active || (effect === 'door' && !active.door) || (effect === 'nod' && !actor)) return false
    cancel()
    const start = performance.now()
    const duration = motionTime[effect]
    const baseTilt = actor?.head.rotation.x || 0
    if (effect === 'door') {
      doorGoal.set(...active.door.position)
      doorLook.set(...active.door.target)
    }

    function tick(now) {
      const elapsed = now - start
      if (effect === 'nod') {
        const phase = Math.min(1, elapsed / duration)
        actor.head.rotation.x = baseTilt + Math.sin(phase * Math.PI) * 0.19
      } else if (effect === 'walk') {
        const distance = (1 - ease(elapsed, 0, duration)) * 2.15
        positionOffset.set(distance * -0.16, distance * 0.035, distance)
        camera.position.copy(seat).add(positionOffset)
        camera.lookAt(gaze)
      } else {
        active.door.hinge.rotation.y = ease(elapsed, 0, 825) * Math.PI * 0.63
        const progress = ease(elapsed, 460, duration - 70)
        camera.position.lerpVectors(seat, doorGoal, progress)
        camera.lookAt(movingTarget.lerpVectors(gaze, doorLook, progress))
      }
      draw()
      if (disposed) return
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick)
      } else {
        frameId = 0
        onComplete()
      }
    }

    frameId = requestAnimationFrame(tick)
    return true
  }

  return {
    present,
    play,
    cancel,
    setReady(value) {
      active?.door?.setReady(value)
      draw()
    },
    dispose() {
      disposed = true
      cancel()
      observer.disconnect()
      renderer.domElement.removeEventListener('webglcontextlost', onFailure)
      renderer.domElement.remove()
      cache.forEach(room => {
        room.cancelModelLoad?.()
        releaseScene(room.scene)
      })
      cache.clear()
      renderer.dispose()
      renderer.forceContextLoss()
      host = undefined
      active = undefined
    },
  }
}
