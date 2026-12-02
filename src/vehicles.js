import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { VEHICLES, CITIES, CITY_BY_ID } from './data.js';
import { clamp, damp, dampAngle, lerp, dist2D, TAU, rngFor, pick, range, mulberry32 } from './utils.js';

const tmpMat = new THREE.Matrix4();
const tmpQuat = new THREE.Quaternion();
const tmpEuler = new THREE.Euler();
const tmpPos = new THREE.Vector3();
const tmpScale = new THREE.Vector3(1, 1, 1);

function part(list, key, geo, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  tmpEuler.set(rot[0], rot[1], rot[2]);
  tmpQuat.setFromEuler(tmpEuler);
  tmpPos.set(pos[0], pos[1], pos[2]);
  tmpScale.set(scale[0], scale[1], scale[2]);
  tmpMat.compose(tmpPos, tmpQuat, tmpScale);
  geo.applyMatrix4(tmpMat);
  if (!list[key]) list[key] = [];
  list[key].push(geo);
}

function buildMerged(parts, materials) {
  const group = new THREE.Group();
  for (const [key, geos] of Object.entries(parts)) {
    if (!geos.length) continue;
    const norm = geos.map(g => {
      let gg = g.index ? g.toNonIndexed() : g;
      if (!gg.getAttribute('uv')) {
        gg.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(gg.getAttribute('position').count * 2), 2));
      }
      if (!gg.getAttribute('normal')) gg.computeVertexNormals();
      return gg;
    });
    const merged = norm.length === 1 ? norm[0] : mergeGeometries(norm, false);
    if (!merged) continue;
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, materials[key] || materials.dark);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

function createMaterials(color, opts = {}) {
  const paint = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color), roughness: 0.26, metalness: 0.52,
    clearcoat: 0.9, clearcoatRoughness: 0.16, envMapIntensity: 0.9
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#18242a'), roughness: 0.06, metalness: 0.2,
    transmission: 0.28, transparent: true, opacity: 0.58, side: THREE.DoubleSide
  });
  const dark = new THREE.MeshStandardMaterial({ color: '#1c1d1e', roughness: 0.65, metalness: 0.25 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#c7c2b7', roughness: 0.22, metalness: 0.92 });
  const tire = new THREE.MeshStandardMaterial({ color: '#101111', roughness: 0.92, metalness: 0.03 });
  const rim = new THREE.MeshStandardMaterial({ color: '#c9c6bd', roughness: 0.25, metalness: 0.9 });
  const headlight = new THREE.MeshStandardMaterial({ color: '#fff1cf', emissive: '#ffe6b8', emissiveIntensity: 2.2, roughness: 0.15 });
  const taillight = new THREE.MeshStandardMaterial({ color: '#6b0f0b', emissive: '#ff2e1e', emissiveIntensity: 1.3, roughness: 0.3 });
  const interior = new THREE.MeshStandardMaterial({ color: '#3b332c', roughness: 0.88, metalness: 0.02 });
  const plate = new THREE.MeshStandardMaterial({ color: '#e9e4d6', roughness: 0.5, metalness: 0.1 });
  const yellow = new THREE.MeshStandardMaterial({ color: opts.secondary || '#e2b23c', roughness: 0.55, metalness: 0.25 });
  const green = new THREE.MeshStandardMaterial({ color: opts.tertiary || '#2a5c45', roughness: 0.6, metalness: 0.15 });
  return { paint, glass, dark, chrome, tire, rim, headlight, taillight, interior, plate, yellow, green };
}

function wheelGeo(radius, width, matKey, detailed = true) {
  const g = new THREE.Group();
  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 20, 1, false);
  tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, null);
  g.add(tire);
  if (detailed) {
    const rimGeo = new THREE.CylinderGeometry(radius * 0.58, radius * 0.58, width * 1.04, 12);
    rimGeo.rotateZ(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, null);
    g.add(rim);
  }
  return g;
}

function makeWheel(materials, radius, width, detailed = true) {
  const steer = new THREE.Group();
  const spin = new THREE.Group();
  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 20);
  tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, materials.tire);
  tire.castShadow = true;
  spin.add(tire);
  if (detailed) {
    const rimGeo = new THREE.CylinderGeometry(radius * 0.58, radius * 0.58, width * 1.05, 12);
    rimGeo.rotateZ(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, materials.rim);
    spin.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.18, radius * 0.18, width * 1.1, 10), materials.chrome);
    hub.rotation.z = Math.PI / 2; spin.add(hub);
  }
  steer.add(spin);
  return { steer, spin, radius };
}

