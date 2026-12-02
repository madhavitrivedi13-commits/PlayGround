import * as THREE from 'three';
import { Batch } from './roadutil.js';
import { signTexture, clockFaceTexture, flagTexture, glowTexture } from './textures.js';
import { clamp, TAU } from './utils.js';

const V = THREE.Vector3;

function tree(b, mats, x, z, s = 1) {
  b.cyl(0.18 * s, 0.3 * s, 3.3 * s, x, 1.6 * s, z, mats.bark, 7);
  b.sphere(2.0 * s, x, 4.2 * s, z, mats.leaf, 1.15, 0.9, 1.05, 10);
  b.sphere(1.35 * s, x + 0.7 * s, 3.7 * s, z + 0.4 * s, mats.leaf2, 1.1, 0.85, 1.0, 9);
  b.sphere(1.2 * s, x - 0.65 * s, 3.9 * s, z - 0.5 * s, mats.leaf, 1.0, 0.8, 0.95, 9);
}
function palm(b, mats, x, z, s = 1, lean = 0) {
  b.cyl(0.13 * s, 0.22 * s, 5.2 * s, x, 2.6 * s, z, mats.bark, 7, 0, 0, lean);
  const topX = x + Math.sin(lean) * -5.2 * s * 0.5;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU;
    b.box(0.5 * s, 0.09 * s, 3.2 * s, topX + Math.cos(a) * 1.35 * s, 5.15 * s, z + Math.sin(a) * 1.35 * s, mats.palm, 0.28, -a, 0);
  }
  b.sphere(0.38 * s, topX, 5.1 * s, z, mats.coconut, 1, 1, 1, 8);
}
function lampPost(b, mats, x, z, h = 6) {
  b.cyl(0.08, 0.12, h, x, h / 2, z, mats.metal, 8);
  b.box(0.5, 0.16, 1.2, x, h, z, mats.metal, 0, 0, 0);
  b.box(0.34, 0.06, 0.42, x, h - 0.02, z + 0.5, mats.lampGlow, 0, 0, 0);
}
function arch(b, mats, x, y, z, span, height, thick, mat) {
  // simple two pillars + half torus
  b.box(thick, height, thick, x - span / 2, y + height / 2, z, mat);
  b.box(thick, height, thick, x + span / 2, y + height / 2, z, mat);
  b.torus(span / 2, thick * 0.28, x, y + height, z, mat, 0, 0, 0);
}

function sign(world, title, subtitle, x, y, z, w, h, ry = 0, opts = {}) {
  const tex = signTexture(title, subtitle, opts);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  world.group.add(mesh);
  return mesh;
}
function board(b, mats, x, y, z, w, h, ry = 0) {
  b.box(w + 0.5, h + 0.5, 0.3, x, y, z - 0.02, mats.dark, 0, ry, 0);
}

// ── Rajkot ───────────────────────────────────────────────────
function rajkot(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  const tx = cx + 62, tz = cz + 62;
  // plaza
  b.add(new THREE.CircleGeometry(27, 40), m.pavement, [tx, 0.11, tz], [-Math.PI / 2, 0, 0]);
  b.cyl(4.2, 4.8, 0.9, tx, 0.5, tz, m.stone, 18);
  b.cyl(0.7, 0.7, 2.0, tx, 1.4, tz, m.stone, 12);
  // clock tower
  b.box(11, 16, 11, tx, 8, tz, m.sandstone);
  b.box(8.2, 7, 8.2, tx, 19.5, tz, m.sandstone);
  b.cyl(5.4, 5.4, 1.2, tx, 23.2, tz, m.stone, 24);
  b.cyl(4.6, 4.9, 1.1, tx, 24.1, tz, m.sandstone, 24);
  b.dome(4.9, tx, 24.6, tz, m.gold, 0.72, 24);
  b.cyl(0.12, 0.2, 3.2, tx, 29.2, tz, m.gold, 8);
  b.sphere(0.36, tx, 30.9, tz, m.gold, 1, 1, 1, 10);
  // arches inset
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    const ox = Math.sin(a), oz = Math.cos(a);
    b.box(2.8, 7, 0.4, tx + ox * 5.55, 5.5, tz + oz * 5.55, m.dark, 0, a, 0);
    b.box(2.1, 4.6, 0.5, tx + ox * 5.65, 8.3, tz + oz * 5.65, m.stoneDark, 0, a, 0);
  }
  // clock faces
  const clockTex = clockFaceTexture();
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    const face = new THREE.Mesh(new THREE.CircleGeometry(2.9, 32), new THREE.MeshBasicMaterial({ map: clockTex, transparent: true, side: THREE.DoubleSide, toneMapped: false }));
    face.position.set(tx + Math.sin(a) * 5.65, 20.4, tz + Math.cos(a) * 5.65);
    face.rotation.y = a;
    world.group.add(face);
  }
  world.addCollider(tx, tz, 12, 12);
  // signs
  board(b, m, tx, 4.8, tz + 5.7, 8, 1.5);
  sign(world, 'राजकोट', 'CLOCK TOWER · RAJKOT', tx, 4.8, tz + 5.85, 7.4, 1.85, 0, { w: 900, h: 220, accent: '#e7b45b' });

  // race course oval
  const rx = cx - 155, rz = cz + 155;
  b.add(new THREE.CircleGeometry(46, 48), m.lawn, [rx, 0.1, rz], [-Math.PI / 2, 0, 0]);
  b.add(new THREE.RingGeometry(32, 36, 48), m.pavement, [rx, 0.13, rz], [-Math.PI / 2, 0, 0]);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU;
    tree(b, m, rx + Math.cos(a) * 41, rz + Math.sin(a) * 41, 0.8 + (i % 3) * 0.15);
  }
  b.box(13, 4, 8, rx, 2, rz - 18, m.white);
  b.box(14.5, 0.4, 9.5, rx, 4.2, rz - 18, m.terracotta);
  world.addCollider(rx, rz - 18, 14, 9);
  board(b, m, rx, 3.2, rz - 13.7, 8, 1.16);
  sign(world, 'रेस कोर्स', 'RACE COURSE · RAJKOT', rx, 3.2, rz - 13.55, 8, 1.3, 0, { w: 900, h: 180, accent: '#e7b45b' });
}

