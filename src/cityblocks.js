// Hand-crafted landmark blocks in Vikaspur city.
import { MeshBuilder, shade, mix } from './meshbuilder.js';
import {
  addSlab, addBuilding, addTree, addLamp, addStall, addBench, addCrate, addBarrel,
  addTyreStack, addFlag, buildGenericBlock, PALETTE, BRIGHT,
} from './arch.js';
import { addVehicleModel } from './vehiclemodels.js';
import { blockBounds } from './geo.js';

export function addStaticVehicle(B, type, x, y, z, yaw, color, opts = {}) {
  const mb = new MeshBuilder();
  addVehicleModel(mb, type, color, opts);
  B.solid.merge(mb, x, y, z, yaw);
}

export function addSmoke(B, x, y, z, scale = 1) {
  if (B.addSmoke) B.addSmoke(x, y, z, scale);
}

function addPortico(B, x, y, z, w, d, h, col, postCol = '#e8dcc5') {
  B.world.addBox(x, y + h, z, w, 0.24, d, col);
  const nx = Math.max(2, Math.round(w / 5));
  const nz = Math.max(1, Math.round(d / 4));
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
    if (j === 0) continue;
    const px = x - w / 2 + 0.35 + (i / nx) * (w - 0.7);
    const pz = z - d / 2 + 0.35 + (j / nz) * (d - 0.7);
    B.world.addBox(px, y, pz, 0.36, h, 0.36, postCol);
    B.colliders.push({ x: px, z: pz, hw: 0.26, hd: 0.26, h, kind: 'pillar' });
  }
}

// ---------------------------------------------------------------------------
// Dev General Store (start block)
// ---------------------------------------------------------------------------
export function buildDevStoreBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#b8a587', '#c9bfae');
  const fz = bb.iz1;
  // The hero shop: warm ochre facade, green signboard, red awnings.
  const shop = addBuilding(B, {
    x: -84, z: fz - 9.5, w: 34, d: 19, floors: 2, floorH: 3.7, style: 'market',
    color: '#e6b35f', face: 's', shops: true, shopSides: ['s'], bayW: 4.4,
    baseY: 0.17, skipFrontF1: true, litProb: 0.6, rnd,
  });
  B.addSign({ x: -84, y: 4.35, z: fz + 0.26, w: 15, h: 2.25, yaw: 0, text: 'देव जनरल स्टोर', sub: 'DEV GENERAL STORE · EST. 1987', bg: '#174f3e', fg: '#fff3cf', accent: '#f5b83d' });
  // side and rear buildings
  addBuilding(B, { x: bb.ix0 + 7, z: -98, w: 14, d: 27, floors: 3, style: 'apartment', color: '#c96b4b', face: 'e', rnd });
  addBuilding(B, { x: -86, z: bb.iz0 + 7, w: 38, d: 14, floors: 2, style: 'market', color: '#8fb7b0', face: 'n', shops: true, shopSides: ['n'], rnd });
  addBuilding(B, { x: -108, z: -85, w: 11, d: 14, floors: 2, style: 'haveli', color: '#e8b4b8', face: 'e', rnd });
  // street life
  addStall(B, -116, -58.2, 0.1, 0.18, '#c0392b', 'tapri');
  addTree(B, -60, -84, 1.05, 'gulmohar', 0.18);
  addTree(B, -64, -106, 0.9, 'neem', 0.18);
  addCrate(B, -106.5, -59.5, 0.18, 0.75, '#9b6b3d', 0.15);
  addCrate(B, -108.2, -60.1, 0.18, 0.55, '#b88952', -0.2);
  addStaticVehicle(B, 'auto', -64, 0.1, -58.0, Math.PI / 2 + 0.05, '#f2c11c');
  B.addSmoke && null;
  addLamp(B, bb.ix0 + 1.3, fz + 1.4, Math.PI, 0.14, 1.0);
  addLamp(B, bb.ix1 - 1.3, fz + 1.4, Math.PI, 0.14, 1.0);
}

