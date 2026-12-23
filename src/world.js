// Chunked open-world streaming: terrain, roads, city blocks, landmarks and countryside.
// Each 256 m chunk is merged into a handful of meshes (one per shared material).
import { pc } from './pc.js';
import { MeshBuilder, shade, mix } from './meshbuilder.js';
import { createSignMaterial, createTextTexture } from './materials.js';
import {
  WORLD, ROAD_STRIPS, ROAD_COORDS, getTerrainHeight, terrainColorAt, hash2, makeRng, hashStr,
  blockTypeAt, SPECIAL_BLOCKS, getBlockAt, inIndustrial, groundYAt, distToRoad,
} from './geo.js';
import { buildGenericBlock } from './arch.js';
import { buildCitySpecial } from './cityblocks.js';
import { buildFarm, buildVillage, buildWarehouse, buildIndustrialChunk, buildRuralChunk } from './country.js';
import { VEHICLE_SPECS } from './vehiclemodels.js';
import { blockSlabBounds } from './geo.js';

const RAD = Math.PI / 180;
const CHUNK = WORLD.chunk;
const ORIGIN = WORLD.origin;

// Chunks with hand-authored landmark content. Farm / village / warehouse payloads
// are positioned in world coordinates by the country builders. Each payload is owned by
// the chunk that contains its centre; neighbouring landmark chunks stay free of procedural
// clutter (see inSpecialArea in country.js) so nothing overlaps.
const SPECIAL_CHUNKS = {
  '16,20': ['clear'],            // western half of Rampur village (built with chunk 17,20)
  '17,20': ['farm', 'village'],  // Balwant Singh's farm + Rampur village
  '22,19': ['warehouse'],        // Kaala Sena warehouse
};

function chunkOf(x, z) {
  return [Math.floor((x - ORIGIN) / CHUNK), Math.floor((z - ORIGIN) / CHUNK)];
}

// Precompute which chunk owns each city block (by block centre).
const BLOCK_OWNERS = (() => {
  const map = new Map();
  for (let bx = 0; bx < 7; bx++) {
    for (let bz = 0; bz < 7; bz++) {
      const bb = blockSlabBounds(bx, bz);
      const [gx, gz] = chunkOf(bb.cx, bb.cz);
      const key = gx + ',' + gz;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push([bx, bz]);
    }
  }
  return map;
})();

// ---------------------------------------------------------------------------
// Road geometry
// ---------------------------------------------------------------------------
function addSurfaceQuad(mb, x0, x1, z0, z1, y, col, uvScale = 0.25) {
  if (x1 - x0 < 0.01 || z1 - z0 < 0.01) return;
  const u0 = x0 * uvScale, u1 = x1 * uvScale, v0 = z0 * uvScale, v1 = z1 * uvScale;
  mb.addQuad(
    [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]],
    col,
    [[u0, v1], [u1, v1], [u1, v0], [u0, v0]],
  );
}

function subtractRanges(a, b, skips) {
  let segs = [[a, b]];
  for (const [s0, s1] of skips || []) {
    const next = [];
    for (const [x, y] of segs) {
      if (s1 <= x || s0 >= y) { next.push([x, y]); continue; }
      if (x < s0) next.push([x, s0]);
      if (y > s1) next.push([s1, y]);
    }
    segs = next;
  }
  return segs;
}

