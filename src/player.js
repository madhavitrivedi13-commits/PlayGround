// Third-person player controller: movement, jumping, melee, health and vehicle state.
import { createHuman, HUMAN_PALETTES, RAD2DEG } from './models.js';
import { groundYAt, clampToWorld, SPAWN } from './geo.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function angleDelta(target, cur) {
  let d = (target - cur) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export class Player {
  constructor(game) {
    this.game = game;
    this.human = createHuman(game.app, game.gd, game.mats, game.cache, HUMAN_PALETTES.player, { articulated: true, key: 'hero' });
    game.app.root.addChild(this.human.root);
    this.root = this.human.root;
    this.x = SPAWN.x; this.z = SPAWN.z; this.yaw = SPAWN.yaw;
    this.y = groundYAt(this.x, this.z);
    this.vx = 0; this.vz = 0; this.vy = 0; this.speed = 0;
    this.grounded = true;
    this.maxHealth = 100; this.health = 100; this.cash = 2500;
    this.attackT = -1; this.attackCD = 0;
    this.inVehicle = null;
    this.hurtFlash = 0;
    this.dead = false;
    this.sync();
  }

  sync() {
    this.root.setPosition(this.x, this.y, this.z);
    this.root.setEulerAngles(0, this.yaw * RAD2DEG, 0);
  }

  setVehicle(v) {
    this.inVehicle = v;
    this.root.enabled = !v;
    if (v) { this.vx = 0; this.vz = 0; this.vy = 0; this.attackT = -1; }
  }

  teleport(x, z, yaw = this.yaw) {
    const [cx, cz] = clampToWorld(x, z);
    this.x = cx; this.z = cz; this.yaw = yaw;
    this.y = groundYAt(cx, cz);
    this.vx = 0; this.vz = 0; this.vy = 0; this.speed = 0;
    this.grounded = true;
    this.sync();
  }

  revive(x = SPAWN.x, z = SPAWN.z) {
    this.dead = false; this.health = this.maxHealth;
    this.teleport(x, z, SPAWN.yaw);
  }

  damage(amount) {
    if (this.dead || this.game.godMode) return;
    this.health = Math.max(0, this.health - amount);
    this.hurtFlash = 0.6;
    this.game.audio.hurt();
    if (this.health <= 0) {
      this.dead = true;
      this.game.onPlayerDown();
    }
  }

  heal(amount) {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }

  update(dt, input, camYaw, controls) {
    this.attackCD = Math.max(0, this.attackCD - dt);
    this.hurtFlash = Math.max(0, this.hurtFlash - dt * 2.2);
    if (this.inVehicle) {
      this.speed = 0;
      return;
    }
    if (this.dead) {
      if (this.human.articulated) this.human.pose(dt, 0, false, -1, false);
      return;
    }
    let ix = 0, iy = 0, joyMag = 0;
    if (controls) {
      const s = input.sample();
      ix = s.x; iy = s.y; joyMag = s.joyMag;
    }
    // Camera relative directions. Forward = (sin yaw, cos yaw), right = (-cos yaw, sin yaw).
    const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
    const rx = -Math.cos(camYaw), rz = Math.sin(camYaw);
    let wx = fx * iy + rx * ix;
    let wz = fz * iy + rz * ix;
    const wl = Math.hypot(wx, wz);
    if (wl > 1) { wx /= wl; wz /= wl; }

    const wantMove = controls && wl > 0.08;
    const sprint = wantMove && (input.isHeld('sprint') || joyMag > 0.92);
    const maxSpeed = sprint ? 7.4 : 4.4;
    const k = Math.min(1, dt * 12);
    this.vx += (wx * maxSpeed - this.vx) * k;
    this.vz += (wz * maxSpeed - this.vz) * k;
    if (!wantMove) {
      const fr = Math.max(0, 1 - dt * 11);
      this.vx *= fr; this.vz *= fr;
    }

    if (controls) {
      if (input.consume('jump') && this.grounded) {
        this.vy = 6.2; this.grounded = false;
      }
      if (input.consume('attack') && this.attackCD <= 0) {
        this.attackCD = 0.48; this.attackT = 0;
        this.game.audio.punch();
        this.game.onPlayerAttack();
      }
    }

    const pos = { x: this.x + this.vx * dt, z: this.z + this.vz * dt };
    const beforeX = pos.x, beforeZ = pos.z;
    this.game.world.resolveCircle(pos, 0.36, 2);
    const blocked = Math.abs(pos.x - beforeX) + Math.abs(pos.z - beforeZ) > 0.002;
    if (blocked) {
      // dampen velocity into obstacles
      this.vx *= 0.72; this.vz *= 0.72;
    }
    const [cx, cz] = clampToWorld(pos.x, pos.z);
    this.x = cx; this.z = cz;
    this.speed = Math.hypot(this.vx, this.vz);

    if (this.speed > 0.4) {
      const targetYaw = Math.atan2(this.vx, this.vz);
      const diff = angleDelta(targetYaw, this.yaw);
      this.yaw += diff * Math.min(1, dt * 11);
    }

    const floor = groundYAt(this.x, this.z);
    if (this.grounded) {
      this.y = floor; this.vy = 0;
    } else {
      this.vy -= 19.5 * dt;
      this.y += this.vy * dt;
      if (this.y <= floor) { this.y = floor; this.vy = 0; this.grounded = true; }
    }

    if (this.attackT >= 0) {
      this.attackT += dt / 0.42;
      if (this.attackT >= 1) this.attackT = -1;
    }
    const moveAmt = this.speed > 0.3 ? Math.min(1.25, this.speed / 4.4) : 0;
    if (this.human.articulated) this.human.pose(dt, moveAmt, sprint, this.attackT, !this.grounded);
    this.sync();
  }
}