// ---------------------------------------------------------------------------
// Sardar Motors garage
// ---------------------------------------------------------------------------
export function buildGarageBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#a39c90', '#bfb9ad');
  const baseY = 0.17;
  const gx = -84, gz = -18.5, gw = 38, gd = 25;
  const front = gz - gd / 2, back = gz + gd / 2;
  // concrete floor + back wall + sides + pillars, opening faces the street (north, -Z)
  B.world.addBox(gx, baseY, gz, gw, 0.09, gd, '#8d8e8c');
  B.world.addBox(gx, baseY, back - 0.4, gw, 5.0, 0.9, '#8c4a39', { uv: 0.25 });
  B.world.addBox(gx - gw / 2 + 0.45, baseY, gz, 0.9, 5.0, gd, '#a9543f', { uv: 0.25 });
  B.world.addBox(gx + gw / 2 - 0.45, baseY, gz, 0.9, 5.0, gd, '#a9543f', { uv: 0.25 });
  for (const px of [gx - gw / 2 + 0.5, gx, gx + gw / 2 - 0.5]) {
    B.world.addBox(px, baseY, front + 0.55, 0.62, 5.05, 0.62, '#d8d2c5');
  }
  B.world.addBox(gx, baseY + 5.0, gz, gw + 0.8, 0.36, gd + 1.0, '#6f7376');
  // corrugated roof ribs
  for (let i = 0; i < 10; i++) B.world.addBox(gx - gw / 2 + 2 + i * 3.8, baseY + 5.36, gz, 0.22, 0.12, gd + 1.0, '#858a8d');
  // dark interior wall panel and workshop clutter
  B.world.addBox(gx, baseY, back - 1.0, gw - 2.2, 4.6, 0.3, '#1d262d');
  B.solid.addBox(gx - 9, baseY, back - 2.2, 6.0, 0.95, 1.8, '#5d4a37');
  for (let i = 0; i < 4; i++) addTyreStack(B, gx - 15 + i * 1.2, back - 2.0, baseY, 3 + (i % 2));
  for (let i = 0; i < 3; i++) addBarrel(B, gx + 12 + i * 0.85, back - 2.3, baseY, ['#2f6f8f', '#b23a2b', '#c79a2d'][i]);
  addTyreStack(B, gx + 4, front - 1.3, baseY, 4);
  addTyreStack(B, gx + 5.2, front - 0.9, baseY, 2);
  addTyreStack(B, gx - 16.9, front - 1.0, baseY, 3);
  // roof sign board
  B.world.addBox(gx, baseY + 5.35, front + 0.3, 17.5, 2.9, 0.35, '#163a4f');
  for (const px of [gx - 7.8, gx + 7.8]) B.world.addBox(px, baseY + 5.3, front + 0.75, 0.2, 3.0, 0.2, '#30363a');
  B.addSign({ x: gx, y: baseY + 6.85, z: front + 0.02, w: 16, h: 2.55, yaw: Math.PI, text: 'सरदार मोटर्स', sub: 'SARDAR MOTORS · CARS · BIKES · 24H', bg: '#0f2f42', fg: '#ffe6a3', accent: '#58b7e8' });
  B.colliders.push({ x: gx, z: gz, hw: gw / 2 + 0.1, hd: gd / 2 + 0.1, h: 6, kind: 'garage' });
  // south row shops and courtyard
  addBuilding(B, { x: -90, z: bb.iz1 - 8.5, w: 46, d: 17, floors: 2, floorH: 3.3, style: 'market', color: '#dd8a6a', face: 's', shops: true, shopSides: ['s'], bayW: 4.1, rnd });
  addBuilding(B, { x: bb.ix1 - 6.5, z: 5, w: 13, d: 13, floors: 2, style: 'market', color: '#e6c67a', face: 'e', shops: true, shopSides: ['e'], rnd });
  addTree(B, -108, 10, 1.05, 'gulmohar', 0.18);
  addTree(B, -70, 4, 0.9, 'neem', 0.18);
  addCrate(B, -106, -6, 0.18, 0.85, '#91653a', 0.2);
  addCrate(B, -107.4, -5.2, 0.18, 0.6, '#b88952', 0.6);
  addBarrel(B, -60, -12, 0.18, '#2f6f8f');
  addBarrel(B, -59.2, -13.0, 0.18, '#b23a2b');
  addLamp(B, bb.ix0 + 1.2, front - 2.0, 0.3, 0.14, 1.0);
  addLamp(B, bb.ix1 - 1.2, front - 2.0, 2.7, 0.14, 1.0);
}

// ---------------------------------------------------------------------------
// Clock tower plaza
// ---------------------------------------------------------------------------
export function buildPlazaBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#b7ad9c', '#cfc7b8');
  const baseY = 0.17;
  // checker paving
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
    if ((i + j) % 2 === 0) B.world.addBox(bb.cx + i * 11, baseY, bb.cz + j * 11, 10.4, 0.025, 10.4, '#c5b9a3', { uv: 0.2 });
  }
  // Tower base + shaft
  const tx = 0, tz = -6;
  B.world.addBox(tx, baseY, tz, 11.5, 0.8, 11.5, '#c9bca6');
  B.world.addBox(tx, baseY + 0.8, tz, 9.6, 5.6, 9.6, '#d8c49a', { uv: 0.22 });
  B.world.addBox(tx, baseY + 6.4, tz, 8.2, 18.0, 8.2, '#e3d2ac', { uv: 0.22 });
  for (const y of [7.2, 12.2, 17.2, 22.2, 24.2]) B.world.addBox(tx, baseY + y, tz, 8.75, 0.36, 8.75, y === 24.2 ? '#b34a31' : '#c7a56c');
  // clock chamber
  B.world.addBox(tx, baseY + 24.4, tz, 8.9, 8.0, 8.9, '#b34a31', { uv: 0.22 });
  for (const [dx, dz] of [[-4.5, -4.5], [4.5, -4.5], [-4.5, 4.5], [4.5, 4.5]]) {
    B.world.addBox(tx + dx, baseY + 24.4, tz + dz, 1.1, 8.0, 1.1, '#e8d5a8', { uv: 0.22 });
  }
  B.world.addBox(tx, baseY + 32.4, tz, 10.4, 0.55, 10.4, '#d8c49a');
  B.world.addBox(tx, baseY + 32.95, tz, 8.8, 0.4, 8.8, '#b34a31');
  // chhatri pillars + dome
  for (const [dx, dz] of [[-3.6, -3.6], [3.6, -3.6], [-3.6, 3.6], [3.6, 3.6]]) B.world.addBox(tx + dx, baseY + 33.35, tz + dz, 0.55, 2.5, 0.55, '#e8d5a8');
  B.world.addBox(tx, baseY + 35.85, tz, 9.2, 0.4, 9.2, '#b34a31');
  B.world.addCylinder(tx, baseY + 36.25, tz, 3.2, 3.0, 0.5, 10, '#e8d5a8', { smooth: true });
  B.world.addSphere(tx, baseY + 37.2, tz, 2.9, 2.4, 2.9, '#e8d5a8', 10, 6);
  B.world.addCylinder(tx, baseY + 39.5, tz, 0.22, 0.14, 2.0, 6, '#e2b84d', { smooth: true });
  B.world.addSphere(tx, baseY + 41.7, tz, 0.42, 0.42, 0.42, '#f0c95c', 8, 5);
  // clock faces on all four sides
  const cy = baseY + 28.6;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    B.addSign({ kind: 'clock', x: tx + Math.sin(a) * 4.48, y: cy, z: tz + Math.cos(a) * 4.48, w: 5.6, h: 5.6, yaw: a });
  }
  B.colliders.push({ x: tx, z: tz, hw: 5.9, hd: 5.9, h: 42, kind: 'tower' });
  // garden beds with low hedges + fountain
  for (const [gx, gz] of [[-17, 16], [17, 16], [-17, -22], [17, -22]]) {
    B.world.addBox(gx, baseY, gz, 8.6, 0.42, 5.6, '#8e8576');
    B.world.addBox(gx, baseY + 0.42, gz, 8.0, 0.12, 5.0, '#5e7d45');
    for (let k = -1; k <= 1; k++) {
      B.world.addSphere(gx + k * 2.35, baseY + 0.82, gz + (k % 2 ? 0.9 : -0.8), 1.0, 0.6, 0.9, k % 2 ? '#4c7a35' : '#5f9141', 7, 4);
      B.world.addSphere(gx + k * 2.1 + 0.4, baseY + 1.15, gz + 0.9, 0.22, 0.18, 0.22, ['#f4a261', '#f28482', '#ffd166'][k + 1], 6, 4);
    }
  }
  // fountain
  const fx = 0, fz = 21;
  B.world.addCylinder(fx, baseY, fz, 4.5, 4.5, 0.55, 16, '#cfc2ab', { smooth: true });
  B.world.addCylinder(fx, baseY + 0.45, fz, 3.9, 3.9, 0.22, 16, '#3e8fa8', { smooth: true });
  B.world.addCylinder(fx, baseY + 0.55, fz, 0.55, 0.4, 1.8, 10, '#cfc2ab', { smooth: true });
  B.world.addCylinder(fx, baseY + 2.35, fz, 1.6, 1.4, 0.3, 12, '#cfc2ab', { smooth: true });
  B.world.addCylinder(fx, baseY + 2.65, fz, 1.25, 1.25, 0.1, 12, '#61b5c9', { smooth: true });
  B.world.addSphere(fx, baseY + 3.1, fz, 0.32, 0.5, 0.32, '#bfe6f0', 7, 4);
  B.colliders.push({ x: fx, z: fz, hw: 4.5, hd: 4.5, h: 2.5, kind: 'fountain' });
  // palms, lamps, benches, flag
  for (const [px, pz] of [[-24, 24], [24, 24], [-24, -24], [24, -24]]) {
    addTree(B, px, pz, 1.1, 'palm', baseY);
    addLamp(B, px * 0.88, pz * 0.88, Math.atan2(-px, -pz), baseY, 1.05);
  }
  addBench(B, -11, 21, Math.PI / 2, baseY); addBench(B, 11, 21, -Math.PI / 2, baseY);
  addBench(B, -11, 10, 0.2, baseY); addBench(B, 11, 10, -0.2, baseY);
  addFlag(B, -25, baseY, 12, 9.5);
  addTree(B, 24, 4, 1.2, 'banyan', baseY);
}

