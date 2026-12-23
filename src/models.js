// Procedural characters, animals, vehicle entities, markers, weather and sky props.
import { pc } from './pc.js';
import { MeshBuilder, shade, mix } from './meshbuilder.js';
import { addVehicleModel, VEHICLE_SPECS } from './vehiclemodels.js';

const DEG = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;

const shadowCache = new WeakMap();

export function getShadowMaterial(gd) {
  let m = shadowCache.get(gd);
  if (m) return m;
  m = new pc.StandardMaterial();
  m.name = 'BlobShadow';
  m.useLighting = false;
  m.diffuse = new pc.Color(0, 0, 0);
  m.emissive = new pc.Color(0, 0, 0);
  m.opacity = 0.34;
  m.blendType = pc.BLEND_NORMAL;
  m.depthWrite = false;
  m.cull = pc.CULLFACE_NONE;
  m.update();
  shadowCache.set(gd, m);
  return m;
}

// ---------------------------------------------------------------------------
// Humans
// ---------------------------------------------------------------------------
export const HUMAN_PALETTES = {
  player: {
    skin: '#b87a4d', hair: '#1b1410', shirt: '#3e5a3a', shirt2: '#e9dfc6', pants: '#222b36',
    shoes: '#2b1c12', accent: '#d18a2e', beard: '#1b1410',
  },
  sardar: {
    skin: '#b67b50', hair: '#d8d4cb', shirt: '#f0e6d2', shirt2: '#3b7a57', pants: '#e8ddc6',
    shoes: '#3a2a1c', accent: '#f08c1a', beard: '#e7e3da', turban: '#f08c1a', vest: '#5a3c2a',
  },
  rajveer: {
    skin: '#b97f56', hair: '#4a4d52', shirt: '#191c22', shirt2: '#c9a44a', pants: '#16191e',
    shoes: '#0f1012', accent: '#d4af37', beard: '#4a4d52', moustache: true, glasses: true,
  },
  goonA: {
    skin: '#a86a3f', hair: '#141210', shirt: '#23272c', shirt2: '#a82c24', pants: '#2c3440',
    shoes: '#151515', accent: '#a82c24', bandana: '#8f1f1a',
  },
  goonB: {
    skin: '#b5794c', hair: '#17130f', shirt: '#2e2a27', shirt2: '#c98a22', pants: '#1f242c',
    shoes: '#1a1512', accent: '#c98a22', cap: '#1c1f24',
  },
  goonC: {
    skin: '#9c6039', hair: '#120f0d', shirt: '#3a2c2a', shirt2: '#7f1d1d', pants: '#23262b',
    shoes: '#161412', accent: '#7f1d1d', bandana: '#2a2a2a',
  },
};

export const PED_NAMES = ['ramu', 'sita', 'chotu', 'meena', 'raju', 'kavita', 'imran', 'lakhan', 'pooja', 'dev'];

export function makePedPalettes() {
  const skins = ['#b5794c', '#a86a3f', '#c58b5c', '#8f5a36', '#bd7e50'];
  const hairs = ['#161210', '#2a1c14', '#3d2a1c', '#55524e'];
  const shirts = ['#d95f43', '#2a9d8f', '#e9c46a', '#7b5ea7', '#3d7ea6', '#c85c7a', '#5a8f4a', '#e08a3c', '#f0e2c8', '#4f6d8a', '#e25b5b', '#8fbfe0'];
  const pants = ['#2b3440', '#3d3a36', '#5c4a3a', '#e6dcc8', '#1f2a33', '#6b7280', '#7a4b2a'];
  const out = [];
  for (let i = 0; i < 12; i++) {
    out.push({
      key: 'ped' + i,
      skin: skins[i % skins.length], hair: hairs[i % hairs.length],
      shirt: shirts[i % shirts.length], shirt2: shades(shirts[(i * 3 + 4) % shirts.length]),
      pants: pants[i % pants.length], shoes: '#241a14',
      accent: shirts[(i * 5 + 2) % shirts.length], hairLong: i % 3 === 0, female: i % 3 === 0,
    });
  }
  return out;
}

