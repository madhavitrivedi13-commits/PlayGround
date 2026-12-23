// World layout, terrain and deterministic helpers.
// The playable map is 10,000 m x 10,000 m (100 km^2) and is streamed in 256 m chunks.
// Coordinates: +X = east, +Z = south, +Y = up. One unit = one metre.

export const WORLD = {
  size: 10000, half: 5000, origin: -5120, chunk: 256, grid: 40,
};

export const SPAWN = { x: -103, z: -31.5, yaw: Math.PI / 2 };

export const ROAD_COORDS = [-308, -220, -132, -44, 44, 132, 220, 308];
export const SIDEWALK = 3.0;

export function roadHalf(c) {
  const a = Math.abs(c);
  if (a === 44) return 7.5;
  if (a === 132) return 6.2;
  return 5.2;
}

export function groundHeight(x, z) { return 0.06; }

// ---------------------------------------------------------------------------
// Roads
// ---------------------------------------------------------------------------
function buildRoadStrips() {
  const strips = [];
  let idx = 0;
  for (const c of ROAD_COORDS) {
    strips.push({ id: 'ch' + c, axis: 'x', c, a: -350, b: 350, half: roadHalf(c), kind: 'city', idx: idx++, lane: true });
  }
  for (const c of ROAD_COORDS) {
    strips.push({ id: 'cv' + c, axis: 'z', c, a: -350, b: 350, half: roadHalf(c), kind: 'city', idx: idx++, lane: true });
  }
  strips.push({ id: 'nh19', axis: 'x', c: -44, a: -5010, b: 5010, half: 7.5, kind: 'highway', idx: idx++, lane: true, skip: [[-350, 350]] });
  strips.push({ id: 'nh33', axis: 'z', c: 44, a: -5010, b: 5010, half: 7.5, kind: 'highway', idx: idx++, lane: true, skip: [[-350, 350]] });
  // The main rural road links the city's z=132 avenue to Rampur village, stopping at the village edge.
  // A southern loop (z=206) carries traffic around Balwant Singh's farm so the farmyard stays clear.
  strips.push({ id: 'ruralW', axis: 'x', c: 132, a: -3700, b: -624, half: 5.6, kind: 'rural', idx: idx++, lane: true });
  strips.push({ id: 'ruralSE', axis: 'x', c: 206, a: -624, b: -350, half: 5.0, kind: 'rural', idx: idx++, lane: true });
  strips.push({ id: 'farmTrack', axis: 'z', c: -517, a: 120, b: 206, half: 3.2, kind: 'rural', idx: idx++, lane: false });
  strips.push({ id: 'indE', axis: 'x', c: -132, a: 350, b: 4300, half: 6.0, kind: 'industrial', idx: idx++, lane: true });
  strips.push({ id: 'indConn', axis: 'z', c: 616, a: -360, b: -44, half: 5.0, kind: 'industrial', idx: idx++, lane: true });
  strips.push({ id: 'vil1', axis: 'z', c: -880, a: -140, b: 230, half: 4.4, kind: 'village', idx: idx++, lane: true });
  strips.push({ id: 'vil2', axis: 'z', c: -720, a: -108, b: 230, half: 4.4, kind: 'village', idx: idx++, lane: true });
  strips.push({ id: 'vil3', axis: 'x', c: 64, a: -950, b: -620, half: 4.2, kind: 'village', idx: idx++, lane: true });
  strips.push({ id: 'vil4', axis: 'x', c: 206, a: -950, b: -624, half: 4.0, kind: 'village', idx: idx++, lane: true });
  // A long countryside loop for free-roam driving north of the city.
  strips.push({ id: 'countryN', axis: 'x', c: -704, a: -2100, b: 2200, half: 5.0, kind: 'rural', idx: idx++, lane: true });
  strips.push({ id: 'countryW', axis: 'z', c: -1900, a: -1600, b: -704, half: 5.0, kind: 'rural', idx: idx++, lane: true });
  strips.push({ id: 'countryE', axis: 'z', c: 2100, a: -704, b: 600, half: 5.0, kind: 'rural', idx: idx++, lane: true });
  return strips;
}

export const ROAD_STRIPS = buildRoadStrips();

// Shortest distance from a point to any road corridor (0 when on the asphalt).
export function distToRoad(x, z) {
  let best = Infinity;
  for (let i = 0; i < ROAD_STRIPS.length; i++) {
    const s = ROAD_STRIPS[i];
    const along = s.axis === 'x' ? x : z;
    const perp = s.axis === 'x' ? z : x;
    const da = along < s.a ? s.a - along : (along > s.b ? along - s.b : 0);
    const dp = Math.abs(perp - s.c) - s.half;
    const d = dp <= 0 ? da : Math.hypot(da, Math.max(0, dp));
    if (d < best) best = d;
  }
  return best;
}