function carParts(type, L, W, H, wheelbase, track, groundY) {
  const p = {};
  const lowerH = H * 0.34;
  const bodyY = groundY + lowerH * 0.5 + 0.04;
  part(p, 'paint', new RoundedBoxGeometry(W, lowerH, L, 4, 0.13), [0, bodyY, 0]);
  // hood / trunk levels
  part(p, 'paint', new RoundedBoxGeometry(W * 0.94, lowerH * 0.68, L * 0.3, 3, 0.09), [0, bodyY + lowerH * 0.36, L * 0.34]);
  part(p, 'paint', new RoundedBoxGeometry(W * 0.92, lowerH * 0.56, L * 0.2, 3, 0.08), [0, bodyY + lowerH * 0.3, -L * 0.39]);
  // cabin greenhouse
  const cabinL = L * 0.43;
  const cabinY = bodyY + lowerH * 0.5 + H * 0.24;
  part(p, 'glass', new RoundedBoxGeometry(W * 0.82, H * 0.32, cabinL, 3, 0.07), [0, cabinY, -L * 0.04]);
  // roof
  part(p, 'paint', new RoundedBoxGeometry(W * 0.8, H * 0.085, cabinL * 0.92, 3, 0.04), [0, cabinY + H * 0.2, -L * 0.04]);
  // pillars
  for (const s of [-1, 1]) {
    part(p, 'dark', new THREE.BoxGeometry(0.035, H * 0.34, 0.09), [s * W * 0.405, cabinY, L * 0.15]);
    part(p, 'dark', new THREE.BoxGeometry(0.035, H * 0.34, 0.09), [s * W * 0.405, cabinY, -L * 0.22]);
  }
  // bumpers
  part(p, 'chrome', new THREE.BoxGeometry(W * 0.94, 0.09, 0.12), [0, groundY + 0.18, L * 0.498]);
  part(p, 'chrome', new THREE.BoxGeometry(W * 0.94, 0.09, 0.12), [0, groundY + 0.18, -L * 0.498]);
  // grille
  part(p, 'dark', new THREE.BoxGeometry(W * 0.4, 0.16, 0.04), [0, bodyY + 0.04, L * 0.505]);
  // mirrors
  for (const s of [-1, 1]) part(p, 'paint', new THREE.BoxGeometry(0.13, 0.06, 0.08), [s * W * 0.48, cabinY - H * 0.08, L * 0.13]);
  // lights
  for (const s of [-1, 1]) {
    part(p, 'headlight', new THREE.BoxGeometry(W * 0.19, 0.1, 0.05), [s * W * 0.3, bodyY + 0.08, L * 0.507]);
    part(p, 'taillight', new THREE.BoxGeometry(W * 0.16, 0.09, 0.05), [s * W * 0.32, bodyY + 0.05, -L * 0.507]);
  }
  // plates
  part(p, 'plate', new THREE.BoxGeometry(0.42, 0.12, 0.02), [0, groundY + 0.25, L * 0.508]);
  part(p, 'plate', new THREE.BoxGeometry(0.42, 0.12, 0.02), [0, groundY + 0.25, -L * 0.508]);
  // interior seats
  part(p, 'interior', new THREE.BoxGeometry(W * 0.62, 0.24, 0.42), [0, cabinY - H * 0.1, -L * 0.05]);
  part(p, 'interior', new THREE.BoxGeometry(W * 0.62, 0.2, 0.2), [0, cabinY - H * 0.02, -L * 0.21]);
  // dashboard
  part(p, 'interior', new THREE.BoxGeometry(W * 0.72, 0.12, 0.16), [0, bodyY + lowerH * 0.42, L * 0.12]);
  // door seams
  for (const s of [-1, 1]) {
    part(p, 'dark', new THREE.BoxGeometry(0.012, lowerH * 0.55, 0.45), [s * W * 0.501, bodyY, -L * 0.02]);
  }
  // wheel arches
  for (const z of [wheelbase / 2, -wheelbase / 2]) {
    part(p, 'dark', new THREE.BoxGeometry(W * 1.005, 0.1, 0.56), [0, groundY + 0.33, z]);
  }
  return p;
}

function makeRider(materials) {
  const g = new THREE.Group();
  const torso = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.55, 0.26, 2, 0.05), new THREE.MeshStandardMaterial({ color: '#272728', roughness: 0.8 }));
  torso.position.set(0, 0.92, -0.06); torso.rotation.x = -0.15; g.add(torso);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshStandardMaterial({ color: '#b6b2a8', roughness: 0.35, metalness: 0.2 }));
  helmet.position.set(0, 1.36, 0.02); g.add(helmet);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.02), new THREE.MeshStandardMaterial({ color: '#101416', roughness: 0.1, metalness: 0.4 }));
  visor.position.set(0, 1.37, 0.16); g.add(visor);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.3, 4, 6), new THREE.MeshStandardMaterial({ color: '#313234', roughness: 0.8 }));
    arm.position.set(s * 0.25, 1.0, 0.2); arm.rotation.x = -0.9; arm.rotation.z = s * 0.18; g.add(arm);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.34, 4, 6), new THREE.MeshStandardMaterial({ color: '#25262a', roughness: 0.9 }));
    leg.position.set(s * 0.2, 0.55, 0.05); leg.rotation.x = 0.65; g.add(leg);
  }
  g.visible = false;
  return g;
}

