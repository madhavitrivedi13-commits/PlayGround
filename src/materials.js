// Procedural textures and shared materials. No external images are required.
import { pc } from './pc.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function makeTexture(gd, cv, opts = {}) {
  const tex = new pc.Texture(gd, {
    name: opts.name || 'procedural',
    width: cv.width,
    height: cv.height,
    format: pc.PIXELFORMAT_RGBA8,
    mipmaps: opts.mipmaps !== false,
    minFilter: opts.minFilter ?? pc.FILTER_LINEAR_MIPMAP_LINEAR,
    magFilter: pc.FILTER_LINEAR,
    addressU: opts.clamp ? pc.ADDRESS_CLAMP_TO_EDGE : pc.ADDRESS_REPEAT,
    addressV: opts.clamp ? pc.ADDRESS_CLAMP_TO_EDGE : pc.ADDRESS_REPEAT,
    anisotropy: opts.anisotropy ?? 4,
  });
  tex.setSource(cv);
  return tex;
}

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function plasterCanvas() {
  const c = canvas(256, 256), g = c.getContext('2d');
  const img = g.createImageData(256, 256), d = img.data, rnd = seededRandom(11);
  for (let i = 0; i < 256 * 256; i++) {
    const n = 228 + (rnd() - 0.5) * 34;
    d[i * 4] = n; d[i * 4 + 1] = n - 2; d[i * 4 + 2] = n - 7; d[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // subtle trowel streaks
  for (let i = 0; i < 42; i++) {
    g.strokeStyle = `rgba(${rnd() > 0.5 ? '255,255,250' : '90,78,64'},${0.03 + rnd() * 0.045})`;
    g.lineWidth = 1 + rnd() * 3;
    g.beginPath();
    const x = rnd() * 256, y = rnd() * 256;
    g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 70, y + (rnd() - 0.5) * 32);
    g.stroke();
  }
  // stains
  for (let i = 0; i < 12; i++) {
    const x = rnd() * 256, y = rnd() * 256, r = 12 + rnd() * 36;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(70,58,45,0.09)'); gr.addColorStop(1, 'rgba(70,58,45,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return c;
}

function asphaltCanvas() {
  const c = canvas(256, 256), g = c.getContext('2d');
  const img = g.createImageData(256, 256), d = img.data, rnd = seededRandom(29);
  for (let i = 0; i < 256 * 256; i++) {
    const n = 96 + (rnd() - 0.5) * 42;
    d[i * 4] = n; d[i * 4 + 1] = n + 1; d[i * 4 + 2] = n + 5; d[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  for (let i = 0; i < 7; i++) {
    g.strokeStyle = 'rgba(25,25,28,0.35)'; g.lineWidth = 1;
    g.beginPath();
    let x = rnd() * 256, y = rnd() * 256; g.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 32; y += rnd() * 18; g.lineTo(x, y); }
    g.stroke();
  }
  // tar patches
  for (let i = 0; i < 3; i++) {
    g.fillStyle = 'rgba(35,36,40,0.20)';
    g.fillRect(rnd() * 220, rnd() * 220, 20 + rnd() * 30, 8 + rnd() * 18);
  }
  return c;
}

function terrainCanvas() {
  const c = canvas(256, 256), g = c.getContext('2d');
  const img = g.createImageData(256, 256), d = img.data, rnd = seededRandom(53);
  for (let i = 0; i < 256 * 256; i++) {
    const n = 220 + (rnd() - 0.5) * 46;
    d[i * 4] = n + 4; d[i * 4 + 1] = n; d[i * 4 + 2] = n - 8; d[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  for (let i = 0; i < 120; i++) {
    g.strokeStyle = rnd() > 0.5 ? 'rgba(60,72,36,0.20)' : 'rgba(255,244,208,0.16)';
    g.lineWidth = 1 + rnd() * 2;
    const x = rnd() * 256, y = rnd() * 256;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 8, y - 4 - rnd() * 10); g.stroke();
  }
  return c;
}

function glowCanvas() {
  const c = canvas(128, 128), g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.18, 'rgba(255,236,190,0.85)');
  gr.addColorStop(0.45, 'rgba(255,190,100,0.28)');
  gr.addColorStop(1, 'rgba(255,160,60,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return c;
}

function beamCanvas() {
  const c = canvas(64, 256), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 256, 0, 0);
  gr.addColorStop(0, 'rgba(255,255,255,0.95)');
  gr.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  gr.addColorStop(0.7, 'rgba(255,255,255,0.16)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  // soften the left and right edges
  const side = g.createLinearGradient(0, 0, 64, 0);
  side.addColorStop(0, 'rgba(0,0,0,1)'); side.addColorStop(0.3, 'rgba(0,0,0,0)');
  side.addColorStop(0.7, 'rgba(0,0,0,0)'); side.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = side; g.fillRect(0, 0, 64, 256);
  return c;
}

function smokeCanvas() {
  const c = canvas(128, 128), g = c.getContext('2d');
  const rnd = seededRandom(77);
  for (let i = 0; i < 14; i++) {
    const x = 40 + rnd() * 48, y = 40 + rnd() * 48, r = 18 + rnd() * 26;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(80,80,84,0.28)'); gr.addColorStop(1, 'rgba(80,80,84,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return c;
}

export function createMaterials(gd) {
  const tex = {
    plaster: makeTexture(gd, plasterCanvas(), { name: 'plaster' }),
    asphalt: makeTexture(gd, asphaltCanvas(), { name: 'asphalt' }),
    terrain: makeTexture(gd, terrainCanvas(), { name: 'terrain' }),
    glow: makeTexture(gd, glowCanvas(), { name: 'glow', clamp: true, mipmaps: false, anisotropy: 1 }),
    beam: makeTexture(gd, beamCanvas(), { name: 'beam', clamp: true, mipmaps: false, anisotropy: 1 }),
    smoke: makeTexture(gd, smokeCanvas(), { name: 'smoke', clamp: true, mipmaps: false, anisotropy: 1 }),
  };

  const world = new pc.StandardMaterial();
  world.name = 'World';
  world.diffuse = new pc.Color(1, 1, 1);
  world.diffuseMap = tex.plaster;
  world.diffuseVertexColor = true;
  world.useMetalness = true;
  world.metalness = 0.0;
  world.gloss = 0.18;
  world.update();

  const road = new pc.StandardMaterial();
  road.name = 'Road';
  road.diffuse = new pc.Color(0.84, 0.84, 0.86);
  road.diffuseMap = tex.asphalt;
  road.diffuseVertexColor = true;
  road.useMetalness = true;
  road.metalness = 0.08;
  road.gloss = 0.42;
  road.update();

  const terrain = new pc.StandardMaterial();
  terrain.name = 'Terrain';
  terrain.diffuse = new pc.Color(1, 1, 1);
  terrain.diffuseMap = tex.terrain;
  terrain.diffuseVertexColor = true;
  terrain.useMetalness = true;
  terrain.metalness = 0.0;
  terrain.gloss = 0.06;
  terrain.update();

  const solid = new pc.StandardMaterial();
  solid.name = 'Solid';
  solid.diffuse = new pc.Color(1, 1, 1);
  solid.diffuseVertexColor = true;
  solid.useMetalness = true;
  solid.metalness = 0.25;
  solid.gloss = 0.62;
  solid.update();

  const vehicle = new pc.StandardMaterial();
  vehicle.name = 'Vehicle';
  vehicle.diffuse = new pc.Color(1, 1, 1);
  vehicle.diffuseVertexColor = true;
  vehicle.diffuseMap = tex.plaster;
  vehicle.useMetalness = true;
  vehicle.metalness = 0.38;
  vehicle.gloss = 0.74;
  vehicle.update();

  const lit = new pc.StandardMaterial();
  lit.name = 'LitWindows';
  lit.diffuse = new pc.Color(0.04, 0.035, 0.03);
  lit.diffuseVertexColor = true;
  lit.emissive = new pc.Color(1, 0.82, 0.55);
  lit.emissiveVertexColor = true;
  lit.emissiveIntensity = 0.06;
  lit.useMetalness = true;
  lit.metalness = 0.1;
  lit.gloss = 0.6;
  lit.update();

  const glow = new pc.StandardMaterial();
  glow.name = 'Glow';
  glow.useLighting = false;
  glow.diffuse = new pc.Color(0, 0, 0);
  glow.emissive = new pc.Color(1, 1, 1);
  glow.emissiveMap = tex.glow;
  glow.emissiveVertexColor = true;
  glow.emissiveIntensity = 1.5;
  glow.blendType = pc.BLEND_ADDITIVE;
  glow.depthWrite = false;
  glow.opacity = 0.85;
  glow.cull = pc.CULLFACE_NONE;
  glow.update();

  const beam = new pc.StandardMaterial();
  beam.name = 'Beam';
  beam.useLighting = false;
  beam.diffuse = new pc.Color(0, 0, 0);
  beam.emissive = new pc.Color(1, 1, 1);
  beam.emissiveMap = tex.beam;
  beam.emissiveVertexColor = true;
  beam.emissiveIntensity = 1.25;
  beam.blendType = pc.BLEND_ADDITIVE;
  beam.depthWrite = false;
  beam.opacity = 0.72;
  beam.cull = pc.CULLFACE_NONE;
  beam.update();

  const smoke = new pc.StandardMaterial();
  smoke.name = 'Smoke';
  smoke.useLighting = false;
  smoke.diffuse = new pc.Color(0, 0, 0);
  smoke.emissive = new pc.Color(0.8, 0.8, 0.85);
  smoke.emissiveMap = tex.smoke;
  smoke.blendType = pc.BLEND_NORMAL;
  smoke.depthWrite = false;
  smoke.opacity = 0.75;
  smoke.cull = pc.CULLFACE_NONE;
  smoke.update();

  return { tex, world, road, terrain, solid, vehicle, lit, glow, beam, smoke };
}

// Signboard with real Devanagari + Latin lettering rendered into a texture.
export function createSignMaterial(gd, text, sub, opts = {}) {
  const { bg = '#b3261e', fg = '#fff4d6', accent = '#f5b83d', width = 512, height = 160, font = "700 72px 'Hind', 'Barlow Condensed', sans-serif" } = opts;
  const c = canvas(width, height), g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, width, height);
  g.strokeStyle = accent; g.lineWidth = 8; g.strokeRect(8, 8, width - 16, height - 16);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = font;
  g.fillText(text, width / 2, sub ? height * 0.43 : height * 0.52, width - 44);
  if (sub) {
    g.font = "600 30px 'Barlow Condensed', sans-serif";
    g.fillStyle = accent;
    g.fillText(sub, width / 2, height * 0.8, width - 48);
  }
  const tex = makeTexture(gd, c, { name: 'sign_' + text, clamp: true, anisotropy: 4 });
  const mat = new pc.StandardMaterial();
  mat.diffuse = new pc.Color(0.45, 0.45, 0.45);
  mat.diffuseMap = tex;
  mat.emissive = new pc.Color(1, 0.93, 0.8);
  mat.emissiveMap = tex;
  mat.emissiveIntensity = 0.35;
  mat.useMetalness = true;
  mat.metalness = 0.1;
  mat.gloss = 0.35;
  mat.update();
  mat._isSign = true;
  return mat;
}

export function createTextTexture(gd, draw, w = 256, h = 256) {
  const c = canvas(w, h); draw(c.getContext('2d'), w, h);
  return makeTexture(gd, c, { clamp: true });
}