// ── Ahmedabad ────────────────────────────────────────────────
function ahmedabad(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  // riverfront promenades
  b.box(14, 0.6, 540, cx - 154, 0.35, cz, m.pavement);
  b.box(14, 0.6, 540, cx - 94, 0.35, cz, m.pavement);
  for (let i = -250; i <= 250; i += 18) {
    b.box(0.16, 1.1, 0.16, cx - 148, 1.3, cz + i, m.metal);
    b.box(0.16, 1.1, 0.16, cx - 100, 1.3, cz + i, m.metal);
    if (i % 36 === 0) {
      b.box(4.5, 0.1, 0.1, cx - 148, 1.9, cz + i, m.metal);
      b.box(4.5, 0.1, 0.1, cx - 100, 1.9, cz + i, m.metal);
    }
  }
  // cable bridge at z=0
  b.box(120, 0.9, 12, cx - 124, 6.2, cz, m.concrete);
  b.box(120, 1.2, 0.7, cx - 124, 7.0, cz - 5.7, m.metal);
  b.box(120, 1.2, 0.7, cx - 124, 7.0, cz + 5.7, m.metal);
  for (const px of [cx - 162, cx - 86]) {
    b.cyl(0.5, 0.75, 32, px, 16, cz, m.white, 10);
    b.box(4.4, 1.1, 1.1, px, 30.5, cz, m.white);
    world.addCollider(px, cz, 2, 2);
  }
  // cable lines
  const pts = [];
  for (const px of [cx - 162, cx - 86]) {
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      const x = px + (t - 0.5) * 100;
      const y = 30 - Math.abs(t - 0.5) * 18;
      pts.push(px, 30, cz, x, y, cz - 9);
      pts.push(px, 30, cz, x, y, cz + 9);
    }
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const cables = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: '#e5dfd1', transparent: true, opacity: 0.45 }));
  world.group.add(cables);
  // colorful Atal-style footbridge
  b.box(70, 0.5, 3.2, cx - 124, 5.2, cz - 120, m.orange);
  b.torus(35, 0.4, cx - 124, 5.2, cz - 120, m.orange, 0, Math.PI / 2, 0);
  // promenade pavilion
  b.box(18, 0.5, 12, cx - 100, 4.5, cz + 190, m.white);
  for (const [ox, oz] of [[-8, -5], [8, -5], [-8, 5], [8, 5]]) b.box(0.4, 4.5, 0.4, cx - 100 + ox, 2.3, cz + 190 + oz, m.metal);
  board(b, m, cx - 100, 3.6, cz + 175, 10, 1.4);
  sign(world, 'साबरमती रिवरफ्रंट', 'SABARMATI RIVERFRONT · AHMEDABAD', cx - 100, 3.6, cz + 175.2, 10, 1.6, 0, { w: 1000, h: 170, accent: '#e0b46f' });
  // old city havelis
  for (let i = 0; i < 3; i++) {
    const x = cx + 130 + i * 22, z = cz + 140 - i * 8;
    b.box(18, 13, 16, x, 6.5, z, i % 2 ? m.sandstone : m.pink);
    for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) b.box(2.1, 2.7, 0.3, x - 5.5 + c * 5.5, 3.2 + f * 3.4, z + 8.1, m.dark);
    b.box(19, 0.5, 17, x, 13.2, z, m.terracotta);
    world.addCollider(x, z, 18, 16);
  }
}

// ── Kutch ───────────────────────────────────────────────────
function kutch(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  // wind farm
  for (let i = 0; i < 6; i++) {
    const x = cx + 90 + (i % 3) * 42, z = cz + 85 + Math.floor(i / 3) * 55;
    b.cyl(0.55, 1.0, 34, x, 17, z, m.white, 12);
    b.box(2.2, 1.1, 4.2, x, 34.2, z, m.white);
    const hub = new THREE.Group();
    hub.position.set(x, 34.2, z + 2.2);
    const hubC = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.9, 10), m.metal);
    hubC.rotation.x = Math.PI / 2; hub.add(hubC);
    for (let k = 0; k < 3; k++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 12.5, 0.16), m.white);
      blade.position.set(0, 6.4, 0.2);
      const pivot = new THREE.Group();
      pivot.rotation.z = (k / 3) * TAU;
      pivot.add(blade); hub.add(pivot);
    }
    world.group.add(hub);
    world.addAnimated((t) => { hub.rotation.z = t * 0.55 + i; });
    world.addCollider(x, z, 2.5, 2.5);
  }
  // bhunga huts
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * TAU;
    const x = cx + Math.cos(a) * 105, z = cz + Math.sin(a) * 105;
    b.cyl(6.2, 6.8, 3.0, x, 1.5, z, m.mud, 18);
    b.cone(7.2, 4.0, x, 5.0, z, m.thatch, 18);
    b.box(1.4, 2.2, 0.3, x, 1.2, z + 6.5, m.dark);
    b.box(0.9, 0.5, 0.3, x + 3.5, 1.8, z + 6.0, m.dark);
    world.addCollider(x, z, 12, 12);
  }
  // camel silhouette
  const camel = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.2, 4, 8), m.sand);
  body.rotation.z = Math.PI / 2; body.position.y = 1.7; camel.add(body);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.6, 8), m.sand);
  neck.position.set(1.15, 2.25, 0); neck.rotation.z = -0.35; camel.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 8), m.sand); head.scale.set(1.3, 0.8, 0.7); head.position.set(1.65, 2.95, 0); camel.add(head);
  for (const [sx, sz] of [[-0.7, 0.35], [0.7, 0.35], [-0.7, -0.35], [0.7, -0.35]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.5, 6), m.sand); leg.position.set(sx, 0.85, sz); camel.add(leg);
  }
  camel.position.set(cx - 40, 0, cz + 80); camel.rotation.y = 0.7;
  camel.traverse(o => { if (o.isMesh) o.castShadow = true; });
  world.group.add(camel);
  // sign
  board(b, m, cx - 130, 4.0, cz + 165, 12, 1.5);
  sign(world, 'सफ़ेद रण', 'WHITE RANN · KUTCH', cx - 130, 4.0, cz + 165.2, 12, 1.7, 0, { w: 1100, h: 170, accent: '#d8cfb0' });
}

