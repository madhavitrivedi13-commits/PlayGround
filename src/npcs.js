// Ambient life and combat: pedestrians, cows, city traffic and mission goons.
import { pc } from './pc.js';
import { createHuman, createCow, createVehicleEntity, HUMAN_PALETTES, makePedPalettes, RAD2DEG } from './models.js';
import { VEHICLE_SPECS } from './vehiclemodels.js';
import { ROAD_STRIPS, groundYAt, clampToWorld, distToRoad } from './geo.js';
import { addCash } from './util.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function angleDelta(target, cur) {
  let d = (target - cur) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

const TRAFFIC_TYPES = [
  ['hatchback', '#d94f3d'], ['auto', '#f2c11c'], ['taxi', '#e6d4a4'], ['bike', '#2b6cb0'],
  ['van', '#e8e9ea'], ['hatchback', '#3f7cac'], ['auto', '#2a9d8f'], ['suv', '#2e3238'],
];

const CITY_STRIPS = ROAD_STRIPS.filter(s => s.kind === 'city');

export class Npcs {
  constructor(game) {
    this.game = game;
    this.rng = (() => { let s = 20260323; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; })();
    this.pedCount = 9;
    this.trafficCount = 6;
    this.peds = [];
    this.traffic = [];
    this.goons = [];
    this.goonGroup = null;
    // Cached human meshes are shared and freed by PlayCanvas when the last MeshInstance
    // is destroyed, so mission goons are pooled (hidden, never destroyed) instead of
    // being destroyed and respawned from the cache.
    this.goonPool = new Map();
    this.playerHitCD = 0;
    this.pedRespawnT = 0;
    this._buildPeds();
    this._buildTraffic();
    this._buildCows();
  }

  // ------------------------------------------------------------------ peds
  _buildPeds() {
    const g = this.game;
    const pals = makePedPalettes();
    for (let i = 0; i < 14; i++) {
      const pal = pals[i % pals.length];
      const human = createHuman(g.app, g.gd, g.mats, g.cache, pal, { key: 'ped' + (i % pals.length), articulated: false });
      g.app.root.addChild(human.root);
      const ped = {
        human, root: human.root, pal,
        x: 0, z: 0, y: 0, yaw: this.rng() * Math.PI * 2,
        tx: 0, tz: 0, speed: 1.25, state: 'idle', timer: 0, phase: this.rng() * 6,
        active: false, spawnCD: 0,
      };
      this.peds.push(ped);
    }
  }

  _placePed(ped, focus, initial = false) {
    const g = this.game;
    for (let attempt = 0; attempt < 24; attempt++) {
      const ang = this.rng() * Math.PI * 2;
      const r = initial ? 18 + this.rng() * 40 : 45 + this.rng() * 28;
      const x = focus.x + Math.sin(ang) * r;
      const z = focus.z + Math.cos(ang) * r;
      if (Math.abs(x) > 4900 || Math.abs(z) > 4900) continue;
      if (!g.world.chunks.size) continue;
      // prefer pavements / road verges over the middle of fields
      const dr = distToRoad(x, z);
      if (dr > 45) continue;
      if (!g.world.circleFree(x, z, 0.45)) continue;
      ped.x = x; ped.z = z; ped.y = groundYAt(x, z);
      ped.yaw = this.rng() * Math.PI * 2;
      ped.state = 'idle'; ped.timer = this.rng() * 2;
      ped.active = true; ped.root.enabled = true;
      ped.root.setPosition(ped.x, ped.y, ped.z);
      return true;
    }
    // fallback: drop near focus regardless of preference
    const ang = this.rng() * Math.PI * 2, r = 22 + this.rng() * 10;
    ped.x = focus.x + Math.sin(ang) * r; ped.z = focus.z + Math.cos(ang) * r;
    ped.y = groundYAt(ped.x, ped.z);
    ped.active = true; ped.root.enabled = true;
    ped.root.setPosition(ped.x, ped.y, ped.z);
    return false;
  }

