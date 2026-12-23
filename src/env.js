// Day/night cycle, weather, lighting, fog, sky billboards, clouds and rain.
import { pc } from './pc.js';
import { createRain, createSky } from './models.js';

export const DAY_LENGTH = 720; // seconds for one full 24h cycle
const RAD = Math.PI / 180;
const smoothstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

const DAY_SKY = [0.42, 0.68, 0.94];
const NIGHT_SKY = [0.025, 0.04, 0.105];
const DUSK_SKY = [0.9, 0.48, 0.31];
const DAY_AMB = [0.46, 0.5, 0.6];
const NIGHT_AMB = [0.105, 0.13, 0.24];
const OVERCAST = [0.52, 0.57, 0.63];

export class Environment {
  constructor(app, mats) {
    this.app = app;
    this.gd = app.graphicsDevice;
    this.mats = mats;
    this.time = 16.2;           // hours (0..24), late afternoon start
    this.weather = 'clear';
    this.weatherTimer = 110;
    this.overcast = 0;          // smoothed 0..1
    this.wet = 0;
    this.elapsed = 0;
    this.fogEndBase = 330;
    this.dayFactor = 1;
    this.nightFactor = 0;
    this.temperature = 0;
    this._lastHour = '';

    const scene = app.scene;
    scene.fog.type = pc.FOG_LINEAR;
    scene.fogColor = new pc.Color(0.6, 0.75, 0.9);
    scene.fogStart = 40;
    scene.fogEnd = this.fogEndBase;
    scene.ambientLight = new pc.Color(0.46, 0.5, 0.6);

    const sun = new pc.Entity('sunLight');
    sun.addComponent('light', { type: 'directional', color: new pc.Color(1, 0.95, 0.84), intensity: 2.1, castShadows: false });
    app.root.addChild(sun);
    this.sunLight = sun;

    const moon = new pc.Entity('moonLight');
    moon.addComponent('light', { type: 'directional', color: new pc.Color(0.55, 0.68, 1), intensity: 0, castShadows: false });
    app.root.addChild(moon);
    this.moonLight = moon;

    this.sky = createSky(app, this.gd, mats);
    this.rain = createRain(app, this.gd, mats);
    this._dir = { x: 0, y: 1, z: 0 };
    this._moonDir = { x: -0.34, y: 0.8, z: 0.42 };
    this._apply(0, 0, 0, 0, 0);
  }

  setRadius(r) { this.fogEndBase = Math.max(210, r * 256 * 0.98); }

  reset() {
    this.time = 16.2; this.weather = 'clear'; this.weatherTimer = 110;
    this.overcast = 0; this.wet = 0;
  }

  serialize() { return { time: this.time, weather: this.weather, weatherTimer: this.weatherTimer }; }
  restore(data) {
    if (!data) return;
    if (Number.isFinite(data.time)) this.time = ((data.time % 24) + 24) % 24;
    if (['clear', 'cloudy', 'rain'].includes(data.weather)) this.weather = data.weather;
    if (Number.isFinite(data.weatherTimer)) this.weatherTimer = data.weatherTimer;
    this.overcast = this.weather === 'rain' ? 0.95 : this.weather === 'cloudy' ? 0.55 : 0;
    this.wet = this.weather === 'rain' ? 1 : 0;
  }

  setWeather(w, timer = null) {
    this.weather = w;
    this.weatherTimer = timer ?? (w === 'rain' ? 55 + Math.random() * 35 : w === 'cloudy' ? 60 + Math.random() * 50 : 95 + Math.random() * 65);
  }

  _nextWeather() {
    const r = Math.random();
    if (this.weather === 'clear') this.setWeather(r < 0.62 ? 'cloudy' : 'rain');
    else if (this.weather === 'cloudy') this.setWeather(r < 0.55 ? 'clear' : 'rain');
    else this.setWeather(r < 0.5 ? 'cloudy' : 'clear');
  }

