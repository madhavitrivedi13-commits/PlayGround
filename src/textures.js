import * as THREE from 'three';
import { createCanvas, rngFor, range } from './utils.js';

const texCache = new Map();
function cached(key, fn) { if (!texCache.has(key)) texCache.set(key, fn()); return texCache.get(key); }

function finishTexture(canvas, { repeat = [1, 1], srgb = true, aniso = 8, wrap = THREE.RepeatWrapping } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = wrap;
  tex.repeat.set(repeat[0], repeat[1]);
  tex.anisotropy = aniso;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function grime(ctx, w, h, rng, alpha = 0.12, count = 120) {
  for (let i = 0; i < count; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const hh = 8 + rng() * 90;
    const grad = ctx.createLinearGradient(x, y, x, y + hh);
    grad.addColorStop(0, `rgba(20,18,15,${alpha * rng()})`);
    grad.addColorStop(1, 'rgba(20,18,15,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, 1 + rng() * 4, hh);
  }
}

const FACADE_STYLES = {
  rajkot: { base: '#cbb18b', trim: '#a98a60', glass: '#33424a', lit: '#ffd391', floors: 9, cols: 5, balcony: true },
  ahmedabad: { base: '#c9c3b5', trim: '#948b7d', glass: '#344854', lit: '#ffd08a', floors: 10, cols: 6, balcony: true },
  kutch: { base: '#d7b98c', trim: '#9e7950', glass: '#3d4a48', lit: '#ffcf8d', floors: 5, cols: 4, balcony: false },
  mumbai: { base: '#b4afa5', trim: '#77746e', glass: '#2e4652', lit: '#ffd9a0', floors: 12, cols: 5, balcony: true },
  gurugram: { base: '#8b969d', trim: '#5d666c', glass: '#294b5c', lit: '#cfe8f5', floors: 12, cols: 6, balcony: false, modern: true },
  bahadurgarh: { base: '#a9866f', trim: '#725744', glass: '#38433f', lit: '#ffc985', floors: 6, cols: 5, balcony: false },
  delhi: { base: '#c6a47c', trim: '#91704f', glass: '#374046', lit: '#ffd191', floors: 8, cols: 6, balcony: false },
  goa: { base: '#d9c5a0', trim: '#a8835b', glass: '#34494d', lit: '#ffd295', floors: 4, cols: 4, balcony: true },
  kashmir: { base: '#b19a7b', trim: '#6e543b', glass: '#36444a', lit: '#ffd091', floors: 5, cols: 4, balcony: true, wood: true },
  bhopal: { base: '#cec7b7', trim: '#999080', glass: '#344750', lit: '#ffd091', floors: 7, cols: 5, balcony: true },
  jaipur: { base: '#d5a08b', trim: '#ac745f', glass: '#384245', lit: '#ffd49a', floors: 7, cols: 5, balcony: true, pink: true },
  mountabu: { base: '#d8d0bf', trim: '#a69b86', glass: '#37484e', lit: '#ffd091', floors: 5, cols: 4, balcony: true },
  kerala: { base: '#cfbf9e', trim: '#8e7657', glass: '#34484c', lit: '#ffd08a', floors: 4, cols: 4, balcony: true, wood: true }
};

export function facadeTextures(styleId) {
  return cached('facade-' + styleId, () => {
    const s = FACADE_STYLES[styleId] || FACADE_STYLES.rajkot;
    const rng = rngFor('facade' + styleId);
    const w = 384, h = 768;
    const c = createCanvas(w, h), ctx = c.getContext('2d');
    const rc = createCanvas(w, h), rctx = rc.getContext('2d');
    const ec = createCanvas(w, h), ectx = ec.getContext('2d');
    ectx.fillStyle = '#000'; ectx.fillRect(0, 0, w, h);
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, s.base);
    bg.addColorStop(0.55, s.base);
    bg.addColorStop(1, s.trim);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    rctx.fillStyle = '#b8b8b8'; rctx.fillRect(0, 0, w, h);

    const floorH = h / s.floors;
    const colW = w / s.cols;
    for (let f = 0; f < s.floors; f++) {
      const fy = f * floorH;
      // floor band
      ctx.fillStyle = 'rgba(45,38,30,.11)';
      ctx.fillRect(0, fy + floorH - 3, w, 3);
      if (s.balcony) {
        ctx.fillStyle = 'rgba(255,255,255,.045)';
        ctx.fillRect(0, fy + floorH - 15, w, 4);
        ctx.fillStyle = 'rgba(35,30,24,.16)';
        for (let x = 5; x < w; x += 15) ctx.fillRect(x, fy + floorH - 22, 1, 8);
      }
      for (let col = 0; col < s.cols; col++) {
        const x = col * colW + colW * 0.2;
        const ww = colW * 0.6;
        const wy = fy + floorH * 0.2;
        const wh = floorH * 0.47;
        const lit = rng() < (s.modern ? 0.33 : 0.21);
        const g = ctx.createLinearGradient(x, wy, x + ww, wy + wh);
        if (s.modern) {
          g.addColorStop(0, lit ? '#8fb4c5' : '#4f7180');
          g.addColorStop(0.5, lit ? '#b8d9e5' : '#37525f');
          g.addColorStop(1, lit ? '#7fa4b8' : '#263e49');
        } else {
          g.addColorStop(0, lit ? s.lit : s.glass);
          g.addColorStop(1, lit ? '#cfa05f' : '#1c2529');
        }
        ctx.fillStyle = g;
        ctx.fillRect(x, wy, ww, wh);
        // frame
        ctx.strokeStyle = 'rgba(238,232,220,.24)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, wy, ww, wh);
        ctx.beginPath(); ctx.moveTo(x + ww / 2, wy); ctx.lineTo(x + ww / 2, wy + wh);
        ctx.strokeStyle = 'rgba(238,232,220,.15)'; ctx.lineWidth = 1; ctx.stroke();
        // AC unit
        if (rng() < 0.34) {
          ctx.fillStyle = 'rgba(225,220,208,.6)';
          ctx.fillRect(x + ww * 0.15, wy + wh + 5, ww * 0.3, 8);
          ctx.strokeStyle = 'rgba(50,48,44,.5)'; ctx.strokeRect(x + ww * 0.15, wy + wh + 5, ww * 0.3, 8);
        }
        if (lit) {
          const eg = ectx.createLinearGradient(x, wy, x, wy + wh);
          eg.addColorStop(0, s.lit); eg.addColorStop(1, '#7d5c2c');
          ectx.fillStyle = eg;
          ectx.fillRect(x + 1, wy + 1, ww - 2, wh - 2);
          ectx.fillStyle = 'rgba(0,0,0,.28)';
          ectx.fillRect(x + ww / 2 - 1, wy, 2, wh);
        }
        // roughness: glass smooth, frame rough
        rctx.fillStyle = '#333'; rctx.fillRect(x, wy, ww, wh);
        rctx.strokeStyle = '#999'; rctx.strokeRect(x, wy, ww, wh);
      }
    }
    grime(ctx, w, h, rng, 0.2, 90);
    grime(rctx, w, h, rng, 0.3, 60);
    // parapet top
    ctx.fillStyle = 'rgba(30,26,21,.2)'; ctx.fillRect(0, 0, w, 8);
    return {
      map: finishTexture(c, { repeat: [1, 1] }),
      roughnessMap: finishTexture(rc, { srgb: false, repeat: [1, 1] }),
      emissiveMap: finishTexture(ec, { repeat: [1, 1] })
    };
  });
}

export function roofTexture() {
  return cached('roof', () => {
    const rng = rngFor('roof'); const c = createCanvas(256, 256), ctx = c.getContext('2d');
    ctx.fillStyle = '#67635b'; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2200; i++) { ctx.fillStyle = `rgba(${20 + rng() * 80},${20 + rng() * 70},${18 + rng() * 60},${0.08 + rng() * 0.2})`; ctx.fillRect(rng() * 256, rng() * 256, 1 + rng() * 3, 1 + rng() * 2); }
    for (let i = 0; i < 5; i++) { ctx.strokeStyle = 'rgba(30,28,25,.2)'; ctx.beginPath(); ctx.moveTo(rng() * 256, 0); ctx.lineTo(rng() * 256, 256); ctx.stroke(); }
    return finishTexture(c, { repeat: [2, 2] });
  });
}