export function createVehicleModel(typeId, color, opts = {}) {
  const spec = VEHICLES[typeId] || VEHICLES.sedan;
  const c = color || spec.color;
  const isTraffic = !!opts.isTraffic;
  const materials = createMaterials(c, opts);
  const root = new THREE.Group();
  root.userData.typeId = typeId;
  const parts = {};
  const wheels = [];
  let rider = null;

  if (typeId === 'bike') {
    const L = 2.05, R = 0.33;
    part(parts, 'tire', new THREE.TorusGeometry(R, 0.075, 8, 22), [0, R, 0.66], [0, Math.PI / 2, 0]);
    part(parts, 'rim', new THREE.CylinderGeometry(R * 0.55, R * 0.55, 0.07, 10), [0, R, 0.66], [0, 0, Math.PI / 2]);
    part(parts, 'tire', new THREE.TorusGeometry(R, 0.075, 8, 22), [0, R, -0.66], [0, Math.PI / 2, 0]);
    part(parts, 'rim', new THREE.CylinderGeometry(R * 0.55, R * 0.55, 0.07, 10), [0, R, -0.66], [0, 0, Math.PI / 2]);
    // frame
    part(parts, 'dark', new THREE.BoxGeometry(0.14, 0.12, 1.28), [0, 0.6, 0]);
    part(parts, 'paint', new THREE.CylinderGeometry(0.15, 0.18, 0.42, 12), [0, 0.82, 0.06], [Math.PI / 2.1, 0, 0]);
    part(parts, 'interior', new THREE.BoxGeometry(0.28, 0.1, 0.55), [0, 0.86, -0.28]);
    part(parts, 'chrome', new THREE.BoxGeometry(0.5, 0.035, 0.035), [0, 1.02, 0.4]);
    part(parts, 'headlight', new THREE.SphereGeometry(0.1, 12, 8), [0, 0.86, 0.62]);
    part(parts, 'chrome', new THREE.CylinderGeometry(0.055, 0.07, 0.7, 8), [0.19, 0.43, -0.3], [0.3, 0, 0]);
    part(parts, 'taillight', new THREE.BoxGeometry(0.1, 0.06, 0.03), [0, 0.82, -0.62]);
    part(parts, 'plate', new THREE.BoxGeometry(0.26, 0.09, 0.02), [0, 0.65, -0.8]);
    // wheel spin groups for player
    if (!isTraffic) {
      for (const z of [0.66, -0.66]) {
        const wheel = new THREE.Group();
        const tireGeo = new THREE.TorusGeometry(R, 0.075, 8, 22);
        tireGeo.rotateY(Math.PI / 2);
        const tire = new THREE.Mesh(tireGeo, materials.tire); wheel.add(tire);
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.55, R * 0.55, 0.07, 10).rotateZ(Math.PI / 2), materials.rim); wheel.add(rim);
        wheel.position.set(0, R, z); root.add(wheel); wheels.push({ steer: wheel, spin: wheel, radius: R });
      }
    }
    rider = makeRider(materials);
    root.add(rider);
  } else if (typeId === 'auto') {
    const R = 0.29;
    part(parts, 'paint', new RoundedBoxGeometry(1.35, 0.55, 2.25, 3, 0.1), [0, 0.62, 0]);
    part(parts, 'paint', new RoundedBoxGeometry(1.3, 0.12, 1.55, 2, 0.02), [0, 1.65, -0.18]);
    part(parts, 'dark', new THREE.BoxGeometry(1.26, 0.08, 1.4), [0, 1.58, -0.18]);
    for (const s of [-1, 1]) {
      part(parts, 'dark', new THREE.BoxGeometry(0.06, 0.95, 0.06), [s * 0.63, 1.08, 0.45]);
      part(parts, 'dark', new THREE.BoxGeometry(0.06, 0.95, 0.06), [s * 0.63, 1.08, -0.78]);
      part(parts, 'green', new THREE.BoxGeometry(0.07, 1.05, 1.63), [s * 0.64, 1.1, -0.1]);
    }
    part(parts, 'glass', new RoundedBoxGeometry(1.18, 0.75, 0.04, 2, 0.01), [0, 1.12, 0.52], [-0.12, 0, 0]);
    part(parts, 'interior', new THREE.BoxGeometry(0.92, 0.22, 0.62), [0, 0.92, -0.32]);
    part(parts, 'interior', new THREE.BoxGeometry(0.92, 0.35, 0.15), [0, 1.0, -0.62]);
    part(parts, 'dark', new THREE.CylinderGeometry(0.1, 0.1, 0.05, 12), [0, 1.02, 0.16], [Math.PI / 2, 0, 0]);
    part(parts, 'headlight', new THREE.SphereGeometry(0.13, 12, 8), [0, 0.72, 1.13]);
    part(parts, 'taillight', new THREE.BoxGeometry(0.2, 0.1, 0.03), [0, 0.7, -1.14]);
    part(parts, 'plate', new THREE.BoxGeometry(0.28, 0.09, 0.02), [0, 0.5, 1.14]);
    part(parts, 'chrome', new THREE.BoxGeometry(1.34, 0.06, 0.08), [0, 0.28, 1.1]);
    if (!isTraffic) {
      const positions = [[0, R, 1.0], [-0.62, R, -0.78], [0.62, R, -0.78]];
      for (const pos of positions) {
        const wheel = new THREE.Group();
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.18, 16).rotateZ(Math.PI / 2), materials.tire); wheel.add(tire);
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.5, R * 0.5, 0.19, 10).rotateZ(Math.PI / 2), materials.rim); wheel.add(rim);
        wheel.position.set(...pos); root.add(wheel); wheels.push({ steer: wheel, spin: wheel, radius: R });
      }
    } else {
      for (const pos of [[0, R, 1.0], [-0.62, R, -0.78], [0.62, R, -0.78]]) {
        part(parts, 'tire', new THREE.CylinderGeometry(R, R, 0.18, 16).rotateZ(Math.PI / 2), pos);
      }
    }
  } else if (typeId === 'bus') {
    const L = 10.2, W = 2.52, H = 3.15, R = 0.48;
    part(parts, 'paint', new RoundedBoxGeometry(W, H * 0.78, L, 3, 0.18), [0, R + H * 0.39, 0]);
    part(parts, 'glass', new THREE.BoxGeometry(W * 0.9, 0.72, L * 0.86), [0, R + H * 0.58, 0.1]);
    part(parts, 'paint', new RoundedBoxGeometry(W * 0.98, 0.22, L, 2, 0.03), [0, R + H * 0.78, 0]);
    part(parts, 'dark', new THREE.BoxGeometry(W * 1.01, 0.35, L * 0.96), [0, R + 0.16, 0]);
    part(parts, 'glass', new RoundedBoxGeometry(W * 0.86, H * 0.3, 0.06, 2, 0.01), [0, R + H * 0.6, L * 0.502]);
    part(parts, 'dark', new THREE.BoxGeometry(0.08, H * 0.66, L * 0.9), [W * 0.43, R + H * 0.42, 0]);
    part(parts, 'headlight', new THREE.BoxGeometry(W * 0.22, 0.12, 0.04), [-W * 0.3, R + 0.3, L * 0.505]);
    part(parts, 'headlight', new THREE.BoxGeometry(W * 0.22, 0.12, 0.04), [W * 0.3, R + 0.3, L * 0.505]);
    part(parts, 'taillight', new THREE.BoxGeometry(W * 0.18, 0.2, 0.04), [-W * 0.32, R + 0.3, -L * 0.505]);
    part(parts, 'taillight', new THREE.BoxGeometry(W * 0.18, 0.2, 0.04), [W * 0.32, R + 0.3, -L * 0.505]);
    part(parts, 'plate', new THREE.BoxGeometry(0.5, 0.14, 0.02), [0, R + 0.2, L * 0.508]);
    part(parts, 'chrome', new THREE.BoxGeometry(W * 0.94, 0.14, 0.1), [0, R + 0.05, L * 0.5]);
    for (const z of [L * 0.34, -L * 0.28]) for (const s of [-1, 1]) {
      part(parts, 'tire', new THREE.CylinderGeometry(R, R, 0.3, 16).rotateZ(Math.PI / 2), [s * W * 0.42, R, z]);
      part(parts, 'rim', new THREE.CylinderGeometry(R * 0.5, R * 0.5, 0.31, 10).rotateZ(Math.PI / 2), [s * W * 0.42, R, z]);
    }
  } else {
    // cars / suv / taxi
    const isSuv = typeId === 'suv';
    const isAmb = typeId === 'ambassador';
    const L = isSuv ? 4.85 : isAmb ? 4.45 : typeId === 'hatchback' ? 3.68 : 4.55;
    const W = isSuv ? 2.0 : isAmb ? 1.8 : typeId === 'hatchback' ? 1.68 : 1.8;
    const H = isSuv ? 1.92 : isAmb ? 1.62 : typeId === 'hatchback' ? 1.48 : 1.5;
    const wheelbase = isSuv ? 2.9 : isAmb ? 2.75 : typeId === 'hatchback' ? 2.4 : 2.7;
    const track = W * 0.84;
    const R = isSuv ? 0.4 : 0.34;
    const groundY = 0;
    const car = carParts(typeId, L, W, H, wheelbase, track, groundY);
    Object.assign(parts, car);
    if (typeId === 'taxi') {
      part(parts, 'paint', new RoundedBoxGeometry(W * 0.86, 0.08, L * 0.55, 2, 0.02), [0, 1.14, -0.04]);
      part(parts, 'yellow', new THREE.BoxGeometry(0.42, 0.18, 0.28), [0, 1.26, -0.02]);
      part(parts, 'dark', new THREE.BoxGeometry(0.34, 0.06, 0.02), [0, 1.28, 0.13]);
    }
    if (isSuv) {
      for (const s of [-1, 1]) part(parts, 'chrome', new THREE.BoxGeometry(0.05, 0.08, 1.7), [s * W * 0.38, 1.85, -0.25]);
      part(parts, 'dark', new THREE.BoxGeometry(W * 0.92, 0.18, 0.1), [0, 0.82, L * 0.49]);
    }
    if (!isTraffic) {
      for (const z of [wheelbase / 2, -wheelbase / 2]) for (const s of [-1, 1]) {
        const wh = makeWheel(materials, R, isSuv ? 0.36 : 0.26, true);
        wh.steer.position.set(s * track / 2, R, z);
        root.add(wh.steer);
        wh.front = z > 0;
        wheels.push(wh);
      }
    } else {
      for (const z of [wheelbase / 2, -wheelbase / 2]) for (const s of [-1, 1]) {
        part(parts, 'tire', new THREE.CylinderGeometry(R, R, isSuv ? 0.36 : 0.26, 16).rotateZ(Math.PI / 2), [s * track / 2, R, z]);
      }
    }
  }

  const merged = buildMerged(parts, materials);
  root.add(merged);

  // underglow
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 4.2), new THREE.MeshBasicMaterial({
    color: '#45d6ff', transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
  }));
  neon.rotation.x = -Math.PI / 2; neon.position.y = 0.03; neon.visible = false;
  root.add(neon);

  // spoiler
  const spoiler = new THREE.Group();
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.28), materials.dark);
  wing.position.set(0, 0.95, -1.85); spoiler.add(wing);
  for (const s of [-1, 1]) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.1), materials.dark); st.position.set(s * 0.48, 0.84, -1.85); spoiler.add(st); }
  spoiler.visible = false;
  if (typeId !== 'bike' && typeId !== 'bus' && typeId !== 'auto') root.add(spoiler);

  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, materials, wheels, rider, neon, spoiler, spec };
}

