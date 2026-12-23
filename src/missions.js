// Story mission "पापा का कातिल" (Father's Killer): step flow, NPCs, dialogue and rewards.
import { createHuman, createMarker, updateMarker, HUMAN_PALETTES, RAD2DEG } from './models.js';
import { groundYAt } from './geo.js';
import { SARDAR_POS } from './vehicles.js';
import { addCash } from './util.js';

const BALWANT_PAL = {
  key: 'balwant', skin: '#a9714a', hair: '#2a1c14', shirt: '#f0e6d2', shirt2: '#5c8a4a',
  pants: '#e8ddc6', shoes: '#3a2a1c', accent: '#f0a23c', beard: '#2a1c14',
  moustache: true, turban: '#2f6b4a', vest: '#7a5a3a',
};

export const BALWANT_POS = { x: -515.6, z: 138.6 };
export const LOCKER_POS = { x: 576, z: -145.2 };
export const WAREHOUSE_YARD = { x: 541, z: -150 };
const FARM_TARGET = { x: -518.2, z: 139.2 };
const WAREHOUSE_GATE = { x: 539.2, z: -139.0 };

export const STEPS = [
  {
    id: 'sardar', hi: 'सरदार मोटर्स पहुँचो', en: 'Reach Sardar Motors',
    logHi: 'सरदार मोटर्स पहुँचो', logEn: 'Reach Sardar Motors, Old City',
    target: () => SARDAR_POS, marker: true,
  },
  {
    id: 'farm', hi: 'बलवंत सिंह के खेत जाओ', en: "Drive west to Balwant Singh's farm",
    logHi: 'बलवंत सिंह के खेत जाओ', logEn: "West of the city, across NH-19",
    target: () => FARM_TARGET, marker: true,
  },
  {
    id: 'balwant', hi: 'बलवंत सिंह से बात करो', en: 'Talk to Balwant Singh at the farm',
    logHi: 'बलवंत सिंह से बात करो', logEn: 'Find the witness at the farm gate',
    target: () => BALWANT_POS, marker: true,
  },
  {
    id: 'warehouse', hi: 'काली सेना गोदाम पहुँचो', en: 'Drive east to the Kaala Sena warehouse',
    logHi: 'काली सेना गोदाम पहुँचो', logEn: 'Industrial area, off NH-33 at z = −132',
    target: () => WAREHOUSE_GATE, marker: true,
  },
  {
    id: 'goons', hi: 'काली सेना के गुंडों को हराओ', en: 'Defeat the Kaala Sena goons',
    logHi: 'गुंडों को हराओ', logEn: 'Punch them (F / MUKKA) in the warehouse yard',
    target: function () {
      const alive = this.lastAlive && this.lastAlive.length ? this.lastAlive : null;
      if (!alive) return { x: WAREHOUSE_YARD.x, z: WAREHOUSE_YARD.z };
      let sx = 0, sz = 0;
      for (const g of alive) { sx += g.x; sz += g.z; }
      return { x: sx / alive.length, z: sz / alive.length };
    }, marker: true,
  },
  {
    id: 'locker', hi: 'सबूत का लॉकर खोलो', en: 'Open the evidence locker by the office',
    logHi: 'सबूत का लॉकर खोलो', logEn: 'The ledger is by the warehouse office',
    target: () => LOCKER_POS, marker: true,
  },
  {
    id: 'return', hi: 'सरदार मोटर्स लौटो', en: 'Return to Sardar Motors on foot',
    logHi: 'सरदार मोटर्स लौटो', logEn: 'Return to the garage forecourt and step out',
    target: () => SARDAR_POS, marker: true,
  },
  {
    id: 'rajveer', hi: 'राजवीर और उसके गुंडों को हराओ', en: 'Defeat Rajveer and his men',
    logHi: 'राजवीर से निपटो', logEn: 'End the fight at Sardar Motors',
    target: () => SARDAR_POS, marker: false,
  },
  {
    id: 'done', hi: 'फ्री रोम — विकासपुर घूमो', en: 'Free roam Vikaspur',
    logHi: 'मिशन पूरा', logEn: 'Reward: ₹50,000 + Kaali Coupe unlocked',
    target: () => null, marker: false,
  },
];