export function asphaltTexture() {
  return cached('asphalt', () => {
    const rng = rngFor('asphalt'); const c = createCanvas(512, 512), ctx = c.getContext('2d');
    ctx.fillStyle = '#323335'; ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 14000; i++) {
      const v = 28 + rng() * 70;
      ctx.fillStyle = `rgba(${v},${v},${v - 2},${0.15 + rng() * 0.4})`;
      ctx.fillRect(rng() * 512, rng() * 512, 1 + rng() * 2, 1 + rng() * 2);
    }
    for (let i = 0; i < 16; i++) {
      ctx.strokeStyle = `rgba(15,15,16,${0.08 + rng() * 0.16})`;
      ctx.lineWidth = 1 + rng() * 3;
      ctx.beginPath();
      let x = rng() * 512, y = rng() * 512; ctx.moveTo(x, y);
      for (let j = 0; j < 5; j++) { x += (rng() - 0.5) * 80; y += (rng() - 0.5) * 80; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    return finishTexture(c, { repeat: [1, 1] });
  });
}

export function pavementTexture() {
  return cached('pavement', () => {
    const rng = rngFor('pavement'); const c = createCanvas(512, 512), ctx = c.getContext('2d');
    ctx.fillStyle = '#85817a'; ctx.fillRect(0, 0, 512, 512);
    const tile = 64;
    for (let y = 0; y < 512; y += tile) for (let x = 0; x < 512; x += tile) {
      const v = 118 + Math.floor(rng() * 24);
      ctx.fillStyle = `rgb(${v},${v - 3},${v - 8})`;
      ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
      ctx.strokeStyle = 'rgba(40,38,35,.3)'; ctx.strokeRect(x, y, tile, tile);
      for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(40,38,35,.08)'; ctx.fillRect(x + rng() * tile, y + rng() * tile, 2, 2); }
    }
    return finishTexture(c, { repeat: [1, 1] });
  });
}

export function grassTexture() {
  return cached('grass', () => {
    const rng = rngFor('grass'); const c = createCanvas(512, 512), ctx = c.getContext('2d');
    ctx.fillStyle = '#536044'; ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 18000; i++) {
      const g = 55 + rng() * 50;
      ctx.fillStyle = `rgba(${g * 0.7},${g},${g * 0.55},${0.12 + rng() * 0.25})`;
      ctx.fillRect(rng() * 512, rng() * 512, 1 + rng() * 3, 1 + rng() * 2);
    }
    for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(150,135,90,.07)'; ctx.beginPath(); ctx.ellipse(rng() * 512, rng() * 512, 10 + rng() * 40, 5 + rng() * 20, rng() * 3, 0, Math.PI * 2); ctx.fill(); }
    return finishTexture(c, { repeat: [90, 90] });
  });
}