function shades(hex) {
  const s = shade(hex, 0.82);
  return '#' + s.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
}

function addHead(b, pal, y = 1.6) {
  b.addCylinder(0, y - 0.09, 0, 0.065, 0.06, 0.12, 7, pal.skin, { smooth: true, cap: false });
  b.addSphere(0, y + 0.02, 0.005, 0.135, 0.17, 0.15, pal.skin, 8, 6);
  // nose and ears
  b.addSphere(0, y, 0.15, 0.028, 0.034, 0.035, shade(pal.skin, 0.9), 5, 4);
  b.addSphere(-0.135, y + 0.01, 0, 0.03, 0.045, 0.03, shade(pal.skin, 0.92), 5, 4);
  b.addSphere(0.135, y + 0.01, 0, 0.03, 0.045, 0.03, shade(pal.skin, 0.92), 5, 4);
  // eyes
  b.addBox(-0.052, y + 0.0 + 0.045, 0.132, 0.036, 0.024, 0.02, '#1c1512');
  b.addBox(0.052, y + 0.0 + 0.045, 0.132, 0.036, 0.024, 0.02, '#1c1512');
  // hair
  if (!pal.turban && !pal.bandana) {
    b.addSphere(0, y + 0.10, -0.025, 0.146, 0.11, 0.155, pal.hair, 8, 5);
    b.addBox(0, y + 0.02, -0.135, 0.25, 0.17, 0.05, pal.hair);
    if (pal.hairLong) {
      b.addBox(0, y - 0.19, -0.095, 0.25, 0.30, 0.08, pal.hair);
      b.addBox(-0.135, y - 0.11, -0.02, 0.05, 0.26, 0.15, pal.hair);
      b.addBox(0.135, y - 0.11, -0.02, 0.05, 0.26, 0.15, pal.hair);
    }
    if (pal.moustache) {
      b.addBox(0, y - 0.045, 0.142, 0.13, 0.035, 0.035, pal.beard || pal.hair);
    }
  }
  if (pal.beard) {
    b.addSphere(0, y - 0.075, 0.035, 0.115, 0.095, 0.12, pal.beard, 8, 5);
    if (pal.moustache) b.addBox(0, y - 0.035, 0.15, 0.14, 0.03, 0.03, pal.beard);
  }
  if (pal.glasses) {
    b.addBox(0, y + 0.045, 0.138, 0.2, 0.048, 0.035, '#111317');
  }
  if (pal.turban) {
    b.addSphere(0, y + 0.15, -0.005, 0.2, 0.145, 0.2, pal.turban, 9, 5);
    b.addBox(0, y + 0.07, -0.155, 0.3, 0.1, 0.07, shade(pal.turban, 0.8));
    b.addSphere(0.09, y + 0.23, 0.09, 0.07, 0.06, 0.07, mix(pal.turban, '#fff1c2', 0.35), 6, 4);
  }
  if (pal.bandana) {
    b.addSphere(0, y + 0.115, 0, 0.15, 0.085, 0.158, pal.bandana, 8, 5);
    b.addBox(0, y + 0.09, -0.17, 0.07, 0.22, 0.04, pal.bandana, { roll: 0.25 });
  }
  if (pal.cap) {
    b.addSphere(0, y + 0.13, 0, 0.155, 0.09, 0.16, pal.cap, 8, 5);
    b.addBox(0, y + 0.085, 0.17, 0.24, 0.03, 0.16, pal.cap);
  }
}

