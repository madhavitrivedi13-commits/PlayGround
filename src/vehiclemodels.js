// Hand-modelled low-poly Indian vehicles, built with the shared MeshBuilder.
// Local space: +Z is the front of the vehicle, origin on the ground.
import { shade, mix } from './meshbuilder.js';

const GLASS = '#17242e';
const GLASS2 = '#213543';
const TIRE = '#141517';
const CHROME = '#c9ced2';
const DARK = '#2a2d30';

function wheel(mb, x, y, z, r, w, hub = '#b9bec3', side = 1) {
  mb.addSphere(x, y, z, w, r, r, TIRE, 9, 5);
  mb.addSphere(x + side * (w + 0.015), y, z, 0.055, r * 0.56, r * 0.56, hub, 8, 4);
  mb.addSphere(x - side * (w + 0.015), y, z, 0.055, r * 0.56, r * 0.56, hub, 8, 4);
}

function bars(mb, x, y, z, w, h, n, col, axis = 'x') {
  for (let i = 0; i < n; i++) {
    if (axis === 'x') mb.addBox(x - w / 2 + (i + 0.5) * (w / n), y, z, w / n * 0.3, h, 0.07, col);
    else mb.addBox(x, y, z - w / 2 + (i + 0.5) * (w / n), 0.07, h, w / n * 0.3, col);
  }
}

function glassBox(mb, x, y, z, w, h, d, col = GLASS) {
  mb.addBox(x, y, z, w, h, d, col);
}

export const VEHICLE_SPECS = {
  jeep: { name: 'Sardar Jeep', hi: 'सरदार जीप', maxSpeed: 29, accel: 13, brake: 24, handling: 1.25, grip: 7, length: 4.3, width: 2.0, radius: 1.35, horn: 310, mass: 1.2, camDist: 8.5, camHeight: 3.7 },
  auto: { name: 'Pili Autorickshaw', hi: 'पीली ऑटो', maxSpeed: 19, accel: 10, brake: 22, handling: 1.85, grip: 8, length: 3.1, width: 1.55, radius: 1.0, horn: 520, mass: 0.7, camDist: 7.2, camHeight: 3.3 },
  bike: { name: 'Rajdoot 350', hi: 'राजदूत बाइक', maxSpeed: 34, accel: 17, brake: 26, handling: 1.6, grip: 6, length: 2.2, width: 0.85, radius: 0.8, horn: 620, mass: 0.45, camDist: 6.2, camHeight: 2.9 },
  taxi: { name: 'Ambassador Taxi', hi: 'एम्बेसडर टैक्सी', maxSpeed: 27, accel: 11, brake: 23, handling: 1.25, grip: 7, length: 4.65, width: 1.85, radius: 1.35, horn: 390, mass: 1.1, camDist: 9, camHeight: 3.7 },
  truck: { name: 'Horn OK Please Truck', hi: 'हॉर्न ओके प्लीज़ ट्रक', maxSpeed: 21, accel: 7, brake: 18, handling: 0.8, grip: 6, length: 7.6, width: 2.6, radius: 2.0, horn: 170, mass: 2.6, camDist: 13, camHeight: 5.0 },
  suv: { name: 'Maharaja SUV', hi: 'महाराजा एसयूवी', maxSpeed: 36, accel: 15, brake: 27, handling: 1.3, grip: 8, length: 4.9, width: 2.05, radius: 1.45, horn: 360, mass: 1.4, camDist: 9.5, camHeight: 4.0 },
  sports: { name: 'Kaali Coupe', hi: 'काली कूपे', maxSpeed: 47, accel: 21, brake: 32, handling: 1.55, grip: 9.5, length: 4.6, width: 2.05, radius: 1.4, horn: 460, mass: 0.95, camDist: 9.2, camHeight: 3.3 },
  hatchback: { name: 'Chhoti Car', hi: 'छोटी कार', maxSpeed: 24, accel: 9.5, brake: 21, handling: 1.5, grip: 8, length: 3.7, width: 1.7, radius: 1.1, horn: 440, mass: 0.85, camDist: 8.0, camHeight: 3.4 },
  van: { name: 'Delivery Van', hi: 'डिलीवरी वैन', maxSpeed: 22, accel: 8.5, brake: 20, handling: 1.05, grip: 7, length: 4.8, width: 2.05, radius: 1.45, horn: 300, mass: 1.5, camDist: 9.2, camHeight: 4.0 },
};