const STEP_INDEX = Object.fromEntries(STEPS.map((s, i) => [s.id, i]));

export class Missions {
  constructor(game) {
    this.game = game;
    this.flags = { coupeUnlocked: false, missionDone: false };
    this.stepIndex = 0;
    this.lastAlive = [];
    this._built = false;
  }

  // Called after the world around spawn is loaded so NPCs stand on real ground.
  build() {
    if (this._built) return;
    this._built = true;
    const g = this.game;

    this.sardar = createHuman(g.app, g.gd, g.mats, g.cache, HUMAN_PALETTES.sardar, { key: 'npc:sardar', articulated: false });
    g.app.root.addChild(this.sardar.root);
    this.sardar.root.setPosition(SARDAR_POS.x, groundYAt(SARDAR_POS.x, SARDAR_POS.z), SARDAR_POS.z);
    this.sardar.root.setEulerAngles(0, 55, 0);

    this.balwant = createHuman(g.app, g.gd, g.mats, g.cache, BALWANT_PAL, { key: 'npc:balwant', articulated: false });
    g.app.root.addChild(this.balwant.root);
    this.balwant.root.setPosition(BALWANT_POS.x, groundYAt(BALWANT_POS.x, BALWANT_POS.z), BALWANT_POS.z);
    this.balwant.root.setEulerAngles(0, 160, 0);

    this.marker = createMarker(g.app, g.gd, g.cache, '#f5b83d', 1.25);
    this.refreshMarker();
  }

  get step() { return STEPS[this.stepIndex]; }
  get stepId() { return this.step.id; }

  target() { return this.step.target ? this.step.target.call(this) : null; }

  setStep(id, opts = {}) {
    const idx = STEP_INDEX[id];
    if (idx === undefined) return;
    if (idx === this.stepIndex && !opts.force) return;
    this.stepIndex = idx;
    this.refreshMarker();
    if (this.game.ui) this.game.ui.refreshMissionLog(this);
    if (typeof this.game.onMissionStep === 'function') this.game.onMissionStep(this);
  }

  refreshMarker() {
    if (!this.marker) return;
    const t = this.target();
    const show = !!this.step.marker && !!t && !this.flags.missionDone;
    if (t && show) {
      const y = groundYAt(t.x, t.z);
      this.marker.root.setPosition(t.x, y, t.z);
    }
    this._markerVisible = show;
  }

  update(dt, t) {
    const g = this.game;
    if (!this._built) return;
    const p = g.player;

    // NPCs face the player when close, for a bit of life.
    const dxS = p.x - SARDAR_POS.x, dzS = p.z - SARDAR_POS.z;
    if (dxS * dxS + dzS * dzS < 144) {
      const target = Math.atan2(dxS, dzS) * RAD2DEG;
      let cur = this._sardarYaw ?? 55;
      let d = ((target - cur + 540) % 360) - 180;
      cur += d * Math.min(1, dt * 4);
      this._sardarYaw = cur;
      this.sardar.root.setEulerAngles(0, cur, 0);
    }
    if (this.stepId === 'balwant' || this.stepId === 'farm') {
      const dxB = p.x - BALWANT_POS.x, dzB = p.z - BALWANT_POS.z;
      if (dxB * dxB + dzB * dzB < 225) {
        const target = Math.atan2(dxB, dzB) * RAD2DEG;
        this.balwant.root.setEulerAngles(0, target, 0);
      }
    }

    // Track active goons for the objective marker.
    if (this.stepId === 'goons') {
      this.lastAlive = g.npcs ? g.npcs.aliveGoons() : [];
    }

    // Proximity triggers.
    if (!this.flags.missionDone) {
      if (this.stepId === 'farm' && Math.hypot(p.x - BALWANT_POS.x, p.z - BALWANT_POS.z) < 14) {
        this.setStep('balwant');
        g.ui.toast('बलवंत सिंह मिले — उनसे बात करो', 'MISSION UPDATED · TALK TO BALWANT');
        g.audio.ui();
      } else if (this.stepId === 'warehouse' && Math.hypot(p.x - WAREHOUSE_YARD.x, p.z - WAREHOUSE_YARD.z) < 50) {
        this.startWarehouseFight();
      } else if (this.stepId === 'return' && !p.inVehicle && !p.dead && Math.hypot(p.x - SARDAR_POS.x, p.z - SARDAR_POS.z) < 9.5) {
        this.startConfrontation();
      }
    }

    // Marker placement / animation.
    const target = this.target();
    if (this.stepId === 'goons') {
      this.lastAlive = g.npcs ? g.npcs.aliveGoons() : [];
      if (target) {
        this.marker.root.setPosition(target.x, groundYAt(target.x, target.z), target.z);
      }
    }
    updateMarker(this.marker, t, !!this._markerVisible && !this.flags.missionDone);
  }