// ---------------------------------------------------------------------------
// Chandni Bazaar
// ---------------------------------------------------------------------------
export function buildBazaarBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  buildGenericBlock(B, bx, bz, 'market', rnd);
  // extra market stalls spilling onto the sidewalk
  addStall(B, bb.ix0 - 0.3, bb.cz - 24, -0.1, 0.17, '#f28482', 'cart');
  addStall(B, bb.ix0 - 0.3, bb.cz + 25, 0.15, 0.17, '#2a9d8f', 'tapri');
  addStall(B, bb.cx + 26, bb.iz0 - 0.4, 1.5, 0.17, '#ffb703', 'cart');
  addSignSafe(B, bb.ix0 + 0.18, 4.5, bb.cz - 7.5, 12.5, 2.3, -Math.PI / 2, 'चांदनी बाज़ार', 'CHANDNI BAZAAR · SAREES · SPICES · CHAI', '#7a1f2b', '#ffe9b0', '#ffd166');
  // hanging fairy lights across the inner lane
  for (const zz of [bb.cz - 12, bb.cz + 9]) {
    for (let i = 0; i < 10; i++) {
      const xx = bb.ix0 + 4 + (i / 9) * (bb.ix1 - bb.ix0 - 8);
      B.lit.addSphere(xx, 5.4 + Math.sin((i / 9) * Math.PI) * 0.7, zz, 0.11, 0.13, 0.11, ['#ffd166', '#ff8fa3', '#8ecae6', '#ffd166'][i % 4], 6, 4);
    }
  }
}

function addSignSafe(B, x, y, z, w, h, yaw, text, sub, bg, fg, accent) {
  B.addSign({ x, y, z, w, h, yaw, text, sub, bg, fg, accent });
}

// ---------------------------------------------------------------------------
// Civil Hospital
// ---------------------------------------------------------------------------
export function buildHospitalBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#b7b6ab', '#d1cec3');
  const baseY = 0.17;
  const bx0 = bb.ix0 + 9;
  addBuilding(B, { x: bx0, z: bb.cz, w: 18, d: 48, floors: 4, floorH: 3.5, style: 'office', color: '#efeae0', face: 'w', roofColor: '#c8c1b4', baseY, litProb: 0.58, rnd });
  // red cross on the roof, facing the road
  const topY = baseY + 4 * 3.5 + 0.3;
  B.world.addBox(bx0, topY, bb.cz, 0.22, 4.6, 1.45, '#d32f2f');
  B.world.addBox(bx0, topY + 1.6, bb.cz, 0.22, 1.45, 4.6, '#d32f2f');
  B.addSign({ x: bb.ix0 + 0.26, y: 5.45, z: bb.cz, w: 14, h: 2.2, yaw: -Math.PI / 2, text: 'सिविल अस्पताल', sub: 'CIVIL HOSPITAL · 24×7 EMERGENCY', bg: '#f7f4ed', fg: '#b3261e', accent: '#b3261e' });
  // entrance canopy
  B.world.addBox(bb.ix0 - 0.6, 3.4, bb.cz, 3.2, 0.2, 12, '#e3ddd1');
  for (const dz of [-5.2, 5.2]) B.world.addBox(bb.ix0 - 1.7, baseY, bb.cz + dz, 0.4, 3.25, 0.4, '#cfc8ba');
  // courtyard driveway
  B.world.addBox(bb.cx + 4, baseY, bb.cz - 2, 42, 0.04, 11, '#9c9c97');
  for (let i = 0; i < 7; i++) B.world.addBox(bb.cx - 14 + i * 6, baseY + 0.045, bb.cz - 2, 2.4, 0.01, 0.22, '#f1f0e8');
  addStaticVehicle(B, 'van', bb.cx + 4, baseY, bb.cz - 2, Math.PI / 2, '#f4f5f3', { stripe: '#d32f2f', bar: true });
  B.colliders.push({ x: bb.cx + 4, z: bb.cz - 2, hw: 2.5, hd: 1.3, h: 2.6, kind: 'vehicle' });
  for (const [tx, tz, sc] of [[bb.ix1 - 4, bb.iz0 + 6, 1.0], [bb.ix1 - 4, bb.iz1 - 6, 1.0], [bb.cx + 6, bb.iz1 - 5, 0.9], [bb.ix1 - 8, bb.cz + 16, 1.05]]) {
    addTree(B, tx, tz, sc, 'neem', baseY);
  }
  for (const pz of [bb.cz - 14, bb.cz + 14]) {
    addBench(B, bb.cx - 12, pz, Math.PI / 2, baseY);
    B.addSign && null;
  }
  addFlag(B, bb.cx - 5, baseY, bb.cz + 12, 7.5);
}

