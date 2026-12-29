import test from 'node:test'
import assert from 'node:assert/strict'
import { setImmediate as flush } from 'node:timers/promises'
import { createSceneView } from '../src/scene-view.js'

function fixture({ media = '', saveData = false, loadWorld, home = false } = {}) {
  const selector = new EventTarget()
  selector.querySelector = () => ({})
  const feedback = {}
  let stillWrites=0
  let src
  const still = {get src(){return src},set src(value){stillWrites++;src=value}}
  const host = { dataset: {} }
  const backdrop = {
    dataset: {},
    querySelector: key => ({ '.campus-model': host, img: still, source: {} })[key],
  }
  const nodes = { '#scene-mode': selector, '#scene-feedback': feedback, '#scene-backdrop': backdrop }
  const view = {
    document: { querySelector: key => nodes[key] },
    navigator: { connection: { saveData } },
    matchMedia: query => ({ matches: query === media }),
  }
  const stage = { isConnected: true, dataset: { campusStage: home ? 'campus' : 'waiting' }, querySelector: () => ({ setAttribute() {} }) }
  const scenes = createSceneView({ view, loadWorld })
  scenes.show({ querySelector: () => stage })
  function choose(mode) {
    selector.value = mode
    selector.dispatchEvent(new Event('change'))
  }
  return { scenes, selector, feedback, backdrop, still, choose, stage,get stillWrites(){return stillWrites} }
}

test('data saving and reduced motion use the stills without loading the 3D module', () => {
  for (const preference of [{ saveData: true }, { media: '(prefers-reduced-motion: reduce)' }, { media: '(prefers-reduced-data: reduce)' }]) {
    const { scenes, selector, still } = fixture({ ...preference, loadWorld: () => assert.fail('unexpected 3D import') })
    assert.equal(selector.value, 'static')
    assert.match(still.src, /waiting\.webp$/)
    scenes.setReady(true)
    assert.match(still.src, /waiting-ready\.webp$/)
    assert.equal(scenes.play('door', () => {}), false)
  }
})

test('identical static scenes reuse the image and a detached view cannot allocate a late 3D world',async()=>{
  const stills=fixture({saveData:true,loadWorld:()=>assert.fail('unexpected 3D import')})
  assert.equal(stills.stillWrites,1)
  stills.scenes.setReady(false)
  stills.scenes.setReady(false)
  assert.equal(stills.stillWrites,1)
  stills.scenes.setReady(true)
  stills.scenes.setReady(true)
  assert.equal(stills.stillWrites,2)
  let creates=0
  const pending=Promise.withResolvers()
  const view=fixture({loadWorld:()=>pending.promise})
  view.stage.isConnected=false
  pending.resolve({createSceneWorld(){creates++;return {present(){}}}})
  await flush()
  assert.equal(creates,0)
})

test('auto mode loads the waiting room and switching modes during a transition completes it once', async () => {
  let completions = 0
  let disposals = 0
  const world = { present() {}, play: () => true, dispose() { disposals++ } }
  const { scenes, backdrop, choose } = fixture({ loadWorld: async () => ({ createSceneWorld: () => world }) })
  await flush()
  assert.equal(backdrop.dataset.sceneMode, 'live')
  assert.equal(scenes.play('door', () => { completions++ }), true)
  choose('static')
  scenes.skip()
  assert.equal(completions, 1)
  assert.equal(disposals, 1)
  assert.equal(backdrop.dataset.sceneMode, 'static')
  choose('live')
  await flush()
  assert.equal(backdrop.dataset.sceneMode, 'live')
})

test('a late import cannot replace static mode and unavailable WebGL stays usable', async () => {
  let attempts = 0
  const loadWorld = async () => ({
    createSceneWorld() { attempts++; throw new Error('no WebGL') },
  })
  const { selector, feedback, backdrop, choose } = fixture({ loadWorld })
  choose('static')
  await flush()
  assert.equal(attempts, 0)
  choose('live')
  await flush()
  assert.equal(attempts, 1)
  assert.equal(selector.value, 'static')
  assert.equal(backdrop.dataset.sceneMode, 'static')
  assert.match(feedback.textContent, /靜態/)
})

test('auto mode defers the 3D module on the home page and releases it on return', async () => {
  let loads = 0
  let disposals = 0
  const world = { present() {}, dispose() { disposals++ } }
  const { scenes, selector, backdrop } = fixture({ home: true, loadWorld: async () => {
    loads++
    return { createSceneWorld: () => world }
  } })
  const stage = { isConnected: true, dataset: {}, querySelector: () => ({ setAttribute() {} }) }
  const show = name => scenes.show({ querySelector: () => stage }, { name })
  assert.equal(selector.value, 'auto')
  assert.equal(backdrop.dataset.sceneMode, 'static')
  assert.equal(loads, 0)
  show('study')
  await flush()
  assert.equal(backdrop.dataset.sceneMode, 'live')
  assert.equal(loads, 1)
  show('campus')
  assert.equal(disposals, 1)
  assert.equal(backdrop.dataset.sceneMode, 'static')
})