export class Vehicle {
  constructor(scene, world, typeId, opts = {}) {
    this.scene = scene;
    this.world = world;
    this.typeId = typeId;
    this.spec = VEHICLES[typeId] || VEHICLES.sedan;
    this.position = new THREE.Vector3(opts.x ?? 0, 0, opts.z ?? 0);
    this.yaw = opts.yaw ?? 0;
    this.speed = 0;
    this.steerAngle = 0;
    this.steerInput = 0;
    this.isPlayer = !!opts.isPlayer;
    this.isTraffic = !!opts.isTraffic;
    this.parked = opts.parked !== false;
    this.health = 100;
    this.config = { color: opts.color || this.spec.color, rim: '#c9c6bd', neon: false, spoiler: false, tint: false };
    const model = createVehicleModel(typeId, this.config.color, { isTraffic: this.isTraffic, secondary: opts.secondary, tertiary: opts.tertiary });
    this.model = model.root;
    this.materials = model.materials;
    this.wheels = model.wheels;
    this.rider = model.rider;
    this.neon = model.neon;
    this.spoiler = model.spoiler;
    this.model.position.copy(this.position);
    this.model.rotation.y = this.yaw;
    scene.add(this.model);

    this.headlight = new THREE.SpotLight('#ffe7bd', 0, 90, 0.55, 0.55, 1.2);
    this.headlight.position.set(0, 0.9, 2);
    this.headlight.target.position.set(0, 0.2, 18);
    this.model.add(this.headlight);
    this.model.add(this.headlight.target);
    this.headlight.visible = false;

    this.engineSound = null;
    this.audio = null;
    this.isEntered = false;
    this.driver = null;
    this.bob = 0;
  }