  interactable() {
    const p = this.game.player;
    const step = this.stepId;
    const near = (pos, r) => Math.hypot(p.x - pos.x, p.z - pos.z) <= r;
    if (step === 'sardar' && near(SARDAR_POS, 4.2)) {
      return { text: 'सरदार से बात करो', run: () => this.talkSardar() };
    }
    if (step === 'balwant' && near(BALWANT_POS, 4.2)) {
      return { text: 'बलवंत सिंह से बात करो', run: () => this.talkBalwant() };
    }
    if (step === 'locker' && near(LOCKER_POS, 3.2)) {
      return { text: 'सबूत का लॉकर खोलो', run: () => this.openLocker() };
    }
    return null;
  }

  talkSardar() {
    const g = this.game;
    g.ui.showDialogue([
      { sp: 'सरदार', hi: 'बेटा, तेरे पापा का एक्सीडेंट नहीं था… उनकी जीप की ब्रेक पाइप जान-बूझकर काटी गई थी।', en: "Son, your father's crash was no accident. His jeep's brake line was cut on purpose." },
      { sp: 'सरदार', hi: 'उस रात काली सेना का एक काला वैन यहाँ आया था। बलवंत सिंह ने उसे देखा था।', en: 'A black Kaala Sena van was here that night. Balwant Singh saw it.' },
      { sp: 'सरदार', hi: 'गाड़ी निकालो और बलवंत के खेत जाओ — शहर से पश्चिम, NH-19 के उस पार।', en: "Take a vehicle and drive to Balwant's farm — west of the city, across NH-19." },
    ], () => {
      this.setStep('farm');
      g.ui.toast('बलवंत सिंह के खेत जाओ', 'MISSION UPDATED · WEST OF THE CITY');
      g.audio.ui();
    });
  }

  talkBalwant() {
    const g = this.game;
    g.ui.showDialogue([
      { sp: 'बलवंत सिंह', hi: 'तेरे पापा उस रात यहाँ आए थे। कह रहे थे — सरदार मोटर्स की जीप में कुछ गड़बड़ है।', en: 'Your father came here that night. He said something was wrong with the jeep at Sardar Motors.' },
      { sp: 'बलवंत सिंह', hi: 'पीछे एक काला वैन आया था, उस पर ‘काली सेना’ लिखा था। उसमें राजवीर बैठा था।', en: "A black van marked 'Kaala Sena' followed him. Rajveer was inside." },
      { sp: 'बलवंत सिंह', hi: 'उनका पुराना गोदाम पूरब में है, NH-33 के पास। वहाँ सबूत मिलेगा — संभल कर जाना।', en: 'Their old warehouse is east, off NH-33. The proof is there — go carefully.' },
    ], () => {
      this.setStep('warehouse');
      g.ui.toast('काली सेना गोदाम पहुँचो', 'MISSION UPDATED · INDUSTRIAL AREA, EAST');
      g.audio.ui();
    });
  }