export function addJeep(mb, color = '#44583a', o = {}) {
  const roof = o.roof || shade(color, 0.55);
  mb.addBox(0, 0.46, 0, 1.86, 0.58, 4.0, color, { uv: 0.3 });
  mb.addBox(0, 0.92, 1.34, 1.72, 0.22, 1.34, color, { uv: 0.3 });
  mb.addBox(0, 0.4, 2.02, 1.92, 0.22, 0.16, DARK);
  mb.addBox(0, 0.4, -2.02, 1.92, 0.22, 0.16, DARK);
  mb.addBox(0, 0.74, 2.01, 1.12, 0.38, 0.08, '#2f3336');
  bars(mb, 0, 0.78, 2.06, 1.0, 0.3, 5, '#7f868b');
  mb.addSphere(-0.62, 1.02, 2.04, 0.19, 0.19, 0.1, '#ffe6a3', 8, 4);
  mb.addSphere(0.62, 1.02, 2.04, 0.19, 0.19, 0.1, '#ffe6a3', 8, 4);
  mb.addSphere(-0.82, 1.0, -2.03, 0.12, 0.1, 0.08, '#c9281e', 7, 4);
  mb.addSphere(0.82, 1.0, -2.03, 0.12, 0.1, 0.08, '#c9281e', 7, 4);
  // cabin
  glassBox(mb, 0, 1.14, -0.62, 1.68, 0.68, 2.18, GLASS);
  for (const sx of [-0.86, 0.86]) for (const sz of [-1.72, -0.62, 0.5]) mb.addBox(sx, 1.1, sz, 0.13, 0.78, 0.13, color);
  mb.addBox(0, 1.86, -0.64, 2.0, 0.14, 2.55, roof, { uv: 0.3 });
  glassBox(mb, 0, 1.12, 0.56, 1.56, 0.7, 0.09, GLASS2);
  // side canvas/bars
  for (const sx of [-0.92, 0.92]) mb.addBox(sx, 0.98, -0.62, 0.08, 0.1, 2.2, roof);
  // spare wheel
  mb.addSphere(0, 1.1, -2.09, 0.17, 0.42, 0.42, TIRE, 9, 5);
  mb.addSphere(0, 1.1, -2.13, 0.09, 0.22, 0.22, CHROME, 7, 4);
  // bumpers/step
  mb.addBox(0, 0.28, 2.12, 1.86, 0.12, 0.16, '#30353a');
  mb.addBox(0, 0.28, -2.1, 1.86, 0.12, 0.16, '#30353a');
  for (const sx of [-0.98, 0.98]) mb.addBox(sx, 0.3, 0, 0.14, 0.1, 2.4, '#30353a');
  wheel(mb, -0.88, 0.43, 1.32, 0.43, 0.16, '#aeb3b7', 1);
  wheel(mb, 0.88, 0.43, 1.32, 0.43, 0.16, '#aeb3b7', -1);
  wheel(mb, -0.88, 0.43, -1.3, 0.43, 0.16, '#aeb3b7', 1);
  wheel(mb, 0.88, 0.43, -1.3, 0.43, 0.16, '#aeb3b7', -1);
  if (o.bar) {
    mb.addBox(0, 1.97, -0.3, 1.1, 0.14, 0.32, '#1e5bd6');
    mb.addBox(-0.3, 2.11, -0.3, 0.42, 0.09, 0.24, '#ff3b30');
    mb.addBox(0.3, 2.11, -0.3, 0.42, 0.09, 0.24, '#2f7bff');
    if (o.police) {
      mb.addBox(0, 0.86, -0.3, 1.9, 0.24, 1.3, '#1c4fa3');
      mb.addBox(0, 1.66, -0.64, 1.2, 0.12, 0.34, '#f4f6f8');
    }
  }
}