  setColor(color) { this.config.color = color; this.materials.paint.color.set(color); }
  applyCustomization(cfg) {
    this.config = { ...this.config, ...cfg };
    this.materials.paint.color.set(this.config.color);
    this.materials.rim.color.set(this.config.rim || '#c9c6bd');
    this.neon.visible = !!this.config.neon;
    if (this.config.neon) this.neon.material.color.set(this.config.neonColor || '#45d6ff');
    this.spoiler.visible = !!this.config.spoiler;
    if (this.config.tint) { this.materials.glass.color.set('#0a1114'); this.materials.glass.opacity = 0.82; }
    else { this.materials.glass.color.set('#18242a'); this.materials.glass.opacity = 0.58; }
  }

  updateLights(night) {
    const on = night || this.isEntered;
    this.headlight.visible = on && this.speed !== 0;
    this.headlight.intensity = on ? 95 : 0;
    this.materials.headlight.emissiveIntensity = on ? 2.6 : 0.6;
    this.materials.taillight.emissiveIntensity = on ? 2.0 : 0.7;
  }

  updatePlayer(dt, input, world, env, audio) {
    const top = this.spec.topSpeed;
    const accel = this.spec.accel;
    const throttle = input.forward ? 1 : 0;
    const brake = input.back ? 1 : 0;
    const steer = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    let targetSteer = steer * 0.5;
    this.steerAngle = damp(this.steerAngle, targetSteer, 7, dt);

    if (throttle) this.speed += accel * dt;
    else if (brake) {
      if (this.speed > 0.4) this.speed -= accel * 1.6 * dt;
      else this.speed -= accel * 0.55 * dt;
    } else {
      this.speed = damp(this.speed, 0, 0.75, dt);
    }
    if (input.handbrake) this.speed = damp(this.speed, 0, 3.6, dt);
    this.speed = clamp(this.speed, -top * 0.28, top);

    const turn = this.steerAngle * this.spec.handling * 0.6 * clamp(Math.abs(this.speed) / 3, 0, 1) * Math.sign(this.speed || 1);
    this.yaw += turn * dt * (0.5 + Math.min(Math.abs(this.speed) / top, 1) * 0.8);

    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    let nx = this.position.x + fx * this.speed * dt;
    let nz = this.position.z + fz * this.speed * dt;
    if (world && world.collidePlayer) {
      const [cx, cz] = world.collidePlayer(nx, nz, this.typeId === 'bus' ? 1.5 : this.typeId === 'bike' ? 0.55 : 1.15);
      if (Math.abs(cx - nx) > 0.001 || Math.abs(cz - nz) > 0.001) {
        this.speed *= -0.12;
        this.health = Math.max(0, this.health - Math.abs(this.speed) * 3);
      }
      nx = cx; nz = cz;
    }
    this.position.x = nx; this.position.z = nz;
    this.position.x = clamp(this.position.x, -1460, 1460);
    this.position.z = clamp(this.position.z, -1360, 1460);
    this.model.position.copy(this.position);
    this.model.rotation.y = this.yaw;

    for (const w of this.wheels) {
      w.spin.rotation.x -= this.speed * dt / w.radius;
      if (w.front) w.steer.rotation.y = this.steerAngle;
    }
    this.updateLights(env?.isNight || false);
    if (this.rider) this.rider.visible = true;
    if (audio) audio.engine(this.speed, top, throttle > 0);
  }

