import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export function releaseScene(root) {
  const geometries = new Set()
  const materials = new Set()
  const textures = new Set()
  root.traverse(object => {
    if (object.isMesh) {
      geometries.add(object.geometry)
      for (const material of [object.material].flat()) {
        materials.add(material)
        for (const value of Object.values(material)) {
          if (value?.isTexture) textures.add(value)
        }
      }
    }
    object.shadow?.dispose()
  })
  textures.forEach(texture => texture.dispose())
  materials.forEach(material => material.dispose())
  geometries.forEach(geometry => geometry.dispose())
}

export function loadRoomModel(room, name, fallback, prepare) {
  let disposed = false
  room.modelSource = 'procedural'
  room.cancelModelLoad = () => { disposed = true }
  room.modelReady = import('three/addons/loaders/GLTFLoader.js').then(async ({ GLTFLoader }) => {
    if (disposed) return false
    const { scene: model } = await new GLTFLoader().loadAsync(
      `${import.meta.env.BASE_URL}models/${name}.glb`,
    )
    if (disposed || (prepare && !prepare(model))) {
      releaseScene(model)
      return false
    }
    model.traverse(object => {
      if (!object.isMesh) return
      object.castShadow = object.userData.cast_shadow !== false
      object.receiveShadow = true
    })
    room.scene.add(model)
    room.scene.remove(fallback)
    releaseScene(fallback)
    room.modelSource = 'glb'
    return true
  }).catch(() => false)
  return room
}

export function surface(color, options) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.77, ...options })
}

function mesh(parent, geometry, material, position) {
  const object = new THREE.Mesh(geometry, material)
  object.position.set(...position)
  object.castShadow = true
  object.receiveShadow = true
  parent.add(object)
  return object
}

export function box(parent, material, size, position, radius = 0) {
  const geometry = radius
    ? new RoundedBoxGeometry(...size, 2, radius)
    : new THREE.BoxGeometry(...size)
  return mesh(parent, geometry, material, position)
}

function ellipsoid(parent, material, size, position) {
  const object = mesh(parent, new THREE.SphereGeometry(1, 18, 12), material, position)
  object.scale.set(...size)
  return object
}

function limb(parent, material, start, end, firstRadius, lastRadius = firstRadius) {
  const origin = new THREE.Vector3(...start)
  const tip = new THREE.Vector3(...end)
  const offset = tip.clone().sub(origin)
  const geometry = new THREE.CylinderGeometry(lastRadius, firstRadius, offset.length(), 10)
  const object = mesh(parent, geometry, material, origin.lerp(tip, 0.5).toArray())
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), offset.normalize())
  return object
}

function line(parent, material, points, radius) {
  const path = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)))
  return mesh(parent, new THREE.TubeGeometry(path, 12, radius, 5), material, [0, 0, 0])
}

export function group(parent, position = [0, 0, 0]) {
  const object = new THREE.Group()
  object.position.set(...position)
  parent.add(object)
  return object
}

export function sign(parent, zh, en, width, height, position, options = {}) {
  const canvas = Object.assign(document.createElement('canvas'), { width: 768, height: 256 })
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = options.background || '#294e44'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.strokeStyle = options.border || '#abb99d'
  ctx.lineWidth = 3
  ctx.strokeRect(14, 14, 740, 228)
  ctx.fillStyle = options.foreground || '#f7f5e7'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '600 72px "Noto Sans CJK HK", sans-serif'
  ctx.fillText(zh, 384, 99, 690)
  ctx.font = '600 25px system-ui, sans-serif'
  ctx.fillText(en, 384, 181, 690)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const plaque = mesh(parent, new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map: texture }), position)
  plaque.castShadow = false
  plaque.receiveShadow = false
  return plaque
}

export function chair(parent, position, seatColor = 0x68776b) {
  const model = group(parent, position)
  const steel = surface(0x4e615b, { metalness: 0.16 })
  const seat = surface(seatColor)
  box(model, seat, [0.45, 0.064, 0.46], [0, 0.46, 0], 0.025)
  box(model, seat, [0.44, 0.32, 0.05], [0, 0.73, -0.22], 0.023)
  for (const x of [-0.18, 0.18]) {
    for (const z of [-0.18, 0.18]) box(model, steel, [0.024, 0.43, 0.025], [x, 0.22, z])
    box(model, steel, [0.023, 0.42, 0.026], [x, 0.65, -0.21])
  }
  return model
}