function addTorso(mb, pal) {
  // legs joined for static NPCs
  for (const sx of [-0.105, 0.105]) {
    mb.addBox(sx, 0.02, 0, 0.17, 0.85, 0.2, pal.pants);
    mb.addBox(sx, 0.02, 0.05, 0.19, 0.11, 0.31, pal.shoes);
  }
  if (pal.female) {
    // saree drape / long kameez
    mb.addBox(0, 0.22, 0, 0.45, 0.86, 0.29, pal.shirt);
    mb.addBox(0, 0.22, 0.02, 0.47, 0.35, 0.3, pal.shirt2, { uv: 0.3 });
    mb.addBox(0, 1.05, -0.02, 0.44, 0.16, 0.26, pal.shirt2, { roll: 0.0 });
  } else {
    mb.addBox(0, 0.86, 0, 0.44, 0.60, 0.25, pal.shirt, { uv: 0.3 });
    if (!pal.vest) {
      mb.addBox(0, 0.78, 0.12, 0.17, 0.28, 0.03, pal.shirt2, { uv: 0.3 });
      mb.addBox(0, 1.42, 0.02, 0.28, 0.08, 0.22, shade(pal.shirt, 0.82));
    } else {
      mb.addBox(0, 0.86, 0.125, 0.16, 0.56, 0.04, pal.vest, { uv: 0.3 });
    }
    if (pal.vest) {
      // sleeveless vest for Sardar-style look
      mb.addBox(-0.205, 0.9, 0, 0.07, 0.54, 0.27, pal.vest, { uv: 0.3 });
      mb.addBox(0.205, 0.9, 0, 0.07, 0.54, 0.27, pal.vest, { uv: 0.3 });
    }
    // belt / kurta hem
    mb.addBox(0, 0.86, 0, 0.46, 0.06, 0.27, '#2b2119');
    mb.addBox(0, 0.9, 0.135, 0.055, 0.055, 0.03, pal.accent || '#c9a44a');
  }
  // arms (static merged)
  for (const sx of [-0.295, 0.295]) {
    if (!pal.vest) mb.addBox(sx, 1.08, 0, 0.13, 0.38, 0.16, pal.shirt);
    else mb.addBox(sx, 1.1, 0, 0.115, 0.34, 0.15, pal.skin);
    mb.addBox(sx, 0.72, 0, 0.115, 0.38, 0.14, pal.skin);
    mb.addBox(sx, 0.62, 0.01, 0.125, 0.12, 0.15, shade(pal.skin, 0.94));
    if (pal.vest) mb.addBox(sx, 1.34, 0, 0.15, 0.1, 0.18, pal.vest);
  }
  // gold chain / scarf detail
  if (pal.accent && !pal.female) {
    mb.addBox(0, 1.34, 0.137, 0.2, 0.045, 0.03, pal.accent);
  }
  addHead(mb, pal, 1.6);
}

// Articulated part builders (used for the player)
function addPlayerBody(mb, pal) {
  mb.addBox(0, 0.86, 0, 0.44, 0.6, 0.25, pal.shirt, { uv: 0.3 });
  mb.addBox(0, 0.87, 0.13, 0.16, 0.56, 0.03, pal.shirt2, { uv: 0.3 });
  // open jacket panels
  mb.addBox(-0.135, 0.86, 0.125, 0.12, 0.6, 0.045, shade(pal.shirt, 0.86), { uv: 0.3 });
  mb.addBox(0.135, 0.86, 0.125, 0.12, 0.6, 0.045, shade(pal.shirt, 0.86), { uv: 0.3 });
  mb.addBox(0, 1.43, 0.01, 0.3, 0.09, 0.25, shade(pal.shirt, 0.8));
  mb.addBox(0, 0.86, 0, 0.46, 0.065, 0.27, '#2b2119');
  mb.addBox(0, 0.9, 0.138, 0.06, 0.06, 0.03, pal.accent);
  // shoulder strap
  mb.addBox(0.12, 1.02, -0.132, 0.07, 0.55, 0.02, '#5a3c24', { roll: 0.22 });
  addHead(mb, pal, 1.6);
}
function addArmMesh(mb, pal, sleeve) {
  if (sleeve) mb.addBox(0, -0.2, 0, 0.14, 0.38, 0.17, pal.shirt, { uv: 0.3 });
  else mb.addBox(0, -0.2, 0, 0.12, 0.36, 0.145, pal.skin);
  mb.addBox(0, -0.55, 0, 0.115, 0.32, 0.14, pal.skin);
  mb.addBox(0, -0.73, 0.01, 0.125, 0.13, 0.15, shade(pal.skin, 0.94));
}
function addLegMesh(mb, pal) {
  mb.addBox(0, -0.4, 0, 0.17, 0.78, 0.2, pal.pants);
  mb.addBox(0, -0.84, 0.045, 0.19, 0.11, 0.31, pal.shoes);
}