  updateParked(dt, time, env) {
    this.updateLights(env?.isNight || false);
    this.bob = Math.sin(time * 2 + this.position.x) * 0.001;
  }

  enter(player) {
    this.isEntered = true;
    this.parked = false;
    this.driver = player;
    player.setInVehicle(this);
    this.rider.visible = true;
    if (this.neon.visible) this.neon.visible = true;
  }

  exit() {
    this.isEntered = false;
    this.parked = true;
    this.driver = null;
  }
}

// ── Traffic ──────────────────────────────────────────────────
export class TrafficSystem {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.cars = [];
    this.routes = world.trafficRoutes || [];
    this.rng = mulberry32(7771);
    this.build();
  }

  build() {
    const types = ['sedan', 'hatchback', 'taxi', 'suv', 'auto', 'sedan', 'hatchback'];
    const colors = ['#d8d2c4', '#2e3a44', '#9c2f28', '#3c4a3e', '#d8b453', '#e9e5db', '#26333d', '#5b6770', '#c87a36'];
    for (const route of this.routes) {
      const count = route.cars || 1;
      for (let i = 0; i < count; i++) {
        const type = route.type || pick(this.rng, types);
        const color = pick(this.rng, colors);
        const car = new Vehicle(this.scene, this.world, type, {
          x: route.curve.getPointAt((i / count + 0.12) % 1).x,
          z: route.curve.getPointAt((i / count + 0.12) % 1).z,
          yaw: 0, isTraffic: true, color, parked: false
        });
        car.route = route;
        car.t = (i / count + 0.12 + this.rng() * 0.2) % 1;
        car.trafficSpeed = route.speed || (8 + this.rng() * 7);
        car.lane = route.laneOffset ?? (3.3 + this.rng() * 2);
        car.model.traverse(o => { if (o.isMesh && o.material === car.materials.glass) o.castShadow = false; });
        this.cars.push(car);
      }
    }
  }

  update(dt, time, env) {
    for (const car of this.cars) {
      const route = car.route;
      const len = route.length || 400;
      car.t = (car.t + (car.trafficSpeed * dt) / len) % 1;
      const p = route.curve.getPointAt(car.t);
      const tan = route.curve.getTangentAt(car.t);
      const nx = -tan.z, nz = tan.x;
      car.position.x = p.x + nx * car.lane;
      car.position.z = p.z + nz * car.lane;
      car.yaw = Math.atan2(tan.x, tan.z);
      car.model.position.set(car.position.x, 0, car.position.z);
      car.model.rotation.y = car.yaw;
      car.model.rotation.z = Math.sin(time * 1.7 + car.t * 20) * 0.005;
      car.updateLights(env?.isNight || false);
      car.headlight.visible = false;
      car.materials.headlight.emissiveIntensity = env?.isNight ? 2.4 : 0.7;
      car.materials.taillight.emissiveIntensity = env?.isNight ? 1.8 : 0.7;
      if (car.wheels.length) for (const w of car.wheels) w.spin.rotation.x -= car.trafficSpeed * dt / w.radius;
    }
  }
}