// ── Mumbai ──────────────────────────────────────────────────
function mumbai(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  const gx = cx - 155, gz = cz + 62;
  // waterfront plaza / pier
  b.box(94, 1.2, 88, gx, 0.65, gz, m.stone);
  b.box(110, 0.3, 104, gx + 10, 0.15, gz, m.stoneDark);
  for (let i = 0; i < 7; i++) b.box(94, 0.22, 1.0, gx, 1.1 - i * 0.13, gz - 44 - i * 1.3, m.stone);
  // Gateway
  b.box(9, 26, 9, gx - 14, 13.2, gz, m.basalt);
  b.box(9, 26, 9, gx + 14, 13.2, gz, m.basalt);
  b.box(38, 8, 10, gx, 28, gz, m.basalt);
  b.box(34, 0.8, 11, gx, 32.3, gz, m.stoneDark);
  b.torus(10, 1.0, gx, 23, gz, m.basalt, 0, 0, 0);
  for (const s of [-1, 1]) {
    b.dome(5.2, gx + s * 14, 33.5, gz, m.basalt, 0.85, 18);
    b.cyl(0.15, 0.2, 2.0, gx + s * 14, 39.0, gz, m.stoneDark, 7);
  }
  for (let i = 0; i < 8; i++) b.box(2.8, 1.0, 10, gx - 16 + i * 4.6, 32.3, gz, m.basalt);
  b.box(7, 4, 7, gx, 8, gz, m.dark);
  world.addCollider(gx - 14, gz, 9, 9);
  world.addCollider(gx + 14, gz, 9, 9);
  world.addCollider(gx, gz, 38, 10);
  // Gateway sign
  board(b, m, gx, 35.5, gz + 5.6, 14, 1.8);
  sign(world, 'गेटवे ऑफ इंडिया', 'GATEWAY OF INDIA · MUMBAI', gx, 35.5, gz + 5.75, 14, 2.0, 0, { w: 1200, h: 170, accent: '#c9b38d' });

  // Sea Link bridge to the west
  const bx = cx - 300, bz = cz - 20;
  b.box(520, 1.4, 12, bx - 210, 11, bz, m.concrete);
  b.box(520, 0.5, 0.5, bx - 210, 12.2, bz - 5.7, m.metal);
  b.box(520, 0.5, 0.5, bx - 210, 12.2, bz + 5.7, m.metal);
  for (const px of [bx - 70, bx - 300]) {
    b.cyl(1.2, 1.7, 95, px, 47, bz, m.white, 12);
    b.box(4.4, 2.0, 4.4, px, 92, bz, m.white);
    world.addCollider(px, bz, 3, 3);
  }
  const cablePts = [];
  for (const px of [bx - 70, bx - 300]) {
    for (let i = 0; i < 18; i++) {
      const t = i / 17;
      cablePts.push(px, 92, bz, px + (t - 0.5) * 220, 12 + Math.abs(t - 0.5) * -14 + 15, bz - 5.7);
      cablePts.push(px, 92, bz, px + (t - 0.5) * 220, 12 + Math.abs(t - 0.5) * -14 + 15, bz + 5.7);
    }
  }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cablePts, 3));
  world.group.add(new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: '#d8d7cf', transparent: true, opacity: 0.42 })));

  // Marine Drive curve
  const pts = [];
  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    pts.push([cx - 90 - Math.sin(t * Math.PI) * 74, cz - 150 + t * 270]);
  }
  const wall = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new V(p[0], 0.9, p[1]))), 40, 0.8, 6, false), m.stoneDark);
  wall.castShadow = true; world.group.add(wall);
  for (let i = 0; i < 12; i++) {
    const p = pts[Math.round(i / 11 * 30)];
    b.box(0.2, 1.4, 0.2, p[0], 1.8, p[1], m.metal);
    b.box(0.3, 0.12, 0.5, p[0], 2.5, p[1], m.lampGlow);
  }
  // art deco row
  for (let i = 0; i < 6; i++) {
    const p = pts[4 + i * 4];
    b.box(22, 13 + (i % 3) * 5, 18, p[0] + 24, 7 + (i % 3) * 2.5, p[1], i % 2 ? m.cream : m.white);
    b.box(23, 0.6, 19, p[0] + 24, 13.6 + (i % 3) * 5, p[1], m.terracotta);
    world.addCollider(p[0] + 24, p[1], 22, 18);
  }
  // Mumbai sign
  board(b, m, cx + 145, 7, cz - 140, 14, 1.8);
  sign(world, 'मुंबई', 'MUMBAI · MAHARASHTRA', cx + 145, 7, cz - 140.2, 14, 2.0, 0, { w: 1200, h: 170, accent: '#81a9b8' });
}