function makePartMesh(gd, cache, key, build) {
  let mesh = cache.get(key);
  if (!mesh) {
    const mb = new MeshBuilder();
    build(mb);
    mesh = mb.build(gd);
    cache.set(key, mesh);
  }
  return mesh;
}

function makeRenderEntity(name, mesh, material) {
  const e = new pc.Entity(name);
  e.addComponent('render', { meshInstances: [new pc.MeshInstance(mesh, material)], castShadows: false, receiveShadows: false });
  return e;
}

// Creates a human. Articulated humans return limb entities for walk/attack animation.
export function createHuman(app, gd, mats, cache, pal, opts = {}) {
  const articulated = opts.articulated === true;
  const key = opts.key || pal.key || (pal.skin + pal.shirt + pal.pants + (pal.turban || '') + (pal.female ? 'f' : ''));
  const root = new pc.Entity('human_' + key);
  const shadow = new pc.Entity('shadow');
  const smb = new MeshBuilder();
  smb.addSphere(0, 0.02, 0, 0.42, 0.015, 0.36, '#000000', 10, 3);
  const smesh = makePartMesh(gd, cache, 'human_shadow', mb => mb.addSphere(0, 0, 0, 0.42, 0.015, 0.36, '#000000', 10, 3));
  shadow.addComponent('render', { meshInstances: [new pc.MeshInstance(smesh, getShadowMaterial(gd))], castShadows: false, receiveShadows: false });
  shadow.setLocalPosition(0, 0.02, 0);
  root.addChild(shadow);

  if (!articulated) {
    const mesh = makePartMesh(gd, cache, 'npc:' + key, mb => addTorso(mb, pal));
    const body = makeRenderEntity('body', mesh, mats.world);
    root.addChild(body);
    return { root, articulated: false, body, pal };
  }
  const bodyMesh = makePartMesh(gd, cache, 'player:body:' + key, mb => addPlayerBody(mb, pal));
  const armMesh = makePartMesh(gd, cache, 'player:arm:' + key, mb => addArmMesh(mb, pal, true));
  const legMesh = makePartMesh(gd, cache, 'player:leg:' + key, mb => addLegMesh(mb, pal));
  const body = makeRenderEntity('body', bodyMesh, mats.world);
  root.addChild(body);
  const armL = makeRenderEntity('armL', armMesh, mats.world);
  const armR = makeRenderEntity('armR', armMesh, mats.world);
  const legL = makeRenderEntity('legL', legMesh, mats.world);
  const legR = makeRenderEntity('legR', legMesh, mats.world);
  armL.setLocalPosition(-0.3, 1.42, 0);
  armR.setLocalPosition(0.3, 1.42, 0);
  legL.setLocalPosition(-0.105, 0.86, 0);
  legR.setLocalPosition(0.105, 0.86, 0);
  root.addChild(armL); root.addChild(armR); root.addChild(legL); root.addChild(legR);
  const human = {
    root, articulated: true, body, armL, armR, legL, legR, pal,
    phase: 0, attackT: 0, airT: 0,
    // speed01: 0..1 movement amount, sprint boolean, attack 0..1 progress
    pose(dt, moveAmt, sprint, attackT = -1, airborne = false) {
      if (moveAmt > 0.05) this.phase += dt * (sprint ? 11.5 : 8.2) * (0.45 + moveAmt * 0.75);
      else this.phase += dt * 1.6;
      const swing = moveAmt * (sprint ? 0.95 : 0.62);
      const s = Math.sin(this.phase);
      if (airborne) {
        legL.setLocalEulerAngles(0.45 / DEG, 0, 0);
        legR.setLocalEulerAngles(-0.35 / DEG, 0, 0);
        armL.setLocalEulerAngles(-0.6 / DEG, 0, -0.25 / DEG);
        armR.setLocalEulerAngles(-0.6 / DEG, 0, 0.25 / DEG);
        body.setLocalPosition(0, 0, 0);
      } else {
        legL.setLocalEulerAngles(s * swing / DEG, 0, 0);
        legR.setLocalEulerAngles(-s * swing / DEG, 0, 0);
        armL.setLocalEulerAngles(-s * swing * 0.8 / DEG, 0, -0.06 / DEG);
        armR.setLocalEulerAngles(s * swing * 0.8 / DEG, 0, 0.06 / DEG);
        const bob = moveAmt > 0.05 ? Math.abs(Math.sin(this.phase)) * 0.05 * moveAmt : Math.sin(this.phase) * 0.008;
        body.setLocalPosition(0, bob, 0);
      }
      if (attackT >= 0) {
        // quick right-hand hook
        const a = Math.sin(Math.min(1, attackT) * Math.PI);
        armR.setLocalEulerAngles((-0.5 - a * 1.7) / DEG, 0, (0.3 - a * 0.5) / DEG);
        body.setLocalEulerAngles(0, (0.25 - attackT * 0.5) / RAD2DEG, 0);
      } else {
        body.setLocalEulerAngles(0, 0, 0);
      }
      // subtle idle breathing on torso scale
      const br = 1 + Math.sin(this.phase * 0.9) * 0.012;
      body.setLocalScale(1, br, 1);
    },
  };
  return human;
}