// ── Pedestrians ──────────────────────────────────────────────
export class PedestrianSystem {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.people = [];
    this.rng = mulberry32(11113);
    this.count = 0;
    this.build();
  }

  build() {
    const loops = this.world.pedestrianLoops || [];
    if (!loops.length) return;
    const shirts = ['#b44a3a', '#496d8a', '#d3b26a', '#4e7c58', '#8b5c9c', '#d8d1c4', '#3b3e42', '#b07a4a', '#7a3d36', '#5e6b73'];
    const pants = ['#2f3133', '#3d4650', '#6d5b46', '#232426', '#4a4c4f'];
    const skins = ['#8d6247', '#a9795a', '#c19370', '#6f4a36', '#d2a57e'];
    const max = 26;
    this.people = [];
    for (const loop of loops) {
      const n = loop.count || 2;
      for (let i = 0; i < n; i++) {
        this.people.push({
          loop, t: (i / n + this.rng() * 0.16) % 1,
          speed: 1.1 + this.rng() * 0.7,
          phase: this.rng() * TAU,
          scale: 0.9 + this.rng() * 0.17,
          shirt: pick(this.rng, shirts), pants: pick(this.rng, pants), skin: pick(this.rng, skins),
          lane: loop.lane ?? 4.5
        });
      }
    }
    this.people = this.people.slice(0, max);
    this.count = this.people.length;
    const N = this.count;
    const bodyGeo = new THREE.CapsuleGeometry(0.19, 0.42, 4, 8);
    bodyGeo.translate(0, 0, 0);
    this.bodyMesh = new THREE.InstancedMesh(bodyGeo, new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0 }), N);
    this.headMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 12, 10), new THREE.MeshStandardMaterial({ roughness: 0.65 }), N);
    this.legMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.5, 0.13), new THREE.MeshStandardMaterial({ roughness: 0.9 }), N * 2);
    this.armMesh = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.05, 0.32, 3, 6), new THREE.MeshStandardMaterial({ roughness: 0.86 }), N * 2);
    this.torsoMesh = this.bodyMesh;
    for (const m of [this.bodyMesh, this.headMesh, this.legMesh, this.armMesh]) {
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      this.scene.add(m);
    }
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      this.bodyMesh.setColorAt(i, c.set(this.people[i].shirt));
      this.headMesh.setColorAt(i, c.set(this.people[i].skin));
      this.legMesh.setColorAt(i * 2, c.set(this.people[i].pants));
      this.legMesh.setColorAt(i * 2 + 1, c.set(this.people[i].pants));
      this.armMesh.setColorAt(i * 2, c.set(this.people[i].shirt));
      this.armMesh.setColorAt(i * 2 + 1, c.set(this.people[i].shirt));
    }
    this.bodyMesh.instanceColor.needsUpdate = true;
    this.headMesh.instanceColor.needsUpdate = true;
    this.legMesh.instanceColor.needsUpdate = true;
    this.armMesh.instanceColor.needsUpdate = true;
    this.dummy = new THREE.Object3D();
  }

  update(dt, time) {
    if (!this.count) return;
    const d = this.dummy;
    for (let i = 0; i < this.count; i++) {
      const p = this.people[i];
      const len = p.loop.length || 500;
      p.t = (p.t + (p.speed * dt) / len) % 1;
      const pos = p.loop.curve.getPointAt(p.t);
      const tan = p.loop.curve.getTangentAt(p.t);
      const nx = -tan.z, nz = tan.x;
      const x = pos.x + nx * p.lane;
      const z = pos.z + nz * p.lane;
      const heading = Math.atan2(tan.x, tan.z);
      const phase = p.phase + p.t * (len / 1.05) * 0.9;
      const swing = Math.sin(phase) * 0.5;
      const bob = Math.abs(Math.sin(phase)) * 0.035;
      const s = p.scale;

      d.position.set(x, (0.72 + bob) * s, z);
      d.rotation.set(0, heading, 0);
      d.scale.set(s, s, s);
      d.updateMatrix();
      this.bodyMesh.setMatrixAt(i, d.matrix);

      d.position.set(x, (1.34 + bob) * s, z);
      d.rotation.set(0, heading, 0);
      d.scale.set(s, s, s);
      d.updateMatrix();
      this.headMesh.setMatrixAt(i, d.matrix);

      for (let l = 0; l < 2; l++) {
        const side = l === 0 ? -1 : 1;
        d.position.set(
          x + Math.cos(heading) * side * 0.1 * s,
          (0.45 + bob) * s,
          z - Math.sin(heading) * side * 0.1 * s
        );
        d.rotation.set(swing * (l === 0 ? 1 : -1), heading, 0);
        d.scale.set(s, s, s);
        d.updateMatrix();
        this.legMesh.setMatrixAt(i * 2 + l, d.matrix);
      }
      for (let a = 0; a < 2; a++) {
        const side = a === 0 ? -1 : 1;
        d.position.set(
          x + Math.cos(heading) * side * 0.28 * s,
          (1.05 + bob) * s,
          z - Math.sin(heading) * side * 0.28 * s
        );
        d.rotation.set(-swing * (a === 0 ? 1 : -1), heading, side * 0.1);
        d.scale.set(s, s, s);
        d.updateMatrix();
        this.armMesh.setMatrixAt(i * 2 + a, d.matrix);
      }
    }
    this.bodyMesh.instanceMatrix.needsUpdate = true;
    this.headMesh.instanceMatrix.needsUpdate = true;
    this.legMesh.instanceMatrix.needsUpdate = true;
    this.armMesh.instanceMatrix.needsUpdate = true;
  }
}