function addRoadStrip(B, s, x0, x1, z0, z1) {
  const alongMin = s.axis === 'x' ? x0 : z0;
  const alongMax = s.axis === 'x' ? x1 : z1;
  const perpMin = s.axis === 'x' ? z0 : x0;
  const perpMax = s.axis === 'x' ? z1 : x1;
  const p0 = Math.max(s.c - s.half, perpMin);
  const p1 = Math.min(s.c + s.half, perpMax);
  if (p1 <= p0) return;
  const baseY = 0.032 + (s.idx % 20) * 0.00032;
  const tint = s.kind === 'city' ? '#f1f1f4' : s.kind === 'highway' ? '#e4e4e8'
    : s.kind === 'village' || s.kind === 'rural' ? '#e7dfd0' : '#dcdcde';

  for (const [a, b] of subtractRanges(s.a, s.b, s.skip)) {
    const aa = Math.max(a, alongMin), bb = Math.min(b, alongMax);
    if (bb - aa < 0.05) continue;
    const road = (lo, hi, y, col) => {
      if (s.axis === 'x') addSurfaceQuad(B.road, aa, bb, lo, hi, y, col);
      else addSurfaceQuad(B.road, lo, hi, aa, bb, y, col);
    };
    // shoulder / dirt verge for non-city roads
    if (s.kind !== 'city') {
      const sh = 1.35;
      if (s.c - s.half - sh < perpMax && s.c + s.half + sh > perpMin) {
        const lo = Math.max(s.c - s.half - sh, perpMin), hi = Math.min(s.c - s.half, perpMax);
        if (hi > lo) s.axis === 'x' ? addSurfaceQuad(B.world, aa, bb, lo, hi, 0.018, '#b7a98e', 0.3) : addSurfaceQuad(B.world, lo, hi, aa, bb, 0.018, '#b7a98e', 0.3);
        const lo2 = Math.max(s.c + s.half, perpMin), hi2 = Math.min(s.c + s.half + sh, perpMax);
        if (hi2 > lo2) s.axis === 'x' ? addSurfaceQuad(B.world, aa, bb, lo2, hi2, 0.018, '#b7a98e', 0.3) : addSurfaceQuad(B.world, lo2, hi2, aa, bb, 0.018, '#b7a98e', 0.3);
      }
    }
    road(p0, p1, baseY, tint);
    // edge lines
    const lw = 0.14;
    const edgeOff = s.half - 0.42;
    for (const sgn of [-1, 1]) {
      const el = s.c + sgn * edgeOff;
      const lo = Math.max(el - lw / 2, perpMin), hi = Math.min(el + lw / 2, perpMax);
      if (hi > lo) road(lo, hi, baseY + 0.012, s.kind === 'rural' ? '#e3d8be' : '#efeee8');
    }
    // lane markings
    if (s.lane && p0 <= s.c && s.c <= p1) {
      const col = s.kind === 'highway' ? '#f0c84a' : s.kind === 'village' || s.kind === 'rural' ? '#efe4c8' : '#f2f0e8';
      const dash = s.kind === 'highway' ? 4.2 : 2.8;
      const gap = s.kind === 'highway' ? 5.0 : 4.4;
      const step = dash + gap;
      const start = Math.ceil(aa / step) * step;
      for (let t = start; t < bb; t += step) {
        const da = Math.max(t, aa), db = Math.min(t + dash, bb);
        if (db - da < 0.2) continue;
        const lo = s.c - 0.085, hi = s.c + 0.085;
        if (s.axis === 'x') addSurfaceQuad(B.road, da, db, lo, hi, baseY + 0.013, col);
        else addSurfaceQuad(B.road, lo, hi, da, db, baseY + 0.013, col);
      }
    }
  }
}

function buildRoads(B, x0, z0) {
  const x1 = x0 + CHUNK, z1 = z0 + CHUNK;
  for (const s of ROAD_STRIPS) {
    const alongA = s.axis === 'x' ? x0 : z0, alongB = s.axis === 'x' ? x1 : z1;
    if (s.b < alongA || s.a > alongB) continue;
    const perpA = s.axis === 'x' ? z0 : x0, perpB = s.axis === 'x' ? z1 : x1;
    if (s.c + s.half + 2 < perpA || s.c - s.half - 2 > perpB) continue;
    addRoadStrip(B, s, x0, x1, z0, z1);
  }
}

// ---------------------------------------------------------------------------
// Terrain mesh (smooth-shaded, vertex-coloured)
// ---------------------------------------------------------------------------
const TN = 16;

function buildTerrain(B, x0, z0, gx, gz) {
  const step = CHUNK / TN;
  const row = TN + 1;
  const hs = new Float32Array(row * row);
  const cols = new Array(row * row);
  for (let iz = 0; iz <= TN; iz++) {
    for (let ix = 0; ix <= TN; ix++) {
      const x = x0 + ix * step, z = z0 + iz * step;
      const h = getTerrainHeight(x, z);
      hs[iz * row + ix] = h;
      const c = terrainColorAt(x, z, h);
      const jitter = 0.94 + hash2(gx * 19 + ix, gz * 23 + iz, 5) * 0.12;
      cols[iz * row + ix] = [c[0] * jitter, c[1] * jitter, c[2] * jitter];
    }
  }
  const mb = B.terrain;
  const base = mb.n;
  for (let iz = 0; iz <= TN; iz++) {
    for (let ix = 0; ix <= TN; ix++) {
      const i = iz * row + ix;
      const x = x0 + ix * step, z = z0 + iz * step, y = hs[i];
      const hl = hs[iz * row + Math.max(0, ix - 1)], hr = hs[iz * row + Math.min(TN, ix + 1)];
      const hd = hs[Math.max(0, iz - 1) * row + ix], hu = hs[Math.min(TN, iz + 1) * row + ix];
      let nx = hl - hr, ny = 2 * step, nz = hd - hu;
      const l = Math.hypot(nx, ny, nz) || 1;
      nx /= l; ny /= l; nz /= l;
      const c = cols[i];
      mb._v(x, y, z, nx, ny, nz, x * 0.07, z * 0.07, [c[0], c[1], c[2]]);
    }
  }
  for (let iz = 0; iz < TN; iz++) {
    for (let ix = 0; ix < TN; ix++) {
      const a = base + iz * row + ix;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      mb._tri(a, c, b);
      mb._tri(b, c, d);
    }
  }
}

