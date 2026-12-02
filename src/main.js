import * as THREE from 'three';
import '@fontsource/noto-sans-devanagari/400.css';
import '@fontsource/noto-sans-devanagari/600.css';
import '@fontsource/noto-sans-gujarati/400.css';
import '@fontsource/noto-sans-gujarati/600.css';
import './style.css';

import { World } from './world.js';
import { Environment } from './environment.js';
import { Player } from './character.js';
import {
  Vehicle, createParkedFleet, TrafficSystem, PedestrianSystem, createVehicleModel
} from './vehicles.js';
import {
  CITIES, CITY_BY_ID, HIGHWAYS, COASTLINE, MISSIONS, SIDE_MISSIONS, ALL_MISSIONS,
  PROPERTIES, PROPERTY_BY_ID, VEHICLES, CHAPTERS, SPAWN, WORLD
} from './data.js';
import {
  clamp, damp, dampAngle, dist2D, money, rngFor, range, makeCurve, TAU
} from './utils.js';

const $ = id => document.getElementById(id);
const SAVE_KEY = 'pranikk-open-world-v1';
const SETTINGS_KEY = 'pranikk-settings-v1';

const PAINT_COLORS = [
  '#e7dfc9', '#1d2732', '#b23b30', '#2d3b33', '#e5b83d', '#f0ede4',
  '#6b7280', '#7d3f2e', '#2f557b', '#181a1b', '#9e3d31', '#2d6b45'
];
const RIM_COLORS = ['#c9c6bd', '#2b2b2b', '#d8b56a', '#8f9497', '#8a2f2a'];
const SKIN_TONES = ['#8d6247', '#a9795a', '#c19370', '#6f4a36', '#d2a57e'];
const HAIR_STYLES = ['short', 'side', 'bun', 'long'];
const ACCESSORIES = ['none', 'shades', 'cap', 'earring'];

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
function safeJSON(raw, fallback) {
  try { return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
function formatDistance(m) {
  if (m >= 1000) return `${(m / 1000).toFixed(2)} km`;
  return `${Math.round(m)} m`;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ─────────────────────────────────────────────────────────────
// Tiny procedural audio engine
// ─────────────────────────────────────────────────────────────
class AudioSystem {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.engineOsc = null;
    this.engineGain = null;
    this.engineFilter = null;
    this.started = false;
  }
  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.45;
      this.master.connect(this.ctx.destination);

      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0.0001;
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 520;
      this.engineFilter.Q.value = 3.2;
      this.engineOsc = this.ctx.createOscillator();
      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 52;
      this.engineOsc.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.master);
      this.engineOsc.start();
      this.started = true;
    } catch { this.ctx = null; }
  }
  engine(speed, top, throttle) {
    if (!this.ctx || !this.engineOsc) return;
    const t = this.ctx.currentTime;
    const load = clamp(speed / Math.max(1, top), 0, 1);
    const target = this.started ? 0.035 + load * 0.075 + (throttle ? 0.03 : 0) : 0.0001;
    this.engineGain.gain.setTargetAtTime(target, t, 0.08);
    this.engineOsc.frequency.setTargetAtTime(46 + load * 105 + (throttle ? 14 : 0), t, 0.08);
    this.engineFilter.frequency.setTargetAtTime(380 + load * 900, t, 0.1);
  }
  stopEngine() {
    if (!this.ctx || !this.engineGain) return;
    this.engineGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.2);
  }
  blip(freq = 520, dur = 0.07, type = 'triangle', vol = 0.06) {
    if (!this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g); g.connect(this.master);
      osc.start(t); osc.stop(t + dur + 0.02);
    } catch {}
  }
}

// ─────────────────────────────────────────────────────────────
// Game
// ─────────────────────────────────────────────────────────────
class Game {
  constructor() {
    this.canvas = $('scene');
    this.clock = new THREE.Clock();
    this.elapsed = 0;

    this.settings = safeJSON(localStorage.getItem(SETTINGS_KEY), {
      quality: 'medium', lang: 'both', sens: 1, showFps: 0
    });
    this.settings.quality = this.settings.quality || 'medium';
    this.settings.sens = Number(this.settings.sens) || 1;

    this.mode = 'loading';
    this.started = false;
    this.pausedFrom = 'playing';
    this.mapReturn = 'playing';
    this.screenReturn = 'menu';

    this.money = 12500;
    this.xp = 0;
    this.completed = [];
    this.ownedVehicles = ['ambassador'];
    this.ownedProperties = [];
    this.vehicleConfigs = {};
    this.playerConfig = null;

    this.activeMission = null;
    this.stepIndex = 0;
    this.activeStep = null;
    this.stepTarget = null;
    this.marker = null;
    this.stepActors = [];
    this.race = null;
    this.chase = null;
    this.defend = null;
    this.escapeTimer = null;

    this.currentVehicle = null;
    this.nearestVehicle = null;
    this.interactTarget = null;
    this.waypoint = null;
    this.waypointMarker = null;
    this.selectedCity = 'rajkot';
    this.selectedChapter = 1;
    this.selectedMissionId = null;

    this.cameraYaw = Math.PI;
    this.cameraPitch = 0.26;
    this.cameraDist = 5.4;
    this.dragging = false;
    this.lastPointer = { x: 0, y: 0 };
    this.menuOrbit = 0;

    this.keys = Object.create(null);
    this.joystick = { x: 0, y: 0 };
    this.touchDrive = { forward: false, back: false, left: false, right: false };
    this.jumpQueued = false;

    this.lastCityId = null;
    this.lastHud = 0;
    this.fpsInfo = { frames: 0, last: performance.now(), value: 0 };
    this.autoSaveTimer = 0;
    this.cineTimer = 0;
    this.cineIndex = 0;
    this.cineLines = [];
    this.cineOnDone = null;
    this.cineMission = null;

    this.garage = null;
    this.flashEl = null;

    this.audio = new AudioSystem();
  }

  // ── boot ───────────────────────────────────────────────────
  async boot() {
    const statuses = [
      'Waking up Rajkot…', 'Laying the highways of Gujarat…', 'Raising the clock tower…',
      'Lighting the ghats of Varanasi-style lanes…', 'Seeding the White Rann…',
      'Building the glass of Gurugram…', 'Saddling the Bullet…', 'Opening the world…'
    ];
    let p = 0;
    const tick = setInterval(() => {
      p = Math.min(92, p + 4 + Math.random() * 7);
      const fill = $('loadFill'); if (fill) fill.style.width = p + '%';
      const st = $('loadStatus');
      if (st) st.textContent = statuses[Math.min(statuses.length - 1, Math.floor(p / 12))];
    }, 90);

    await delay(120);
    this.init();
    await delay(260);
    clearInterval(tick);
    $('loadFill').style.width = '100%';
    $('loadStatus').textContent = 'A game by Pranikk.';
    await delay(500);
    $('loader').classList.add('hidden');
    $('menu').classList.remove('hidden');
    this.mode = 'menu';
    this.menuOrbit = 0;
    this.refreshContinueButton();
    this.updateMenuMeta();
  }

  init() {
    // renderer
    const r = new THREE.WebGLRenderer({
      canvas: this.canvas, antialias: true, powerPreference: 'high-performance', alpha: false
    });
    r.setSize(window.innerWidth, window.innerHeight, false);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;
    r.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer = r;
    this.applyQuality(this.settings.quality, true);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.12, 5200);
    this.camera.position.set(-760, 18, 320);
    this.camera.lookAt(-760, 8, 160);

    this.env = new Environment(this.scene, this.renderer, this.settings.quality);
    this.env.setTime(9.33);
    this.env.setWeather('clear');
    this.env.setFocus(-760, 160);

    this.world = new World(this.scene, this.settings.quality);
    this.player = new Player(this.scene, this.world);
    this.playerConfig = { ...this.player.config };
    this.player.spawn(SPAWN.offset[0] + CITY_BY_ID[SPAWN.city].center[0], SPAWN.offset[1] + CITY_BY_ID[SPAWN.city].center[1], SPAWN.yaw);

    this.fleet = createParkedFleet(this.scene, this.world);
    for (const v of this.fleet) v.home = { x: v.position.x, z: v.position.z, yaw: v.yaw };
    this.traffic = new TrafficSystem(this.scene, this.world);
    this.peds = new PedestrianSystem(this.scene, this.world);

    // streetlight atmosphere near the garage
    const warm = new THREE.PointLight('#ffd7a0', 30, 55, 2);
    warm.position.set(-822, 7, 222);
    this.scene.add(warm);