export function sandTexture() {
  return cached('sand', () => {
    const rng = rngFor('sand'); const c = createCanvas(512, 512), ctx = c.getContext('2d');
    ctx.fillStyle = '#cdb98f'; ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 15000; i++) {
      const v = 150 + rng() * 70;
      ctx.fillStyle = `rgba(${v + 20},${v + 5},${v - 30},${0.1 + rng() * 0.3})`;
      ctx.fillRect(rng() * 512, rng() * 512, 1 + rng() * 2, 1 + rng() * 2);
    }
    for (let i = 0; i < 20; i++) { ctx.strokeStyle = 'rgba(150,128,88,.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(rng() * 512, rng() * 512, 12 + rng() * 35, 0, Math.PI * 1.4); ctx.stroke(); }
    return finishTexture(c, { repeat: [8, 8] });
  });
}

export function saltTexture() {
  return cached('salt', () => {
    const rng = rngFor('salt'); const c = createCanvas(512, 512), ctx = c.getContext('2d');
    ctx.fillStyle = '#e9e7dd'; ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6000; i++) { const v = 200 + rng() * 55; ctx.fillStyle = `rgba(${v},${v},${v - 5},${0.1 + rng() * 0.3})`; ctx.fillRect(rng() * 512, rng() * 512, 1 + rng() * 4, 1 + rng() * 3); }
    for (let i = 0; i < 26; i++) { ctx.strokeStyle = 'rgba(155,155,150,.16)'; ctx.lineWidth = 1 + rng() * 3; ctx.beginPath(); ctx.moveTo(0, rng() * 512); ctx.bezierCurveTo(180, rng() * 512, 330, rng() * 512, 512, rng() * 512); ctx.stroke(); }
    return finishTexture(c, { repeat: [10, 10] });
  });
}