export function addAuto(mb, color = '#f2c11c') {
  const green = '#1f7a4d';
  mb.addBox(0, 0.32, -0.62, 1.4, 0.5, 1.68, color, { uv: 0.3 });
  mb.addBox(0, 0.62, -0.62, 1.43, 0.14, 1.7, green);
  mb.addBox(0, 0.78, -0.62, 1.3, 0.12, 1.5, '#4a2b25');
  mb.addBox(0, 0.92, -1.15, 1.34, 0.42, 0.22, '#7c2d2d');
  mb.addBox(0, 0.36, 0.86, 0.62, 0.86, 0.82, color, { uv: 0.3 });
  mb.addBox(0, 0.92, 1.0, 0.52, 0.26, 0.5, color, { pitch: -0.28 });
  glassBox(mb, 0, 1.2, 1.08, 0.52, 0.42, 0.07, GLASS2, 0.2);
  mb.addBox(0, 1.05, 0.58, 0.72, 0.06, 0.06, DARK);
  mb.addSphere(0, 0.95, 1.28, 0.16, 0.16, 0.1, '#fff0b8', 8, 4);
  mb.addBox(0, 0.14, 1.28, 0.16, 0.48, 0.5, '#2a2d30');
  // canopy
  mb.addBox(0, 1.66, -0.55, 1.52, 0.12, 1.95, green, { uv: 0.3 });
  mb.addBox(0, 1.64, -0.55, 1.56, 0.1, 1.98, '#f5d76e');
  for (const sx of [-0.68, 0.68]) for (const sz of [-1.42, 0.25]) mb.addBox(sx, 0.76, sz, 0.08, 0.9, 0.08, green);
  mb.addBox(0, 0.3, -1.48, 1.44, 0.16, 0.14, '#30353a');
  mb.addSphere(0, 0.78, -1.5, 0.1, 0.1, 0.07, '#d12c20', 7, 4);
  wheel(mb, 0, 0.33, 1.24, 0.33, 0.09, '#aeb3b7', 1);
  wheel(mb, -0.68, 0.34, -0.98, 0.34, 0.12, '#aeb3b7', 1);
  wheel(mb, 0.68, 0.34, -0.98, 0.34, 0.12, '#aeb3b7', -1);
}

export function addBike(mb, color = '#b3261e') {
  mb.addBox(0, 0.62, 0.12, 0.36, 0.3, 0.74, color, { uv: 0.3 });
  mb.addBox(0, 0.42, -0.04, 0.34, 0.36, 0.52, '#42484d');
  mb.addBox(0, 0.47, 0.32, 0.42, 0.32, 0.24, '#585f65');
  mb.addBox(0, 0.86, -0.38, 0.32, 0.12, 0.78, '#16181a');
  mb.addBox(0, 0.56, -0.52, 0.2, 0.12, 0.5, color);
  for (const sx of [-0.1, 0.1]) mb.addBox(sx, 0.38, 0.62, 0.055, 0.68, 0.055, '#adb3b8', { pitch: 0.28 });
  mb.addBox(0, 1.03, 0.5, 0.72, 0.05, 0.06, '#1d2022');
  mb.addSphere(0, 0.93, 0.72, 0.17, 0.17, 0.1, '#fff0b8', 8, 4);
  mb.addSphere(0, 0.7, -0.9, 0.1, 0.08, 0.06, '#d12c20', 7, 4);
  mb.addBox(0, 0.34, -0.45, 0.07, 0.07, 0.85, CHROME);
  mb.addSphere(0.24, 0.74, -0.3, 0.09, 0.09, 0.9, '#aeb3b7', 7, 4);
  mb.addSphere(-0.12, 0.34, 0.75, 0.085, 0.34, 0.34, TIRE, 9, 5);
  mb.addSphere(0.12, 0.34, 0.75, 0.085, 0.34, 0.34, TIRE, 9, 5);
  mb.addSphere(-0.11, 0.34, -0.72, 0.1, 0.34, 0.34, TIRE, 9, 5);
  mb.addSphere(0.11, 0.34, -0.72, 0.1, 0.34, 0.34, TIRE, 9, 5);
}