  startWarehouseFight() {
    const g = this.game;
    this.setStep('goons');
    const spots = [
      { x: 531, z: -151, pal: 'goonA' },
      { x: 541.5, z: -146.5, pal: 'goonB' },
      { x: 550, z: -152.5, pal: 'goonC' },
    ];
    g.npcs.spawnGoons(spots.map(s => ({ ...s, hp: 50 })), () => {
      if (this.stepId !== 'goons') return;
      this.lastAlive = [];
      this.setStep('locker');
      g.ui.toast('गुंडे ढेर! अब ऑफिस के पास लॉकर खोलो', 'MISSION UPDATED · FIND THE EVIDENCE');
      g.audio.success();
    });
    g.ui.toast('काली सेना के गुंडे! मुक्के चलाओ (F / MUKKA)', 'MISSION UPDATED · DEFEAT THE GOONS');
    g.audio.hit();
  }

  openLocker() {
    const g = this.game;
    g.ui.showDialogue([
      { sp: 'सबूत की डायरी', hi: '14 मार्च की रात — राजवीर ने सरदार मोटर्स की जीप की ब्रेक पाइप कटवाई।', en: "Ledger entry, 14 March: Rajveer paid Kaala Sena to cut the jeep's brake line." },
      { sp: 'सबूत की डायरी', hi: 'अगली किस्त: सरदार मोटर्स का कब्ज़ा। — राजवीर', en: 'Next payment: takeover of Sardar Motors. — Rajveer' },
    ], () => {
      this.setStep('return');
      g.ui.toast('सबूत मिल गया — सरदार मोटर्स लौटो', 'MISSION UPDATED · RETURN ON FOOT');
      g.audio.pickup();
    });
  }

  _freeSpotNearPlayer(fx, fz, rx, rz, preferred) {
    const g = this.game;
    const p = g.player;
    const tries = [
      [p.x + fx * 4.1, p.z + fz * 4.1],
      [p.x + rx * 3.3 + fx * 2.8, p.z + rz * 3.3 + fz * 2.8],
      [p.x - rx * 3.4 + fx * 2.6, p.z - rz * 3.4 + fz * 2.6],
      [SARDAR_POS.x + preferred * 2.5, SARDAR_POS.z - 2.2],
      [SARDAR_POS.x + preferred * 4.5, SARDAR_POS.z - 3.0],
    ];
    for (const [x, z] of tries) {
      const cx = Math.max(-4940, Math.min(4940, x)), cz = Math.max(-4940, Math.min(4940, z));
      if (Math.hypot(cx - p.x, cz - p.z) < 2.0) continue;
      if (!g.world.circleFree(cx, cz, 0.5)) continue;
      let blocked = false;
      for (const v of g.vehicles.list) {
        if (Math.hypot(cx - v.x, cz - v.z) < v.spec.radius + 0.6) { blocked = true; break; }
      }
      if (!blocked) return { x: cx, z: cz };
    }
    return { x: SARDAR_POS.x + preferred * 5.5, z: SARDAR_POS.z + 1.5 };
  }

