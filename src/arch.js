// Building system, street props and generic city blocks.
// Everything is merged into per-chunk geometry so the city renders in few draw calls.
import { shade, mix, jitterColor } from './meshbuilder.js';
import { blockBounds, getTerrainHeight, makeRng, hashStr } from './geo.js';

export const PALETTE = [
  '#e0a458', '#c96b4b', '#dd8a6a', '#e6c67a', '#8fb7b0', '#c7d0d9', '#ead9bd',
  '#bb7a5a', '#d9b56f', '#9bb28a', '#d78f9d', '#b7a6cb', '#e9c46a', '#7fb3c8',
  '#d4a373', '#f0d9b5', '#e8b4b8', '#7fae9d', '#f2cc8f', '#cf8b62',
];
export const BRIGHT = ['#f4a261', '#e76f51', '#2a9d8f', '#e9c46a', '#f28482', '#84a59d', '#ffb703', '#fb8500', '#8ecae6', '#ff6b6b', '#06d6a0'];
export const PASTELS = ['#f4e1c1', '#e8d5c4', '#cfe1d8', '#f2d0d0', '#d9e4f5', '#f6e7b4', '#e7d6f0', '#d5e8d4', '#f5d9b8', '#e3e7ea'];
export const AWNINGS = ['#c0392b', '#1f7a8c', '#e67e22', '#2a9d8f', '#8e44ad', '#d4a017', '#e84393', '#2d6a4f', '#e76f51'];
const SHUTTERS = ['#455a64', '#546e7a', '#6d4c41', '#37474f', '#795548', '#3e6b78'];
const SIGN_BGS = ['#b3261e', '#155e75', '#1f6f43', '#6d28d9', '#a16207', '#9d174d', '#1e3a8a'];
const SHOP_COLS = ['#f4a261', '#e76f51', '#2a9d8f', '#e9c46a', '#f28482', '#84a59d', '#ffb703', '#fb8500', '#8ecae6', '#e84393'];

export function addSlab(B, bb, innerCol = '#a89f8d', slabCol = '#c4bcab') {
  B.world.addBox(bb.cx, 0, bb.cz, bb.x1 - bb.x0, 0.14, bb.z1 - bb.z0, slabCol, { uv: 0.18 });
  B.world.addBox((bb.ix0 + bb.ix1) / 2, 0.14, (bb.iz0 + bb.iz1) / 2, bb.ix1 - bb.ix0, 0.035, bb.iz1 - bb.iz0, innerCol, { uv: 0.2 });
}

// Place a box on one facade of a building. `out` is the centre offset from the wall plane.
export function sideBox(B, b, side, along, y, wAlong, h, thick, out, col, mb = 'world', opts = {}) {
  const x = b.x + along, z = b.z + along;
  if (side === 's') B[mb].addBox(x, y, b.z + b.d / 2 + out, wAlong, h, thick, col, opts);
  else if (side === 'n') B[mb].addBox(x, y, b.z - b.d / 2 - out, wAlong, h, thick, col, opts);
  else if (side === 'e') B[mb].addBox(b.x + b.w / 2 + out, y, z, thick, h, wAlong, col, opts);
  else B[mb].addBox(b.x - b.w / 2 - out, y, z, thick, h, wAlong, col, opts);
}

export function addDoor(B, b, side, along, y, col = '#4a2f22', w = 1.35, h = 2.35) {
  sideBox(B, b, side, along, y, w, h, 0.12, 0.05, '#e6dccb');
  sideBox(B, b, side, along, y, w - 0.22, h - 0.16, 0.14, 0.065, col);
  sideBox(B, b, side, along + w * 0.26, y + h * 0.45, 0.07, 0.07, 0.08, 0.15, '#e2b84d');
}

export function addWindow(B, b, side, along, yc, ww, wh, rnd, litProb = 0.42, style = 'apartment') {
  const isLit = rnd() < litProb;
  if (isLit) {
    const lc = rnd.pick(['#ffd58c', '#ffc46b', '#ffe2ad', '#ffb85c', '#fff0c8']);
    sideBox(B, b, side, along, yc - wh / 2, ww, wh, 0.09, 0.025, lc, 'lit');
  } else {
    sideBox(B, b, side, along, yc - wh / 2, ww, wh, 0.09, 0.025, rnd.pick(['#22303c', '#1d2a35', '#2b3a46', '#26313a']));
  }
  // sill
  sideBox(B, b, side, along, yc - wh / 2 - 0.13, ww + 0.32, 0.13, 0.3, 0.1, '#eadfcd');
  if (style === 'house' || style === 'haveli') {
    const sc = style === 'haveli' ? '#3f7f7a' : '#5a3d2b';
    const open = rnd() < 0.5;
    const sw = ww * 0.26;
    sideBox(B, b, side, along - ww / 2 - sw / 2, yc - wh / 2, sw, wh, 0.08, 0.075, sc);
    sideBox(B, b, side, along + ww / 2 + sw / 2, yc - wh / 2, sw, open ? wh * 0.45 : wh, 0.08, 0.075, sc);
  } else if (style !== 'office' && rnd() < 0.72) {
    // chajja (sunshade)
    sideBox(B, b, side, along, yc + wh / 2 + 0.2, ww + 0.5, 0.1, 0.5, 0.25, '#e4d7c2');
  }
}