// ---------------------------------------------------------------------------
// Cow (rural ambience)
// ---------------------------------------------------------------------------
export function createCow(app, gd, mats, cache, color = '#e8e2d6', patch = '#7a5a3c') {
  const mesh = makePartMesh(gd, cache, 'cow:' + color + patch, mb => {
    mb.addBox(0, 0.62, 0, 0.72, 0.7, 1.7, color);
    mb.addBox(0.02, 0.7, -0.25, 0.74, 0.46, 0.7, patch);
    mb.addBox(0, 0.68, 0.96, 0.42, 0.46, 0.5, color);
    mb.addBox(0, 0.9, 1.22, 0.34, 0.32, 0.28, shade(color, 0.93));
    mb.addSphere(0, 1.05, 1.34, 0.2, 0.17, 0.17, '#9b6b5a', 7, 4);
    for (const sx of [-0.14, 0.14]) {
      mb.addBox(sx, 1.18, 1.14, 0.06, 0.22, 0.06, '#d8cbb4');
      mb.addSphere(sx * 2.2, 1.05, 1.18, 0.13, 0.05, 0.07, shade(color, 0.9), 5, 3);
    }
    for (const sx of [-0.26, 0.26]) for (const sz of [-0.6, 0.58]) mb.addBox(sx, 0.0, sz, 0.16, 0.62, 0.18, shade(color, 0.88));
    mb.addBox(0, 0.9, -0.92, 0.07, 0.65, 0.07, shade(color, 0.82));
    mb.addSphere(0, 0.48, -0.98, 0.1, 0.16, 0.1, '#3a2e25', 5, 4);
  });
  const root = makeRenderEntity('cow', mesh, mats.world);
  app.root.addChild(root);
  return root;
}

