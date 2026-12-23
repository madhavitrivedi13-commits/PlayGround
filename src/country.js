// Farms, villages, industrial areas and procedural countryside chunks.
import { shade, mix } from './meshbuilder.js';
import {
  addBuilding, addTree, addLamp, addStall, addBench, addCrate, addBarrel, addFlag,
} from './arch.js';
import { addStaticVehicle, addSmoke } from './cityblocks.js';
import {
  getTerrainHeight, distToRoad, inIndustrial, ROAD_STRIPS, hash2, makeRng, WORLD, fbm, nearestRoad, FLAT_ZONES,
} from './geo.js';

// Hand-placed landmark regions. Procedural countryside clutter must not grow on top of them.
export function inSpecialArea(x, z) {
  for (const zn of FLAT_ZONES) {
    if (Math.hypot(x - zn.x, z - zn.z) < zn.r * 0.96) return true;
  }
  if (x > 482 && x < 608 && z > -224 && z < -124) return true; // Kaala Sena warehouse yard
  return false;
}

const WHEAT = ['#c9a63a', '#b8932f'];
const MUSTARD = ['#d8b632', '#c5a22b'];
const GREEN = ['#5d8a3a', '#6f9b45'];
const SOIL = ['#8b6a47', '#7b5c3c'];
const VILLAGE_COLS = ['#f4a261', '#e9c46a', '#e6d5b8', '#f1d4b0', '#d9a37c', '#c8d6b9', '#f2c6a0', '#a9d6e5', '#f6e7b4', '#e6b8a2', '#f5b7b1', '#c9e4de'];

export function addField(B, x, z, w, d, kind = 'wheat', y = 0.04, rows = 9) {
  const cols = kind === 'wheat' ? WHEAT : kind === 'mustard' ? MUSTARD : kind === 'soil' ? SOIL : GREEN;
  const rh = d / rows;
  for (let i = 0; i < rows; i++) {
    const zz = z - d / 2 + (i + 0.5) * rh;
    B.world.addBox(x, y, zz, w, 0.06, rh * 0.8, i % 2 ? cols[1] : cols[0], { uv: 0.1 });
    B.world.addBox(x, y + 0.05, zz, w * 0.985, 0.04, rh * 0.5, shade(cols[i % 2], 1.12), { uv: 0.1 });
  }
  // earthen bund around the plot
  B.world.addBox(x, y, z - d / 2 - 0.2, w + 0.8, 0.16, 0.45, '#8b7454', { uv: 0.15 });
  B.world.addBox(x, y, z + d / 2 + 0.2, w + 0.8, 0.16, 0.45, '#8b7454', { uv: 0.15 });
  B.world.addBox(x - w / 2 - 0.2, y, z, 0.45, 0.16, d, '#8b7454', { uv: 0.15 });
  B.world.addBox(x + w / 2 + 0.2, y, z, 0.45, 0.16, d, '#8b7454', { uv: 0.15 });
}