function addBalcony(B, b, side, along, yFloor, width, rnd, color) {
  const railCol = rnd.pick(['#2f3640', '#e8e2d6', '#5b6770', '#7a4b35']);
  sideBox(B, b, side, along, yFloor, width, 0.14, 1.25, 0.62, '#d9d0c1');
  // top rail
  sideBox(B, b, side, along, yFloor + 0.95, width, 0.07, 0.07, 1.22, railCol);
  // bars
  const n = Math.max(4, Math.floor(width / 0.42));
  for (let i = 0; i <= n; i++) {
    const a = along - width / 2 + (i / n) * width;
    sideBox(B, b, side, a, yFloor + 0.14, 0.055, 0.82, 0.055, 1.22, railCol);
  }
  // side rails
  const d = b.d / 2 + 1.22;
  if (side === 's' || side === 'n') {
    const z = side === 's' ? b.z + d : b.z - d;
    for (const s of [-1, 1]) {
      B.world.addBox(b.x + along + s * width / 2, yFloor + 0.95, b.z + (side === 's' ? 0.62 : -0.62), 0.055, 0.07, 1.2, railCol);
      B.world.addBox(b.x + along + s * width / 2, yFloor + 0.14, b.z + (side === 's' ? 0.62 : -0.62), 0.055, 0.82, 0.055, railCol);
    }
  } else {
    for (const s of [-1, 1]) {
      B.world.addBox(b.x + (side === 'e' ? 0.62 : -0.62), yFloor + 0.95, b.z + along + s * width / 2, 1.2, 0.07, 0.055, railCol);
      B.world.addBox(b.x + (side === 'e' ? 0.62 : -0.62), yFloor + 0.14, b.z + along + s * width / 2, 0.055, 0.82, 0.055, railCol);
    }
  }
}

function addShopFront(B, b, side, rnd, bayW, awningOverride, skipRibs = false) {
  const span = side === 's' || side === 'n' ? b.w : b.d;
  const bays = Math.max(1, Math.min(4, Math.floor((span - 1.8) / bayW)));
  const bw = (span - 1.8) / bays;
  const y0 = b.baseY + 0.18;
  for (let i = 0; i < bays; i++) {
    const along = -span / 2 + 0.9 + bw * (i + 0.5);
    const sw = bw - 0.62;
    const sh = Math.min(2.55, b.floorH - 0.55);
    const shutterCol = rnd.pick(SHUTTERS);
    sideBox(B, b, side, along, y0, sw + 0.28, sh + 0.22, 0.14, 0.06, '#3a2f29');
    sideBox(B, b, side, along, y0 + 0.08, sw, sh, 0.12, 0.09, shutterCol);
    if (!skipRibs) {
      for (let k = 1; k < 6; k++) sideBox(B, b, side, along, y0 + 0.08 + (k / 6) * sh, sw, 0.05, 0.04, 0.16, shade(shutterCol, 0.72));
    }
    // striped awning
    const ac = awningOverride || rnd.pick(AWNINGS);
    const ay = b.baseY + sh + 0.5;
    const out = 0.86;
    sideBox(B, b, side, along, ay, bw - 0.18, 0.12, 1.65, out, ac);
    sideBox(B, b, side, along - (bw - 0.18) / 4, ay - 0.02, (bw - 0.18) / 2, 0.14, 1.67, out, mix(ac, '#fff3d6', 0.35));
    sideBox(B, b, side, along + (bw - 0.18) / 4, ay - 0.02, (bw - 0.18) / 2, 0.14, 1.67, out, mix(ac, '#fff3d6', 0.35));
    // front valance
    sideBox(B, b, side, along, ay - 0.26, bw - 0.18, 0.28, 0.07, out + 0.8, ac);
    // sign band
    const sc = rnd.pick(SIGN_BGS);
    sideBox(B, b, side, along, ay + 0.32, bw - 0.4, 0.62, 0.12, 0.1, sc);
    sideBox(B, b, side, along, ay + 0.44, (bw - 0.4) * 0.62, 0.22, 0.06, 0.18, '#ffe6a3');
  }
}

function splitRow(rnd, a, b, minW, maxW) {
  const len = b - a, gap = 1.1;
  const avg = (minW + maxW) / 2;
  let n = Math.max(1, Math.round((len + gap) / (avg + gap)));
  n = Math.min(n, Math.floor((len + gap) / (minW + gap)) || 1);
  const total = len - gap * (n - 1);
  const weights = Array.from({ length: n }, () => 0.75 + rnd() * 0.5);
  const sw = weights.reduce((x, y) => x + y, 0);
  const out = [];
  let cur = a;
  for (let i = 0; i < n; i++) {
    const w = (total * weights[i]) / sw;
    out.push({ a: cur, b: cur + w, c: cur + w / 2, w });
    cur += w + gap;
  }
  return out;
}

