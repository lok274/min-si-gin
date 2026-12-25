import * as THREE from 'three'
import { box, chair, group, loadRoomModel, person, plant, sign, surface } from './scene-models.js'
import { createWaitingScene } from './waiting-room.js'

function floorTiles(scene, width, depth, centerZ, color = '#c7c2ae') {
  const canvas = Object.assign(document.createElement('canvas'), { width: 128, height: 128 })
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 128, 128)
  for (let i = 0; i < 730; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#f1eddb53' : '#6d736751'
    ctx.fillRect((i * 73 + i * i * 11) % 127, (i * 101 + i * i * 7) % 127, 1 + i % 2, 1 + i % 3)
  }
  ctx.strokeStyle = '#777c6a77'
  ctx.lineWidth = 2
  ctx.strokeRect(0, 0, 128, 128)
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.RepeatWrapping
  map.repeat.set(width / 0.65, depth / 0.65)
  box(scene, surface(0xffffff, { map }), [width, 0.11, depth], [0, -0.06, centerZ])
}

function daylight(scene, outdoor = false) {
  scene.add(new THREE.HemisphereLight(0xfff7e5, 0xa8a99a, outdoor ? 1.62 : 1.85))
  const key = new THREE.DirectionalLight(0xffe8c8, outdoor ? 3.0 : 2.45)
  key.position.set(-4.5, 7.4, 3.4)
  key.target.position.set(0, 0.9, -2.7)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.camera.left = -8
  key.shadow.camera.right = 8
  key.shadow.camera.top = 7
  key.shadow.camera.bottom = -7
  key.shadow.normalBias = 0.024
  key.shadow.bias = -0.00022
  const bounce = new THREE.DirectionalLight(0xd4e5e0, 0.85)
  bounce.position.set(5, 3.5, -1)
  scene.add(key, key.target, bounce)
}

function classroomWindow(parent, x, y, z, width, height) {
  const frame = surface(0x748b7d, { metalness: 0.19 })
  const canvas = Object.assign(document.createElement('canvas'), { width: 256, height: 160 })
  const ctx = canvas.getContext('2d')
  const light = ctx.createLinearGradient(0, 0, 0, 160)
  light.addColorStop(0, '#c5d7d3')
  light.addColorStop(0.69, '#e3e6cb')
  light.addColorStop(1, '#afc0a2')
  ctx.fillStyle = light
  ctx.fillRect(0, 0, 256, 160)
  ctx.fillStyle = '#f6f0d65e'
  for (const left of [26, 169]) {
    ctx.beginPath()
    ctx.moveTo(left, 0)
    ctx.lineTo(left + 54, 0)
    ctx.lineTo(left - 20, 160)
    ctx.lineTo(left - 70, 160)
    ctx.fill()
  }
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  const glass = surface(0xd2dfca, { map, emissive: 0x9daf9e, emissiveIntensity: 0.25, roughness: 0.3 })
  const ledge = surface(0xe6dcc4)
  box(parent, glass, [width, height, 0.07], [x, y, z])
  for (const edge of [-1, 1]) {
    box(parent, frame, [0.057, height + 0.07, 0.12], [x + edge * width / 2, y, z + 0.025])
    box(parent, frame, [width, 0.055, 0.12], [x, y + edge * height / 2, z + 0.025])
  }
  for (let pane = 1; pane < 4; pane += 1) {
    box(parent, frame, [0.041, height, 0.105], [x - width / 2 + pane * width / 4, y, z + 0.025])
  }
  box(parent, frame, [width, 0.041, 0.11], [x, y + height * 0.24, z + 0.03])
  box(parent, ledge, [width + 0.16, 0.065, 0.21], [x, y - height / 2 - 0.045, z + 0.07])
}

function tree(parent, x, z, size) {
  const model = group(parent, [x, 0, z])
  model.scale.setScalar(size)
  const trunk = surface(0x786550)
  box(model, trunk, [0.23, 2.9, 0.2], [-0.08, 1.43, 0], 0.05).rotation.z = 0.08
  for (const [index, [left, up, depth, radius]] of [
    [-0.59, 2.82, 0.2, 0.91], [0.5, 2.95, -0.15, 0.98], [0.11, 3.55, 0.03, 1.08],
    [-0.35, 3.29, -0.47, 0.87], [0.3, 3.24, 0.61, 0.83],
  ].entries()) {
    const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 2),
      surface([0x638653, 0x718d55, 0x7d985e, 0x5f8256, 0x78926a][index]))
    canopy.position.set(left, up, depth)
    canopy.castShadow = true
    model.add(canopy)
  }
}