// Returns the road strip nearest to a point if within maxDist of its edge.
export function nearestRoad(x, z, maxDist = 18) {
  let best = null, bd = maxDist;
  for (const s of ROAD_STRIPS) {
    const along = s.axis === 'x' ? x : z;
    const perp = s.axis === 'x' ? z : x;
    const da = along < s.a ? s.a - along : (along > s.b ? along - s.b : 0);
    const dp = Math.max(0, Math.abs(perp - s.c) - s.half);
    const d = dp <= 0 ? da : Math.hypot(da, dp);
    if (d < bd) { bd = d; best = s; }
  }
  return best ? { strip: best, dist: bd } : null;
}

// ---------------------------------------------------------------------------
// Deterministic noise
// ---------------------------------------------------------------------------
export function hash2(x, z, seed = 1337) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(z | 0, 668265263) ^ Math.imul(seed | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function makeRng(seed) {
  let s = seed >>> 0;
  const rng = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  rng.range = (a, b) => a + rng() * (b - a);
  rng.int = (a, b) => Math.floor(a + rng() * (b - a + 1));
  rng.pick = arr => arr[Math.floor(rng() * arr.length)];
  rng.chance = p => rng() < p;
  return rng;
}

function smoothNoise(x, z, seed) {
  const xi = Math.floor(x), zi = Math.floor(z);
  const xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash2(xi, zi, seed), b = hash2(xi + 1, zi, seed);
  const c = hash2(xi, zi + 1, seed), d = hash2(xi + 1, zi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function fbm(x, z, oct = 4, seed = 7) {
  let amp = 0.5, freq = 1, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += smoothNoise(x * freq, z * freq, seed + i * 131) * amp;
    norm += amp; amp *= 0.5; freq *= 2.03;
  }
  return sum / norm;
}

export function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// Terrain
// ---------------------------------------------------------------------------
export const FLAT_ZONES = [
  { id: 'farm', x: -520, z: 160, r: 100 },
  { id: 'village', x: -820, z: 132, r: 225 },
];

export function inIndustrial(x, z) {
  return x > 430 && x < 990 && z > -450 && z < -66;
}

function zoneFlatten(x, z) {
  // City and industrial plateau are perfectly flat.
  if (Math.abs(x) < 364 && Math.abs(z) < 364) return 0;
  if (inIndustrial(x, z)) return 0;
  let f = 1;
  for (const zn of FLAT_ZONES) {
    const d = Math.hypot(x - zn.x, z - zn.z) / zn.r;
    f *= smoothstep(0.62, 1.0, d);
  }
  return f;
}

export function getTerrainHeight(x, z) {
  let flat = zoneFlatten(x, z);
  if (flat <= 0.0001) return 0;
  const r = Math.hypot(x, z);
  const edge = Math.max(Math.abs(x), Math.abs(z));
  const open = smoothstep(340, 1400, edge);
  let h = 0;
  if (flat > 0.0001) {
    const n = fbm(x * 0.0016 + 2.3, z * 0.0016 - 1.1, 4);
    h += Math.max(0, (n - 0.36)) * 38 * open;
    const ridge = Math.max(0, fbm(x * 0.00075 + 13.1, z * 0.00075 + 4.7, 4) - 0.44);
    h += ridge * smoothstep(800, 2500, r) * 260;
    h += smoothstep(3500, 5000, edge) * (50 + 170 * fbm(x * 0.0014 + 5, z * 0.0014 + 8, 3));
    // rolling hills outside the NCR-style plain
    h += Math.max(0, fbm(x * 0.004 + 9, z * 0.004 + 2, 3) - 0.48) * 22 * open;
  }
  // Keep a flat verge next to every road.
  const rd = distToRoad(x, z);
  flat *= smoothstep(1.0, 30, rd);
  return h * flat;
}

export function getGroundY(x, z) {
  return getTerrainHeight(x, z);
}

export function terrainColorAt(x, z, h) {
  if (Math.abs(x) < 364 && Math.abs(z) < 364) {
    const b = getBlockAt(x, z);
    if (!b) return [0.63, 0.58, 0.5];
    switch (blockTypeAt(b.bx, b.bz)) {
      case 'park': return [0.33, 0.46, 0.23];
      case 'temple': return [0.68, 0.58, 0.46];
      case 'plaza': return [0.64, 0.59, 0.52];
      case 'factory': return [0.42, 0.4, 0.37];
      case 'garage': return [0.54, 0.52, 0.49];
      case 'hospital': return [0.66, 0.66, 0.6];
      case 'bazaar': return [0.66, 0.55, 0.43];
      case 'apartments': return [0.47, 0.53, 0.37];
      case 'residential': return [0.53, 0.55, 0.4];
      default: return [0.61, 0.54, 0.43];
    }
  }
  if (inIndustrial(x, z)) return [0.42, 0.4, 0.37];
  const n = fbm(x * 0.012, z * 0.012, 3, 41);
  // green fields, dry scrub and earth
  const g = [0.38, 0.48, 0.22], dry = [0.6, 0.53, 0.33], earth = [0.5, 0.42, 0.29];
  const t = smoothstep(0.32, 0.68, n);
  let r = g[0] + (dry[0] - g[0]) * t, gg = g[1] + (dry[1] - g[1]) * t, b = g[2] + (dry[2] - g[2]) * t;
  if (h > 26) {
    const k = smoothstep(26, 150, h);
    r += (0.46 - r) * k; gg += (0.43 - gg) * k; b += (0.38 - b) * k;
  }
  if (h > 170) {
    const k = smoothstep(170, 320, h);
    r += (0.66 - r) * k; gg += (0.65 - gg) * k; b += (0.64 - b) * k;
  }
  return [r, gg, b];
}

// ---------------------------------------------------------------------------
// City blocks
// ---------------------------------------------------------------------------
export function blockSlabBounds(bx, bz) {
  const x0 = ROAD_COORDS[bx] + roadHalf(ROAD_COORDS[bx]);
  const x1 = ROAD_COORDS[bx + 1] - roadHalf(ROAD_COORDS[bx + 1]);
  const z0 = ROAD_COORDS[bz] + roadHalf(ROAD_COORDS[bz]);
  const z1 = ROAD_COORDS[bz + 1] - roadHalf(ROAD_COORDS[bz + 1]);
  return { x0, x1, z0, z1, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2 };
}

export function blockBounds(bx, bz) {
  const s = blockSlabBounds(bx, bz);
  return { ...s, ix0: s.x0 + SIDEWALK, ix1: s.x1 - SIDEWALK, iz0: s.z0 + SIDEWALK, iz1: s.z1 - SIDEWALK };
}

export function getBlockAt(x, z) {
  if (x < ROAD_COORDS[0] || x > ROAD_COORDS[7] || z < ROAD_COORDS[0] || z > ROAD_COORDS[7]) return null;
  let bx = -1, bz = -1;
  for (let i = 0; i < 7; i++) {
    if (x >= ROAD_COORDS[i] && x < ROAD_COORDS[i + 1]) bx = i;
    if (z >= ROAD_COORDS[i] && z < ROAD_COORDS[i + 1]) bz = i;
  }
  if (bx < 0 || bz < 0) return null;
  return { bx, bz };
}

export const SPECIAL_BLOCKS = {
  '2,2': 'devstore', '2,3': 'garage', '3,3': 'plaza', '4,4': 'bazaar',
  '1,1': 'hospital', '5,1': 'police', '4,5': 'cinema', '1,5': 'temple',
  '6,4': 'tech', '1,3': 'park', '3,4': 'apartments', '4,2': 'dhaba',
  '6,6': 'factory', '0,3': 'school', '5,3': 'hotel',
};

const GENERIC_TYPES = ['residential', 'market', 'houses', 'residential', 'office', 'houses', 'market', 'residential', 'apartments', 'houses'];

export function blockTypeAt(bx, bz) {
  const s = SPECIAL_BLOCKS[bx + ',' + bz];
  if (s) return s;
  return GENERIC_TYPES[Math.floor(hash2(bx, bz, 91) * GENERIC_TYPES.length)];
}

export const LANDMARKS = [
  { id: 'devstore', hi: 'देव जनरल स्टोर', en: 'DEV GENERAL STORE', x: -84, z: -60, icon: 'shop', color: '#f5b83d' },
  { id: 'garage', hi: 'सरदार मोटर्स', en: 'SARDAR MOTORS', x: -86, z: -29, icon: 'garage', color: '#58b7e8' },
  { id: 'plaza', hi: 'घंटा घर चौक', en: 'CLOCK TOWER CHOWK', x: 0, z: 0, icon: 'star', color: '#ffd166' },
  { id: 'bazaar', hi: 'चांदनी बाज़ार', en: 'CHANDNI BAZAAR', x: 88, z: 88, icon: 'bag', color: '#ff7b54' },
  { id: 'hospital', hi: 'सिविल अस्पताल', en: 'CIVIL HOSPITAL', x: -176, z: -176, icon: 'cross', color: '#ff5c5c' },
  { id: 'police', hi: 'कोतवाली थाना', en: 'KOTWALI POLICE', x: 176, z: -176, icon: 'shield', color: '#5c9dff' },
  { id: 'cinema', hi: 'मेट्रो सिनेमा', en: 'METRO CINEMA', x: 88, z: 176, icon: 'film', color: '#ffd166' },
  { id: 'temple', hi: 'हनुमान मंदिर', en: 'HANUMAN TEMPLE', x: -176, z: 176, icon: 'temple', color: '#ff9933' },
  { id: 'chai', hi: 'शर्मा जी की चाय', en: 'SHARMA CHAI', x: -166, z: 8, icon: 'cup', color: '#f5b83d' },
  { id: 'factory', hi: 'शक्ति मिल्स', en: 'SHAKTI MILLS', x: 264, z: 264, icon: 'factory', color: '#b0a79a' },
  { id: 'farm', hi: 'बलवंत सिंह का खेत', en: "BALWANT'S FARM", x: -520, z: 160, icon: 'field', color: '#9ac45a' },
  { id: 'village', hi: 'रामपुर गाँव', en: 'RAMPUR VILLAGE', x: -820, z: 132, icon: 'village', color: '#9ac45a' },
  { id: 'warehouse', hi: 'काली सेना गोदाम', en: 'KAALA SENA WAREHOUSE', x: 540, z: -150, icon: 'skull', color: '#ff5c5c' },
];

export const LANDMARK_BY_ID = Object.fromEntries(LANDMARKS.map(l => [l.id, l]));

export function getDistrictAt(x, z) {
  if (Math.hypot(x + 520, z - 160) < 95) return { hi: 'बलवंत सिंह का खेत', en: "BALWANT'S FARM", zone: 'farm' };
  if (Math.hypot(x + 820, z - 132) < 210) return { hi: 'रामपुर गाँव', en: 'RAMPUR VILLAGE', zone: 'village' };
  if (inIndustrial(x, z)) return { hi: 'औद्योगिक क्षेत्र', en: 'INDUSTRIAL AREA', zone: 'industrial' };
  if (Math.abs(x) < 364 && Math.abs(z) < 364) {
    if (Math.abs(x) < 50 && Math.abs(z) < 50) return { hi: 'घंटा घर चौक', en: 'CLOCK TOWER CHOWK', zone: 'city' };
    if (x < -35 && z < -20 && x > -150 && z > -150) return { hi: 'पुराना बाज़ार', en: 'OLD CITY BAZAAR', zone: 'city' };
    if (x > 35 && z > 35) return { hi: 'चांदनी बाज़ार', en: 'CHANDNI BAZAAR', zone: 'city' };
    return { hi: 'विकासपुर शहर', en: 'VIKASPUR CITY', zone: 'city' };
  }
  if (Math.hypot(x, z) > 1500) return { hi: 'सतपुड़ा पहाड़ियाँ', en: 'SATPURA HILLS', zone: 'hills' };
  return { hi: 'ग्रामीण इलाका', en: 'COUNTRYSIDE', zone: 'rural' };
}

export function clampToWorld(x, z) {
  const m = 4950;
  return [Math.max(-m, Math.min(m, x)), Math.max(-m, Math.min(m, z))];
}

export function formatDist(m) {
  if (m >= 1000) return (m / 1000).toFixed(1) + ' km';
  return Math.round(m) + ' m';
}

// Walkable surface height: raised city slabs, asphalt and countryside terrain.
export function groundYAt(x, z) {
  if (x > ROAD_COORDS[0] && x < ROAD_COORDS[7] && z > ROAD_COORDS[0] && z < ROAD_COORDS[7]) {
    const b = getBlockAt(x, z);
    if (b) {
      const bb = blockBounds(b.bx, b.bz);
      if (x >= bb.x0 && x <= bb.x1 && z >= bb.z0 && z <= bb.z1) {
        if (x >= bb.ix0 && x <= bb.ix1 && z >= bb.iz0 && z <= bb.iz1) return 0.175;
        return 0.14;
      }
      return 0.06;
    }
  }
  const h = getTerrainHeight(x, z);
  if (distToRoad(x, z) <= 0.4) return Math.max(h, 0) + 0.06;
  return h;
}

// Approximate asphalt surface height used when placing road props.
export function roadSurfaceY(x, z) {
  return getTerrainHeight(x, z) + 0.04;
}

// Returns the point on the nearest road corridor (used to park AI vehicles safely).
export function nearestRoadPoint(x, z, maxDist = 80) {
  const hit = nearestRoad(x, z, maxDist);
  if (!hit) return null;
  const s = hit.strip;
  const along = s.axis === 'x' ? x : z;
  const clamped = Math.max(s.a + 12, Math.min(s.b - 12, along));
  const perp = Math.max(s.c - s.half * 0.55, Math.min(s.c + s.half * 0.55, s.axis === 'x' ? z : x));
  return s.axis === 'x' ? { x: clamped, z: perp, strip: s } : { x: perp, z: clamped, strip: s };
}
