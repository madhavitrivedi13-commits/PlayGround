import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { clamp, damp, dampAngle, lerp, TAU } from './utils.js';

const SKIN_TONES = ['#8d6247', '#a9795a', '#c19370', '#6f4a36', '#d2a57e'];
const HAIR_STYLES = ['short', 'side', 'bun', 'long'];
const ACCESSORIES = ['none', 'shades', 'cap', 'earring'];

function std(color, roughness = 0.7, metalness = 0.02, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

export class Player {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.position = new THREE.Vector3(-760, 0, 234);
    this.velocity = new THREE.Vector3();
    this.yaw = Math.PI;
    this.targetYaw = Math.PI;
    this.speed = 0;
    this.moveSpeed = 0;
    this.stamina = 100;
    this.health = 100;
    this.inVehicle = null;
    this.jumpY = 0;
    this.vy = 0;
    this.grounded = true;
    this.walkPhase = 0;
    this.idleTime = 0;
    this.action = 'idle';
    this.config = {
      skin: "#a9795a", shirt: '#7d3f2e', jacket: '#2b2a27', pants: '#3a3b3d',
      shoes: '#171718', hair: '#1c1612', style: 'side', accessory: 'none', beard: true
    };
    this.materials = {};
    this.hairParts = {};
    this.accessoryParts = {};
    this.build();
  }

  build() {
    const root = new THREE.Group();
    root.name = 'PranikkTrivedi';
    this.mesh = root;
    this.scene.add(root);

    const skin = std(this.config.skin, 0.58, 0.0);
    const shirt = std(this.config.shirt, 0.86, 0.0);
    const jacket = std(this.config.jacket, 0.82, 0.02);
    const pants = std(this.config.pants, 0.9, 0.0);
    const shoes = std(this.config.shoes, 0.42, 0.05);
    const hair = std(this.config.hair, 0.78, 0.0);
    const beard = std(new THREE.Color(this.config.hair).offsetHSL(0, -0.05, -0.03), 0.92, 0);
    const dark = std('#151516', 0.4, 0.15);
    const metal = std('#b9a98a', 0.32, 0.8);
    this.materials = { skin, shirt, jacket, pants, shoes, hair, beard, dark, metal };

    // pelvis / hips
    this.hips = new THREE.Group();
    this.hips.position.y = 0.95;
    root.add(this.hips);
    const pelvis = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.22, 0.27, 2, 0.04), pants);
    pelvis.position.y = -0.02;
    pelvis.castShadow = true;
    this.hips.add(pelvis);

    // torso
    this.body = new THREE.Group();
    this.body.position.y = 1.02;
    root.add(this.body);
    const chest = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.58, 0.3, 3, 0.06), shirt);
    chest.position.y = 0.34;
    chest.castShadow = true;
    chest.receiveShadow = true;
    this.body.add(chest);
    // open waistcoat panels
    const panelL = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.57, 0.04, 2, 0.015), jacket);
    panelL.position.set(-0.17, 0.34, 0.155); panelL.rotation.y = 0.06; panelL.castShadow = true;
    this.body.add(panelL);
    const panelR = panelL.clone(); panelR.position.x = 0.17; panelR.rotation.y = -0.06; this.body.add(panelR);
    const backPanel = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.54, 0.035, 2, 0.015), jacket);
    backPanel.position.set(0, 0.35, -0.16); this.body.add(backPanel);
    // collar
    const collar = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.08, 0.3, 2, 0.02), jacket);
    collar.position.y = 0.64; this.body.add(collar);
    // belt
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.29), dark);
    belt.position.y = 0.06; this.body.add(belt);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.02), metal);
    buckle.position.set(0, 0.06, 0.16); this.body.add(buckle);
    // shoulder bag strap
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.7, 0.02), std('#6d4e34', 0.8));
    strap.position.set(0.11, 0.34, 0.17); strap.rotation.z = -0.38; this.body.add(strap);
    const satchel = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.19, 0.1, 2, 0.02), std('#5d402b', 0.82));
    satchel.position.set(-0.28, 0.03, 0.06); satchel.rotation.z = 0.06; satchel.castShadow = true; this.body.add(satchel);

    // neck + head
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.12, 12), skin);
    neck.position.y = 0.69; this.body.add(neck);
    this.head = new THREE.Group();
    this.head.position.y = 0.83;
    this.body.add(this.head);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.155, 28, 22), skin);
    skull.scale.set(0.92, 1.11, 0.96); skull.position.y = 0.06; skull.castShadow = true;
    this.head.add(skull);
    const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.12, 22, 16), skin);
    jaw.scale.set(0.9, 0.82, 0.9); jaw.position.set(0, -0.035, 0.02); this.head.add(jaw);
    // ears
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), skin);
      ear.scale.set(0.5, 1, 0.7); ear.position.set(s * 0.145, 0.045, 0.005); this.head.add(ear);
    }
    // eyes (white, iris, brow)
    const eyeWhiteMat = std('#e7e2d8', 0.4);
    const eyeDark = std('#1b1510', 0.3);
    for (const s of [-1, 1]) {
      const white = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), eyeWhiteMat);
      white.scale.set(1, 0.8, 0.45); white.position.set(s * 0.058, 0.085, 0.133); this.head.add(white);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), eyeDark);
      pupil.position.set(s * 0.058, 0.085, 0.15); this.head.add(pupil);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.014, 0.016), hair);
      brow.position.set(s * 0.061, 0.126, 0.14); brow.rotation.z = -s * 0.09; this.head.add(brow);
    }
    // nose
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.065, 8), skin);
    nose.rotation.x = Math.PI / 2.05; nose.position.set(0, 0.038, 0.152); this.head.add(nose);
    // mouth
    const lips = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.013, 0.012), std('#764a3c', 0.7));
    lips.position.set(0, -0.026, 0.137); this.head.add(lips);
    // moustache
    const moustache = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.015, 0.015), hair);
    moustache.position.set(0, 0.004, 0.14); this.head.add(moustache);
    // beard
    this.beardMesh = new THREE.Mesh(new THREE.SphereGeometry(0.128, 20, 14, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.42), beard);
    this.beardMesh.scale.set(0.98, 1.05, 0.98);
    this.beardMesh.position.set(0, -0.027, 0.02);
    this.head.add(this.beardMesh);

    // hair
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.161, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.54), hair);
    hairCap.scale.set(0.96, 1.02, 1.0); hairCap.position.y = 0.082; this.head.add(hairCap);
    this.hairParts.short = new THREE.Group();
    this.hairParts.short.add(hairCap);
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.08), hair);
    side.position.set(0, 0.105, -0.08); side.rotation.x = -0.2; this.hairParts.short.add(side);
    this.head.add(this.hairParts.short);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), hair);
    bun.position.set(0, 0.12, -0.145); this.hairParts.bun = new THREE.Group(); this.hairParts.bun.add(bun); this.head.add(this.hairParts.bun);
    const longHair = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.25, 4, 8), hair);
    longHair.position.set(0, -0.07, -0.12); longHair.rotation.x = 0.1; this.hairParts.long = new THREE.Group(); this.hairParts.long.add(longHair); this.head.add(this.hairParts.long);
    // side style: extra quiff
    const quiff = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), hair);
    quiff.scale.set(1.2, 0.4, 0.9); quiff.position.set(0.03, 0.17, 0.07); quiff.rotation.z = -0.18; this.hairParts.side = new THREE.Group(); this.hairParts.side.add(quiff); this.head.add(this.hairParts.side);
    this.setHairStyle(this.config.style);

    // sunglasses
    const shades = new THREE.Group();
    for (const s of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.042, 0.012), std('#111416', 0.12, 0.3));
      lens.position.set(s * 0.062, 0.083, 0.151); shades.add(lens);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.008, 0.012), dark);
    bridge.position.set(0, 0.086, 0.153); shades.add(bridge);
    this.accessoryParts.shades = shades; this.head.add(shades);
    const cap = new THREE.Group();
    const capDome = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), std('#2a2c2d', 0.85));
    capDome.position.y = 0.105; cap.add(capDome);
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.018, 0.15), std('#242627', 0.8));
    brim.position.set(0, 0.11, 0.13); cap.add(brim); this.accessoryParts.cap = cap; this.head.add(cap);
    const earring = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 12), metal);
    earring.position.set(0.148, 0.02, 0.01); earring.rotation.y = Math.PI / 2; this.accessoryParts.earring = earring; this.head.add(earring);

    // scarf / gamcha
    const scarfMat = std('#b8762e', 0.9);
    this.scarfTail = new THREE.Group();
    const scarf1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.03), scarfMat);
    scarf1.position.set(0, -0.18, 0); this.scarfTail.add(scarf1);
    this.scarfTail.position.set(0.12, 0.66, 0.16); this.body.add(this.scarfTail);
    const scarfLoop = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.027, 6, 16, Math.PI * 1.3), scarfMat);
    scarfLoop.rotation.x = Math.PI / 2; scarfLoop.position.set(0, 0.67, 0.04); scarfLoop.rotation.z = 2.3; this.body.add(scarfLoop);

    // Arms
    this.arms = {};
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.31, 0.56, 0);
      this.body.add(shoulder);
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.2, 4, 10), shirt);
      sleeve.position.y = -0.12; sleeve.castShadow = true; shoulder.add(sleeve);
      const elbow = new THREE.Group();
      elbow.position.y = -0.27; shoulder.add(elbow);
      const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.21, 4, 10), skin);
      forearm.position.y = -0.16; forearm.castShadow = true; elbow.add(forearm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.066, 12, 10), skin);
      hand.scale.set(0.8, 1.05, 0.55); hand.position.y = -0.31; elbow.add(hand);
      // watch
      if (side === 1) {
        const watch = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.025, 12), dark);
        watch.rotation.z = Math.PI / 2; watch.position.y = -0.285; elbow.add(watch);
      }
      this.arms[side] = { shoulder, elbow };
    }

    // Legs
    this.legs = {};
    for (const side of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(side * 0.135, -0.03, 0);
      this.hips.add(hip);
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.3, 4, 10), pants);
      thigh.position.y = -0.19; thigh.castShadow = true; hip.add(thigh);
      const knee = new THREE.Group();
      knee.position.y = -0.4; hip.add(knee);
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.074, 0.3, 4, 10), pants);
      shin.position.y = -0.17; shin.castShadow = true; knee.add(shin);
      const shoe = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.11, 0.29, 2, 0.035), shoes);
      shoe.position.set(0, -0.38, 0.05); shoe.castShadow = true; knee.add(shoe);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.025, 0.3), std('#0b0b0c', 0.9));
      sole.position.set(0, -0.437, 0.05); knee.add(sole);
      this.legs[side] = { hip, knee };
    }

    // soft blob shadow
    const shadowTex = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), shadowTex);
    this.blob.rotation.x = -Math.PI / 2;
    this.blob.position.y = 0.015;
    root.add(this.blob);

    root.position.copy(this.position);
    root.rotation.y = this.yaw;
    this.applyConfig(this.config);
  }

  setHairStyle(style) {
    for (const [k, v] of Object.entries(this.hairParts)) if (v) v.visible = false;
    if (this.hairParts[style]) this.hairParts[style].visible = true;
    if (this.hairParts.short) this.hairParts.short.visible = style !== 'bun' && style !== 'long';
    if (this.hairParts.side) this.hairParts.side.visible = style === 'side';
    if (this.hairParts.bun) this.hairParts.bun.visible = style === 'bun';
    if (this.hairParts.long) this.hairParts.long.visible = style === 'long';
  }

  applyConfig(config) {
    this.config = { ...this.config, ...config };
    const c = this.config;
    this.materials.skin.color.set(c.skin);
    this.materials.shirt.color.set(c.shirt);
    this.materials.jacket.color.set(c.jacket);
    this.materials.pants.color.set(c.pants);
    this.materials.shoes.color.set(c.shoes);
    this.materials.hair.color.set(c.hair);
    this.materials.beard.color.set(new THREE.Color(c.hair).offsetHSL(0, -0.05, -0.04));
    this.beardMesh.visible = !!c.beard;
    this.setHairStyle(c.style || 'side');
    for (const [k, v] of Object.entries(this.accessoryParts)) if (v) v.visible = k === c.accessory;
    if (c.accessory === 'cap') this.hairParts.short.visible = false;
    else this.setHairStyle(c.style || 'side');
    this.blob.visible = !this.inVehicle;
  }

  spawn(x, z, yaw = Math.PI) {
    this.position.set(x, 0, z);
    this.yaw = this.targetYaw = yaw;
    this.velocity.set(0, 0, 0);
    this.jumpY = 0; this.vy = 0; this.grounded = true;
    this.mesh.visible = true;
    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = yaw;
    this.inVehicle = null;
  }

  setVisible(v) { this.mesh.visible = v; }

  update(dt, input, viewYaw, world) {
    if (this.inVehicle) return;
    const forward = new THREE.Vector3(Math.sin(viewYaw), 0, Math.cos(viewYaw));
    const right = new THREE.Vector3(Math.cos(viewYaw), 0, -Math.sin(viewYaw));
    const dir = new THREE.Vector3();
    if (input.forward) dir.add(forward);
    if (input.back) dir.sub(forward);
    if (input.right) dir.add(right);
    if (input.left) dir.sub(right);
    const moving = dir.lengthSq() > 0.001;
    if (moving) dir.normalize();

    const wantsRun = input.run && this.stamina > 1;
    const maxSpeed = wantsRun ? 7.6 : 3.2;
    const accel = moving ? 16 : 22;
    this.moveSpeed = damp(this.moveSpeed, moving ? maxSpeed : 0, accel, dt);
    if (moving) {
      this.velocity.x = dir.x * this.moveSpeed;
      this.velocity.z = dir.z * this.moveSpeed;
      this.targetYaw = Math.atan2(dir.x, dir.z);
    } else {
      this.velocity.x = damp(this.velocity.x, 0, 14, dt);
      this.velocity.z = damp(this.velocity.z, 0, 14, dt);
    }
    this.speed = Math.hypot(this.velocity.x, this.velocity.z);
    let nx = this.position.x + this.velocity.x * dt;
    let nz = this.position.z + this.velocity.z * dt;
    if (world && world.collidePlayer) [nx, nz] = world.collidePlayer(nx, nz, 0.34);
    this.position.x = nx; this.position.z = nz;

    // stamina
    if (wantsRun && moving) this.stamina = clamp(this.stamina - dt * 13, 0, 100);
    else this.stamina = clamp(this.stamina + dt * (moving ? 3.5 : 7.5), 0, 100);

    // jump
    if (input.jump && this.grounded) {
      this.vy = 5.0; this.grounded = false; input.jump = false;
    }
    if (!this.grounded) {
      this.vy -= 14.5 * dt;
      this.jumpY += this.vy * dt;
      if (this.jumpY <= 0) { this.jumpY = 0; this.vy = 0; this.grounded = true; }
    }

    this.yaw = dampAngle(this.yaw, this.targetYaw, moving ? 12 : 6, dt);
    this.mesh.position.set(this.position.x, this.jumpY, this.position.z);
    this.mesh.rotation.y = this.yaw;
    this.blob.position.y = 0.015 - this.jumpY;
    this.animate(dt, this.speed, wantsRun, moving);
  }

  animate(dt, speed, running, moving) {
    const s = clamp(speed / 7.6, 0, 1);
    this.walkPhase += dt * (3.2 + s * 9.5);
    const p = this.walkPhase;
    const idle = 1 - clamp(s * 4, 0, 1);
    this.idleTime += dt;

    if (!moving) {
      const breath = Math.sin(this.idleTime * 1.7) * 0.008;
      this.body.position.y = 1.02 + breath;
      this.body.rotation.x = 0;
      this.body.rotation.z = Math.sin(this.idleTime * 0.65) * 0.008;
      this.head.rotation.y = Math.sin(this.idleTime * 0.5) * 0.15;
      this.head.rotation.x = Math.sin(this.idleTime * 0.75) * 0.03;
      this.arms[-1].shoulder.rotation.x = damp(this.arms[-1].shoulder.rotation.x, 0.04, 6, dt);
      this.arms[1].shoulder.rotation.x = damp(this.arms[1].shoulder.rotation.x, 0.04, 6, dt);
      this.arms[-1].shoulder.rotation.z = damp(this.arms[-1].shoulder.rotation.z, 0.08, 4, dt);
      this.arms[1].shoulder.rotation.z = damp(this.arms[1].shoulder.rotation.z, -0.08, 4, dt);
      this.arms[-1].elbow.rotation.x = damp(this.arms[-1].elbow.rotation.x, -0.08, 6, dt);
      this.arms[1].elbow.rotation.x = damp(this.arms[1].elbow.rotation.x, -0.08, 6, dt);
      this.legs[-1].hip.rotation.x = damp(this.legs[-1].hip.rotation.x, 0, 8, dt);
      this.legs[1].hip.rotation.x = damp(this.legs[1].hip.rotation.x, 0, 8, dt);
      this.legs[-1].knee.rotation.x = damp(this.legs[-1].knee.rotation.x, 0.03, 8, dt);
      this.legs[1].knee.rotation.x = damp(this.legs[1].knee.rotation.x, 0.03, 8, dt);
      this.hips.position.y = 0.95 + breath;
    } else {
      const amp = 0.32 + s * 0.5;
      const legA = Math.sin(p) * amp;
      const legB = Math.sin(p + Math.PI) * amp;
      const armA = Math.sin(p + Math.PI) * amp * 0.82;
      const armB = Math.sin(p) * amp * 0.82;
      this.legs[-1].hip.rotation.x = legA;
      this.legs[1].hip.rotation.x = legB;
      this.legs[-1].knee.rotation.x = Math.max(0, -Math.sin(p - 0.7)) * (0.35 + s * 0.65);
      this.legs[1].knee.rotation.x = Math.max(0, -Math.sin(p + Math.PI - 0.7)) * (0.35 + s * 0.65);
      this.arms[-1].shoulder.rotation.x = armA;
      this.arms[1].shoulder.rotation.x = armB;
      this.arms[-1].elbow.rotation.x = -0.25 - Math.max(0, armA) * 0.6;
      this.arms[1].elbow.rotation.x = -0.25 - Math.max(0, armB) * 0.6;
      this.arms[-1].shoulder.rotation.z = 0.06;
      this.arms[1].shoulder.rotation.z = -0.06;
      this.body.position.y = 1.02 + Math.abs(Math.sin(p * 2)) * 0.035 * (0.4 + s);
      this.hips.position.y = 0.95 + Math.abs(Math.sin(p * 2)) * 0.015 * s;
      this.body.rotation.x = 0.03 + s * 0.11;
      this.body.rotation.z = Math.sin(p) * 0.015 * s;
      this.head.rotation.x = -0.02 - s * 0.06;
      this.head.rotation.y = Math.sin(p * 0.5) * 0.02;
    }
    // scarf sway
    if (this.scarfTail) {
      this.scarfTail.rotation.x = -0.1 - s * 0.65 + Math.sin(p) * 0.09 * s;
      this.scarfTail.rotation.z = Math.sin(this.idleTime * 1.3) * 0.045 + s * 0.18;
    }
    if (!this.grounded) {
      this.legs[-1].hip.rotation.x = -0.45; this.legs[1].hip.rotation.x = -0.2;
      this.legs[-1].knee.rotation.x = 0.7; this.legs[1].knee.rotation.x = 0.45;
      this.arms[-1].shoulder.rotation.x = -0.6; this.arms[1].shoulder.rotation.x = -0.5;
      this.body.rotation.x = -0.1;
    }
  }

  get positionForCamera() { return this.mesh.position; }
  get eyeY() { return 1.62 + this.jumpY; }

  damage(n) { this.health = clamp(this.health - n, 0, 100); }
  heal(n) { this.health = clamp(this.health + n, 0, 100); this.stamina = clamp(this.stamina + n, 0, 100); }

  setInVehicle(v) {
    this.inVehicle = v;
    this.mesh.visible = !v;
    this.blob.visible = !v;
  }
}