// Main building factory. All buildings are axis-aligned, footprint (x,z,w,d).
export function addBuilding(B, o) {
  const rnd = o.rnd || makeRng(hashStr(o.key || `${o.x},${o.z}`));
  const style = o.style || 'apartment';
  const color = o.color || rnd.pick(PALETTE);
  const baseY = o.baseY ?? 0.17;
  const floorH = o.floorH || (style === 'office' ? 3.55 : style === 'house' ? 3.05 : style === 'market' ? 3.25 : 3.15);
  const floors = Math.max(1, o.floors || 3);
  const b = { x: o.x, z: o.z, w: o.w, d: o.d, color, baseY, floorH, style };
  const topWall = baseY + floors * floorH;
  const roofs = o.roof || (style === 'house' ? 'gable' : 'flat');
  const shops = o.shops === true ? (o.shopSides || [o.face || 's']) : (o.shopSides || []);
  const litProb = o.litProb ?? (style === 'office' ? 0.5 : 0.4);

  // Walls + plinth
  B.world.addBox(b.x, baseY, b.z, b.w, floors * floorH, b.d, color, { uv: 0.22 });
  B.world.addBox(b.x, baseY, b.z, b.w + 0.16, 0.55, b.d + 0.16, shade(color, 0.72), { uv: 0.22 });
  // floor bands
  if (style !== 'house' && floors > 1) {
    for (let f = 1; f < floors; f++) {
      const y = baseY + f * floorH - 0.08;
      B.world.addBox(b.x, y, b.z, b.w + 0.12, 0.16, b.d + 0.12, shade(color, 0.84), { top: false });
    }
  }

  // Roof
  let roofTop = topWall;
  if (roofs === 'gable') {
    const rh = o.roofH || (1.7 + rnd() * 0.7);
    const alongX = b.w > b.d;
    const rc = o.roofColor || rnd.pick(['#a5482f', '#8d3b2a', '#b25b3c', '#7d6b61', '#9c5a3c', '#6f7b82']);
    B.world.addBox(b.x, topWall, b.z, b.w + 0.5, 0.2, b.d + 0.5, shade(color, 0.8));
    B.world.addRoofGable(b.x, topWall + 0.2, b.z, b.w, rh, b.d, rc, alongX, 0.55);
    roofTop = topWall + 0.2 + rh * 0.5;
    if (rnd() < 0.45) {
      // rooftop water tank on a small platform near the ridge edge
      const tx = b.x + b.w * 0.22 * (rnd() < 0.5 ? 1 : -1), tz = b.z + (alongX ? 0 : b.d * 0.16);
      addTank(B, tx, roofTop - 0.2, tz + (alongX ? b.d * 0.16 : 0), 0.6, 1.15, '#23272a');
    }
  } else {
    const rc = o.roofColor || rnd.pick(['#b9b1a4', '#a8a29a', '#c2b8a8', '#9e9b95', shade(color, 0.82)]);
    B.world.addBox(b.x, topWall, b.z, b.w + 0.55, 0.24, b.d + 0.55, rc, { uv: 0.2 });
    // parapet
    const ph = 0.58, pt = 0.34, py = topWall + 0.24;
    B.world.addBox(b.x, py, b.z + b.d / 2 + 0.11, b.w + 0.55, ph, pt, shade(rc, 0.86));
    B.world.addBox(b.x, py, b.z - b.d / 2 - 0.11, b.w + 0.55, ph, pt, shade(rc, 0.86));
    B.world.addBox(b.x + b.w / 2 + 0.11, py, b.z, pt, ph, b.d + 0.55, shade(rc, 0.86));
    B.world.addBox(b.x - b.w / 2 - 0.11, py, b.z, pt, ph, b.d + 0.55, shade(rc, 0.86));
    roofTop = py;
    // stair room, tank, antenna
    const hasRoom = rnd() < 0.78;
    const sx = b.x + (rnd() < 0.5 ? -1 : 1) * b.w * (0.18 + rnd() * 0.1);
    const sz = b.z + (rnd() < 0.5 ? -1 : 1) * b.d * (0.16 + rnd() * 0.08);
    if (hasRoom) {
      const rw = 2.8 + rnd() * 1.8, rd = 2.4 + rnd() * 1.4, rh = 2.1 + rnd() * 0.5;
      B.world.addBox(sx, py, sz, rw, rh, rd, shade(color, 0.92), { uv: 0.25 });
      B.world.addBox(sx, py + rh, sz, rw + 0.25, 0.14, rd + 0.25, rc);
      B.world.addBox(sx, py, sz + rd / 2 + 0.03, 0.8, 1.85, 0.07, '#4a362b');
    }
    const tx = b.x - (sx - b.x) * 1.25, tz = b.z - (sz - b.z) * 1.1;
    if (rnd() < 0.8) addTank(B, tx, py, tz, 0.58 + rnd() * 0.18, 1.25 + rnd() * 0.25, rnd.pick(['#1f2326', '#2a2e33', '#3d4247', '#b9bfc4']));
    if (rnd() < 0.35) {
      B.world.addCylinder(tx + 1.6, py, tz - 1.2, 0.035, 0.03, 3.2, 5, '#3a3d40');
      B.world.addBox(tx + 1.6, py + 2.2, tz - 1.2, 1.2, 0.05, 0.05, '#3a3d40');
    }
    if (o.billboard) {
      // Rooftop hoarding frame (text comes from dedicated sign planes on landmarks)
      B.world.addBox(b.x, py, b.z - b.d * 0.3, b.w * 0.55, 2.7, 0.2, '#2d3740');
    }
  }

  // Windows on all four sides
  const sides = ['s', 'n', 'e', 'w'];
  for (const side of sides) {
    const zSide = side === 's' || side === 'n';
    const span = zSide ? b.w : b.d;
    const front = side === o.face;
    const isShop = shops.includes(side);
    let ww, wh, spacing, margin = 1.9;
    if (style === 'office') { ww = 1.55; wh = 1.45; spacing = 2.25; margin = 1.7; }
    else if (style === 'house') { ww = 1.05; wh = 1.25; spacing = 2.9; margin = 1.7; }
    else if (style === 'market') { ww = 1.25; wh = 1.35; spacing = 2.75; margin = 1.8; }
    else if (style === 'haveli') { ww = 1.2; wh = 1.55; spacing = 3.1; margin = 2.1; }
    else { ww = 1.1; wh = 1.4; spacing = 3.0; margin = 2.1; }
    const count = Math.max(1, Math.floor((span - margin * 2) / spacing));
    const step = count > 1 ? (span - margin * 2 - ww) / (count - 1) : 0;
    for (let f = 0; f < floors; f++) {
      const yc = baseY + f * floorH + (f === 0 ? 1.55 : 1.55);
      let balconyDone = false;
      for (let i = 0; i < count; i++) {
        const along = count === 1 ? 0 : -span / 2 + margin + ww / 2 + i * step;
        if (f === 0 && isShop) continue;
        if (f === 0 && front && !isShop) {
          // door in the middle, windows elsewhere
          if (Math.abs(along) < Math.max(1.2, span / count * 0.45) && floors >= 1) continue;
        }
        if (f === 0 && style !== 'office' && Math.abs(along) < 0.9 && front && style === 'house') continue;
        if (o.skipFrontF1 && front && f === 1) continue;
        addWindow(B, b, side, along, yc, ww, wh, rnd, f === 0 && style !== 'office' ? litProb * 0.65 : litProb, style);
      }
      // Entrances / balconies
      if (f === 0) {
        if (isShop) {
          addShopFront(B, b, side, rnd, o.bayW || 3.9);
        } else if (front && style !== 'office') {
          addDoor(B, b, side, o.doorOffset ?? (rnd() < 0.5 ? -0.8 : 0.8), baseY + 0.06, rnd.pick(['#4a2f22', '#2f5d62', '#5c3a28', '#3d4d3a']), 1.35, 2.35);
          sideBox(B, b, side, o.doorOffset ?? 0, baseY + 2.62, 2.3, 0.12, 0.75, 0.32, shade(color, 0.8));
        } else if (front && style === 'office') {
          sideBox(B, b, side, 0, baseY, Math.min(5.5, span * 0.35), 2.7, 0.16, 0.06, '#1f2c38');
          sideBox(B, b, side, 0, baseY + 2.7, Math.min(6.2, span * 0.4), 0.18, 1.1, 0.52, '#c9c2b6');
        }
      }
      if (f >= 1 && style !== 'office' && style !== 'house' && style !== 'haveli' && front && !balconyDone && o.balconies !== false) {
        if (rnd() < 0.78) {
          const balW = Math.min(span - 4.5, 4.2 + rnd() * 1.3);
          addBalcony(B, b, side, 0, baseY + f * floorH + 0.12, balW, rnd, color);
          balconyDone = true;
        }
      }
    }
  }

  // Optional haveli chhatri / jharokha details
  if (style === 'haveli' && roofs === 'flat') {
    const cx = b.x + b.w * 0.28 * (rnd() < 0.5 ? 1 : -1), cz = b.z + b.d * 0.18;
    B.world.addBox(cx, roofTop, cz, 2.6, 1.6, 2.6, shade(color, 0.9));
    B.world.addPyramid(cx, roofTop + 1.6, cz, 3.2, 1.5, 3.2, rnd.pick(['#c75b39', '#b34a31', '#d1864a']));
  }

  if (!o.noCollider) {
    B.colliders.push({ x: b.x, z: b.z, hw: b.w / 2 + 0.08, hd: b.d / 2 + 0.08, h: topWall - baseY, kind: 'building' });
  }
  return b;
}