export function plant(parent, position, scale = 1) {
  const model = group(parent, position)
  model.scale.setScalar(scale)
  const pottery = surface(0xa57455)
  const soil = surface(0x544a3a)
  const stalk = surface(0x57734c)
  const leaf = surface(0x4c7556)
  mesh(model, new THREE.CylinderGeometry(0.255, 0.174, 0.39, 20), pottery, [0, 0.195, 0])
  mesh(model, new THREE.CylinderGeometry(0.236, 0.236, 0.01, 20), soil, [0, 0.392, 0])
  for (let i = 0; i < 10; i += 1) {
    const angle = i * 2.399
    const height = 0.53 + (i % 4) * 0.165
    const spread = 0.21 + (i % 3) * 0.10
    const tip = [Math.cos(angle) * spread, height + 0.38, Math.sin(angle) * spread]
    limb(model, stalk, [0, 0.36, 0], tip, 0.013, 0.005)
    const blade = ellipsoid(model, leaf, [0.10, 0.19, 0.021], tip)
    blade.rotation.set(0.48, angle, 0.69)
  }
  return model
}

function hairGeometry(bob) {
  const geometry = new THREE.SphereGeometry(1, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2)
  const positions = geometry.attributes.position
  for (let i = 0; i < positions.count; i += 1) {
    const x = positions.getX(i)
    const y = positions.getY(i)
    const z = positions.getZ(i)
    const azimuth = Math.atan2(x, z)
    const front = (Math.cos(azimuth) + 1) / 2
    const sweep = 0.07 * Math.sin(azimuth * 2) * front
    const theta = Math.acos(Math.min(1, y)) / (Math.PI / 2)
    const edge = (bob ? 2.42 : 2.04) - front * (bob ? 1.37 : 0.97) + sweep
    const angle = edge * theta
    positions.setXYZ(i,
      0.108 * Math.sin(angle) * Math.sin(azimuth),
      0.127 * Math.cos(angle) + 0.155,
      0.103 * Math.sin(angle) * Math.cos(azimuth) - 0.012)
  }
  geometry.computeVertexNormals()
  return geometry
}

function face(parent, palette) {
  const head = group(parent, [0, 1.075, 0.018])
  const skin = surface(palette.skin)
  const hair = surface(palette.hair)
  const eyes = surface(0x39332a)
  const whites = surface(0xece7d9)
  const lip = surface(palette.lip)
  limb(parent, skin, [0, 0.99, 0.014], [0, 1.133, 0.021], 0.056, 0.046)
  ellipsoid(head, skin, [0.096, 0.131, 0.095], [0, 0.132, 0])
  ellipsoid(head, skin, [0.076, 0.077, 0.073], [0, 0.095, 0.023])
  mesh(head, hairGeometry(palette.bob), hair, [0, 0, 0])
  ellipsoid(head, skin, [0.013, 0.026, 0.016], [0, 0.129, 0.094]).rotation.x = -0.14
  ellipsoid(head, skin, [0.017, 0.012, 0.019], [0, 0.111, 0.098])
  line(head, lip, [[-0.024, 0.076, 0.088], [0, 0.073, 0.096], [0.024, 0.076, 0.088]], 0.0021)
  for (const side of [-1, 1]) {
    const x = side * 0.036
    ellipsoid(head, skin, [0.014, 0.025, 0.017], [side * 0.093, 0.126, -0.002])
    ellipsoid(head, whites, [0.016, 0.007, 0.006], [x, 0.149, 0.088])
    ellipsoid(head, eyes, [0.006, 0.006, 0.003], [x + side * 0.001, 0.149, 0.094])
    line(head, hair, [[x - 0.016, 0.168, 0.083], [x, 0.171, 0.09], [x + 0.015, 0.168, 0.084]], 0.0024)
  }
  if (palette.glasses) {
    const frame = surface(0x484a42, { metalness: 0.23 })
    for (const x of [-0.038, 0.038]) {
      line(head, frame, [[x - 0.027, 0.164, 0.100], [x + 0.026, 0.164, 0.100],
        [x + 0.026, 0.136, 0.100], [x - 0.025, 0.136, 0.100], [x - 0.027, 0.164, 0.100]], 0.0017)
    }
    line(head, frame, [[-0.012, 0.155, 0.102], [0, 0.159, 0.104], [0.012, 0.155, 0.102]], 0.0016)
  }
  return { head, skin }
}