// ---------------------------------------------------------------------------
// Kotwali Police Station
// ---------------------------------------------------------------------------
export function buildPoliceBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#a9a896', '#c9c4b6');
  const baseY = 0.17;
  const x0 = bb.ix0 + 9, cz = bb.cz;
  addBuilding(B, { x: x0, z: cz, w: 18, d: 46, floors: 2, floorH: 4.0, style: 'office', color: '#ead3a6', face: 'w', roofColor: '#b05a3d', baseY, litProb: 0.55, rnd });
  // colonial veranda
  addPortico(B, bb.ix0 - 1.1, baseY, cz, 3.2, 43, 3.55, '#c9805e', '#f4e7ce');
  B.addSign({ x: bb.ix0 - 2.78, y: 5.25, z: cz, w: 16, h: 2.15, yaw: -Math.PI / 2, text: 'कोतवाली थाना', sub: 'VIKASPUR POLICE · DIAL 100', bg: '#14386e', fg: '#fff6dd', accent: '#ffd166' });
  // blue beacons
  for (const dz of [-15, 15]) {
    B.solid.addCylinder(bb.ix0 + 0.2, 9.35, cz + dz, 0.28, 0.24, 0.38, 8, '#2f7bff', { smooth: true });
    B.glow.addQuad([[bb.ix0 - 0.9, 9.0, cz + dz - 0.9], [bb.ix0 - 0.9, 9.0, cz + dz + 0.9], [bb.ix0 - 0.9, 10.8, cz + dz + 0.9], [bb.ix0 - 0.9, 10.8, cz + dz - 0.9]], '#6fb2ff', [[0, 0], [1, 0], [1, 1], [0, 1]]);
    B.world.addBox(bb.ix0 + 0.2, 9.2, cz + dz, 0.8, 0.16, 0.8, '#3a3f43');
  }
  addFlag(B, bb.cx - 2, baseY, bb.iz0 + 12, 9.0);
  addStaticVehicle(B, 'jeep', bb.cx + 8, baseY, cz - 12, 0.08, '#f1f3f4', { police: true, bar: true, roof: '#1d4b9b' });
  B.colliders.push({ x: bb.cx + 8, z: cz - 12, hw: 1.3, hd: 2.3, h: 2.2, kind: 'vehicle' });
  // barricades and notice board
  for (const bz0 of [-4, 4]) {
    const px = bb.ix0 + 3.0, pz = cz + 14 + bz0;
    B.solid.addBox(px, baseY, pz, 0.25, 1.1, 1.5, '#e9e4d8', { yaw: 0.3 });
    B.solid.addBox(px, baseY + 0.2, pz, 0.27, 0.24, 1.52, '#d4a017', { yaw: 0.3 });
  }
  for (const [tx, tz, sc] of [[bb.ix1 - 4, bb.iz0 + 6, 1.0], [bb.ix1 - 5, bb.iz1 - 6, 1.05], [bb.cx, bb.iz1 - 5, 0.9]]) addTree(B, tx, tz, sc, tz > cz ? 'gulmohar' : 'neem', baseY);
}

// ---------------------------------------------------------------------------
// Metro Cinema
// ---------------------------------------------------------------------------
export function buildCinemaBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#a39a90', '#c7bfb2');
  const baseY = 0.17, cx = bb.cx, front = bb.iz1;
  addBuilding(B, { x: cx, z: front - 10, w: 54, d: 20, floors: 3, floorH: 3.8, style: 'office', color: '#8b3048', face: 's', roofColor: '#d7b57a', baseY, litProb: 0.55, rnd });
  B.addSign({ x: cx, y: baseY + 8.5, z: front + 0.05, w: 25, h: 3.4, yaw: 0, text: 'मेट्रो सिनेमा', sub: 'METRO CINEMA · NOW SHOWING: KAALA SENA', bg: '#360819', fg: '#ffd166', accent: '#ffd166' });
  // marquee canopy with bulbs
  const cy = baseY + 3.3;
  B.world.addBox(cx, cy, front + 2.1, 26, 0.22, 5.2, '#e3c68b');
  B.world.addBox(cx, cy + 0.22, front + 4.55, 26, 0.36, 0.3, '#b98f4b');
  for (const dx of [-11.7, 11.7]) {
    B.world.addBox(cx + dx, baseY, front + 4.2, 0.45, 3.4, 0.45, '#d8bd87');
    B.colliders.push({ x: cx + dx, z: front + 4.2, hw: 0.32, hd: 0.32, h: 3.4, kind: 'pillar' });
  }
  for (let i = 0; i < 13; i++) B.lit.addSphere(cx - 12 + i * 2, cy - 0.05, front + 4.62, 0.15, 0.15, 0.12, '#ffe29a', 6, 4);
  // entrance doors and posters
  for (const dx of [-4.2, 0, 4.2]) {
    B.world.addBox(cx + dx, baseY, front + 0.05, 3.3, 2.85, 0.14, '#2d1b22');
    B.lit.addBox(cx + dx, baseY + 0.25, front + 0.1, 2.5, 2.2, 0.08, '#ffcf7a');
  }
  const posters = [['#f4a261', '#7a1f2b'], ['#2a9d8f', '#1d3557'], ['#e9c46a', '#6a040f'], ['#e76f51', '#22223b']];
  for (let i = 0; i < 4; i++) {
    const dx = i < 2 ? -18.2 + i * 3.6 : 14.6 + (i - 2) * 3.6;
    B.world.addBox(cx + dx, baseY + 1.2, front + 0.12, 3.0, 4.0, 0.12, '#1c1418');
    B.lit.addBox(cx + dx, baseY + 1.35, front + 0.2, 2.55, 3.7, 0.06, posters[i][0]);
    B.world.addBox(cx + dx, baseY + 3.05, front + 0.24, 2.55, 0.5, 0.05, posters[i][1]);
  }
  for (const [tx, tz, ty] of [[-22, 179, 'palm'], [22, 177, 'palm']]) addTree(B, cx + tx, tz, 1.0, ty, baseY);
  addLamp(B, bb.ix0 + 2, bb.iz0 + 2, 0, baseY, 1.0);
  addLamp(B, bb.ix1 - 2, bb.iz0 + 2, 0, baseY, 1.0);
}