function campus(exit) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xd1e0d9)
  const furniture = group(scene)
  const cream = surface(0xe9e1cb)
  const concrete = surface(0xc1b8a0)
  const moss = surface(0x80917a)
  const shadow = surface(0x45594b)
  floorTiles(furniture, 27, 22, -0.8, '#c5c1af')
  box(furniture, cream, [17.7, 5.7, 0.45], [0.5, 2.85, -5.4])
  box(furniture, concrete, [17.9, 0.25, 0.64], [0.5, 5.64, -5.22])
  box(furniture, moss, [17.2, 0.95, 0.18], [0.42, 0.47, -5.08])
  for (const x of [-5.9, 0.0, 5.9]) classroomWindow(furniture, x, 4.37, -5.045, 3.63, 1.35)
  classroomWindow(furniture, -5.9, 2.08, -5.04, 3.39, 1.63)
  classroomWindow(furniture, 5.9, 2.08, -5.04, 3.39, 1.63)
  box(furniture, shadow, [3.54, 2.63, 0.13], [0, 1.4, -4.99])
  classroomWindow(furniture, 0, 1.29, -4.86, 2.86, 2.41)
  for (const x of [-1.6, 1.6]) {
    box(furniture, cream, [0.32, 3.17, 0.34], [x, 1.57, -3.79], 0.014)
  }
  box(furniture, moss, [4.45, 0.23, 1.79], [0, 3.21, -4.3], 0.022)
  box(furniture, concrete, [4.17, 0.11, 1.56], [0, 0.05, -4.31], 0.018)
  box(furniture, concrete, [4.05, 0.1, 1.32], [0, 0.155, -4.46], 0.012)
  sign(furniture, '面試日', 'ADMISSIONS INTERVIEWS', 2.06, 0.62, [0, 2.79, -4.76])
  const railing = surface(0x547368, { metalness: 0.15 })
  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i += 1) {
      box(furniture, railing, [0.037, 0.82, 0.037], [side * (2.9 + i * 0.33), 0.42, -2.65])
    }
    box(furniture, railing, [2.8, 0.047, 0.047], [side * 4.22, 0.84, -2.65])
    box(furniture, moss, [2.85, 0.16, 0.17], [side * 4.22, 0.08, -2.65])
    tree(furniture, side * 5.38, -3.5, 0.91)
    plant(furniture, [side * 2.35, 0, -4.09], 0.61)
  }
  daylight(scene, true)
  return loadRoomModel({
    scene,
    camera: exit
      ? { position: [3.7, 1.58, 4.1], target: [-0.4, 1.55, -4.15], fov: 42 }
      : { position: [1.6, 1.62, 4.95], target: [0, 2.12, -4.35], fov: 39 },
  }, exit ? 'exit' : 'campus', furniture)
}

function interior() {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xd9d8c7)
  const furniture = group(scene)
  const plaster = surface(0xe8e0cb)
  const pale = surface(0xd2d5c0)
  const tile = surface(0xa1ad94)
  floorTiles(furniture, 13, 13, 0.3)
  box(furniture, plaster, [12.6, 4.45, 0.15], [0, 2.22, -4.24])
  box(furniture, pale, [0.15, 4.45, 11], [-6.16, 2.22, 0.9])
  box(furniture, tile, [12.55, 0.79, 0.085], [0, 0.40, -4.121])
  box(furniture, tile, [0.08, 0.79, 11], [-6.02, 0.40, 0.85])
  const stripe = surface(0x6b806f)
  box(furniture, stripe, [12.52, 0.054, 0.09], [0, 0.81, -4.106])
  for (let i = -9; i <= 9; i += 1) {
    box(furniture, stripe, [0.012, 0.76, 0.01], [i * 0.65, 0.397, -4.074]).castShadow = false
  }
  daylight(scene)
  return { scene, furniture }
}

function desktop(parent, wood, width, depth, x, z, height = 0.79) {
  const steel = surface(0x4d6158, { metalness: 0.18 })
  box(parent, wood, [width, 0.065, depth], [x, height, z], 0.022)
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      box(parent, steel, [0.043, height - 0.01, 0.045], [x + side * (width / 2 - 0.12), (height - 0.01) / 2,
        z + end * (depth / 2 - 0.12)], 0.009)
    }
  }
}

function exerciseBook(parent, position, color = 0x798b72) {
  const book = group(parent, position)
  box(book, surface(color), [0.273, 0.024, 0.365], [0, 0, 0], 0.006)
  box(book, surface(0xeeeadc), [0.252, 0.012, 0.344], [0, 0.012, 0], 0.004)
  const ink = surface(0xa9a896)
  for (let i = 0; i < 5; i += 1) box(book, ink, [0.145, 0.001, 0.002], [0, 0.0185, -0.085 + i * 0.024])
  return book
}

function study() {
  const { scene, furniture } = interior()
  classroomWindow(furniture, -2.47, 2.21, -4.01, 3.24, 1.74)
  sign(furniture, '面試準備', 'INTERVIEW PREPARATION', 1.66, 0.53, [1.65, 2.25, -4.00])
  const wood = surface(0xb4976f)
  desktop(furniture, wood, 2.17, 0.79, 0, -0.98)
  exerciseBook(furniture, [-0.38, 0.837, -0.91]).rotation.y = -0.19
  exerciseBook(furniture, [0.29, 0.839, -1.06], 0xa27959).rotation.y = 0.24
  desktop(furniture, wood, 1.94, 0.59, 2.55, -3.02)
  chair(furniture, [2.51, 0, -3.46])
  plant(furniture, [-3.14, 0, -3.61], 0.89)
  return loadRoomModel({
    scene, camera: { position: [0.45, 1.28, 2.08], target: [0, 1.17, -2.32], fov: 41 },
  }, 'study', furniture)
}