// ── Parked fleet ─────────────────────────────────────────────
export function createParkedFleet(scene, world) {
  const fleet = [];
  const rng = mulberry32(991);
  const placements = [
    { city: 'rajkot', type: 'ambassador', offset: [-30, 72], yaw: Math.PI / 2, player: true, color: '#e7dfc9' },
    { city: 'rajkot', type: 'auto', offset: [62, -62], yaw: 0.4, color: '#2d6b45', secondary: '#e2b23c' },
    { city: 'rajkot', type: 'taxi', offset: [124, 0], yaw: Math.PI, color: '#e5b83d' },
    { city: 'ahmedabad', type: 'sedan', offset: [0, 124], yaw: 0.2, color: '#26333d' },
    { city: 'ahmedabad', type: 'auto', offset: [-62, 62], yaw: Math.PI / 2, color: '#2d6b45' },
    { city: 'mumbai', type: 'taxi', offset: [-124, 0], yaw: 0.9, color: '#e5b83d' },
    { city: 'mumbai', type: 'suv', offset: [62, 62], yaw: -1.2, color: '#2d3b33' },
    { city: 'mumbai', type: 'bike', offset: [-62, -62], yaw: 2.2, color: '#181a1b' },
    { city: 'delhi', type: 'suv', offset: [-62, 0], yaw: 0, color: '#232a30' },
    { city: 'delhi', type: 'sedan', offset: [124, 0], yaw: Math.PI, color: '#d8d2c4' },
    { city: 'gurugram', type: 'suv', offset: [0, 0], yaw: 1.1, color: '#3c3c3c' },
    { city: 'bahadurgarh', type: 'bus', offset: [0, 0], yaw: 0.1, color: '#8f2f2a' },
    { city: 'jaipur', type: 'hatchback', offset: [0, 0], yaw: -0.7, color: '#b23b30' },
    { city: 'kutch', type: 'suv', offset: [-124, 62], yaw: 0.5, color: '#4b5641' },
    { city: 'kashmir', type: 'bike', offset: [0, 0], yaw: 1.4, color: '#181a1b' },
    { city: 'goa', type: 'hatchback', offset: [-62, 62], yaw: 0.2, color: '#d6b85a' },
    { city: 'kerala', type: 'auto', offset: [0, 0], yaw: -0.4, color: '#2d6b45' },
    { city: 'bhopal', type: 'sedan', offset: [62, 62], yaw: 2.1, color: '#d8d2c4' }
  ];
  for (const p of placements) {
    const city = CITY_BY_ID[p.city];
    const x = city.center[0] + p.offset[0], z = city.center[1] + p.offset[1];
    const v = new Vehicle(scene, world, p.type, {
      x, z, yaw: p.yaw, color: p.color, secondary: p.secondary,
      parked: true, isPlayer: p.player
    });
    v.playerCar = !!p.player;
    v.cityId = p.city;
    fleet.push(v);
  }
  return fleet;
}
