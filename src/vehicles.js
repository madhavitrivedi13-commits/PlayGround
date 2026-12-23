// Player vehicles: parked fleet, enter/exit, arcade driving physics, garage pull-out and persistence.
import { pc } from './pc.js';
import { createVehicleEntity, RAD2DEG } from './models.js';
import { VEHICLE_SPECS } from './vehiclemodels.js';
import { groundYAt, clampToWorld, distToRoad, getDistrictAt } from './geo.js';

const RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function angleDelta(target, cur) {
  let d = (target - cur) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// Garage forecourt is the stretch of pavement north of Sardar Motors (z ~ -34).
const PARK_Z = -33.9;
export const GARAGE_ZONE = { x: -70.5, z: -33.2, r: 4.6 };
export const GARAGE_PICK = { x: -72.5, z: -33.4, yaw: Math.PI / 2 };
export const SARDAR_POS = { x: -101.2, z: -32.9 };

export const FLEET_DEFS = [
  { id: 'jeep', type: 'jeep', color: '#44583a', unlocked: true, slot: { x: -95.6, z: PARK_Z, yaw: Math.PI / 2 } },
  { id: 'bike', type: 'bike', color: '#b3261e', unlocked: true, slot: { x: -91.5, z: PARK_Z + 0.35, yaw: Math.PI / 2 } },
  { id: 'auto', type: 'auto', color: '#f2c11c', unlocked: true, slot: { x: -87.6, z: PARK_Z, yaw: Math.PI / 2 } },
  { id: 'taxi', type: 'taxi', color: '#e8c15a', unlocked: true, slot: { x: -83.1, z: PARK_Z, yaw: Math.PI / 2 } },
  { id: 'coupe', type: 'sports', color: '#14161c', unlocked: false, slot: { x: -78.2, z: PARK_Z, yaw: Math.PI / 2 } },
];

export class Vehicles {
  constructor(game) {
    this.game = game;
    this.list = [];
    this.active = null;
    this.crashCD = 0;
    // Locked/story vehicles are stashed here instead of destroyed so their cached
    // meshes stay valid when the vehicle is unlocked again in a later game.
    this.stash = new Map();
    this.defs = FLEET_DEFS.map(d => ({ ...d, slot: { ...d.slot }, unlocked: d.unlocked }));
    this._build();
  }

  _build() {
    for (const def of this.defs) {
      if (def.unlocked) this._spawn(def);
    }
  }

  _spawn(def) {
    const g = this.game;
    let ent = this.stash.get(def.id);
    if (ent) {
      this.stash.delete(def.id);
      ent.root.enabled = true;
      ent.beams.enabled = false;
      ent.body.setLocalEulerAngles(0, 0, 0);
    } else {
      ent = createVehicleEntity(g.app, g.gd, g.mats, g.cache, def.type, def.color, {});
      g.app.root.addChild(ent.root);
    }
    const spec = VEHICLE_SPECS[def.type];
    const v = {
      def, type: def.type, spec, ent, root: ent.root,
      x: def.slot.x, z: def.slot.z, yaw: def.slot.yaw, y: groundYAt(def.slot.x, def.slot.z),
      speed: 0, steer: 0, driver: null, radius: spec.radius * 0.82, roll: 0,
    };
    ent.root.setPosition(v.x, v.y, v.z);
    ent.root.setEulerAngles(0, v.yaw * RAD2DEG, 0);
    this.list.push(v);
    return v;
  }

  getById(id) { return this.list.find(v => v.def.id === id) || null; }

  unlock(id) {
    const def = this.defs.find(d => d.id === id);
    if (!def || def.unlocked) return null;
    def.unlocked = true;
    const v = this._spawn(def);
    return v;
  }

  // Find the closest vehicle the player can enter. Range is measured from the body edge.
  nearestEnterable(x, z, extra = 2.0) {
    let best = null, bestScore = Infinity;
    for (const v of this.list) {
      if (v.driver) continue;
      const d = Math.hypot(x - v.x, z - v.z);
      const score = d - v.spec.radius;
      if (d < v.spec.radius + extra && score < bestScore) { best = v; bestScore = score; }
    }
    return best;
  }

  enter(v, opts = {}) {
    const g = this.game;
    if (!v || v.driver) return false;
    if (this.active && this.active !== v) this.exit(true);
    const p = g.player;
    v.driver = p;
    this.active = v;
    p.setVehicle(v);
    if (!opts.keepSpeed) v.speed = 0;
    v.steer = 0;
    g.audio.door();
    g.input.setDriveMode(true);
    g.ui.hud.classList.add('mode-drive');
    g.camYaw = v.yaw;
    g.camPitch = 0.24;
    g.lastLookTime = -10;
    return true;
  }

  enterById(id, opts = {}) {
    const v = this.getById(id);
    if (!v) return false;
    return this.enter(v, opts);
  }

  exit(force = false) {
    const g = this.game;
    const v = this.active;
    if (!v) return false;
    const p = g.player;
    // Try left, right, behind, front for a free standing spot.
    const offsets = [
      [-(v.spec.width / 2 + 0.85), 0.2], [v.spec.width / 2 + 0.85, 0.2],
      [0, -(v.spec.length / 2 + 0.9)], [0, v.spec.length / 2 + 0.9],
    ];
    let spot = null;
    const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw);
    for (const [ox, oz] of offsets) {
      const wx = v.x + ox * cy + oz * sy;
      const wz = v.z - ox * sy + oz * cy;
      const [qx, qz] = clampToWorld(wx, wz);
      if (g.world.circleFree(qx, qz, 0.42)) { spot = { x: qx, z: qz }; break; }
    }
    if (!spot) spot = { x: v.x - Math.cos(v.yaw) * (v.spec.width / 2 + 1.0), z: v.z + Math.sin(v.yaw) * (v.spec.width / 2 + 1.0) };
    if (force) {
      for (const other of this.list) {
        if (other === v) continue;
        const rr = other.spec.radius + 0.5;
        const dx = spot.x - other.x, dz = spot.z - other.z;
        const d = Math.hypot(dx, dz);
        if (d < rr && d > 1e-3) { spot.x = other.x + dx / d * rr; spot.z = other.z + dz / d * rr; }
      }
    }
    v.driver = null;
    v.speed = 0; v.steer = 0;
    this.active = null;
    p.setVehicle(null);
    p.teleport(spot.x, spot.z, v.yaw);
    g.audio.door();
    g.input.setDriveMode(false);
    g.ui.hud.classList.remove('mode-drive');
    return true;
  }

  // Garage "take out" button: place the chosen car on the forecourt and put the player behind the wheel.
  pullOut(id) {
    const g = this.game;
    const v = this.getById(id);
    if (!v) return false;
    if (this.active) this.exit(true);
    // Move any other car out of the pick spot first.
    for (const o of this.list) {
      if (o !== v && Math.hypot(o.x - GARAGE_PICK.x, o.z - GARAGE_PICK.z) < 4.5) {
        o.x = o.def.slot.x; o.z = o.def.slot.z; o.yaw = o.def.slot.yaw; o.speed = 0;
        o.y = groundYAt(o.x, o.z);
        o.root.setPosition(o.x, o.y, o.z);
        o.root.setEulerAngles(0, o.yaw * RAD2DEG, 0);
      }
    }
    v.x = GARAGE_PICK.x; v.z = GARAGE_PICK.z; v.yaw = GARAGE_PICK.yaw;
    v.y = groundYAt(v.x, v.z); v.speed = 0; v.steer = 0;
    v.root.setPosition(v.x, v.y, v.z);
    v.root.setEulerAngles(0, v.yaw * RAD2DEG, 0);
    this.enter(v);
    return true;
  }

  // Restore the starting fleet for a fresh game: relock story cars, remove them and repark the rest.
  resetAll() {
    if (this.active) this.exit(true);
    for (const def of this.defs) {
      const base = FLEET_DEFS.find(d => d.id === def.id);
      def.unlocked = !!(base && base.unlocked);
    }
    for (let i = this.list.length - 1; i >= 0; i--) {
      const v = this.list[i];
      const base = FLEET_DEFS.find(d => d.id === v.def.id);
      if (!base || !base.unlocked) {
        v.driver = null; v.speed = 0; v.steer = 0; v.roll = 0;
        v.ent.body.setLocalEulerAngles(0, 0, 0);
        v.ent.beams.enabled = false;
        v.root.enabled = false;
        this.stash.set(v.def.id, v.ent);
        this.list.splice(i, 1);
      }
    }
    this.resetToSlots(false);
  }

  resetToSlots(exitFirst = true) {
    if (exitFirst && this.active) this.exit(true);
    for (const v of this.list) {
      v.x = v.def.slot.x; v.z = v.def.slot.z; v.yaw = v.def.slot.yaw;
      v.y = groundYAt(v.x, v.z); v.speed = 0; v.steer = 0;
      v.root.setPosition(v.x, v.y, v.z);
      v.root.setEulerAngles(0, v.yaw * RAD2DEG, 0);
      v.ent.body.setLocalEulerAngles(0, 0, 0);
    }
  }

  surfaceLabel(v) {
    const dist = getDistrictAt(v.x, v.z);
    if (dist.zone === 'city' || dist.zone === 'industrial') return 'CITY ROAD';
    const dr = distToRoad(v.x, v.z);
    if (dr > 2.2) return 'OFF ROAD';
    if (dist.zone === 'village') return 'VILLAGE ROAD';
    return 'HIGHWAY';
  }

  update(dt) {
    const g = this.game;
    const p = g.player;
    this.crashCD = Math.max(0, this.crashCD - dt);
    const v = this.active;
    if (v && v.driver) {
      const input = g.input;
      const s = input.sample();
      const spec = v.spec;
      const throttle = s.y;
      const steerIn = s.x;
      const braking = input.isHeld('brake');

      if (input.consume('horn') || input.isHeld('horn')) g.audio.horn(spec.horn);

      const district = getDistrictAt(v.x, v.z);
      const inCity = district.zone === 'city' || district.zone === 'industrial';
      const onRoad = inCity || distToRoad(v.x, v.z) <= 2.0;
      const roadFactor = onRoad ? 1 : 0.56;
      const maxFwd = spec.maxSpeed * roadFactor;
      const maxRev = Math.min(13, spec.maxSpeed * 0.36);

      // Throttle / braking / reverse
      if (!p.dead) {
        if (throttle > 0.06) {
          if (v.speed < -0.4) v.speed += spec.brake * throttle * dt;
          else v.speed += spec.accel * throttle * dt * (onRoad ? 1 : 0.7);
        } else if (throttle < -0.06) {
          if (v.speed > 0.4) v.speed += spec.brake * throttle * dt;
          else v.speed += spec.accel * 0.62 * throttle * dt;
        } else {
          // engine braking / rolling drag
          v.speed *= Math.max(0, 1 - dt * (onRoad ? 0.7 : 1.6));
          if (Math.abs(v.speed) < 0.08) v.speed = 0;
        }
      }
      if (braking) {
        const dec = spec.brake * (p.dead ? 1.6 : 1.15) * dt;
        if (Math.abs(v.speed) <= dec) v.speed = 0;
        else v.speed -= Math.sign(v.speed) * dec;
      }
      if (p.dead) v.speed *= Math.max(0, 1 - dt * 3.0);
      // Speed limits & extra drag
      if (v.speed > maxFwd) v.speed = Math.max(maxFwd, v.speed - spec.brake * dt * 0.8);
      if (v.speed < -maxRev) v.speed = -maxRev;
      if (!onRoad) v.speed *= Math.max(0, 1 - dt * 0.45);

      // Steering (less twitchy at speed)
      v.steer += (clamp(steerIn, -1, 1) - v.steer) * Math.min(1, dt * 7.5);
      const spd01 = clamp(Math.abs(v.speed) / 5.5, 0, 1);
      if (spd01 > 0.01) {
        const highSpeedDamp = 1 - 0.42 * clamp(Math.abs(v.speed) / spec.maxSpeed, 0, 1);
        const rate = v.steer * spec.handling * 0.9 * spd01 * highSpeedDamp * (braking ? 1.25 : 1) * Math.sign(v.speed);
        v.yaw += rate * dt;
        if (v.yaw > Math.PI) v.yaw -= Math.PI * 2;
        else if (v.yaw < -Math.PI) v.yaw += Math.PI * 2;
      }

      // Integrate with sub-steps so thin walls are never tunnelled through.
      const dist = v.speed * dt;
      const steps = Math.max(1, Math.min(5, Math.ceil(Math.abs(dist) / 0.85)));
      const sdt = dt / steps;
      let crashed = 0;
      for (let i = 0; i < steps; i++) {
        const dx = Math.sin(v.yaw) * v.speed * sdt;
        const dz = Math.cos(v.yaw) * v.speed * sdt;
        const intended = Math.hypot(dx, dz);
        if (intended < 1e-5) break;
        const pos = { x: v.x + dx, z: v.z + dz };
        const hit = g.world.resolveCircle(pos, v.radius, 2);
        const [cx, cz] = clampToWorld(pos.x, pos.z);
        const moved = Math.hypot(cx - v.x, cz - v.z);
        v.x = cx; v.z = cz;
        if (hit || moved < intended - 0.002) {
          const ratio = intended > 1e-5 ? moved / intended : 1;
          const impact = Math.abs(v.speed);
          if (ratio < 0.45) {
            // Head-on: bounce back a little
            if (impact > 5 && this.crashCD <= 0) {
              crashed = Math.max(crashed, impact);
              this.crashCD = 0.6;
            }
            v.speed *= -0.16;
            if (Math.abs(v.speed) < 0.5) v.speed = 0;
            break;
          } else {
            // Glancing scrape
            v.speed *= 0.86;
            if (impact > 14 && this.crashCD <= 0) {
              crashed = Math.max(crashed, impact * 0.5);
              this.crashCD = 0.7;
            }
          }
        }
      }
      if (crashed > 0) {
        g.audio.crash();
        g.addShake(Math.min(0.7, 0.12 + crashed * 0.02));
        p.damage(clamp((crashed - 4) * 0.9, 1, 22));
      }

      // Rumble strips / off-road shake
      if (!onRoad && Math.abs(v.speed) > 3) g.addShake(0.05 + Math.abs(v.speed) * 0.004);
    }

    const night = g.env.nightFactor > 0.32 || g.env.wet > 0.5;
    for (const car of this.list) {
      car.y = groundYAt(car.x, car.z);
      car.root.setPosition(car.x, car.y, car.z);
      car.root.setEulerAngles(0, car.yaw * RAD2DEG, 0);
      const driving = car === this.active && car.driver;
      const targetRoll = driving ? -car.steer * clamp(Math.abs(car.speed) / car.spec.maxSpeed, 0, 1) * 3.2 : 0;
      car.roll += (targetRoll - car.roll) * Math.min(1, dt * 8);
      car.ent.body.setLocalEulerAngles(0, 0, car.roll);
      car.ent.beams.enabled = !!driving && night && !g.player.dead;
    }
  }

  // Push the walking player out of parked vehicles. Returns true if the player was hit by a moving car.
  resolvePlayer(onFoot) {
    const p = this.game.player;
    let hitBy = null;
    for (const v of this.list) {
      if (v.driver || !onFoot) continue;
      const r = v.radius + 0.38;
      const dx = p.x - v.x, dz = p.z - v.z;
      const d = Math.hypot(dx, dz);
      if (d < r) {
        if (d > 1e-4) { p.x = v.x + dx / d * r; p.z = v.z + dz / d * r; }
        else { p.x += r; }
        if (Math.abs(v.speed) > 2.5) hitBy = v;
        v.speed *= 0.4;
      }
    }
    return hitBy;
  }

  serialize() {
    return {
      vehicles: this.list.map(v => ({ id: v.def.id, unlocked: v.def.unlocked, x: +v.x.toFixed(2), z: +v.z.toFixed(2), yaw: +v.yaw.toFixed(3) })),
      driving: this.active ? this.active.def.id : null,
    };
  }

  restore(data) {
    if (!data) return;
    const p = this.game.player;
    if (this.active) this.exit(true);
    p.setVehicle(null);
    const saved = new Map((data.vehicles || []).map(v => [v.id, v]));
    // Unlock / spawn anything the save owns.
    for (const def of this.defs) {
      const sv = saved.get(def.id);
      if (sv && sv.unlocked) def.unlocked = true;
      if (def.unlocked && !this.getById(def.id)) this._spawn(def);
    }
    for (const v of this.list) {
      const sv = saved.get(v.def.id);
      if (sv) {
        v.x = sv.x; v.z = sv.z; v.yaw = sv.yaw;
      } else {
        v.x = v.def.slot.x; v.z = v.def.slot.z; v.yaw = v.def.slot.yaw;
      }
      v.speed = 0; v.steer = 0; v.y = groundYAt(v.x, v.z);
      v.root.setPosition(v.x, v.y, v.z);
      v.root.setEulerAngles(0, v.yaw * RAD2DEG, 0);
    }
  }
}