export function waterNormalTexture() {
  return cached('water-normal', () => {
    const rng = rngFor('water'); const size = 256;
    const c = createCanvas(size, size), ctx = c.getContext('2d');
    ctx.fillStyle = '#8080ff'; ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 900; i++) {
      const x = rng() * size, y = rng() * size, r = 2 + rng() * 10;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${90 + rng() * 80},${120 + rng() * 60},255,.2)`);
      g.addColorStop(1, 'rgba(128,128,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(30, 30); tex.needsUpdate = true;
    return tex;
  });
}

export function cloudTexture() {
  return cached('cloud', () => {
    const rng = rngFor('cloud'); const c = createCanvas(512, 256), ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 512, 256);
    for (let i = 0; i < 34; i++) {
      const x = 70 + rng() * 370, y = 100 + rng() * 80, r = 28 + rng() * 60;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,250,240,.55)');
      g.addColorStop(0.6, 'rgba(245,240,232,.2)');
      g.addColorStop(1, 'rgba(240,238,232,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    return finishTexture(c, { wrap: THREE.ClampToEdgeWrapping });
  });
}

export function glowTexture() {
  return cached('glow', () => {
    const c = createCanvas(128, 128), ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.18, 'rgba(255,245,220,.65)');
    g.addColorStop(1, 'rgba(255,240,210,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    return finishTexture(c, { wrap: THREE.ClampToEdgeWrapping });
  });
}

export function signTexture(title, subtitle = '', opts = {}) {
  const key = 'sign:' + title + ':' + subtitle + ':' + JSON.stringify(opts);
  return cached(key, () => {
    const w = opts.w || 1024, h = opts.h || 256;
    const c = createCanvas(w, h), ctx = c.getContext('2d');
    const bg = opts.bg || '#121514';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    if (opts.border !== false) {
      ctx.strokeStyle = opts.accent || '#e7b45b'; ctx.lineWidth = 6;
      ctx.strokeRect(9, 9, w - 18, h - 18);
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = opts.accent || '#e7b45b';
    ctx.font = `700 ${Math.floor(h * 0.18)}px "Lato", sans-serif`;
    ctx.fillText(opts.kicker || 'PRANIKK', w / 2, h * 0.22);
    ctx.fillStyle = opts.fg || '#f4ecdf';
    ctx.font = `${opts.bold === false ? 400 : 600} ${Math.floor(h * (opts.titleScale || 0.34))}px "Noto Sans Devanagari", "Noto Sans Gujarati", Georgia, serif`;
    ctx.fillText(title, w / 2, h * 0.5);
    if (subtitle) {
      ctx.fillStyle = opts.accent || '#e7b45b';
      ctx.font = `600 ${Math.floor(h * 0.115)}px "Noto Sans Devanagari", "Noto Sans Gujarati", "Lato", sans-serif`;
      ctx.fillText(subtitle, w / 2, h * 0.78);
    }
    return finishTexture(c, { wrap: THREE.ClampToEdgeWrapping });
  });
}

export function clockFaceTexture() {
  return cached('clockface', () => {
    const c = createCanvas(256, 256), ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    ctx.fillStyle = '#f2e5c9'; ctx.beginPath(); ctx.arc(128, 128, 120, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5e4b30'; ctx.lineWidth = 9; ctx.stroke();
    ctx.strokeStyle = '#3d3222'; ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(128 + Math.cos(a) * 103, 128 + Math.sin(a) * 103); ctx.lineTo(128 + Math.cos(a) * 113, 128 + Math.sin(a) * 113); ctx.stroke();
    }
    ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128 + Math.cos(-Math.PI / 3) * 56, 128 + Math.sin(-Math.PI / 3) * 56); ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128 + Math.cos(Math.PI / 6) * 82, 128 + Math.sin(Math.PI / 6) * 82); ctx.stroke();
    ctx.fillStyle = '#3d3222'; ctx.beginPath(); ctx.arc(128, 128, 8, 0, Math.PI * 2); ctx.fill();
    return finishTexture(c, { wrap: THREE.ClampToEdgeWrapping });
  });
}

export function interiorTexture(style = 'garage') {
  return cached('interior-' + style, () => {
    const rng = rngFor('interior' + style); const c = createCanvas(512, 512), ctx = c.getContext('2d');
    ctx.fillStyle = style === 'garage' ? '#4a4b45' : style === 'house' ? '#b7a98f' : '#8c7f6d';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) { const v = 25 + rng() * 90; ctx.fillStyle = `rgba(${v},${v},${v},${0.04 + rng() * 0.13})`; ctx.fillRect(rng() * 512, rng() * 512, 1 + rng() * 3, 1 + rng() * 2); }
    if (style === 'garage') {
      ctx.fillStyle = 'rgba(20,20,18,.25)'; ctx.fillRect(0, 340, 512, 4);
      ctx.strokeStyle = 'rgba(210,205,190,.1)'; ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(0, 80 + i * 60); ctx.lineTo(512, 80 + i * 60); ctx.stroke(); }
    }
    return finishTexture(c, { repeat: [2, 2] });
  });
}

export function flagTexture() {
  return cached('flag', () => {
    const c = createCanvas(512, 320), ctx = c.getContext('2d');
    ctx.fillStyle = '#e8843b'; ctx.fillRect(0, 0, 512, 107);
    ctx.fillStyle = '#eee9df'; ctx.fillRect(0, 107, 512, 107);
    ctx.fillStyle = '#4c7e5b'; ctx.fillRect(0, 214, 512, 106);
    ctx.strokeStyle = '#b9a77f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(256, 160, 30, 0, Math.PI * 2); ctx.stroke();
    return finishTexture(c, { wrap: THREE.ClampToEdgeWrapping });
  });
}

export function portraitTexture() {
  return cached('portrait', () => {
    const c = createCanvas(256, 256), ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 98, 28, 128, 128, 160);
    g.addColorStop(0, '#b18764'); g.addColorStop(0.55, '#6d4b38'); g.addColorStop(1, '#1c1512');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(20,15,12,.35)';
    ctx.beginPath(); ctx.ellipse(128, 250, 110, 80, 0, 0, Math.PI * 2); ctx.fill();
    return finishTexture(c, { wrap: THREE.ClampToEdgeWrapping });
  });
}