// ---------------------------------------------------------------------------
// Balwant Singh's farm (mission location)
// ---------------------------------------------------------------------------
export function buildFarm(B, cx, cz, rnd) {
  const bx = cx, bz = cz; // farmyard centred on (-520, 160)
  const Y = 0.03;
  // packed-earth courtyard
  B.world.addBox(bx, Y, bz, 40, 0.04, 32, '#b0956f', { uv: 0.14 });
  // farmhouse
  addBuilding(B, { x: bx - 13, z: bz + 10, w: 14, d: 9.5, floors: 1, style: 'house', color: '#e0bd8c', face: 's', baseY: Y + 0.04, roofH: 2.2, roofColor: '#9d4b33', floorH: 3.2, rnd, key: 'farmhouse' });
  // veranda
  B.world.addBox(bx - 13, Y + 2.85, bz + 15.9, 15.5, 0.16, 2.8, '#c9a06b');
  for (const dx of [-6.8, 0, 6.8]) {
    B.world.addBox(bx - 13 + dx, Y, bz + 17.1, 0.26, 2.85, 0.26, '#8a6849');
    B.colliders.push({ x: bx - 13 + dx, z: bz + 17.1, hw: 0.2, hd: 0.2, h: 3, kind: 'pillar' });
  }
  // tractor shed
  const shx = bx + 14.5, shz = bz + 10.5;
  B.world.addBox(shx, Y, shz - 3.6, 12, 2.7, 0.55, '#b3916b', { uv: 0.2 });
  B.world.addBox(shx - 5.6, Y, shz, 0.55, 2.7, 7.2, '#b3916b', { uv: 0.2 });
  B.world.addBox(shx + 5.6, Y, shz, 0.55, 2.7, 7.2, '#b3916b', { uv: 0.2 });
  B.world.addBox(shx - 5.4, Y, shz + 3.3, 0.32, 2.7, 0.32, '#7e6044');
  B.world.addBox(shx + 5.4, Y, shz + 3.3, 0.32, 2.7, 0.32, '#7e6044');
  B.world.addRoofGable(shx, Y + 2.7, shz, 12, 1.9, 7.2, '#8b6f4f', true, 0.6);
  B.colliders.push({ x: shx, z: shz + 3.3, hw: 6.1, hd: 0.4, h: 3, kind: 'shed' });
  B.colliders.push({ x: shx - 5.6, z: shz, hw: 0.45, hd: 3.8, h: 3, kind: 'shed' });
  B.colliders.push({ x: shx + 5.6, z: shz, hw: 0.45, hd: 3.8, h: 3, kind: 'shed' });
  addStaticVehicle(B, 'tractor', bx + 9.5, Y, bz + 6.5, 0.45, '#2f7d3a');
  B.colliders.push({ x: bx + 9.5, z: bz + 6.5, hw: 1.4, hd: 1.9, h: 2.2, kind: 'vehicle' });
  // charred tractor: the remains of the night of the murder
  addStaticVehicle(B, 'tractor', bx + 1.5, Y, bz - 3.0, -0.5, '#b3261e', { charred: true });
  B.colliders.push({ x: bx + 1.5, z: bz - 3.0, hw: 1.5, hd: 2.0, h: 2.2, kind: 'vehicle' });
  // well
  const wx = bx - 8.5, wz = bz - 10.2;
  B.world.addCylinder(wx, Y, wz, 1.35, 1.3, 0.9, 14, '#9d9588', { smooth: true });
  B.world.addCylinder(wx, Y + 0.85, wz, 0.98, 0.98, 0.1, 14, '#182226', { smooth: true });
  for (const sx of [-1.15, 1.15]) B.world.addBox(wx + sx, Y + 0.9, wz, 0.16, 2.3, 0.16, '#6e543b');
  B.world.addBox(wx, Y + 2.15, wz, 2.7, 0.12, 0.12, '#6e543b');
  B.world.addBox(wx, Y + 2.7, wz, 3.2, 0.12, 2.2, '#8a6b48');
  B.world.addRoofGable(wx, Y + 2.82, wz, 3.2, 0.9, 2.2, '#a3543b', true, 0.35);
  B.world.addCylinder(wx + 0.4, Y + 1.55, wz, 0.06, 0.06, 0.8, 5, '#8a7a5c');
  B.colliders.push({ x: wx, z: wz, hw: 1.4, hd: 1.4, h: 1.2, kind: 'well' });
  // hand pump
  addHandPump(B, bx - 18.5, bz - 2.0, Y);
  // haystacks and a cart
  for (const [dx, dz, r] of [[15.5, -7.8, 1.35], [17.8, -5.2, 1.05], [-18.0, 11.5, 1.2]]) {
    B.world.addCylinder(bx + dx, Y, bz + dz, r, r * 0.85, 1.6, 10, '#d9b45a', { smooth: true });
    B.world.addCone && null;
    B.world.addSphere(bx + dx, Y + 1.9, bz + dz, r * 0.9, r * 0.55, r * 0.9, '#e3c167', 9, 4);
  }
  // low boundary wall with a gate gap towards the road (south)
  for (const [x, z, w, d] of [[bx - 20.4, bz - 3, 0.4, 26], [bx + 20.4, bz - 3, 0.4, 26], [bx - 11, bz - 16.2, 19, 0.4], [bx + 12, bz - 16.2, 17, 0.4]]) {
    B.world.addBox(x, Y, z, w, 0.62, d, '#a88b67', { uv: 0.2 });
    B.colliders.push({ x, z, hw: w / 2 + 0.05, hd: d / 2 + 0.05, h: 0.7, kind: 'wall' });
  }
  // crops all around
  addField(B, bx - 34, bz + 4, 22, 30, 'wheat', Y, 10);
  addField(B, bx - 34, bz - 26, 22, 22, 'mustard', Y, 9);
  addField(B, bx - 8, bz + 25, 30, 16, 'wheat', Y, 7);
  addField(B, bx + 30, bz - 24, 24, 24, 'green', Y, 9);
  addField(B, bx + 31, bz + 8, 22, 20, 'mustard', Y, 8);
  addField(B, bx + 6, bz - 30, 28, 18, 'soil', Y, 8);
  // trees
  addTree(B, bx - 22, bz + 12, 1.3, 'banyan', Y);
  addTree(B, bx + 23, bz + 15, 1.05, 'neem', Y);
  addTree(B, bx + 19, bz - 11, 0.95, 'gulmohar', Y);
  addTree(B, bx - 25, bz - 26, 0.9, 'neem', Y);
  addTree(B, bx + 26, bz - 34, 1.0, 'gulmohar', Y);
  // clue props (small, readable in the world)
  addCrate(B, bx - 11.5, bz - 5.8, Y, 0.8, '#8f6238', 0.2);
  B.solid.addBox(bx - 11.5, Y + 0.82, bz - 5.8, 0.55, 0.08, 0.42, '#e9d7ac', { yaw: 0.2 });
  addBarrel(B, bx + 3.5, bz - 7.0, Y, '#4a4f52');
  B.solid.addBox(bx + 3.5, Y + 0.94, bz - 7.0, 0.34, 0.08, 0.16, '#d4af37', { yaw: 0.6 });
  addCrate(B, bx - 6.9, bz - 12.2, Y, 0.55, '#7f5c3b', -0.1);
  B.solid.addBox(bx - 6.9, Y + 0.58, bz - 12.2, 0.26, 0.1, 0.18, '#b3261e', { yaw: -0.1 });
  // a couple of lamps on poles (no electricity, just a hook light)
  addTree(B, bx - 17.5, bz - 13.5, 0.8, 'neem', Y);
}

