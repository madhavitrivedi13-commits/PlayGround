// Tiny procedural WebAudio sound effects: no audio downloads required.
export class AudioFx {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this._lastHorn = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.5;
      this.master.connect(this.ctx.destination);
    } catch { this.ctx = null; }
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.5;
  }

  _tone(freq, dur, opts = {}) {
    if (!this.ctx || this.muted) return;
    const { type = 'sine', vol = 0.16, to = null, delay = 0 } = opts;
    const t0 = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(this.master);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }

  _noise(dur, vol = 0.15, filterFreq = 900, delay = 0) {
    if (!this.ctx || this.muted) return;
    const sr = this.ctx.sampleRate, len = Math.floor(sr * dur);
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource(); src.buffer = buf;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filterFreq;
    const g = this.ctx.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(this.ctx.currentTime + delay);
  }

  ui() { this._tone(520, 0.06, { type: 'triangle', vol: 0.08, to: 660 }); }
  success() {
    this._tone(523, 0.12, { type: 'triangle', vol: 0.15 });
    this._tone(659, 0.12, { type: 'triangle', vol: 0.15, delay: 0.1 });
    this._tone(784, 0.24, { type: 'triangle', vol: 0.16, delay: 0.2 });
  }
  pickup() {
    this._tone(660, 0.09, { type: 'square', vol: 0.07 });
    this._tone(880, 0.16, { type: 'square', vol: 0.08, delay: 0.08 });
  }
  cash() {
    this._tone(988, 0.08, { type: 'triangle', vol: 0.12 });
    this._tone(1318, 0.16, { type: 'triangle', vol: 0.12, delay: 0.07 });
  }
  punch() { this._noise(0.11, 0.22, 420); this._tone(110, 0.1, { type: 'sine', vol: 0.18, to: 55 }); }
  hit() { this._tone(160, 0.09, { type: 'square', vol: 0.09, to: 80 }); }
  hurt() { this._tone(190, 0.16, { type: 'sawtooth', vol: 0.1, to: 90 }); }
  crash() { this._noise(0.25, 0.3, 700); this._tone(85, 0.2, { type: 'square', vol: 0.12, to: 45 }); }
  door() { this._tone(150, 0.07, { type: 'square', vol: 0.08 }); this._noise(0.06, 0.08, 1200); }
  horn(freq = 390) {
    if (!this.ctx || this.muted) return;
    const now = performance.now();
    if (now - this._lastHorn < 240) return;
    this._lastHorn = now;
    const t = this.ctx.currentTime;
    for (const [f, v] of [[freq, 0.16], [freq * 1.26, 0.11]]) {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 0.96, t + 0.38);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.015);
      g.gain.setValueAtTime(v, t + 0.3);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
      o.connect(lp); lp.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + 0.46);
    }
  }
}