function reception() {
  const { scene, furniture } = interior()
  classroomWindow(furniture, -2.93, 2.25, -4.015, 2.68, 1.63)
  sign(furniture, '面試報到處', 'INTERVIEW RECEPTION', 1.92, 0.59, [0.55, 2.49, -4.012])
  const wood = surface(0xb79970)
  const jade = surface(0x789181)
  const model = person(scene, 'clerk', [0.48, 0, -2.79], { yaw: -0.15, desk: true })
  chair(furniture, [0.49, 0, -2.82], 0x687b6b)
  box(furniture, jade, [2.48, 0.78, 0.67], [0.56, 0.395, -2.16], 0.038)
  box(furniture, wood, [2.60, 0.07, 0.84], [0.56, 0.811, -2.18], 0.026)
  exerciseBook(furniture, [0.93, 0.864, -2.06]).rotation.y = -0.12
  const formTray = surface(0x526d60)
  box(furniture, formTray, [0.34, 0.039, 0.32], [-0.35, 0.86, -2.05], 0.012)
  exerciseBook(furniture, [-0.35, 0.885, -2.05], 0x82936b)
  const door = surface(0x7b9786)
  box(furniture, door, [1.22, 2.37, 0.15], [3.2, 1.22, -4.03], 0.021)
  classroomWindow(furniture, 3.20, 1.78, -3.93, 0.39, 0.59)
  box(furniture, surface(0xc6ac81, { metalness: 0.31 }), [0.17, 0.038, 0.048], [3.62, 1.05, -3.92], 0.011)
  plant(furniture, [-1.88, 0, -3.38], 0.92)
  return loadRoomModel({
    scene, people: { clerk: model },
    camera: { position: [0.31, 1.55, 0.94], target: [0.47, 1.38, -2.72], fov: 38, fullScale: 1.1 },
  }, 'reception', furniture)
}

function interview() {
  const { scene, furniture } = interior()
  classroomWindow(furniture, -2.62, 2.20, -4.02, 2.54, 1.65)
  sign(furniture, '面試室', 'INTERVIEW ROOM', 1.69, 0.52, [0.88, 2.26, -4.00])
  const storage = surface(0x859b8c)
  box(furniture, storage, [1.16, 1.12, 0.39], [2.33, 0.56, -3.73], 0.024)
  for (const x of [2.05, 2.61]) {
    box(furniture, surface(0x9aad9c), [0.545, 1.067, 0.03], [x, 0.58, -3.52], 0.013)
    box(furniture, surface(0x586d61), [0.057, 0.019, 0.031], [x, 0.85, -3.489], 0.004)
  }
  plant(furniture, [2.91, 0, -3.60], 0.78)
  const lee = person(scene, 'lee', [-0.68, 0, -2.58], { yaw: 0.12, desk: true })
  const chan = person(scene, 'chan', [0.67, 0, -2.59], { yaw: -0.12, desk: true })
  chair(furniture, [-0.68, 0, -2.63], 0x6b7e70)
  chair(furniture, [0.67, 0, -2.64], 0x6b7e70)
  const wood = surface(0xad8b64)
  desktop(furniture, wood, 2.92, 1.12, 0, -1.72, 0.795)
  box(furniture, surface(0x847259), [2.54, 0.31, 0.047], [0, 0.58, -1.72], 0.015)
  exerciseBook(furniture, [-0.67, 0.843, -1.90]).rotation.y = -0.22
  exerciseBook(furniture, [0.70, 0.843, -1.92], 0x79858c).rotation.y = 0.20
  const holder = surface(0xe6dfcb)
  box(furniture, holder, [0.245, 0.056, 0.052], [-0.70, 0.86, -1.51], 0.009)
  box(furniture, holder, [0.245, 0.056, 0.052], [0.71, 0.86, -1.51], 0.009)
  sign(furniture, '李老師', 'HOST', 0.211, 0.047, [-0.70, 0.86, -1.48], { background: '#e6dfcb', foreground: '#314236', border: '#c3bba7' })
  sign(furniture, '陳老師', 'TUTOR', 0.211, 0.047, [0.71, 0.86, -1.48], { background: '#e6dfcb', foreground: '#314236', border: '#c3bba7' })
  return loadRoomModel({
    scene, people: { lee, chan },
    camera: { position: [0, 1.23, 0.64], target: [0, 1.30, -2.50], fov: 32, fullScale: 1.24, fullOffset: 0.205 },
  }, 'interview', furniture)
}

export function createCampusScene(name) {
  switch (name) {
    case 'campus': return campus(false)
    case 'exit': return campus(true)
    case 'study': return study()
    case 'reception': return reception()
    case 'waiting': return createWaitingScene()
    case 'interview': return interview()
  }
}