function addHandPump(B, x, z, y) {
  B.solid.addBox(x, y, z, 1.1, 0.18, 0.7, '#8f8f88');
  B.solid.addCylinder(x, y + 0.18, z, 0.12, 0.1, 1.05, 8, '#3b6a83', { smooth: true });
  B.solid.addBox(x + 0.35, y + 1.0, z, 0.72, 0.09, 0.11, '#3b6a83', { pitch: 0, roll: -0.35 });
  B.solid.addBox(x - 0.25, y + 0.85, z, 0.12, 0.34, 0.12, '#3b6a83');
  B.colliders.push({ x, z, hw: 0.55, hd: 0.4, h: 1.3, kind: 'pump' });
}

// ---------------------------------------------------------------------------
// Rampur village
// ---------------------------------------------------------------------------
export function buildVillage(B, cx, cz, rnd) {
  const list = [
    [-912, 111, 's', 2], [-852, 112, 's', 1], [-800, 113, 's', 2], [-766, 111, 's', 1], [-690, 111, 's', 1], [-656, 116, 's', 2],
    [-912, 153, 'n', 1], [-850, 154, 'n', 2], [-798, 152, 'n', 1], [-764, 153, 'n', 2], [-692, 153, 'n', 1], [-654, 152, 'n', 1],
    [-853, 179, 'e', 1], [-800, 180, 'e', 2], [-764, 181, 'w', 1], [-690, 179, 'e', 1],
    [-860, 224, 'n', 1], [-762, 224, 'n', 2],
  ];
  let i = 0;
  for (const [x, z, face, floors] of list) {
    const y = getTerrainHeight(x, z) + 0.04;
    const style = i % 4 === 0 ? 'haveli' : 'house';
    const w = 9 + (i % 3) * 2.2, d = 8 + (i % 2) * 1.8;
    addBuilding(B, { x, z, w: face === 'e' || face === 'w' ? d : w, d: face === 'e' || face === 'w' ? w : d, floors, style, floorH: 3.0, color: VILLAGE_COLS[i % VILLAGE_COLS.length], face, baseY: y, rnd, roofColor: ['#9c4b33', '#8a5a3c', '#7f6a5a', '#b05a3c'][i % 4], key: 'village' + i });
    // courtyard wall and a tulsi planter
    const ox = face === 'e' ? -w / 2 - 2.2 : face === 'w' ? w / 2 + 2.2 : 0;
    const oz = face === 's' ? -d / 2 - 2.5 : face === 'n' ? d / 2 + 2.5 : 0;
    if (ox === 0) {
      B.world.addBox(x, y, z + oz, 1.0, 0.75, 0.7, '#c7b08e', { uv: 0.2 });
      B.world.addSphere(x, y + 0.95, z + oz, 0.42, 0.5, 0.42, '#4c7a35', 7, 4);
    } else {
      B.world.addBox(x + ox, y, z, 0.7, 0.75, 1.0, '#c7b08e', { uv: 0.2 });
      B.world.addSphere(x + ox, y + 0.95, z, 0.42, 0.5, 0.42, '#4c7a35', 7, 4);
    }
    i++;
  }
  const Y = 0.03;
  // village chowk: banyan on a round platform
  B.world.addCylinder(-852, Y, 143.8, 3.2, 3.2, 0.36, 16, '#b9a689', { smooth: true });
  addTree(B, -852, 143.8, 1.35, 'banyan', Y + 0.36);
  // small shrine
  const tx = -834, tz = 190;
  B.world.addBox(tx, Y, tz, 5.4, 0.45, 5.4, '#d9c9ad');
  B.world.addBox(tx, Y + 0.45, tz, 3.6, 3.0, 3.6, '#f1d7af', { uv: 0.22 });
  B.world.addBox(tx, Y + 3.45, tz, 4.1, 0.3, 4.1, '#d17840');
  B.world.addPyramid(tx, Y + 3.75, tz, 3.8, 2.2, 3.8, '#d9783f');
  B.world.addCylinder(tx, Y + 5.9, tz, 0.14, 0.08, 1.0, 6, '#e2b84d');
  addFlag(B, tx - 3.2, Y, tz + 1.6, 5.2, '#ff9933', '#ffb84d', '#e06a1b');
  B.lit.addSphere(tx, Y + 1.3, tz + 1.9, 0.16, 0.22, 0.16, '#ffd27a', 6, 4);
  B.colliders.push({ x: tx, z: tz, hw: 2.8, hd: 2.8, h: 6, kind: 'shrine' });
  // wells / pumps
  addHandPump(B, -842, 149.5, Y);
  addHandPump(B, -779, 147.5, Y);
  addHandPump(B, -918, 135.0, Y);
  // tractor, cart, charpais, crates
  addStaticVehicle(B, 'tractor', -787, Y, 146.6, 1.15, '#c53a2a');
  B.colliders.push({ x: -787, z: 146.6, hw: 1.8, hd: 1.8, h: 2.2, kind: 'vehicle' });
  for (const [x, z] of [[-863, 137.3], [-873, 139.2]]) {
    B.world.addBox(x, Y + 0.35, z, 2.0, 0.12, 1.0, '#a98153', { yaw: 0.15 });
    for (const sx of [-0.82, 0.82]) for (const sz of [-0.36, 0.36]) B.world.addBox(x + sx, Y, z + sz, 0.1, 0.35, 0.1, '#6e5235');
  }
  // welcome board
  B.addSign({ x: -908, y: 3.1, z: 141.0, w: 7.2, h: 2.0, yaw: Math.PI / 2, text: 'रामपुर गाँव', sub: 'RAMPUR VILLAGE · POP. 1,240', bg: '#6e4a1f', fg: '#fff0c9', accent: '#ffb703' });
  for (const sx of [-2.6, 2.6]) B.world.addBox(-908 + 0.12, 0, 141.0 + sx, 0.22, 2.3, 0.22, '#5c4630');
  // trees everywhere
  const trees = [[-936, 118, 1.1, 'neem'], [-930, 165, 1.1, 'gulmohar'], [-872, 170, 0.9, 'neem'], [-818, 168, 1.0, 'gulmohar'], [-742, 166, 1.0, 'neem'], [-668, 137, 0.85, 'palm'], [-682, 100, 0.9, 'palm'], [-898, 197, 1.0, 'neem'], [-794, 200, 1.1, 'banyan'], [-746, 205, 0.85, 'gulmohar'], [-926, 234, 1.0, 'neem'], [-736, 114, 0.8, 'gulmohar']];
  for (const [x, z, s, t] of trees) addTree(B, x, z, s, t, getTerrainHeight(x, z) + 0.03);
  // fields around the village
  addField(B, -942, 74, 26, 26, 'wheat', Y, 9);
  addField(B, -812, 76, 30, 18, 'mustard', Y, 7);
  addField(B, -690, 77, 26, 22, 'wheat', Y, 8);
  addField(B, -946, 246, 28, 26, 'green', Y, 9);
  addField(B, -806, 248, 34, 26, 'wheat', Y, 10);
  addField(B, -640, 180, 24, 36, 'mustard', Y, 11);
  addField(B, -954, 180, 24, 30, 'wheat', Y, 10);
  addField(B, -950, 114, 22, 14, 'mustard', Y, 6);
  // tube well / water tank
  B.world.addCylinder(-930, Y, 144.5, 1.6, 1.6, 3.2, 12, '#b9c0c4', { smooth: true });
  B.world.addCylinder(-930, Y + 3.2, 144.5, 1.65, 1.2, 0.4, 12, '#8b949a', { smooth: true });
  B.colliders.push({ x: -930, z: 144.5, hw: 1.7, hd: 1.7, h: 3.6, kind: 'tank' });
}