// ---------------------------------------------------------------------------
// Chunk content
// ---------------------------------------------------------------------------
function createBuilderSet() {
  return {
    world: new MeshBuilder(),
    road: new MeshBuilder(),
    terrain: new MeshBuilder(),
    solid: new MeshBuilder(),
    lit: new MeshBuilder(),
    glow: new MeshBuilder(),
    beam: new MeshBuilder(),
    colliders: [],
    signs: [],
    smokes: [],
    addSign(o) { this.signs.push(o); },
    addSmoke(x, y, z, scale = 1) { this.smokes.push({ x, y, z, scale }); },
  };
}

function populateChunk(B, gx, gz) {
  const key = gx + ',' + gz;
  const x0 = ORIGIN + gx * CHUNK, z0 = ORIGIN + gz * CHUNK;
  const cx = x0 + CHUNK / 2, cz = z0 + CHUNK / 2;

  buildTerrain(B, x0, z0, gx, gz);
  buildRoads(B, x0, z0);

  // City blocks assigned to this chunk (by block centre).
  const blocks = BLOCK_OWNERS.get(key);
  if (blocks) {
    for (const [bx, bz] of blocks) {
      const type = blockTypeAt(bx, bz);
      const rnd = makeRng(hashStr('block:' + bx + ',' + bz));
      if (SPECIAL_BLOCKS[bx + ',' + bz]) buildCitySpecial(B, bx, bz, type, rnd);
      else buildGenericBlock(B, bx, bz, type, rnd);
    }
  }

  const special = SPECIAL_CHUNKS[key];
  if (special) {
    for (const item of special) {
      if (item === 'farm') buildFarm(B, -520, 160, makeRng(hashStr('farm')));
      else if (item === 'village') buildVillage(B, -820, 132, makeRng(hashStr('village')));
      else if (item === 'warehouse') buildWarehouse(B, 538, -190, makeRng(hashStr('warehouse')));
      // 'clear' chunks only carry terrain and roads.
    }
  } else {
    const cityPad = x0 < 380 && x0 + CHUNK > -380 && z0 < 380 && z0 + CHUNK > -380;
    if (!cityPad) {
      if (inIndustrial(cx, cz)) {
        buildIndustrialChunk(B, cx, cz, makeRng(hashStr('ind:' + key)), x0, z0);
      } else {
        buildRuralChunk(B, cx, cz, makeRng(hashStr('rural:' + key)), x0, z0);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// World / chunk streamer
// ---------------------------------------------------------------------------
export class World {
  constructor(app, mats) {
    this.app = app;
    this.gd = app.graphicsDevice;
    this.mats = mats;
    this.chunks = new Map();
    this.radius = 2;
    this.signMaterials = new Map();
    this.smokes = [];
    this.colliderSeq = 0;
    this.cellSize = 16;
    this.colliderCells = new Map();
    this._queryStamp = 0;
    this._scratch = [];
    this._clockMat = null;
    this.stats = { built: 0, disposed: 0, lastMs: 0 };
  }

  setRadius(r) {
    this.radius = Math.max(1, Math.round(r));
  }

  buildChunk(gx, gz) {
    const key = gx + ',' + gz;
    if (this.chunks.has(key)) return this.chunks.get(key);
    const t0 = performance.now();
    const B = createBuilderSet();
    populateChunk(B, gx, gz);

    const root = new pc.Entity('chunk_' + key);
    const meshes = [];
    const signMeshes = [];
    const layers = [
      ['terrain', this.mats.terrain],
      ['road', this.mats.road],
      ['world', this.mats.world],
      ['solid', this.mats.solid],
      ['lit', this.mats.lit],
      ['glow', this.mats.glow],
      ['beam', this.mats.beam],
    ];
    for (const [name, material] of layers) {
      const mb = B[name];
      if (mb.empty) continue;
      const mesh = mb.build(this.gd);
      const mi = new pc.MeshInstance(mesh, material);
      const e = new pc.Entity(name);
      e.addComponent('render', { meshInstances: [mi], castShadows: false, receiveShadows: false });
      root.addChild(e);
      meshes.push(mesh);
    }

    for (const s of B.signs) {
      const { entity, mesh } = this._makeSign(s);
      root.addChild(entity);
      signMeshes.push(mesh);
    }
    const smokeEnts = [];
    for (const sm of B.smokes) {
      const { entity, mesh } = this._makeSmoke(sm);
      root.addChild(entity);
      signMeshes.push(mesh);
      smokeEnts.push({ entity, x: sm.x, y: sm.y, z: sm.z, phase: (sm.x + sm.z) * 0.37 });
    }

    this.app.root.addChild(root);
    this.smokes.push(...smokeEnts);
    const chunk = { key, gx, gz, root, meshes, signMeshes, colliders: B.colliders, cells: new Set(), smokeEnts };
    this.chunks.set(key, chunk);
    this._registerColliders(chunk);
    this.stats.built++;
    this.stats.lastMs = performance.now() - t0;
    return chunk;
  }

  _registerColliders(chunk) {
    const cs = this.cellSize;
    for (const c of chunk.colliders) {
      c._id = ++this.colliderSeq;
      c._stamp = 0;
      const xa = Math.floor((c.x - c.hw) / cs), xb = Math.floor((c.x + c.hw) / cs);
      const za = Math.floor((c.z - c.hd) / cs), zb = Math.floor((c.z + c.hd) / cs);
      for (let ix = xa; ix <= xb; ix++) {
        for (let iz = za; iz <= zb; iz++) {
          const ck = ix + ',' + iz;
          chunk.cells.add(ck);
          let arr = this.colliderCells.get(ck);
          if (!arr) { arr = []; this.colliderCells.set(ck, arr); }
          arr.push({ c, key: chunk.key });
        }
      }
    }
  }

  _unregisterColliders(chunk) {
    for (const ck of chunk.cells) {
      const arr = this.colliderCells.get(ck);
      if (!arr) continue;
      const next = arr.filter(it => it.key !== chunk.key);
      if (next.length) this.colliderCells.set(ck, next);
      else this.colliderCells.delete(ck);
    }
    chunk.cells.clear();
  }

  disposeChunk(key) {
    const ch = this.chunks.get(key);
    if (!ch) return;
    this._unregisterColliders(ch);
    ch.root.destroy();
    for (const m of ch.meshes) m.destroy();
    for (const m of ch.signMeshes) m.destroy();
    // remove smoke references
    if (ch.smokeEnts.length) {
      this.smokes = this.smokes.filter(s => !ch.smokeEnts.includes(s));
    }
    this.chunks.delete(key);
    this.stats.disposed++;
  }

  _signMaterial(s) {
    if (s.kind === 'clock') return this._clockMaterial();
    const key = [s.text, s.sub, s.bg, s.fg, s.accent, s.width].join('|');
    let m = this.signMaterials.get(key);
    if (!m) {
      m = createSignMaterial(this.gd, s.text, s.sub, { bg: s.bg, fg: s.fg, accent: s.accent, width: s.width || 512, height: s.height || 160 });
      this.signMaterials.set(key, m);
    }
    return m;
  }

  _clockMaterial() {
    if (this._clockMat) return this._clockMat;
    const tex = createTextTexture(this.gd, (g, w, h) => {
      g.fillStyle = '#f6efdd'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#7a2e1e'; g.lineWidth = 16; g.strokeRect(8, 8, w - 16, h - 16);
      g.fillStyle = '#b34a31'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.44, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f6efdd'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.39, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#3a2a20';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        g.lineWidth = i % 3 === 0 ? 10 : 5;
        g.beginPath();
        g.moveTo(w / 2 + Math.sin(a) * w * 0.30, h / 2 - Math.cos(a) * h * 0.30);
        g.lineTo(w / 2 + Math.sin(a) * w * 0.36, h / 2 - Math.cos(a) * h * 0.36);
        g.stroke();
      }
      g.lineCap = 'round'; g.strokeStyle = '#241a14';
      g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 - w * 0.14, h / 2 - h * 0.16); g.stroke();
      g.lineWidth = 8; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + w * 0.24, h / 2 - h * 0.05); g.stroke();
      g.fillStyle = '#b34a31'; g.beginPath(); g.arc(w / 2, h / 2, 12, 0, Math.PI * 2); g.fill();
    }, 256, 256);
    const m = new pc.StandardMaterial();
    m.diffuse = new pc.Color(0.35, 0.35, 0.35);
    m.diffuseMap = tex;
    m.emissive = new pc.Color(1, 0.9, 0.7);
    m.emissiveMap = tex;
    m.emissiveIntensity = 0.38;
    m.useMetalness = true; m.metalness = 0.05; m.gloss = 0.3;
    m.update();
    this._clockMat = m;
    return m;
  }

  _makeSign(s) {
    const w = s.w || 6, h = s.h || 2;
    const builder = new MeshBuilder();
    builder.addQuad(
      [[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]],
      '#ffffff',
      [[0, 1], [1, 1], [1, 0], [0, 0]],
    );
    const mesh = builder.build(this.gd);
    const mi = new pc.MeshInstance(mesh, this._signMaterial(s));
    const e = new pc.Entity('sign');
    e.addComponent('render', { meshInstances: [mi], castShadows: false, receiveShadows: false });
    e.setPosition(s.x, s.y, s.z);
    e.setEulerAngles(0, (s.yaw || 0) / RAD, 0);
    return { entity: e, mesh };
  }

  _makeSmoke(sm) {
    const builder = new MeshBuilder();
    const n = 5;
    for (let i = 0; i < n; i++) {
      const y = 1.5 + i * 2.3, s = (1.1 + i * 0.62) * sm.scale;
      const ox = Math.sin(i * 1.7 + sm.x) * 0.5 * sm.scale;
      const oz = Math.cos(i * 1.3 + sm.z) * 0.5 * sm.scale;
      const col = ['#d9d9de', '#c9c9cf', '#bcbcc4', '#b0b0b8'][Math.min(3, i)];
      builder.addQuad(
        [[ox - s, y - s, oz], [ox + s, y - s, oz], [ox + s, y + s, oz], [ox - s, y + s, oz]],
        col, [[0, 0], [1, 0], [1, 1], [0, 1]],
      );
      builder.addQuad(
        [[ox, y - s, oz + s], [ox, y - s, oz - s], [ox, y + s, oz - s], [ox, y + s, oz + s]],
        col, [[0, 0], [1, 0], [1, 1], [0, 1]],
      );
    }
    const mesh = builder.build(this.gd);
    const mi = new pc.MeshInstance(mesh, this.mats.smoke);
    const e = new pc.Entity('smoke');
    e.addComponent('render', { meshInstances: [mi], castShadows: false, receiveShadows: false });
    e.setPosition(sm.x, sm.y, sm.z);
    return { entity: e, mesh };
  }

  // Build every missing chunk inside `radius` around (x,z) synchronously (used while loading).
  primeSync(x, z, radius = 1) {
    const [gx, gz] = chunkOf(x, z);
    const list = [];
    for (let dz = -radius; dz <= radius; dz++) {
      for (let dx = -radius; dx <= radius; dx++) list.push([gx + dx, gz + dz, dx * dx + dz * dz]);
    }
    list.sort((a, b) => a[2] - b[2]);
    for (const [cx, cz] of list) this.buildChunk(cx, cz);
  }

  async prime(x, z, radius, onProgress) {
    const [gx, gz] = chunkOf(x, z);
    const list = [];
    for (let dz = -radius; dz <= radius; dz++) {
      for (let dx = -radius; dx <= radius; dx++) list.push([gx + dx, gz + dz, dx * dx + dz * dz]);
    }
    list.sort((a, b) => a[2] - b[2]);
    const total = list.length;
    let done = 0;
    for (const [cx, cz] of list) {
      if (cx >= 0 && cz >= 0 && cx < WORLD.grid && cz < WORLD.grid && !this.chunks.has(cx + ',' + cz)) this.buildChunk(cx, cz);
      done++;
      if (onProgress) onProgress(done, total);
      await new Promise(r => setTimeout(r, 0));
    }
  }

  update(x, z, budgetMs = 5, maxBuilds = 2) {
    const [gx, gz] = chunkOf(x, z);
    const r = this.radius;
    // unload far chunks
    for (const key of Array.from(this.chunks.keys())) {
      const ch = this.chunks.get(key);
      if (Math.max(Math.abs(ch.gx - gx), Math.abs(ch.gz - gz)) > r + 1) this.disposeChunk(key);
    }
    // gather missing
    const missing = [];
    for (let dz = -r; dz <= r; dz++) {
      for (let dx = -r; dx <= r; dx++) {
        const cx = gx + dx, cz = gz + dz;
        if (cx < 0 || cz < 0 || cx >= WORLD.grid || cz >= WORLD.grid) continue;
        const key = cx + ',' + cz;
        if (!this.chunks.has(key)) missing.push([cx, cz, dx * dx + dz * dz]);
      }
    }
    if (!missing.length) return 0;
    missing.sort((a, b) => a[2] - b[2]);
    const t0 = performance.now();
    let built = 0;
    for (const [cx, cz] of missing) {
      if (built >= maxBuilds) break;
      if (built > 0 && performance.now() - t0 > budgetMs) break;
      this.buildChunk(cx, cz);
      built++;
    }
    return missing.length - built;
  }

  // -------------------------------------------------------------------------
  // Collision queries
  // -------------------------------------------------------------------------
  collidersNear(x, z, r) {
    const cs = this.cellSize;
    const xa = Math.floor((x - r) / cs), xb = Math.floor((x + r) / cs);
    const za = Math.floor((z - r) / cs), zb = Math.floor((z + r) / cs);
    const stamp = ++this._queryStamp;
    const out = this._scratch;
    out.length = 0;
    for (let ix = xa; ix <= xb; ix++) {
      for (let iz = za; iz <= zb; iz++) {
        const arr = this.colliderCells.get(ix + ',' + iz);
        if (!arr) continue;
        for (let i = 0; i < arr.length; i++) {
          const c = arr[i].c;
          if (c._stamp === stamp) continue;
          c._stamp = stamp;
          out.push(c);
        }
      }
    }
    return out;
  }

  // Push a circle (pos.x, pos.z) out of solid colliders. Mutates pos, returns true on contact.
  resolveCircle(pos, radius, passes = 2) {
    let hit = false;
    for (let pass = 0; pass < passes; pass++) {
      const list = this.collidersNear(pos.x, pos.z, radius + 0.4);
      let any = false;
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        if (Math.abs(pos.x - c.x) > c.hw + radius || Math.abs(pos.z - c.z) > c.hd + radius) continue;
        const nx = Math.max(c.x - c.hw, Math.min(c.x + c.hw, pos.x));
        const nz = Math.max(c.z - c.hd, Math.min(c.z + c.hd, pos.z));
        let dx = pos.x - nx, dz = pos.z - nz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= radius * radius) continue;
        hit = true; any = true;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          const push = radius - d;
          pos.x += (dx / d) * push;
          pos.z += (dz / d) * push;
        } else {
          const ox = c.hw + radius - Math.abs(pos.x - c.x);
          const oz = c.hd + radius - Math.abs(pos.z - c.z);
          if (ox < oz) pos.x += (pos.x >= c.x ? ox : -ox);
          else pos.z += (pos.z >= c.z ? oz : -oz);
        }
      }
      if (!any) break;
    }
    return hit;
  }

  circleFree(x, z, radius = 0.4) {
    const list = this.collidersNear(x, z, radius + 0.3);
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (Math.abs(x - c.x) > c.hw + radius || Math.abs(z - c.z) > c.hd + radius) continue;
      const nx = Math.max(c.x - c.hw, Math.min(c.x + c.hw, x));
      const nz = Math.max(c.z - c.hd, Math.min(c.z + c.hd, z));
      const dx = x - nx, dz = z - nz;
      if (dx * dx + dz * dz < radius * radius) return false;
    }
    return true;
  }

  onRoad(x, z, margin = 0.6) {
    return distToRoad(x, z) <= margin;
  }

  updateSmoke(time) {
    for (const s of this.smokes) {
      s.entity.setPosition(s.x + Math.sin(time * 0.5 + s.phase) * 0.6, s.y + Math.sin(time * 0.8 + s.phase) * 0.35, s.z + Math.cos(time * 0.43 + s.phase) * 0.5);
    }
  }
}

export { chunkOf, VEHICLE_SPECS };
