import * as THREE from 'three'
import { box, person, releaseScene, sign, surface as material } from './scene-models.js'

const wallZ = -3.8
const doorX = 1.35
const doorWidth = 1.59
const doorHeight = 2.63
function paintedTexture(width, height, paint) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height })
  paint(canvas.getContext('2d'))
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function makeRoom(scene) {
  const plaster = material(0xdcd8c5)
  const sideWall = material(0xb1b99f)
  const skirting = material(0x768677)
  const floor = material(0xbfbca7)
  const seams = material(0x9ba492)
  const frame = material(0x4d6558)
  const leftEdge = doorX - doorWidth / 2
  const rightEdge = doorX + doorWidth / 2

  box(scene, plaster, [leftEdge + 5.25, 4.6, 0.12], [(leftEdge - 5.25) / 2, 2.3, wallZ])
  box(scene, plaster, [5.65 - rightEdge, 4.6, 0.12], [(5.65 + rightEdge) / 2, 2.3, wallZ])
  box(scene, plaster, [doorWidth, 4.6 - doorHeight, 0.12], [doorX, (doorHeight + 4.6) / 2, wallZ])
  box(scene, sideWall, [0.15, 4.6, 10.1], [-5.25, 2.3, 1.22])
  box(scene, floor, [14, 0.15, 14], [0, -0.08, 0.06])

  for (let z = -3; z <= 6; z += 1.2) {
    box(scene, seams, [11, 0.002, 0.012], [0, 0, z]).castShadow = false
  }
  for (let x = -4.55; x <= 5; x += 1.25) {
    box(scene, seams, [0.012, 0.002, 10], [x, 0, 1.2]).castShadow = false
  }

  box(scene, skirting, [leftEdge + 5.25, 0.15, 0.04], [(leftEdge - 5.25) / 2, 0.075, wallZ + 0.075])
  box(scene, skirting, [5.65 - rightEdge, 0.15, 0.04], [(5.65 + rightEdge) / 2, 0.075, wallZ + 0.075])
  box(scene, skirting, [0.04, 0.15, 10], [-5.16, 0.075, 1.22])
  box(scene, frame, [0.11, doorHeight + 0.13, 0.19], [leftEdge, doorHeight / 2, wallZ], 0.017)
  box(scene, frame, [0.11, doorHeight + 0.13, 0.19], [rightEdge, doorHeight / 2, wallZ], 0.017)
  box(scene, frame, [doorWidth + 0.12, 0.13, 0.19], [doorX, doorHeight, wallZ], 0.016)

  const vestibule = material(0xb9ba9f)
  box(scene, vestibule, [2.65, 3.45, 0.14], [doorX, 1.72, -6.9])
  box(scene, vestibule, [0.14, 3.45, 3.12], [doorX - 1.32, 1.72, -5.35])
  box(scene, vestibule, [0.14, 3.45, 3.12], [doorX + 1.32, 1.72, -5.35])
  const insideLight = new THREE.PointLight(0xffdfb1, 26, 6)
  insideLight.position.set(doorX, 2.6, -5.25)
  scene.add(insideLight)

  sign(scene, '面試室', 'INTERVIEW ROOM', 1.15, 0.34, [doorX, 3.09, wallZ + 0.095])
  const lampHousing = material(0x4d6254)
  const lamp = material(0x4b6b63)
  const lampX = leftEdge - 0.30
  box(scene, lampHousing, [0.20, 0.34, 0.12], [lampX, 2.17, wallZ + 0.10], 0.04)
  box(scene, lamp, [0.12, 0.22, 0.045], [lampX, 2.17, wallZ + 0.18], 0.035)
  const lampLight = new THREE.PointLight(0x81ffd0, 0, 0.95, 2)
  lampLight.position.set(lampX, 2.17, wallZ + 0.31)
  scene.add(lampLight)

  const hinge = new THREE.Group()
  hinge.position.set(leftEdge + 0.05, 0, wallZ - 0.015)
  scene.add(hinge)

  const door = material(0x708b7a, { roughness: 0.5 })
  const inset = material(0x839887, { roughness: 0.45 })
  const metal = material(0xdac3a3, { metalness: 0.38, roughness: 0.32 })
  const leafWidth = doorWidth - 0.10
  box(hinge, door, [leafWidth, doorHeight - 0.10, 0.088], [leafWidth / 2, doorHeight / 2 - 0.015, 0], 0.012)
  box(hinge, inset, [leafWidth - 0.24, doorHeight - 0.36, 0.012], [leafWidth / 2, doorHeight / 2, 0.048], 0.006)
  box(hinge, metal, [0.07, 0.25, 0.026], [leafWidth - 0.12, 1.22, 0.066], 0.01)
  box(hinge, metal, [0.24, 0.045, 0.06], [leafWidth - 0.20, 1.28, 0.107], 0.017)

  return { hinge, lamp, lampLight, insideLight }
}