const clothing = {
  lee: { skin: 0xc89575, hair: 0x332b24, lip: 0x825849, jacket: 0x425d52, shirt: 0xefe7d9, legs: 0x3b4a42, bob: true },
  chan: { skin: 0xbb8465, hair: 0x302d29, lip: 0x765342, jacket: 0x424c60, shirt: 0xe9edf0, legs: 0x393d49, glasses: true, tie: 0x818d75 },
  clerk: { skin: 0xca9676, hair: 0x3e3127, lip: 0x8f6150, jacket: 0x9a7f64, shirt: 0xece7d6, legs: 0x564d42, bob: true },
  candidateA: { skin: 0xc38e71, hair: 0x3a2b25, lip: 0x8d5e4f, jacket: 0xd8ded5, shirt: 0xf2f0e7, legs: 0x3b4852, tie: 0x566b67 },
  candidateB: { skin: 0xd1a185, hair: 0x3b3029, lip: 0x8a5d53, jacket: 0x637b70, shirt: 0xe9e8df, legs: 0x465247, bob: true },
}

export function person(parent, role, position, { yaw = 0, desk = false } = {}) {
  const palette = clothing[role]
  const model = group(parent, position)
  model.rotation.y = yaw
  const jacket = surface(palette.jacket)
  const shirt = surface(palette.shirt)
  const trousers = surface(palette.legs)
  const shoes = surface(0x37322b)
  const { head, skin } = face(model, palette)
  const torso = new THREE.LatheGeometry([
    [0.0, 0.56], [0.138, 0.57], [0.167, 0.65], [0.162, 0.80], [0.201, 0.94],
    [0.195, 0.99], [0.099, 1.041], [0.0, 1.052],
  ].map(([x, y]) => new THREE.Vector2(x, y)), 20)
  const body = mesh(model, torso, jacket, [0, 0, 0])
  body.scale.z = 0.57
  box(model, shirt, [0.105, 0.20, 0.027], [0, 0.953, 0.109], 0.012).rotation.x = 0.15
  for (const side of [-1, 1]) {
    const collar = box(model, shirt, [0.042, 0.077, 0.015], [side * 0.033, 1.007, 0.126], 0.007)
    collar.rotation.z = side * -0.37
    const lapel = box(model, jacket, [0.038, 0.159, 0.018], [side * 0.070, 0.953, 0.126], 0.007)
    lapel.rotation.z = side * -0.29
    const shoulder = [side * 0.173, 0.963, 0.012]
    const elbow = [side * 0.212, desk ? 0.765 : 0.671, 0.119]
    const wrist = [side * 0.112, desk ? 0.832 : 0.575, desk ? 0.43 : 0.318]
    limb(model, jacket, shoulder, elbow, 0.059, 0.049)
    ellipsoid(model, jacket, [0.048, 0.048, 0.048], elbow)
    limb(model, jacket, elbow, wrist, 0.047, 0.034)
    ellipsoid(model, skin, [0.033, 0.018, 0.058], [wrist[0], wrist[1] + 0.003, wrist[2] + 0.046])
    limb(model, trousers, [side * 0.088, 0.515, -0.012], [side * 0.119, 0.5, 0.302], 0.074, 0.061)
    limb(model, trousers, [side * 0.119, 0.5, 0.302], [side * 0.125, 0.08, 0.321], 0.061, 0.043)
    box(model, shoes, [0.103, 0.071, 0.21], [side * 0.125, 0.043, 0.372], 0.034)
  }
  if (palette.tie) {
    const tie = box(model, surface(palette.tie), [0.034, 0.149, 0.014], [0, 0.928, 0.132], 0.008)
    tie.rotation.x = 0.12
  }
  if (role === 'clerk') box(model, surface(0xe6dcc1), [0.067, 0.034, 0.012], [0.117, 0.93, 0.13], 0.005)
  return { model, head }
}