// ---------------------------------------------------------------------------
// Vehicles
// ---------------------------------------------------------------------------
export function createVehicleEntity(app, gd, mats, cache, type, color, opts = {}) {
  const spec = VEHICLE_SPECS[type] || VEHICLE_SPECS.hatchback;
  const key = 'veh:' + type + '|' + color + '|' + JSON.stringify(opts);
  const mesh = makePartMesh(gd, cache, key, mb => addVehicleModel(mb, type, color, opts));
  const root = new pc.Entity('vehicle_' + type);
  const body = makeRenderEntity('body', mesh, mats.vehicle);
  root.addChild(body);

  // blob shadow
  const smesh = makePartMesh(gd, cache, 'veh_shadow:' + type, mb => {
    mb.addSphere(0, 0, 0, spec.width * 0.62, 0.015, spec.length * 0.56, '#000000', 14, 3);
  });
  const shadow = makeRenderEntity('shadow', smesh, getShadowMaterial(gd));
  shadow.setLocalPosition(0, 0.035, 0);
  root.addChild(shadow);

  // headlight beams (additive quads on the road ahead)
  const hb = new MeshBuilder();
  const bez = spec.length / 2;
  const far = 15 + spec.length * 1.2;
  const y = 0.09;
  const beamQuad = (xNear, wNear, xFar, wFar, zFar) => {
    hb.addQuad(
      [[xFar - wFar, y, zFar], [xFar + wFar, y, zFar], [xNear + wNear, y, bez], [xNear - wNear, y, bez]],
      '#fff0c0',
      [[0, 0], [1, 0], [1, 1], [0, 1]],
    );
  };
  beamQuad(-0.55, 0.35, -2.6, 1.9, far);
  beamQuad(0.55, 0.35, 2.6, 1.9, far);
  const beamMesh = hb.build(gd);
  const beamEnt = makeRenderEntity('beams', beamMesh, mats.beam);
  beamEnt.enabled = false;
  root.addChild(beamEnt);

  return { root, body, beams: beamEnt, beamMesh, type, spec, color, opts };
}

// ---------------------------------------------------------------------------
// Mission marker
// ---------------------------------------------------------------------------
export function createMarker(app, gd, cache, hexColor = '#f5b83d', scale = 1) {
  const root = new pc.Entity('marker');
  let mat = cache.get('markerMat:' + hexColor);
  if (!mat) {
    mat = new pc.StandardMaterial();
    mat.useLighting = false;
    mat.diffuse = new pc.Color(0, 0, 0);
    mat.emissive = new pc.Color(1, 1, 1);
    mat.emissiveVertexColor = true;
    mat.emissiveIntensity = 1.6;
    mat.cull = pc.CULLFACE_NONE;
    mat.update();
    cache.set('markerMat:' + hexColor, mat);
  }
  let beamMat = cache.get('markerBeam:' + hexColor);
  if (!beamMat) {
    beamMat = new pc.StandardMaterial();
    beamMat.useLighting = false;
    beamMat.diffuse = new pc.Color(0, 0, 0);
    beamMat.emissive = new pc.Color(1, 1, 1);
    beamMat.emissiveVertexColor = true;
    beamMat.emissiveIntensity = 1.1;
    beamMat.blendType = pc.BLEND_ADDITIVE;
    beamMat.depthWrite = false;
    beamMat.opacity = 0.55;
    beamMat.cull = pc.CULLFACE_NONE;
    beamMat.update();
    cache.set('markerBeam:' + hexColor, beamMat);
  }
  // beam columns
  const bb = new MeshBuilder();
  const bh = 22;
  for (let i = 0; i < 2; i++) {
    const a = i * Math.PI / 2;
    const cx = Math.cos(a) * 0.95, sz = Math.sin(a) * 0.95;
    bb.addQuad(
      [[cx, 0, sz], [-cx, 0, -sz], [-cx, bh, -sz], [cx, bh, sz]],
      hexColor,
      [[0, 1], [1, 1], [1, 0], [0, 0]],
    );
  }
  const beam = makeRenderEntity('beam', bb.build(gd), beamMat);
  root.addChild(beam);

  // ground ring
  const rb = new MeshBuilder();
  const segs = 28, rOut = 1.9 * scale, rIn = 1.42 * scale;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2, a1 = ((i + 1) / segs) * Math.PI * 2;
    const p = (a, r) => [Math.sin(a) * r, 0.09, Math.cos(a) * r];
    rb.addQuad([p(a1, rIn), p(a1, rOut), p(a0, rOut), p(a0, rIn)], hexColor, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  }
  const ring = makeRenderEntity('ring', rb.build(gd), mat);
  root.addChild(ring);

  // floating diamond
  const db = new MeshBuilder();
  const dy = 3.3, ds = 0.55 * scale;
  db.addPyramid(0, dy - ds, 0, ds * 1.7, ds * 1.7, ds * 1.7, hexColor, '#ffffff');
  db.addPyramid(0, dy, 0, ds * 1.7, ds * 1.7, ds * 1.7, hexColor, hexColor);
  // upside-down lower half by rotating a second pyramid (approx via another small pyramid)
  const diamond = makeRenderEntity('diamond', db.build(gd), mat);
  root.addChild(diamond);
  app.root.addChild(root);
  return { root, beam, ring, diamond, mat, beamMat, color: hexColor, scale };
}