// ---------------------------------------------------------------------------
// Hanuman Temple
// ---------------------------------------------------------------------------
export function buildTempleBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#c5b7a3', '#d6cabb');
  const baseY = 0.17, cx = bb.cx, cz = bb.cz;
  const py = baseY + 1.0;
  // marble plinth and steps
  B.world.addBox(cx, baseY, cz - 2, 44, 1.0, 34, '#e8dfd0', { uv: 0.22 });
  for (let i = 0; i < 4; i++) B.world.addBox(cx, baseY + (i / 4) * 1.0, bb.iz1 - 3.5 + i * 0.55, 15, 0.25, 2.2 - i * 0.45, '#ded4c2');
  B.colliders.push({ x: cx, z: cz - 2, hw: 22.2, hd: 17.2, h: 1.2, kind: 'platform' });
  // sanctum
  const sz = cz - 9;
  B.world.addBox(cx, py + 1.0, sz, 15, 0.9, 15, '#c9854e');
  B.world.addBox(cx, py + 1.9, sz, 13, 4.6, 13, '#f0d5a8', { uv: 0.22 });
  B.world.addBox(cx, py + 6.5, sz, 14.2, 0.5, 14.2, '#c9854e');
  // shikhara tiers
  const tiers = [[12.6, 3.2, '#d9783f'], [10.6, 3.0, '#e59555'], [8.6, 2.7, '#edac6b'], [6.6, 2.4, '#d9783f'], [4.6, 2.0, '#e59555']];
  let ty = py + 7.0;
  for (const [tw, th, tc] of tiers) {
    B.world.addBox(cx, ty, sz, tw, th, tw, tc, { uv: 0.22 });
    B.world.addBox(cx, ty + th - 0.18, sz, tw + 0.45, 0.3, tw + 0.45, '#f2d49a');
    ty += th;
  }
  B.world.addBox(cx, ty, sz, 4.2, 0.5, 4.2, '#e8c27e');
  B.world.addPyramid(cx, ty + 0.5, sz, 4.4, 3.0, 4.4, '#e7b34a', '#f6d27a');
  B.world.addCylinder(cx, ty + 3.5, sz, 0.32, 0.18, 1.2, 8, '#e7b34a', { smooth: true });
  B.world.addSphere(cx, ty + 4.95, sz, 0.48, 0.48, 0.48, '#f6cf5a', 8, 5);
  B.colliders.push({ x: cx, z: sz, hw: 6.7, hd: 6.7, h: 20, kind: 'temple' });
  // jagmohan porch with pillars
  const pz = cz + 5;
  for (const px of [-11, -4.6, 4.6, 11]) for (const qz of [pz - 4.5, pz + 1.4, pz + 7.2]) {
    B.world.addBox(cx + px, py, qz, 0.72, 5.8, 0.72, '#f2e2c3');
    B.world.addBox(cx + px, py + 0.35, qz, 0.96, 0.5, 0.96, '#d58a4a');
    B.world.addBox(cx + px, py + 5.25, qz, 0.9, 0.36, 0.9, '#d58a4a');
    B.colliders.push({ x: cx + px, z: qz, hw: 0.48, hd: 0.48, h: 6, kind: 'pillar' });
  }
  B.world.addBox(cx, py + 5.8, pz + 1.5, 26.5, 0.45, 14.5, '#e8c27e');
  B.world.addBox(cx, py + 6.25, pz + 1.5, 27.2, 0.3, 15.2, '#c56137');
  for (const dx of [-12.2, 12.2]) for (const dz of [-5.8, 5.8]) {
    B.world.addCylinder(cx + dx, py + 6.55, pz + 1.5 + dz, 1.05, 0.95, 0.8, 10, '#f0d5a8', { smooth: true });
    B.world.addSphere(cx + dx, py + 7.7, pz + 1.5 + dz, 0.95, 0.8, 0.95, '#e8c27e', 9, 5);
    B.world.addCylinder(cx + dx, py + 8.4, pz + 1.5 + dz, 0.12, 0.08, 0.7, 6, '#e7b34a');
  }
  // golden flag and bells
  addFlag(B, cx - 20, py, cz + 14, 11.5, '#ff9933', '#ffd166', '#e06a1b');
  B.addSign({ x: cx, y: py + 7.65, z: pz + 8.85, w: 12, h: 1.95, yaw: 0, text: 'श्री हनुमान मंदिर', sub: 'JAI SHRI RAM · EST. 1947', bg: '#c1440e', fg: '#fff3cf', accent: '#ffd166' });
  for (const dx of [-3.2, 0, 3.2]) {
    B.solid.addCylinder(cx + dx, py + 4.9, pz + 7.6, 0.22, 0.3, 0.55, 8, '#d8a63c', { smooth: true });
    B.solid.addSphere(cx + dx, py + 4.82, pz + 7.6, 0.1, 0.12, 0.1, '#6b4b20', 6, 4);
  }
  // diya glow at the entrance
  for (const dx of [-7, -3.5, 3.5, 7]) {
    B.solid.addCylinder(cx + dx, baseY + 1.0, bb.iz1 - 2.2, 0.26, 0.32, 0.2, 8, '#b06b2f', { smooth: true });
    B.lit.addSphere(cx + dx, baseY + 1.36, bb.iz1 - 2.2, 0.12, 0.2, 0.12, '#ffd27a', 6, 4);
  }
  for (const [tx, tz, sc] of [[bb.ix0 + 3, bb.iz0 + 4, 1.1], [bb.ix1 - 3, bb.iz0 + 4, 1.1], [bb.ix0 + 3, bb.iz1 - 4, 0.9], [bb.ix1 - 3, bb.iz1 - 4, 0.9]]) {
    addTree(B, tx, tz, sc, 'gulmohar', baseY);
  }
}