// ── Gurugram ────────────────────────────────────────────────
function gurugram(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  const px = cx, pz = cz + 62;
  // cyber plaza
  b.cyl(58, 60, 0.4, px, 0.2, pz, m.concrete, 40);
  for (let i = 0; i < 4; i++) {
    const ox = i < 2 ? -34 : 34, oz = i % 2 ? -30 : 34;
    const h = [72, 96, 64, 82][i];
    b.box(26, h, 26, px + ox, h / 2, pz + oz, m.cyberGlass);
    b.box(26.5, 1.2, 26.5, px + ox, h, pz + oz, m.metal);
    for (let f = 1; f < Math.floor(h / 4); f++) b.box(26.4, 0.12, 26.4, px + ox, f * 4, pz + oz, m.cyan, 0, 0, 0);
    world.addCollider(px + ox, pz + oz, 26, 26);
  }
  // skybridge
  b.box(46, 2.2, 5, px, 42, pz + 2, m.cyanGlass);
  // sign pylon
  b.box(2, 26, 2, px - 62, 13, pz - 40, m.metal);
  b.box(34, 8, 1, px - 62, 24, pz - 40, m.dark);
  board(b, m, px - 62, 24, pz - 40.7, 32, 7);
  sign(world, 'साइबर हब', 'CYBER HUB · GURUGRAM', px - 62, 24, pz - 40.2, 32, 7, 0, { w: 1400, h: 420, accent: '#8bd6ef', bg: '#0b1115' });
  // metro viaduct
  for (let i = 0; i < 7; i++) {
    b.cyl(0.9, 1.1, 11, px - 90 + i * 30, 5.5, cz - 155, m.concrete, 10);
    b.box(3.5, 0.8, 3.5, px - 90 + i * 30, 11, cz - 155, m.concrete);
  }
  b.box(220, 1.3, 9, px - 0, 12, cz - 155, m.concrete);
  b.box(220, 0.3, 0.3, px, 12.8, cz - 159, m.metal);
  b.box(220, 0.3, 0.3, px, 12.8, cz - 151, m.metal);
  // train
  for (let i = 0; i < 4; i++) {
    b.rounded(14, 3, 3.2, px - 20 + i * 15, 14, cz - 155, m.metal);
    b.box(14.2, 1.0, 3.3, px - 20 + i * 15, 14.2, cz - 155, m.blue);
  }
  // mall block
  b.box(50, 18, 34, cx + 100, 9, cz + 120, m.white);
  b.box(52, 1.2, 36, cx + 100, 18.3, cz + 120, m.concrete);
  world.addCollider(cx + 100, cz + 120, 50, 34);
  // Gurugram sign
  board(b, m, cx + 145, 6, cz - 120, 13, 1.7);
  sign(world, 'गुरुग्राम', 'GURUGRAM · HARYANA', cx + 145, 6, cz - 120.2, 13, 1.9, 0, { w: 1200, h: 170, accent: '#88b8cc' });
}

// ── Bahadurgarh ─────────────────────────────────────────────
function bahadurgarh(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  const fx = cx + 62, fz = cz;
  // factory shed
  b.box(76, 13, 42, fx, 6.5, fz, m.warehouse);
  b.box(78, 1.0, 44, fx, 13.3, fz, m.metal);
  for (let i = 0; i < 8; i++) b.box(1.4, 13.5, 42.2, fx - 33 + i * 9.4, 6.7, fz, m.warehouseDark);
  for (let i = 0; i < 3; i++) {
    b.cyl(2.2, 3.4, 42 + i * 6, fx - 22 + i * 18, 21 + i * 3, fz - 12, m.brick, 14);
    b.cyl(2.4, 2.4, 1.2, fx - 22 + i * 18, 42 + i * 6, fz - 12, m.darkRed, 14);
  }
  // water tower
  b.cyl(0.4, 0.5, 18, fx + 20, 9, fz + 12, m.metal, 8);
  b.cyl(4.5, 4.5, 5, fx + 20, 20, fz + 12, m.metal, 16);
  b.cone(4.8, 2.2, fx + 20, 23.6, fz + 12, m.metal, 16);
  // containers
  for (let i = 0; i < 5; i++) b.box(12, 3.2, 3.2, fx + 38, 1.6 + (i % 2) * 3.2, fz - 8 + Math.floor(i / 2) * 5, i % 2 ? m.redContainer : m.blueContainer);
  // flyover across city center
  b.box(230, 1.2, 11, cx, 8.0, cz, m.concrete);
  b.box(230, 0.3, 0.3, cx, 8.7, cz - 5.2, m.metal);
  b.box(230, 0.3, 0.3, cx, 8.7, cz + 5.2, m.metal);
  for (let i = -3; i <= 3; i++) b.cyl(0.8, 1.0, 8, cx + i * 32, 4, cz, m.concrete, 10);
  // ramp far ends
  b.box(70, 1.1, 11, cx - 150, 4.2, cz, m.concrete, 0, 0, -0.11);
  b.box(70, 1.1, 11, cx + 150, 4.2, cz, m.concrete, 0, 0, 0.11);
  world.addCollider(fx, fz, 76, 42);
  // signage
  board(b, m, fx, 6.0, fz + 21.5, 20, 2.2);
  sign(world, 'बहादुरगढ़ फैक्ट्री', 'BAHADURGARH WORKS · NH-9', fx, 6.0, fz + 21.7, 20, 2.5, 0, { w: 1300, h: 180, accent: '#c7905c' });
  // truck
  const truck = new THREE.Group();
  const cab = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.4, 3.0), m.redContainer); cab.position.set(0, 2.2, 3.4); truck.add(cab);
  const bed = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.0, 7.5), m.warehouseDark); bed.position.set(0, 2.2, -1.8); truck.add(bed);
  for (const [x, z] of [[-1.5, 2.5], [1.5, 2.5], [-1.5, -3.2], [1.5, -3.2]]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.45, 12).rotateZ(Math.PI / 2), m.tire); w.position.set(x, 0.7, z); truck.add(w);
  }
  truck.position.set(cx + 110, 0, cz - 40); truck.rotation.y = 0.4; truck.traverse(o => { if (o.isMesh) o.castShadow = true; });
  world.group.add(truck);
  world.addCollider(cx + 110, cz - 40, 4, 11);
}