export function addTaxi(mb, color = '#ecd9a8') {
  const roof = '#20252a';
  mb.addBox(0, 0.42, 0, 1.78, 0.52, 4.46, color, { uv: 0.3 });
  mb.addBox(0, 0.9, 1.5, 1.68, 0.16, 1.36, color, { uv: 0.3 });
  mb.addBox(0, 0.9, -1.72, 1.68, 0.17, 1.02, color, { uv: 0.3 });
  mb.addBox(0, 0.34, 2.25, 1.86, 0.14, 0.14, CHROME);
  mb.addBox(0, 0.34, -2.25, 1.86, 0.14, 0.14, CHROME);
  // cabin glass and roof
  glassBox(mb, 0, 1.07, -0.28, 1.62, 0.56, 2.2, GLASS);
  for (const sx of [-0.82, 0.82]) for (const sz of [-1.38, 0.8]) mb.addBox(sx, 1.06, sz, 0.1, 0.62, 0.1, color);
  mb.addBox(0, 1.63, -0.3, 1.68, 0.12, 2.18, roof, { uv: 0.3 });
  glassBox(mb, 0, 1.06, 0.86, 1.5, 0.58, 0.08, GLASS2, 0.2);
  glassBox(mb, 0, 1.06, -1.43, 1.48, 0.54, 0.08, GLASS2);
  // grille (Ambassador's tall chrome face)
  mb.addBox(0, 0.58, 2.21, 0.92, 0.42, 0.07, '#34393d');
  bars(mb, 0, 0.62, 2.26, 0.82, 0.34, 6, CHROME);
  mb.addSphere(-0.64, 0.75, 2.22, 0.17, 0.17, 0.09, '#fff1c2', 8, 4);
  mb.addSphere(0.64, 0.75, 2.22, 0.17, 0.17, 0.09, '#fff1c2', 8, 4);
  mb.addSphere(-0.64, 0.74, -2.24, 0.1, 0.2, 0.08, '#c9281e', 7, 4);
  mb.addSphere(0.64, 0.74, -2.24, 0.1, 0.2, 0.08, '#c9281e', 7, 4);
  // roof taxi sign
  mb.addBox(0, 1.75, 0.1, 0.66, 0.2, 0.26, '#ffd23f');
  mb.addBox(0, 1.8, 0.1, 0.5, 0.1, 0.28, '#2a2415');
  // door stripe / handles
  for (const sx of [-0.9, 0.9]) {
    mb.addBox(sx, 0.62, -0.2, 0.03, 0.08, 2.0, roof);
    for (const sz of [-0.55, 0.25]) mb.addBox(sx, 0.82, sz, 0.04, 0.05, 0.22, CHROME);
  }
  wheel(mb, -0.82, 0.35, 1.42, 0.35, 0.14, '#c4c9cd', 1);
  wheel(mb, 0.82, 0.35, 1.42, 0.35, 0.14, '#c4c9cd', -1);
  wheel(mb, -0.82, 0.35, -1.4, 0.35, 0.14, '#c4c9cd', 1);
  wheel(mb, 0.82, 0.35, -1.4, 0.35, 0.14, '#c4c9cd', -1);
}