// ---------------------------------------------------------------------------
// Sharma Chai park
// ---------------------------------------------------------------------------
export function buildParkBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#6f9156', '#c7bfae');
  const baseY = 0.17, cx = bb.cx, cz = bb.cz;
  // paths
  B.world.addBox(cx, baseY, cz, bb.ix1 - bb.ix0 - 2, 0.035, 3.0, '#cdbf9e');
  B.world.addBox(cx, baseY, cz, 2.8, 0.035, bb.iz1 - bb.iz0 - 2, '#cdbf9e');
  // central roundabout with banyan
  B.world.addCylinder(cx + 1, baseY, cz - 4, 7.6, 7.6, 0.24, 16, '#d2c4a5', { smooth: true });
  B.world.addCylinder(cx + 1, baseY + 0.24, cz - 4, 6.4, 6.4, 0.06, 16, '#6e9448', { smooth: true });
  addTree(B, cx + 1, cz - 4, 1.25, 'banyan', baseY + 0.3);
  // trees & shrubs
  for (const [dx, dz, sc, ty] of [[-27, -22, 1.0, 'gulmohar'], [26, -23, 1.05, 'neem'], [-27, 23, 0.9, 'gulmohar'], [24, 22, 1.0, 'neem'], [-12, 27, 0.8, 'gulmohar'], [12, -27, 0.85, 'neem']]) {
    addTree(B, cx + dx, cz + dz, sc, ty, baseY);
  }
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, r = 13 + (i % 3) * 5;
    const fx = cx + Math.cos(a) * r * 1.35, fz = cz + Math.sin(a) * r * 0.72;
    if (Math.abs(fx - cx) < 3.5 || Math.abs(fz - cz) < 3.5) continue;
    B.world.addSphere(fx, baseY + 0.38, fz, 0.65, 0.42, 0.65, i % 2 ? '#4c7a35' : '#5f9141', 6, 4);
    B.world.addSphere(fx + 0.25, baseY + 0.72, fz - 0.1, 0.24, 0.2, 0.24, ['#f28482', '#ffd166', '#f4a261', '#e879f9'][i % 4], 6, 4);
  }
  // chai tapri (landmark)
  addStall(B, -158, 23, 0.15, baseY, '#b23a2b', 'tapri');
  B.addSign({ x: -158, y: 3.12, z: 23.35, w: 5.2, h: 1.35, yaw: 0, text: 'शर्मा जी की चाय', sub: 'SHARMA CHAI · CUTTING ₹10', bg: '#6e2418', fg: '#fff1cf', accent: '#ffd166' });
  for (const [lx, lz] of [[-170, 17], [-150, 17], [-184, 8], [-167, 18]]) addBench(B, lx, lz, rnd() * 1.4 - 0.7, baseY, '#7b5e3b');
  addLamp(B, bb.ix0 + 2, bb.iz0 + 2, 0.8, baseY, 0.95);
  addLamp(B, bb.ix1 - 2, bb.iz1 - 2, 3.9, baseY, 0.95);
  addCrate(B, -153.5, 25.3, baseY, 0.7, '#a8753f', 0.2);
}

// ---------------------------------------------------------------------------
// Shakti Mills factory
// ---------------------------------------------------------------------------
export function buildFactoryBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#8b8780', '#aba69d');
  const baseY = 0.17, cx = bb.cx, cz = bb.cz;
  // two brick sheds with corrugated gable roofs
  const sheds = [
    { x: cx - 12, z: cz - 14, w: 34, d: 26, h: 8.2 },
    { x: cx + 16, z: cz + 2, w: 28, d: 34, h: 7.0 },
  ];
  for (const s of sheds) {
    B.world.addBox(s.x, baseY, s.z, s.w, s.h, s.d, '#9c4f3a', { uv: 0.2 });
    B.world.addBox(s.x, baseY, s.z, s.w + 0.3, 0.8, s.d + 0.3, '#6f3b2e');
    B.world.addRoofGable(s.x, baseY + s.h, s.z, s.w, 3.1, s.d, '#737b80', s.w > s.d, 0.45);
    // tall industrial windows (some glowing warm)
    for (const side of ['s', 'n', 'e', 'w']) {
      const span = side === 's' || side === 'n' ? s.w : s.d;
      const n = Math.floor((span - 4) / 4.4);
      for (let i = 0; i < n; i++) {
        const along = -span / 2 + 3 + i * (span - 6) / Math.max(1, n - 1);
        const lit = (i + (side.charCodeAt(0) % 3)) % 3 === 0;
        addFactoryWindow(B, { x: s.x, z: s.z, w: s.w, d: s.d }, side, along, baseY + 2.1, 1.5, 3.5, lit ? '#ffcf7a' : '#24313a', lit);
      }
    }
    B.colliders.push({ x: s.x, z: s.z, hw: s.w / 2 + 0.1, hd: s.d / 2 + 0.1, h: s.h + 3, kind: 'factory' });
  }
  B.addSign({ x: sheds[0].x, y: baseY + 10.2, z: sheds[0].z + sheds[0].d / 2 + 0.45, w: 17, h: 2.5, yaw: 0, text: 'शक्ति मिल्स', sub: 'SHAKTI MILLS · SINCE 1962', bg: '#3f150e', fg: '#ffe2a8', accent: '#ffb703' });
  // tall striped chimney
  const chx = cx + 24, chz = cz - 20;
  let y = baseY;
  const seg = 6, segH = 5.9;
  B.world.addBox(chx, baseY, chz, 6.2, 2.6, 6.2, '#6d4035');
  B.colliders.push({ x: chx, z: chz, hw: 3.2, hd: 3.2, h: 36, kind: 'chimney' });
  y += 2.6;
  for (let i = 0; i < seg; i++) {
    const r0 = 2.45 - i * 0.16, r1 = 2.45 - (i + 1) * 0.16;
    B.world.addCylinder(chx, y, chz, r0, r1, segH, 12, i % 2 ? '#efe8dc' : '#b23a2b', { smooth: true });
    y += segH;
  }
  B.world.addCylinder(chx, y, chz, 1.55, 1.65, 0.7, 12, '#2e2e30', { smooth: true });
  addSmoke(B, chx, y + 0.8, chz, 1.3);
  // coal heap, crates, truck
  for (let i = 0; i < 5; i++) B.solid.addSphere(cx - 34 + i * 1.8, baseY + 0.45, cz - 24 + (i % 2) * 1.5, 1.5, 0.9 + (i % 2) * 0.3, 1.3, '#1e1f21', 7, 4);
  addStaticVehicle(B, 'truck', cx - 21, baseY, cz + 24, Math.PI / 2, '#e07a1f');
  B.colliders.push({ x: cx - 21, z: cz + 24, hw: 2.8, hd: 4.2, h: 3.2, kind: 'vehicle' });
  for (let i = 0; i < 4; i++) addCrate(B, cx + 12 + i * 1.5, cz + 26 - (i % 2) * 1.2, baseY, 1.0, '#a37545', 0.15 * i);
  addBarrel(B, cx + 20, cz + 25, baseY, '#c79a2d');
  addBarrel(B, cx + 21, cz + 26, baseY, '#b23a2b');
}

