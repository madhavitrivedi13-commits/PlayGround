// INDIAN MAFIA SIMULATOR — entry point. Wires world streaming, player, vehicles, NPCs,
// the "पापा का कातिल" story mission, UI, audio, settings and save/load together.
import { pc } from './pc.js';
import { createMaterials } from './materials.js';
import { World } from './world.js';
import { Player } from './player.js';
import { Input } from './input.js';
import { AudioFx } from './audio.js';
import { Environment } from './env.js';
import { Vehicles, GARAGE_ZONE } from './vehicles.js';
import { Npcs } from './npcs.js';
import { Missions } from './missions.js';
import { UI } from './ui.js';
import { SPAWN, groundYAt, clampToWorld } from './geo.js';
import { fmtCash } from './util.js';

const SAVE_KEY = 'ims_save_v1';
const SETTINGS_KEY = 'ims_settings_v1';
const QUALITY = {
  low: { label: 'Low', radius: 1, scale: 0.70 },
  medium: { label: 'Medium', radius: 2, scale: 0.85 },
  high: { label: 'High', radius: 3, scale: Math.min(1.5, Math.max(1, window.devicePixelRatio || 1)) },
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const IS_TOUCH = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || ('ontouchstart' in window);
const DEFAULT_SETTINGS = { quality: IS_TOUCH ? 'low' : 'medium', dynres: true, fps: false, sound: true, sens: 1.0 };

class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.settings = { ...DEFAULT_SETTINGS };
    this.ready = false;
    this.started = false;
    this.godMode = false;
    this.playTime = 0;
    this.elapsed = 0;
    this.titleYaw = SPAWN.yaw;
    this.camYaw = SPAWN.yaw;
    this.camPitch = 0.27;
    this.camTarget = { x: SPAWN.x, y: 1.6, z: SPAWN.z };
    this.lastLookTime = -10;
    this.shake = 0;
    this.downTimer = 0;
    this.downHandled = false;
    this.confirmCb = null;
    this.dynScale = 1;
    this.frameAvg = 16.7;
    this._perfT = 0;
    this._perfAcc = 0;
    this._perfFrames = 0;
    this._dynT = 0;
    this._lookWarned = false;

    this._initApp();
    this._initSystems();
    this._loadSettings();
    this._bindUI();
    this.applySettings(this.settings, false, true);
    this._beginLoading();
    this.app.on('update', (dt) => this.frame(dt));
  }

  // ------------------------------------------------------------------ setup
  _initApp() {
    this.app = new pc.Application(this.canvas, {
      graphicsDeviceOptions: {
        antialias: !IS_TOUCH, alpha: false, stencil: false, depth: true,
        powerPreference: 'high-performance', preserveDrawingBuffer: false,
      },
    });
    this.app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);
    this.app.setCanvasResolution(pc.RESOLUTION_AUTO);
    this.app.start();
    this.gd = this.app.graphicsDevice;
    if (this.gd.maxPixelRatio) this.gd.maxPixelRatio = 1;

    const cam = new pc.Entity('camera');
    cam.addComponent('camera', {
      clearColor: new pc.Color(0.45, 0.65, 0.9),
      farClip: 980, nearClip: 0.12, fov: 56,
    });
    this.app.root.addChild(cam);
    this.cam = cam;
    cam.setPosition(-120, 16, -60);
    cam.lookAt(-90, 2, -34);
  }

  _initSystems() {
    this.mats = createMaterials(this.gd);
    this.cache = new Map();
    this.audio = new AudioFx();
    this.input = new Input(this.canvas);
    this.input.onGesture = () => this.audio.init();
    this.input.onKey = (code) => this.onKey(code);
    this.env = new Environment(this.app, this.mats);
    this.world = new World(this.app, this.mats);
    this.ui = new UI(this);
    this.player = new Player(this);
    this.vehicles = new Vehicles(this);
    this.npcs = new Npcs(this);
    this.missions = new Missions(this);
  }

  _beginLoading() {
    this.ui.setTitleButtons(this.hasSave());
    this.ui.setStartEnabled(false);
    this.ui.setLoading(0.03, 'दुनिया बन रही है… LOADING');
    this.world.prime(SPAWN.x, SPAWN.z, 1, (done, total) => {
      this.ui.setLoading(0.05 + (done / total) * 0.88, `दुनिया बन रही है… ${done}/${total} CHUNKS`);
    }).then(() => {
      this.missions.build();
      this.ui.setLoading(1, 'तैयार है · PRESS START');
      this.ready = true;
      this.ui.setStartEnabled(true);
    }).catch((err) => {
      console.error('World load failed', err);
      this.ui.setLoading(1, 'लोडिंग में गड़बड़ — RETRY');
      this.ready = true;
      this.ui.setStartEnabled(true);
    });
  }

  // --------------------------------------------------------------- bindings
  _bindUI() {
    const el = this.ui.el;
    const click = (node, fn) => { if (node) node.addEventListener('click', fn); };

    click(el['btn-start'], () => this.startFromTitle());
    click(el['btn-title-new'], () => {
      this.showConfirm('NEW GAME', 'नया खेल?', 'सेव किया हुआ खेल और सारी प्रगति मिट जाएगी।', () => this.newGame());
    });
    click(el['btn-menu'], () => {
      if (!this.started || this.ui.dialogueActive) return;
      if (this.ui.isOverlayOpen('pause-menu')) this.resumeGame();
      else this.openPause();
    });
    click(el['minimap-wrap'], () => {
      if (!this.started || this.ui.dialogueActive) return;
      if (this.ui.isOverlayOpen('map-overlay')) this.closePanel('map-overlay');
      else this.openPanel('map-overlay');
    });

    // Close buttons on overlays
    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.close;
        if (id === 'pause-menu') this.resumeGame();
        else this.closePanel(id);
      });
    });

    click(el['pm-resume'], () => this.resumeGame());
    click(el['pm-save'], () => { this.saveGame(true); });
    click(el['pm-load'], () => this.loadGame());
    click(el['pm-map'], () => this.openPanel('map-overlay'));
    click(el['pm-log'], () => this.openPanel('mission-log'));
    click(el['pm-settings'], () => this.openPanel('settings-panel'));
    click(el['pm-new'], () => {
      this.showConfirm('NEW GAME', 'नया खेल शुरू करें?', 'सेव किया हुआ खेल और सारी प्रगति मिट जाएगी।', () => this.newGame());
    });

    // Settings
    document.querySelectorAll('#opt-quality button').forEach(btn => {
      btn.addEventListener('click', () => this.applySettings({ quality: btn.dataset.q }, true));
    });
    click(el['opt-dynres'], () => this.applySettings({ dynres: !this.settings.dynres }, true));
    click(el['opt-fps'], () => this.applySettings({ fps: !this.settings.fps }, true));
    click(el['opt-sound'], () => this.applySettings({ sound: !this.settings.sound }, true));
    if (el['opt-sens']) {
      el['opt-sens'].addEventListener('input', () => {
        this.settings.sens = clamp(parseFloat(el['opt-sens'].value) || 1, 0.4, 2);
        if (el['sens-val']) el['sens-val'].textContent = this.settings.sens.toFixed(1) + '×';
        this.saveSettings();
      });
    }

    // Garage
    click(el['gar-save'], () => { this.saveGame(true); this.ui.refreshGarage(); });
    click(el['gar-heal'], () => this.garageHeal());
    click(el['gar-reset'], () => this.garageResetVehicles());
    click(el['gar-close'], () => this.closePanel('garage-panel'));

    // Confirm dialog
    click(el['confirm-cancel'], () => { this.confirmCb = null; this.closePanel('confirm-overlay'); });
    click(el['confirm-ok'], () => {
      const cb = this.confirmCb;
      this.confirmCb = null;
      this.closePanel('confirm-overlay');
      if (cb) cb();
    });
  }

  // --------------------------------------------------------------- settings
  _loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s && typeof s === 'object') {
          if (['low', 'medium', 'high'].includes(s.quality)) this.settings.quality = s.quality;
          if (typeof s.dynres === 'boolean') this.settings.dynres = s.dynres;
          if (typeof s.fps === 'boolean') this.settings.fps = s.fps;
          if (typeof s.sound === 'boolean') this.settings.sound = s.sound;
          if (Number.isFinite(s.sens)) this.settings.sens = clamp(s.sens, 0.4, 2);
        }
      }
    } catch {}
  }

  saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch {}
  }

  applySettings(patch, persist = true, initial = false) {
    this.settings = { ...this.settings, ...patch };
    if (!QUALITY[this.settings.quality]) this.settings.quality = 'medium';
    this.settings.sens = clamp(Number(this.settings.sens) || 1, 0.4, 2);
    const q = QUALITY[this.settings.quality];
    this.qualityCfg = q;
    this.world.setRadius(q.radius);
    this.env.setRadius(q.radius);
    if (this.npcs) this.npcs.configure(this.settings.quality);
    if (this.audio) this.audio.setMuted(!this.settings.sound);
    if (!this.settings.dynres) this.dynScale = 1;
    this.applyPixelRatio();
    if (this.ui) {
      this.ui.setQualityUI(this.settings, `${q.label} · chunk radius ${q.radius} · pixel scale ${q.scale.toFixed(2)}`);
      if (this.ui.el.fps) this.ui.el.fps.classList.toggle('hidden', false);
    }
    if (persist) {
      this.saveSettings();
      if (this.started) { this.ui.toast('सेटिंग्स अप्लाई हुईं', 'SETTINGS · ' + q.label.toUpperCase()); this.audio.ui(); }
    }
    if (!this.settings.fps) this.ui.setFps('');
  }

  applyPixelRatio() {
    const base = this.qualityCfg ? this.qualityCfg.scale : 0.85;
    const target = clamp(base * (this.settings.dynres ? this.dynScale : 1), 0.5, 2);
    this.gd.maxPixelRatio = target;
    if (this.app.updateCanvasSize) this.app.updateCanvasSize();
    else if (this.app.resizeCanvas) this.app.resizeCanvas(window.innerWidth, window.innerHeight);
  }

  // ---------------------------------------------------------------- overlays
  openPanel(id) {
    const el = this.ui.el;
    if (id === 'pause-menu') {
      if (el['pause-note']) el['pause-note'].textContent = this.missions.flags.missionDone
        ? 'पापा का कातिल मिल गया — अब विकासपुर घूमो या नया खेल शुरू करो।'
        : 'विकासपुर तुम्हारा इंतज़ार कर रहा है।';
    } else if (id === 'garage-panel') {
      this.ui.refreshGarage();
    } else if (id === 'mission-log') {
      this.ui.refreshMissionLog(this.missions);
    } else if (id === 'map-overlay') {
      this.ui.openBigMap();
    }
    this.ui.openOverlay(id);
    this.input.clear();
    this.audio.ui();
  }

  closePanel(id) {
    this.ui.closeOverlay(id);
    this.input.clear();
    this.audio.ui();
  }

  openPause() { this.openPanel('pause-menu'); }

  resumeGame() {
    this.ui.closeAllOverlays();
    this.confirmCb = null;
    this.input.clear();
    this.audio.ui();
  }

  showConfirm(kicker, title, text, onOk) {
    this.ui.el['confirm-kicker'].textContent = kicker;
    this.ui.el['confirm-title'].textContent = title;
    this.ui.el['confirm-text'].textContent = text;
    this.confirmCb = onOk;
    this.ui.openOverlay('confirm-overlay');
    this.input.clear();
    this.audio.ui();
  }

  onKey(code) {
    if (!this.started) return;
    if (this.ui.dialogueActive) return;
    if (code === 'Escape') {
      if (this.ui.isOverlayOpen('confirm-overlay')) { this.confirmCb = null; this.closePanel('confirm-overlay'); }
      else if (this.ui.isOverlayOpen('settings-panel')) this.closePanel('settings-panel');
      else if (this.ui.isOverlayOpen('mission-log')) this.closePanel('mission-log');
      else if (this.ui.isOverlayOpen('map-overlay')) this.closePanel('map-overlay');
      else if (this.ui.isOverlayOpen('garage-panel')) this.closePanel('garage-panel');
      else if (this.ui.isOverlayOpen('pause-menu')) this.resumeGame();
      else this.openPause();
    } else if (code === 'KeyM') {
      if (this.ui.isOverlayOpen('map-overlay')) this.closePanel('map-overlay');
      else if (this.ui.isOverlayOpen('confirm-overlay')) return;
      else this.openPanel('map-overlay');
    } else if (code === 'Tab') {
      if (this.ui.isOverlayOpen('mission-log')) this.closePanel('mission-log');
      else if (!this.ui.isOverlayOpen('confirm-overlay')) {
        if (!this.ui.isOverlayOpen('pause-menu')) this.openPanel('pause-menu');
        this.openPanel('mission-log');
      }
    }
  }

  // -------------------------------------------------------------- title flow
  startFromTitle() {
    if (!this.ready) return;
    this.audio.init();
    if (this.hasSave()) this.loadGame();
    else this.newGame();
  }

  _enterGameUI() {
    this.started = true;
    this.ui.closeAllOverlays();
    this.ui.hideSplash();
    this.ui.hideTitle();
    this.input.clear();
    this.ui.setPrompt(null);
    this.downTimer = 0;
    this.downHandled = false;
    this.shake = 0;
    this.ui.refreshMissionLog(this.missions);
  }

  _snapCamera() {
    const p = this.player;
    const v = this.vehicles.active;
    const f = v && v.driver ? v : p;
    this.camTarget.x = f.x; this.camTarget.z = f.z;
    this.camTarget.y = f.y + (v && v.driver ? 1.9 : 1.55);
    this.camYaw = v && v.driver ? v.yaw : p.yaw;
    this.lastLookTime = -10;
  }

  newGame() {
    if (!this.ready) return;
    try { localStorage.removeItem(SAVE_KEY); } catch {}
    this.vehicles.resetAll();
    this.player.setVehicle(null);
    this.player.dead = false;
    this.player.attackT = -1; this.player.attackCD = 0;
    this.player.cash = 2500;
    this.player.health = this.player.maxHealth;
    this.player.teleport(SPAWN.x, SPAWN.z, SPAWN.yaw);
    this.env.reset();
    this.npcs.resetAmbient();
    this.npcs.configure(this.settings.quality);
    this.missions.reset();
    this.world.primeSync(SPAWN.x, SPAWN.z, 1);
    this.camPitch = 0.27;
    this.playTime = 0; this.elapsed = 0;
    this.ui.clearToasts();
    this._enterGameUI();
    this._snapCamera();
    const hasSave = this.hasSave();
    this.ui.setTitleButtons(hasSave);
    this.ui.toast('पापा का कातिल', 'मिशन 01 · सरदार मोटर्स पहुँचो');
    this.audio.ui();
  }

  // ------------------------------------------------------------- save/load
  hasSave() {
    try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; }
  }

  readSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const d = JSON.parse(raw);
      return d && d.v === 1 && d.player ? d : null;
    } catch { return null; }
  }

  saveGame(notify = true) {
    if (!this.started) return false;
    const p = this.player;
    const data = {
      v: 1, ts: Date.now(),
      player: { x: +p.x.toFixed(2), z: +p.z.toFixed(2), yaw: +p.yaw.toFixed(3), health: Math.round(p.health), cash: Math.round(p.cash) },
      vehicles: this.vehicles.serialize(),
      mission: this.missions.serialize(),
      env: this.env.serialize(),
      settings: { ...this.settings },
      playTime: Math.round(this.playTime),
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch {
      if (notify) this.ui.toast('सेव नहीं हो पाया', 'LOCAL STORAGE UNAVAILABLE');
      return false;
    }
    if (this.ui.el['pm-save-note']) this.ui.el['pm-save-note'].textContent = 'SAVED · ' + this.env.currentHour();
    const hasSave = true;
    this.ui.setTitleButtons(hasSave);
    if (notify) {
      this.ui.toast('गेम सेव हो गया', 'GAME SAVED · ' + this.env.currentHour(), true);
      this.audio.ui();
    }
    return true;
  }

  loadGame() {
    const data = this.readSave();
    if (!data) {
      this.ui.toast('कोई सेव नहीं मिला', 'NO SAVE FOUND');
      if (!this.started) this.newGame();
      return;
    }
    try {
      if (data.settings) this.applySettings({ ...DEFAULT_SETTINGS, ...data.settings }, false, true);
      this.player.setVehicle(null);
      this.vehicles.resetAll();
      this.npcs.resetAmbient();
      this.npcs.configure(this.settings.quality);
      this.env.restore(data.env);

      const p = this.player;
      p.dead = false; p.attackT = -1; p.attackCD = 0;
      p.maxHealth = 100;
      p.health = clamp(Number(data.player.health) || 100, 1, 100);
      p.cash = Math.max(0, Math.round(Number(data.player.cash) || 0));
      const [px, pz] = clampToWorld(Number(data.player.x) || SPAWN.x, Number(data.player.z) || SPAWN.z);
      p.teleport(px, pz, Number(data.player.yaw) || SPAWN.yaw);

      this.vehicles.restore(data.vehicles);
      this.missions.restore(data.mission);

      const drivingId = data.vehicles && data.vehicles.driving;
      let focusX = px, focusZ = pz;
      if (drivingId) {
        const v = this.vehicles.getById(drivingId);
        if (v && v.def.unlocked) {
          // keep the saved vehicle pose, then place the player behind the wheel
          p.x = v.x; p.z = v.z; p.y = v.y; p.yaw = v.yaw;
          this.vehicles.enter(v);
          focusX = v.x; focusZ = v.z;
        }
      }
      if (!this.vehicles.active) {
        this.input.setDriveMode(false);
        this.ui.hud.classList.remove('mode-drive');
      }
      this.world.primeSync(focusX, focusZ, 1);
      this.camPitch = this.vehicles.active ? 0.24 : 0.27;
      this.playTime = Number(data.playTime) || 0;
      this._enterGameUI();
      this._snapCamera();
      this.ui.refreshGarage();
      this.ui.toast('गेम लोड हो गया', 'SAVE LOADED · ' + (data.mission && data.mission.step ? data.mission.step.toUpperCase() : ''));
      this.audio.ui();
    } catch (err) {
      console.error('Load failed', err);
      this.ui.toast('सेव टूटा हुआ है — नया खेल शुरू होगा', 'SAVE CORRUPTED');
      this.newGame();
    }
  }

  // ------------------------------------------------------------ garage menu
  openGarage() {
    this.openPanel('garage-panel');
  }

  garagePull(id) {
    const def = this.vehicles.defs.find(d => d.id === id);
    if (!def || !def.unlocked) return;
    this.ui.closeAllOverlays();
    this.input.clear();
    const ok = this.vehicles.pullOut(id);
    if (!ok) return;
    this.camYaw = this.vehicles.active.yaw;
    this.camPitch = 0.24;
    this.lastLookTime = -10;
    this.ui.toast(id === 'coupe' ? 'काली कूपे निकल आई — मज़े करो!' : 'गाड़ी गैराज से निकाल दी गई', 'GARAGE · DRIVE SAFE', id === 'coupe');
    this.audio.ui();
  }

  garageHeal() {
    const p = this.player;
    if (p.health >= p.maxHealth) { this.ui.toast('सेहत पहले से पूरी है', 'HEALTH ALREADY FULL'); return; }
    if (p.cash < 200) { this.ui.toast('₹200 चाहिए — जेब में कम पैसे हैं', 'NOT ENOUGH CASH'); this.audio.hit(); return; }
    p.cash -= 200;
    p.heal(p.maxHealth);
    this.audio.cash();
    this.ui.toast('सेहत पूरी — ₹200', 'HEALED AT SARDAR MOTORS');
    this.ui.refreshGarage();
  }

  garageResetVehicles() {
    if (this.vehicles.active) this.vehicles.exit(true);
    this.vehicles.resetToSlots(false);
    this.ui.refreshGarage();
    this.ui.toast('सारी गाड़ियाँ अपनी जगह पर', 'VEHICLES RESET');
    this.audio.ui();
  }

  // ------------------------------------------------------------- gameplay
  addShake(amount) {
    this.shake = Math.min(1.1, Math.max(this.shake, amount));
  }

  onPlayerAttack() {
    if (this.npcs) this.npcs.handlePlayerAttack(this.player);
  }

  onPlayerDown() {
    if (this.downHandled || !this.started) return;
    this.downHandled = true;
    if (this.player.inVehicle) this.vehicles.exit(true);
    this.downTimer = 1.7;
    this.ui.toast('तुम गिर गए…', 'DOWNED · HOSPITAL EXPENSES ₹500');
    this.audio.hurt();
  }

  onMissionStep(m) {
    if (!this.started) return;
    this.ui.refreshMissionLog(m);
    // Auto-save at each story beat so mobile players never lose progress.
    this.saveGame(false);
  }

  onMissionComplete() {
    this.ui.refreshMissionLog(this.missions);
    this.saveGame(false);
  }

  _updatePromptAndInteract() {
    const p = this.player;
    if (p.dead) { this.ui.setPrompt(null); return; }
    const mi = this.missions.interactable();
    if (mi) {
      this.ui.setPrompt(mi.text, 'E');
      if (this.input.consume('interact')) mi.run();
      return;
    }
    const veh = this.vehicles.nearestEnterable(p.x, p.z);
    if (veh) {
      this.ui.setPrompt(`गाड़ी में बैठो — ${veh.spec.hi}`, 'E');
      if (this.input.consume('interact')) this.vehicles.enter(veh);
      return;
    }
    if (Math.hypot(p.x - GARAGE_ZONE.x, p.z - GARAGE_ZONE.z) < GARAGE_ZONE.r) {
      this.ui.setPrompt('सरदार मोटर्स — गैराज खोलो', 'E');
      if (this.input.consume('interact')) this.openGarage();
      return;
    }
    this.ui.setPrompt(null);
  }

  _revivePlayer() {
    const p = this.player;
    const fee = Math.min(p.cash, 500);
    p.cash -= fee;
    // If the player fell while confronting Rajveer, restart that stand-off fairly.
    if (this.missions.stepId === 'rajveer') {
      this.npcs.clearGoons();
      this.missions.setStep('return');
    }
    p.revive(SPAWN.x + 2.4, SPAWN.z + 1.5);
    this.camPitch = 0.27;
    this._snapCamera();
    this.ui.toast(fee ? `सरदार के आदमी तुम्हें उठा लाए — ₹${fee} गए` : 'सरदार के आदमी तुम्हें उठा लाए', 'REVIVED AT SARDAR MOTORS');
  }

  updateCamera(dt, frozen = false) {
    const p = this.player;
    const v = this.vehicles.active;
    const driving = !!(v && v.driver);
    const f = driving ? v : p;

    if (driving && !frozen) {
      if (this.elapsed - this.lastLookTime > 1.1 && Math.abs(v.speed) > 2.2) {
        let d = ((v.yaw - this.camYaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        this.camYaw += d * Math.min(1, dt * 2.4);
      }
    }

    const targetY = f.y + (driving ? v.spec.camHeight * 0.5 : 1.55);
    const k = 1 - Math.exp(-dt * 14);
    // Do not let the smoothed target lag far behind at high speed / teleports.
    if (Math.hypot(f.x - this.camTarget.x, f.z - this.camTarget.z) > 9) {
      this.camTarget.x = f.x; this.camTarget.z = f.z; this.camTarget.y = targetY;
    } else {
      this.camTarget.x += (f.x - this.camTarget.x) * k;
      this.camTarget.y += (targetY - this.camTarget.y) * k;
      this.camTarget.z += (f.z - this.camTarget.z) * k;
    }

    const dist = driving ? v.spec.camDist : 6.2;
    const pitch = this.camPitch;
    const baseH = driving ? v.spec.camHeight * 0.86 : 1.75;
    const hDist = dist * Math.cos(pitch);
    const vDist = dist * Math.sin(pitch);
    const tx = this.camTarget.x, ty = this.camTarget.y, tz = this.camTarget.z;

    // Pull the camera in if a building sits between it and the player.
    let factor = 1;
    for (let i = 0; i < 6; i++) {
      const px = tx - Math.sin(this.camYaw) * hDist * factor;
      const pz = tz - Math.cos(this.camYaw) * hDist * factor;
      const gy = groundYAt(px, pz);
      const py = f.y + baseH + vDist * factor + (ty - f.y) * 0.5;
      if (py > gy + 0.2 && this.world.circleFree(px, pz, 0.35)) break;
      factor -= 0.13;
      if (factor < 0.3) { factor = 0.3; break; }
    }
    let cx = tx - Math.sin(this.camYaw) * hDist * factor;
    let cz = tz - Math.cos(this.camYaw) * hDist * factor;
    let cy = Math.max(groundYAt(cx, cz) + 0.55, f.y + baseH + vDist * factor + (ty - f.y) * 0.5);

    // Camera shake
    let shakeX = 0, shakeY = 0;
    if (this.shake > 0.001) {
      shakeX = (Math.random() - 0.5) * this.shake * 0.5;
      shakeY = (Math.random() - 0.5) * this.shake * 0.4;
      this.shake = Math.max(0, this.shake - dt * 2.4);
    }
    this.cam.setPosition(cx + shakeX, cy + shakeY, cz);
    this.cam.lookAt(tx + shakeX * 0.4, ty + shakeY * 0.4, tz);
  }

  _titleFrame(dt) {
    this.elapsed += dt;
    const focus = { x: -95, y: 1, z: -34 };
    this.world.update(SPAWN.x, SPAWN.z, 5, 1);
    if (this.ready) {
      try { this.npcs.update(dt, focus, null); } catch (err) { console.warn('ambient title update', err); }
      this.env.update(dt, focus, this.titleYaw);
    } else {
      this.env.update(dt, { x: SPAWN.x, y: 1, z: SPAWN.z }, SPAWN.yaw);
    }
    const a = this.elapsed * 0.04;
    const cx = -90 + Math.sin(a) * 30, cz = -34 + Math.cos(a) * 30;
    const cy = 14.5 + Math.sin(this.elapsed * 0.11) * 1.3;
    this.cam.setPosition(cx, cy, cz);
    this.cam.lookAt(-90, 2.0, -34);
    this.titleYaw = Math.atan2(-90 - cx, -34 - cz);
  }

  _perf(rawDt) {
    const ms = Math.min(rawDt * 1000, 250);
    this.frameAvg += (ms - this.frameAvg) * 0.07;
    this._perfT += rawDt; this._perfAcc += rawDt; this._perfFrames++;
    if (this._perfT >= 0.5) {
      this._perfT = 0; this._perfAcc = 0; this._perfFrames = 0;
      if (this.settings.fps) this.ui.setFps(`${Math.round(1000 / Math.max(1, this.frameAvg))} FPS · ${Math.round(this.frameAvg)} ms`);
    }
    if (this.started && this.settings.dynres) {
      this._dynT += rawDt;
      if (this._dynT >= 1.4) {
        this._dynT = 0;
        const maxS = this.qualityCfg.scale;
        const minS = Math.min(0.58, maxS);
        let changed = false;
        if (this.frameAvg > 42 && this.dynScale > minS + 0.001) {
          this.dynScale = Math.max(minS, this.dynScale - 0.09); changed = true;
        } else if (this.frameAvg < 25 && this.dynScale < 1 - 0.001) {
          this.dynScale = Math.min(1, this.dynScale + 0.05); changed = true;
        }
        if (changed) this.applyPixelRatio();
      }
    }
  }

  frame(rawDt) {
    const dt = Math.min(0.05, Math.max(0.0005, rawDt || 0.016));
    this._perf(rawDt || 0.016);

    if (!this.started) {
      this._titleFrame(dt);
      this.input.endFrame();
      return;
    }

    // Dialogue pauses the simulation; interact (E / USE) advances it.
    if (this.ui.dialogueActive) {
      if (this.input.consume('interact')) this.ui.advanceDialogue();
      this.updateCamera(dt, true);
      this.input.endFrame();
      return;
    }

    // Menus / map / garage pause the simulation.
    if (this.ui.hasOverlays()) {
      this.input.consumeLook();
      this.input.clear();
      if (this.ui.isOverlayOpen('map-overlay')) this.ui.drawBigMap();
      this.updateCamera(dt, true);
      this.input.endFrame();
      return;
    }

    this.playTime += dt;
    this.elapsed += dt;
    const p = this.player;

    // Look controls (mouse drag / touch drag)
    const look = this.input.consumeLook();
    if (look.dx || look.dy) {
      const sens = this.settings.sens;
      this.camYaw -= look.dx * 0.0038 * sens;
      this.camPitch = clamp(this.camPitch - look.dy * 0.0026 * sens, -0.12, 1.02);
      this.lastLookTime = this.elapsed;
    }

    // On foot movement / jump / punch
    if (!p.inVehicle) p.update(dt, this.input, this.camYaw, true);

    // Vehicles (active one reads the same input)
    this.vehicles.update(dt);
    const active = this.vehicles.active;

    if (active && active.driver) {
      // Keep the player's logical position with the car for mission triggers and saves.
      p.x = active.x; p.z = active.z; p.y = active.y; p.yaw = active.yaw;
      if (this.input.consume('interact')) {
        this.vehicles.exit();
        this._snapCamera();
      }
    }

    const stillDriving = !!(this.vehicles.active && this.vehicles.active.driver);
    if (!stillDriving && !p.inVehicle) {
      this._updatePromptAndInteract();
      this.vehicles.resolvePlayer(true);
    } else {
      this.ui.setPrompt(null);
    }

    // Story triggers, markers, warehouse fight, confrontation.
    this.missions.update(dt, this.elapsed);

    // Death / revival timer
    if (p.dead) {
      if (this.downTimer > 0) {
        this.downTimer -= dt;
        if (this.downTimer <= 0) {
          this.downTimer = 0;
          this.downHandled = false;
          this._revivePlayer();
        }
      }
    } else if (this.downTimer > 0) {
      this.downTimer = 0;
      this.downHandled = false;
    }

    const v = this.vehicles.active;
    const driving = !!(v && v.driver);
    const focus = driving ? { x: v.x, y: v.y, z: v.z } : { x: p.x, y: p.y, z: p.z };

    this.npcs.update(dt, focus, driving ? v : null);
    this.world.update(focus.x, focus.z, 5, 2);
    this.world.updateSmoke(this.elapsed);
    this.env.update(dt, focus, this.camYaw);
    this.updateCamera(dt, false);
    this.ui.updateHud(dt);

    this.input.endFrame();
  }
}

function boot() {
  try {
    window.__game = new Game();
  } catch (err) {
    console.error('Failed to start INDIAN MAFIA SIMULATOR', err);
    const label = document.getElementById('load-label');
    if (label) label.textContent = 'गेम शुरू नहीं हो पाया — WebGL2 चाहिए';
    const fill = document.getElementById('load-fill');
    if (fill) fill.style.background = '#e0452f';
    window.__bootError = String(err && err.stack || err);
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