// ── Delhi ───────────────────────────────────────────────────
function delhi(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  // Bharat Gate plaza
  b.add(new THREE.CircleGeometry(62, 48), m.pavement, [cx, 0.08, cz], [-Math.PI / 2, 0, 0]);
  b.add(new THREE.CircleGeometry(52, 48), m.lawn, [cx, 0.1, cz], [-Math.PI / 2, 0, 0]);
  b.box(130, 0.12, 10, cx, 0.14, cz, m.pavement);
  b.box(10, 0.12, 130, cx, 0.14, cz, m.pavement);
  // gate
  b.box(11, 30, 11, cx - 13, 15, cz, m.sandstone);
  b.box(11, 30, 11, cx + 13, 15, cz, m.sandstone);
  b.box(38, 9, 12, cx, 32, cz, m.sandstone);
  b.box(34, 1.0, 13, cx, 36.7, cz, m.stone);
  b.torus(12, 1.2, cx, 27, cz, m.sandstone, 0, 0, 0);
  for (let i = 0; i < 9; i++) b.box(2.6, 1.0, 12.2, cx - 14.4 + i * 3.6, 36.8, cz, m.sandstone);
  b.box(7, 6, 7, cx, 7, cz, m.stoneDark);
  b.sphere(0.7, cx, 10.8, cz, m.flame, 1, 1.4, 1, 10);
  b.cyl(2.2, 2.8, 1.2, cx, 9.7, cz, m.stoneDark, 12);
  world.addCollider(cx - 13, cz, 11, 11);
  world.addCollider(cx + 13, cz, 11, 11);
  world.addCollider(cx, cz, 38, 12);
  // lawns and fountains
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU;
    b.add(new THREE.CircleGeometry(0.4, 10), m.water, [cx + Math.cos(a) * 38, 0.2, cz + Math.sin(a) * 38], [-Math.PI / 2, 0, 0]);
  }
  // Red Fort
  const rx = cx + 124, rz = cz + 62;
  for (let side = 0; side < 4; side++) {
    if (side === 0) continue;
    const horiz = side % 2 === 0;
    if (horiz) {
      b.box(96, 14, 5, rx, 7, rz + (side === 1 ? -38 : 38), m.redStone);
      for (let i = 0; i < 16; i++) b.box(3.2, 2.5, 5.4, rx - 45 + i * 6, 15, rz + (side === 1 ? -38 : 38), m.redStone);
    } else {
      b.box(5, 14, 82, rx + (side === 2 ? -48 : 48), 7, rz, m.redStone);
      for (let i = 0; i < 13; i++) b.box(5.4, 2.5, 3.2, rx + (side === 2 ? -48 : 48), 15, rz - 36 + i * 6, m.redStone);
    }
  }
  b.box(22, 20, 6, rx, 10, rz + 38, m.redStone);
  b.torus(8, 1.4, rx, 13, rz + 40.8, m.redStone, 0, 0, 0);
  for (const s of [-1, 1]) { b.dome(7, rx + s * 13, 20, rz + 38, m.white, 0.7); }
  b.box(14, 8, 10, rx, 5, rz, m.redStone);
  world.addCollider(rx, rz + 38, 96, 5);
  world.addCollider(rx, rz - 38, 96, 5);
  world.addCollider(rx - 48, rz, 5, 82);
  world.addCollider(rx + 48, rz, 5, 82);
  // metro line
  for (let i = 0; i < 8; i++) b.cyl(0.8, 1.0, 10, cx - 110 + i * 30, 5, cz - 145, m.concrete, 10);
  b.box(250, 1.0, 8, cx, 11, cz - 145, m.concrete);
  for (let i = 0; i < 4; i++) { b.rounded(13, 2.8, 3.0, cx - 20 + i * 14, 13, cz - 145, m.metal); b.box(13.2, 0.6, 3.1, cx - 20 + i * 14, 13.2, cz - 145, m.blue); }
  // sign
  board(b, m, cx, 39.5, cz + 6.4, 13, 1.6);
  sign(world, 'भारत गेट', 'BHARAT GATE · NEW DELHI', cx, 39.5, cz + 6.55, 13, 1.8, 0, { w: 1200, h: 170, accent: '#d7a96a' });
  // lamp posts
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU;
    lampPost(b, m, cx + Math.cos(a) * 55, cz + Math.sin(a) * 55, 7);
  }
}

// ── Goa ─────────────────────────────────────────────────────
function goa(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  const bx = cx - 124, bz = cz + 124;
  // beach
  b.add(new THREE.CircleGeometry(80, 40), m.sand, [bx, 0.1, bz], [-Math.PI / 2, 0, 0], [1.4, 1, 0.7]);
  // shacks
  for (let i = 0; i < 4; i++) {
    const x = bx + 26 + i * 22, z = bz - 18 + (i % 2) * 8;
    b.box(12, 0.2, 8, x, 0.3, z, m.wood);
    b.box(10, 3.2, 0.3, x, 2.0, z - 4, m.paint[i % m.paint.length]);
    b.box(0.3, 3.2, 8, x - 5, 2.0, z, m.wood);
    b.box(0.3, 3.2, 8, x + 5, 2.0, z, m.wood);
    b.box(12, 0.3, 9, x, 4.0, z, m.thatch);
    b.box(3, 0.2, 0.8, x, 0.9, z - 2, m.wood);
  }
  // umbrellas
  for (let i = 0; i < 5; i++) {
    const x = bx + 8 + i * 17, z = bz + 18 - (i % 3) * 8;
    b.cyl(0.06, 0.06, 2.4, x, 1.2, z, m.metal, 6);
    b.cone(2.4, 0.7, x, 2.6, z, m.paint[i % m.paint.length], 12);
  }
  // palms
  for (let i = 0; i < 8; i++) palm(b, m, bx + 40 + i * 9, bz + 24 - (i % 4) * 7, 0.9 + (i % 3) * 0.18, 0.05);
  // pier
  for (let i = 0; i < 7; i++) b.box(8, 0.3, 1.2, bx - 54 - i * 5, 0.5, bz - 22, m.wood);
  for (let i = 0; i < 4; i++) { b.cyl(0.15, 0.2, 3, bx - 58 - i * 9, 1.3, bz - 22, m.wood, 8); }
  // church
  const chx = cx + 62, chz = cz + 62;
  b.box(24, 10, 16, chx, 5, chz, m.white);
  b.box(7, 18, 7, chx - 9, 9, chz - 8, m.white);
  b.box(7, 18, 7, chx + 9, 9, chz - 8, m.white);
  b.dome(3.2, chx - 9, 17.7, chz - 8, m.white, 1.2);
  b.dome(3.2, chx + 9, 17.7, chz - 8, m.white, 1.2);
  b.torus(1.4, 0.18, chx, 13, chz - 8, m.gold, 0, 0, 0);
  b.box(5, 7, 3, chx, 13, chz - 8, m.white);
  world.addCollider(chx, chz, 24, 16);
  // colourful villas
  const colors = [m.paint[0], m.paint[1], m.paint[2], m.paint[3]];
  for (let i = 0; i < 6; i++) {
    const x = cx - 10 + (i % 3) * 26, z = cz - 70 - Math.floor(i / 3) * 20;
    b.box(15, 8, 12, x, 4, z, colors[i % colors.length]);
    b.box(16, 0.6, 13, x, 8.2, z, m.terracotta);
    b.box(4, 5, 0.3, x, 2.5, z + 6.1, m.dark);
    for (let f = 1; f < 3; f++) for (let c = 0; c < 2; c++) b.box(2.2, 2.2, 0.3, x - 3 + c * 6, f * 2.7, z + 6.1, m.dark);
    world.addCollider(x, z, 15, 12);
  }
  board(b, m, bx + 40, 5.5, bz + 30, 12, 1.6);
  sign(world, 'कँडोलिम बीच', 'CANDOLIM BEACH · GOA', bx + 40, 5.5, bz + 30.2, 12, 1.8, 0, { w: 1200, h: 170, accent: '#e0a86f' });
}

