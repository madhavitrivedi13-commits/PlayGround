// Keyboard, mouse and multi-touch controls (virtual joystick, look drag, action buttons).

const MOVE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyE', 'KeyF', 'KeyR', 'Enter']);

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.kb = { x: 0, y: 0 };
    this.joy = { x: 0, y: 0, active: false, id: null };
    this.look = { dx: 0, dy: 0 };
    this.buttons = { brake: false, horn: false, sprint: false };
    this.taps = new Set();
    this.onKey = null;
    this.onGesture = null;
    this._joyId = null;
    this._lookId = null;
    this._lookX = 0;
    this._lookY = 0;
    this._bindKeyboard();
    this._bindJoystick();
    this._bindButtons();
    this._bindLook();
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        // Let sliders keep arrow keys, but still allow Escape to close panels.
        if (e.code !== 'Escape') return;
      }
      if (this.onGesture) this.onGesture();
      if (e.code === 'Escape' || e.code === 'KeyM' || e.code === 'Tab') {
        if (this.onKey) this.onKey(e.code, e);
        if (e.code === 'Tab') e.preventDefault();
      }
      if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code);
      if (e.code === 'Space') this.taps.add('jump');
      else if (e.code === 'KeyE' || e.code === 'Enter') this.taps.add('interact');
      else if (e.code === 'KeyF') this.taps.add('attack');
      else if (e.code === 'KeyR') this.taps.add('horn');
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => this.clear());
  }

  _bindJoystick() {
    const base = document.getElementById('joy-base');
    const knob = document.getElementById('joy-knob');
    if (!base || !knob) return;
    const update = (e) => {
      const r = base.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = (e.clientX - cx) / (r.width * 0.34);
      let dy = (e.clientY - cy) / (r.height * 0.34);
      const len = Math.hypot(dx, dy);
      if (len > 1) { dx /= len; dy /= len; }
      this.joy.x = dx;
      this.joy.y = -dy;
      const px = dx * r.width * 0.29, py = dy * r.height * 0.29;
      knob.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
    };
    const end = (e) => {
      if (this._joyId !== e.pointerId) return;
      this._joyId = null;
      this.joy.active = false; this.joy.x = 0; this.joy.y = 0; this.joy.id = null;
      knob.style.transform = '';
      try { base.releasePointerCapture(e.pointerId); } catch {}
    };
    base.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (this.onGesture) this.onGesture();
      this._joyId = e.pointerId;
      this.joy.active = true; this.joy.id = e.pointerId;
      try { base.setPointerCapture(e.pointerId); } catch {}
      update(e);
    });
    base.addEventListener('pointermove', (e) => {
      if (this._joyId !== e.pointerId) return;
      e.preventDefault();
      update(e);
    });
    base.addEventListener('pointerup', end);
    base.addEventListener('pointercancel', end);
    base.addEventListener('lostpointercapture', end);
  }

  _bindButtons() {
    const map = {
      'btn-attack': 'attack',
      'btn-jump': 'jump',
      'btn-interact': 'interact',
      'btn-brake': 'brake',
      'btn-exit': 'interact',
      'btn-horn': 'horn',
    };
    for (const [id, action] of Object.entries(map)) {
      const el = document.getElementById(id);
      if (!el) continue;
      const down = (e) => {
        e.preventDefault(); e.stopPropagation();
        if (this.onGesture) this.onGesture();
        el.classList.add('pressed');
        this.taps.add(action);
        if (action === 'brake') this.buttons.brake = true;
        if (action === 'horn') this.buttons.horn = true;
        try { el.setPointerCapture(e.pointerId); } catch {}
      };
      const up = (e) => {
        el.classList.remove('pressed');
        if (action === 'brake') this.buttons.brake = false;
        if (action === 'horn') this.buttons.horn = false;
      };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('lostpointercapture', up);
      el.addEventListener('contextmenu', (e) => e.preventDefault());
    }
  }

  _bindLook() {
    const c = this.canvas;
    c.addEventListener('pointerdown', (e) => {
      if (this.onGesture) this.onGesture();
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (this._lookId !== null) return;
      this._lookId = e.pointerId;
      this._lookX = e.clientX; this._lookY = e.clientY;
      try { c.setPointerCapture(e.pointerId); } catch {}
      c.style.cursor = 'grabbing';
    });
    c.addEventListener('pointermove', (e) => {
      if (this._lookId !== e.pointerId) return;
      const dx = e.clientX - this._lookX, dy = e.clientY - this._lookY;
      this._lookX = e.clientX; this._lookY = e.clientY;
      this.look.dx += dx; this.look.dy += dy;
    });
    const end = (e) => {
      if (this._lookId !== e.pointerId) return;
      this._lookId = null;
      c.style.cursor = '';
    };
    c.addEventListener('pointerup', end);
    c.addEventListener('pointercancel', end);
    c.addEventListener('lostpointercapture', end);
    c.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  addTap(action) { this.taps.add(action); }
  consume(action) {
    if (this.taps.has(action)) { this.taps.delete(action); return true; }
    return false;
  }
  isHeld(action) {
    if (action === 'brake') return this.buttons.brake || this.keys.has('Space');
    if (action === 'sprint') return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    if (action === 'horn') return this.buttons.horn || this.keys.has('KeyR');
    return !!this.buttons[action];
  }

  // Recomputes the combined keyboard + joystick movement axis.
  sample() {
    let kx = 0, ky = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) ky += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) ky -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) kx += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) kx -= 1;
    const jl = Math.hypot(this.joy.x, this.joy.y);
    let x = kx + this.joy.x, y = ky + this.joy.y;
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    this.kb.x = x; this.kb.y = y;
    return { x, y, joyMag: jl };
  }

  consumeLook() {
    const dx = this.look.dx, dy = this.look.dy;
    this.look.dx = 0; this.look.dy = 0;
    return { dx, dy };
  }

  endFrame() {
    this.taps.clear();
    this.buttons.horn = false;
  }

  clear() {
    this.keys.clear();
    this.taps.clear();
    this.buttons.brake = false; this.buttons.horn = false; this.buttons.sprint = false;
    this.joy.x = 0; this.joy.y = 0; this.joy.active = false; this._joyId = null;
    const knob = document.getElementById('joy-knob');
    if (knob) knob.style.transform = '';
    this.look.dx = 0; this.look.dy = 0;
  }

  setDriveMode(drive) {
    const el = document.getElementById('touch-controls');
    if (el) el.classList.toggle('mode-drive', !!drive);
  }
}
