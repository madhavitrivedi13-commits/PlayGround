// DOM HUD, minimap, full-screen map, dialogue, toasts, splash and overlay management.
import {
  LANDMARKS, ROAD_STRIPS, ROAD_COORDS, blockSlabBounds, blockTypeAt, blockBounds,
  getDistrictAt, formatDist, getTerrainHeight,
} from './geo.js';
import { GARAGE_ZONE } from './vehicles.js';
import { fmtCash } from './util.js';

const $ = (id) => document.getElementById(id);
const RAD = Math.PI / 180;

const MAP_MIN = -1100;
const MAP_SPAN = 2200;
const BASE_PX = 1200;
const BASE_SCALE = BASE_PX / MAP_SPAN; // base px per metre
const MINI_RANGE = 190;                  // metres from centre to minimap edge

const BLOCK_COLORS = {
  park: '#6f9a5e', temple: '#c7a377', plaza: '#c2b9a8', factory: '#7c7770',
  garage: '#8f989e', hospital: '#c8c6bf', bazaar: '#c99a6f', apartments: '#9aa08c',
  residential: '#9d9b8a', market: '#b59b80', houses: '#a8a08e', office: '#9aa5ad',
  school: '#b3a88f', hotel: '#b79a86', devstore: '#a7a18f', dhaba: '#b09a7f',
  cinema: '#a58f8d', police: '#8f9bb0', tech: '#8c9aa3', default: '#a09b8d',
};

const ROAD_STYLE = {
  highway: { color: '#d99a45', w: 1.0 },
  rural: { color: '#d6c8a8', w: 0.9 },
  village: { color: '#d2c3a3', w: 0.85 },
  industrial: { color: '#b8b1a3', w: 0.9 },
  city: { color: '#ece9df', w: 0.95 },
};

export class UI {
  constructor(game) {
    this.game = game;
    this.el = {};
    for (const id of [
      'hud', 'title-screen', 'btn-start', 'btn-title-new', 'load-label', 'load-fill',
      'district-name', 'weather-icon', 'clock', 'cash', 'weather-text', 'health-bar', 'health-fill',
      'mission-card', 'mission-title', 'mission-obj', 'mission-obj-en', 'mission-dist',
      'btn-menu', 'minimap-wrap', 'minimap', 'speedo', 'speed-num', 'speed-name', 'speed-sub', 'speed-fill',
      'prompt', 'prompt-key', 'prompt-text', 'toasts', 'controls-hint', 'fps', 'splash',
      'splash-k', 'splash-title', 'splash-sub', 'dialogue', 'dlg-speaker', 'dlg-text', 'dlg-en', 'dlg-count', 'dlg-next',
      'pause-menu', 'pause-note', 'pm-resume', 'pm-save', 'pm-save-note', 'pm-load', 'pm-map', 'pm-log', 'pm-settings', 'pm-new',
      'settings-panel', 'opt-quality', 'opt-dynres', 'opt-fps', 'opt-sound', 'opt-sens', 'sens-val', 'quality-note',
      'mission-log', 'log-summary', 'log-steps', 'log-reward',
      'map-overlay', 'bigmap', 'map-in', 'map-out', 'map-center',
      'garage-panel', 'garage-cash', 'garage-health', 'garage-vehicle', 'garage-vehicles', 'gar-save', 'gar-heal', 'gar-reset', 'gar-close',
      'confirm-overlay', 'confirm-kicker', 'confirm-title', 'confirm-text', 'confirm-cancel', 'confirm-ok',
      'touch-controls',
    ]) this.el[id] = $(id);

    this.hud = this.el.hud;
    this.overlays = new Set();
    this.dialogue = null;
    this.splashTimer = 0;
    this.toastTimers = new Set();
    this._promptText = null;
    this._hudT = 0;
    this._miniT = 0;
    this._last = {};
    this._stationaryT = 0;
    this.speedoShown = false;

    this.map = { cx: 0, cz: 0, scale: 0.38, dragging: false, lastX: 0, lastY: 0, moved: 0 };

    const mm = this.el.minimap;
    this.miniCtx = mm ? mm.getContext('2d') : null;
    this.bigCtx = this.el.bigmap ? this.el.bigmap.getContext('2d') : null;
    this.baseMap = this._buildBaseMap();

    this._bind();
  }