export function addTruck(mb, color = '#f08c1a') {
  const cargo = '#1e7f88';
  const accent = '#e63946';
  // chassis
  mb.addBox(0, 0.42, 0, 2.1, 0.26, 7.2, '#31363a');
  // cargo body
  mb.addBox(0, 0.86, -1.35, 2.46, 2.05, 4.85, cargo, { uv: 0.3 });
  mb.addBox(0, 2.91, -1.35, 2.55, 0.14, 4.95, '#d9c9a4');
  // painted panels and decorative bands
  mb.addBox(0, 0.86, -1.35, 2.5, 0.34, 4.9, accent);
  mb.addBox(0, 2.42, -1.35, 2.5, 0.26, 4.9, '#ffd166');
  for (const sx of [-1.245, 1.245]) {
    mb.addBox(sx, 1.32, -1.35, 0.04, 0.2, 4.3, '#f4e3c1');
    mb.addBox(sx, 2.05, -1.35, 0.04, 0.16, 4.3, accent);
    for (let i = 0; i < 3; i++) mb.addBox(sx, 1.52, -3.0 + i * 1.65, 0.05, 0.65, 0.85, ['#f4a261', '#e9c46a', '#8ecae6'][i]);
  }
  // rear doors
  mb.addBox(0, 0.95, -3.8, 2.46, 1.95, 0.08, '#17656d');
  mb.addBox(0, 0.95, -3.86, 0.08, 1.95, 0.05, '#d9c9a4');
  // cab
  mb.addBox(0, 0.66, 2.55, 2.34, 1.75, 2.05, color, { uv: 0.3 });
  mb.addBox(0, 2.41, 2.5, 2.38, 0.18, 2.15, shade(color, 1.12));
  glassBox(mb, 0, 1.55, 3.6, 2.08, 0.66, 0.08, GLASS2, 0.2);
  for (const sx of [-1.18, 1.18]) {
    glassBox(mb, sx, 1.58, 2.55, 0.06, 0.64, 1.25, GLASS);
    mb.addBox(sx * 1.01, 0.66, 2.55, 0.06, 0.42, 1.95, accent);
    // mirrors
    mb.addBox(sx * 1.16, 1.62, 3.42, 0.22, 0.3, 0.08, '#272b2e');
  }
  // bumper, grille, headlights
  mb.addBox(0, 0.48, 3.65, 2.38, 0.3, 0.2, '#d9d3c4');
  mb.addBox(0, 0.9, 3.6, 1.5, 0.5, 0.08, '#2b3035');
  bars(mb, 0, 0.94, 3.66, 1.4, 0.42, 6, CHROME);
  mb.addSphere(-0.84, 1.24, 3.62, 0.19, 0.19, 0.1, '#fff0b8', 8, 4);
  mb.addSphere(0.84, 1.24, 3.62, 0.19, 0.19, 0.1, '#fff0b8', 8, 4);
  // indian truck roof decor + hanging garland
  mb.addBox(0, 2.59, 2.55, 1.7, 0.18, 1.2, '#f4a261');
  mb.addSphere(0, 2.76, 3.2, 0.5, 0.26, 0.2, '#ffd166', 8, 4);
  for (const sx of [-0.5, 0.5]) mb.addSphere(sx, 2.6, 3.5, 0.16, 0.16, 0.16, '#e63946', 7, 4);
  // exhaust stack & fuel tank
  mb.addCylinder(1.25, 1.1, 1.7, 0.07, 0.07, 2.1, 6, '#9aa0a5');
  mb.addBox(-1.2, 0.35, 0.4, 0.34, 0.38, 1.1, '#899096');
  // wheels: front axle + two rear axles
  wheel(mb, -1.14, 0.52, 2.62, 0.52, 0.2, '#b9bec3', 1);
  wheel(mb, 1.14, 0.52, 2.62, 0.52, 0.2, '#b9bec3', -1);
  for (const sz of [-2.45, -1.3]) {
    wheel(mb, -1.14, 0.52, sz, 0.52, 0.22, '#b9bec3', 1);
    wheel(mb, 1.14, 0.52, sz, 0.52, 0.22, '#b9bec3', -1);
  }
}