// ── Kashmir ─────────────────────────────────────────────────
function kashmir(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  // wooden pier
  const px = cx, pz = cz;
  for (let i = 0; i < 9; i++) b.box(12, 0.25, 1.8, px - i * 0, 0.4, pz + i * 2, m.wood);
  b.box(8, 0.2, 14, px, 0.4, pz + 10, m.wood);
  for (let i = 0; i < 5; i++) b.cyl(0.16, 0.2, 2.6, px - 3.6 + i * 1.8, 1.3, pz + 15 + (i % 2) * 2, m.wood, 8);
  for (let i = 0; i < 5; i++) b.cyl(0.16, 0.2, 2.6, px - 3.6 + i * 1.8, 1.3, pz + 2, m.wood, 8);
  board(b, m, px, 4.2, pz + 15.6, 12, 1.7);
  sign(world, 'डल झील', 'DAL LAKE · SRINAGAR', px, 4.2, pz + 15.75, 12, 1.9, 0, { w: 1200, h: 180, accent: '#8bb9c9' });
  // houseboats
  for (let i = 0; i < 3; i++) {
    const hx = px - 140 + i * 32, hz = cz + 30 + (i % 2) * 28;
    const hb = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.CapsuleGeometry(3.4, 12, 4, 10), m.hull);
    hull.rotation.z = Math.PI / 2; hull.scale.set(1, 0.45, 0.9); hull.position.y = 0.55; hb.add(hull);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(10, 3.2, 4.4), m.houseboatWood); cabin.position.y = 2.1; hb.add(cabin);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(11, 0.45, 5.2), m.houseboatRoof); roof.position.y = 3.95; hb.add(roof);
    for (let k = 0; k < 4; k++) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.2, 0.08), m.cyan);
      win.position.set(-3.6 + k * 2.4, 2.3, 2.25); hb.add(win);
    }
    hb.position.set(hx, 0.25, hz); hb.rotation.y = 0.1 + i * 0.15;
    hb.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    world.group.add(hb);
    world.addAnimated((t) => { hb.position.y = 0.25 + Math.sin(t * 0.6 + i) * 0.08; hb.rotation.z = Math.sin(t * 0.35 + i) * 0.012; });
  }
  // shikaras
  for (let i = 0; i < 4; i++) {
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 3.2, 4, 8), m.wood);
    hull.rotation.z = Math.PI / 2; hull.scale.set(1, 0.35, 0.6); hull.position.y = 0.3; boat.add(hull);
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 1.1), m.terracotta); canopy.position.set(-0.2, 0.85, 0); boat.add(canopy);
    boat.position.set(px - 150 + i * 25, 0.2, cz + 5 + (i % 2) * 18);
    boat.rotation.y = i * 0.7;
    world.group.add(boat);
    const radius = 12 + i * 7, speed = 0.1 + i * 0.02, phase = i * 1.6;
    world.addAnimated((t) => {
      boat.position.x = px - 140 + Math.cos(t * speed + phase) * radius;
      boat.position.z = cz + 20 + Math.sin(t * speed + phase) * radius;
      boat.rotation.y = Math.atan2(-Math.sin(t * speed + phase), Math.cos(t * speed + phase));
    });
  }
  // lotus patches
  for (let i = 0; i < 20; i++) {
    const x = px - 155 + (i % 5) * 18, z = cz - 30 + Math.floor(i / 5) * 16;
    b.add(new THREE.CircleGeometry(2.2 + (i % 3), 10), m.lotus, [x, 0.2, z], [-Math.PI / 2, 0, 0]);
  }
  // pines on shore
  for (let i = 0; i < 10; i++) {
    const x = px + 30 + (i % 5) * 22, z = cz - 40 + Math.floor(i / 5) * 40;
    b.cyl(0.25, 0.4, 8, x, 4, z, m.bark, 7);
    b.cone(3.2, 8, x, 9, z, m.pine, 9);
  }
}