function makeFurniture(scene) {
  const sofa = material(0x6c8071)
  const cushions = material(0x899d89)
  const pillow = material(0xb3976b)
  const wood = material(0x745e4b)
  const bench = new THREE.Group()
  bench.position.set(-2.26, 0, -2.89)
  scene.add(bench)
  box(bench, sofa, [2.86, 0.28, 0.95], [0, 0.41, 0.04], 0.102)
  box(bench, sofa, [2.76, 0.66, 0.24], [0, 0.87, -0.36], 0.108)
  for (const x of [-1.3, 1.3]) {
    box(bench, sofa, [0.20, 0.31, 0.91], [x, 0.69, 0.04], 0.085)
    for (const z of [-0.28, 0.34]) {
      box(bench, wood, [0.105, 0.29, 0.105], [x, 0.145, z], 0.023)
    }
  }
  for (const x of [-0.78, 0, 0.78]) {
    box(bench, cushions, [0.75, 0.18, 0.72], [x, 0.585, 0.1], 0.07)
    box(bench, cushions, [0.74, 0.52, 0.19], [x, 0.92, -0.20], 0.083).rotation.x = -0.13
  }
  box(bench, pillow, [0.38, 0.39, 0.15], [-0.92, 0.81, 0.05], 0.069).rotation.set(-0.22, -0.26, -0.22)

  const table = new THREE.Group()
  table.position.set(-0.47, 0, -2.85)
  scene.add(table)
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.07, 32), wood)
  tableTop.position.y = 0.63
  tableTop.castShadow = true
  tableTop.receiveShadow = true
  table.add(tableTop)
  box(table, wood, [0.08, 0.61, 0.08], [0, 0.31, 0])
  box(table, wood, [0.37, 0.045, 0.37], [0, 0.03, 0], 0.022)
  box(table, material(0xd5bba4), [0.28, 0.036, 0.19], [0, 0.68, 0.015], 0.012).rotation.y = -0.23

  const pot = material(0xa87957)
  const soil = material(0x4f4140)
  const stem = material(0x587057)
  const leaf = material(0x577861, { roughness: 0.64 })
  const plant = new THREE.Group()
  plant.position.set(-4.24, 0, -2.95)
  scene.add(plant)
  const planter = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.19, 0.44, 28), pot)
  planter.position.y = 0.22
  planter.castShadow = true
  planter.receiveShadow = true
  plant.add(planter)
  const soilTop = new THREE.Mesh(new THREE.CylinderGeometry(0.252, 0.252, 0.01, 28), soil)
  soilTop.position.y = 0.444
  plant.add(soilTop)
  for (let index = 0; index < 9; index += 1) {
    const angle = index * 2.4
    const height = 0.66 + (index % 4) * 0.13
    const spread = 0.19 + (index % 3) * 0.09
    const base = new THREE.Vector3(0, 0.41, 0)
    const tip = new THREE.Vector3(Math.cos(angle) * spread, 0.41 + height, Math.sin(angle) * spread)
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.015, base.distanceTo(tip), 7), stem)
    stalk.position.copy(base).lerp(tip, 0.5)
    stalk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tip.clone().sub(base).normalize())
    plant.add(stalk)
    const blade = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), leaf)
    blade.scale.set(0.12, 0.24, 0.024)
    blade.position.copy(tip)
    blade.rotation.set(0.44, angle, 0.62)
    blade.castShadow = true
    plant.add(blade)
  }

  const art = paintedTexture(512, 384, (ctx) => {
    ctx.fillStyle = '#e7d8ce'
    ctx.fillRect(0, 0, 512, 384)
    ctx.fillStyle = '#c2957d'
    ctx.beginPath()
    ctx.arc(350, 122, 55, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#a099b0'
    ctx.beginPath()
    ctx.moveTo(0, 321)
    ctx.bezierCurveTo(139, 98, 245, 296, 512, 195)
    ctx.lineTo(512, 384)
    ctx.lineTo(0, 384)
    ctx.fill()
    ctx.fillStyle = '#776f8b'
    ctx.beginPath()
    ctx.moveTo(0, 344)
    ctx.bezierCurveTo(204, 307, 302, 179, 512, 301)
    ctx.lineTo(512, 384)
    ctx.lineTo(0, 384)
    ctx.fill()
  })
  box(scene, wood, [1.62, 1.22, 0.05], [-2.22, 2.16, wallZ + 0.09], 0.022)
  box(scene, new THREE.MeshStandardMaterial({ map: art, roughness: 0.92 }),
    [1.52, 1.12, 0.02], [-2.22, 2.16, wallZ + 0.126])
}