export function addSuv(mb, color = '#f1f1ec') {
  const roof = '#1d2125';
  mb.addBox(0, 0.46, 0, 1.94, 0.66, 4.74, color, { uv: 0.3 });
  mb.addBox(0, 1.02, 1.58, 1.86, 0.18, 1.38, color, { uv: 0.3 });
  mb.addBox(0, 1.08, -0.32, 1.82, 0.62, 2.98, GLASS);
  for (const sx of [-0.92, 0.92]) for (const sz of [-1.72, -0.35, 0.95]) mb.addBox(sx, 1.06, sz, 0.11, 0.68, 0.13, color);
  mb.addBox(0, 1.71, -0.35, 1.9, 0.14, 3.08, color, { uv: 0.3 });
  mb.addBox(0, 1.85, -0.35, 1.45, 0.06, 2.3, '#2e3337');
  glassBox(mb, 0, 1.1, 1.02, 1.68, 0.64, 0.09, GLASS2, 0.22);
  glassBox(mb, 0, 1.1, -1.82, 1.66, 0.6, 0.09, GLASS2);
  // grille and LED lights
  mb.addBox(0, 0.78, 2.38, 1.15, 0.36, 0.07, '#191c1f');
  bars(mb, 0, 0.82, 2.42, 1.05, 0.28, 5, CHROME);
  for (const sx of [-0.68, 0.68]) mb.addBox(sx, 0.94, 2.38, 0.38, 0.12, 0.06, '#f7fbff');
  for (const sx of [-0.72, 0.72]) mb.addBox(sx, 0.95, -2.38, 0.34, 0.14, 0.06, '#e03131');
  mb.addBox(0, 0.32, 2.4, 1.96, 0.18, 0.14, '#383d42');
  mb.addBox(0, 0.32, -2.4, 1.96, 0.18, 0.14, '#383d42');
  for (const sx of [-1.0, 1.0]) mb.addBox(sx, 0.25, 0, 0.1, 0.08, 2.5, '#3c4145');
  wheel(mb, -0.92, 0.42, 1.5, 0.42, 0.16, '#b9bec3', 1);
  wheel(mb, 0.92, 0.42, 1.5, 0.42, 0.16, '#b9bec3', -1);
  wheel(mb, -0.92, 0.42, -1.48, 0.42, 0.16, '#b9bec3', 1);
  wheel(mb, 0.92, 0.42, -1.48, 0.42, 0.16, '#b9bec3', -1);
}

export function addSports(mb, color = '#b3121b') {
  const dark = '#111317';
  mb.addBox(0, 0.3, 0, 1.96, 0.42, 4.36, color, { uv: 0.3 });
  mb.addBox(0, 0.68, 1.42, 1.82, 0.12, 1.46, color, { uv: 0.3 });
  mb.addBox(0, 0.66, -1.62, 1.86, 0.16, 1.05, color, { uv: 0.3 });
  glassBox(mb, 0, 0.73, -0.32, 1.6, 0.4, 1.72, GLASS);
  for (const sx of [-0.82, 0.82]) {
    mb.addBox(sx, 0.72, 0.84, 0.1, 0.46, 0.1, color, { pitch: -0.5 });
    mb.addBox(sx, 0.72, -1.38, 0.1, 0.44, 0.1, color, { pitch: 0.42 });
  }
  mb.addBox(0, 1.12, -0.46, 1.5, 0.09, 1.05, color, { uv: 0.3 });
  mb.addBox(0, 1.12, 0.28, 1.5, 0.08, 0.08, dark);
  // spoiler
  for (const sx of [-0.68, 0.68]) mb.addBox(sx, 0.92, -1.96, 0.09, 0.26, 0.14, dark);
  mb.addBox(0, 1.18, -2.02, 1.9, 0.08, 0.4, dark);
  // front splitter & side skirts
  mb.addBox(0, 0.2, 2.22, 1.94, 0.08, 0.25, dark);
  mb.addBox(0, 0.2, -2.2, 1.94, 0.1, 0.24, dark);
  for (const sx of [-1.0, 1.0]) {
    mb.addBox(sx, 0.22, 0, 0.1, 0.12, 2.5, dark);
    mb.addBox(sx, 0.58, 0.7, 0.06, 0.22, 0.5, dark);
  }
  // lights
  for (const sx of [-0.64, 0.64]) {
    mb.addBox(sx, 0.63, 2.16, 0.46, 0.07, 0.08, '#eef7ff');
    mb.addBox(sx, 0.72, -2.16, 0.5, 0.07, 0.07, '#ff2d2d');
  }
  mb.addBox(0, 0.31, 2.2, 1.3, 0.15, 0.06, '#0f1114');
  mb.addBox(0, 0.34, -2.21, 1.25, 0.2, 0.06, '#0f1114');
  // exhausts
  for (const sx of [-0.32, 0.32]) mb.addCylinder(sx, 0.18, -2.28, 0.08, 0.09, 0.18, 7, '#9ea4a9', { angle: 0 });
  wheel(mb, -0.94, 0.36, 1.4, 0.36, 0.18, '#c7ccd0', 1);
  wheel(mb, 0.94, 0.36, 1.4, 0.36, 0.18, '#c7ccd0', -1);
  wheel(mb, -0.94, 0.36, -1.38, 0.37, 0.2, '#c7ccd0', 1);
  wheel(mb, 0.94, 0.36, -1.38, 0.37, 0.2, '#c7ccd0', -1);
}