export function updateMarker(marker, t, visible = true) {
  marker.root.enabled = visible;
  if (!visible) return;
  marker.diamond.setLocalEulerAngles(0, t * 90, 0);
  marker.diamond.setLocalPosition(0, Math.sin(t * 2.2) * 0.22, 0);
  marker.ring.setLocalEulerAngles(0, -t * 40, 0);
  marker.ring.setLocalScale(1 + Math.sin(t * 2.4) * 0.05, 1, 1 + Math.sin(t * 2.4) * 0.05);
}

// ---------------------------------------------------------------------------
// Weather (rain) and sky pieces
// ---------------------------------------------------------------------------
export function createRain(app, gd, mats) {
  const mb = new MeshBuilder();
  const drops = 150;
  let seed = 991;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < drops; i++) {
    for (let layer = 0; layer < 2; layer++) {
      const x = (rnd() - 0.5) * 44, z = (rnd() - 0.5) * 44;
      const y = layer * 20 + rnd() * 20;
      const len = 0.85, w = 0.022, slant = 0.16;
      mb.addQuad(
        [[x - w, y, z], [x + w, y, z], [x + w + slant, y + len, z], [x - w + slant, y + len, z]],
        '#cfe2ff', [[0, 0], [1, 0], [1, 1], [0, 1]],
      );
      mb.addQuad(
        [[x, y, z - w], [x, y, z + w], [x + slant, y + len, z + w], [x + slant, y + len, z - w]],
        '#cfe2ff', [[0, 0], [1, 0], [1, 1], [0, 1]],
      );
    }
  }
  const mesh = mb.build(gd);
  const mat = new pc.StandardMaterial();
  mat.useLighting = false;
  mat.diffuse = new pc.Color(0, 0, 0);
  mat.emissive = new pc.Color(0.78, 0.86, 1);
  mat.emissiveVertexColor = true;
  mat.emissiveIntensity = 1.25;
  mat.opacity = 0.42;
  mat.blendType = pc.BLEND_NORMAL;
  mat.depthWrite = false;
  mat.cull = pc.CULLFACE_NONE;
  mat.update();
  const mi = new pc.MeshInstance(mesh, mat);
  const e = new pc.Entity('rain');
  e.addComponent('render', { meshInstances: [mi], castShadows: false, receiveShadows: false });
  e.enabled = false;
  app.root.addChild(e);
  return { entity: e, material: mat, mesh };
}