// ── Bhopal ──────────────────────────────────────────────────
function bhopal(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  const mx = cx, mz = cz + 124;
  // mosque on shore
  b.box(26, 8, 18, mx, 4, mz, m.white);
  b.dome(9, mx, 8.2, mz, m.white, 1.1, 24);
  b.cyl(3.2, 3.6, 9, mx, 4.5, mz, m.white, 16);
  b.dome(3.1, mx, 9.1, mz, m.white, 1.3, 16);
  for (const s of [-1, 1]) {
    b.cyl(1.5, 2.1, 17, mx + s * 14, 8.5, mz - 4, m.white, 12);
    b.dome(2.1, mx + s * 14, 17.3, mz - 4, m.white, 1.2, 12);
  }
  for (let i = 0; i < 3; i++) b.torus(2.8, 0.3, mx, 13, mz + 9.2 + i * 2, m.white, 0, 0, 0);
  b.box(30, 0.4, 24, mx, 0.2, mz, m.stone);
  world.addCollider(mx, mz, 26, 18);
  // steps to lake
  for (let i = 0; i < 8; i++) b.box(30, 0.22, 1.4, mx, 0.11 + i * 0.1, mz + 22 + i * 1.2, m.stone);
  // bridge
  b.box(130, 0.6, 6, cx + 112, 4.5, cz + 125, m.concrete);
  for (let i = 0; i < 5; i++) {
    b.cyl(0.5, 0.7, 9, cx + 60 + i * 26, 4.5, cz + 125, m.stone, 8);
    b.box(0.25, 1.0, 6, cx + 60 + i * 26, 5.4, cz + 125, m.metal);
  }
  // boats
  for (let i = 0; i < 4; i++) {
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.CapsuleGeometry(1.6, 4.2, 4, 8), m.wood);
    hull.rotation.z = Math.PI / 2; hull.scale.set(1, 0.35, 0.7); hull.position.y = 0.2; boat.add(hull);
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.2, 2.0), m.white); canopy.position.y = 1.25; boat.add(canopy);
    for (const s of [-1, 1]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.1, 6), m.metal); post.position.set(s * 1.5, 0.7, 0); boat.add(post); }
    boat.position.set(cx + 60 + i * 19, 0.15, cz + 110 + (i % 2) * 18);
    boat.rotation.y = i * 0.5;
    world.group.add(boat);
    const phase = i * 1.3;
    world.addAnimated((t) => { boat.position.y = 0.15 + Math.sin(t * 0.8 + phase) * 0.05; });
  }
  // island pavilion
  b.cyl(9, 9, 1, cx + 160, 0.55, cz + 140, m.stone, 20);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; b.cyl(0.2, 0.2, 3.2, cx + 160 + Math.cos(a) * 5, 2.1, cz + 140 + Math.sin(a) * 5, m.white, 8); }
  b.dome(6, cx + 160, 3.5, cz + 140, m.white, 0.7, 20);
  board(b, m, cx, 5.5, cz + 155, 11, 1.5);
  sign(world, 'बड़ा ताल', 'UPPER LAKE · BHOPAL', cx, 5.5, cz + 155.2, 11, 1.7, 0, { w: 1100, h: 170, accent: '#9db7ae' });
}

// ── Jaipur ──────────────────────────────────────────────────
function jaipur(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  // Hawa Mahal
  const hx = cx + 6, hz = cz - 42;
  b.box(50, 6, 12, hx, 3, hz, m.pink);
  b.box(46, 18, 9, hx, 15, hz - 2, m.pink);
  for (let f = 0; f < 5; f++) {
    for (let c = 0; c < 9; c++) {
      const x = hx - 20 + c * 5, y = 7 + f * 3.2;
      b.box(3.0, 2.3, 0.4, x, y, hz + 2.7, m.pinkDark);
      b.box(2.2, 1.5, 0.5, x, y, hz + 3.0, m.dark);
      b.box(3.4, 0.4, 1.0, x, y + 1.2, hz + 2.9, m.pinkLight);
      if ((c + f) % 2 === 0) b.dome(0.9, x, y + 1.6, hz + 2.8, m.pinkLight, 0.8, 10);
    }
  }
  b.box(52, 1.0, 13, hx, 24.5, hz, m.pinkLight);
  for (let i = 0; i < 5; i++) b.dome(2.2, hx - 20 + i * 10, 25.2, hz, m.pinkLight, 0.8, 12);
  world.addCollider(hx, hz, 50, 12);
  board(b, m, hx, 6, cz - 35.6, 15, 1.8);
  sign(world, 'हवा महल', 'HAWA MAHAL · JAIPUR', hx, 6, cz - 35.4, 15, 2.0, 0, { w: 1200, h: 180, accent: '#dc8b78' });

  // Amer fort on hill
  const ax = cx - 124, az = cz + 124;
  b.cyl(70, 90, 22, ax, 11, az, m.rock, 24);
  b.cyl(56, 64, 6, ax, 25, az, m.sandstone, 20);
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * TAU;
    b.box(12, 10, 8, ax + Math.cos(a) * 40, 32, az + Math.sin(a) * 40, m.sandstone, 0, -a, 0);
    if (i % 2 === 0) b.dome(4, ax + Math.cos(a) * 40, 38, az + Math.sin(a) * 40, m.white, 0.8, 14);
  }
  b.box(30, 14, 22, ax, 35, az, m.sandstone);
  b.dome(9, ax, 43, az, m.white, 1.0, 20);
  // switchback road
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    b.box(8, 0.3, 10, ax + 65 * Math.cos(t * 3.4) * (1 - t * 0.4), 1 + i * 2.6, az + 65 * Math.sin(t * 3.4) * (1 - t * 0.4), m.asphalt, 0, t * 2.4, 0);
  }
  world.addCollider(ax, az, 140, 140);

  // Jal Mahal
  const jx = cx + 124, jz = cz + 124;
  b.add(new THREE.CircleGeometry(46, 36), m.water, [jx, 0.16, jz], [-Math.PI / 2, 0, 0], [1.2, 1, 0.85]);
  b.box(26, 10, 20, jx, 5.2, jz, m.pinkLight);
  b.dome(7.5, jx, 10.5, jz, m.white, 0.9, 18);
  for (const s of [-1, 1]) { b.dome(3.4, jx + s * 9, 10.3, jz, m.white, 1.0, 12); }
  board(b, m, cx - 155, 5, cz - 140, 12, 1.6);
  sign(world, 'गुलाबी नगर', 'PINK CITY · JAIPUR', cx - 155, 5, cz - 140.2, 12, 1.8, 0, { w: 1200, h: 170, accent: '#dc8b78' });
}