export function addHatchback(mb, color = '#e76f51') {
  const roof = shade(color, 0.95);
  mb.addBox(0, 0.36, 0, 1.6, 0.54, 3.6, color, { uv: 0.3 });
  mb.addBox(0, 0.86, 1.2, 1.54, 0.14, 0.9, color, { uv: 0.3 });
  glassBox(mb, 0, 1.0, -0.28, 1.46, 0.5, 2.15, GLASS);
  for (const sx of [-0.75, 0.75]) for (const sz of [-1.3, 0.75]) mb.addBox(sx, 0.98, sz, 0.09, 0.55, 0.1, color);
  mb.addBox(0, 1.5, -0.28, 1.5, 0.1, 2.0, roof, { uv: 0.3 });
  glassBox(mb, 0, 1.02, 0.86, 1.36, 0.5, 0.08, GLASS2, 0.25);
  glassBox(mb, 0, 1.02, -1.38, 1.34, 0.44, 0.08, GLASS2);
  mb.addBox(0, 0.58, 1.81, 0.8, 0.16, 0.06, '#2b3034');
  for (const sx of [-0.55, 0.55]) mb.addSphere(sx, 0.76, 1.8, 0.14, 0.11, 0.07, '#fff1c2', 7, 4);
  for (const sx of [-0.62, 0.62]) mb.addBox(sx, 0.78, -1.8, 0.16, 0.2, 0.06, '#d12c20');
  mb.addBox(0, 0.26, 1.84, 1.6, 0.14, 0.1, '#30353a');
  mb.addBox(0, 0.26, -1.82, 1.6, 0.14, 0.1, '#30353a');
  wheel(mb, -0.75, 0.3, 1.15, 0.3, 0.13, '#b9bec3', 1);
  wheel(mb, 0.75, 0.3, 1.15, 0.3, 0.13, '#b9bec3', -1);
  wheel(mb, -0.75, 0.3, -1.12, 0.3, 0.13, '#b9bec3', 1);
  wheel(mb, 0.75, 0.3, -1.12, 0.3, 0.13, '#b9bec3', -1);
}

export function addVan(mb, color = '#f3f4f2', o = {}) {
  mb.addBox(0, 0.42, 0, 2.0, 1.95, 4.6, color, { uv: 0.3 });
  mb.addBox(0, 0.42, 2.12, 1.92, 0.7, 0.5, color, { uv: 0.3 });
  mb.addBox(0, 0.42, 2.42, 1.94, 0.48, 0.16, '#353a3e');
  glassBox(mb, 0, 1.45, 2.4, 1.72, 0.62, 0.08, GLASS2, 0.25);
  glassBox(mb, 1.005, 1.55, 1.35, 0.04, 0.6, 1.1, GLASS);
  glassBox(mb, -1.005, 1.55, 1.35, 0.04, 0.6, 1.1, GLASS);
  mb.addBox(0, 1.05, 2.51, 1.9, 0.24, 0.08, o.stripe || '#c92a2a');
  for (const sx of [-0.68, 0.68]) mb.addSphere(sx, 0.86, 2.48, 0.16, 0.16, 0.08, '#fff0b8', 8, 4);
  mb.addBox(0, 0.3, 2.52, 1.96, 0.16, 0.12, '#363b3f');
  mb.addBox(0, 0.3, -2.32, 1.96, 0.16, 0.12, '#363b3f');
  // rear doors
  mb.addBox(0, 0.62, -2.32, 1.9, 1.65, 0.06, shade(color, 0.94));
  mb.addBox(0, 0.62, -2.36, 0.08, 1.65, 0.04, '#777d82');
  for (const sx of [-0.68, 0.68]) mb.addBox(sx, 1.0, -2.33, 0.16, 0.26, 0.05, '#d12c20');
  // roof carrier
  mb.addBox(0, 2.42, -0.2, 1.45, 0.09, 2.6, '#6c7277');
  for (const sx of [-0.7, 0.7]) mb.addBox(sx, 2.38, -0.2, 0.06, 0.1, 2.8, '#555b60');
  if (o.bar) {
    mb.addBox(0, 2.15, 1.8, 1.1, 0.13, 0.3, '#1e5bd6');
    mb.addBox(-0.3, 2.28, 1.8, 0.4, 0.08, 0.22, '#ff3b30');
    mb.addBox(0.3, 2.28, 1.8, 0.4, 0.08, 0.22, '#2f7bff');
  }
  wheel(mb, -0.92, 0.38, 1.48, 0.38, 0.15, '#b9bec3', 1);
  wheel(mb, 0.92, 0.38, 1.48, 0.38, 0.15, '#b9bec3', -1);
  wheel(mb, -0.92, 0.38, -1.45, 0.38, 0.15, '#b9bec3', 1);
  wheel(mb, 0.92, 0.38, -1.45, 0.38, 0.15, '#b9bec3', -1);
}