// ---------------------------------------------------------------------------
// Kaala Sena warehouse
// ---------------------------------------------------------------------------
export function buildWarehouse(B, cx, cz, rnd) {
  const Y = 0.05;
  const bx = 538, bz = -190;
  // yard slab
  B.world.addBox(545, 0, -155, 104, 0.13, 40, '#77756f', { uv: 0.16 });
  B.world.addBox(545, 0.13, -155, 100, 0.02, 36, '#88857e', { uv: 0.14 });
  // yellow yard markings
  for (let i = 0; i < 6; i++) B.world.addBox(505 + i * 16, 0.155, -140.0, 7.5, 0.012, 0.28, '#d8a82a');
  for (let i = 0; i < 4; i++) B.world.addBox(498 + i * 31, 0.155, -158, 0.28, 0.012, 30, '#d8a82a');
  // warehouse building
  B.world.addBox(bx, Y, bz, 62, 10.2, 36, '#79463a', { uv: 0.18 });
  B.world.addBox(bx, Y, bz, 62.5, 1.0, 36.5, '#543128', { uv: 0.18 });
  B.world.addBox(bx, Y + 10.2, bz, 63, 0.4, 37, '#70777c');
  for (let i = 0; i < 15; i++) B.world.addBox(bx - 29 + i * 4.15, Y + 10.6, bz, 0.3, 0.14, 37, '#858c91');
  // roof vents
  for (const dx of [-22, -8, 6, 20]) {
    B.world.addCylinder(bx + dx, Y + 10.75, bz, 0.7, 0.65, 1.1, 8, '#4e575c', { smooth: true });
    B.world.addCylinder(bx + dx, Y + 11.85, bz, 1.25, 0.1, 0.45, 8, '#4e575c', { smooth: true });
  }
  // giant roll-up door on the south face
  const fz = bz + 18;
  B.world.addBox(bx - 3, Y, fz + 0.12, 16.5, 7.4, 0.25, '#242c31');
  for (let r = 0; r < 9; r++) B.world.addBox(bx - 3, Y + 0.25 + r * 0.8, fz + 0.28, 15.4, 0.64, 0.08, r % 2 ? '#3d4a52' : '#344048');
  B.world.addBox(bx + 21, Y, fz + 0.12, 2.2, 6.8, 0.22, '#3a2c25');
  B.world.addBox(bx + 21, Y + 3.6, fz + 0.14, 1.8, 3.0, 0.22, '#2f7bff');
  // side windows / broken panes
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const wx = bx - 24 + i * 12;
      const lit = (i + (side > 0 ? 1 : 0)) % 3 === 0;
      B[lit ? 'lit' : 'world'].addBox(wx, Y + 5.8, fz + 0.1, 3.0, 1.9, 0.1, lit ? '#ffc46b' : '#1e2b35');
      B.world.addBox(wx, Y + 5.65, fz + 0.16, 3.4, 0.16, 0.2, '#b8aa98');
    }
    for (const wz of [-9, 0, 9]) {
      const wx = bx + side * 31.08;
      const lit = (wz + side) % 9 === 0;
      B[lit ? 'lit' : 'world'].addBox(wx, Y + 6.0, bz + wz, 0.1, 1.6, 3.4, lit ? '#ffc46b' : '#1e2b35');
    }
  }
  // sign
  B.addSign({ x: bx - 2, y: Y + 9.3, z: fz + 0.42, w: 26, h: 3.1, yaw: 0, text: 'काली सेना गोदाम', sub: 'KAALA SENA · WAREHOUSE NO. 7', bg: '#160c0c', fg: '#ff4d3d', accent: '#d9a441' });
  B.colliders.push({ x: bx, z: bz, hw: 31.3, hd: 18.3, h: 11, kind: 'warehouse' });
  // shipping containers
  const containers = [[[502, -164, 4.2, 2.4], '#b23a2b', 0], [[588, -163, 4.2, 2.4], '#1f6b77', 0], [[588, -168, 4.2, 2.4], '#c7902a', 1.5], [[513, -168, 4.2, 2.4], '#3f5a7a', 0]];
  for (const [[x, z, hw, hd], col, y] of containers) {
    const yb = 0.15 + y * 3.0;
    B.solid.addBox(x, yb, z, hw * 2, 2.9, hd * 2, col, { uv: 0.25 });
    for (let i = -2; i <= 2; i++) B.world.addBox(x + i * hw * 0.36, yb, z, 0.16, 2.9, hd * 2 + 0.04, shade(col, 0.78));
    B.world.addBox(x, yb, z, hw * 2 + 0.08, 0.18, hd * 2 + 0.08, shade(col, 0.65));
    B.colliders.push({ x, z, hw: hw + 0.1, hd: hd + 0.1, h: 3 + y * 3, kind: 'container' });
  }
  // gate walls & pillars
  for (const [x, z, w, d] of [[499.5, -155, 0.6, 36], [591.5, -155, 0.6, 36], [507, -137.5, 14, 0.6], [575, -137.5, 28, 0.6]]) {
    B.world.addBox(x, 0.14, z, w, 2.9, d, '#6f5f54', { uv: 0.22 });
    B.world.addBox(x, 3.04, z, w + 0.25, 0.2, d + 0.25, '#4d423b');
    B.colliders.push({ x, z, hw: w / 2 + 0.06, hd: d / 2 + 0.06, h: 3.1, kind: 'wall' });
  }
  for (const x of [521, 557]) {
    B.world.addBox(x, 0.14, -137.5, 2.2, 4.6, 2.2, '#8c7a6b', { uv: 0.22 });
    B.world.addBox(x, 4.74, -137.5, 2.6, 0.3, 2.6, '#5a4b41');
    B.colliders.push({ x, z: -137.5, hw: 1.15, hd: 1.15, h: 5, kind: 'gate' });
  }
  // office cabin
  const ox = 576, oz = -151;
  B.world.addBox(ox, 0.15, oz, 8.4, 3.4, 8.4, '#a39782', { uv: 0.22 });
  B.world.addBox(ox, 3.55, oz, 9.0, 0.25, 9.0, '#6d6a62');
  B.lit.addBox(ox - 2.4, 1.5, oz + 4.25, 1.5, 1.2, 0.1, '#ffc46b');
  B.world.addBox(ox + 1.6, 0.15, oz + 4.25, 1.1, 2.2, 0.1, '#3b2c24');
  B.colliders.push({ x: ox, z: oz, hw: 4.3, hd: 4.3, h: 3.8, kind: 'cabin' });
  // clutter
  for (let i = 0; i < 4; i++) addBarrel(B, 498.5 + i * 0.95, -146 - (i % 2) * 1.0, 0.15, ['#b23a2b', '#c7902a', '#2f6f8f', '#55483d'][i]);
  for (let i = 0; i < 5; i++) addCrate(B, 530 + i * 1.25, -170 + (i % 2) * 0.9, 0.15, 0.95, '#8b623d', 0.1 * i);
  addStaticVehicle(B, 'van', 528, 0.15, -147, Math.PI / 2 + 0.12, '#2e3236', { stripe: '#8a1f1f' });
  B.colliders.push({ x: 528, z: -147, hw: 2.5, hd: 1.35, h: 2.4, kind: 'vehicle' });
  addStaticVehicle(B, 'truck', 584, 0.15, -149, Math.PI / 2, '#c0392b');
  B.colliders.push({ x: 584, z: -149, hw: 4.3, hd: 1.9, h: 3.2, kind: 'vehicle' });
  // warning light over the gate
  B.lit.addBox(539, 4.9, -137.0, 3.6, 0.28, 0.28, '#ff3b30');
  B.glow.addQuad([[535, 3.8, -136.4], [543, 3.8, -136.4], [543, 6.2, -136.4], [535, 6.2, -136.4]], '#ff5544', [[0, 0], [1, 0], [1, 1], [0, 1]]);
  addTree(B, 598, -170, 1.0, 'neem', 0.1);
  addTree(B, 492, -168, 0.9, 'gulmohar', 0.1);
}