export function createSky(app, gd, mats) {
  // Sun and moon billboards
  const sunMat = new pc.StandardMaterial();
  sunMat.useLighting = false;
  sunMat.diffuse = new pc.Color(0, 0, 0);
  sunMat.emissive = new pc.Color(1, 0.88, 0.62);
  sunMat.emissiveMap = mats.tex.glow;
  sunMat.blendType = pc.BLEND_ADDITIVE;
  sunMat.depthWrite = false;
  sunMat.depthTest = false;
  sunMat.cull = pc.CULLFACE_NONE;
  sunMat.opacity = 0.95;
  sunMat.update();
  const quad = (s) => {
    const b = new MeshBuilder();
    b.addQuad([[-s, -s, 0], [s, -s, 0], [s, s, 0], [-s, s, 0]], '#ffffff', [[0, 0], [1, 0], [1, 1], [0, 1]]);
    return b.build(gd);
  };
  const sunQ = quad(140);
  const moonQ = quad(75);
  const sunE = new pc.Entity('sunBillboard');
  sunE.addComponent('render', { meshInstances: [new pc.MeshInstance(sunQ, sunMat)], castShadows: false, receiveShadows: false });
  sunE.render.meshInstances[0].drawOrder = 10;
  app.root.addChild(sunE);
  const moonMat = new pc.StandardMaterial();
  moonMat.useLighting = false;
  moonMat.diffuse = new pc.Color(0, 0, 0);
  moonMat.emissive = new pc.Color(0.82, 0.88, 1);
  moonMat.emissiveMap = mats.tex.glow;
  moonMat.blendType = pc.BLEND_ADDITIVE;
  moonMat.depthWrite = false;
  moonMat.depthTest = false;
  moonMat.cull = pc.CULLFACE_NONE;
  moonMat.opacity = 0.85;
  moonMat.update();
  const moonE = new pc.Entity('moonBillboard');
  moonE.addComponent('render', { meshInstances: [new pc.MeshInstance(moonQ, moonMat)], castShadows: false, receiveShadows: false });
  moonE.render.meshInstances[0].drawOrder = 10;
  app.root.addChild(moonE);

  // Low-poly clouds drifting overhead
  const cloudMesh = (() => {
    const b = new MeshBuilder();
    const puffs = [[0, 0, 0, 26, 8, 17], [22, -1, 4, 21, 7, 15], [-23, -2, -3, 19, 6, 14], [8, 3, -7, 16, 6, 12], [-9, 2, 8, 15, 5, 11]];
    for (const [x, y, z, rx, ry, rz] of puffs) b.addSphere(x, y, z, rx, ry, rz, '#ffffff', 9, 5);
    return b.build(gd);
  })();
  const cloudMat = new pc.StandardMaterial();
  cloudMat.useLighting = false;
  cloudMat.diffuse = new pc.Color(0, 0, 0);
  cloudMat.emissive = new pc.Color(0.96, 0.97, 1);
  cloudMat.emissiveVertexColor = true;
  cloudMat.emissiveIntensity = 0.95;
  cloudMat.opacity = 0.8;
  cloudMat.blendType = pc.BLEND_NORMAL;
  cloudMat.depthWrite = false;
  cloudMat.cull = pc.CULLFACE_NONE;
  cloudMat.update();
  const clouds = [];
  const cloudDefs = [[-140, 330, -260, 1.6, 0.0], [180, 380, -180, 2.2, 1.7], [40, 310, 260, 1.8, 3.1], [-260, 360, 160, 2.0, 4.4], [320, 400, 120, 1.5, 5.2], [-40, 420, -60, 1.3, 2.6]];
  for (const [x, y, z, sc, ph] of cloudDefs) {
    const e = new pc.Entity('cloud');
    e.addComponent('render', { meshInstances: [new pc.MeshInstance(cloudMesh, cloudMat)], castShadows: false, receiveShadows: false });
    e.setLocalPosition(x, y, z);
    e.setLocalScale(sc, sc * 0.55, sc);
    app.root.addChild(e);
    clouds.push({ e, x, y, z, ph });
  }
  return { sunE, moonE, sunMat, moonMat, clouds, cloudMat, cloudMesh, sunQ, moonQ };
}