function addFactoryWindow(B, b, side, along, y, wAlong, h, col, lit) {
  const thick = 0.1, out = 0.03;
  const mb = lit ? 'lit' : 'world';
  if (side === 's') B[mb].addBox(b.x + along, y, b.z + b.d / 2 + out, wAlong, h, thick, col);
  else if (side === 'n') B[mb].addBox(b.x + along, y, b.z - b.d / 2 - out, wAlong, h, thick, col);
  else if (side === 'e') B[mb].addBox(b.x + b.w / 2 + out, y, b.z + along, thick, h, wAlong, col);
  else B[mb].addBox(b.x - b.w / 2 - out, y, b.z + along, thick, h, wAlong, col);
  // sill + lintel
  for (const yy of [y - 0.16, y + h]) {
    if (side === 's') B.world.addBox(b.x + along, yy, b.z + b.d / 2 + 0.1, wAlong + 0.35, 0.16, 0.25, '#d6cdbf');
    else if (side === 'n') B.world.addBox(b.x + along, yy, b.z - b.d / 2 - 0.1, wAlong + 0.35, 0.16, 0.25, '#d6cdbf');
    else if (side === 'e') B.world.addBox(b.x + b.w / 2 + 0.1, yy, b.z + along, 0.25, 0.16, wAlong + 0.35, '#d6cdbf');
    else B.world.addBox(b.x - b.w / 2 - 0.1, yy, b.z + along, 0.25, 0.16, wAlong + 0.35, '#d6cdbf');
  }
  // mullion
  if (side === 's') B.world.addBox(b.x + along, y, b.z + b.d / 2 + 0.08, 0.08, h, 0.08, '#3f464b');
  else if (side === 'n') B.world.addBox(b.x + along, y, b.z - b.d / 2 - 0.08, 0.08, h, 0.08, '#3f464b');
  else if (side === 'e') B.world.addBox(b.x + b.w / 2 + 0.08, y, b.z + along, 0.08, h, 0.08, '#3f464b');
  else B.world.addBox(b.x - b.w / 2 - 0.08, y, b.z + along, 0.08, h, 0.08, '#3f464b');
}

// ---------------------------------------------------------------------------
// Punjab Dhaba
// ---------------------------------------------------------------------------
export function buildDhabaBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#b2a181', '#c8beab');
  const fz = bb.iz1, baseY = 0.17;
  addBuilding(B, { x: 80, z: fz - 9.5, w: 34, d: 19, floors: 2, floorH: 3.6, style: 'market', color: '#e9a13b', face: 's', shops: true, shopSides: ['s'], bayW: 4.5, baseY, skipFrontF1: true, litProb: 0.62, rnd });
  B.addSign({ x: 80, y: baseY + 4.25, z: fz + 0.27, w: 15.5, h: 2.25, yaw: 0, text: 'पंजाब ढाबा', sub: 'PUNJAB DHABA · BUTTER CHICKEN & LASSI', bg: '#14532d', fg: '#fff7d6', accent: '#ffb703' });
  addBuilding(B, { x: bb.ix0 + 6.5, z: -96, w: 13, d: 34, floors: 2, style: 'market', color: '#dd8a6a', face: 'e', shops: true, shopSides: ['e'], rnd });
  addBuilding(B, { x: 92, z: bb.iz0 + 7, w: 42, d: 14, floors: 3, style: 'apartment', color: '#e8d5c4', face: 'n', rnd });
  // charpais (woven cots) in the courtyard
  for (const [px, pz, yaw] of [[105, -85, 0.2], [111, -85.5, 0.2], [106, -70, -0.1]]) {
    B.world.addBox(px, baseY + 0.32, pz, 2.1, 0.12, 1.0, '#b58b58', { yaw });
    B.world.addBox(px, baseY + 0.44, pz, 1.9, 0.035, 0.8, '#d9c39a', { yaw });
    for (const sx of [-0.85, 0.85]) for (const sz of [-0.38, 0.38]) {
      B.world.addBox(px + sx * Math.cos(yaw) + sz * Math.sin(yaw), baseY, pz - sx * Math.sin(yaw) + sz * Math.cos(yaw), 0.1, 0.34, 0.1, '#6e5235');
    }
    B.colliders.push({ x: px, z: pz, hw: 1.0, hd: 0.6, h: 0.6, kind: 'charpai' });
  }
  addStall(B, 108.5, -104, 0.3, baseY, '#1f7a4d', 'tapri');
  addTree(B, 114.5, -110, 1.05, 'neem', baseY);
  addTree(B, 113, -63, 0.9, 'gulmohar', baseY);
  addCrate(B, 62, -74.5, baseY, 0.75, '#a8753f', 0.1);
  addBarrel(B, 60.5, -75.5, baseY, '#b23a2b');
}