  _pickPedTarget(ped, focus) {
    for (let k = 0; k < 6; k++) {
      const ang = this.rng() * Math.PI * 2;
      const r = 6 + this.rng() * 20;
      const tx = ped.x + Math.sin(ang) * r, tz = ped.z + Math.cos(ang) * r;
      if (Math.abs(tx) > 4900 || Math.abs(tz) > 4900) continue;
      // keep pedestrians from wandering far from the focus chunk area
      if (Math.hypot(tx - focus.x, tz - focus.z) > 95) continue;
      if (!this.game.world.circleFree(tx, tz, 0.45)) continue;
      if (distToRoad(tx, tz) > 40) continue;
      ped.tx = tx; ped.tz = tz;
      return true;
    }
    const ang = this.rng() * Math.PI * 2;
    ped.tx = ped.x + Math.sin(ang) * 8; ped.tz = ped.z + Math.cos(ang) * 8;
    return false;
  }

  _updatePeds(dt, focus) {
    const g = this.game;
    for (let i = 0; i < this.peds.length; i++) {
      const ped = this.peds[i];
      if (i >= this.pedCount) {
        if (ped.active) { ped.active = false; ped.root.enabled = false; }
        continue;
      }
      if (!ped.active) {
        ped.spawnCD -= dt;
        if (ped.spawnCD <= 0) this._placePed(ped, focus, true);
        continue;
      }
      const distF = Math.hypot(ped.x - focus.x, ped.z - focus.z);
      if (distF > 115) {
        ped.active = false; ped.root.enabled = false; ped.spawnCD = 0.5 + this.rng() * 1.5;
        continue;
      }
      let moved = 0;
      if (ped.state === 'flee') {
        ped.timer -= dt;
        const dx = ped.x - g.player.x, dz = ped.z - g.player.z;
        const d = Math.hypot(dx, dz) || 1;
        const sp = 4.3;
        const nx = ped.x + dx / d * sp * dt, nz = ped.z + dz / d * sp * dt;
        const distFlee = Math.hypot(g.player.x - ped.tx, g.player.z - ped.tz);
        if (distFlee < 9 || Math.hypot(ped.tx - ped.x, ped.tz - ped.z) < 1.2) {
          ped.tx = clamp(ped.x + dx / d * 22, -4950, 4950);
          ped.tz = clamp(ped.z + dz / d * 22, -4950, 4950);
        }
        if (g.world.circleFree(nx, nz, 0.4)) {
          ped.x = nx; ped.z = nz; moved = sp;
          ped.yaw = Math.atan2(dx, dz);
        } else {
          ped.tx = ped.x - dz / d * 8; ped.tz = ped.z + dx / d * 8;
        }
        if (ped.timer <= 0) { ped.state = 'idle'; ped.timer = 1 + this.rng() * 2; }
      } else if (ped.state === 'idle') {
        ped.timer -= dt;
        if (ped.timer <= 0) {
          if (this._pickPedTarget(ped, focus)) ped.state = 'walk';
          else ped.timer = 0.8 + this.rng() * 1.5;
        }
      } else if (ped.state === 'walk') {
        const dx = ped.tx - ped.x, dz = ped.tz - ped.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.5) {
          ped.state = 'idle'; ped.timer = 1 + this.rng() * 3.2;
        } else {
          const nx = ped.x + dx / d * ped.speed * dt, nz = ped.z + dz / d * ped.speed * dt;
          if (g.world.circleFree(nx, nz, 0.4)) {
            ped.x = nx; ped.z = nz; moved = ped.speed;
            const tyaw = Math.atan2(dx, dz);
            ped.yaw += angleDelta(tyaw, ped.yaw) * Math.min(1, dt * 7);
          } else {
            ped.state = 'idle'; ped.timer = 0.4 + this.rng() * 0.7;
          }
        }
      }
      const gy = groundYAt(ped.x, ped.z);
      ped.y += (gy - ped.y) * Math.min(1, dt * 12);
      if (moved > 0) ped.phase += dt * (ped.state === 'flee' ? 12 : 7.5);
      const bob = moved > 0 ? Math.abs(Math.sin(ped.phase)) * (ped.state === 'flee' ? 0.07 : 0.035) : 0;
      ped.root.setPosition(ped.x, ped.y + bob, ped.z);
      ped.root.setEulerAngles(0, ped.yaw * RAD2DEG, 0);
    }
  }

  // ---------------------------------------------------------------- traffic
  _buildTraffic() {
    const g = this.game;
    for (let i = 0; i < 8; i++) {
      const [type, color] = TRAFFIC_TYPES[i % TRAFFIC_TYPES.length];
      const ent = createVehicleEntity(g.app, g.gd, g.mats, g.cache, type, color, {});
      g.app.root.addChild(ent.root);
      const spec = VEHICLE_SPECS[type];
      const car = {
        ent, root: ent.root, type, spec, radius: spec.radius * 0.85,
        strip: null, dir: 1, along: 0, x: 0, z: 0, y: 0, yaw: 0,
        speed: 0, cruise: 7 + this.rng() * 4, active: false, blockT: 0, honkCD: 0, movePhase: 0,
      };
      if (type === 'bike') car.cruise += 3;
      if (type === 'auto') car.cruise -= 1.5;
      ent.root.enabled = false;
      this.traffic.push(car);
    }
  }

  _placeTraffic(car, focus, avoid = true) {
    for (let attempt = 0; attempt < 12; attempt++) {
      const s = CITY_STRIPS[Math.floor(this.rng() * CITY_STRIPS.length)];
      const dir = this.rng() < 0.5 ? 1 : -1;
      const along = s.a + 15 + this.rng() * (s.b - s.a - 30);
      const lane = Math.min(2.7, s.half * 0.36);
      let x, z, yaw;
      if (s.axis === 'x') {
        x = along; z = s.c + (dir > 0 ? -lane : lane); yaw = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        z = along; x = s.c + (dir > 0 ? lane : -lane); yaw = dir > 0 ? 0 : Math.PI;
      }
      if (avoid && Math.hypot(x - focus.x, z - focus.z) < 42) continue;
      if (!this.game.world.circleFree(x, z, car.radius)) continue;
      car.strip = s; car.dir = dir; car.along = along;
      car.x = x; car.z = z; car.y = groundYAt(x, z); car.yaw = yaw;
      car.speed = car.cruise * 0.7;
      car.blockT = 0; car.honkCD = 0;
      car.active = true; car.root.enabled = true;
      car.root.setPosition(car.x, car.y, car.z);
      car.root.setEulerAngles(0, car.yaw * RAD2DEG, 0);
      return;
    }
    car.active = false; car.root.enabled = false;
  }

  _updateTraffic(dt, focus, activeVehicle) {
    const g = this.game;
    const night = g.env.nightFactor > 0.32 || g.env.wet > 0.5;
    for (let i = 0; i < this.traffic.length; i++) {
      const car = this.traffic[i];
      if (i >= this.trafficCount) {
        if (car.active) { car.active = false; car.root.enabled = false; }
        continue;
      }
      if (!car.active) {
        this._placeTraffic(car, focus, true);
        continue;
      }
      const s = car.strip;
      if (!s) { this._placeTraffic(car, focus, true); continue; }
      car.cruise = clamp(car.cruise, 5.5, 13);
      car.honkCD = Math.max(0, car.honkCD - dt);
      let targetSpeed = car.cruise;
      if (car.blockT > 0) { car.blockT -= dt; targetSpeed = 0; }

      const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
      const rx = Math.cos(car.yaw), rz = -Math.sin(car.yaw);
      const checkBlocker = (bx, bz, range, latMax) => {
        const ex = bx - car.x, ez = bz - car.z;
        const ahead = ex * fx + ez * fz;
        const lat = Math.abs(ex * rx + ez * rz);
        return ahead > 0.5 && ahead < range && lat < latMax;
      };
      const px = activeVehicle ? activeVehicle.x : g.player.x;
      const pz = activeVehicle ? activeVehicle.z : g.player.z;
      let blockedByPlayer = false;
      if (checkBlocker(px, pz, 7.5 + car.spec.length * 0.5, 2.6)) {
        targetSpeed = 0; blockedByPlayer = true;
        if (car.honkCD <= 0) { g.audio.horn(430); car.honkCD = 2.8 + this.rng() * 2; }
      }
      // keep distance from traffic ahead on the same road
      for (const other of this.traffic) {
        if (other === car || !other.active || other.strip !== s || other.dir !== car.dir) continue;
        const gap = (other.along - car.along) * car.dir;
        if (gap > 0 && gap < 6.5 + car.spec.length * 0.5) { targetSpeed = Math.min(targetSpeed, Math.max(0, (gap - 4) * 1.5)); }
      }
      const dv = targetSpeed - car.speed;
      const accel = dv > 0 ? 6.5 : 16;
      car.speed += clamp(dv, -accel * dt, accel * dt);
      if (car.speed < 0.02) car.speed = 0;
      car.along += car.dir * car.speed * dt;
      if (car.along > s.b - 4 || car.along < s.a + 4) {
        this._placeTraffic(car, focus, true);
        continue;
      }
      const lane = Math.min(2.7, s.half * 0.36);
      if (s.axis === 'x') {
        car.x = car.along; car.z = s.c + (car.dir > 0 ? -lane : lane); car.yaw = car.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        car.z = car.along; car.x = s.c + (car.dir > 0 ? lane : -lane); car.yaw = car.dir > 0 ? 0 : Math.PI;
      }
      car.y = groundYAt(car.x, car.z);
      car.root.setPosition(car.x, car.y, car.z);
      car.root.setEulerAngles(0, car.yaw * RAD2DEG, 0);
      car.ent.beams.enabled = night;
      if (blockedByPlayer && car.speed === 0) car.blockT = 0;
    }
  }

  // ------------------------------------------------------------------- cows
  _buildCows() {
    const g = this.game;
    const spots = [[-503, 148, 0.6], [-533, 151, 2.2], [-808, 137, 1.1], [-812, 143, 3.4]];
    for (const [x, z, yaw] of spots) {
      const cow = createCow(g.app, g.gd, g.mats, g.cache, '#e8e2d6', '#7a5a3c');
      cow.setPosition(x, groundYAt(x, z), z);
      cow.setEulerAngles(0, yaw * RAD2DEG, 0);
    }
  }

  // ------------------------------------------------------------------ goons
  spawnGoons(specs, onCleared) {
    this.clearGoons();
    const g = this.game;
    const group = { goons: [], onCleared, cleared: false, checkT: 0 };
    for (const sp of specs) {
      const palKey = sp.pal || 'goonA';
      const pal = HUMAN_PALETTES[palKey] || HUMAN_PALETTES.goonA;
      const key = 'goon:' + palKey;
      let human = null;
      const pool = this.goonPool.get(key);
      if (pool && pool.length) {
        human = pool.pop();
        human.root.enabled = true;
        human.root.setLocalScale(1, 1, 1);
        human.root.setPosition(0, -60, 0);
      } else {
        human = createHuman(g.app, g.gd, g.mats, g.cache, pal, { key, articulated: false });
        g.app.root.addChild(human.root);
      }
      const goon = {
        human, root: human.root, pal: palKey, key,
        homeX: sp.x, homeZ: sp.z, x: sp.x, z: sp.z, y: groundYAt(sp.x, sp.z), yaw: 0,
        hp: sp.hp || 50, maxHp: sp.hp || 50, dead: false, deadT: 0,
        cd: 0.6 + this.rng() * 0.6, speed: sp.speed || 3.7, phase: this.rng() * 6,
        radius: 0.36, hitT: 0,
      };
      goon.root.setPosition(goon.x, goon.y, goon.z);
      goon.root.setEulerAngles(0, 0, 0);
      group.goons.push(goon);
      this.goons.push(goon);
    }
    this.goonGroup = group;
    return group;
  }

  clearGoons() {
    for (const goon of this.goons) {
      if (!goon.human) continue;
      goon.root.enabled = false;
      goon.root.setLocalScale(1, 1, 1);
      goon.root.setPosition(0, -60, 0);
      const key = goon.key || ('goon:' + (goon.pal || 'goonA'));
      let arr = this.goonPool.get(key);
      if (!arr) { arr = []; this.goonPool.set(key, arr); }
      if (!arr.includes(goon.human)) arr.push(goon.human);
    }
    this.goons = [];
    this.goonGroup = null;
  }

  aliveGoons() { return this.goons.filter(g => !g.dead); }

  _updateGoons(dt, focus) {
    const g = this.game;
    const group = this.goonGroup;
    if (!group) return;
    const p = g.player;
    let alive = 0;
    for (const goon of group.goons) {
      if (goon.dead) {
        goon.deadT += dt;
        continue;
      }
      alive++;
      goon.hitT = Math.max(0, goon.hitT - dt);
      goon.cd = Math.max(0, goon.cd - dt);
      const dx = p.x - goon.x, dz = p.z - goon.z;
      const dist = Math.hypot(dx, dz);
      let moved = 0;
      if (!p.dead && !p.inVehicle && dist < 75) {
        const tyaw = Math.atan2(dx, dz);
        goon.yaw += angleDelta(tyaw, goon.yaw) * Math.min(1, dt * 8);
        if (dist > 1.55) {
          const sp = goon.speed * (dist > 6 ? 1.0 : 0.8);
          const nx = goon.x + dx / dist * sp * dt, nz = goon.z + dz / dist * sp * dt;
          const pos = { x: nx, z: nz };
          g.world.resolveCircle(pos, goon.radius, 1);
          // avoid clumping: keep a minimum separation from other goons
          for (const other of group.goons) {
            if (other === goon || other.dead) continue;
            const ox = pos.x - other.x, oz = pos.z - other.z;
            const od = Math.hypot(ox, oz);
            if (od < 1.0 && od > 1e-4) { pos.x += ox / od * (1.0 - od) * 0.5; pos.z += oz / od * (1.0 - od) * 0.5; }
          }
          const [qx, qz] = clampToWorld(pos.x, pos.z);
          moved = Math.hypot(qx - goon.x, qz - goon.z);
          goon.x = qx; goon.z = qz;
        } else if (goon.cd <= 0) {
          goon.cd = 1.15 + this.rng() * 0.35;
          g.audio.hit();
          g.addShake(0.22);
          p.damage(8 + Math.floor(this.rng() * 4));
        }
      } else {
        // idle: face the player if nearby
        if (dist < 40) {
          const tyaw = Math.atan2(dx, dz);
          goon.yaw += angleDelta(tyaw, goon.yaw) * Math.min(1, dt * 4);
        }
      }
      const gy = groundYAt(goon.x, goon.z);
      goon.y += (gy - goon.y) * Math.min(1, dt * 12);
      if (moved > 0.001) goon.phase += dt * 11;
      const bob = moved > 0.001 ? Math.abs(Math.sin(goon.phase)) * 0.055 : 0;
      const scalePulse = 1 + Math.max(0, goon.hitT) * 0.12;
      goon.root.setPosition(goon.x, goon.y + bob, goon.z);
      goon.root.setEulerAngles(0, goon.yaw * RAD2DEG, 0);
      goon.root.setLocalScale(scalePulse, scalePulse, scalePulse);
    }
    if (alive === 0 && !group.cleared) {
      group.cleared = true;
      group.checkT = 0.7;
    }
    if (group.cleared) {
      group.checkT -= dt;
      if (group.checkT <= 0) {
        const cb = group.onCleared;
        group.onCleared = null;
        if (cb) cb();
      }
    }
  }

  // Player melee: fan-shaped punch in front of the player.
  handlePlayerAttack(player) {
    const g = this.game;
    const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
    const px = player.x + fx * 0.7, pz = player.z + fz * 0.7;
    let hitGoon = false;
    for (const goon of this.goons) {
      if (goon.dead) continue;
      const dx = goon.x - px, dz = goon.z - pz;
      const d = Math.hypot(dx, dz);
      if (d > 2.3) continue;
      const dot = d > 1e-4 ? (dx * fx + dz * fz) / d : 1;
      if (dot < -0.25) continue;
      hitGoon = true;
      goon.hp -= 25;
      goon.hitT = 0.25;
      g.audio.hit();
      g.addShake(0.16);
      // knockback
      const kb = d > 1e-4 ? 0.75 / Math.max(0.4, d) : 0.75;
      const pos = { x: goon.x + dx * kb, z: goon.z + dz * kb };
      g.world.resolveCircle(pos, goon.radius, 1);
      goon.x = pos.x; goon.z = pos.z;
      if (goon.hp <= 0) this._killGoon(goon);
    }
    if (hitGoon) return;

    // Otherwise try pedestrians.
    for (const ped of this.peds) {
      if (!ped.active || ped.state === 'flee') continue;
      const dx = ped.x - px, dz = ped.z - pz;
      const d = Math.hypot(dx, dz);
      if (d > 2.1) continue;
      const dot = d > 1e-4 ? (dx * fx + dz * fz) / d : 1;
      if (dot < 0.0) continue;
      ped.state = 'flee'; ped.timer = 4.5 + this.rng() * 1.5;
      ped.tx = ped.x + dx * 2; ped.tz = ped.z + dz * 2;
      g.audio.hit();
      if (this.rng() < 0.35) {
        const found = 10 + Math.floor(this.rng() * 40);
        addCash(g, found);
        g.ui.toast(`भागते हुए गिरे ₹${found}`, 'LOOSE CASH PICKED UP');
      } else {
        g.ui.toast('ओए! क्या कर रहे हो?', 'PEDESTRIAN FLEES');
      }
      break;
    }
  }

  _killGoon(goon) {
    goon.dead = true; goon.deadT = 0; goon.hp = 0;
    goon.x = clamp(goon.x, -4950, 4950);
    goon.root.setLocalScale(1, 1, 1);
    goon.root.setPosition(goon.x, groundYAt(goon.x, goon.z) + 0.22, goon.z);
    goon.root.setEulerAngles(88, goon.yaw * RAD2DEG, 0);
  }

  // ------------------------------------------------------------- collisions
  resolveVehicleAndPlayer(activeVehicle, dt) {
    const g = this.game;
    const p = g.player;
    this.playerHitCD = Math.max(0, this.playerHitCD - dt);
    if (activeVehicle) {
      for (const car of this.traffic) {
        if (!car.active) continue;
        const rr = car.radius + activeVehicle.radius + 0.15;
        const dx = activeVehicle.x - car.x, dz = activeVehicle.z - car.z;
        const d = Math.hypot(dx, dz);
        if (d >= rr || d < 1e-4) continue;
        const push = rr - d;
        activeVehicle.x += dx / d * push; activeVehicle.z += dz / d * push;
        const impact = Math.abs(activeVehicle.speed) + car.speed * 0.4;
        activeVehicle.speed *= 0.5;
        car.speed = 0; car.blockT = 1.4;
        if (impact > 5 && g.vehicles.crashCD <= 0) {
          g.vehicles.crashCD = 0.7;
          g.audio.crash();
          g.addShake(Math.min(0.6, 0.15 + impact * 0.02));
          p.damage(clamp((impact - 4) * 0.5, 0, 12));
        }
      }
    } else if (!p.inVehicle) {
      // Traffic bumps the walking player.
      for (const car of this.traffic) {
        if (!car.active) continue;
        const rr = car.spec.radius * 0.72 + 0.38;
        const dx = p.x - car.x, dz = p.z - car.z;
        const d = Math.hypot(dx, dz);
        if (d >= rr) continue;
        if (d > 1e-4) { p.x = car.x + dx / d * rr; p.z = car.z + dz / d * rr; }
        if (car.speed > 3 && this.playerHitCD <= 0) {
          this.playerHitCD = 1.1;
          g.audio.crash();
          g.addShake(0.35);
          p.damage(9);
        }
      }
    }
  }

  // ------------------------------------------------------------------ frame
  configure(quality) {
    if (quality === 'low') { this.pedCount = 6; this.trafficCount = 4; }
    else if (quality === 'high') { this.pedCount = 14; this.trafficCount = 8; }
    else { this.pedCount = 9; this.trafficCount = 6; }
  }

  resetAmbient() {
    this.clearGoons();
    for (const ped of this.peds) {
      ped.active = false; ped.root.enabled = false; ped.spawnCD = this.rng() * 0.8;
    }
    for (const car of this.traffic) {
      car.active = false; car.root.enabled = false;
    }
  }

  update(dt, focus, activeVehicle) {
    this._updatePeds(dt, focus);
    this._updateTraffic(dt, focus, activeVehicle);
    this._updateGoons(dt, focus);
    this.resolveVehicleAndPlayer(activeVehicle, dt);
  }
}