  // ------------------------------------------------------------- bindings
  _bind() {
    const dlgNext = this.el['dlg-next'];
    if (dlgNext) dlgNext.addEventListener('click', () => this.advanceDialogue());

    const el = this.el;
    if (el['map-in']) el['map-in'].addEventListener('click', () => this.zoomMap(1.35));
    if (el['map-out']) el['map-out'].addEventListener('click', () => this.zoomMap(1 / 1.35));
    if (el['map-center']) el['map-center'].addEventListener('click', () => this.centerMap());

    const bm = el.bigmap;
    if (bm) {
      bm.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.map.dragging = true; this.map.lastX = e.clientX; this.map.lastY = e.clientY; this.map.moved = 0;
        try { bm.setPointerCapture(e.pointerId); } catch {}
      });
      bm.addEventListener('pointermove', (e) => {
        if (!this.map.dragging) return;
        const dx = e.clientX - this.map.lastX, dy = e.clientY - this.map.lastY;
        this.map.lastX = e.clientX; this.map.lastY = e.clientY;
        this.map.moved += Math.abs(dx) + Math.abs(dy);
        this.map.cx -= dx / this.map.scale;
        this.map.cz -= dy / this.map.scale;
        this._clampMap();
      });
      const end = (e) => {
        if (!this.map.dragging) return;
        this.map.dragging = false;
        try { bm.releasePointerCapture(e.pointerId); } catch {}
      };
      bm.addEventListener('pointerup', end);
      bm.addEventListener('pointercancel', end);
      bm.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.zoomMap(e.deltaY < 0 ? 1.18 : 1 / 1.18);
      }, { passive: false });
    }
  }

  // ---------------------------------------------------------- overlay mgmt
  openOverlay(id) { this.overlays.add(id); const e = this.el[id]; if (e) e.classList.remove('hidden'); }
  closeOverlay(id) { this.overlays.delete(id); const e = this.el[id]; if (e) e.classList.add('hidden'); }
  closeAllOverlays() {
    for (const id of this.overlays) { const e = this.el[id]; if (e) e.classList.add('hidden'); }
    this.overlays.clear();
    document.querySelectorAll('.overlay').forEach(e => e.classList.add('hidden'));
  }
  isOverlayOpen(id) { return this.overlays.has(id); }
  hasOverlays() { return this.overlays.size > 0; }
  get dialogueActive() { return !!this.dialogue; }

  // -------------------------------------------------------------- dialogue
  showDialogue(lines, onDone) {
    this.dialogue = { lines, idx: 0, onDone };
    this._renderDialogue();
    this.el.dialogue.classList.remove('hidden');
    this.game.audio.ui();
  }

  _renderDialogue() {
    const d = this.dialogue;
    if (!d) return;
    const line = d.lines[d.idx];
    this.el['dlg-speaker'].textContent = line.sp || '';
    this.el['dlg-text'].textContent = line.hi || '';
    this.el['dlg-en'].textContent = line.en || '';
    this.el['dlg-count'].textContent = `${d.idx + 1} / ${d.lines.length}`;
    this.el['dlg-next'].textContent = d.idx === d.lines.length - 1 ? 'खत्म करो ✓' : 'आगे बढ़ो ›';
  }

  advanceDialogue() {
    const d = this.dialogue;
    if (!d) return;
    this.game.audio.ui();
    d.idx++;
    if (d.idx >= d.lines.length) {
      const cb = d.onDone;
      this.dialogue = null;
      this.el.dialogue.classList.add('hidden');
      this.game.input.clear();
      if (cb) cb();
    } else {
      this._renderDialogue();
    }
  }

  // ----------------------------------------------------------- notifications
  toast(hi, en = '', gold = false) {
    const wrap = this.el.toasts;
    if (!wrap) return;
    while (wrap.children.length >= 4) wrap.removeChild(wrap.firstChild);
    const div = document.createElement('div');
    div.className = 'toast' + (gold ? ' gold' : '');
    const t = document.createElement('span');
    t.textContent = hi;
    div.appendChild(t);
    if (en) {
      const s = document.createElement('small');
      s.textContent = en;
      div.appendChild(s);
    }
    wrap.appendChild(div);
    const timer = window.setTimeout(() => {
      div.classList.add('out');
      window.setTimeout(() => { if (div.parentNode) div.parentNode.removeChild(div); }, 320);
      this.toastTimers.delete(timer);
    }, 3400);
    this.toastTimers.add(timer);
  }

  clearToasts() {
    for (const t of this.toastTimers) window.clearTimeout(t);
    this.toastTimers.clear();
    if (this.el.toasts) this.el.toasts.textContent = '';
  }

  showSplash(k, title, sub, dur = 4200) {
    this.el['splash-k'].textContent = k;
    this.el['splash-title'].textContent = title;
    this.el['splash-sub'].textContent = sub;
    this.el.splash.classList.add('on');
    window.clearTimeout(this.splashTimer);
    this.splashTimer = window.setTimeout(() => this.el.splash.classList.remove('on'), dur);
  }

  hideSplash() {
    window.clearTimeout(this.splashTimer);
    this.el.splash.classList.remove('on');
  }

  // ----------------------------------------------------------------- prompt
  setPrompt(text, key = 'E') {
    if (text === this._promptText) return;
    this._promptText = text;
    const p = this.el.prompt;
    if (!p) return;
    if (!text) { p.classList.remove('on'); return; }
    this.el['prompt-key'].textContent = key;
    this.el['prompt-text'].textContent = text;
    p.classList.add('on');
  }

  // ------------------------------------------------------------ title/load
  setLoading(progress, label) {
    if (this.el['load-fill']) this.el['load-fill'].style.width = Math.round(Math.max(0, Math.min(1, progress)) * 100) + '%';
    if (label && this.el['load-label']) this.el['load-label'].textContent = label;
  }

  setStartEnabled(on) {
    if (this.el['btn-start']) this.el['btn-start'].disabled = !on;
  }

  setTitleButtons(hasSave) {
    if (this.el['btn-title-new']) this.el['btn-title-new'].classList.toggle('hidden', !hasSave);
    if (this.el['btn-start']) this.el['btn-start'].textContent = hasSave ? 'CONTINUE GAME' : 'START GAME';
  }

  showTitle() {
    this.el['title-screen'].classList.remove('hidden');
    this.el.hud.classList.remove('on');
  }

  hideTitle() {
    this.el['title-screen'].classList.add('hidden');
    this.el.hud.classList.add('on');
  }

  // ------------------------------------------------------------------- HUD
  updateHud(dt) {
    const g = this.game;
    const p = g.player;
    if (!p) return;
    const v = g.vehicles ? g.vehicles.active : null;
    const fx = v ? v.x : p.x, fz = v ? v.z : p.z, fy = v ? v.y : p.y;

    // Speedometer every frame while driving
    if (v && v.driver) {
      if (!this.speedoShown) { this.el.speedo.classList.remove('hidden'); this.speedoShown = true; }
      const kmh = Math.round(Math.abs(v.speed) * 3.6);
      const numEl = this.el['speed-num'];
      if (this._last.kmh !== kmh) { this._last.kmh = kmh; numEl.textContent = String(kmh); }
      if (this._last.vname !== v.def.id) {
        this._last.vname = v.def.id;
        this.el['speed-name'].textContent = v.spec.hi;
      }
      const gear = v.speed < -0.4 ? 'GEAR R' : 'GEAR D';
      const sub = `${gear} · ${g.vehicles.surfaceLabel(v)}`;
      if (this._last.vsub !== sub) { this._last.vsub = sub; this.el['speed-sub'].textContent = sub; }
      const fill = Math.max(0, Math.min(100, Math.abs(v.speed) / v.spec.maxSpeed * 100));
      this.el['speed-fill'].style.width = fill.toFixed(1) + '%';
    } else if (this.speedoShown) {
      this.el.speedo.classList.add('hidden');
      this.speedoShown = false;
    }

    // Text HUD at ~8 Hz is plenty.
    this._hudT += dt;
    if (this._hudT >= 0.12) {
      this._hudT = 0;
      const info = g.env.info;
      const dist = getDistrictAt(fx, fz);
      const set = (key, el, val) => { if (this._last[key] !== val) { this._last[key] = val; el.textContent = val; } };
      set('district', this.el['district-name'], dist.hi);
      set('clock', this.el.clock, info.time);
      set('weatherIcon', this.el['weather-icon'], info.icon);
      set('weatherText', this.el['weather-text'], info.weatherText);
      set('cash', this.el.cash, fmtCash(p.cash));

      const hp = Math.max(0, Math.min(100, Math.round(p.health / p.maxHealth * 100)));
      this.el['health-fill'].style.width = hp + '%';
      if (this._last.hpClass !== (hp > 50)) {
        this._last.hpClass = hp > 50;
        this.el['health-bar'].classList.toggle('good', hp > 50);
      }

      const missions = g.missions;
      const done = missions.flags.missionDone;
      this.el['mission-card'].classList.toggle('done', done);
      const obj = missions.step;
      set('mObj', this.el['mission-obj'].firstChild, obj.hi);
      this._setMissionEn(obj.en);
      const target = missions.target();
      let distText = '—';
      if (done) distText = 'मिशन पूरा ✓ · FREE ROAM';
      else if (target) distText = '🎯 ' + formatDist(Math.hypot(fx - target.x, fz - target.z));
      set('mDist', this.el['mission-dist'], distText);
    }

    // Minimap at ~15 Hz
    this._miniT += dt;
    if (this._miniT >= 0.065) {
      this._miniT = 0;
      this.drawMinimap();
    }
  }

  _setMissionEn(en) {
    const small = this.el['mission-obj-en'];
    if (small && this._last.mEn !== en) { this._last.mEn = en; small.textContent = en; }
  }

  refreshMissionLog(missions) {
    if (!this.el['log-steps']) return;
    const wrap = this.el['log-steps'];
    wrap.textContent = '';
    for (const s of missions.getLog()) {
      const row = document.createElement('div');
      row.className = 'log-step ' + s.state;
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.textContent = s.state === 'done' ? '✓' : s.state === 'current' ? '•' : '🔒';
      const body = document.createElement('div');
      const t = document.createElement('div');
      t.className = 'log-t hi';
      t.textContent = s.hi;
      const d = document.createElement('div');
      d.className = 'log-d';
      d.textContent = s.en;
      body.appendChild(t); body.appendChild(d);
      row.appendChild(dot); row.appendChild(body);
      wrap.appendChild(row);
    }
    if (missions.flags.missionDone) {
      this.el['log-summary'].textContent = 'राजवीर और काली सेना का खेल खत्म। पापा का कातिल मिल गया — अब विकासपुर तुम्हारा है।';
      this.el['log-reward'].textContent = 'मिला इनाम: ₹50,000 + गैराज में खुली ‘काली कूपे’।';
    }
  }

  refreshGarage() {
    const g = this.game;
    const p = g.player;
    if (this.el['garage-cash']) this.el['garage-cash'].textContent = fmtCash(p.cash);
    if (this.el['garage-health']) this.el['garage-health'].textContent = Math.round(p.health / p.maxHealth * 100) + '%';
    const v = g.vehicles.active;
    if (this.el['garage-vehicle']) this.el['garage-vehicle'].textContent = v ? v.spec.hi : 'पैदल';
    const wrap = this.el['garage-vehicles'];
    if (!wrap) return;
    wrap.textContent = '';
    for (const def of g.vehicles.defs) {
      const spec = g.vehicles.getById(def.id)?.spec;
      const btn = document.createElement('button');
      btn.className = 'gv-item' + (def.unlocked ? '' : ' locked');
      btn.type = 'button';
      btn.disabled = !def.unlocked;
      const name = spec ? spec.hi : def.id;
      const title = document.createElement('span');
      title.className = 'hi gv-name';
      const swatch = document.createElement('i');
      swatch.className = 'gv-swatch';
      swatch.style.background = def.color;
      title.appendChild(swatch);
      title.appendChild(document.createTextNode(' ' + name));
      const sub = document.createElement('small');
      sub.textContent = def.unlocked ? 'निकालो · DRIVE' : '🔒 पापा का कातिल पूरा करो';
      btn.appendChild(title); btn.appendChild(sub);
      if (def.unlocked) {
        btn.addEventListener('click', () => g.garagePull(def.id));
      }
      wrap.appendChild(btn);
    }
  }

  setQualityUI(settings, qualityText) {
    document.querySelectorAll('#opt-quality button').forEach(b => b.classList.toggle('on', b.dataset.q === settings.quality));
    this.el['opt-dynres'].classList.toggle('on', !!settings.dynres);
    this.el['opt-fps'].classList.toggle('on', !!settings.fps);
    this.el['opt-sound'].classList.toggle('on', !!settings.sound);
    if (this.el['opt-sens']) this.el['opt-sens'].value = settings.sens;
    if (this.el['sens-val']) this.el['sens-val'].textContent = Number(settings.sens).toFixed(1) + '×';
    if (this.el['quality-note'] && qualityText) this.el['quality-note'].textContent = qualityText;
  }

  setFps(text) {
    if (this.el.fps && this._last.fps !== text) {
      this._last.fps = text;
      this.el.fps.textContent = text;
    }
  }

  // ------------------------------------------------------------ map static
  _w2b(x) { return (x - MAP_MIN) * BASE_SCALE; }

  _buildBaseMap() {
    const c = document.createElement('canvas');
    c.width = BASE_PX; c.height = BASE_PX;
    const g = c.getContext('2d');
    const w2b = (x) => (x - MAP_MIN) * BASE_SCALE;
    const s = BASE_SCALE;

    // countryside base
    g.fillStyle = '#7f8c5b';
    g.fillRect(0, 0, BASE_PX, BASE_PX);
    // subtle terrain variation (hills lighter/darker)
    for (let i = 0; i < 900; i++) {
      const x = (i * 7919) % BASE_PX, y = (i * 104729 + 37) % BASE_PX;
      const wx = MAP_MIN + x / s, wz = MAP_MIN + y / s;
      const h = getTerrainHeight(wx, wz);
      if (h > 14) {
        g.fillStyle = h > 80 ? 'rgba(150,140,120,0.35)' : 'rgba(105,115,78,0.28)';
        g.beginPath(); g.arc(x, y, 14 + Math.min(30, h * 0.3), 0, Math.PI * 2); g.fill();
      }
    }
    // fields around farm & village
    const field = (x, z, w, d, col) => {
      g.fillStyle = col;
      g.fillRect(w2b(x - w / 2), w2b(z - d / 2), w * s, d * s);
    };
    field(-520, 160, 110, 90, '#a7a45b');
    field(-612, 150, 44, 56, '#8fa55c');
    field(-428, 176, 42, 60, '#b3a259');
    field(-820, 132, 260, 200, '#93975a');
    field(-940, 80, 60, 50, '#b5a558');
    field(-700, 80, 60, 40, '#8fa55c');
    // industrial zone
    g.fillStyle = '#7d7872';
    g.fillRect(w2b(430), w2b(-450), 560 * s, 384 * s);
    // highway / rural / industrial roads (city drawn last)
    const drawStrip = (st, scaleW = 1) => {
      const style = ROAD_STYLE[st.kind] || ROAD_STYLE.rural;
      g.strokeStyle = style.color;
      g.lineWidth = Math.max(2.2, st.half * 2 * s * style.w * scaleW);
      g.lineCap = st.kind === 'city' ? 'round' : 'butt';
      // approximate skip ranges (only highways have them)
      const segs = [];
      let cur = st.a;
      for (const [s0, s1] of (st.skip || [])) {
        if (s0 > cur) segs.push([cur, Math.min(s0, st.b)]);
        cur = Math.max(cur, s1);
      }
      if (cur < st.b) segs.push([cur, st.b]);
      for (const [a, b] of segs) {
        if (b <= a) continue;
        g.beginPath();
        if (st.axis === 'x') { g.moveTo(w2b(a), w2b(st.c)); g.lineTo(w2b(b), w2b(st.c)); }
        else { g.moveTo(w2b(st.c), w2b(a)); g.lineTo(w2b(st.c), w2b(b)); }
        g.stroke();
      }
      if (st.kind === 'highway' || st.kind === 'city') {
        // dashed centre line
        g.save();
        g.strokeStyle = st.kind === 'highway' ? 'rgba(255,235,180,0.65)' : 'rgba(160,150,130,0.5)';
        g.lineWidth = 1;
        g.setLineDash([5, 5]);
        for (const [a, b] of segs) {
          if (b <= a) continue;
          g.beginPath();
          if (st.axis === 'x') { g.moveTo(w2b(a), w2b(st.c)); g.lineTo(w2b(b), w2b(st.c)); }
          else { g.moveTo(w2b(st.c), w2b(a)); g.lineTo(w2b(st.c), w2b(b)); }
          g.stroke();
        }
        g.restore();
      }
    };
    for (const kind of ['rural', 'village', 'industrial', 'highway']) {
      for (const st of ROAD_STRIPS) if (st.kind === kind) drawStrip(st);
    }
    // city base
    const c0 = ROAD_COORDS[0], c1 = ROAD_COORDS[7];
    g.fillStyle = '#a59d8d';
    g.fillRect(w2b(c0), w2b(c0), (c1 - c0) * s, (c1 - c0) * s);
    for (let bx = 0; bx < 7; bx++) {
      for (let bz = 0; bz < 7; bz++) {
        const bb = blockSlabBounds(bx, bz);
        const type = blockTypeAt(bx, bz);
        g.fillStyle = BLOCK_COLORS[type] || BLOCK_COLORS.default;
        g.fillRect(w2b(bb.x0), w2b(bb.z0), (bb.x1 - bb.x0) * s, (bb.z1 - bb.z0) * s);
        g.strokeStyle = 'rgba(60,55,45,0.25)';
        g.lineWidth = 1;
        g.strokeRect(w2b(bb.x0) + 0.5, w2b(bb.z0) + 0.5, (bb.x1 - bb.x0) * s - 1, (bb.z1 - bb.z0) * s - 1);
      }
    }
    // green parks / temple courtyards accents
    for (let bx = 0; bx < 7; bx++) for (let bz = 0; bz < 7; bz++) {
      if (blockTypeAt(bx, bz) === 'park') {
        const bb = blockBounds(bx, bz);
        g.fillStyle = '#76a663';
        g.fillRect(w2b(bb.ix0), w2b(bb.iz0), (bb.ix1 - bb.ix0) * s, (bb.iz1 - bb.iz0) * s);
      }
    }
    for (const st of ROAD_STRIPS) if (st.kind === 'city') drawStrip(st, 1.15);
    // field rows / texture touch
    g.strokeStyle = 'rgba(70,80,45,0.16)';
    g.lineWidth = 1;
    for (let z = -980; z <= 980; z += 28) {
      g.beginPath(); g.moveTo(0, w2b(z)); g.lineTo(BASE_PX, w2b(z)); g.stroke();
    }
    // border shade
    const grad = g.createRadialGradient(BASE_PX / 2, BASE_PX / 2, BASE_PX * 0.3, BASE_PX / 2, BASE_PX / 2, BASE_PX * 0.72);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(10,14,10,0.35)');
    g.fillStyle = grad;
    g.fillRect(0, 0, BASE_PX, BASE_PX);
    return c;
  }

  _drawLandmarks(ctx, toXY, opts = {}) {
    for (const lm of LANDMARKS) {
      const [x, y] = toXY(lm.x, lm.z);
      if (x < -20 || y < -20 || x > (opts.w || 320) + 20 || y > (opts.h || 320) + 20) continue;
      ctx.beginPath();
      ctx.arc(x, y, opts.r || 3.2, 0, Math.PI * 2);
      ctx.fillStyle = lm.color;
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(20,18,14,0.75)';
      ctx.stroke();
      if (opts.labels) {
        ctx.font = "600 11px 'Hind', sans-serif";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(12,14,16,0.8)';
        ctx.strokeText(lm.hi, x, y + 6);
        ctx.fillStyle = '#fff4dd';
        ctx.fillText(lm.hi, x, y + 6);
      }
    }
  }

  _drawPin(ctx, x, y, color, size = 6, pulse = 0) {
    ctx.save();
    ctx.translate(x, y);
    const r = size + pulse * 1.2;
    ctx.beginPath();
    ctx.moveTo(0, r * 1.35);
    ctx.lineTo(-r * 0.85, 0);
    ctx.lineTo(0, -r * 0.95);
    ctx.lineTo(r * 0.85, 0);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#1d1408';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0.4, r * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = '#fff5dc';
    ctx.fill();
    ctx.restore();
  }

  _drawPlayerArrow(ctx, x, y, yaw, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI - yaw);
    ctx.beginPath();
    ctx.moveTo(0, -11 * scale);
    ctx.lineTo(7.5 * scale, 8 * scale);
    ctx.lineTo(0, 4.2 * scale);
    ctx.lineTo(-7.5 * scale, 8 * scale);
    ctx.closePath();
    ctx.fillStyle = '#ffd166';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#241305';
    ctx.stroke();
    ctx.restore();
  }

  // ------------------------------------------------------------- minimap
  drawMinimap() {
    const ctx = this.miniCtx;
    if (!ctx) return;
    const g = this.game;
    const p = g.player;
    const v = g.vehicles.active;
    const fx = v ? v.x : p.x, fz = v ? v.z : p.z;
    const fyaw = v ? v.yaw : p.yaw;
    const W = 320, H = 320, C = 160, s = C / MINI_RANGE; // px per metre
    const toXY = (x, z) => [(x - fx) * s + C, (z - fz) * s + C];

    ctx.fillStyle = '#6f7d55';
    ctx.fillRect(0, 0, W, H);

    // Base map crop
    const x0 = Math.max(MAP_MIN, fx - MINI_RANGE), x1 = Math.min(MAP_MIN + MAP_SPAN, fx + MINI_RANGE);
    const z0 = Math.max(MAP_MIN, fz - MINI_RANGE), z1 = Math.min(MAP_MIN + MAP_SPAN, fz + MINI_RANGE);
    if (x1 > x0 && z1 > z0) {
      const sx = (x0 - MAP_MIN) * BASE_SCALE, sy = (z0 - MAP_MIN) * BASE_SCALE;
      const sw = (x1 - x0) * BASE_SCALE, sh = (z1 - z0) * BASE_SCALE;
      const [dx, dy] = toXY(x0, z0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(this.baseMap, sx, sy, sw, sh, dx, dy, (x1 - x0) * s, (z1 - z0) * s);
    }

    // traffic (tiny dots)
    if (g.npcs) {
      ctx.fillStyle = 'rgba(235,235,235,0.8)';
      for (const car of g.npcs.traffic) {
        if (!car.active) continue;
        const [x, y] = toXY(car.x, car.z);
        if (x < -5 || y < -5 || x > W + 5 || y > H + 5) continue;
        ctx.beginPath(); ctx.arc(x, y, 2.0, 0, Math.PI * 2); ctx.fill();
      }
      // goons
      for (const goon of g.npcs.goons) {
        if (goon.dead) continue;
        const [x, y] = toXY(goon.x, goon.z);
        if (x < -8 || y < -8 || x > W + 8 || y > H + 8) continue;
        ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = '#ff4d3d'; ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = '#3a0805'; ctx.stroke();
      }
    }

    // garage (blue)
    {
      const [x, y] = toXY(GARAGE_ZONE.x, GARAGE_ZONE.z);
      if (x > -10 && y > -10 && x < W + 10 && y < H + 10) {
        ctx.beginPath(); ctx.arc(x, y, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = '#58b7e8'; ctx.fill();
        ctx.lineWidth = 1.6; ctx.strokeStyle = '#0c2230'; ctx.stroke();
        ctx.fillStyle = '#eaf7ff'; ctx.font = "700 8px 'Barlow Condensed', sans-serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('G', x, y + 0.5);
      }
    }

    // owned vehicles (skip the one we are driving)
    if (g.vehicles) {
      for (const car of g.vehicles.list) {
        if (car.driver) continue;
        const [x, y] = toXY(car.x, car.z);
        if (x < -8 || y < -8 || x > W + 8 || y > H + 8) continue;
        ctx.save();
        ctx.translate(x, y); ctx.rotate(Math.PI - car.yaw);
        ctx.fillStyle = '#f2efe4';
        ctx.strokeStyle = 'rgba(20,20,24,0.8)'; ctx.lineWidth = 1.2;
        const w = Math.max(3, car.spec.width * s * 0.95), l = Math.max(4.5, car.spec.length * s * 0.95);
        ctx.beginPath(); ctx.rect(-w / 2, -l / 2, w, l); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }

    // landmarks
    this._drawLandmarks(ctx, toXY, { w: W, h: H, r: 2.8 });

    // mission target pin
    const ms = g.missions;
    const tgt = ms ? ms.target() : null;
    if (tgt && ms.step.marker && !ms.flags.missionDone) {
      const [x, y] = toXY(tgt.x, tgt.z);
      const dx = x, dy = y;
      ctx.save();
      if (x < 10 || y < 10 || x > W - 10 || y > H - 10) {
        // clamp pin to the minimap edge with an arrow-like marker
        const ang = Math.atan2(y - C, x - C);
        const ex = C + Math.cos(ang) * (C - 14), ey = C + Math.sin(ang) * (C - 14);
        ctx.translate(ex, ey); ctx.rotate(ang + Math.PI / 2);
        ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(7, 7); ctx.lineTo(-7, 7); ctx.closePath();
        ctx.fillStyle = '#ff9933'; ctx.fill(); ctx.strokeStyle = '#2a1303'; ctx.lineWidth = 1.6; ctx.stroke();
      } else {
        this._drawPin(ctx, x, y, '#ff9933', 6.4, Math.sin(performance.now() * 0.006));
      }
      ctx.restore();
    }

    // viewport arrow
    this._drawPlayerArrow(ctx, C, C, fyaw, 0.92);

    // inner vignette
    const grad = ctx.createRadialGradient(C, C, C * 0.62, C, C, C * 1.02);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(6,10,8,0.42)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  // ---------------------------------------------------------------- big map
  mapFocus() {
    const g = this.game;
    const v = g.vehicles.active;
    return v ? { x: v.x, z: v.z, yaw: v.yaw } : { x: g.player.x, z: g.player.z, yaw: g.player.yaw };
  }

  _clampMap() {
    const lim = 1040;
    this.map.cx = Math.max(-lim, Math.min(lim, this.map.cx));
    this.map.cz = Math.max(-lim, Math.min(lim, this.map.cz));
    this.map.scale = Math.max(0.22, Math.min(2.2, this.map.scale));
  }

  zoomMap(factor) {
    this.map.scale = Math.max(0.22, Math.min(2.2, this.map.scale * factor));
    const f = this.mapFocus();
    // keep the player roughly in view after zooming
    this.map.cx += (f.x - this.map.cx) * 0.0;
  }

  centerMap() {
    const f = this.mapFocus();
    this.map.cx = f.x; this.map.cz = f.z;
    this._clampMap();
  }

  openBigMap() {
    const f = this.mapFocus();
    this.map.cx = f.x; this.map.cz = f.z;
    // fit roughly a 1.9 km window initially
    const c = this.el.bigmap;
    const w = c ? c.clientWidth || 600 : 600;
    this.map.scale = Math.max(0.24, Math.min(0.7, w / 1700));
    this._clampMap();
    this.drawBigMap();
  }

  drawBigMap() {
    const canvas = this.el.bigmap;
    const ctx = this.bigCtx;
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = rect.width, H = rect.height;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#6f7d55';
    ctx.fillRect(0, 0, W, H);
    const { cx, cz, scale } = this.map;
    const toXY = (x, z) => [(x - cx) * scale + W / 2, (z - cz) * scale + H / 2];

    // whole base map
    const [bx, by] = toXY(MAP_MIN, MAP_MIN);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.baseMap, bx, by, MAP_SPAN * scale, MAP_SPAN * scale);

    const g = this.game;
    if (g.npcs) {
      // traffic
      ctx.fillStyle = 'rgba(240,240,240,0.85)';
      for (const car of g.npcs.traffic) {
        if (!car.active) continue;
        const [x, y] = toXY(car.x, car.z);
        ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      for (const goon of g.npcs.goons) {
        if (goon.dead) continue;
        const [x, y] = toXY(goon.x, goon.z);
        ctx.beginPath(); ctx.arc(x, y, 4.4, 0, Math.PI * 2);
        ctx.fillStyle = '#ff4d3d'; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = '#3a0805'; ctx.stroke();
      }
    }
    // owned vehicles
    if (g.vehicles) {
      for (const car of g.vehicles.list) {
        if (car.driver) continue;
        const [x, y] = toXY(car.x, car.z);
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI - car.yaw);
        ctx.fillStyle = '#f4f1e6'; ctx.strokeStyle = 'rgba(20,20,24,0.85)'; ctx.lineWidth = 1.3;
        const w = Math.max(3.5, car.spec.width * scale), l = Math.max(5, car.spec.length * scale);
        ctx.beginPath(); ctx.rect(-w / 2, -l / 2, w, l); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }
    // garage
    {
      const [x, y] = toXY(GARAGE_ZONE.x, GARAGE_ZONE.z);
      ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#58b7e8'; ctx.fill(); ctx.lineWidth = 1.8; ctx.strokeStyle = '#0c2230'; ctx.stroke();
      ctx.fillStyle = '#0b1c26'; ctx.font = "700 9px 'Barlow Condensed', sans-serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('GARAGE', x, y + 16);
    }
    // landmarks with labels on the big map
    this._drawLandmarks(ctx, toXY, { w: W, h: H, r: 4.4, labels: true });

    // mission marker
    const ms = g.missions;
    const tgt = ms ? ms.target() : null;
    if (tgt && ms.step.marker && !ms.flags.missionDone) {
      const [x, y] = toXY(tgt.x, tgt.z);
      this._drawPin(ctx, x, y, '#ff9933', 8.5, Math.sin(performance.now() * 0.006));
    }
    // player
    const f = this.mapFocus();
    const [px, py] = toXY(f.x, f.z);
    // soft pulse ring
    const pr = 15 + Math.sin(performance.now() * 0.005) * 3;
    ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,209,102,0.5)'; ctx.lineWidth = 2; ctx.stroke();
    this._drawPlayerArrow(ctx, px, py, f.yaw, 1.05);

    // scale bar
    const barM = scale > 1 ? 100 : scale > 0.5 ? 250 : 500;
    const barPx = barM * scale;
    ctx.fillStyle = 'rgba(10,14,18,0.72)';
    ctx.fillRect(W - barPx - 28, H - 34, barPx + 20, 24);
    ctx.strokeStyle = '#fff2d8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W - barPx - 18, H - 22); ctx.lineTo(W - 18, H - 22);
    ctx.moveTo(W - barPx - 18, H - 27); ctx.lineTo(W - barPx - 18, H - 17);
    ctx.moveTo(W - 18, H - 27); ctx.lineTo(W - 18, H - 17); ctx.stroke();
    ctx.fillStyle = '#fff2d8'; ctx.font = "700 11px 'Barlow Condensed', sans-serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText(barM >= 1000 ? (barM / 1000) + ' km' : barM + ' m', W - barPx / 2 - 18, H - 28);
  }
}
