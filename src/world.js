import * as THREE from 'three';
import { Batch, ribbonGeometry, quadGeometry } from './roadutil.js';
import { buildLandmark } from './landmarks.js';
import {
  CITIES, CITY_BY_ID, HIGHWAYS, COASTLINE, MISSIONS, SIDE_MISSIONS,
  PROPERTIES, WORLD, SPAWN
} from './data.js';
import {
  clamp, dist2D, makeSpatialHash, makeCurve, mulberry32, range, pick,
  resolveCircleBoxes, rngFor
} from './utils.js';
import {
  facadeTextures, roofTexture, asphaltTexture, pavementTexture, grassTexture,
  sandTexture, saltTexture, waterNormalTexture, signTexture, glowTexture
} from './textures.js';

const std = (color, roughness = 0.85, metalness = 0, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

function makeMaterials() {
  const asphalt = asphaltTexture();
  const pavement = pavementTexture();
  const sand = sandTexture();
  const salt = saltTexture();

  const m = {
    asphalt: std('#cfcfd2', 0.96, 0.02, { map: asphalt }),
    pavement: std('#e9e5dd', 0.9, 0, { map: pavement }),
    lawn: std('#c8d2ac', 0.95, 0, { map: grassTexture() }),
    dirt: std('#9d8a6c', 0.97, 0),
    stone: std('#b6aa94', 0.82, 0.02),
    stoneDark: std('#6f6a60', 0.9, 0.02),
    sandstone: std('#c9a578', 0.86, 0),
    gold: std('#d7b167', 0.32, 0.75),
    marble: std('#e9e4d8', 0.42, 0.03),
    white: std('#ddd8cc', 0.75, 0.02),
    cream: std('#d9cfb9', 0.82, 0),
    dark: std('#25282a', 0.7, 0.18),
    metal: std('#8f9497', 0.34, 0.82),
    tire: std('#141516', 0.96, 0.03),
    wood: std('#7a5636', 0.9, 0),
    brick: std('#8c4d39', 0.95, 0),
    darkRed: std('#5c2c24', 0.9, 0),
    terracotta: std('#b4654a', 0.9, 0),
    mud: std('#a8835f', 0.98, 0),
    thatch: std('#9c7c48', 0.98, 0),
    sand: std('#e4d6b8', 0.96, 0, { map: sand }),
    salt: std('#f4f1e7', 0.85, 0, { map: salt }),
    basalt: std('#4d4d4b', 0.88, 0.02),
    redStone: std('#a55b45', 0.9, 0),
    pink: std('#caa18e', 0.88, 0),
    pinkDark: std('#a97863', 0.9, 0),
    pinkLight: std('#e0bdab', 0.82, 0),
    rock: std('#8c8377', 0.98, 0),
    orange: std('#d47a3e', 0.86, 0),
    blue: std('#3f6c8c', 0.7, 0.15),
    cyan: std('#67c4de', 0.35, 0.2, { emissive: '#1d6a80', emissiveIntensity: 0.4 }),
    cyberGlass: std('#243d47', 0.16, 0.55, { transparent: true, opacity: 0.82 }),
    cyanGlass: std('#3c8ba1', 0.12, 0.4, { transparent: true, opacity: 0.6 }),
    warehouse: std('#9b958a', 0.92, 0.02),
    warehouseDark: std('#585b5c', 0.9, 0.08),
    redContainer: std('#9e3d31', 0.82, 0.1),
    blueContainer: std('#2f557b', 0.82, 0.1),
    concrete: std('#bdb8ad', 0.95, 0),
    hull: std('#5c4027', 0.85, 0),
    houseboatWood: std('#8b6239', 0.85, 0),
    houseboatRoof: std('#5c3a24', 0.9, 0),
    lotus: std('#6b8c5f', 0.7, 0),
    pine: std('#3c5a3c', 0.95, 0),
    bark: std('#5b4633', 0.96, 0),
    leaf: std('#4c6b3d', 0.96, 0),
    leaf2: std('#5d7a47', 0.96, 0),
    palm: std('#4f6e3d', 0.95, 0),
    coconut: std('#6e5332', 0.9, 0),
    tea: std('#496a42', 0.98, 0),
    teaDark: std('#3a5836', 0.98, 0),
    net: std('#d9d2c0', 0.85, 0, { transparent: true, opacity: 0.4, side: THREE.DoubleSide }),
    flame: std('#ffb247', 0.3, 0, { emissive: '#ff8b2c', emissiveIntensity: 2.2 }),
    lampGlow: std('#ffd999', 0.2, 0, { emissive: '#ffce7d', emissiveIntensity: 1.7 }),
    roadLine: std('#d9d3c2', 0.8, 0, { emissive: '#8a8476', emissiveIntensity: 0.2 }),
    water: new THREE.MeshStandardMaterial({
      color: '#2b515a', roughness: 0.16, metalness: 0.35, transparent: true,
      opacity: 0.92, normalMap: waterNormalTexture(), normalScale: new THREE.Vector2(0.7, 0.7)
    }),
    paint: [
      std('#b06445', 0.8, 0.02), std('#3d6f87', 0.8, 0.02),
      std('#d4a84d', 0.8, 0.02), std('#7d8f5f', 0.8, 0.02)
    ]
  };
  m.water.normalMap.wrapS = m.water.normalMap.wrapT = THREE.RepeatWrapping;
  m.water.normalMap.repeat.set(12, 12);
  return m;
}

function buildFacadeMaterial(style) {
  const f = facadeTextures(style);
  return new THREE.MeshStandardMaterial({
    map: f.map, roughnessMap: f.roughnessMap, emissiveMap: f.emissiveMap,
    emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.36,
    roughness: 0.88, metalness: 0.02
  });
}

// ─────────────────────────────────────────────────────────────
export class World {
  constructor(scene, quality = 'medium') {
    this.scene = scene;
    this.quality = quality;
    this.group = new THREE.Group();
    this.group.name = 'world';
    scene.add(this.group);
    this.mats = makeMaterials();
    this.facadeMaterials = {};
    this.colliderBoxes = [];
    this.spatial = makeSpatialHash(58);
    this.animated = [];
    this.trafficRoutes = [];
    this.pedestrianLoops = [];
    this.rng = mulberry32(20260101);
    this.time = 0;
    this.currentCity = CITY_BY_ID[SPAWN.city];
    this.waterMaterials = [this.mats.water];
    this.cameraWilayah = 42;

    this.buildGround();
    this.buildSea();
    this.buildExclusions();
    this.buildCities();
    this.buildHighways();
    this.buildTrafficRoutes();
    this.buildPedestrianLoops();
    this.buildMountains();
    this.buildSpecialPlaces();
    this.buildLakes();
  }

  // ── foundation ─────────────────────────────────────────────
  buildGround() {
    const geo = new THREE.PlaneGeometry(3400, 3200, 1, 1);
    geo.rotateX(-Math.PI / 2);
    const groundTex = grassTexture();
    const mat = new THREE.MeshStandardMaterial({
      map: groundTex, color: '#d9d2b8', roughness: 1, metalness: 0
    });
    const ground = new THREE.Mesh(geo, mat);
    ground.position.set(-20, -0.02, 20);
    ground.receiveShadow = true;
    this.group.add(ground);
    this.ground = ground;

    // broad sandy/arid belts to break up the green
    const patches = [
      { x: -900, z: -50, r: 560, color: '#bda778' },
      { x: 260, z: -700, r: 430, color: '#a9a08a' },
      { x: -250, z: 480, r: 330, color: '#8d9575' },
      { x: 80, z: 980, r: 340, color: '#8aa47a' }
    ];
    for (const p of patches) {
      const g = new THREE.CircleGeometry(p.r, 30);
      g.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(g, std(p.color, 1, 0, { transparent: true, opacity: 0.35 }));
      mesh.position.set(p.x, 0.005, p.z);
      this.group.add(mesh);
    }
  }

  buildSea() {
    const pts = COASTLINE.map(p => new THREE.Vector2(p[0], -p[1]));
    pts.push(new THREE.Vector2(-1650, 1650));
    pts.push(new THREE.Vector2(-1650, -1600));
    const shape = new THREE.Shape(pts);
    const geo = new THREE.ShapeGeometry(shape, 22);
    geo.rotateX(-Math.PI / 2);
    const sea = new THREE.Mesh(geo, this.mats.water);
    sea.position.y = 0.045;
    sea.receiveShadow = true;
    this.group.add(sea);
  }

  buildExclusions() {
    const map = new Map();
    const add = (cityId, point, radius) => {
      if (!cityId || !CITY_BY_ID[cityId] || !Array.isArray(point)) return;
      if (!map.has(cityId)) map.set(cityId, []);
      map.get(cityId).push({ x: point[0], z: point[1], r: radius });
    };
    // landmark, spawn and safehouse areas
    for (const c of CITIES) {
      add(c.id, c.landmarkOffset, 62);
    }
    add('rajkot', [-62, 78], 26);
    add('rajkot', [-124, 62], 20);
    add('rajkot', SPAWN.offset, 18);
    add('ahmedabad', [-124, 0], 46);
    add('mumbai', [-155, 62], 48);
    add('delhi', [0, 0], 72);
    add('jaipur', [0, -42], 46);
    add('kutch', [-155, 155], 120);
    add('bhopal', [0, 124], 100);
    add('kashmir', [-95, 18], 150);
    add('mountabu', [-30, 53], 56);
    add('goa', [-124, 124], 82);
    add('kerala', [0, 100], 132);

    const all = [...MISSIONS, ...SIDE_MISSIONS];
    for (const mission of all) {
      for (const step of mission.steps || []) {
        const city = step.city || mission.city;
        add(city, step.p, step.type === 'collect' ? 42 : 30);
      }
    }
    for (const p of PROPERTIES) add(p.city, p.offset, 22);
    // keep the Ahmedabad riverfront clear
    for (let z = -260; z <= 260; z += 40) add('ahmedabad', [-124, z], 40);
    // keep lake shores free
    for (let i = 0; i < 10; i++) add('bhopal', [-80 + i * 18, 118], 62);
    for (let i = 0; i < 12; i++) add('kashmir', [-220 + i * 30, 25], 46);

    this.exclusions = map;
  }

  exclusionAir(cityId, x, z) {
    const list = this.exclusions?.get(cityId);
    if (!list) return false;
    for (const e of list) {
      if ((x - e.x) * (x - e.x) + (z - e.z) * (z - e.z) < e.r * e.r) return true;
    }
    return false;
  }

  // ── cities ─────────────────────────────────────────────────
  buildCities() {
    const buildingBatch = new Batch();
    const markBatch = new Batch();
    const greenBatch = new Batch();
    const sideBatch = new Batch();
    const lampBatch = new Batch();
    const shopBatch = new Batch();
    const m = this.mats;

    for (const city of CITIES) {
      const rng = rngFor('city-' + city.id);
      const cx = city.center[0], cz = city.center[1];
      const radius = city.radius;

      this.facadeMaterials[city.id] = buildFacadeMaterial(city.style);

      // city ground pad
      const padGeo = new THREE.CircleGeometry(radius * 1.08, 42);
      padGeo.rotateX(-Math.PI / 2);
      const padMat = new THREE.MeshStandardMaterial({
        map: pavementTexture(), color: new THREE.Color(city.accent).lerp(new THREE.Color('#ece3d1'), 0.78),
        roughness: 0.98, metalness: 0
      });
      const pad = new THREE.Mesh(padGeo, padMat);
      pad.position.set(cx, 0.025, cz);
      pad.receiveShadow = true;
      this.group.add(pad);

      // street grid
      const span = radius * 1.62;
      const n = clamp(Math.round(radius / 31), 4, 7);
      const cell = span / n;
      const roadW = Math.max(7, cell * 0.24);
      const half = span / 2 + cell / 2;
      for (let k = 0; k <= n; k++) {
        const off = -span / 2 + k * cell;
        const gx = cx + off, gz = cz + off;
        const hGeom = quadGeometry(cx, gz, span + cell, roadW, 0, 0.075);
        const vGeom = quadGeometry(gx, cz, roadW, span + cell, 0, 0.075);
        const hMesh = new THREE.Mesh(hGeom, m.asphalt); hMesh.receiveShadow = true;
        const vMesh = new THREE.Mesh(vGeom, m.asphalt); vMesh.receiveShadow = true;
        this.group.add(hMesh, vMesh);

        // pavements and street furniture
        const sw = 3.4;
        sideBatch.box(span + cell, 0.1, sw, cx, 0.058, gz - roadW / 2 - sw / 2, m.pavement);
        sideBatch.box(span + cell, 0.1, sw, cx, 0.058, gz + roadW / 2 + sw / 2, m.pavement);
        sideBatch.box(sw, 0.1, span + cell, gx - roadW / 2 - sw / 2, 0.058, cz, m.pavement);
        sideBatch.box(sw, 0.1, span + cell, gx + roadW / 2 + sw / 2, 0.058, cz, m.pavement);

        const addLamp = (x, z, dx, dz) => {
          lampBatch.cyl(0.085, 0.12, 5.3, x, 2.65, z, m.metal, 6);
          lampBatch.box(0.12, 0.12, 0.95, x + dx * 0.45, 5.22, z + dz * 0.45, m.metal);
          shopBatch.box(0.44, 0.14, 0.44, x + dx * 0.92, 5.14, z + dz * 0.92, m.lampGlow);
        };
        for (let d = -span / 2 + cell * 0.5; d < span / 2; d += cell) {
          for (const s of [-1, 1]) {
            addLamp(cx + d, gz + s * (roadW / 2 + 2.3), 0, -s);
            addLamp(gx + s * (roadW / 2 + 2.3), cz + d, -s, 0);
          }
        }
        if (Math.abs(gx - cx) < 1 || Math.abs(gz - cz) < 1) {
          for (let d = -span / 2 + cell * 1.5; d < span / 2; d += cell * 2) {
            if (city.style !== 'gurugram') {
              this.addTree(greenBatch, cx + d, gz + roadW / 2 + 4.6, range(rng, 0.55, 0.85), city);
              this.addTree(greenBatch, gx + roadW / 2 + 4.6, cz + d, range(rng, 0.55, 0.85), city);
            }
          }
        }
        // lane dashes
        for (let d = -half; d < half; d += 9) {
          markBatch.box(0.2, 0.012, 3.0, cx + d, 0.091, gz, m.roadLine);
          markBatch.box(3.0, 0.012, 0.2, gx, 0.091, cz + d, m.roadLine);
        }
      }

      // city blocks
      const facade = this.facadeMaterials[city.id];
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const bx = cx + (i - (n - 1) / 2) * cell;
          const bz = cz + (j - (n - 1) / 2) * cell;
          const dx = bx - cx, dz = bz - cz;
          if (dx * dx + dz * dz > (radius * 0.96) ** 2) continue;
          if (this.exclusionAir(city.id, bx, bz)) continue;
          if (rng() < 0.16) {
            // small park / maidan
            const pg = new THREE.CircleGeometry(cell * 0.3, 14); pg.rotateX(-Math.PI / 2);
            const pm = new THREE.Mesh(pg, m.lawn);
            pm.position.set(bx + range(rng, -4, 4), 0.06, bz + range(rng, -4, 4));
            this.group.add(pm);
            for (let t = 0; t < 3; t++) {
              this.addTree(greenBatch, bx + range(rng, -cell * 0.2, cell * 0.2), bz + range(rng, -cell * 0.2, cell * 0.2), range(rng, 0.7, 1.1), city);
            }
            continue;
          }
          const w = cell * range(rng, 0.42, 0.6);
          const d = cell * range(rng, 0.42, 0.6);
          const h = range(rng, 8, 15) + rng() * radius * 0.16 + (city.style === 'mumbai' || city.style === 'gurugram' ? rng() * 26 : 0);
          const yaw = (rng() - 0.5) * 0.14;
          const jx = bx + range(rng, -2, 2), jz = bz + range(rng, -2, 2);
          buildingBatch.box(w, h, d, jx, h / 2, jz, facade, 0, yaw, 0);
          buildingBatch.box(w + 0.7, 0.7, d + 0.7, jx, h + 0.35, jz, m.stoneDark, 0, yaw, 0);
          // rooftop water tank / parapet
          if (rng() < 0.42) {
            buildingBatch.cyl(1.4, 1.4, 1.8, jx + range(rng, -2, 2), h + 1.25, jz + range(rng, -2, 2), m.dark, 10);
          }
          if (rng() < 0.35) {
            buildingBatch.box(w * 0.35, 1.2, d * 0.35, jx, h + 1.0, jz, m.concrete, 0, yaw, 0);
          }
          // street-level awnings and shop signs
          if (rng() < 0.62) {
            const face = Math.floor(rng() * 4);
            const aw = Math.min(w * 0.72, 7.5);
            const dep = 1.45;
            const col = m.paint[Math.floor(rng() * m.paint.length)];
            if (face === 0) {
              shopBatch.box(aw, 0.12, dep, jx, 2.95, jz - d / 2 - dep / 2, col, 0.1, 0, 0);
              shopBatch.box(aw * 0.62, 0.42, 0.09, jx, 3.55, jz - d / 2 - 0.08, m.lampGlow);
            } else if (face === 1) {
              shopBatch.box(aw, 0.12, dep, jx, 2.95, jz + d / 2 + dep / 2, col, -0.1, 0, 0);
              shopBatch.box(aw * 0.62, 0.42, 0.09, jx, 3.55, jz + d / 2 + 0.08, m.lampGlow);
            } else if (face === 2) {
              shopBatch.box(dep, 0.12, aw, jx - w / 2 - dep / 2, 2.95, jz, col, 0, 0, 0.1);
              shopBatch.box(0.09, 0.42, aw * 0.62, jx - w / 2 - 0.08, 3.55, jz, m.lampGlow);
            } else {
              shopBatch.box(dep, 0.12, aw, jx + w / 2 + dep / 2, 2.95, jz, col, 0, 0, -0.1);
              shopBatch.box(0.09, 0.42, aw * 0.62, jx + w / 2 + 0.08, 3.55, jz, m.lampGlow);
            }
          }
          this.addCollider(jx, jz, w * 0.96, d * 0.96);
        }
      }

      // a few street trees on the outer ring
      for (let t = 0; t < 18; t++) {
        const a = (t / 18) * Math.PI * 2 + rng();
        const rr = radius * range(rng, 0.78, 1.02);
        const x = cx + Math.cos(a) * rr;
        const z = cz + Math.sin(a) * rr;
        if (this.exclusionAir(city.id, x, z)) continue;
        this.addTree(greenBatch, x, z, range(rng, 0.7, 1.25), city);
      }

      // district signage near the entry road
      const signPoint = [cx + radius * 0.62, cz - radius * 0.7];
      const sTex = signTexture(city.name.toUpperCase(), city.state, {
        w: 1024, h: 280, accent: city.accent, bg: '#151817'
      });
      const sMat = new THREE.MeshBasicMaterial({ map: sTex, transparent: true, side: THREE.DoubleSide, toneMapped: false });
      const sMesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 5.6), sMat);
      sMesh.position.set(signPoint[0], 9, signPoint[1]);
      sMesh.rotation.y = -0.45;
      this.group.add(sMesh);
      buildingBatch.box(1.2, 12, 1.2, signPoint[0], 6, signPoint[1] - 0.4, m.metal);
    }

    markBatch.build(this.group, { castShadow: false, receiveShadow: false });
    sideBatch.build(this.group, { castShadow: false, receiveShadow: true });
    greenBatch.build(this.group);
    lampBatch.build(this.group);
    shopBatch.build(this.group);
    const built = buildingBatch.build(this.group);
    built.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

    // landmark geometry for every city
    for (const city of CITIES) buildLandmark(this, city);
  }

  // ── roads ──────────────────────────────────────────────────
  buildHighways() {
    const dashBatch = new Batch();
    const m = this.mats;
    for (const hw of HIGHWAYS) {
      const curve = makeCurve(hw.points, 0.35);
      const pts = [];
      const steps = Math.max(24, Math.round(curve.getLength() / 14));
      for (let i = 0; i <= steps; i++) {
        const p = curve.getPointAt(i / steps);
        pts.push([p.x, p.z]);
      }
      const shoulder = new THREE.Mesh(ribbonGeometry(pts, hw.width + 7, 0.055, 0.02), m.concrete);
      shoulder.receiveShadow = true;
      this.group.add(shoulder);
      const road = new THREE.Mesh(ribbonGeometry(pts, hw.width, 0.082, 0.065), m.asphalt);
      road.receiveShadow = true;
      this.group.add(road);

      for (let i = 6; i < steps - 4; i += 3) {
        const p = curve.getPointAt(i / steps);
        const t = curve.getTangentAt(i / steps);
        const yaw = Math.atan2(t.x, t.z);
        dashBatch.box(0.22, 0.014, 2.8, p.x, 0.096, p.z, m.roadLine, 0, yaw, 0);
      }
      hw.curve = curve;
      hw.length = curve.getLength();

      // roadside lamps roughly every 80 m
      const lampCount = Math.floor(hw.length / 95);
      for (let i = 1; i < lampCount; i++) {
        const t = i / lampCount;
        const p = curve.getPointAt(t);
        const tan = curve.getTangentAt(t);
        const nx = -tan.z, nz = tan.x;
        const side = i % 2 ? 1 : -1;
        const x = p.x + nx * (hw.width * 0.75) * side;
        const z = p.z + nz * (hw.width * 0.75) * side;
        this.addCollider(x, z, 0.5, 0.5);
      }
    }
    dashBatch.build(this.group, { castShadow: false, receiveShadow: false });
  }

  buildTrafficRoutes() {
    for (const hw of HIGHWAYS) {
      if (!hw.curve) continue;
      this.trafficRoutes.push({
        curve: hw.curve,
        length: hw.length,
        laneOffset: 2.6,
        cars: clamp(Math.round(hw.length / 260), 1, 4),
        speed: hw.width > 17 ? 19 : 13,
        type: hw.width > 19 ? 'suv' : undefined
      });
    }
    // gentle ring traffic in a handful of the largest cities
    for (const id of ['rajkot', 'ahmedabad', 'mumbai', 'delhi', 'gurugram']) {
      const city = CITY_BY_ID[id];
      const pts = [];
      const r = city.radius * 0.68;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        pts.push([city.center[0] + Math.cos(a) * r, city.center[1] + Math.sin(a) * r * 0.72]);
      }
      const curve = makeCurve([...pts, pts[0]], 0.4);
      this.trafficRoutes.push({
        curve, length: curve.getLength(), laneOffset: 2.2, cars: 3, speed: 9
      });
    }
  }

  buildPedestrianLoops() {
    for (const city of CITIES) {
      const pts = [];
      const r = city.radius * 0.46;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        pts.push([city.center[0] + Math.cos(a) * r, city.center[1] + Math.sin(a) * r * 0.78]);
      }
      const curve = makeCurve([...pts, pts[0]], 0.45);
      this.pedestrianLoops.push({
        curve, length: curve.getLength(), count: city.radius > 190 ? 3 : 2, lane: 3.2
      });
    }
  }

  buildMountains() {
    const b = new Batch();
    const m = this.mats;
    const rng = mulberry32(8181);
    for (let i = 0; i < 46; i++) {
      const a = (i / 46) * Math.PI * 2 + rng() * 0.08;
      const rr = 1320 + rng() * 320;
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr - 60;
      const h = 130 + rng() * 250;
      const r = 150 + rng() * 230;
      b.cone(r, h, x, h / 2 - 20, z, i % 5 === 0 ? m.sandstone : m.rock, 6);
      if (i % 4 === 0) b.cone(r * 0.36, h * 0.33, x, h * 0.82 - 20, z, m.white, 6);
    }
    // denser snow range to the far north
    for (let i = 0; i < 24; i++) {
      const x = -520 + i * 92 + rng() * 40;
      const z = -1360 - rng() * 260;
      const h = 230 + rng() * 240;
      const r = 150 + rng() * 140;
      b.cone(r, h, x, h / 2, z, m.rock, 6);
      b.cone(r * 0.4, h * 0.32, x, h * 0.8, z, m.white, 6);
    }
    b.build(this.group, { castShadow: false, receiveShadow: false });
  }

  buildSpecialPlaces() {
    // Pranikk Garage – a small open workshop in front of the Rajkot mission point
    const city = CITY_BY_ID.rajkot;
    const gx = city.center[0] - 62, gz = city.center[1] + 78;
    const b = new Batch();
    const m = this.mats;
    b.box(20, 7, 12, gx, 3.5, gz, m.warehouse);
    b.box(21, 0.7, 13, gx, 7.2, gz, m.stoneDark);
    b.box(20.5, 3.4, 0.5, gx, 1.9, gz - 6.05, m.dark);
    b.box(15, 0.14, 10, gx, 0.07, gz - 6.3, m.concrete);
    b.box(0.5, 6.5, 0.5, gx - 10, 3.2, gz - 5.6, m.metal);
    b.box(0.5, 6.5, 0.5, gx + 10, 3.2, gz - 5.6, m.metal);
    b.box(22, 0.3, 3, gx, 6.4, gz - 7.4, m.terracotta);
    b.cyl(0.6, 0.7, 0.9, gx - 7, 0.5, gz - 8.5, m.dark, 10);
    b.cyl(0.2, 0.24, 1.6, gx - 10.5, 0.8, gz - 8.5, m.metal, 8);
    b.build(this.group);
    this.addCollider(gx, gz, 20, 12);
    const tex = signTexture('प्रणिक गैराज', 'PRANIKK GARAGE · RAJKOT', {
      w: 1200, h: 260, accent: '#e7b45b', bg: '#0e1110'
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(15, 3.2),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, toneMapped: false }));
    sign.position.set(gx, 6.1, gz - 7.62);
    sign.rotation.y = Math.PI;
    this.group.add(sign);
    const lamp = new THREE.PointLight('#ffcf88', 22, 34, 2);
    lamp.position.set(gx, 5.2, gz - 9);
    this.group.add(lamp);
    this.garagePoint = [gx, gz - 8];

    // a couple of industrial chimney silhouettes in Bahadurgarh already come from the landmark.
    // Safehouse doorway markers are rendered by the UI layer.
  }

  buildLakes() {
    const lakes = [
      { city: 'ahmedabad', x: -124, z: 0, rx: 32, rz: 245, rot: 0, y: 0.05 },
      { city: 'bhopal', x: 0, z: 124, rx: 92, rz: 70, rot: 0.2, y: 0.052 },
      { city: 'kashmir', x: -95, z: 22, rx: 128, rz: 112, rot: -0.15, y: 0.052 },
      { city: 'mountabu', x: -30, z: 54, rx: 60, rz: 43, rot: 0.3, y: 0.052 },
      { city: 'jaipur', x: 124, z: 124, rx: 45, rz: 40, rot: 0, y: 0.052 },
      { city: 'kerala', x: 0, z: 104, rx: 156, rz: 62, rot: 0.15, y: 0.052 }
    ];
    for (const lake of lakes) {
      const city = CITY_BY_ID[lake.city];
      const geo = new THREE.CircleGeometry(1, 56);
      geo.rotateX(-Math.PI / 2);
      geo.scale(lake.rx, 1, lake.rz);
      const mesh = new THREE.Mesh(geo, this.mats.water);
      mesh.position.set(city.center[0] + lake.x, lake.y, city.center[1] + lake.z);
      mesh.rotation.y = lake.rot;
      mesh.receiveShadow = true;
      this.group.add(mesh);
    }
    // White Rann salt pan
    const kutch = CITY_BY_ID.kutch;
    const saltGeo = new THREE.CircleGeometry(140, 40);
    saltGeo.rotateX(-Math.PI / 2);
    const salt = new THREE.Mesh(saltGeo, this.mats.salt);
    salt.position.set(kutch.center[0] - 148, 0.03, kutch.center[1] + 148);
    salt.receiveShadow = true;
    this.group.add(salt);
  }

  // ── props ──────────────────────────────────────────────────
  addTree(batch, x, z, s, city) {
    const m = this.mats;
    if (city.style === 'goa' || city.style === 'kerala') {
      batch.cyl(0.16 * s, 0.24 * s, 4.6 * s, x, 2.3 * s, z, m.bark, 7);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        batch.box(0.42 * s, 0.08 * s, 3.0 * s, x + Math.cos(a) * 1.1 * s, 4.55 * s, z + Math.sin(a) * 1.1 * s, m.palm, 0.3, -a, 0);
      }
    } else {
      batch.cyl(0.16 * s, 0.26 * s, 3.0 * s, x, 1.5 * s, z, m.bark, 7);
      batch.sphere(1.8 * s, x, 3.9 * s, z, m.leaf, 1.1, 0.9, 1, 9);
      batch.sphere(1.2 * s, x + 0.6 * s, 3.3 * s, z + 0.4 * s, m.leaf2, 1, 0.85, 1, 8);
    }
  }

  // ── collision ──────────────────────────────────────────────
  addCollider(x, z, w, d) {
    const box = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 };
    this.colliderBoxes.push(box);
    this.spatial.add(box);
    return box;
  }

  collidePlayer(x, z, radius = 0.34) {
    const nearby = this.spatial.nearest(x, z, radius + 6);
    const [rx, rz] = resolveCircleBoxes(x, z, radius, nearby);
    return [
      clamp(rx, WORLD.minX + 30, WORLD.maxX - 30),
      clamp(rz, WORLD.minZ + 30, WORLD.maxZ - 30)
    ];
  }

  // ── runtime ────────────────────────────────────────────────
  addAnimated(fn) { this.animated.push(fn); }

  update(dt, time, env) {
    this.time = time;
    for (let i = 0; i < this.animated.length; i++) this.animated[i](time, dt);
    if (this.mats.water.normalMap) {
      this.mats.water.normalMap.offset.x += dt * 0.012;
      this.mats.water.normalMap.offset.y += dt * 0.006;
    }
    const night = env?.isNight ? 1 : 0;
    for (const id in this.facadeMaterials) {
      const mat = this.facadeMaterials[id];
      const target = night ? 1.35 : 0.32;
      mat.emissiveIntensity += (target - mat.emissiveIntensity) * Math.min(1, dt * 0.7);
    }
  }

  cityAt(x, z) {
    let best = this.currentCity, bestD = Infinity;
    for (const c of CITIES) {
      const d = dist2D(x, z, c.center[0], c.center[1]);
      if (d < c.radius * 1.08 && d < bestD) { best = c; bestD = d; }
    }
    this.currentCity = best;
    return best;
  }

  isInCity(cityId, x, z, scale = 1) {
    const c = CITY_BY_ID[cityId];
    if (!c) return false;
    return dist2D(x, z, c.center[0], c.center[1]) <= c.radius * scale;
  }

  getSpawnPoint(cityId = SPAWN.city) {
    const c = CITY_BY_ID[cityId] || CITY_BY_ID[SPAWN.city];
    const off = cityId === SPAWN.city ? SPAWN.offset : [0, 92];
    return { x: c.center[0] + off[0], z: c.center[1] + off[1], yaw: cityId === SPAWN.city ? SPAWN.yaw : Math.PI };
  }

  dispose() {
    this.group.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach(m => m.dispose());
        else o.material.dispose();
      }
    });
    this.scene.remove(this.group);
  }
}
