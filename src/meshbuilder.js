// Lightweight procedural geometry builder for PlayCanvas.
// Merges many small pieces into one chunk mesh to keep draw calls low on mobile.
import { pc } from './pc.js';

const _c = [0, 0, 0];

export function hex(h) {
  if (Array.isArray(h)) return h;
  const n = parseInt(h.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function shade(col, f) {
  const c = hex(col);
  return [Math.min(1, c[0] * f), Math.min(1, c[1] * f), Math.min(1, c[2] * f)];
}

export function mix(a, b, t) {
  const ca = hex(a), cb = hex(b);
  return [ca[0] + (cb[0] - ca[0]) * t, ca[1] + (cb[1] - ca[1]) * t, ca[2] + (cb[2] - ca[2]) * t];
}

export function jitterColor(col, rnd, amount = 0.08) {
  const c = hex(col);
  const f = 1 + (rnd() - 0.5) * 2 * amount;
  return [Math.min(1, c[0] * f), Math.min(1, c[1] * f), Math.min(1, c[2] * f)];
}

export class MeshBuilder {
  constructor() {
    this.pos = [];
    this.norm = [];
    this.uv = [];
    this.col = [];
    this.idx = [];
    this.n = 0;
  }

  get empty() { return this.n === 0; }

  _v(x, y, z, nx, ny, nz, u, v, c) {
    this.pos.push(x, y, z);
    this.norm.push(nx, ny, nz);
    this.uv.push(u, v);
    const cc = hex(c);
    this.col.push(cc[0], cc[1], cc[2], 1);
    return this.n++;
  }

  _tri(a, b, c) { this.idx.push(a, b, c); }

  // Raw quad, points ordered counter-clockwise when viewed from the front.
  addQuad(p, c, uvs) {
    const [p0, p1, p2, p3] = p;
    const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
    const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const du = Math.hypot(ux, uy, uz) || 1, dv = Math.hypot(vx, vy, vz) || 1;
    const q = uvs || [[0, 0], [du, 0], [du, dv], [0, dv]];
    const a = this._v(p0[0], p0[1], p0[2], nx, ny, nz, q[0][0], q[0][1], c);
    const b = this._v(p1[0], p1[1], p1[2], nx, ny, nz, q[1][0], q[1][1], c);
    const d = this._v(p2[0], p2[1], p2[2], nx, ny, nz, q[2][0], q[2][1], c);
    const e = this._v(p3[0], p3[1], p3[2], nx, ny, nz, q[3][0], q[3][1], c);
    this._tri(a, b, d); this._tri(a, d, e);
  }

  addQuadUp(p, c) {
    const [p0, p1, p2] = p;
    const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
    const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
    const ny = uz * vx - ux * vz;
    if (ny >= 0) this.addQuad(p, c); else this.addQuad([p[0], p[3], p[2], p[1]], c);
  }

  addTri(p0, p1, p2, c) {
    const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
    const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const du = Math.hypot(ux, uy, uz) || 1, dv = Math.hypot(vx, vy, vz) || 1;
    const a = this._v(p0[0], p0[1], p0[2], nx, ny, nz, 0, 0, c);
    const b = this._v(p1[0], p1[1], p1[2], nx, ny, nz, du, 0, c);
    const d = this._v(p2[0], p2[1], p2[2], nx, ny, nz, du, dv, c);
    this._tri(a, b, d);
  }

  // Axis-aligned (unless yaw/pitch/roll set) box. (x,z) is the center, y is the bottom.
  addBox(x, y, z, w, h, d, col, opts = {}) {
    const { yaw = 0, pitch = 0, roll = 0, uv = 0.25, top = true, bottom = false } = opts;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const cr = Math.cos(roll), sr = Math.sin(roll);
    const oy = y + h / 2;
    const tr = (px, py, pz) => {
      let ax = px, ay = py * cr - pz * sr, az = py * sr + pz * cr;
      let bx = ax, by = ay * cp - az * sp, bz = ay * sp + az * cp;
      return [x + bx * cy + bz * sy, oy + by, z - bx * sy + bz * cy];
    };
    const ntr = (nx, ny, nz) => {
      let ax = nx, ay = ny * cr - nz * sr, az = ny * sr + nz * cr;
      let bx = ax, by = ay * cp - az * sp, bz = ay * sp + az * cp;
      return [bx * cy + bz * sy, by, -bx * sy + bz * cy];
    };
    const hw = w / 2, hh = h / 2, hd = d / 2;
    const P = (px, py, pz) => tr(px, py, pz);
    const faces = [
      // [points, normal, uv dims]
      [[[hw, -hh, hd], [hw, -hh, -hd], [hw, hh, -hd], [hw, hh, hd]], [1, 0, 0], d, h],
      [[[-hw, -hh, -hd], [-hw, -hh, hd], [-hw, hh, hd], [-hw, hh, -hd]], [-1, 0, 0], d, h],
      [[[-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd]], [0, 0, 1], w, h],
      [[[hw, -hh, -hd], [-hw, -hh, -hd], [-hw, hh, -hd], [hw, hh, -hd]], [0, 0, -1], w, h],
      [[[-hw, hh, hd], [hw, hh, hd], [hw, hh, -hd], [-hw, hh, -hd]], [0, 1, 0], w, d],
      [[[-hw, -hh, -hd], [hw, -hh, -hd], [hw, -hh, hd], [-hw, -hh, hd]], [0, -1, 0], w, d],
    ];
    for (let fi = 0; fi < 6; fi++) {
      if (fi === 4 && !top) continue;
      if (fi === 5 && !bottom) continue;
      const [pts, n, uw, vh] = faces[fi];
      const nn = ntr(n[0], n[1], n[2]);
      const tp = pts.map(q => P(q[0], q[1], q[2]));
      const s = uv;
      const uvs = [[0, 0], [uw * s, 0], [uw * s, vh * s], [0, vh * s]];
      const a = this._v(tp[0][0], tp[0][1], tp[0][2], nn[0], nn[1], nn[2], uvs[0][0], uvs[0][1], col);
      const b = this._v(tp[1][0], tp[1][1], tp[1][2], nn[0], nn[1], nn[2], uvs[1][0], uvs[1][1], col);
      const c2 = this._v(tp[2][0], tp[2][1], tp[2][2], nn[0], nn[1], nn[2], uvs[2][0], uvs[2][1], col);
      const d2 = this._v(tp[3][0], tp[3][1], tp[3][2], nn[0], nn[1], nn[2], uvs[3][0], uvs[3][1], col);
      this._tri(a, b, c2); this._tri(a, c2, d2);
    }
  }

  // Handy for details that already live in local object coordinates.
  addBoxLocal(x, y, z, w, h, d, col, opts = {}) {
    this.addBox(x, y, z, w, h, d, col, opts);
  }

  addCylinder(x, y, z, rBottom, rTop, h, seg, col, opts = {}) {
    const { cap = true, capColor = null, smooth = true, angle = 0, arc = Math.PI * 2, topCap = true, bottomCap = false } = opts;
    const closed = arc >= Math.PI * 2 - 1e-4;
    const start = this.n;
    const cc = capColor || col;
    if (smooth) {
      for (let i = 0; i <= seg; i++) {
        const a = angle + (i / seg) * arc;
        const sx = Math.sin(a), cz = Math.cos(a);
        this._v(x + sx * rBottom, y, z + cz * rBottom, sx, 0, cz, (i / seg) * 2, 0, col);
        this._v(x + sx * rTop, y + h, z + cz * rTop, sx, 0, cz, (i / seg) * 2, h * 0.4, col);
      }
      for (let i = 0; i < seg; i++) {
        const b0 = start + i * 2, t0 = b0 + 1, b1 = b0 + 2, t1 = b0 + 3;
        this._tri(b0, b1, t1); this._tri(b0, t1, t0);
      }
    } else {
      for (let i = 0; i < seg; i++) {
        const a0 = angle + (i / seg) * arc, a1 = angle + ((i + 1) / seg) * arc;
        const am = (a0 + a1) / 2, nx = Math.sin(am), nz = Math.cos(am);
        const s0 = Math.sin(a0), c0 = Math.cos(a0), s1 = Math.sin(a1), c1 = Math.cos(a1);
        const p0 = this._v(x + s0 * rBottom, y, z + c0 * rBottom, nx, 0, nz, i / seg, 0, col);
        const p1 = this._v(x + s1 * rBottom, y, z + c1 * rBottom, nx, 0, nz, (i + 1) / seg, 0, col);
        const p2 = this._v(x + s1 * rTop, y + h, z + c1 * rTop, nx, 0, nz, (i + 1) / seg, h * 0.4, col);
        const p3 = this._v(x + s0 * rTop, y + h, z + c0 * rTop, nx, 0, nz, i / seg, h * 0.4, col);
        this._tri(p0, p1, p2); this._tri(p0, p2, p3);
      }
    }
    if (cap && topCap && rTop > 0.0001) {
      const c = this._v(x, y + h, z, 0, 1, 0, 0.5, 0.5, cc);
      const first = this.n;
      for (let i = 0; i <= seg; i++) {
        const a = angle + (i / seg) * arc;
        this._v(x + Math.sin(a) * rTop, y + h, z + Math.cos(a) * rTop, 0, 1, 0, 0.5 + 0.5 * Math.sin(a), 0.5 + 0.5 * Math.cos(a), cc);
      }
      if (closed) { for (let i = 0; i < seg; i++) this._tri(c, first + i, first + i + 1); }
    }
    if (cap && (bottomCap || arc < Math.PI * 2 - 1e-4) && rBottom > 0.0001) {
      const c = this._v(x, y, z, 0, -1, 0, 0.5, 0.5, cc);
      const first = this.n;
      for (let i = 0; i <= seg; i++) {
        const a = angle + (i / seg) * arc;
        this._v(x + Math.sin(a) * rBottom, y, z + Math.cos(a) * rBottom, 0, -1, 0, 0.5 + 0.5 * Math.sin(a), 0.5 + 0.5 * Math.cos(a), cc);
      }
      for (let i = 0; i < seg; i++) this._tri(c, first + i + 1, first + i);
    }
    return this;
  }

  addSphere(x, y, z, rx, ry, rz, col, seg = 8, rings = 6) {
    const start = this.n;
    for (let r = 0; r <= rings; r++) {
      const phi = -Math.PI / 2 + (r / rings) * Math.PI;
      const sy = Math.sin(phi), cy = Math.cos(phi);
      for (let s = 0; s <= seg; s++) {
        const th = (s / seg) * Math.PI * 2;
        const sx = Math.cos(th) * cy, sz = Math.sin(th) * cy;
        this._v(x + sx * rx, y + sy * ry, z + sz * rz, sx / rx, sy / ry, sz / rz, s / seg * 2, r / rings * 1.5, col);
      }
    }
    const row = seg + 1;
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < seg; s++) {
        const a = start + r * row + s, b = a + 1, c = a + row, d = c + 1;
        this._tri(a, c, b); this._tri(b, c, d);
      }
    }
    // normalize normals (ellipsoids)
    for (let i = start; i < this.n; i++) {
      const k = i * 3;
      const l = Math.hypot(this.norm[k], this.norm[k + 1], this.norm[k + 2]) || 1;
      this.norm[k] /= l; this.norm[k + 1] /= l; this.norm[k + 2] /= l;
    }
    return this;
  }

  addBackQuad(p, c) { this.addQuad(p, c); }

  // Gabled roof. alongX=false: ridge runs along Z; alongX=true: ridge runs along X.
  addRoofGable(x, y, z, w, h, d, col, alongX = false, overhang = 0.4) {
    const c2 = shade(col, 0.82);
    const hw = (alongX ? w : w) / 2 + overhang, hd = d / 2 + overhang;
    if (!alongX) {
      const A = [x - hw, y, z + hd], B = [x + hw, y, z + hd], C = [x + hw, y, z - hd], D = [x - hw, y, z - hd];
      const R1 = [x, y + h, z + hd], R2 = [x, y + h, z - hd];
      this.addQuad([B, C, R2, R1], shade(col, 0.94));
      this.addQuad([D, A, R1, R2], col);
      this.addTri([x - w / 2, y, z + d / 2], [x + w / 2, y, z + d / 2], [x, y + h, z + d / 2], c2);
      this.addTri([x + w / 2, y, z - d / 2], [x - w / 2, y, z - d / 2], [x, y + h, z - d / 2], c2);
    } else {
      const A = [x - hw, y, z + hd], B = [x + hw, y, z + hd], C = [x + hw, y, z - hd], D = [x - hw, y, z - hd];
      const R1 = [x + hw, y + h, z], R2 = [x - hw, y + h, z];
      this.addQuad([A, B, R1, R2], col);
      this.addQuad([C, D, R2, R1], shade(col, 0.9));
      const ex = w / 2, ez = d / 2;
      this.addTri([x + ex, y, z + ez], [x + ex, y, z - ez], [x + ex, y + h, z], c2);
      this.addTri([x - ex, y, z - ez], [x - ex, y, z + ez], [x - ex, y + h, z], c2);
    }
  }

  // Four-sided pyramid roof (temple shikhara, chhatri).
  addPyramid(x, y, z, w, h, d, col, tipCol = null) {
    const hw = w / 2, hd = d / 2, tc = tipCol || shade(col, 0.9);
    const apex = [x, y + h, z];
    this.addTri([x - hw, y, z + hd], [x + hw, y, z + hd], apex, tc);
    this.addTri([x + hw, y, z + hd], [x + hw, y, z - hd], apex, shade(col, 0.92));
    this.addTri([x + hw, y, z - hd], [x - hw, y, z - hd], apex, shade(col, 0.85));
    this.addTri([x - hw, y, z - hd], [x - hw, y, z + hd], apex, shade(col, 0.95));
  }

  addEllipsoid(...args) { return this.addSphere(...args); }

  // Soft blobs used for tree canopies and dust clouds.
  addFoliage(x, y, z, rx, ry, rz, col, rnd, seg = 7, rings = 5) {
    this.addSphere(x, y, z, rx, ry, rz, col, seg, rings);
    const n = 2 + Math.floor(rnd() * 2);
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, r = rx * (0.45 + rnd() * 0.35);
      const cc = mix(col, '#2c4b22', 0.15 + rnd() * 0.22);
      this.addSphere(x + Math.cos(a) * r, y + (rnd() - 0.25) * ry * 0.8, z + Math.sin(a) * r, rx * 0.62, ry * 0.58, rz * 0.62, cc, seg, rings);
    }
    return this;
  }

  // Append another builder's geometry, optionally transformed (yaw around Y).
  merge(other, x = 0, y = 0, z = 0, yaw = 0) {
    const base = this.n;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    for (let i = 0; i < other.n; i++) {
      const px = other.pos[i * 3], py = other.pos[i * 3 + 1], pz = other.pos[i * 3 + 2];
      this.pos.push(x + px * cy + pz * sy, y + py, z - px * sy + pz * cy);
      const nx = other.norm[i * 3], ny = other.norm[i * 3 + 1], nz = other.norm[i * 3 + 2];
      this.norm.push(nx * cy + nz * sy, ny, -nx * sy + nz * cy);
      this.uv.push(other.uv[i * 2], other.uv[i * 2 + 1]);
      this.col.push(other.col[i * 4], other.col[i * 4 + 1], other.col[i * 4 + 2], other.col[i * 4 + 3]);
    }
    for (let i = 0; i < other.idx.length; i++) this.idx.push(other.idx[i] + base);
    this.n += other.n;
    return this;
  }

  build(gd) {
    if (this.n === 0) return null;
    const geo = new pc.Geometry();
    geo.positions = new Float32Array(this.pos);
    geo.normals = new Float32Array(this.norm);
    geo.uvs = new Float32Array(this.uv);
    // PlayCanvas 2.x stores vertex colours as normalized 8-bit RGBA, so convert 0..1 floats.
    geo.colors = new Uint8Array(this.col.length);
    for (let i = 0; i < this.col.length; i++) geo.colors[i] = Math.round(Math.max(0, Math.min(1, this.col[i])) * 255);
    geo.indices = new Uint32Array(this.idx);
    return pc.Mesh.fromGeometry(gd, geo);
  }
}