export function addTank(B, x, y, z, r, h, col = '#22262a') {
  B.world.addBox(x, y, z, r * 1.7, 0.55, r * 1.7, '#6d675f');
  B.world.addCylinder(x, y + 0.55, z, r, r, h, 10, col, { smooth: true });
  B.world.addCylinder(x, y + 0.55 + h, z, r * 0.35, r * 0.42, 0.14, 8, shade(col, 1.15));
}

// ---------------------------------------------------------------------------
// Street furniture and vegetation
// ---------------------------------------------------------------------------
export function addTree(B, x, z, scale = 1, type = 'neem', baseY = null) {
  const y = baseY ?? getTerrainHeight(x, z);
  const rnd = makeRng(Math.floor(x * 73 + z * 131) >>> 0);
  const trunkH = (type === 'banyan' ? 3.4 : type === 'palm' ? 5.4 : 2.5) * scale;
  const trunkCol = rnd.pick(['#5a4030', '#654735', '#4d3828']);
  B.world.addCylinder(x, y, z, 0.26 * scale, 0.17 * scale, trunkH, 7, trunkCol, { smooth: true });
  if (type === 'palm') {
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      B.world.addBox(x + Math.sin(a) * 1.35 * scale, y + trunkH - 0.25, z + Math.cos(a) * 1.35 * scale, 2.9 * scale, 0.14 * scale, 0.55 * scale, i % 2 ? '#4c7a39' : '#5d8c43', { yaw: a, roll: 0.0, pitch: -0.24 });
    }
    B.world.addSphere(x, y + trunkH, z, 0.42 * scale, 0.35 * scale, 0.42 * scale, '#6b8f3f', 6, 4);
  } else if (type === 'banyan') {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      B.world.addCylinder(x + Math.cos(a) * 1.3 * scale, y, z + Math.sin(a) * 1.3 * scale, 0.09 * scale, 0.07 * scale, trunkH * 0.82, 5, '#4a3324');
    }
    const cc = ['#3f6b2e', '#4d7a35', '#365f29', '#58853b'];
    B.world.addFoliage(x, y + trunkH + 1.5 * scale, z, 3.3 * scale, 2.2 * scale, 3.3 * scale, cc[0], rnd, 8, 5);
    B.world.addSphere(x - 2.2 * scale, y + trunkH + 0.8 * scale, z + 0.5, 2.0 * scale, 1.5 * scale, 2.0 * scale, cc[2], 7, 4);
    B.world.addSphere(x + 2.1 * scale, y + trunkH + 0.6 * scale, z - 0.6, 2.2 * scale, 1.6 * scale, 2.2 * scale, cc[3], 7, 4);
  } else {
    // fork branches
    B.world.addBox(x - 0.35 * scale, y + trunkH - 0.5, z, 0.16 * scale, 1.3 * scale, 0.16 * scale, trunkCol, { roll: 0.5 });
    B.world.addBox(x + 0.35 * scale, y + trunkH - 0.5, z, 0.16 * scale, 1.3 * scale, 0.16 * scale, trunkCol, { roll: -0.5 });
    const bloom = type === 'gulmohar';
    const greens = bloom ? ['#d95d2b', '#e5712f', '#c94c25', '#4f7c35'] : ['#3f7030', '#4d8138', '#356228', '#5b9043'];
    const c0 = rnd.pick(greens.slice(0, 3));
    B.world.addFoliage(x, y + trunkH + 1.15 * scale, z, 2.05 * scale, 1.65 * scale, 2.05 * scale, c0, rnd, 7, 5);
    if (bloom) {
      for (let i = 0; i < 3; i++) {
        const a = rnd() * 6.28, r = (0.5 + rnd() * 0.7) * scale;
        B.world.addSphere(x + Math.cos(a) * r, y + trunkH + (1.0 + rnd() * 0.6) * scale, z + Math.sin(a) * r, 0.72 * scale, 0.6 * scale, 0.72 * scale, rnd.pick(['#f08a3c', '#e6602c', '#f4a24b']), 6, 4);
      }
    } else if (rnd() < 0.35) {
      B.world.addSphere(x + 0.7 * scale, y + trunkH + 0.5 * scale, z - 0.5 * scale, 0.8 * scale, 0.65 * scale, 0.8 * scale, '#6c9a45', 6, 4);
    }
  }
  if (!B.noTreeColliders) B.colliders.push({ x, z, hw: 0.32 * scale, hd: 0.32 * scale, h: trunkH, kind: 'tree' });
}