// ── Mount Abu ───────────────────────────────────────────────
function mountabu(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  // temple
  const tx = cx + 124, tz = cz;
  b.box(34, 3, 26, tx, 1.5, tz, m.marble);
  b.box(24, 9, 18, tx, 7.5, tz, m.marble);
  for (let i = 0; i < 4; i++) b.cyl(1.2, 1.4, 10, tx - 9 + i * 6, 5, tz + 11, m.marble, 10);
  b.dome(9, tx, 12.5, tz, m.marble, 0.95, 22);
  b.dome(3.2, tx, 17.5, tz, m.gold, 1.2, 14);
  for (const s of [-1, 1]) {
    b.dome(4.2, tx + s * 10, 12.4, tz - 8, m.marble, 1.0, 14);
    b.cyl(1.0, 1.2, 12, tx + s * 10, 6, tz - 8, m.marble, 10);
  }
  b.box(8, 5, 2, tx, 4.5, tz + 19, m.dark);
  world.addCollider(tx, tz, 34, 26);
  // lake boats
  for (let i = 0; i < 3; i++) {
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.CapsuleGeometry(1.3, 3.4, 4, 8), m.white);
    hull.rotation.z = Math.PI / 2; hull.scale.set(1, 0.35, 0.65); hull.position.y = 0.2; boat.add(hull);
    boat.position.set(cx - 70 + i * 12, 0.16, cz + 53 + (i % 2) * 9); boat.rotation.y = i * 0.6;
    world.group.add(boat);
    world.addAnimated((t) => { boat.position.y = 0.16 + Math.sin(t + i) * 0.045; });
  }
  // sunset pavilion on hill
  const sx = cx - 124, sz = cz + 124;
  b.cyl(32, 45, 26, sx, 13, sz, m.rock, 18);
  b.box(10, 3, 8, sx, 27, sz, m.stone);
  for (const [ox, oz] of [[-4, -3], [4, -3], [-4, 3], [4, 3]]) b.cyl(0.25, 0.25, 4, sx + ox, 30, sz + oz, m.wood, 8);
  b.box(11, 0.4, 9, sx, 32, sz, m.thatch);
  // pines
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU;
    b.cyl(0.22, 0.34, 7, cx + Math.cos(a) * 115, 3.5, cz + Math.sin(a) * 105, m.bark, 7);
    b.cone(2.8, 7, cx + Math.cos(a) * 115, 8, cz + Math.sin(a) * 105, m.pine, 9);
  }
  board(b, m, cx - 55, 5.2, cz + 58, 12, 1.6);
  sign(world, 'नक्की झील', 'NAKKI LAKE · MOUNT ABU', cx - 55, 5.2, cz + 58.2, 12, 1.8, 0, { w: 1100, h: 170, accent: '#9ec0a0' });
}

// ── Kerala ──────────────────────────────────────────────────
function kerala(world, city, b) {
  const m = world.mats;
  const cx = city.center[0], cz = city.center[1];
  // jetty
  b.box(8, 0.4, 30, cx, 0.4, cz + 70, m.wood);
  for (let i = 0; i < 8; i++) { b.cyl(0.15, 0.2, 2.5, cx - 3.4 + (i % 3) * 3.4, 1.2, cz + 58 + Math.floor(i / 3) * 10, m.wood, 7); }
  board(b, m, cx, 4, cz + 85, 11, 1.6);
  sign(world, 'वेम्बनाड', 'VEMBANAD BACKWATERS · KERALA', cx, 4, cz + 85.2, 11, 1.8, 0, { w: 1200, h: 170, accent: '#88b58b' });
  // houseboats
  for (let i = 0; i < 3; i++) {
    const hx = cx - 45 + i * 28, hz = cz + 115 + (i % 2) * 22;
    const hb = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.CapsuleGeometry(3.0, 12, 4, 10), m.hull);
    hull.rotation.z = Math.PI / 2; hull.scale.set(1, 0.4, 0.95); hull.position.y = 0.55; hb.add(hull);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(10, 2.8, 4.2), m.wood); cabin.position.y = 2.0; hb.add(cabin);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, 10.5, 10, 1, false, 0, Math.PI), m.thatch); roof.rotation.z = Math.PI / 2; roof.position.y = 3.5; hb.add(roof);
    for (let k = 0; k < 3; k++) { const win = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 0.08), m.cyan); win.position.set(-3 + k * 3, 2.1, 2.2); hb.add(win); }
    hb.position.set(hx, 0.2, hz); hb.rotation.y = 0.1;
    hb.traverse(o => { if (o.isMesh) o.castShadow = true; });
    world.group.add(hb);
    world.addAnimated((t) => { hb.position.y = 0.2 + Math.sin(t * 0.5 + i) * 0.06; });
  }
  // fishing nets
  const nx = cx + 95, nz = cz + 30;
  b.cyl(0.4, 0.5, 10, nx, 5, nz, m.wood, 8);
  b.cyl(0.3, 0.4, 8, nx + 8, 4, nz + 2, m.wood, 8);
  b.box(10, 0.3, 0.3, nx + 4, 9, nz + 1, m.wood);
  b.add(new THREE.PlaneGeometry(9, 6), m.net, [nx + 4, 5.5, nz + 3], [0, 0, 0]);
  // palms
  for (let i = 0; i < 12; i++) {
    const x = cx - 140 + (i % 6) * 34, z = cz + 40 + Math.floor(i / 6) * 46;
    palm(b, m, x, z, 0.8 + (i % 4) * 0.16, 0.08);
  }
  // tea hills
  for (let i = 0; i < 5; i++) {
    b.cyl(40 + i * 8, 65 + i * 8, 22 + i * 3, cx + 150, 11 + i * 1.5, cz - 130 - i * 12, m.tea, 18);
    for (let k = 0; k < 4; k++) b.torus(38 + i * 7, 0.5, cx + 150, 4 + k * 5, cz - 130 - i * 12, m.teaDark, Math.PI / 2, 0, 0);
  }
  // traditional houses
  for (let i = 0; i < 4; i++) {
    const x = cx + 80 + (i % 2) * 30, z = cz - 60 - Math.floor(i / 2) * 32;
    b.box(16, 6, 12, x, 3, z, m.cream);
    b.cone(12, 3.2, x, 7.5, z, m.terracotta, 4, 0, Math.PI / 4, 0);
    world.addCollider(x, z, 16, 12);
  }
}

const BUILDERS = { rajkot, ahmedabad, kutch, mumbai, gurugram, bahadurgarh, delhi, goa, kashmir, bhopal, jaipur, mountabu, kerala };

export function buildLandmark(world, city) {
  const b = new Batch();
  const builder = BUILDERS[city.style];
  if (!builder) return;
  builder(world, city, b);
  b.build(world.group);
}