// ---------------------------------------------------------------------------
// Other industrial chunks
// ---------------------------------------------------------------------------
export function buildIndustrialChunk(B, cx, cz, rnd, x0, z0) {
  const midX = x0 + 128, midZ = z0 + 128;
  // don't stamp a factory on top of a road
  const ok = (x, z, hw, hd) => distToRoad(x, z) > Math.max(hw, hd) + 7 && distToRoad(x - hw, z - hd) > 8 && distToRoad(x + hw, z - hd) > 8 && distToRoad(x - hw, z + hd) > 8 && distToRoad(x + hw, z + hd) > 8;
  const count = rnd.int(1, 2);
  const built = [];
  for (let i = 0; i < count; i++) {
    const w = rnd.range(24, 40), d = rnd.range(18, 28), h = rnd.range(5.5, 9.0);
    let x = x0 + rnd.range(w / 2 + 8, 256 - w / 2 - 8), z = z0 + rnd.range(d / 2 + 8, 256 - d / 2 - 8);
    if (!ok(x, z, w / 2, d / 2)) {
      x = x0 + 70; z = z0 + 70;
      if (!ok(x, z, w / 2, d / 2)) continue;
    }
    if (built.some(b => Math.abs(b.x - x) < (b.w + w) / 2 + 6 && Math.abs(b.z - z) < (b.d + d) / 2 + 6)) continue;
    const baseY = 0.05;
    B.world.addBox(x, 0.0, z, w + 7, 0.12, d + 7, '#77756f', { uv: 0.15 });
    const wallCol = rnd.pick(['#8c4c3d', '#7c6c5f', '#8a8378', '#657078', '#9a6248', '#6f6358']);
    B.world.addBox(x, 0.12, z, w, h, d, wallCol, { uv: 0.18 });
    B.world.addBox(x, 0.12, z, w + 0.35, 0.9, d + 0.35, shade(wallCol, 0.66), { uv: 0.18 });
    if (rnd.chance(0.65)) B.world.addRoofGable(x, 0.12 + h, z, w, 2.4 + rnd() * 1.5, d, rnd.pick(['#6e777c', '#5d666c', '#8b8177']), w > d, 0.4);
    else {
      B.world.addBox(x, 0.12 + h, z, w + 0.45, 0.28, d + 0.45, '#77797a');
      for (const dx of [-w * 0.25, w * 0.2]) {
        B.world.addCylinder(x + dx, 0.12 + h + 0.28, z, 0.6, 0.55, 1.2, 8, '#4e565b', { smooth: true });
        B.world.addCylinder(x + dx, 0.12 + h + 1.48, z, 1.1, 0.1, 0.4, 8, '#4e565b', { smooth: true });
      }
    }
    // loading door and windows
    const sideZ = z + d / 2 + 0.1;
    B.world.addBox(x + (rnd() < 0.5 ? -w * 0.2 : w * 0.2), 0.12, sideZ, Math.min(10, w * 0.36), Math.min(4.5, h * 0.65), 0.2, '#283138');
    for (let k = 0; k < Math.floor(w / 7); k++) {
      const lit = rnd.chance(0.35);
      const wx = x - w / 2 + 4 + k * ((w - 8) / Math.max(1, Math.floor(w / 7) - 1 || 1));
      if (Math.abs(wx - (x + (sideZ ? 0 : 0))) < 4 && Math.abs(wx - x) < 4) continue;
      B[lit ? 'lit' : 'world'].addBox(wx, 0.12 + h - 2.7, sideZ, 1.6, 1.5, 0.1, lit ? '#ffc46b' : '#1e2b35');
    }
    B.colliders.push({ x, z, hw: w / 2 + 0.15, hd: d / 2 + 0.15, h: h + 2, kind: 'factory' });
    built.push({ x, z, w, d });
    if (rnd.chance(0.55)) {
      // chimney or storage tank nearby
      const tx = x + (rnd() < 0.5 ? -1 : 1) * (w / 2 + 4), tz = z - (rnd() < 0.5 ? -1 : 1) * (d / 2 - 4);
      if (distToRoad(tx, tz) > 9) {
        if (rnd.chance(0.5)) {
          let y = 0.1; const ch = 18 + rnd() * 8;
          for (let s = 0; s < 4; s++) { B.world.addCylinder(tx, y, tz, 1.1 - s * 0.13, 1.1 - (s + 1) * 0.13, ch / 4, 10, s % 2 ? '#ece3d5' : '#a94333', { smooth: true }); y += ch / 4; }
          B.colliders.push({ x: tx, z: tz, hw: 1.2, hd: 1.2, h: 20, kind: 'chimney' });
          addSmoke(B, tx, y + 0.5, tz, 1.0);
        } else {
          B.world.addCylinder(tx, 0.1, tz, 3.0, 3.0, 4.8, 14, '#b8bec1', { smooth: true });
          B.world.addSphere(tx, 5.0, tz, 3.0, 1.0, 3.0, '#c6ccce', 12, 5);
          B.world.addBox(tx, 0.1, tz, 6.6, 0.35, 6.6, '#868b8e');
          B.colliders.push({ x: tx, z: tz, hw: 3.1, hd: 3.1, h: 5.5, kind: 'tank' });
        }
      }
    }
  }
  // a few crates, barrels, trucks and sparse trees
  for (let i = 0; i < 5; i++) {
    const x = x0 + rnd.range(16, 240), z = z0 + rnd.range(16, 240);
    if (distToRoad(x, z) < 14 || built.some(b => Math.abs(b.x - x) < b.w / 2 + 4 && Math.abs(b.z - z) < b.d / 2 + 4)) continue;
    const k = i % 3;
    if (k === 0) addBarrel(B, x, z, 0.1, rnd.pick(['#b23a2b', '#2f6f8f', '#c7902a', '#4d5357']));
    else if (k === 1) addCrate(B, x, z, 0.1, 0.95, '#8b6a45', rnd() * 0.5);
    else addTree(B, x, z, 0.85 + rnd() * 0.25, rnd.chance(0.5) ? 'neem' : 'gulmohar', 0.05);
  }
  if (rnd.chance(0.45)) {
    const tx = x0 + rnd.range(40, 210), tz = z0 + rnd.range(40, 210);
    if (distToRoad(tx, tz) > 15 && !built.some(b => Math.abs(b.x - tx) < b.w / 2 + 5 && Math.abs(b.z - tz) < b.d / 2 + 5)) {
      addStaticVehicle(B, 'truck', tx, 0.08, tz, rnd() * 6.28, rnd.pick(['#e07a1f', '#2a7f8f', '#b23a2b', '#3e5c76']));
      B.colliders.push({ x: tx, z: tz, hw: 3.4, hd: 3.4, h: 3.2, kind: 'vehicle' });
    }
  }
}