// ---------------------------------------------------------------------------
// Saraswati School
// ---------------------------------------------------------------------------
export function buildSchoolBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#a9a07e', '#c7bfae');
  const baseY = 0.17, cx = bb.cx;
  addBuilding(B, { x: cx + 2, z: bb.iz1 - 9, w: 56, d: 16, floors: 2, floorH: 3.7, style: 'office', color: '#edd9b0', face: 's', roofColor: '#b0503a', baseY, litProb: 0.45, rnd });
  B.addSign({ x: cx + 2, y: baseY + 6.85, z: bb.iz1 + 0.25, w: 22, h: 2.25, yaw: 0, text: 'सरस्वती विद्या मंदिर', sub: 'SARASWATI SCHOOL · CLASS I–XII', bg: '#1f4e79', fg: '#fff3cf', accent: '#ffd166' });
  // assembly ground, flag, benches, trees
  addFlag(B, cx - 16, baseY, bb.cz - 6, 8.5);
  for (const [dx, dz] of [[-8, 14], [0, 14], [8, 14], [-8, 2], [0, 2], [8, 2]]) addBench(B, cx + dx, bb.iz0 + dz, 0, baseY, '#8a6a44');
  addTree(B, bb.ix0 + 5, bb.iz0 + 5, 1.05, 'neem', baseY);
  addTree(B, bb.ix1 - 5, bb.iz0 + 5, 1.05, 'gulmohar', baseY);
  addTree(B, bb.ix1 - 5, bb.iz1 - 22, 0.95, 'neem', baseY);
  B.world.addBox(cx, baseY, bb.iz0 + 9, 28, 0.04, 8, '#b7aa8d');
}

// ---------------------------------------------------------------------------
// Hotel Grand Maharaja
// ---------------------------------------------------------------------------
export function buildHotelBlock(B, bx, bz, rnd) {
  const bb = blockBounds(bx, bz);
  addSlab(B, bb, '#a49d90', '#c9c2b5');
  const baseY = 0.17, cx = bb.cx, fz = bb.iz1;
  addBuilding(B, { x: cx, z: fz - 9, w: 46, d: 18, floors: 6, floorH: 3.3, style: 'apartment', color: '#f0d9a8', face: 's', roofColor: '#a14a32', baseY, litProb: 0.56, rnd });
  B.addSign({ x: cx, y: baseY + 4.65, z: fz + 0.3, w: 18, h: 2.0, yaw: 0, text: 'होटल ग्रैंड महाराजा', sub: 'HOTEL GRAND MAHARAJA · ★★★★', bg: '#3b1f14', fg: '#ffd97a', accent: '#ffd97a' });
  // grand entrance canopy
  B.world.addBox(cx, baseY + 3.3, fz + 1.7, 21, 0.28, 3.8, '#7a2e1e');
  B.world.addBox(cx, baseY + 3.58, fz + 3.45, 21, 0.35, 0.22, '#e2b84d');
  for (const dx of [-9.6, 9.6]) {
    B.world.addBox(cx + dx, baseY, fz + 3.3, 0.42, 3.3, 0.42, '#e2c68e');
    B.colliders.push({ x: cx + dx, z: fz + 3.3, hw: 0.3, hd: 0.3, h: 3.4, kind: 'pillar' });
  }
  // central fountain
  B.world.addCylinder(cx, baseY, bb.cz - 10, 4.0, 4.0, 0.5, 14, '#cabfae', { smooth: true });
  B.world.addCylinder(cx, baseY + 0.42, bb.cz - 10, 3.4, 3.4, 0.16, 14, '#3e8fa8', { smooth: true });
  B.colliders.push({ x: cx, z: bb.cz - 10, hw: 4.0, hd: 4.0, h: 1, kind: 'fountain' });
  for (const [dx, dz] of [[-18, 4], [18, 4]]) addTree(B, cx + dx, bb.cz + dz, 1.05, 'palm', baseY);
  addStaticVehicle(B, 'suv', cx - 12, baseY, bb.cz + 7, Math.PI / 2, '#1b1e22');
  B.colliders.push({ x: cx - 12, z: bb.cz + 7, hw: 2.4, hd: 1.4, h: 2, kind: 'vehicle' });
}

export function buildCitySpecial(B, bx, bz, type, rnd) {
  switch (type) {
    case 'devstore': return buildDevStoreBlock(B, bx, bz, rnd);
    case 'garage': return buildGarageBlock(B, bx, bz, rnd);
    case 'plaza': return buildPlazaBlock(B, bx, bz, rnd);
    case 'bazaar': return buildBazaarBlock(B, bx, bz, rnd);
    case 'hospital': return buildHospitalBlock(B, bx, bz, rnd);
    case 'police': return buildPoliceBlock(B, bx, bz, rnd);
    case 'cinema': return buildCinemaBlock(B, bx, bz, rnd);
    case 'temple': return buildTempleBlock(B, bx, bz, rnd);
    case 'park': return buildParkBlock(B, bx, bz, rnd);
    case 'factory': return buildFactoryBlock(B, bx, bz, rnd);
    case 'dhaba': return buildDhabaBlock(B, bx, bz, rnd);
    case 'school': return buildSchoolBlock(B, bx, bz, rnd);
    case 'hotel': return buildHotelBlock(B, bx, bz, rnd);
    case 'apartments': return buildGenericBlock(B, bx, bz, 'apartments', rnd);
    case 'tech': return buildGenericBlock(B, bx, bz, 'office', rnd);
    default: return buildGenericBlock(B, bx, bz, type, rnd);
  }
}
