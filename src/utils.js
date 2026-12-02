import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => (v - a) / (b - a);
export const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const dist2D = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
export const angleDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const dampAngle = (a, b, lambda, dt) => a + angleDiff(a, b) * (1 - Math.exp(-lambda * dt));

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function rngFor(id) { return mulberry32(hashString(id)); }
export function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
export function range(rng, min, max) { return min + rng() * (max - min); }
export function money(n) { return n.toLocaleString('en-IN'); }

export function makeSpatialHash(cellSize = 48) {
  const cells = new Map();
  const key = (x, z) => `${Math.floor(x / cellSize)},${Math.floor(z / cellSize)}`;
  return {
    add(box) {
      const x0 = Math.floor(box.minX / cellSize), x1 = Math.floor(box.maxX / cellSize);
      const z0 = Math.floor(box.minZ / cellSize), z1 = Math.floor(box.maxZ / cellSize);
      for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
        const k = `${x},${z}`;
        if (!cells.has(k)) cells.set(k, []);
        cells.get(k).push(box);
      }
    },
    near(x, z) {
      const k = key(x, z);
      return cells.get(k) || [];
    },
    nearest(x, z, maxDist = 50) {
      const out = [];
      const r = Math.ceil(maxDist / cellSize);
      const cx = Math.floor(x / cellSize), cz = Math.floor(z / cellSize);
      for (let ix = -r; ix <= r; ix++) for (let iz = -r; iz <= r; iz++) {
        const arr = cells.get(`${cx + ix},${cz + iz}`);
        if (arr) out.push(...arr);
      }
      return out;
    }
  };
}

export function resolveCircleBoxes(x, z, radius, boxes) {
  let px = x, pz = z;
  for (const b of boxes) {
    const cx = clamp(px, b.minX, b.maxX);
    const cz = clamp(pz, b.minZ, b.maxZ);
    let dx = px - cx, dz = pz - cz;
    const d2 = dx * dx + dz * dz;
    if (d2 < radius * radius) {
      let d = Math.sqrt(d2);
      if (d < 0.0001) {
        const left = px - b.minX, right = b.maxX - px, front = pz - b.minZ, back = b.maxZ - pz;
        const m = Math.min(left, right, front, back);
        if (m === left) px = b.minX - radius;
        else if (m === right) px = b.maxX + radius;
        else if (m === front) pz = b.minZ - radius;
        else pz = b.maxZ + radius;
      } else {
        const push = (radius - d) / d;
        px += dx * push; pz += dz * push;
      }
    }
  }
  return [px, pz];
}

export function pointInBox(x, z, b) { return x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ; }

export function makeCurve(points, tension = 0.5) {
  return new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p[0], 0, p[1])), false, 'catmullrom', tension);
}

export function sampleCurve(curve, steps) {
  const points = [];
  for (let i = 0; i <= steps; i++) points.push(curve.getPointAt(i / steps));
  return points;
}

export function formatTime(hours) {
  let h = Math.floor(hours) % 24;
  let m = Math.floor((hours % 1) * 60);
  const ap = h >= 12 ? 'PM' : 'AM';
  let hh = h % 12; if (hh === 0) hh = 12;
  return `${String(hh).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ap}`;
}
export function formatClock(hours) {
  const h = Math.floor(hours) % 24;
  const m = Math.floor((hours % 1) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
export function dayName(index) { return ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][index % 7]; }

export function createCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

export function nearestOnArray(items, x, z) {
  let best = null, bestD = Infinity;
  for (const it of items) {
    const d = dist2D(x, z, it.x ?? it.pos?.[0] ?? 0, it.z ?? it.pos?.[1] ?? 0);
    if (d < bestD) { bestD = d; best = it; }
  }
  return { item: best, distance: bestD };
}