export function addTractor(mb, color = '#b3261e', charred = false) {
  const col = charred ? '#2a2421' : color;
  const metal = charred ? '#1c1917' : '#6f7579';
  mb.addBox(0, 0.55, -0.2, 0.9, 0.9, 2.3, col, { uv: 0.3 });
  mb.addBox(0, 0.9, 0.95, 0.85, 0.74, 1.3, col, { uv: 0.3 });
  mb.addBox(0, 1.64, 0.95, 0.7, 0.16, 1.2, col);
  mb.addBox(0, 1.05, 1.63, 0.75, 0.55, 0.08, metal);
  bars(mb, 0, 1.08, 1.68, 0.66, 0.48, 5, charred ? '#2f2a25' : CHROME);
  for (const sx of [-0.3, 0.3]) mb.addSphere(sx, 1.55, 1.64, 0.12, 0.12, 0.06, charred ? '#3b332d' : '#fff0b8', 7, 4);
  mb.addBox(0, 1.72, -0.85, 0.62, 0.16, 0.55, charred ? '#1b1816' : '#3b2c22');
  mb.addBox(0, 1.86, -1.05, 0.62, 0.52, 0.12, charred ? '#1b1816' : '#3b2c22');
  mb.addBox(0, 1.5, -0.35, 0.07, 0.7, 0.07, metal);
  mb.addCylinder(0.43, 1.4, 1.25, 0.055, 0.06, 0.9, 6, metal);
  mb.addBox(0, 1.86, -0.5, 0.06, 0.52, 0.44, metal, { roll: 0.35 });
  for (const sx of [-0.46, 0.46]) mb.addBox(sx, 2.5, -0.85, 0.06, 1.15, 0.06, metal);
  wheel(mb, -0.88, 0.7, -0.72, 0.7, 0.24, '#b9bec3', 1);
  wheel(mb, 0.88, 0.7, -0.72, 0.7, 0.24, '#b9bec3', -1);
  wheel(mb, -0.66, 0.37, 1.18, 0.37, 0.14, '#b9bec3', 1);
  wheel(mb, 0.66, 0.37, 1.18, 0.37, 0.14, '#b9bec3', -1);
}

export function addVehicleModel(mb, type, color, opts = {}) {
  switch (type) {
    case 'jeep': addJeep(mb, color, opts); break;
    case 'auto': addAuto(mb, color); break;
    case 'bike': addBike(mb, color); break;
    case 'taxi': addTaxi(mb, color); break;
    case 'truck': addTruck(mb, color); break;
    case 'suv': addSuv(mb, color); break;
    case 'sports': addSports(mb, color); break;
    case 'hatchback': addHatchback(mb, color); break;
    case 'van': addVan(mb, color, opts); break;
    case 'tractor': addTractor(mb, color, opts.charred); break;
    default: addHatchback(mb, color);
  }
}