  startConfrontation() {
    const g = this.game;
    const p = g.player;
    this.setStep('rajveer');
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
    const rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    const rj = this._freeSpotNearPlayer(fx, fz, rx, rz, 1);
    const g1 = this._freeSpotNearPlayer(fx, fz, rx, rz, -1);
    const g2 = this._freeSpotNearPlayer(fz, -fx, -rx, -rz, 1);
    g.npcs.spawnGoons([
      { x: rj.x, z: rj.z, pal: 'rajveer', hp: 75, speed: 4.1 },
      { x: g1.x, z: g1.z, pal: 'goonA', hp: 50 },
      { x: g2.x, z: g2.z, pal: 'goonB', hp: 50 },
    ], () => {
      if (this.stepId !== 'rajveer') return;
      this.completeMission();
    });
    // Make sure everyone is standing on the ground of the chosen spot.
    for (const goon of g.npcs.goons) {
      goon.x = goon.homeX; goon.z = goon.homeZ; goon.y = groundYAt(goon.x, goon.z);
      goon.root.setPosition(goon.x, goon.y, goon.z);
    }
    g.ui.showDialogue([
      { sp: 'राजवीर', hi: 'सोचा तू सच जानकर बाहर निकलेगा? तेरे पापा भी ऐसे ही आए थे।', en: "Thought you'd walk out with the truth? Your father came asking too." },
      { sp: 'राजवीर', hi: 'सरदार मोटर्स और वह पुरानी ज़मीन — सब मेरा है। तेरे पापा बस रास्ते में खड़े थे।', en: "Sardar Motors and that old land — it's all mine. Your father was simply in the way." },
      { sp: 'राजवीर', hi: 'अब तू भी उसी रास्ते पर है। पकड़ो इसे!', en: "Now you're in the way too. Get him!" },
    ], () => {
      g.ui.toast('राजवीर और उसके गुंडे हमला कर रहे हैं!', 'FIGHT · F / MUKKA');
      g.audio.hit();
    });
  }

  completeMission() {
    const g = this.game;
    if (this.flags.missionDone) return;
    this.flags.missionDone = true;
    this.flags.coupeUnlocked = true;
    this.setStep('done');
    addCash(g, 50000);
    g.audio.success();
    g.audio.cash();
    const coupe = g.vehicles.unlock('coupe');
    if (coupe) {
      g.ui.toast('नई गाड़ी खुली: काली कूपे — गैराज से निकालो', 'UNLOCKED · KAALI COUPE (SPORTS)', true);
    }
    g.ui.toast('इनाम मिला: ₹50,000', 'REWARD · MISSION COMPLETE', true);
    g.ui.showSplash('MISSION COMPLETE', 'पापा का कातिल', 'विकासपुर अब तुम्हारा है', 4600);
    g.onMissionComplete();
  }

  reset() {
    const g = this.game;
    if (g.npcs) g.npcs.clearGoons();
    this.flags.coupeUnlocked = false;
    this.flags.missionDone = false;
    this.lastAlive = [];
    this.stepIndex = 0;
    this.refreshMarker();
    if (g.ui) g.ui.refreshMissionLog(this);
  }

  serialize() {
    return { step: this.stepId, flags: { ...this.flags } };
  }

  restore(data) {
    const g = this.game;
    if (g.npcs) g.npcs.clearGoons();
    this.lastAlive = [];
    if (!data) { this.reset(); return; }
    this.flags.coupeUnlocked = !!(data.flags && data.flags.coupeUnlocked);
    this.flags.missionDone = !!(data.flags && data.flags.missionDone);
    let step = STEP_INDEX[data.step] !== undefined ? data.step : 'sardar';
    if (this.flags.missionDone) step = 'done';
    if (step === 'goons') step = 'warehouse'; // re-trigger the yard fight on arrival
    if (step === 'rajveer') step = 'return';   // re-trigger the confrontation on foot
    if (step === 'balwant') {
      // keep 'balwant' if the player is at the farm, else fall back to the farm marker
      const p = g.player;
      if (Math.hypot(p.x - BALWANT_POS.x, p.z - BALWANT_POS.z) > 60) step = 'farm';
    }
    this.stepIndex = STEP_INDEX[step];
    if (this.flags.coupeUnlocked && !g.vehicles.getById('coupe')) {
      const def = g.vehicles.defs.find(d => d.id === 'coupe');
      if (def) def.unlocked = true;
      g.vehicles.unlock('coupe');
    }
    this.refreshMarker();
    if (g.ui) g.ui.refreshMissionLog(this);
  }

  getLog() {
    const cur = this.stepIndex;
    return STEPS.filter(s => s.id !== 'done').map((s, i) => {
      const state = this.flags.missionDone ? 'done' : i < cur ? 'done' : i === cur ? 'current' : 'locked';
      return { hi: s.logHi, en: s.logEn, state };
    });
  }
}