  currentHour() {
    // Returns hour formatted HH:MM
    const h = Math.floor(this.time) % 24;
    const m = Math.floor((this.time - Math.floor(this.time)) * 60);
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  update(dt, focus, camYaw) {
    dt = Math.max(0, Math.min(dt, 0.1));
    this.elapsed += dt;
    this.time = (this.time + dt * 24 / DAY_LENGTH) % 24;
    this.weatherTimer -= dt;
    if (this.weatherTimer <= 0) this._nextWeather();
    const targetOver = this.weather === 'rain' ? 0.96 : this.weather === 'cloudy' ? 0.52 : 0;
    this.overcast += (targetOver - this.overcast) * Math.min(1, dt * 0.35);
    const targetWet = this.weather === 'rain' ? 1 : 0;
    this.wet += (targetWet - this.wet) * Math.min(1, dt * 0.6);
    const px = focus.x, py = focus.y || 0, pz = focus.z;
    const fp = this.gd.maxPixelRatio;
    this._apply(dt, px, py, pz, camYaw || 0, fp);
  }

  _apply(dt, px, py, pz, camYaw) {
    const t = (this.time - 6) / 12; // 0 at 06:00, 1 at 18:00
    const sunAlt = Math.sin(t * Math.PI);
    const day = smoothstep(-0.1, 0.24, sunAlt);
    const night = 1 - day;
    const warm = Math.max(0, 1 - Math.abs(sunAlt) / 0.4) * (sunAlt > -0.28 ? 1 : 0);
    this.dayFactor = day; this.nightFactor = night; this.overcast = Math.min(1, Math.max(0, this.overcast));

    const az = t * Math.PI;
    let sx = Math.cos(az) * 0.92, sy = sunAlt, sz = -0.34;
    const sl = Math.hypot(sx, sy, sz) || 1;
    sx /= sl; sy /= sl; sz /= sl;
    this._dir.x = sx; this._dir.y = sy; this._dir.z = sz;

    // Sky + fog palette
    let fog = mix3(NIGHT_SKY, DAY_SKY, day);
    fog = mix3(fog, DUSK_SKY, warm * 0.82);
    const gray = mix3([0.11, 0.13, 0.17], [0.55, 0.6, 0.66], day);
    fog = mix3(fog, gray, this.overcast * 0.72);
    if (this.wet > 0.02) fog = mix3(fog, [fog[0] * 0.84, fog[1] * 0.86, fog[2] * 0.9], this.wet * 0.6);
    const scene = this.app.scene;
    scene.fogColor.set(fog[0], fog[1], fog[2]);
    scene.fogStart = Math.max(18, this.fogEndBase * (0.08 - this.wet * 0.02));
    scene.fogEnd = this.fogEndBase * (1 - this.wet * 0.24 - this.overcast * 0.1);
    if (this.sky && this.sky.sunMat) {
      // Clear colour: slightly deeper than horizon fog
      const clear = mix3([fog[0] * 0.55, fog[1] * 0.62, fog[2] * 0.9], fog, 0.55);
      scene.fogColor.set(fog[0], fog[1], fog[2]);
      this._skyColor = clear;
      const cam = this.app.root.findByName('camera');
      if (cam && cam.camera) cam.camera.clearColor = new pc.Color(clear[0], clear[1], clear[2]);
    }

    // Ambient + lights
    let amb = mix3(NIGHT_AMB, DAY_AMB, day);
    if (warm > 0) amb = mix3(amb, [0.5, 0.36, 0.3], warm * 0.35 * day);
    amb = mix3(amb, [amb[0] * 1.05, amb[1] * 1.05, amb[2] * 1.08], this.overcast * 0.4);
    scene.ambientLight.set(amb[0], amb[1], amb[2]);

    if (this.sunLight) {
      const c = mix3([1, 0.95, 0.84], [1, 0.57, 0.32], warm);
      this.sunLight.light.color.set(c[0], c[1], c[2]);
      this.sunLight.light.intensity = day * (2.15 - this.overcast * 0.75) * (1 - this.wet * 0.25);
      this.sunLight.setPosition(px + sx * 160, py + 24 + sy * 160, pz + sz * 160);
      this.sunLight.lookAt(px, py + 2, pz);
    }
    if (this.moonLight) {
      const md = this._moonDir;
      this.moonLight.light.intensity = night * 0.42 * (1 - this.overcast * 0.65);
      this.moonLight.setPosition(px + md.x * 160, py + 20 + md.y * 160, pz + md.z * 160);
      this.moonLight.lookAt(px, py + 2, pz);
    }

    // Emissive materials: street lamps and windows come alive at dusk/night.
    const m = this.mats;
    const litAmt = Math.max(night, warm * 0.25);
    if (m.lit) m.lit.emissiveIntensity = 0.055 + litAmt * 1.25;
    if (m.glow) {
      m.glow.emissiveIntensity = 0.05 + litAmt * 2.15;
      m.glow.opacity = 0.06 + litAmt * 0.8;
    }

    // Sun / moon billboards
    const sky = this.sky;
    if (sky) {
      const cam = this.app.root.findByName('camera');
      let cx = px, cy = py + 6, cz = pz;
      if (cam) { const cp = cam.getPosition(); cx = cp.x; cy = cp.y; cz = cp.z; }
      const yawDeg = (camYaw + Math.PI) / RAD;
      sky.sunE.setPosition(cx + sx * 720, cy + sy * 720, cz + sz * 720);
      sky.sunE.setEulerAngles(0, yawDeg, 0);
      sky.sunE.enabled = sy > -0.06 && this.overcast < 0.88;
      sky.sunMat.opacity = Math.max(0, (0.95 - this.overcast * 0.8)) * smoothstep(-0.06, 0.06, sy);
      const md = this._moonDir;
      sky.moonE.setPosition(cx + md.x * 720, cy + md.y * 720, cz + md.z * 720);
      sky.moonE.setEulerAngles(0, yawDeg, 0);
      sky.moonE.enabled = night > 0.18 && this.overcast < 0.8;
      sky.moonMat.opacity = night * 0.85 * (1 - this.overcast * 0.7);
      sky.cloudMat.opacity = 0.8 * (1 - this.overcast * 0.15);
      const tint = 0.82 - night * 0.68;
      sky.cloudMat.emissive.set(tint * 0.96, tint * 0.97, tint * 1.02);
      // Clouds drift and stay around the player
      for (const cl of sky.clouds) {
        let ox = cl.x + this.elapsed * 2.2;
        const span = 900;
        ox = ((ox + span / 2) % span + span) % span - span / 2;
        cl.e.setPosition(px + ox, cl.y, pz + cl.z);
      }
    }

    // Rain follows the camera focus
    if (this.rain) {
      this.rain.entity.enabled = this.wet > 0.04;
      if (this.wet > 0.04) {
        this.rain.entity.setPosition(px, py + 2 - ((this.elapsed * 17) % 16), pz);
        this.rain.material.opacity = 0.44 * Math.min(1, this.wet * 1.4);
      }
    }
  }

  get info() {
    const night = this.nightFactor > 0.55;
    let text = 'Saaf mausam', icon = night ? '🌙' : '☀';
    if (this.weather === 'rain') { text = 'Baarish'; icon = '🌧'; }
    else if (this.weather === 'cloudy') { text = 'Baadal'; icon = '☁'; }
    return { time: this.currentHour(), weather: this.weather, weatherText: text, icon, night };
  }
}