    this.bindUI();
    this.bindInput();
    this.bindCanvasPointer();
    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.mode = 'menu';
    this.loop();
  }

  applyQuality(q, initial = false) {
    this.settings.quality = q;
    const dpr = window.devicePixelRatio || 1;
    let ratio = 1;
    if (q === 'low') ratio = Math.min(dpr, 1);
    else if (q === 'medium') ratio = Math.min(dpr, 1.35);
    else if (q === 'high') ratio = Math.min(dpr, 2);
    else ratio = Math.min(dpr, 2.25);
    if (this.renderer) this.renderer.setPixelRatio(ratio);
    if (this.env) this.env.setQuality(q);
    if (this.renderer) {
      this.renderer.shadowMap.enabled = q !== 'low';
    }
    if (!initial) this.saveSettings();
  }

  resize() {
    if (!this.renderer || !this.camera) return;
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.garage?.renderer) {
      const c = $('garageCanvas');
      if (c && c.clientWidth) this.garage.renderer.setSize(c.clientWidth, c.clientHeight, false);
      if (this.garage.camera) {
        this.garage.camera.aspect = Math.max(0.2, c.clientWidth / Math.max(1, c.clientHeight));
        this.garage.camera.updateProjectionMatrix();
      }
    }
  }

  // ── UI wiring ──────────────────────────────────────────────
  bindUI() {
    $('btnStart').addEventListener('click', () => this.startNewGame());
    $('btnContinue').addEventListener('click', () => this.continueGame());
    $('btnMenuMissions').addEventListener('click', () => this.openMissions('menu'));
    $('btnMenuSettings').addEventListener('click', () => this.openSettings('menu'));
    $('btnMenuCredits').addEventListener('click', () => this.openCredits());

    $('modalClose').addEventListener('click', () => this.closeModal());
    $('modal').querySelector('.modal-backdrop')?.addEventListener('click', () => this.closeModal());

    $('mapClose').addEventListener('click', () => this.closeMap());
    $('btnFastTravel').addEventListener('click', () => this.fastTravel());
    $('btnWaypoint').addEventListener('click', () => this.clearWaypoint());
    $('minimapWrap').addEventListener('click', () => { if (this.mode === 'playing') this.openMap('playing'); });
    $('bigMap').addEventListener('click', e => this.onBigMapClick(e));
    $('bigMap').addEventListener('mousemove', e => this.onBigMapMove(e));

    document.querySelectorAll('#mapScreen .side-tabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#mapScreen .side-tabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.renderMapSide(tab.dataset.tab);
      });
    });

    $('missionsClose').addEventListener('click', () => this.closeMissions());
    $('garageClose').addEventListener('click', () => this.closeGarage());
    $('garageApply').addEventListener('click', () => this.applyGarage());
    document.querySelectorAll('#garageScreen .side-tabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#garageScreen .side-tabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.renderGarageBody(tab.dataset.gtab);
      });
    });

    $('pauseResume').addEventListener('click', () => this.resumeFromPause());
    $('pauseMissions').addEventListener('click', () => { this.pausedFrom = 'paused'; this.openMissions('pause'); });
    $('pauseGarage').addEventListener('click', () => this.openGarage('pause'));
    $('pauseMap').addEventListener('click', () => this.openMap('pause'));
    $('pauseSettings').addEventListener('click', () => this.openSettings('pause'));
    $('pauseSave').addEventListener('click', () => { this.saveGame(true); this.toast('SAVED', 'Your progress is safe.'); });
    $('pauseMenu').addEventListener('click', () => this.quitToMenu());

    $('settingsClose').addEventListener('click', () => this.closeSettings());
    $('setQuality').addEventListener('change', e => { this.applyQuality(e.target.value); this.updateQualityMeter(); });
    $('setTime').addEventListener('input', e => { this.env.setTime(parseFloat(e.target.value)); });
    $('setWeather').addEventListener('change', e => { this.env.setWeather(e.target.value); this.saveSettings(); });
    $('setSens').addEventListener('input', e => { this.settings.sens = parseFloat(e.target.value); this.saveSettings(); });
    $('setLang').addEventListener('change', e => { this.settings.lang = e.target.value; this.saveSettings(); this.refreshCineLine(); });
    $('setFps').addEventListener('change', e => {
      this.settings.showFps = e.target.value === '1';
      $('fpsCounter').classList.toggle('hidden', !this.settings.showFps);
      this.saveSettings();
    });

    $('cineNext').addEventListener('click', () => this.nextCineLine());
    $('cineSkip').addEventListener('click', () => this.endCinematic());
    $('completeNext').addEventListener('click', () => this.onCompleteContinue());
    $('creditsClose').addEventListener('click', () => this.closeCredits());

    $('btnTouchRun').addEventListener('pointerdown', e => { e.preventDefault(); this.touchRun = !this.touchRun; $('btnTouchRun').style.background = this.touchRun ? 'rgba(231,180,91,.4)' : ''; this.audio.ensure(); });
    $('btnTouchJump').addEventListener('pointerdown', e => { e.preventDefault(); this.jumpQueued = true; this.audio.ensure(); });
    $('btnTouchInteract').addEventListener('pointerdown', e => { e.preventDefault(); this.handleInteract(); this.audio.ensure(); });
    $('btnTouchMap').addEventListener('pointerdown', e => { e.preventDefault(); if (this.mode === 'playing') this.openMap('playing'); });

    const joy = $('joystick');
    const knob = $('joystickKnob');
    let joyId = null;
    const joyMove = (e) => {
      const rect = joy.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      let dx = (e.clientX - cx) / (rect.width * 0.4);
      let dy = (e.clientY - cy) / (rect.height * 0.4);
      const len = Math.hypot(dx, dy);
      if (len > 1) { dx /= len; dy /= len; }
      this.joystick.x = dx; this.joystick.y = dy;
      knob.style.transform = `translate(calc(-50% + ${dx * 36}px), calc(-50% + ${dy * 36}px))`;
    };
    joy.addEventListener('pointerdown', e => {
      e.preventDefault(); joyId = e.pointerId; joy.setPointerCapture(e.pointerId);
      this.audio.ensure(); joyMove(e);
    });
    joy.addEventListener('pointermove', e => { if (e.pointerId === joyId) joyMove(e); });
    const joyEnd = e => {
      if (e.pointerId !== joyId) return;
      joyId = null; this.joystick.x = 0; this.joystick.y = 0;
      knob.style.transform = 'translate(-50%, -50%)';
    };
    joy.addEventListener('pointerup', joyEnd);
    joy.addEventListener('pointercancel', joyEnd);

    const driveHold = (id, key) => {
      const el = $(id);
      el.addEventListener('pointerdown', e => { e.preventDefault(); this.touchDrive[key] = true; this.audio.ensure(); });
      const off = e => { e.preventDefault(); this.touchDrive[key] = false; };
      el.addEventListener('pointerup', off);
      el.addEventListener('pointercancel', off);
      el.addEventListener('pointerleave', off);
    };
    driveHold('btnDriveGas', 'forward');
    driveHold('btnDriveBrake', 'back');
    driveHold('btnDriveLeft', 'left');
    driveHold('btnDriveRight', 'right');
    $('btnDriveExit').addEventListener('pointerdown', e => { e.preventDefault(); this.handleInteract(); });
  }

  bindInput() {
    window.addEventListener('keydown', e => {
      const c = e.code;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(c)) e.preventDefault();
      this.keys[c] = true;
      if (e.repeat) return;
      if (c === 'Space') {
        if (!this.mode || this.mode === 'cinematic') return;
        if (this.mode === 'playing') this.jumpQueued = true;
      }
      if (c === 'KeyE' && this.mode === 'playing') this.handleInteract();
      if (c === 'Escape') this.handleEscape();
      if (c === 'KeyM') { if (this.mode === 'map') this.closeMap(); else if (this.mode === 'playing' || this.mode === 'paused') this.openMap(this.mode); }
      if (c === 'KeyJ' && (this.mode === 'playing' || this.mode === 'paused')) this.openMissions(this.mode);
      if (c === 'KeyG' && this.mode === 'playing') this.openGarage('playing');
      if ((c === 'Enter' || c === 'NumpadEnter' || c === 'Space') && this.mode === 'cinematic') { this.nextCineLine(); }
      if ((c === 'Enter' || c === 'NumpadEnter') && this.mode === 'menu') this.startNewGame();
      if (c === 'KeyP' && this.mode === 'playing') this.openPause();
    });
    window.addEventListener('keyup', e => { this.keys[e.code] = false; });
    window.addEventListener('blur', () => { this.keys = Object.create(null); this.joystick.x = 0; this.joystick.y = 0; });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.mode === 'playing') this.openPause();
    });

    const touch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.isTouch = touch;
    if (touch) document.body.classList.add('touch-mode');
  }

  bindCanvasPointer() {
    const start = (e) => {
      if (this.mode !== 'playing') return;
      this.audio.ensure();
      if (e.target.closest && e.target.closest('#touchUI') && !e.target.closest('#lookZone')) return;
      this.dragging = true;
      this.lastPointer.x = e.clientX; this.lastPointer.y = e.clientY;
    };
    const move = (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      this.lastPointer.x = e.clientX; this.lastPointer.y = e.clientY;
      this.cameraYaw -= dx * 0.0026 * this.settings.sens;
      this.cameraPitch = clamp(this.cameraPitch + dy * 0.0022 * this.settings.sens, -0.08, 0.92);
    };
    const end = () => { this.dragging = false; };
    this.canvas.addEventListener('pointerdown', start);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    $('lookZone').addEventListener('pointerdown', start);
    this.canvas.addEventListener('wheel', e => {
      if (this.mode !== 'playing') return;
      e.preventDefault();
      this.cameraDist = clamp(this.cameraDist + e.deltaY * 0.006, 3.2, 16);
    }, { passive: false });
    this.canvas.addEventListener('contextmenu', e => e.preventDefault());
  }

  // ── main loop ──────────────────────────────────────────────
  loop() {
    requestAnimationFrame(() => this.loop());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.elapsed += dt;

    const frozen = ['paused', 'map', 'missions', 'garage', 'settings', 'complete', 'credits', 'modal'].includes(this.mode);

    if (this.mode === 'menu') {
      this.updateMenuCamera(dt);
      this.player.animate(dt, 0, false, false);
    } else if (this.mode === 'playing') {
      this.updateGame(dt);
    } else if (this.mode === 'cinematic') {
      this.updateCinematic(dt);
      this.updateCamera(dt, true);
    }

    if (!frozen) {
      this.env.update(dt, false);
      this.world.update(dt, this.elapsed, this.env);
      this.traffic.update(dt, this.elapsed, this.env);
      this.peds.update(dt, this.elapsed);
      if (this.mode === 'menu') this.player.update(dt, { forward: false, back: false, left: false, right: false, run: false, jump: false }, this.cameraYaw, this.world);
    }

    if (this.started && (this.mode === 'playing' || this.mode === 'cinematic')) {
      this.updateHud(dt);
    }

    if (this.mode === 'garage') this.renderGaragePreview(dt);

    this.renderer.render(this.scene, this.camera);

    this.fpsInfo.frames++;
    const now = performance.now();
    if (now - this.fpsInfo.last > 600) {
      this.fpsInfo.value = Math.round(this.fpsInfo.frames * 1000 / (now - this.fpsInfo.last));
      this.fpsInfo.frames = 0; this.fpsInfo.last = now;
      if (this.settings.showFps) $('fpsCounter').textContent = `${this.fpsInfo.value} FPS`;
    }
  }

  updateMenuCamera(dt) {
    this.menuOrbit += dt * 0.055;
    const cx = CITY_BY_ID.rajkot.center[0], cz = CITY_BY_ID.rajkot.center[1];
    const a = this.menuOrbit + 0.4;
    const x = cx + Math.cos(a) * 102;
    const z = cz + Math.sin(a) * 102;
    this.camera.position.lerp(new THREE.Vector3(x, 30 + Math.sin(this.menuOrbit * 0.7) * 3, z), 1 - Math.exp(-2.4 * dt));
    const look = new THREE.Vector3(cx + 30, 14, cz + 20);
    this.camera.lookAt(look);
    this.env.setFocus(cx, cz);
  }

  updateCamera(dt, cinematic = false) {
    if (cinematic) {
      const pos = this.player.mesh.position;
      const a = this.elapsed * 0.12;
      const target = new THREE.Vector3(pos.x + Math.cos(a) * 8, pos.y + 2.2, pos.z + Math.sin(a) * 8);
      this.camera.position.lerp(target, 1 - Math.exp(-2.5 * dt));
      this.camera.lookAt(pos.x, pos.y + 1.35, pos.z);
      return;
    }
    const target = new THREE.Vector3();
    let dist = 5.4, pitch = 0.26, height = 1.5;
    if (this.currentVehicle) {
      target.copy(this.currentVehicle.position);
      height = 1.6;
      dist = 9.2; pitch = 0.24;
      if (!this.dragging) this.cameraYaw = dampAngle(this.cameraYaw, this.currentVehicle.yaw, 2.3, dt);
      this.cameraPitch = damp(this.cameraPitch, 0.24, 3, dt);
      this.cameraDist = damp(this.cameraDist, dist, 2, dt);
    } else {
      target.copy(this.player.mesh.position);
      height = 1.5;
      this.cameraDist = damp(this.cameraDist, 5.4, 3, dt);
    }
    const d = this.cameraDist;
    const cosP = Math.cos(this.cameraPitch);
    const desired = new THREE.Vector3(
      target.x - Math.sin(this.cameraYaw) * d * cosP,
      target.y + height + Math.sin(this.cameraPitch) * d + 0.4,
      target.z - Math.cos(this.cameraYaw) * d * cosP
    );
    desired.y = Math.max(desired.y, 0.85);
    this.camera.position.lerp(desired, 1 - Math.exp(-13 * dt));
    this.camera.lookAt(target.x, target.y + height * 0.62, target.z);
  }

  updateGame(dt) {
    if (this.activeMission) this.updateMission(dt);

    const input = this.buildInput();
    if (this.currentVehicle) {
      this.currentVehicle.updatePlayer(dt, input, this.world, this.env, this.audio);
      this.player.position.set(this.currentVehicle.position.x, 0, this.currentVehicle.position.z);
      this.player.yaw = this.currentVehicle.yaw;
    } else {
      this.player.update(dt, input, this.cameraYaw, this.world);
      this.audio.stopEngine();
    }
    this.jumpQueued = false;

    this.env.setFocus(this.player.position.x, this.player.position.z);
    this.updateCamera(dt);
    this.checkCityChange();
    this.detectInteraction();
    this.updateMarkerPulse(dt);
    this.updateWaypointMarker();
    this.updateHudQuick(dt);

    this.autoSaveTimer += dt;
    if (this.autoSaveTimer > 25) { this.autoSaveTimer = 0; this.saveGame(false); }
  }

  buildInput() {
    const k = this.keys;
    const j = this.joystick;
    const td = this.touchDrive;
    return {
      forward: !!(k.KeyW || k.ArrowUp || td.forward || j.y < -0.3),
      back: !!(k.KeyS || k.ArrowDown || td.back || j.y > 0.3),
      left: !!(k.KeyA || k.ArrowLeft || td.left || j.x < -0.3),
      right: !!(k.KeyD || k.ArrowRight || td.right || j.x > 0.3),
      run: !!(k.ShiftLeft || k.ShiftRight || this.touchRun),
      jump: !!this.jumpQueued,
      handbrake: !!(k.Space && this.currentVehicle)
    };
  }

  // ── vehicles & interaction ─────────────────────────────────
  nearestParkedVehicle(maxDist = 6.2) {
    let best = null, bd = maxDist;
    for (const v of this.fleet) {
      if (v === this.currentVehicle) continue;
      const d = dist2D(this.player.position.x, this.player.position.z, v.position.x, v.position.z);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }

  enterVehicle(v) {
    if (!v || this.currentVehicle) return;
    v.enter(this.player);
    this.currentVehicle = v;
    this.player.position.copy(v.position);
    if (!this.ownedVehicles.includes(v.typeId)) this.ownedVehicles.push(v.typeId);
    this.audio.ensure();
    $('speedo').classList.remove('hidden');
    if (this.isTouch) $('driveUI').classList.remove('hidden');
    this.applyVehicleConfig(v);
    const name = VEHICLES[v.typeId]?.name || v.typeId;
    this.toast('VEHICLE', `${name} started. Drive carefully.`);
    this.audio.blip(420, 0.06, 'square', 0.04);
    this.saveGame(false);
  }

  exitVehicle() {
    const v = this.currentVehicle;
    if (!v) return;
    v.exit();
    const side = v.yaw + Math.PI / 2;
    let x = v.position.x + Math.sin(side) * 2.1;
    let z = v.position.z + Math.cos(side) * 2.1;
    [x, z] = this.world.collidePlayer(x, z, 0.34);
    this.currentVehicle = null;
    this.player.spawn(x, z, v.yaw);
    $('speedo').classList.add('hidden');
    $('driveUI').classList.add('hidden');
    this.audio.stopEngine();
    this.cameraPitch = 0.26;
    this.saveGame(false);
  }

  applyVehicleConfig(v) {
    const cfg = this.vehicleConfigs[v.typeId];
    if (cfg) v.applyCustomization(cfg);
  }

  summonVehicle(typeId) {
    if (!VEHICLES[typeId]) return;
    const yaw = this.cameraYaw + Math.PI / 2;
    let x = this.player.position.x + Math.sin(yaw) * 5;
    let z = this.player.position.z + Math.cos(yaw) * 5;
    [x, z] = this.world.collidePlayer(x, z, 1.2);
    const v = new Vehicle(this.scene, this.world, typeId, {
      x, z, yaw: this.cameraYaw, color: this.vehicleConfigs[typeId]?.color || VEHICLES[typeId].color,
      parked: true
    });
    v.home = { x, z, yaw: this.cameraYaw };
    this.fleet.push(v);
    this.applyVehicleConfig(v);
    this.toast('VEHICLE DELIVERED', `${VEHICLES[typeId].name} is waiting outside.`);
  }

  detectInteraction() {
    this.nearestVehicle = null;
    this.interactTarget = null;
    if (this.currentVehicle) {
      this.setPrompt('E', 'Exit vehicle');
      return;
    }
    const px = this.player.position.x, pz = this.player.position.z;

    if (this.activeStep && this.stepTarget && ['talk', 'photo', 'buy', 'customize'].includes(this.activeStep.type)) {
      const d = dist2D(px, pz, this.stepTarget.x, this.stepTarget.z);
      if (d < 8.5) {
        const labels = {
          talk: 'Talk to the contact', photo: 'Take the photograph',
          buy: 'Inspect the property', customize: 'Open Pranikk Garage'
        };
        this.interactTarget = { kind: 'mission' };
        this.setPrompt('E', labels[this.activeStep.type] || 'Interact');
        return;
      }
    }

    const v = this.nearestParkedVehicle();
    if (v) {
      this.nearestVehicle = v;
      this.interactTarget = { kind: 'vehicle', vehicle: v };
      this.setPrompt('E', `Enter ${VEHICLES[v.typeId]?.name || 'vehicle'}`);
      return;
    }

    let prop = null, pd = 8;
    for (const p of PROPERTIES) {
      const c = CITY_BY_ID[p.city];
      const wx = c.center[0] + p.offset[0], wz = c.center[1] + p.offset[1];
      const d = dist2D(px, pz, wx, wz);
      if (d < pd) { pd = d; prop = p; }
    }
    if (prop) {
      this.interactTarget = { kind: 'property', property: prop };
      this.setPrompt('E', this.ownedProperties.includes(prop.id) ? `Rest at ${prop.name}` : `Inspect ${prop.name}`);
      return;
    }
    this.setPrompt('', '');
  }

  setPrompt(key, text) {
    const el = $('prompt');
    if (!text) { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    el.querySelector('.key').textContent = key;
    $('promptText').textContent = text;
  }

  handleInteract() {
    if (this.mode !== 'playing') return;
    this.audio.ensure();
    if (this.currentVehicle) { this.exitVehicle(); return; }
    if (this.interactTarget?.kind === 'mission') {
      this.handleMissionInteract();
      return;
    }
    if (this.interactTarget?.kind === 'vehicle') {
      this.enterVehicle(this.interactTarget.vehicle);
      return;
    }
    if (this.interactTarget?.kind === 'property') {
      const p = this.interactTarget.property;
      if (this.ownedProperties.includes(p.id)) {
        this.player.heal(100);
        this.toast(p.name.toUpperCase(), 'You rest, eat, and get back on the road. Health and stamina restored.');
        this.audio.blip(620, 0.12, 'sine', 0.05);
      } else {
        this.openProperty(p);
      }
      return;
    }
    if (this.nearestVehicle) this.enterVehicle(this.nearestVehicle);
  }

  checkCityChange() {
    const city = this.world.cityAt(this.player.position.x, this.player.position.z);
    if (city.id !== this.lastCityId) {
      this.lastCityId = city.id;
      $('minimapCity').textContent = city.name.toUpperCase();
      if (this.started) this.showLocationBanner(city);
      if (!this.world.discovered) this.world.discovered = new Set();
      this.world.discovered.add(city.id);
    }
  }

  updateWaypointMarker() {
    if (!this.waypoint) {
      if (this.waypointMarker) { this.scene.remove(this.waypointMarker); this.waypointMarker = null; }
      return;
    }
    if (!this.waypointMarker) {
      this.waypointMarker = this.buildMarker(this.waypoint.x, this.waypoint.z, '#6fb9d6', 2.2, 22);
      this.scene.add(this.waypointMarker);
    }
    this.waypointMarker.position.set(this.waypoint.x, 0, this.waypoint.z);
  }

  // ── missions ───────────────────────────────────────────────
  chapterFor(mission) {
    if (mission.chapter) return CHAPTERS.find(c => c.id === mission.chapter) || CHAPTERS[0];
    return { id: 0, title: 'Side Ops', hindi: 'साइड मिशन', range: [0, 0], color: '#6fb9d6', desc: 'Work that pays while the main road waits.' };
  }

  startMission(id, opts = {}) {
    const mission = ALL_MISSIONS.find(m => m.id === id);
    if (!mission) return;
    this.started = true;
    this.activeMission = mission;
    this.stepIndex = opts.resumeStep ? clamp(opts.stepIndex || 0, 0, mission.steps.length - 1) : 0;
    this.activeStep = null;
    this.clearMissionVisuals();
    this.mode = 'playing';
    $('hud').classList.remove('hidden');
    if (this.isTouch) $('touchUI').classList.remove('hidden');
    this.setMissionTrackVisible(true);
    this.saveGame(false);

    if (mission.lines?.length && !opts.silentIntro) {
      this.showCinematic(mission, () => {
        if (this.activeMission === mission) this.setupStep();
      });
    } else {
      this.setupStep();
    }
  }

  setMissionTrackVisible(v) {
    $('missionTrack').classList.toggle('hidden', !v);
    if (!v) $('sideTrack').classList.add('hidden');
  }

  setupStep() {
    const mission = this.activeMission;
    if (!mission) return;
    const step = mission.steps[this.stepIndex];
    if (!step) { this.completeMission(); return; }

    this.clearMissionVisuals();
    this.activeStep = step;
    const cityId = step.city || mission.city;
    const city = CITY_BY_ID[cityId] || CITY_BY_ID.rajkot;
    let targetOffset = step.p;
    if (!targetOffset && step.propertyId) {
      const prop = PROPERTY_BY_ID[step.propertyId];
      if (prop) targetOffset = prop.offset;
    }
    if (!targetOffset && step.type === 'customize') targetOffset = [-62, 62];
    if (!targetOffset) targetOffset = [0, 0];
    const tx = city.center[0] + targetOffset[0];
    const tz = city.center[1] + targetOffset[1];
    this.stepTarget = { x: tx, z: tz, cityId };

    const chapter = this.chapterFor(mission);
    const chapterLabel = mission.chapter
      ? `CHAPTER ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][mission.chapter - 1]} · ${chapter.title.toUpperCase()}`
      : 'SIDE OPS';
    $('mtChapter').textContent = chapterLabel;
    $('mtTitle').textContent = mission.title;
    $('mtObjective').textContent = step.label;
    $('mtReward').textContent = `₹ ${money(mission.reward || 0)}`;

    this.race = null; this.chase = null; this.defend = null; this.escapeTimer = null;
    this.collectibles = [];
    this.stepResetAt = 0;

    if (step.type === 'collect') {
      this.spawnCollectibles(step, tx, tz);
      this.marker = this.buildMarker(tx, tz, '#e7b45b', 2.6, 24);
    } else if (step.type === 'race') {
      this.setupRace(step, city);
    } else if (step.type === 'chase') {
      this.setupChase(step, city);
    } else if (step.type === 'defend') {
      this.defend = { elapsed: 0, required: step.time, radius: step.radius || 18, x: tx, z: tz };
      this.marker = this.buildMarker(tx, tz, '#e7b45b', step.radius || 18, 26);
    } else if (step.type === 'escape') {
      this.escapeTimer = step.time;
      this.marker = this.buildMarker(tx, tz, '#e7b45b', 2.6, 26);
    } else {
      this.marker = this.buildMarker(tx, tz, '#e7b45b', 2.4, 22);
    }
    if (this.marker) this.scene.add(this.marker);

    this.audio.blip(680, 0.08, 'sine', 0.045);
    const place = city.name.toUpperCase();
    this.toast('OBJECTIVE', `${step.label} · ${place}`);
    this.saveGame(false);
  }

  clearMissionVisuals() {
    if (this.marker) { this.scene.remove(this.marker); this.marker = null; }
    for (const obj of this.stepActors) {
      if (obj?.parent) obj.parent.remove(obj);
    }
    this.stepActors = [];
    this.collectibles = [];
  }

  buildMarker(x, z, color = '#e7b45b', radius = 2.4, beam = 22) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, side: THREE.DoubleSide, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, Math.max(0.09, radius * 0.045), 8, 48), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.28;
    group.add(ring);

    const inner = new THREE.Mesh(new THREE.RingGeometry(radius * 0.3, radius * 0.95, 40),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
    inner.rotation.x = -Math.PI / 2;
    inner.position.y = 0.3;
    group.add(inner);

    const beamMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, radius * 0.12, beam, 10, 1, true),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    beamMesh.position.y = beam / 2;
    group.add(beamMesh);

    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0),
      new THREE.MeshBasicMaterial({ color, toneMapped: false }));
    diamond.position.y = 3.4;
    group.add(diamond);

    group.userData.ring = ring;
    group.userData.inner = inner;
    group.userData.diamond = diamond;
    group.userData.beam = beamMesh;
    return group;
  }

  updateMarkerPulse(dt) {
    const pulse = 1 + Math.sin(this.elapsed * 3.4) * 0.08;
    for (const marker of [this.marker, this.waypointMarker]) {
      if (!marker) continue;
      if (marker.userData.ring) marker.userData.ring.scale.setScalar(pulse);
      if (marker.userData.inner) marker.userData.inner.rotation.z += dt * 0.4;
      if (marker.userData.diamond) {
        marker.userData.diamond.rotation.y += dt * 1.6;
        marker.userData.diamond.position.y = 3.4 + Math.sin(this.elapsed * 2) * 0.25;
      }
    }
  }

  spawnCollectibles(step, tx, tz) {
    const rng = rngFor('collect-' + this.activeMission.id + '-' + this.stepIndex);
    const count = step.count || 3;
    const radius = Math.max(10, step.radius || 30);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU + rng() * 0.5;
      const dist = radius * (0.45 + rng() * 0.4);
      const x = tx + Math.cos(a) * dist;
      const z = tz + Math.sin(a) * dist;
      const group = new THREE.Group();
      group.position.set(x, 0, z);
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.55, 0.72),
        new THREE.MeshStandardMaterial({ color: '#b58a4c', roughness: 0.65, metalness: 0.2, emissive: '#7a4f18', emissiveIntensity: 0.4 }));
      crate.position.y = 1.0;
      crate.castShadow = true;
      group.add(crate);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 6, 28),
        new THREE.MeshBasicMaterial({ color: '#ffd27d', transparent: true, opacity: 0.8, toneMapped: false }));
      halo.rotation.x = Math.PI / 2;
      halo.position.y = 0.28;
      group.add(halo);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.35, 5, 8, 1, true),
        new THREE.MeshBasicMaterial({ color: '#ffc46b', transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      beam.position.y = 2.5;
      group.add(beam);
      this.scene.add(group);
      this.stepActors.push(group);
      this.collectibles.push({ mesh: group, crate, x, z, collected: false });
      this.world.addAnimated((t) => {
        if (!group.parent) return;
        group.rotation.y = t * 0.9 + i;
        crate.position.y = 1.0 + Math.sin(t * 2 + i) * 0.14;
      });
    }
  }

  setupRace(step, city) {
    const rng = rngFor('race-' + this.activeMission.id + '-' + this.stepIndex);
    const total = 5;
    const checkpoints = [];
    const base = rng() * TAU;
    for (let i = 0; i < total; i++) {
      const a = base + (i / total) * TAU;
      const r = city.radius * 0.56;
      const x = city.center[0] + Math.cos(a) * r;
      const z = city.center[1] + Math.sin(a) * r * 0.78;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.18, 8, 44),
        new THREE.MeshBasicMaterial({ color: i === 0 ? '#ffd27d' : '#8fb9c9', transparent: true, opacity: i === 0 ? 0.9 : 0.3, toneMapped: false }));
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, 0.5, z);
      this.scene.add(ring);
      this.stepActors.push(ring);
      checkpoints.push({ x, z, mesh: ring });
    }
    this.race = { checkpoints, index: 0, timeLeft: step.time || 90, total };
    this.marker = this.buildMarker(checkpoints[0].x, checkpoints[0].z, '#e7b45b', 4.4, 26);
    this.marker.userData.ring.visible = false;
    this.marker.position.set(checkpoints[0].x, 0, checkpoints[0].z);
  }

  setupChase(step, city) {
    const pts = [];
    const r = city.radius * 0.5;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      pts.push([city.center[0] + Math.cos(a) * r, city.center[1] + Math.sin(a) * r * 0.8]);
    }
    const curve = makeCurve([...pts, pts[0]], 0.4);
    const p = curve.getPointAt(0);
    const tan = curve.getTangentAt(0);
    const car = new Vehicle(this.scene, this.world, 'suv', {
      x: p.x, z: p.z, yaw: Math.atan2(tan.x, tan.z), color: '#1a1c1e', parked: false
    });
    car.headlight.visible = true;
    car.headlight.intensity = 70;
    this.stepActors.push(car.model);
    this.chase = {
      curve, length: curve.getLength(), car, t: 0, elapsed: 0,
      required: step.time || 40, warned: false
    };
    this.marker = this.buildMarker(p.x, p.z, '#e56363', 2.8, 20);
    this.marker.userData.ring.visible = false;
    this.marker.userData.beam.visible = false;
  }

  updateMission(dt) {
    if (!this.activeMission || !this.activeStep) return;
    if (this.stepResetAt && performance.now() < this.stepResetAt) return;
    const step = this.activeStep;
    const px = this.player.position.x, pz = this.player.position.z;
    const dist = this.stepTarget ? dist2D(px, pz, this.stepTarget.x, this.stepTarget.z) : 0;

    if (step.type === 'collect') {
      let got = 0;
      for (const c of this.collectibles) {
        if (c.collected) { got++; continue; }
        const d = dist2D(px, pz, c.x, c.z);
        if (d < (this.currentVehicle ? 4.8 : 3.2)) {
          c.collected = true;
          if (c.mesh.parent) c.mesh.parent.remove(c.mesh);
          got++;
          this.audio.blip(760, 0.08, 'triangle', 0.05);
          this.toast('COLLECTED', `${got} / ${this.collectibles.length} recovered.`);
        }
      }
      this.setObjectiveProgress(step, `${Math.min(got, this.collectibles.length)} / ${this.collectibles.length}`);
      $('mtDistance').textContent = `${Math.min(got, this.collectibles.length)} / ${this.collectibles.length}`;
      if (got >= this.collectibles.length) this.advanceStep();
      return;
    }

    if (step.type === 'race') return this.updateRace(dt);
    if (step.type === 'chase') return this.updateChase(dt);
    if (step.type === 'defend') return this.updateDefend(dt);
    if (step.type === 'escape') return this.updateEscape(dt, dist);

    if (dist < 6.5) {
      if (step.type === 'goto') { this.advanceStep(); return; }
      if (step.type === 'delivery') {
        if (step.vehicle && !this.currentVehicle) {
          this.setObjectiveProgress(step, 'ARRIVE IN A VEHICLE');
          $('mtDistance').textContent = formatDistance(dist);
          return;
        }
        this.advanceStep();
        return;
      }
    }

    if (this.marker) {
      this.marker.position.set(this.stepTarget.x, 0, this.stepTarget.z);
    }
    $('mtDistance').textContent = formatDistance(dist);
  }

  setObjectiveProgress(step, suffix) {
    const base = step.label || '';
    $('mtObjective').textContent = suffix ? `${base} — ${suffix}` : base;
  }

  updateRace(dt) {
    const r = this.race;
    if (!r) return;
    r.timeLeft -= dt;
    const cp = r.checkpoints[r.index];
    if (!cp) { this.advanceStep(); return; }
    const d = dist2D(this.player.position.x, this.player.position.z, cp.x, cp.z);
    if (d < 7.5) {
      cp.mesh.material.color.set('#7c8b78');
      cp.mesh.material.opacity = 0.25;
      r.index++;
      this.audio.blip(880, 0.1, 'sine', 0.055);
      if (r.index >= r.total) { this.advanceStep(); return; }
      const next = r.checkpoints[r.index];
      next.mesh.material.color.set('#ffd27d');
      next.mesh.material.opacity = 0.95;
      this.marker.position.set(next.x, 0, next.z);
      this.toast('CHECKPOINT', `${r.index} / ${r.total} cleared.`);
    }
    this.setObjectiveProgress(this.activeStep, `CHECKPOINT ${Math.min(r.index + 1, r.total)} / ${r.total}`);
    $('mtDistance').textContent = `${Math.ceil(Math.max(0, r.timeLeft))}s · ${formatDistance(d)}`;
    if (r.timeLeft <= 0) this.failStep('The clock beat you. The race will run again.');
  }

  updateChase(dt) {
    const c = this.chase;
    if (!c) return;
    c.t = (c.t + (16 * dt) / c.length) % 1;
    const p = c.curve.getPointAt(c.t);
    const tan = c.curve.getTangentAt(c.t);
    c.car.position.set(p.x, 0, p.z);
    c.car.yaw = Math.atan2(tan.x, tan.z);
    c.car.model.position.set(p.x, 0, p.z);
    c.car.model.rotation.y = c.car.yaw;
    c.car.materials.headlight.emissiveIntensity = 2.6;
    c.car.materials.taillight.emissiveIntensity = 2.2;
    if (this.marker) this.marker.position.set(p.x, 0, p.z);

    const d = dist2D(this.player.position.x, this.player.position.z, p.x, p.z);
    if (d < 34) c.elapsed += dt;
    if (d > 58 && !c.warned) {
      c.warned = true;
      this.toast('TOO FAR', 'Close the distance to keep the tail alive.');
    } else if (d < 42) c.warned = false;

    this.setObjectiveProgress(this.activeStep, d > 48 ? 'CLOSE THE GAP' : 'KEEP THE TAIL');
    $('mtDistance').textContent = `${Math.ceil(Math.max(0, c.required - c.elapsed))}s · ${formatDistance(d)}`;
    if (c.elapsed >= c.required) this.advanceStep();
  }

  updateDefend(dt) {
    const df = this.defend;
    if (!df) return;
    const d = dist2D(this.player.position.x, this.player.position.z, df.x, df.z);
    if (d < df.radius + 2) {
      df.elapsed += dt;
      this.marker.userData.ring.material.color.set('#ffd27d');
    } else {
      this.marker.userData.ring.material.color.set('#e56363');
    }
    this.setObjectiveProgress(this.activeStep, d < df.radius + 2 ? 'HOLDING' : 'RETURN TO THE ZONE');
    $('mtDistance').textContent = `${Math.ceil(Math.max(0, df.required - df.elapsed))}s · ${formatDistance(d)}`;
    if (df.elapsed >= df.required) this.advanceStep();
  }

  updateEscape(dt, dist) {
    this.escapeTimer -= dt;
    $('mtDistance').textContent = `${Math.ceil(Math.max(0, this.escapeTimer))}s · ${formatDistance(dist)}`;
    this.setObjectiveProgress(this.activeStep, 'GET OUT');
    if (dist < 9) { this.advanceStep(); return; }
    if (this.escapeTimer <= 0) this.failStep('The road closed before you did.');
  }

  handleMissionInteract() {
    const step = this.activeStep;
    if (!step) return;
    if (step.type === 'talk') {
      this.audio.blip(520, 0.1, 'triangle', 0.05);
      this.toast('CONVERSATION', 'Words exchanged. The road opens a little more.');
      this.advanceStep();
    } else if (step.type === 'photo') {
      this.takePhoto();
      this.advanceStep();
    } else if (step.type === 'customize') {
      this.openGarage('mission');
    } else if (step.type === 'buy') {
      const prop = PROPERTY_BY_ID[step.propertyId] || PROPERTIES.find(p => p.city === (step.city || this.activeMission.city));
      if (!prop) { this.advanceStep(); return; }
      if (this.ownedProperties.includes(prop.id)) { this.advanceStep(); return; }
      this.openProperty(prop, true);
    }
  }

  takePhoto() {
    const flash = $('flash');
    if (flash) {
      flash.classList.remove('fire');
      void flash.offsetWidth;
      flash.classList.add('fire');
    }
    this.audio.blip(1200, 0.12, 'sine', 0.05);
    this.toast('PHOTOGRAPHED', 'Evidence saved. The picture is sharp.');
  }

  advanceStep() {
    if (!this.activeMission) return;
    const total = this.activeMission.steps.length;
    this.audio.blip(880, 0.12, 'sine', 0.06);
    this.stepIndex++;
    if (this.stepIndex >= total) this.completeMission();
    else {
      this.toast('STEP COMPLETE', 'Next objective marked on your map.');
      this.setupStep();
    }
  }

  failStep(reason) {
    if (!this.activeMission) return;
    this.stepResetAt = performance.now() + 1600;
    this.toast('OBJECTIVE FAILED', reason || 'The window closed. Try again.');
    this.audio.blip(180, 0.2, 'sawtooth', 0.05);
    for (const c of this.collectibles) if (c.mesh.parent) c.mesh.parent.remove(c.mesh);
    setTimeout(() => {
      if (this.activeMission && this.mode === 'playing') this.setupStep();
    }, 1400);
  }

  completeMission() {
    const mission = this.activeMission;
    if (!mission) return;
    this.mode = 'complete';
    this.clearMissionVisuals();
    this.setMissionTrackVisible(false);
    this.setPrompt('', '');
    if (!this.completed.includes(mission.id)) this.completed.push(mission.id);
    this.money += mission.reward || 0;
    this.xp += mission.xp || 0;
    this.saveGame(true);

    const chapter = this.chapterFor(mission);
    let storyText = 'FREE ROAM · SIDE OP';
    if (mission.chapter) {
      const chapterMissions = MISSIONS.filter(m => m.chapter === mission.chapter);
      const done = chapterMissions.filter(m => this.completed.includes(m.id)).length;
      storyText = `${chapter.title.toUpperCase()} · ${done} / ${chapterMissions.length}`;
    }
    $('completeTitle').textContent = mission.title.toUpperCase();
    $('completeReward').textContent = `₹ ${money(mission.reward || 0)}`;
    $('completeXp').textContent = `+${money(mission.xp || 0)} XP`;
    $('completeStory').textContent = storyText;
    $('completeFlavor').textContent = mission.flavor || 'The road keeps its promises.';
    $('completeScreen').classList.remove('hidden');
    $('hud').classList.add('hidden');
    this.audio.blip(980, 0.18, 'sine', 0.06);

    const idx = MISSIONS.findIndex(m => m.id === mission.id);
    this.nextMissionId = idx >= 0 && idx < MISSIONS.length - 1 ? MISSIONS[idx + 1].id : null;
    this.lastMissionCompleted = mission.id;
  }

  onCompleteContinue() {
    $('completeScreen').classList.add('hidden');
    if (!this.activeMission) { this.mode = 'playing'; $('hud').classList.remove('hidden'); return; }
    const wasSide = !this.activeMission.chapter;
    const finishedFinal = this.activeMission.id === 50;
    this.activeMission = null;
    this.stepIndex = 0;
    this.mode = 'playing';
    $('hud').classList.remove('hidden');
    if (this.isTouch) $('touchUI').classList.remove('hidden');
    if (wasSide) {
      this.setMissionTrackVisible(false);
      this.toast('FREE ROAM', 'Side job complete. The city is yours.');
      return;
    }
    if (finishedFinal) {
      this.finalDone = true;
      this.openCredits('final');
      return;
    }
    if (this.nextMissionId) {
      this.startMission(this.nextMissionId);
    } else {
      this.setMissionTrackVisible(false);
      this.toast('FREE ROAM', 'All missions complete. The road is yours.');
    }
  }

  // ── cinematic ──────────────────────────────────────────────
  showCinematic(mission, onDone) {
    this.mode = 'cinematic';
    this.cineMission = mission;
    this.cineOnDone = onDone;
    this.cineIndex = 0;
    this.cineTimer = 0;
    this.cineLines = mission.lines || [];
    const chapter = this.chapterFor(mission);
    const city = CITY_BY_ID[mission.city] || CITY_BY_ID[SPAWN.city];
    $('cineChapter').textContent = mission.chapter
      ? `CHAPTER ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][mission.chapter - 1]} · ${chapter.title.toUpperCase()}`
      : 'SIDE OPS · THE INDIAN OPEN WORLD';
    $('cineTitle').textContent = mission.title;
    $('cineState').textContent = city.state;
    $('cinePlace').textContent = city.name.toUpperCase();
    $('cineTime').textContent = `${this.env.clock} · ${this.env.weatherLabel}`;
    $('cinematic').classList.remove('hidden');
    $('prompt').classList.add('hidden');
    this.refreshCineLine();
  }

  refreshCineLine() {
    if (!this.cineLines?.length) return;
    const line = this.cineLines[Math.min(this.cineIndex, this.cineLines.length - 1)];
    const lang = this.settings.lang || 'both';
    let main = line.hi;
    if (lang === 'gu') main = line.gu;
    else if (lang === 'en') main = line.en;
    let sub = line.en;
    if (lang === 'en') sub = '';
    if (lang === 'hi') sub = line.en;
    $('cineSpeaker').textContent = line.s;
    $('cineText').textContent = main;
    $('cineEn').textContent = sub;
    $('cineEn').style.display = sub ? '' : 'none';
    const last = this.cineIndex >= this.cineLines.length - 1;
    $('cineNext').innerHTML = `${last ? 'BEGIN' : 'CONTINUE'} <small>SPACE</small>`;
  }

  nextCineLine() {
    if (this.mode !== 'cinematic') return;
    this.cineIndex++;
    this.cineTimer = 0;
    if (this.cineIndex >= this.cineLines.length) this.endCinematic();
    else { this.refreshCineLine(); this.audio.blip(440, 0.04, 'triangle', 0.025); }
  }

  endCinematic() {
    if (this.mode !== 'cinematic') return;
    $('cinematic').classList.add('hidden');
    this.mode = 'playing';
    if (this.started) $('hud').classList.remove('hidden');
    const cb = this.cineOnDone;
    this.cineOnDone = null;
    if (cb) cb();
  }

  updateCinematic(dt) {
    this.cineTimer += dt;
    if (this.cineTimer > 6.8) this.nextCineLine();
  }

  // ── game lifecycle ─────────────────────────────────────────
  startNewGame() {
    this.audio.ensure();
    if (this.currentVehicle) this.exitVehicle();
    this.money = 12500;
    this.xp = 0;
    this.completed = [];
    this.ownedVehicles = ['ambassador'];
    this.ownedProperties = [];
    this.vehicleConfigs = {};
    this.waypoint = null;
    this.clearWaypoint();
    this.playerConfig = {
      ...this.player.config, skin: '#a9795a', shirt: '#7d3f2e', jacket: '#2b2a27',
      pants: '#3a3b3d', hair: '#1c1612', style: 'side', accessory: 'none', beard: true
    };
    this.player.applyConfig(this.playerConfig);
    this.player.health = 100;
    this.player.stamina = 100;

    const spawn = this.world.getSpawnPoint(SPAWN.city);
    this.player.spawn(spawn.x, spawn.z, SPAWN.yaw);
    this.cameraYaw = SPAWN.yaw;
    this.cameraPitch = 0.26;
    this.cameraDist = 5.4;
    for (const v of this.fleet) {
      if (!v.home) continue;
      v.position.set(v.home.x, 0, v.home.z);
      v.yaw = v.home.yaw;
      v.model.position.copy(v.position);
      v.model.rotation.y = v.yaw;
      if (v.isEntered) v.exit();
      v.speed = 0;
      v.applyCustomization({ color: VEHICLES[v.typeId]?.color || v.config.color, rim: '#c9c6bd', neon: false, spoiler: false, tint: false });
    }
    this.env.setTime(9.33);
    this.env.setWeather('clear');
    this.env.setFocus(spawn.x, spawn.z);
    this.lastCityId = null;

    $('menu').classList.add('hidden');
    $('loader').classList.add('hidden');
    $('creditsScreen').classList.add('hidden');
    $('hud').classList.remove('hidden');
    if (this.isTouch) $('touchUI').classList.remove('hidden');
    $('completeScreen').classList.add('hidden');
    this.started = true;
    this.mode = 'playing';
    this.activeMission = null;
    this.stepIndex = 0;
    this.clearMissionVisuals();
    this.setMissionTrackVisible(true);
    this.updateHud(0, true);
    this.saveGame(true);
    this.startMission(1);
  }

  continueGame() {
    const save = this.loadSave();
    if (!save) { this.toast('NO SAVE', 'Start a new game first.'); return; }
    this.audio.ensure();
    $('menu').classList.add('hidden');
    $('hud').classList.remove('hidden');
    if (this.isTouch) $('touchUI').classList.remove('hidden');
    this.started = true;
    this.mode = 'playing';
    this.updateHud(0, true);
    if (save.activeMissionId) {
      const m = ALL_MISSIONS.find(mm => mm.id === save.activeMissionId);
      if (m) {
        this.startMission(m.id, { resumeStep: true, stepIndex: save.stepIndex || 0, silentIntro: true });
        this.toast('WELCOME BACK', `${m.title} · resuming your run.`);
        return;
      }
    }
    const next = MISSIONS.find(m => !this.completed.includes(m.id));
    if (next) {
      this.startMission(next.id, { silentIntro: true });
      this.toast('WELCOME BACK', `${next.title} is waiting.`);
    } else {
      this.activeMission = null;
      this.setMissionTrackVisible(false);
      this.toast('WELCOME BACK', 'All main missions complete. Free roam enabled.');
    }
  }

  quitToMenu() {
    if (this.currentVehicle) this.exitVehicle();
    this.saveGame(false);
    this.started = false;
    this.activeMission = null;
    this.clearMissionVisuals();
    this.setMissionTrackVisible(false);
    $('hud').classList.add('hidden');
    $('touchUI').classList.add('hidden');
    $('pauseScreen').classList.add('hidden');
    $('mapScreen').classList.add('hidden');
    $('missionsScreen').classList.add('hidden');
    $('garageScreen').classList.add('hidden');
    $('settingsScreen').classList.add('hidden');
    $('creditsScreen').classList.add('hidden');
    $('cinematic').classList.add('hidden');
    $('completeScreen').classList.add('hidden');
    $('modal').classList.add('hidden');
    $('menu').classList.remove('hidden');
    this.audio.stopEngine();
    this.refreshContinueButton();
    this.menuOrbit = 0;
    this.mode = 'menu';
  }

  saveGame(manual) {
    try {
      const data = {
        version: 1,
        money: this.money,
        xp: this.xp,
        completed: this.completed,
        ownedVehicles: this.ownedVehicles,
        ownedProperties: this.ownedProperties,
        vehicleConfigs: this.vehicleConfigs,
        playerConfig: this.playerConfig,
        position: [this.player.position.x, this.player.position.z],
        currentVehicleType: this.currentVehicle?.typeId || null,
        activeMissionId: this.activeMission?.id || null,
        stepIndex: this.stepIndex,
        time: this.env.time,
        weather: this.env.weather,
        waypoint: this.waypoint,
        health: this.player.health,
        stamina: this.player.stamina,
        city: this.world.cityAt(this.player.position.x, this.player.position.z).id,
        discovered: CITIES.map(c => c.id)
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      if (manual) this.refreshContinueButton();
    } catch (e) { console.warn('Save failed', e); }
  }

  loadSave() {
    const data = safeJSON(localStorage.getItem(SAVE_KEY), null);
    if (!data) return null;
    this.money = Number(data.money) || 0;
    this.xp = Number(data.xp) || 0;
    this.completed = Array.isArray(data.completed) ? data.completed : [];
    this.ownedVehicles = Array.isArray(data.ownedVehicles) && data.ownedVehicles.length ? data.ownedVehicles : ['ambassador'];
    this.ownedProperties = Array.isArray(data.ownedProperties) ? data.ownedProperties : [];
    this.vehicleConfigs = data.vehicleConfigs || {};
    this.playerConfig = data.playerConfig || this.playerConfig;
    this.player.applyConfig(this.playerConfig);
    this.player.health = clamp(Number(data.health) || 100, 0, 100);
    this.player.stamina = clamp(Number(data.stamina) || 100, 0, 100);
    const pos = Array.isArray(data.position)
      ? data.position
      : [SPAWN.offset[0] + CITY_BY_ID.rajkot.center[0], SPAWN.offset[1] + CITY_BY_ID.rajkot.center[1]];
    this.player.spawn(pos[0], pos[1], SPAWN.yaw);
    this.cameraYaw = SPAWN.yaw;
    this.cameraPitch = 0.26;
    this.cameraDist = 5.4;
    this.env.setTime(Number(data.time) || 9.33);
    this.env.setWeather(data.weather || 'clear');
    this.env.setFocus(pos[0], pos[1]);
    this.waypoint = data.waypoint || null;
    this.stepIndex = Number(data.stepIndex) || 0;
    this.lastCityId = null;
    for (const v of this.fleet) this.applyVehicleConfig(v);
    return data;
  }

  refreshContinueButton() {
    const data = safeJSON(localStorage.getItem(SAVE_KEY), null);
    const btn = $('btnContinue');
    const meta = $('continueMeta');
    if (!data) {
      btn.classList.add('disabled');
      meta.textContent = 'NO SAVE FOUND';
      return;
    }
    btn.classList.remove('disabled');
    const mission = data.activeMissionId ? ALL_MISSIONS.find(m => m.id === data.activeMissionId) : null;
    const done = Array.isArray(data.completed) ? data.completed.length : 0;
    meta.textContent = mission
      ? `${mission.title.toUpperCase()} · ₹${money(Number(data.money) || 0)}`
      : `FREE ROAM · ₹${money(Number(data.money) || 0)} · ${done} MISSIONS`;
  }

  updateMenuMeta() {
    const start = $('btnStart');
    if (start) start.querySelector('small').textContent = 'RAJKOT • 09:20';
  }

  // ── feedback ───────────────────────────────────────────────
  toast(kicker, text) {
    const wrap = $('toastWrap');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<b>${esc(kicker)}</b>${esc(text)}`;
    wrap.appendChild(el);
    while (wrap.children.length > 4) wrap.removeChild(wrap.firstChild);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      el.style.transition = 'opacity .5s, transform .5s';
      setTimeout(() => el.remove(), 520);
    }, 3800);
  }

  showLocationBanner(city) {
    const banner = $('locationBanner');
    $('lbState').textContent = city.state;
    $('lbName').textContent = city.name.toUpperCase();
    $('minimapCity').textContent = city.name.toUpperCase();
    banner.classList.remove('hidden');
    banner.classList.remove('show');
    void banner.offsetWidth;
    banner.classList.add('show');
    clearTimeout(this._bannerTimer);
    this._bannerTimer = setTimeout(() => banner.classList.add('hidden'), 4900);
  }

  // ── settings & screens ─────────────────────────────────────
  saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch (e) { /* storage may be unavailable */ }
  }

  updateQualityMeter() {
    const q = this.settings.quality || 'medium';
    const map = { low: [24, 'BATTERY'], medium: [58, 'BALANCED'], high: [82, 'HIGH'], ultra: [100, 'CINEMATIC'] };
    const [pct, label] = map[q] || map.medium;
    const bar = $('qualityBar'), lab = $('qualityLabel');
    if (bar) bar.style.width = pct + '%';
    if (lab) lab.textContent = label;
    const sel = $('setQuality');
    if (sel) sel.value = q;
  }

  openSettings(from = 'menu') {
    this.settingsReturn = from;
    if (from === 'pause') $('pauseScreen').classList.add('hidden');
    $('settingsScreen').classList.remove('hidden');
    this.mode = 'settings';
    $('setQuality').value = this.settings.quality || 'medium';
    $('setWeather').value = this.env.weather || 'clear';
    $('setTime').value = String(this.env.time || 9.3);
    $('setSens').value = String(this.settings.sens || 1);
    $('setLang').value = this.settings.lang || 'both';
    $('setFps').value = this.settings.showFps ? '1' : '0';
    this.updateQualityMeter();
  }

  closeSettings() {
    $('settingsScreen').classList.add('hidden');
    const from = this.settingsReturn || 'menu';
    if (from === 'pause') {
      $('pauseScreen').classList.remove('hidden');
      this.mode = 'paused';
    } else if (from === 'menu') {
      this.mode = 'menu';
    } else {
      this.mode = 'playing';
    }
    this.saveSettings();
  }

  openCredits(from = 'menu') {
    this.creditsReturn = from;
    $('creditsScreen').classList.remove('hidden');
    this.mode = 'credits';
  }

  closeCredits() {
    $('creditsScreen').classList.add('hidden');
    const from = this.creditsReturn || 'menu';
    if (from === 'final') { this.quitToMenu(); return; }
    if (from === 'pause') {
      $('pauseScreen').classList.remove('hidden');
      this.mode = 'paused';
    } else {
      this.mode = 'menu';
    }
  }

  openPause() {
    if (this.mode !== 'playing') return;
    this.pausedFrom = this.mode;
    this.mode = 'paused';
    const city = this.world.cityAt(this.player.position.x, this.player.position.z);
    const loc = $('pauseLoc');
    if (loc) loc.textContent = `${city.name.toUpperCase()} · ${city.state}`;
    this.setPrompt('', '');
    $('pauseScreen').classList.remove('hidden');
  }

  resumeFromPause() {
    $('pauseScreen').classList.add('hidden');
    this.mode = 'playing';
    if (this.started) $('hud').classList.remove('hidden');
  }

  handleEscape() {
    if (this.mode === 'cinematic') { this.endCinematic(); return; }
    if (this.mode === 'map') { this.closeMap(); return; }
    if (this.mode === 'missions') { this.closeMissions(); return; }
    if (this.mode === 'garage') { this.closeGarage(); return; }
    if (this.mode === 'settings') { this.closeSettings(); return; }
    if (this.mode === 'credits') { this.closeCredits(); return; }
    if (this.mode === 'modal') { this.closeModal(); return; }
    if (this.mode === 'paused') { this.resumeFromPause(); return; }
    if (this.mode === 'playing') { this.openPause(); }
  }

  // ── mission log ────────────────────────────────────────────
  openMissions(from = 'menu') {
    this.missionsReturn = from;
    if (from === 'pause') $('pauseScreen').classList.add('hidden');
    $('missionsScreen').classList.remove('hidden');
    $('hud').classList.add('hidden');
    this.mode = 'missions';
    if (this.activeMission?.chapter) this.selectedChapter = this.activeMission.chapter;
    if (!this.selectedChapter) this.selectedChapter = 1;
    this.renderMissions();
  }

  closeMissions() {
    $('missionsScreen').classList.add('hidden');
    const from = this.missionsReturn || 'menu';
    if (from === 'pause') {
      $('pauseScreen').classList.remove('hidden');
      this.mode = 'paused';
    } else if (from === 'menu') {
      this.mode = 'menu';
      $('menu').classList.remove('hidden');
    } else {
      this.mode = 'playing';
      if (this.started) $('hud').classList.remove('hidden');
    }
  }

  missionUnlocked(mission) {
    if (!mission) return false;
    if (mission.chapter) {
      const idx = MISSIONS.findIndex(m => m.id === mission.id);
      if (idx <= 0) return true;
      return this.completed.includes(MISSIONS[idx - 1].id);
    }
    return this.completed.length > 0;
  }

  renderMissions() {
    const rail = $('chapterRail');
    const list = $('missionList');
    const detail = $('missionDetail');
    if (!rail || !list || !detail) return;

    $('missionDoneCount').textContent = String(this.completed.length);

    const sideDone = SIDE_MISSIONS.filter(m => this.completed.includes(m.id)).length;
    rail.innerHTML = CHAPTERS.map(ch => {
      const total = MISSIONS.filter(m => m.chapter === ch.id).length;
      const done = MISSIONS.filter(m => m.chapter === ch.id && this.completed.includes(m.id)).length;
      return `<div class="chapter-item ${this.selectedChapter === ch.id ? 'active' : ''}" data-chapter="${ch.id}">
        <div class="ci-num">CHAPTER ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][ch.id - 1]}</div>
        <div class="ci-name">${esc(ch.title)}</div>
        <div class="ci-count">${done} / ${total} · ${esc(ch.hindi)}</div>
      </div>`;
    }).join('') + `<div class="chapter-item ${this.selectedChapter === 'side' ? 'active' : ''}" data-chapter="side">
      <div class="ci-num">SIDE OPS</div>
      <div class="ci-name">Odd Jobs</div>
      <div class="ci-count">${sideDone} / ${SIDE_MISSIONS.length} COMPLETE</div>
    </div>`;

    rail.querySelectorAll('[data-chapter]').forEach(el => {
      el.addEventListener('click', () => {
        this.selectedChapter = el.dataset.chapter === 'side' ? 'side' : Number(el.dataset.chapter);
        this.selectedMissionId = null;
        this.renderMissions();
      });
    });

    const pool = this.selectedChapter === 'side'
      ? SIDE_MISSIONS
      : MISSIONS.filter(m => m.chapter === this.selectedChapter);
    const selected = pool.find(m => String(m.id) === String(this.selectedMissionId)) || pool[0];
    if (selected) this.selectedMissionId = selected.id;

    list.innerHTML = pool.map(m => {
      const done = this.completed.includes(m.id);
      const unlocked = this.missionUnlocked(m);
      const active = String(this.selectedMissionId) === String(m.id);
      const kind = (m.kind || 'story').toUpperCase();
      return `<div class="mission-row ${done ? 'done' : ''} ${unlocked ? '' : 'locked'} ${active ? 'active' : ''}" data-mission="${m.id}">
        <div class="mr-icon">${done ? '✓' : String(m.id).replace('side_', 'S').slice(0, 2).toUpperCase()}</div>
        <div class="mr-main">
          <div class="mr-title">${esc(m.title)}</div>
          <div class="mr-meta">${kind} · ${esc(CITY_BY_ID[m.city]?.name || m.city)}${unlocked ? '' : ' · LOCKED'}</div>
        </div>
        <div class="mr-reward">₹${money(m.reward || 0)}</div>
      </div>`;
    }).join('');

    list.querySelectorAll('[data-mission]').forEach(el => {
      el.addEventListener('click', () => {
        const m = pool.find(mm => String(mm.id) === el.dataset.mission);
        if (!m || !this.missionUnlocked(m)) return;
        this.selectedMissionId = m.id;
        this.renderMissions();
      });
    });

    if (!selected) { detail.innerHTML = '<div class="md-empty">NO MISSIONS IN THIS CHAPTER</div>'; return; }
    const m = selected;
    const chapter = this.chapterFor(m);
    const done = this.completed.includes(m.id);
    const unlocked = this.missionUnlocked(m);
    const city = CITY_BY_ID[m.city] || CITY_BY_ID.rajkot;
    detail.innerHTML = `<div class="md-kicker">${m.chapter ? `CHAPTER ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][m.chapter - 1]}` : 'SIDE OP'} · ${esc(m.kind || 'story').toUpperCase()}</div>
      <div class="md-title">${esc(m.title)}</div>
      <div class="md-loc">${esc(city.name.toUpperCase())} · ${esc(city.state)}</div>
      <div class="md-rule"></div>
      <div class="md-desc">${esc(m.desc || '')}</div>
      <div class="md-steps">${(m.steps || []).map((s, i) => `<div class="md-step"><i>${String(i + 1).padStart(2, '0')}</i><span>${esc(s.label)}</span></div>`).join('')}</div>
      <div class="md-brief"><p>${esc(m.lines?.[0]?.hi || m.flavor || '')}</p><span>${esc(m.lines?.[0]?.en || '')}</span></div>
      <div class="md-reward"><span>REWARD</span><b>₹ ${money(m.reward || 0)} · ${money(m.xp || 0)} XP</b></div>
      <button id="missionStart" class="btn btn-gold btn-block" style="margin-top:18px" ${!unlocked ? 'disabled' : ''}>${done ? 'REPLAY MISSION' : (this.activeMission?.id === m.id ? 'RESUME MISSION' : 'START MISSION')}</button>`;
    const start = $('missionStart');
    if (start) start.addEventListener('click', () => {
      if (!this.missionUnlocked(m)) return;
      $('missionsScreen').classList.add('hidden');
      $('menu').classList.add('hidden');
      this.startMission(m.id, { silentIntro: this.activeMission?.id === m.id });
    });
  }

  // ── world map ──────────────────────────────────────────────
  mapProject(x, z, pad = 86) {
    const W = 1600, H = 1100;
    return [
      pad + ((x - WORLD.minX) / (WORLD.maxX - WORLD.minX)) * (W - pad * 2),
      pad + ((z - WORLD.minZ) / (WORLD.maxZ - WORLD.minZ)) * (H - pad * 2)
    ];
  }

  mapUnproject(px, py, pad = 86) {
    const W = 1600, H = 1100;
    return [
      WORLD.minX + ((px - pad) / (W - pad * 2)) * (WORLD.maxX - WORLD.minX),
      WORLD.minZ + ((py - pad) / (H - pad * 2)) * (WORLD.maxZ - WORLD.minZ)
    ];
  }

  openMap(from = 'playing') {
    this.mapReturn = from;
    if (from === 'pause') $('pauseScreen').classList.add('hidden');
    $('mapScreen').classList.remove('hidden');
    $('hud').classList.add('hidden');
    this.mode = 'map';
    this.mapSelectedCity = this.mapSelectedCity || this.world.cityAt(this.player.position.x, this.player.position.z).id;
    this.renderMapSide('cities');
    this.drawBigMap();
  }

  closeMap() {
    $('mapScreen').classList.add('hidden');
    const from = this.mapReturn || 'playing';
    if (from === 'pause') {
      $('pauseScreen').classList.remove('hidden');
      this.mode = 'paused';
    } else {
      this.mode = 'playing';
      if (this.started) $('hud').classList.remove('hidden');
    }
  }

  setWaypoint(x, z, label = 'WAYPOINT') {
    this.waypoint = { x, z, label };
    this.updateWaypointMarker();
  }

  clearWaypoint() {
    this.waypoint = null;
    if (this.waypointMarker) { this.scene.remove(this.waypointMarker); this.waypointMarker = null; }
    if (this.started) this.toast('WAYPOINT CLEARED', 'Follow the mission marker instead.');
  }

  drawBigMap() {
    const canvas = $('bigMap');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const proj = (x, z) => this.mapProject(x, z);
    ctx.clearRect(0, 0, W, H);

    // sea and graticule
    const sea = ctx.createLinearGradient(0, 0, W, H);
    sea.addColorStop(0, '#0b1a18');
    sea.addColorStop(0.55, '#081311');
    sea.addColorStop(1, '#0a171c');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(231,180,91,.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // stylised land mass
    ctx.beginPath();
    COASTLINE.forEach(([x, z], i) => {
      const [px, py] = proj(x, z);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    const [rx, ry] = proj(WORLD.maxX, WORLD.maxZ);
    const [tx, ty] = proj(WORLD.maxX, WORLD.minZ);
    ctx.lineTo(rx, ry);
    ctx.lineTo(tx, ty);
    ctx.closePath();
    const land = ctx.createLinearGradient(0, 0, 0, H);
    land.addColorStop(0, '#283029');
    land.addColorStop(0.55, '#222b23');
    land.addColorStop(1, '#1a231e');
    ctx.fillStyle = land;
    ctx.fill();
    ctx.strokeStyle = 'rgba(224,190,120,.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // highways
    for (const h of HIGHWAYS) {
      ctx.beginPath();
      h.points.forEach(([x, z], i) => {
        const [px, py] = proj(x, z);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = 'rgba(224,190,120,.28)';
      ctx.lineWidth = Math.max(2, h.width * 0.22);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(244,224,184,.16)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // properties
    for (const p of PROPERTIES) {
      const c = CITY_BY_ID[p.city];
      const [px, py] = proj(c.center[0] + p.offset[0], c.center[1] + p.offset[1]);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = this.ownedProperties.includes(p.id) ? '#6fb9d6' : 'rgba(111,185,214,.4)';
      ctx.fillRect(-5, -5, 10, 10);
      ctx.restore();
    }

    // cities
    for (const c of CITIES) {
      const [px, py] = proj(c.center[0], c.center[1]);
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, TAU);
      ctx.fillStyle = c.id === this.mapSelectedCity ? '#f5dca8' : '#e7b45b';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px, py, 16, 0, TAU);
      ctx.strokeStyle = c.id === this.mapSelectedCity ? 'rgba(245,220,168,.8)' : 'rgba(231,180,91,.28)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = c.id === this.mapSelectedCity ? 'bold 17px Georgia, serif' : '15px Georgia, serif';
      ctx.fillStyle = c.id === this.mapSelectedCity ? '#f7e7c6' : '#cabfa9';
      ctx.textAlign = 'center';
      ctx.fillText(c.name.toUpperCase(), px, py - 22);
      ctx.font = '10px Lato, sans-serif';
      ctx.fillStyle = 'rgba(160,152,138,.8)';
      ctx.fillText(c.state, px, py + 33);
    }

    // mission target and waypoint
    if (this.stepTarget) {
      const [px, py] = proj(this.stepTarget.x, this.stepTarget.z);
      const pulse = 14 + Math.sin(this.elapsed * 3.2) * 4;
      ctx.beginPath();
      ctx.arc(px, py, pulse, 0, TAU);
      ctx.strokeStyle = 'rgba(255,208,124,.85)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, TAU);
      ctx.fillStyle = '#ffd27d';
      ctx.fill();
    }
    if (this.waypoint) {
      const [px, py] = proj(this.waypoint.x, this.waypoint.z);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#6fb9d6';
      ctx.fillRect(-7, -7, 14, 14);
      ctx.restore();
    }

    // player arrow
    const [ppx, ppy] = proj(this.player.position.x, this.player.position.z);
    const a = this.player.yaw;
    const dx = Math.sin(a), dz = Math.cos(a);
    ctx.beginPath();
    ctx.moveTo(ppx + dx * 15, ppy + dz * 15);
    ctx.lineTo(ppx - dx * 8 - dz * 9, ppy - dz * 8 + dx * 9);
    ctx.lineTo(ppx - dx * 8 + dz * 9, ppy - dz * 8 - dx * 9);
    ctx.closePath();
    ctx.fillStyle = '#f4ecdf';
    ctx.fill();
    ctx.strokeStyle = '#0a0d0c';
    ctx.lineWidth = 2;
    ctx.stroke();

    this._bigMapPad = 86;
  }

  onBigMapClick(e) {
    const canvas = $('bigMap');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = (e.clientX - rect.left) * canvas.width / rect.width;
    const py = (e.clientY - rect.top) * canvas.height / rect.height;
    let best = null, bd = 34;
    for (const c of CITIES) {
      const [cx, cy] = this.mapProject(c.center[0], c.center[1]);
      const d = Math.hypot(cx - px, cy - py);
      if (d < bd) { bd = d; best = { type: 'city', data: c }; }
    }
    if (!best) {
      for (const p of PROPERTIES) {
        const c = CITY_BY_ID[p.city];
        const [cx, cy] = this.mapProject(c.center[0] + p.offset[0], c.center[1] + p.offset[1]);
        const d = Math.hypot(cx - px, cy - py);
        if (d < 24) { bd = d; best = { type: 'property', data: p }; }
      }
    }
    if (best) {
      if (best.type === 'city') {
        this.mapSelectedCity = best.data.id;
        this.setWaypoint(best.data.center[0], best.data.center[1], best.data.name.toUpperCase());
        this.toast('WAYPOINT SET', `${best.data.name.toUpperCase()} · ${best.data.state}`);
      } else {
        const c = CITY_BY_ID[best.data.city];
        this.mapSelectedCity = best.data.city;
        this.setWaypoint(c.center[0] + best.data.offset[0], c.center[1] + best.data.offset[1], best.data.name.toUpperCase());
        this.toast('PROPERTY MARKED', best.data.name);
      }
    } else {
      const [x, z] = this.mapUnproject(px, py);
      this.setWaypoint(x, z, 'CUSTOM PIN');
      this.toast('WAYPOINT SET', 'Custom pin marked on the map.');
    }
    this.drawBigMap();
    this.renderMapSide(document.querySelector('#mapScreen .side-tabs .tab.active')?.dataset.tab || 'cities');
  }

  onBigMapMove(e) {
    const canvas = $('bigMap');
    const tip = $('mapTooltip');
    if (!canvas || !tip) return;
    const rect = canvas.getBoundingClientRect();
    const px = (e.clientX - rect.left) * canvas.width / rect.width;
    const py = (e.clientY - rect.top) * canvas.height / rect.height;
    let found = null, bd = 28;
    for (const c of CITIES) {
      const [cx, cy] = this.mapProject(c.center[0], c.center[1]);
      const d = Math.hypot(cx - px, cy - py);
      if (d < bd) { bd = d; found = c; }
    }
    const [wx, wz] = this.mapUnproject(px, py);
    $('mapCoords').textContent = `${(22.3 + (wz / 1000) * 0.9).toFixed(4)}° N · ${(70.8 + (wx / 1000) * 1.1).toFixed(4)}° E`;
    if (!found) { tip.classList.add('hidden'); return; }
    const wrap = canvas.parentElement.getBoundingClientRect();
    tip.textContent = `${found.name.toUpperCase()} · ${found.state} · ${found.tagline}`;
    tip.style.left = (e.clientX - wrap.left) + 'px';
    tip.style.top = (e.clientY - wrap.top) + 'px';
    tip.classList.remove('hidden');
  }

  renderMapSide(tab) {
    const body = $('mapSideBody');
    if (!body) return;
    const px = this.player.position.x, pz = this.player.position.z;
    if (tab === 'properties') {
      body.innerHTML = PROPERTIES.map(p => {
        const c = CITY_BY_ID[p.city];
        const d = dist2D(px, pz, c.center[0] + p.offset[0], c.center[1] + p.offset[1]);
        const owned = this.ownedProperties.includes(p.id);
        return `<div class="city-row" data-property="${p.id}">
          <div><span class="cr-name">${esc(p.name)}</span><span class="cr-state">${esc(p.type)} · ${esc(c.name)}</span></div>
          <div class="cr-dist">${owned ? 'OWNED' : '₹' + money(p.price)}<br><small style="color:#7d7568">${formatDistance(d)}</small></div>
        </div>`;
      }).join('');
      body.querySelectorAll('[data-property]').forEach(el => el.addEventListener('click', () => {
        const p = PROPERTY_BY_ID[el.dataset.property];
        const c = CITY_BY_ID[p.city];
        this.mapSelectedCity = p.city;
        this.setWaypoint(c.center[0] + p.offset[0], c.center[1] + p.offset[1], p.name.toUpperCase());
        this.drawBigMap();
      }));
      return;
    }
    if (tab === 'fleet') {
      const all = Object.values(VEHICLES);
      body.innerHTML = all.map(v => {
        const owned = this.ownedVehicles.includes(v.id);
        return `<div class="city-row" data-fleet="${v.id}">
          <div><span class="cr-name">${esc(v.name)}</span><span class="cr-state">${esc(v.brand)} · TOP ${v.topSpeed * 3} KM/H</span></div>
          <div class="cr-dist">${owned ? 'SUMMON' : '₹' + money(v.price)}</div>
        </div>`;
      }).join('');
      body.querySelectorAll('[data-fleet]').forEach(el => el.addEventListener('click', () => {
        const id = el.dataset.fleet;
        const spec = VEHICLES[id];
        if (!spec) return;
        if (!this.ownedVehicles.includes(id)) {
          if (this.money < spec.price) { this.toast('NOT ENOUGH CASH', `${spec.name} costs ₹${money(spec.price)}.`); return; }
          this.money -= spec.price;
          this.ownedVehicles.push(id);
          this.saveGame(true);
          this.toast('VEHICLE BOUGHT', `${spec.name} added to your fleet.`);
        }
        this.closeMap();
        this.summonVehicle(id);
      }));
      return;
    }
    body.innerHTML = CITIES.map(c => {
      const d = dist2D(px, pz, c.center[0], c.center[1]);
      const active = this.mapSelectedCity === c.id;
      return `<div class="city-row" data-city="${c.id}" style="${active ? 'background:rgba(231,180,91,.08)' : ''}">
        <div><span class="cr-name">${esc(c.name)}</span><span class="cr-state">${esc(c.state)} · ${esc(c.landmark)}</span></div>
        <div class="cr-dist">${formatDistance(d)}</div>
      </div>`;
    }).join('');
    body.querySelectorAll('[data-city]').forEach(el => el.addEventListener('click', () => {
      const c = CITY_BY_ID[el.dataset.city];
      this.mapSelectedCity = c.id;
      this.setWaypoint(c.center[0], c.center[1], c.name.toUpperCase());
      this.drawBigMap();
      this.renderMapSide('cities');
      this.toast('WAYPOINT SET', `${c.name.toUpperCase()} · ${c.state}`);
    }));
  }

  fastTravel() {
    const city = CITY_BY_ID[this.mapSelectedCity] || this.world.cityAt(this.player.position.x, this.player.position.z);
    if (!city) return;
    const cost = 500;
    if (this.money < cost) { this.toast('NOT ENOUGH CASH', `Fast travel costs ₹${cost}.`); return; }
    this.money -= cost;
    if (this.currentVehicle) this.exitVehicle();
    const sp = this.world.getSpawnPoint(city.id);
    const [x, z] = this.world.collidePlayer(sp.x, sp.z, 0.34);
    this.player.spawn(x, z, sp.yaw);
    this.cameraYaw = sp.yaw;
    this.cameraPitch = 0.26;
    this.cameraDist = 5.4;
    this.env.setFocus(x, z);
    this.lastCityId = null;
    this.saveGame(true);
    this.closeMap();
    this.toast('FAST TRAVEL', `${city.name.toUpperCase()} · ₹${cost} spent. The road continues.`);
    this.audio.blip(720, 0.12, 'sine', 0.05);
  }

  // ── property modal ─────────────────────────────────────────
  openProperty(prop, fromMission = false) {
    if (!prop) return;
    this.modalReturn = this.mode === 'modal' ? this.modalReturn : this.mode;
    this.propertyMission = !!fromMission;
    this.propertyId = prop.id;
    const owned = this.ownedProperties.includes(prop.id);
    const city = CITY_BY_ID[prop.city];
    const canBuy = this.money >= prop.price;
    $('modalBody').innerHTML = `<div class="md-kicker">${esc(prop.type)} · ${esc(city.name.toUpperCase())}</div>
      <div class="md-title">${esc(prop.name)}</div>
      <div class="md-loc">${esc(city.state)} · ${esc(city.landmark)}</div>
      <div class="md-rule"></div>
      <div class="md-desc">${esc(prop.desc)}</div>
      <div class="md-reward"><span>PRICE</span><b>₹ ${money(prop.price)}</b></div>
      <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px">
        ${owned
          ? `<button id="propAction" class="btn btn-gold btn-block">REST &amp; RESTORE</button>`
          : `<button id="propAction" class="btn btn-gold btn-block" ${canBuy ? '' : 'disabled'}>${canBuy ? 'BUY PROPERTY' : 'NOT ENOUGH CASH'}</button>`}
        <div style="font-size:8px;letter-spacing:.12em;color:#7d766b;text-align:center">${owned ? 'Owned · safehouse unlocked' : `Your balance ₹${money(this.money)}`}</div>
      </div>`;
    $('modal').classList.remove('hidden');
    this.mode = 'modal';
    $('propAction')?.addEventListener('click', () => {
      const p = PROPERTY_BY_ID[this.propertyId];
      if (!p) return;
      if (this.ownedProperties.includes(p.id)) {
        this.player.heal(100);
        this.toast(p.name.toUpperCase(), 'You rest and recover. Health and stamina restored.');
        this.closeModal();
        return;
      }
      if (this.money < p.price) { this.toast('NOT ENOUGH CASH', `${p.name} costs ₹${money(p.price)}.`); return; }
      this.money -= p.price;
      this.ownedProperties.push(p.id);
      this.saveGame(true);
      this.toast('PROPERTY BOUGHT', `${p.name} is yours. Safehouse unlocked.`);
      const wasMission = this.propertyMission;
      this.closeModal();
      if (wasMission && this.activeStep?.type === 'buy') this.advanceStep();
    });
  }

  closeModal() {
    $('modal').classList.add('hidden');
    if (this.mode === 'modal') this.mode = this.modalReturn || 'playing';
  }

  // ── garage ─────────────────────────────────────────────────
  openGarage(from = 'playing') {
    this.garageReturn = from;
    this.garageForMission = from === 'mission' || this.activeStep?.type === 'customize';
    this.mode = 'garage';
    $('pauseScreen').classList.add('hidden');
    $('hud').classList.add('hidden');
    $('garageScreen').classList.remove('hidden');
    this.garageTab = 'vehicle';
    document.querySelectorAll('#garageScreen .side-tabs .tab').forEach(t => t.classList.toggle('active', t.dataset.gtab === 'vehicle'));
    const preferred = this.currentVehicle?.typeId || this.ownedVehicles[0] || 'ambassador';
    this.garageVehicle = VEHICLES[preferred] ? preferred : 'ambassador';
    const cfg = this.vehicleConfigs[this.garageVehicle] || {};
    this.garageDraft = {
      color: cfg.color || VEHICLES[this.garageVehicle].color,
      rim: cfg.rim || '#c9c6bd', neon: !!cfg.neon, neonColor: cfg.neonColor || '#45d6ff',
      spoiler: !!cfg.spoiler, tint: !!cfg.tint
    };
    this.garageCharDraft = { ...this.player.config };
    this.initGarageScene();
    this.garageScreenVisible = true;
    this.garageMoney = this.money;
    $('garageMoney').textContent = money(this.money);
    $('garageVehicleName').textContent = VEHICLES[this.garageVehicle].name.toUpperCase();
    this.rebuildGaragePreview();
    this.renderGarageBody('vehicle');
    this.resize();
    this.garageSpin = 0;
  }

  initGarageScene() {
    if (this.garage) return;
    const canvas = $('garageCanvas');
    if (!canvas) return;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1.45, 0.1, 80);
    camera.position.set(4.9, 2.3, 6.2);
    camera.lookAt(0, 0.75, 0);

    scene.add(new THREE.HemisphereLight(0xe6efff, 0x2a2118, 1.35));
    const key = new THREE.DirectionalLight('#fff0d6', 3.1);
    key.position.set(4, 7, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#7fb7d0', 1.5);
    rim.position.set(-6, 4, -4);
    scene.add(rim);
    const warm = new THREE.PointLight('#ffca86', 24, 22, 2);
    warm.position.set(-3, 2.4, 4);
    scene.add(warm);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(7.5, 56),
      new THREE.MeshStandardMaterial({ color: '#202325', roughness: 0.72, metalness: 0.1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    ground.receiveShadow = true;
    scene.add(ground);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 2.75, 64),
      new THREE.MeshBasicMaterial({ color: '#e7b45b', transparent: true, opacity: 0.22, side: THREE.DoubleSide, toneMapped: false })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    scene.add(ring);

    this.garage = { renderer, scene, camera };
    this.garagePreviewRoot = new THREE.Group();
    scene.add(this.garagePreviewRoot);
    this.garageChar = new Player(scene, this.world);
    this.garageChar.mesh.visible = false;
    this.garageChar.mesh.position.set(0, 0, 0);
  }

  rebuildGaragePreview() {
    if (!this.garage) return;
    if (this.garageModel) {
      this.garagePreviewRoot.remove(this.garageModel.root);
      this.garageModel.root.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach(m => m.dispose());
          else o.material.dispose();
        }
      });
      this.garageModel = null;
    }
    const model = createVehicleModel(this.garageVehicle, this.garageDraft.color);
    this.garageModel = model;
    model.root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.garagePreviewRoot.add(model.root);
    this.applyGarageDraft();
    this.garagePreviewRoot.visible = this.garageTab !== 'character';
    if (this.garageChar) this.garageChar.mesh.visible = this.garageTab === 'character';
  }

  applyGarageDraft() {
    const d = this.garageDraft, m = this.garageModel;
    if (!m) return;
    m.materials.paint.color.set(d.color);
    m.materials.rim.color.set(d.rim);
    m.neon.visible = !!d.neon;
    if (d.neon) m.neon.material.color.set(d.neonColor || '#45d6ff');
    m.spoiler.visible = !!d.spoiler;
    if (d.tint) { m.materials.glass.color.set('#0a1114'); m.materials.glass.opacity = 0.82; }
    else { m.materials.glass.color.set('#18242a'); m.materials.glass.opacity = 0.58; }
  }

  renderGarageBody(tab) {
    const body = $('garageBody');
    if (!body) return;
    this.garageTab = tab;
    if (tab === 'character') {
      const c = this.garageCharDraft;
      const opt = (list, key, current, labelFn = x => x.toUpperCase()) =>
        list.map(v => `<button class="opt ${current === v ? 'active' : ''}" data-char="${key}" data-value="${v}">${labelFn(v)}</button>`).join('');
      body.innerHTML = `
        <div class="gsection"><h4>SKIN</h4><div class="swatches">${SKIN_TONES.map(s => `<div class="swatch ${c.skin === s ? 'active' : ''}" data-skin="${s}" style="background:${s}"></div>`).join('')}</div></div>
        <div class="gsection"><h4>HAIR COLOUR</h4><div class="swatches">${['#1c1612', '#2e2119', '#4a3222', '#6b5540', '#8e8781'].map(s => `<div class="swatch ${c.hair === s ? 'active' : ''}" data-hair="${s}" style="background:${s}"></div>`).join('')}</div></div>
        <div class="gsection"><h4>STYLE</h4><div class="opt-row">${opt(HAIR_STYLES, 'style', c.style)}</div></div>
        <div class="gsection"><h4>ACCESSORY</h4><div class="opt-row">${opt(ACCESSORIES, 'accessory', c.accessory)}</div></div>
        <div class="gsection"><h4>SHIRT</h4><div class="swatches">${['#7d3f2e', '#2f557b', '#d9cfb9', '#2d6b45', '#9e3d31', '#1d2732'].map(s => `<div class="swatch ${c.shirt === s ? 'active' : ''}" data-shirt="${s}" style="background:${s}"></div>`).join('')}</div></div>
        <div class="gsection"><h4>JACKET</h4><div class="swatches">${['#2b2a27', '#3a3b3d', '#5c4b36', '#171a1b', '#5a2f2b'].map(s => `<div class="swatch ${c.jacket === s ? 'active' : ''}" data-jacket="${s}" style="background:${s}"></div>`).join('')}</div></div>
        <div class="gsection"><h4>TROUSERS</h4><div class="swatches">${['#3a3b3d', '#20242a', '#4b4437', '#2b3a33'].map(s => `<div class="swatch ${c.pants === s ? 'active' : ''}" data-pants="${s}" style="background:${s}"></div>`).join('')}</div></div>
        <div class="gsection"><h4>FACIAL HAIR</h4><div class="opt-row"><button class="opt ${c.beard ? 'active' : ''}" data-beard="1">BEARD</button><button class="opt ${!c.beard ? 'active' : ''}" data-beard="0">CLEAN</button></div></div>`;
      body.querySelectorAll('[data-skin],[data-hair],[data-shirt],[data-jacket],[data-pants]').forEach(el => el.addEventListener('click', () => {
        const key = el.dataset.skin ? 'skin' : el.dataset.hair ? 'hair' : el.dataset.shirt ? 'shirt' : el.dataset.jacket ? 'jacket' : 'pants';
        this.garageCharDraft[key] = el.dataset[key];
        this.garageChar.applyConfig(this.garageCharDraft);
        this.renderGarageBody('character');
      }));
      body.querySelectorAll('[data-char]').forEach(el => el.addEventListener('click', () => {
        this.garageCharDraft[el.dataset.char] = el.dataset.value;
        this.garageChar.applyConfig(this.garageCharDraft);
        this.renderGarageBody('character');
      }));
      body.querySelectorAll('[data-beard]').forEach(el => el.addEventListener('click', () => {
        this.garageCharDraft.beard = el.dataset.beard === '1';
        this.garageChar.applyConfig(this.garageCharDraft);
        this.renderGarageBody('character');
      }));
      this.garagePreviewRoot.visible = false;
      this.garageChar.mesh.visible = true;
      this.garageChar.applyConfig(this.garageCharDraft);
      $('garageVehicleName').textContent = 'PRANIKK TRIVEDI';
      return;
    }

    const d = this.garageDraft;
    const owned = this.ownedVehicles.map(id => {
      const v = VEHICLES[id];
      if (!v) return '';
      return `<div class="owned-vehicle"><span>${esc(v.name)}<br><small>${esc(v.brand)}</small></span><button data-select-vehicle="${id}">${id === this.garageVehicle ? 'SELECTED' : 'SELECT'}</button></div>`;
    }).join('');
    const buyable = Object.values(VEHICLES).filter(v => !this.ownedVehicles.includes(v.id)).map(v =>
      `<div class="owned-vehicle"><span>${esc(v.name)}<br><small>₹${money(v.price)}</small></span><button data-buy-vehicle="${v.id}">BUY</button></div>`
    ).join('');
    body.innerHTML = `
      <div class="gsection"><h4>PAINT · ${PAINT_COLORS.length} FINISHES</h4><div class="swatches">${PAINT_COLORS.map(c => `<div class="swatch ${d.color === c ? 'active' : ''}" data-color="${c}" style="background:${c}"></div>`).join('')}</div></div>
      <div class="gsection"><h4>RIMS</h4><div class="swatches">${RIM_COLORS.map(c => `<div class="swatch ${d.rim === c ? 'active' : ''}" data-rim="${c}" style="background:${c}"></div>`).join('')}</div></div>
      <div class="gsection"><h4>FITTINGS</h4><div class="opt-row">
        <button class="opt ${d.neon ? 'active' : ''}" data-toggle="neon">UNDERGLOW</button>
        <button class="opt ${d.spoiler ? 'active' : ''}" data-toggle="spoiler">SPOILER</button>
        <button class="opt ${d.tint ? 'active' : ''}" data-toggle="tint">DARK TINT</button>
      </div></div>
      <div class="gsection"><h4>YOUR FLEET</h4>${owned || '<div class="md-empty">NO VEHICLES YET</div>'}</div>
      <div class="gsection"><h4>DEALERSHIP</h4>${buyable || '<div class="md-empty">EVERYTHING OWNED</div>'}</div>`;
    body.querySelectorAll('[data-color]').forEach(el => el.addEventListener('click', () => {
      this.garageDraft.color = el.dataset.color;
      this.applyGarageDraft();
      this.renderGarageBody('vehicle');
    }));
    body.querySelectorAll('[data-rim]').forEach(el => el.addEventListener('click', () => {
      this.garageDraft.rim = el.dataset.rim;
      this.applyGarageDraft();
      this.renderGarageBody('vehicle');
    }));
    body.querySelectorAll('[data-toggle]').forEach(el => el.addEventListener('click', () => {
      const k = el.dataset.toggle;
      this.garageDraft[k] = !this.garageDraft[k];
      this.applyGarageDraft();
      this.renderGarageBody('vehicle');
    }));
    body.querySelectorAll('[data-select-vehicle]').forEach(el => el.addEventListener('click', () => {
      this.garageVehicle = el.dataset.selectVehicle;
      const cfg = this.vehicleConfigs[this.garageVehicle] || {};
      this.garageDraft = {
        color: cfg.color || VEHICLES[this.garageVehicle].color,
        rim: cfg.rim || '#c9c6bd', neon: !!cfg.neon, neonColor: cfg.neonColor || '#45d6ff',
        spoiler: !!cfg.spoiler, tint: !!cfg.tint
      };
      $('garageVehicleName').textContent = VEHICLES[this.garageVehicle].name.toUpperCase();
      this.rebuildGaragePreview();
      this.renderGarageBody('vehicle');
    }));
    body.querySelectorAll('[data-buy-vehicle]').forEach(el => el.addEventListener('click', () => {
      const id = el.dataset.buyVehicle;
      const spec = VEHICLES[id];
      if (!spec) return;
      if (this.money < spec.price) { this.toast('NOT ENOUGH CASH', `${spec.name} costs ₹${money(spec.price)}.`); return; }
      this.money -= spec.price;
      this.ownedVehicles.push(id);
      $('garageMoney').textContent = money(this.money);
      this.saveGame(true);
      this.garageVehicle = id;
      this.garageDraft = { color: spec.color, rim: '#c9c6bd', neon: false, neonColor: '#45d6ff', spoiler: false, tint: false };
      $('garageVehicleName').textContent = spec.name.toUpperCase();
      this.rebuildGaragePreview();
      this.renderGarageBody('vehicle');
      this.toast('VEHICLE BOUGHT', `${spec.name} is now in your fleet.`);
    }));
    this.garagePreviewRoot.visible = true;
    if (this.garageChar) this.garageChar.mesh.visible = false;
    $('garageVehicleName').textContent = VEHICLES[this.garageVehicle].name.toUpperCase();
  }

  renderGaragePreview(dt) {
    if (!this.garage) return;
    const canvas = $('garageCanvas');
    if (!canvas) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.floor(w * this.garage.renderer.getPixelRatio()) || canvas.height !== Math.floor(h * this.garage.renderer.getPixelRatio())) {
      this.garage.renderer.setSize(w, h, false);
      this.garage.camera.aspect = w / h;
      this.garage.camera.updateProjectionMatrix();
    }
    this.garageSpin = (this.garageSpin || 0) + dt * 0.22;
    if (this.garageTab === 'character') {
      this.garageChar.mesh.rotation.y = this.garageSpin;
    } else {
      this.garagePreviewRoot.rotation.y = this.garageSpin;
    }
    this.garage.renderer.render(this.garage.scene, this.garage.camera);
  }

  applyGarage() {
    if (!this.garage) return;
    this.vehicleConfigs[this.garageVehicle] = { ...this.garageDraft };
    for (const v of this.fleet) {
      if (v.typeId === this.garageVehicle) v.applyCustomization(this.garageDraft);
    }
    if (this.currentVehicle?.typeId === this.garageVehicle) this.currentVehicle.applyCustomization(this.garageDraft);
    this.playerConfig = { ...this.playerConfig, ...this.garageCharDraft };
    this.player.applyConfig(this.playerConfig);
    if (this.garageChar) this.garageChar.applyConfig(this.playerConfig);
    this.saveGame(true);
    const wasMission = this.garageForMission;
    this.garageForMission = false;
    this.closeGarage();
    this.toast('GARAGE SAVED', 'Paint, fittings and character updated.');
    this.audio.blip(760, 0.12, 'sine', 0.05);
    if (wasMission && this.activeStep?.type === 'customize') this.advanceStep();
  }

  closeGarage() {
    $('garageScreen').classList.add('hidden');
    const from = this.garageReturn || 'playing';
    if (from === 'pause') {
      $('pauseScreen').classList.remove('hidden');
      this.mode = 'paused';
    } else {
      this.mode = 'playing';
      if (this.started) $('hud').classList.remove('hidden');
    }
  }

  // ── HUD & minimap ──────────────────────────────────────────
  updateHud(dt, initial = false) {
    if (!this.player || !this.env) return;
    if ($('moneyText')) $('moneyText').textContent = money(this.money);
    if ($('xpText')) $('xpText').textContent = `${money(this.xp)} XP`;
    if ($('garageMoney')) $('garageMoney').textContent = money(this.money);
    if ($('playerLevel')) $('playerLevel').textContent = String(1 + Math.floor(this.xp / 1000)).padStart(2, '0');
    if ($('healthFill')) $('healthFill').style.width = `${clamp(this.player.health, 0, 100)}%`;
    if ($('staminaFill')) $('staminaFill').style.width = `${clamp(this.player.stamina, 0, 100)}%`;
    if ($('clockText')) $('clockText').textContent = this.env.clock;
    if ($('dayText')) $('dayText').textContent = this.env.day;
    if ($('weatherText')) $('weatherText').textContent = `${this.env.weatherLabel} · ${this.env.temperature}`;
    this.drawMinimap();
  }

  updateHudQuick(dt) {
    this._hudAcc = (this._hudAcc || 0) + dt;
    if (this._hudAcc < 0.09) return;
    this._hudAcc = 0;
    this.updateHud(dt);
    this.drawSpeedo();

    const target = this.stepTarget || this.waypoint;
    const arrow = $('pingArrow'), ping = $('pingText');
    if (target && arrow && ping) {
      const dx = target.x - this.player.position.x;
      const dz = target.z - this.player.position.z;
      const rel = Math.atan2(dx, dz) - this.cameraYaw;
      arrow.style.transform = `rotate(${rel}rad)`;
      ping.textContent = this.activeStep ? 'MISSION' : 'WAYPOINT';
    }
  }

  drawMinimap() {
    const canvas = $('minimap');
    if (!canvas || !this.player) return;
    const ctx = canvas.getContext('2d');
    const S = canvas.width, half = S / 2;
    const range = 175;
    const scale = (half - 18) / range;
    const px = this.player.position.x, pz = this.player.position.z;
    const toMap = (x, z) => [half + (x - px) * scale, half + (z - pz) * scale];

    ctx.clearRect(0, 0, S, S);
    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half - 6, 0, TAU);
    ctx.clip();
    ctx.fillStyle = '#0e1513';
    ctx.fillRect(0, 0, S, S);

    // subtle grid
    ctx.strokeStyle = 'rgba(231,180,91,.06)';
    ctx.lineWidth = 1;
    for (let i = -3; i <= 3; i++) {
      const o = half + i * 55;
      ctx.beginPath(); ctx.moveTo(o, 0); ctx.lineTo(o, S); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, o); ctx.lineTo(S, o); ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(214,178,110,.55)';
    ctx.lineCap = 'round';
    for (const h of HIGHWAYS) {
      ctx.beginPath();
      h.points.forEach(([x, z], i) => {
        const [mx, my] = toMap(x, z);
        if (i === 0) ctx.moveTo(mx, my); else ctx.lineTo(mx, my);
      });
      ctx.lineWidth = Math.max(2, h.width * scale * 0.5);
      ctx.stroke();
    }

    for (const c of CITIES) {
      const [mx, my] = toMap(c.center[0], c.center[1]);
      if (mx < -30 || my < -30 || mx > S + 30 || my > S + 30) continue;
      ctx.beginPath();
      ctx.arc(mx, my, c.id === this.lastCityId ? 5 : 3.5, 0, TAU);
      ctx.fillStyle = c.id === this.lastCityId ? '#e7b45b' : 'rgba(231,180,91,.7)';
      ctx.fill();
      if (c.id === this.lastCityId) {
        ctx.font = 'bold 13px Lato, sans-serif';
        ctx.fillStyle = 'rgba(231,180,91,.9)';
        ctx.textAlign = 'center';
        ctx.fillText(c.name.toUpperCase(), mx, my - 12);
      }
    }

    for (const p of PROPERTIES) {
      const c = CITY_BY_ID[p.city];
      const [mx, my] = toMap(c.center[0] + p.offset[0], c.center[1] + p.offset[1]);
      if (mx < 0 || my < 0 || mx > S || my > S) continue;
      ctx.fillStyle = this.ownedProperties.includes(p.id) ? '#6fb9d6' : 'rgba(111,185,214,.5)';
      ctx.fillRect(mx - 3, my - 3, 6, 6);
    }

    for (const v of this.fleet) {
      if (v === this.currentVehicle) continue;
      const [mx, my] = toMap(v.position.x, v.position.z);
      if (mx < 0 || my < 0 || mx > S || my > S) continue;
      ctx.fillStyle = 'rgba(240,232,216,.5)';
      ctx.fillRect(mx - 1.5, my - 1.5, 3, 3);
    }

    if (this.stepTarget) {
      const [mx, my] = toMap(this.stepTarget.x, this.stepTarget.z);
      ctx.beginPath();
      ctx.arc(mx, my, 8, 0, TAU);
      ctx.strokeStyle = 'rgba(255,208,124,.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(mx, my, 3, 0, TAU);
      ctx.fillStyle = '#ffd27d';
      ctx.fill();
    }
    if (this.waypoint) {
      const [mx, my] = toMap(this.waypoint.x, this.waypoint.z);
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#6fb9d6';
      ctx.fillRect(-4, -4, 8, 8);
      ctx.restore();
    }

    const a = this.player.yaw;
    const dx = Math.sin(a), dz = Math.cos(a);
    ctx.beginPath();
    ctx.moveTo(half + dx * 11, half + dz * 11);
    ctx.lineTo(half - dx * 5 - dz * 7, half - dz * 5 + dx * 7);
    ctx.lineTo(half - dx * 5 + dz * 7, half - dz * 5 - dx * 7);
    ctx.closePath();
    ctx.fillStyle = '#f4ecdf';
    ctx.fill();
    ctx.strokeStyle = '#0a0d0c';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  drawSpeedo() {
    const canvas = $('speedoCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const S = canvas.width, half = S / 2, r = half - 18;
    ctx.clearRect(0, 0, S, S);
    const speed = this.currentVehicle ? Math.abs(this.currentVehicle.speed) * 3.6 : 0;
    const top = this.currentVehicle ? this.currentVehicle.spec.topSpeed * 3.6 : 100;
    const frac = clamp(speed / Math.max(1, top), 0, 1);
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(255,255,255,.08)';
    ctx.beginPath();
    ctx.arc(half, half, r, Math.PI * 0.75, Math.PI * 2.25);
    ctx.stroke();
    ctx.strokeStyle = '#e7b45b';
    ctx.beginPath();
    ctx.arc(half, half, r, Math.PI * 0.75, Math.PI * 0.75 + Math.PI * 1.5 * frac);
    ctx.stroke();
    for (let i = 0; i <= 8; i++) {
      const ang = Math.PI * 0.75 + Math.PI * 1.5 * (i / 8);
      const x1 = half + Math.cos(ang) * (r - 9), y1 = half + Math.sin(ang) * (r - 9);
      const x2 = half + Math.cos(ang) * (r - 2), y2 = half + Math.sin(ang) * (r - 2);
      ctx.strokeStyle = i / 8 <= frac ? '#f5dca8' : 'rgba(255,255,255,.14)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    if ($('speedVal')) $('speedVal').textContent = String(Math.round(speed));
    if ($('gearVal')) $('gearVal').textContent = speed < 1 ? 'N' : (this.currentVehicle.speed < 0 ? 'R' : 'D');
  }

  // ~PART5~
}

// ── boot ─────────────────────────────────────────────────────
const game = new Game();
window.pranikkGame = game;
game.boot().catch(err => {
  console.error(err);
  const st = $('loadStatus');
  if (st) st.textContent = 'Could not start: ' + err.message;
});