export function addLamp(B, x, z, rotY = 0, baseY = 0.14, scale = 1) {
  const poleCol = '#3b4348';
  B.world.addBox(x, baseY, z, 0.32, 0.45, 0.32, '#5a5d5e');
  B.world.addCylinder(x, baseY + 0.4, z, 0.11 * scale, 0.075 * scale, 6.3 * scale, 7, poleCol, { smooth: true });
  const ax = Math.sin(rotY) * 0.85, az = Math.cos(rotY) * 0.85;
  B.world.addBox(x + ax, baseY + 6.55 * scale, z + az, 0.09, 0.09, 1.7 * scale, poleCol, { yaw: rotY });
  const lx = x + Math.sin(rotY) * 1.6, lz = z + Math.cos(rotY) * 1.6;
  B.world.addBox(lx, baseY + 6.45 * scale, lz, 0.34, 0.2, 0.72, '#2f3437', { yaw: rotY });
  B.lit.addBox(lx, baseY + 6.36 * scale, lz, 0.26, 0.08, 0.52, '#ffe7ad', { yaw: rotY });
  // cross-shaped additive halo (visible from every direction, cheap)
  const gy = baseY + 6.25 * scale, s = 1.55 * scale;
  B.glow.addQuad([[lx - s, gy - s, lz], [lx + s, gy - s, lz], [lx + s, gy + s, lz], [lx - s, gy + s, lz]], '#ffe0a0', [[0, 0], [1, 0], [1, 1], [0, 1]]);
  B.glow.addQuad([[lx, gy - s, lz + s], [lx, gy - s, lz - s], [lx, gy + s, lz - s], [lx, gy + s, lz + s]], '#ffe0a0', [[0, 0], [1, 0], [1, 1], [0, 1]]);
  B.colliders.push({ x, z, hw: 0.22, hd: 0.22, h: 6, kind: 'pole' });
}

