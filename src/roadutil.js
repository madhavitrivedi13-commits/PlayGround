import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function pointInPolygon(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
    const intersect = ((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

export function insideEllipse(x, z, cx, cz, rx, rz, rot = 0) {
  const dx = x - cx, dz = z - cz;
  const c = Math.cos(-rot), s = Math.sin(-rot);
  const lx = dx * c - dz * s, lz = dx * s + dz * c;
  return (lx * lx) / (rx * rx) + (lz * lz) / (rz * rz) <= 1;
}

export function ribbonGeometry(points, width, y, uvScale = 1) {
  const positions = [], uvs = [], indices = [];
  const n = points.length;
  const normals = [];
  for (let i = 0; i < n; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(n - 1, i + 1)];
    const dx = next[0] - prev[0], dz = next[1] - prev[1];
    const len = Math.hypot(dx, dz) || 1;
    normals.push([-dz / len, dx / len]);
  }
  let dist = 0;
  for (let i = 0; i < n; i++) {
    const [x, z] = points[i];
    const [nx, nz] = normals[i];
    if (i > 0) dist += Math.hypot(x - points[i - 1][0], z - points[i - 1][1]);
    const hw = width / 2;
    positions.push(x + nx * hw, y, z + nz * hw);
    positions.push(x - nx * hw, y, z - nz * hw);
    uvs.push(0, dist * uvScale, 1, dist * uvScale);
    if (i < n - 1) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function quadGeometry(x, z, w, l, rot = 0, y = 0) {
  const g = new THREE.PlaneGeometry(w, l);
  g.rotateX(-Math.PI / 2);
  g.rotateY(rot);
  g.translate(x, y, z);
  return g;
}

export class Batch {
  constructor() {
    this.parts = new Map();
  }
  add(geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
    const e = new THREE.Euler(rot[0], rot[1], rot[2]);
    const q = new THREE.Quaternion().setFromEuler(e);
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(pos[0], pos[1], pos[2]), q,
      new THREE.Vector3(scale[0], scale[1], scale[2])
    );
    geo.applyMatrix4(m);
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(geo);
    return geo;
  }
  box(w, h, d, x, y, z, mat, rx = 0, ry = 0, rz = 0) {
    return this.add(new THREE.BoxGeometry(w, h, d), mat, [x, y, z], [rx, ry, rz]);
  }
  rounded(w, h, d, x, y, z, mat, radius = 0.1, ry = 0) {
    return this.add(new THREE.BoxGeometry(w, h, d), mat, [x, y, z], [0, ry, 0]);
  }
  cyl(rt, rb, h, x, y, z, mat, seg = 16, rx = 0, ry = 0, rz = 0) {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), mat, [x, y, z], [rx, ry, rz]);
  }
  cone(r, h, x, y, z, mat, seg = 16, rx = 0, ry = 0, rz = 0) {
    return this.add(new THREE.ConeGeometry(r, h, seg), mat, [x, y, z], [rx, ry, rz]);
  }
  sphere(r, x, y, z, mat, sx = 1, sy = 1, sz = 1, seg = 18) {
    return this.add(new THREE.SphereGeometry(r, seg, Math.max(8, Math.floor(seg * 0.7))), mat, [x, y, z], [0, 0, 0], [sx, sy, sz]);
  }
  dome(r, x, y, z, mat, sy = 0.6, seg = 18) {
    return this.add(new THREE.SphereGeometry(r, seg, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat, [x, y, z], [0, 0, 0], [1, sy, 1]);
  }
  torus(r, tube, x, y, z, mat, rx = 0, ry = 0, rz = 0) {
    return this.add(new THREE.TorusGeometry(r, tube, 8, 24), mat, [x, y, z], [rx, ry, rz]);
  }
  build(parent, { castShadow = true, receiveShadow = true } = {}) {
    const group = new THREE.Group();
    for (const [mat, geos] of this.parts) {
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
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = receiveShadow;
      group.add(mesh);
    }
    parent.add(group);
    return group;
  }
}

export function makeSignMesh(title, subtitle, w, h, opts = {}) {
  const tex = opts.texture || null;
  const mat = new THREE.MeshBasicMaterial({
    map: tex, transparent: true, side: THREE.DoubleSide,
    toneMapped: false, depthWrite: true
  });
  const geo = new THREE.PlaneGeometry(w, h);
  return new THREE.Mesh(geo, mat);
}

export function disposeGroup(group) {
  group.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      if (Array.isArray(o.material)) o.material.forEach(m => m.dispose());
      else o.material.dispose();
    }
  });
}