// ---------------------------------------------------------------------------
// Procedural countryside chunks (fields, huts, trees, rocks)
// ---------------------------------------------------------------------------
export function buildRuralChunk(B, cx, cz, rnd, x0, z0) {
  const midX = x0 + 128, midZ = z0 + 128;
  const insideCity = (x, z) => Math.abs(x) < 372 && Math.abs(z) < 372;
  const h00 = getTerrainHeight(x0, z0), h10 = getTerrainHeight(x0 + 256, z0), h01 = getTerrainHeight(x0, z0 + 256), h11 = getTerrainHeight(x0 + 256, z0 + 256);
  const relief = Math.max(h00, h10, h01, h11) - Math.min(h00, h10, h01, h11);
  const centerH = getTerrainHeight(midX, midZ);
  const distOrigin = Math.hypot(midX, midZ);

  // Fields (only on fairly level ground, never across roads)
  const fields = [];
  if (relief < 2.4 && centerH < 12 && !inIndustrial(midX, midZ)) {
    const nf = rnd.int(0, 2);
    for (let i = 0; i < nf; i++) {
      const w = rnd.range(28, 60), d = rnd.range(22, 44);
      const fx = x0 + rnd.range(w / 2 + 10, 246 - w / 2), fz = z0 + rnd.range(d / 2 + 10, 246 - d / 2);
      if (insideCity(fx, fz) || insideCity(fx - w / 2, fz - d / 2) || insideCity(fx + w / 2, fz + d / 2)) continue;
      if (inSpecialArea(fx, fz) || inSpecialArea(fx - w / 2, fz - d / 2) || inSpecialArea(fx + w / 2, fz + d / 2) || inSpecialArea(fx - w / 2, fz + d / 2) || inSpecialArea(fx + w / 2, fz - d / 2)) continue;
      if (distToRoad(fx, fz) < Math.max(w, d) * 0.55 + 7) continue;
      if (distToRoad(fx - w / 2, fz - d / 2) < 8 || distToRoad(fx + w / 2, fz - d / 2) < 8 || distToRoad(fx - w / 2, fz + d / 2) < 8 || distToRoad(fx + w / 2, fz + d / 2) < 8) continue;
      if (fields.some(f => Math.abs(f.x - fx) < (f.w + w) / 2 + 3 && Math.abs(f.z - fz) < (f.d + d) / 2 + 3)) continue;
      const kind = rnd.pick(['wheat', 'green', 'mustard', 'green', 'soil', 'wheat']);
      addField(B, fx, fz, w, d, kind, getTerrainHeight(fx, fz) + 0.05, Math.max(6, Math.min(11, Math.round(d / 4.2))));
      fields.push({ x: fx, z: fz, w, d });
    }
  }

  // Scattered huts / farmhouses
  const huts = [];
  const hutCount = centerH < 30 && rnd.chance(0.5) ? rnd.int(1, 2) : 0;
  for (let i = 0; i < hutCount; i++) {
    const w = rnd.range(8, 12.5), d = rnd.range(7, 10);
    const x = x0 + rnd.range(20, 236), z = z0 + rnd.range(20, 236);
    if (insideCity(x, z) || inIndustrial(x, z) || inSpecialArea(x, z)) continue;
    if (distToRoad(x, z) < Math.max(w, d) * 0.6 + 10) continue;
    if (distToRoad(x - w / 2, z - d / 2) < 8 || distToRoad(x + w / 2, z + d / 2) < 8) continue;
    if (fields.some(f => Math.abs(f.x - x) < (f.w + w) / 2 + 4 && Math.abs(f.z - z) < (f.d + d) / 2 + 4)) continue;
    if (Math.abs(x - x0 - 128) < 15 && Math.abs(z - z0 - 128) < 15) continue;
    const y0 = getTerrainHeight(x, z) + 0.06;
    const corners = [getTerrainHeight(x - w / 2, z - d / 2), getTerrainHeight(x + w / 2, z - d / 2), getTerrainHeight(x - w / 2, z + d / 2), getTerrainHeight(x + w / 2, z + d / 2)];
    if (Math.max(...corners) - Math.min(...corners) > 1.6) continue;
    const face = rnd.pick(['s', 'n', 'e', 'w']);
    addBuilding(B, { x, z, w: face === 'e' || face === 'w' ? d : w, d: face === 'e' || face === 'w' ? w : d, floors: rnd.chance(0.25) ? 2 : 1, style: rnd.chance(0.2) ? 'haveli' : 'house', color: rnd.pick(VILLAGE_COLS), face, baseY: y0, rnd, floorH: 3.0, roofColor: rnd.pick(['#9c4b33', '#8a5a3c', '#7f6a5a', '#b05a3c']), key: 'hut' + i });
    huts.push({ x, z, w, d });
    // a tree and a cot beside the house
    const tx = x + (rnd.chance(0.5) ? 1 : -1) * (w / 2 + 3.5), tz = z + rnd.range(-2, 2);
    if (distToRoad(tx, tz) > 7) addTree(B, tx, tz, rnd.range(0.85, 1.2), rnd.chance(0.5) ? 'neem' : 'gulmohar', getTerrainHeight(tx, tz));
  }

  // Trees
  const treeCount = centerH > 35 ? 4 : (relief < 2.4 ? 7 : 9);
  for (let i = 0; i < treeCount; i++) {
    const x = x0 + rnd.range(12, 244), z = z0 + rnd.range(12, 244);
    if (insideCity(x, z) || inIndustrial(x, z) || inSpecialArea(x, z)) continue;
    if (distToRoad(x, z) < 9) continue;
    if (fields.some(f => Math.abs(f.x - x) < f.w / 2 + 2 && Math.abs(f.z - z) < f.d / 2 + 2)) continue;
    if (huts.some(h => Math.abs(h.x - x) < h.w / 2 + 3 && Math.abs(h.z - z) < h.d / 2 + 3)) continue;
    const type = centerH > 70 ? rnd.pick(['neem', 'neem', 'gulmohar']) : rnd.pick(['neem', 'gulmohar', 'neem', 'banyan', 'palm']);
    B.noTreeColliders = true;
    addTree(B, x, z, rnd.range(0.8, 1.25) * (type === 'banyan' ? 1.05 : 1), type, getTerrainHeight(x, z));
  }
  B.noTreeColliders = false;

  // Boulders on slopes / hills
  const rockCount = centerH > 14 ? rnd.int(3, 7) : rnd.int(0, 2);
  for (let i = 0; i < rockCount; i++) {
    const x = x0 + rnd.range(16, 240), z = z0 + rnd.range(16, 240);
    if (insideCity(x, z) || inIndustrial(x, z) || inSpecialArea(x, z) || distToRoad(x, z) < 10) continue;
    if (fields.some(f => Math.abs(f.x - x) < f.w / 2 + 2 && Math.abs(f.z - z) < f.d / 2 + 2)) continue;
    if (huts.some(h => Math.abs(h.x - x) < h.w / 2 + 4 && Math.abs(h.z - z) < h.d / 2 + 4)) continue;
    const s = rnd.range(0.6, 2.1) * (centerH > 50 ? 1.35 : 0.8);
    const y = getTerrainHeight(x, z);
    B.world.addSphere(x, y + s * 0.35, z, s, s * 0.7, s * 0.85, rnd.pick(['#8b8378', '#77726c', '#9a9286', '#6d675f']), 6, 4);
    if (s > 1.3) B.colliders.push({ x, z, hw: s * 0.75, hd: s * 0.65, h: s, kind: 'rock' });
  }

  // Milestone boards / highway lamps: keep the countryside feeling connected
  const roadNear = nearestRoad(midX, midZ, 150);
  if (roadNear && roadNear.strip.kind !== 'village' && rnd.chance(0.22)) {
    const s = roadNear.strip;
    const along = s.axis === 'x' ? midX : midZ;
    const sideSign = rnd.chance(0.5) ? 1 : -1;
    const x = s.axis === 'x' ? along : s.c + sideSign * (s.half + 2.2);
    const z = s.axis === 'x' ? s.c + sideSign * (s.half + 2.2) : along;
    if (x > x0 + 8 && x < x0 + 248 && z > z0 + 8 && z < z0 + 248 && !insideCity(x, z)) {
      B.world.addBox(x, getTerrainHeight(x, z), z, 0.35, 1.1, 0.35, '#e6e1d3');
      B.solid.addBox(x, getTerrainHeight(x, z) + 1.0, z, 0.75, 0.5, 0.75, '#f2c230', { yaw: 0.1 });
    }
  }
}