export function addStall(B, x, z, yaw = 0, baseY = 0.15, color = '#e76f51', kind = 'cart') {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  // local -> world helper (for yaw only)
  const P = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
  if (kind === 'cart') {
    B.solid.addBox(x, baseY + 0.62, z, 1.9, 0.14, 1.05, '#8a5a34', { yaw });
    B.solid.addBox(x, baseY + 0.76, z, 1.6, 0.48, 0.9, '#b57a45', { yaw });
    for (const [wx, wz] of [[-0.78, 0.56], [0.78, 0.56]]) {
      const [px, pz] = P(wx, wz);
      B.world.addCylinder(px, baseY + 0.06, pz, 0.34, 0.34, 0.12, 9, '#2a2a2a', { smooth: true, angle: 0 });
    }
    for (const [px, pz] of [[-0.85, -0.48], [0.85, -0.48]]) {
      const [qx, qz] = P(px, pz);
      B.world.addBox(qx, baseY + 0.6, qz, 0.07, 1.25, 0.07, '#5b4632');
    }
    // striped canopy
    const [cx, cz] = P(0, 0);
    B.world.addBox(cx, baseY + 1.9, cz, 2.25, 0.1, 1.55, color, { yaw });
    const [cx2, cz2] = P(0.56, 0);
    B.world.addBox(cx2, baseY + 1.92, cz2, 1.1, 0.11, 1.57, '#fff1d0', { yaw });
    // produce trays
    for (let i = -1; i <= 1; i++) {
      const [qx, qz] = P(i * 0.52, 0);
      B.world.addBox(qx, baseY + 1.25, qz, 0.4, 0.12, 0.62, '#d8b47a', { yaw });
      B.world.addSphere(qx, baseY + 1.46, qz, 0.18, 0.13, 0.25, ['#e63946', '#f4a261', '#ffd166', '#8ab17d'][i + 1], 6, 4);
    }
    B.colliders.push({ x, z, hw: 1.1, hd: 0.8, h: 2.2, kind: 'stall' });
  } else {
    // chai tapri with kettle and steam
    B.solid.addBox(x, baseY, z, 2.3, 0.86, 1.2, '#7a5234', { yaw });
    B.world.addBox(x, baseY + 0.86, z, 2.45, 0.08, 1.3, '#3d3a38', { yaw });
    const [cx, cz] = P(0, 0.1);
    B.world.addBox(cx, baseY + 2.05, cz, 2.7, 0.1, 1.75, color, { yaw });
    const [cx2, cz2] = P(0.68, 0.1);
    B.world.addBox(cx2, baseY + 2.07, cz2, 1.33, 0.11, 1.77, '#fff1d0', { yaw });
    for (const lx of [-1.15, 1.15]) for (const lz of [-0.72, 0.82]) {
      const [px, pz] = P(lx, lz);
      B.world.addBox(px, baseY, pz, 0.08, 2.05, 0.08, '#5b4632');
    }
    const [kx, kz] = P(-0.25, 0.15);
    B.solid.addCylinder(kx, baseY + 0.96, kz, 0.18, 0.14, 0.26, 8, '#c0c4c7', { smooth: true });
    B.world.addBox(kx + 0.2, baseY + 1.08, kz, 0.25, 0.05, 0.05, '#9aa0a4');
    for (let i = 0; i < 3; i++) {
      const [gx, gz] = P(0.35 + i * 0.22, 0.15);
      B.solid.addCylinder(gx, baseY + 0.96, gz, 0.055, 0.065, 0.15, 6, '#d9c7a3', { smooth: true });
    }
    B.colliders.push({ x, z, hw: 1.35, hd: 0.95, h: 2.2, kind: 'stall' });
  }
}

export function addBench(B, x, z, yaw = 0, baseY = 0.17, col = '#7b5e3b') {
  B.world.addBox(x, baseY + 0.4, z, 1.8, 0.1, 0.5, col, { yaw });
  B.world.addBox(x, baseY + 0.65, z - 0.22, 1.8, 0.55, 0.09, shade(col, 0.9), { yaw, top: true });
  for (const s of [-0.72, 0.72]) {
    B.world.addBox(x + s * Math.cos(yaw), baseY, z - s * Math.sin(yaw), 0.1, 0.45, 0.48, '#3e3a36', { yaw });
  }
  B.colliders.push({ x, z, hw: 0.95, hd: 0.4, h: 1.2, kind: 'bench' });
}

