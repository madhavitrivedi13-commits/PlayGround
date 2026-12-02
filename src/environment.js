import * as THREE from 'three';
import { clamp, lerp, smoothstep, damp, formatClock, dayName, range, rngFor } from './utils.js';
import { cloudTexture, glowTexture } from './textures.js';

const SKY_VERT = `
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const SKY_FRAG = `
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uNight;
varying vec3 vWorld;
float hash(vec3 p){ p=fract(p*0.3183099+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
void main(){
  vec3 dir = normalize(vWorld);
  float h = dir.y;
  vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.62, max(h, -0.05)));
  col = mix(col, uBottom, smoothstep(0.02, -0.35, h));
  float sd = max(dot(dir, uSunDir), 0.0);
  float disc = smoothstep(0.9992, 0.99975, sd);
  float glow = pow(sd, 22.0) * 0.55 + pow(sd, 4.0) * 0.11;
  col += uSunColor * (disc * 5.0 + glow) * (1.0 - uNight * 0.82);
  float horizonGlow = pow(1.0 - abs(h), 6.0) * 0.12 * (1.0 - uNight);
  col += uSunColor * horizonGlow * 0.55;
  if (uNight > 0.1 && h > 0.0) {
    float star = step(0.9975, hash(floor(dir * 720.0)));
    float twinkle = 0.55 + 0.45 * sin(hash(dir * 33.0) * 40.0);
    col += vec3(0.8, 0.86, 1.0) * star * twinkle * uNight;
  }
  gl_FragColor = vec4(col, 1.0);
}`;

export class Environment {
  constructor(scene, renderer, quality = 'medium') {
    this.scene = scene;
    this.renderer = renderer;
    this.quality = quality;
    this.time = 8.9;
    this.targetTime = 8.9;
    this.weather = 'clear';
    this.night = false;
    this.flash = 0;
    this.rng = rngFor('weather');
    this.focus = new THREE.Vector3(-760, 0, 160);
    this._lastNight = null;

    this.skyUniforms = {
      uTop: { value: new THREE.Color('#3d7cb8') },
      uHorizon: { value: new THREE.Color('#c5d6dc') },
      uBottom: { value: new THREE.Color('#dbc7ad') },
      uSunColor: { value: new THREE.Color('#fff1cf') },
      uSunDir: { value: new THREE.Vector3(0.5, 0.6, 0.2) },
      uNight: { value: 0 }
    };
    const skyGeo = new THREE.SphereGeometry(3600, 32, 20);
    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
      side: THREE.BackSide, depthWrite: false, fog: false
    });
    this.sky = new THREE.Mesh(skyGeo, skyMat);
    this.sky.renderOrder = -100;
    scene.add(this.sky);

    this.hemi = new THREE.HemisphereLight(0xbdd7ef, 0x6a5944, 1.0);
    scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight(0x394251, 0.35);
    scene.add(this.ambient);

    this.sun = new THREE.DirectionalLight(0xffe9c5, 3.0);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.left = -170;
    this.sun.shadow.camera.right = 170;
    this.sun.shadow.camera.top = 170;
    this.sun.shadow.camera.bottom = -170;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 900;
    this.sun.shadow.bias = -0.00035;
    this.sun.shadow.normalBias = 0.55;
    scene.add(this.sun);
    scene.add(this.sun.target);

    // Moon
    this.moon = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture(), color: new THREE.Color('#d8e7ff'), transparent: true,
      opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    this.moon.scale.set(180, 180, 1);
    this.moon.position.set(-900, 1500, -2200);
    scene.add(this.moon);

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const starPos = [];
    const srng = rngFor('stars');
    for (let i = 0; i < 1600; i++) {
      const a = srng() * Math.PI * 2;
      const y = 0.08 + srng() * 0.92;
      const r = Math.sqrt(1 - y * y);
      starPos.push(Math.cos(a) * r * 3300, y * 3300, Math.sin(a) * r * 3300);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
      color: 0xdce7ff, size: 2.6, sizeAttenuation: true, transparent: true,
      opacity: 0, depthWrite: false, fog: false
    }));
    scene.add(this.stars);

    // Clouds
    this.clouds = [];
    const crng = rngFor('clouds');
    const cloudTex = cloudTexture();
    for (let i = 0; i < 13; i++) {
      const mat = new THREE.SpriteMaterial({
        map: cloudTex, transparent: true, opacity: 0.34, depthWrite: false,
        color: new THREE.Color('#f4e7d4'), fog: false
      });
      const s = new THREE.Sprite(mat);
      const angle = crng() * Math.PI * 2;
      const radius = 900 + crng() * 1100;
      s.position.set(this.focus.x + Math.cos(angle) * radius, 190 + crng() * 280, this.focus.z + Math.sin(angle) * radius);
      const sc = 340 + crng() * 560;
      s.scale.set(sc, sc * 0.36, 1);
      scene.add(s);
      this.clouds.push({ sprite: s, drift: 0.8 + crng() * 1.5, baseX: s.position.x, baseZ: s.position.z });
    }

    // Rain
    this.rain = this.makeRain(2200);
    scene.add(this.rain.mesh);

    // Distant haze / atmosphere plane? Fog handles it.
    this.scene.fog = new THREE.FogExp2(0xc8d3d6, 0.00035);

    this.update(0, true);
  }

  makeRain(count) {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 6);
    const velocities = new Float32Array(count);
    const rrng = rngFor('rain');
    for (let i = 0; i < count; i++) {
      const x = (rrng() - 0.5) * 90;
      const y = rrng() * 40;
      const z = (rrng() - 0.5) * 90;
      positions[i * 6 + 0] = x; positions[i * 6 + 1] = y; positions[i * 6 + 2] = z;
      positions[i * 6 + 3] = x + 0.07; positions[i * 6 + 4] = y - 0.65; positions[i * 6 + 5] = z;
      velocities[i] = 22 + rrng() * 18;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({ color: 0xa9c2d1, transparent: true, opacity: 0.28, depthWrite: false });
    const mesh = new THREE.LineSegments(geo, mat);
    mesh.frustumCulled = false;
    mesh.visible = false;
    return { mesh, positions, velocities, count, geo, mat };
  }

  setTime(t) { this.time = ((t % 24) + 24) % 24; }
  setWeather(w) { this.weather = w; }
  setQuality(q) {
    this.quality = q;
    const map = { low: 768, medium: 1536, high: 2048, ultra: 3072 };
    const size = map[q] || 2048;
    this.sun.shadow.mapSize.set(size, size);
    if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    this.sun.castShadow = q !== 'low';
    this.rain.mesh.visible = this.weather === 'rain' && q !== 'low';
  }

  setFocus(x, z) { this.focus.set(x, 0, z); }

  update(dt, force = false) {
    // time advances slowly
    if (!force) this.time = (this.time + dt * 0.0085) % 24; // ~39 min full day
    const hour = this.time;
    const t = ((hour - 6) / 12) * Math.PI;
    const sunDir = this.skyUniforms.uSunDir.value;
    sunDir.set(Math.cos(t) * 0.82, Math.sin(t), 0.34).normalize();

    const daylight = smoothstep(-0.08, 0.22, sunDir.y);
    const twilight = smoothstep(-0.22, 0.06, sunDir.y) * (1 - smoothstep(0.12, 0.4, sunDir.y));
    const night = 1 - smoothstep(-0.13, 0.11, sunDir.y);
    this.night = night > 0.55;

    // Sky palette
    const dayTop = new THREE.Color('#2f6fa9'), dayHorizon = new THREE.Color('#c4d7dc'), dayBottom = new THREE.Color('#dcc9b1');
    const duskTop = new THREE.Color('#243c60'), duskHorizon = new THREE.Color('#d7895c'), duskBottom = new THREE.Color('#7d5b4b');
    const nightTop = new THREE.Color('#02050b'), nightHorizon = new THREE.Color('#0a1322'), nightBottom = new THREE.Color('#0f1720');
    const dawnTop = new THREE.Color('#3e5e81'), dawnHorizon = new THREE.Color('#d8a17b'), dawnBottom = new THREE.Color('#8e735f');

    const top = dayTop.clone().lerp(duskTop, twilight).lerp(nightTop, night);
    const horizon = dayHorizon.clone().lerp(duskHorizon, twilight).lerp(nightHorizon, night);
    const bottom = dayBottom.clone().lerp(duskBottom, twilight).lerp(nightBottom, night);
    this.skyUniforms.uTop.value.lerp(top, force ? 1 : 0.1);
    this.skyUniforms.uHorizon.value.lerp(horizon, force ? 1 : 0.1);
    this.skyUniforms.uBottom.value.lerp(bottom, force ? 1 : 0.1);
    this.skyUniforms.uNight.value = night;

    const sunColor = new THREE.Color('#ffe6b8').lerp(new THREE.Color('#ff8c48'), twilight * 0.9).lerp(new THREE.Color('#8ea6cc'), night);
    this.skyUniforms.uSunColor.value.copy(sunColor);

    this.sun.color.copy(sunColor);
    this.sun.intensity = daylight * 3.25 + twilight * 0.8;
    this.sun.castShadow = this.quality !== 'low' && daylight > 0.06;
    this.sun.position.set(this.focus.x + sunDir.x * 420, sunDir.y * 420 + 30, this.focus.z + sunDir.z * 420);
    this.sun.target.position.set(this.focus.x, 0, this.focus.z);
    this.sun.target.updateMatrixWorld();

    this.hemi.intensity = lerp(0.28, 1.5, daylight);
    this.hemi.color.setRGB(lerp(0.2, 0.8, daylight), lerp(0.24, 0.88, daylight), lerp(0.34, 1.0, daylight));
    this.hemi.groundColor.setRGB(lerp(0.06, 0.5, daylight), lerp(0.055, 0.42, daylight), lerp(0.05, 0.34, daylight));
    this.ambient.intensity = lerp(0.2, 0.55, daylight);

    this.stars.material.opacity = night * 0.95;
    this.moon.material.opacity = night * 0.9;
    this.moon.position.set(this.focus.x - 1100, 1500, this.focus.z - 2500);
    this.moon.scale.setScalar(150 + night * 70);

    // Clouds drift and light
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.sprite.position.x = c.baseX + Math.sin((performance.now() * 0.00002) * c.drift + i) * 40;
      c.sprite.material.opacity = this.weather === 'clear' ? lerp(0.08, 0.34, daylight) : lerp(0.2, 0.5, daylight);
      c.sprite.material.color.setRGB(
        lerp(0.32, 0.98, daylight) * (1 - twilight * 0.05),
        lerp(0.34, 0.95, daylight),
        lerp(0.42, 0.93, daylight)
      );
    }

    // Fog
    let density = 0.00032;
    if (this.weather === 'fog') density = 0.0019;
    else if (this.weather === 'rain') density = 0.00062;
    else if (this.weather === 'haze') density = 0.00048;
    else if (this.weather === 'clouds') density = 0.00046;
    if (night) density *= 1.15;
    this.scene.fog.density = damp(this.scene.fog.density, density, 2.5, dt);
    const fogCol = horizon.clone().lerp(new THREE.Color('#39424a'), night * 0.55).lerp(new THREE.Color('#6d7d82'), this.weather === 'rain' ? 0.25 : 0);
    this.scene.fog.color.lerp(fogCol, force ? 1 : 0.06);
    this.renderer.setClearColor(this.scene.fog.color);

    // Rain
    const raining = this.weather === 'rain';
    this.rain.mesh.visible = raining && this.quality !== 'low';
    this.rain.mat.opacity = raining ? 0.34 : 0;
    if (raining) {
      const p = this.rain.positions;
      const v = this.rain.velocities;
      for (let i = 0; i < this.rain.count; i++) {
        const dy = v[i] * dt;
        p[i * 6 + 1] -= dy; p[i * 6 + 4] -= dy;
        p[i * 6 + 0] += dt * 3.2; p[i * 6 + 3] += dt * 3.2;
        if (p[i * 6 + 1] < 0) {
          const x = (this.rng() - 0.5) * 90;
          const z = (this.rng() - 0.5) * 90;
          const y = 30 + this.rng() * 20;
          p[i * 6 + 0] = x; p[i * 6 + 1] = y; p[i * 6 + 2] = z;
          p[i * 6 + 3] = x + 0.07; p[i * 6 + 4] = y - 0.65; p[i * 6 + 5] = z;
        }
      }
      this.rain.geo.attributes.position.needsUpdate = true;
      this.rain.mesh.position.set(this.focus.x, 0, this.focus.z);
    }

    // Static star field follows camera
    this.stars.position.copy(this.sky.position);

    // notify listeners (world street lights)
    if (this.night !== this._lastNight) {
      this._lastNight = this.night;
      this.onNightChange?.(this.night);
    }
    this.onWeatherChange?.(this.weather);

    if (this.flash > 0) {
      this.flash = Math.max(0, this.flash - dt * 2.2);
      this.ambient.intensity += this.flash * 2.5;
      this.hemi.intensity += this.flash * 1.2;
    } else if (raining && Math.random() < dt * 0.012) {
      this.flash = 1;
    }
  }

  get clock() { return formatClock(this.time); }
  get day() { return dayName(Math.floor(this.time / 24 + 2)); }
  get isNight() { return this.night; }
  get weatherLabel() {
    const labels = { clear: 'CLEAR', rain: 'MONSOON RAIN', fog: 'MORNING FOG', haze: 'HAZE', clouds: 'OVERCAST' };
    return labels[this.weather] || 'CLEAR';
  }
  get temperature() {
    const base = 31 - (this.night ? 7 : 0) - (this.weather === 'rain' ? 5 : 0) - (this.weather === 'fog' ? 3 : 0);
    return `${base}°C`;
  }
}