function lightRoom(scene) {
  scene.add(new THREE.HemisphereLight(0xfff2e9, 0xa8a593, 2.05))
  const key = new THREE.DirectionalLight(0xffe2c4, 2.45)
  key.position.set(-3.6, 6.2, 4.8)
  key.target.position.set(-0.8, 0.9, wallZ)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.camera.left = -6
  key.shadow.camera.right = 6
  key.shadow.camera.top = 5
  key.shadow.camera.bottom = -5
  key.shadow.normalBias = 0.023
  scene.add(key, key.target)
  const fill = new THREE.DirectionalLight(0xc4dbd0, 0.85)
  fill.position.set(5, 3, 2)
  scene.add(fill)
}

export function createWaitingScene() {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xb4b8a8)
  const fallback = new THREE.Group()
  const { hinge, lamp, lampLight, insideLight } = makeRoom(fallback)
  makeFurniture(fallback)
  scene.add(fallback, lampLight, insideLight)
  lightRoom(scene)
  const candidateA = person(scene, 'candidateA', [-3.02, 0.025, -2.71], { yaw: 0.21 })
  const candidateB = person(scene, 'candidateB', [-1.94, 0.025, -2.70], { yaw: -0.13 })
  box(scene, material(0x6d5947), [0.26, 0.35, 0.14], [-1.15, 0.177, -2.58], 0.035)
  let lampMaterial = lamp
  let ready = false
  let disposed = false
  const room = {
    scene,
    camera: { position: [1.12, 1.26, 4.54], target: [-0.48, 1.35, -3.13], fov: 39 },
    people: { candidateA, candidateB },
    modelSource: 'procedural',
    cancelModelLoad() { disposed = true },
    door: {
      hinge,
      position: [doorX + 0.27, 1.52, -2.02],
      target: [doorX, 1.42, wallZ - 2.0],
      setReady(value) {
        ready = value
        lampMaterial.color.set(ready ? 0x7eefbd : 0x4b6b63)
        lampMaterial.emissive.set(ready ? 0x5fffc1 : 0x000000)
        lampMaterial.emissiveIntensity = ready ? 2.6 : 0
        lampLight.intensity = ready ? 2.5 : 0
      },
    },
  }
  room.modelReady = import('three/addons/loaders/GLTFLoader.js').then(async ({ GLTFLoader }) => {
    if (disposed) return false
    const { scene: model } = await new GLTFLoader().loadAsync(
      `${import.meta.env.BASE_URL}models/waiting-room.glb`,
    )
    const leaf = model.getObjectByName('Door_Leaf')
    const frame = model.getObjectByName('Door_Frame')
    const indicator = model.getObjectByName('Door_Indicator')
    if (disposed || !leaf?.isMesh || !frame || frame.parent === leaf || !indicator?.material?.emissive) {
      releaseScene(model)
      return false
    }

    model.traverse(object => {
      if (!object.isMesh) return
      object.castShadow = true
      object.receiveShadow = true
    })
    leaf.rotation.y = room.door.hinge.rotation.y
    room.door.hinge = leaf
    lampMaterial = indicator.material
    room.door.setReady(ready)
    room.modelSource = 'glb'
    scene.add(model)
    scene.remove(fallback)
    releaseScene(fallback)
    return true
  }).catch(() => false)
  return room
}