export function addCrate(B, x, z, y = 0.17, s = 0.8, col = '#9b6b3d', yaw = 0) {
  B.solid.addBox(x, y, z, s, s, s, col, { yaw });
  B.world.addBox(x, y + s * 0.42, z, s + 0.04, 0.07, s + 0.04, shade(col, 0.72), { yaw });
  B.world.addBox(x, y + s * 0.82, z, s + 0.04, 0.07, s + 0.04, shade(col, 0.72), { yaw });
}

export function addBarrel(B, x, z, y = 0.17, col = '#2f6f8f', s = 1) {
  B.solid.addCylinder(x, y, z, 0.32 * s, 0.32 * s, 0.9 * s, 10, col, { smooth: true });
  B.world.addCylinder(x, y + 0.25 * s, z, 0.335 * s, 0.335 * s, 0.07 * s, 10, shade(col, 0.65), { smooth: true });
  B.world.addCylinder(x, y + 0.6 * s, z, 0.335 * s, 0.335 * s, 0.07 * s, 10, shade(col, 0.65), { smooth: true });
}

export function addTyreStack(B, x, z, y = 0.17, n = 3) {
  for (let i = 0; i < n; i++) {
    B.solid.addCylinder(x + (i % 2) * 0.06, y + i * 0.25, z, 0.42, 0.42, 0.24, 10, '#1f2123', { smooth: true });
    B.world.addCylinder(x + (i % 2) * 0.06, y + i * 0.25 + 0.24, z, 0.22, 0.22, 0.02, 8, '#4a4c4e');
  }
}

export function addFlag(B, x, y, z, h = 8, colTop = '#ff9933', mid = '#ffffff', bot = '#138808', poleCol = '#d7d9db') {
  B.world.addCylinder(x, y, z, 0.08, 0.055, h, 6, poleCol, { smooth: true });
  B.world.addSphere(x, y + h + 0.1, z, 0.13, 0.13, 0.13, '#e2b84d', 6, 4);
  const fy = y + h - 0.25, fw = 2.25, fh = 0.48;
  // waving flag made of 4 x 3 segments
  for (let i = 0; i < 4; i++) {
    const xa = x + 0.09 + (i / 4) * fw, xb = x + 0.09 + ((i + 1) / 4) * fw;
    const wob = Math.sin(i * 1.6) * 0.14;
    for (let k = 0; k < 3; k++) {
      const col = k === 0 ? colTop : k === 1 ? mid : bot;
      const ya = fy - k * fh, yb = fy - (k + 1) * fh;
      B.world.addQuad([[xa, yb, z + wob], [xb, yb + 0.06, z - wob], [xb, ya + 0.06, z - wob], [xa, ya, z + wob]], col);
      B.world.addQuad([[xb, yb + 0.06, z - wob], [xa, yb, z + wob], [xa, ya, z + wob], [xb, ya + 0.06, z - wob]], col);
    }
    if (i === 1) B.solid.addCylinder(x + 0.09 + fw * 0.375, fy - fh * 1.5 - 0.02, z + 0.03, 0.14, 0.14, 0.04, 10, '#1a3d8f');
  }
}

function fillRow(B, rnd, bb, spec, def) {
  // spec: {side, a, b, edgeDepth?}
  const side = spec.side;
  const zSide = side === 's' || side === 'n';
  const span = spec.b - spec.a;
  const parts = splitRow(rnd, spec.a, spec.b, def.minW, def.maxW);
  for (const p of parts) {
    const floors = rnd.int(def.floors[0], def.floors[1]);
    const fh = rnd.range(0.82, 1.2);
    const depth = def.depth * fh;
    let x, z;
    if (side === 's') { x = p.c; z = bb.iz1 - depth / 2; }
    else if (side === 'n') { x = p.c; z = bb.iz0 + depth / 2; }
    else if (side === 'e') { x = bb.ix1 - depth / 2; z = p.c; }
    else { x = bb.ix0 + depth / 2; z = p.c; }
    const color = rnd.pick(def.palette);
    addBuilding(B, {
      x, z, w: zSide ? p.w : depth, d: zSide ? depth : p.w,
      floors, style: def.style, color, face: side, rnd,
      floorH: def.floorH, shops: def.shops, shopSides: def.shops ? [side] : [],
      roof: def.roof, roofH: def.roofH, balconies: def.balconies,
      bayW: def.bayW, litProb: def.litProb, skipFrontF1: false,
    });
  }
}

export function buildGenericBlock(B, bx, bz, type, rnd) {
  const bb = blockBounds(bx, bz);
  const palette = PALETTE, bright = BRIGHT, pastel = PASTELS;
  let def;
  if (type === 'residential') {
    def = { style: 'apartment', floors: [3, 5], depth: 11.5, minW: 17, maxW: 24, palette: pastel, shops: false, balconies: true, floorH: 3.15 };
    addSlab(B, bb, rnd.pick(['#8d9a72', '#a3a17f', '#99a17f', '#a8a187']));
  } else if (type === 'apartments') {
    def = { style: 'apartment', floors: [5, 8], depth: 13, minW: 19, maxW: 26, palette: ['#e8d5c4', '#f4e1c1', '#cfe1d8', '#f2d0d0', '#d9e4f5', '#f6e7b4', '#f0c9a0', '#d9d2c7'], shops: false, balconies: true, floorH: 3.1 };
    addSlab(B, bb, '#859b6d');
  } else if (type === 'market') {
    def = { style: 'market', floors: [1, 3], depth: 11, minW: 12, maxW: 17, palette: bright.concat(palette.slice(0, 8)), shops: true, balconies: false, roof: rnd.chance(0.2) ? 'gable' : 'flat', floorH: 3.3, bayW: 3.5 };
    addSlab(B, bb, '#b3a184', '#c8beac');
  } else if (type === 'houses') {
    def = { style: 'house', floors: [1, 2], depth: 9.2, minW: 11, maxW: 15, palette: ['#f4a261', '#e76f51', '#e9c46a', '#8ecae6', '#a8dadc', '#f1e3c8', '#f4a6a6', '#b7d3a8', '#d7bde2', '#f6e7b4'], shops: false, balconies: false, floorH: 3.0 };
    addSlab(B, bb, rnd.pick(['#98a373', '#a7a17e', '#b0a27f']));
  } else if (type === 'office') {
    def = { style: 'office', floors: [4, 8], depth: 13, minW: 19, maxW: 27, palette: ['#d7dde2', '#ece7dc', '#c8d3da', '#e4d6c3', '#bcc7ce', '#d8c4aa', '#eae2d0'], shops: false, balconies: false, floorH: 3.55, litProb: 0.52 };
    addSlab(B, bb, '#9b9992', '#bdb8ad');
  } else {
    def = { style: 'market', floors: [1, 3], depth: 11, minW: 13, maxW: 18, palette: bright.concat(palette.slice(0, 8)), shops: true, balconies: false, floorH: 3.3 };
    addSlab(B, bb, '#b3a184');
  }
  const depth = def.depth;
  const gap = 2.4;
  const zW0 = bb.iz0 + depth + gap, zW1 = bb.iz1 - depth - gap;
  const xW0 = bb.ix0 + depth + gap, xW1 = bb.ix1 - depth - gap;
  fillRow(B, rnd, bb, { side: 's', a: bb.ix0, b: bb.ix1 }, def);
  fillRow(B, rnd, bb, { side: 'n', a: bb.ix0, b: bb.ix1 }, def);
  if (zW1 - zW0 > def.minW + 2) {
    fillRow(B, rnd, bb, { side: 'e', a: zW0, b: zW1 }, { ...def, minW: Math.min(def.minW, 11), maxW: Math.max(def.maxW * 0.9, 16) });
    fillRow(B, rnd, bb, { side: 'w', a: zW0, b: zW1 }, { ...def, minW: Math.min(def.minW, 11), maxW: Math.max(def.maxW * 0.9, 16) });
  }
  // courtyard
  const cx = bb.cx, cz = bb.cz;
  const courtW = Math.max(4, (xW1 - xW0) - 4), courtD = Math.max(4, (zW1 - zW0) - 4);
  if (type === 'market') {
    for (let i = 0; i < 3; i++) {
      const a = rnd() * Math.PI * 2, r = rnd.range(0.15, 0.4);
      addStall(B, cx + Math.cos(a) * courtW * r, cz + Math.sin(a) * courtD * r, rnd() * 3.14, 0.18, rnd.pick(bright), rnd.chance(0.5) ? 'cart' : 'tapri');
    }
    addTree(B, cx + rnd.range(-courtW * 0.3, courtW * 0.3), cz + rnd.range(-courtD * 0.3, courtD * 0.3), rnd.range(0.8, 1.05), rnd.chance(0.4) ? 'gulmohar' : 'neem', 0.18);
  } else if (type === 'houses') {
    for (let i = 0; i < 2; i++) addTree(B, cx + rnd.range(-courtW * 0.35, courtW * 0.35), cz + rnd.range(-courtD * 0.35, courtD * 0.35), rnd.range(0.85, 1.2), rnd.pick(['neem', 'gulmohar', 'banyan']), 0.18);
    // courtyard Chabutra / tulsi planter
    addCrate(B, cx + rnd.range(-2, 2), cz + rnd.range(-2, 2), 0.18, 0.9, '#c9b290');
  } else {
    const n = type === 'apartments' ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const ox = (i - (n - 1) / 2) * Math.min(5.5, courtW / n);
      addTree(B, cx + ox + rnd.range(-0.7, 0.7), cz + rnd.range(-courtD * 0.22, courtD * 0.22), rnd.range(0.85, 1.15), rnd.pick(['neem', 'gulmohar', 'neem']), 0.18);
    }
    if (rnd.chance(0.5)) addBench(B, cx + rnd.range(-2, 2), cz + courtD * 0.28, rnd() * 0.6 - 0.3, 0.18, '#7b5e3b');
  }
  // Street lights on the sidewalks (one on each road-facing side)
  addLamp(B, bb.x0 + 1.2, bb.z0 + 1.2, Math.PI / 4, 0.14, 0.95);
  addLamp(B, bb.x1 - 1.2, bb.z1 - 1.2, Math.PI * 1.25, 0.14, 0.95);
}
