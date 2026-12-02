import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';

const $ = (s) => document.querySelector(s);
const world = $('#world');
const scene = new THREE.Scene();
const skyCanvas = document.createElement('canvas');
skyCanvas.width = 1024; skyCanvas.height = 512;
const skyCtx = skyCanvas.getContext('2d');
const skyGradient = skyCtx.createLinearGradient(0, 0, 0, skyCanvas.height);
skyGradient.addColorStop(0, '#537f9a'); skyGradient.addColorStop(.48, '#a9c5c6'); skyGradient.addColorStop(.78, '#e3c9a0'); skyGradient.addColorStop(1, '#e9d8b8');
skyCtx.fillStyle = skyGradient; skyCtx.fillRect(0, 0, skyCanvas.width, skyCanvas.height);
for (let i = 0; i < 95; i++) {
  const x = (i * 197 + 31) % skyCanvas.width, y = 110 + (i * 83) % 165;
  const cloud = skyCtx.createRadialGradient(x, y, 2, x, y, 25 + (i % 5) * 11);
  cloud.addColorStop(0, 'rgba(255,250,235,.16)'); cloud.addColorStop(1, 'rgba(255,250,235,0)');
  skyCtx.fillStyle = cloud; skyCtx.fillRect(x - 70, y - 45, 140, 90);
}
const sky = new THREE.CanvasTexture(skyCanvas); sky.mapping = THREE.EquirectangularReflectionMapping; sky.colorSpace = THREE.SRGBColorSpace;
scene.background = sky; scene.environment = sky;
scene.fog = new THREE.FogExp2(0xb7c9c4, 0.0048);
const camera = new THREE.PerspectiveCamera(56, innerWidth / innerHeight, 0.1, 420);
const renderer = new THREE.WebGLRenderer({ canvas: world, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = false;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

scene.add(new THREE.HemisphereLight(0xd8ebdf, 0x4a553c, 1.65));
const sun = new THREE.DirectionalLight(0xffe6b7, 3.25);
sun.position.set(-42, 75, 35); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = -80; sun.shadow.camera.right = 80; sun.shadow.camera.top = 80; sun.shadow.camera.bottom = -80; sun.shadow.bias = -0.0004;
scene.add(sun);
const fill = new THREE.DirectionalLight(0xa6c9d1, 1.1); fill.position.set(45, 28, -55); scene.add(fill);

const mat = (color, roughness = 1, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const mats = {
  grass: mat(0x6a8b59), darkGrass: mat(0x55734c), dirt: mat(0x92794f), road: mat(0x625e51), roadLine: mat(0xc5b78c), water: new THREE.MeshStandardMaterial({ color:0x528f96, roughness:.28, metalness:.1, transparent:true, opacity:.94 }),
  trunk: mat(0x594532), leaf1: mat(0x426644), leaf2: mat(0x5c8050), roof: mat(0x875b40), wall: mat(0xc9b58e), wall2: mat(0xd8c9a7), concrete: mat(0x817e70), stone: mat(0x777b6d), window: new THREE.MeshStandardMaterial({color:0x33505a, roughness:.35, metalness:.25}), gold: mat(0xe4b958,.65), red: mat(0x9c4635), skin: mat(0xb8754e), cloth: mat(0x35463c), pants: mat(0x252f2c), black: mat(0x17201c), metal: mat(0x58615a,.45,.65), crate: mat(0x927448)
};
const boxGeo = new THREE.BoxGeometry(1,1,1);
const characterGear = {
  vest: mat(0x465448,.92), vestDark: mat(0x303a33,.96), straps: mat(0x6d684d,.88),
  boot: mat(0x282722,.94), glove: mat(0x3e463d,.95), helmet: new THREE.MeshStandardMaterial({color:0x566149,roughness:.78}),
  lens: new THREE.MeshStandardMaterial({color:0x18272a,roughness:.2,metalness:.18}),
  skinShadow: mat(0x89583e,.96)
};
function addMesh(geo, material, pos, scale, parent=scene, cast=true, receive=true) {
  const mesh = new THREE.Mesh(geo, material); mesh.position.set(...pos); if (scale) mesh.scale.set(...scale); mesh.castShadow=cast; mesh.receiveShadow=receive; parent.add(mesh); return mesh;
}
function seeded(seed=44){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
const rand=seeded(708);
const groundHeight=(x,z)=>Math.max(0,Math.pow(Math.max(0,1-Math.hypot(x+20,z+20)/90),2)*15+Math.pow(Math.max(0,1-Math.hypot(x-51,z-46)/45),2)*8+Math.sin(x*.09)*Math.cos(z*.08)*.55);

// A walkable coastal training island with a subtle procedural ground albedo/bump detail.
const terrainCanvas = document.createElement('canvas'); terrainCanvas.width = 512; terrainCanvas.height = 512;
const terrainCtx = terrainCanvas.getContext('2d'), terrainPixels = terrainCtx.createImageData(512, 512);
for (let i = 0; i < terrainPixels.data.length; i += 4) {
  const n = 218 + Math.floor(rand() * 37);
  terrainPixels.data[i] = n * .94; terrainPixels.data[i + 1] = n; terrainPixels.data[i + 2] = n * .88; terrainPixels.data[i + 3] = 255;
}
terrainCtx.putImageData(terrainPixels, 0, 0);
const terrainTexture = new THREE.CanvasTexture(terrainCanvas);
terrainTexture.colorSpace = THREE.SRGBColorSpace;
terrainTexture.wrapS = terrainTexture.wrapT = THREE.RepeatWrapping;
terrainTexture.repeat.set(14, 14); terrainTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
const N=92, extent=180, verts=[], cols=[], uvs=[], indices=[];
const grassColors=[new THREE.Color(0x789165),new THREE.Color(0x6d885b),new THREE.Color(0x82966a),new THREE.Color(0x637e55)];
for(let iz=0;iz<=N;iz++) for(let ix=0;ix<=N;ix++){
  const x=(ix/N-.5)*extent,z=(iz/N-.5)*extent;
  const ridge=Math.max(0,1-Math.hypot(x+20,z+20)/90);
  const hill=Math.max(0,1-Math.hypot(x-51,z-46)/45);
  const y=Math.max(0,ridge*ridge*15+hill*hill*8+Math.sin(x*.09)*Math.cos(z*.08)*.55);
  verts.push(x,y,z); uvs.push(ix/N*14, iz/N*14);
  const c=grassColors[Math.floor(rand()*grassColors.length)].clone().lerp(new THREE.Color(0x5b734c),Math.min(y/35,.45)); cols.push(c.r,c.g,c.b);
  if(ix<N&&iz<N){const a=iz*(N+1)+ix,b=a+1,c=a+N+1,d=c+1;indices.push(a,c,b,b,c,d)}
}
const terrainGeo=new THREE.BufferGeometry();terrainGeo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));terrainGeo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));terrainGeo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));terrainGeo.setIndex(indices);terrainGeo.computeVertexNormals();
const terrain=new THREE.Mesh(terrainGeo,new THREE.MeshStandardMaterial({vertexColors:true,map:terrainTexture,roughness:.96,bumpMap:terrainTexture,bumpScale:.11}));terrain.receiveShadow=true;scene.add(terrain);
const sea=addMesh(new THREE.PlaneGeometry(900,900),mats.water,[0,-1.7,0],null);sea.rotation.x=-Math.PI/2;sea.receiveShadow=false;
// Coastline shelf, river and village roads.
const roadMat=mats.road;
function road(points,width=5,material=roadMat){const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,.13,z)));const geo=new THREE.TubeGeometry(curve,Math.max(32,points.length*10),width/2,7,false);const mesh=new THREE.Mesh(geo,material);mesh.receiveShadow=true;scene.add(mesh);return mesh;}
road([[-82,8],[-62,2],[-39,-3],[-15,-1],[9,9],[30,12],[51,5],[79,-9]],5.5);
road([[-18,-57],[-13,-37],[-9,-17],[-14,4],[-20,27],[-25,56]],4.2);
road([[24,47],[35,33],[43,19],[45,3],[40,-18],[29,-36]],4);
const riverMat=mats.water;
const riverGeo=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-52,-84,.05],[-48,-56,.05],[-39,-34,.05],[-32,-11,.05],[-36,13,.05],[-44,36,.05],[-52,67,.05]].map(([x,z,y])=>new THREE.Vector3(x,y,z))),90,3.8,9,false);
scene.add(new THREE.Mesh(riverGeo,riverMat));
// Simple arched bridge spanning the river.
const bridge=addMesh(new THREE.BoxGeometry(15,.65,6),mats.concrete,[-37,0,-12]);bridge.rotation.y=.35;
for(let i=-1;i<=1;i++)addMesh(new THREE.BoxGeometry(.35,1,.35),mats.stone,[-37+i*5,.7,-12+i*1.8]);

function makeTree(x,z,scale=1){
  const y=Math.max(0,Math.sin(x*.09)*Math.cos(z*.08)*.55+Math.pow(Math.max(0,1-Math.hypot(x+20,z+20)/90),2)*15+Math.pow(Math.max(0,1-Math.hypot(x-51,z-46)/45),2)*8);
  const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(scale);scene.add(g);
  addMesh(new THREE.CylinderGeometry(.28,.48,3,7),mats.trunk,[0,1.5,0],null,g);
  addMesh(new THREE.ConeGeometry(2.2,4.2,7),rand()>.5?mats.leaf1:mats.leaf2,[0,4.4,0],null,g);
  addMesh(new THREE.ConeGeometry(1.7,3.5,7),rand()>.5?mats.leaf1:mats.leaf2,[0,6.1,0],null,g);
  return g;
}
function makeBuilding(x,z,w,d,h,kind='village'){
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  const y=Math.max(0,Math.pow(Math.max(0,1-Math.hypot(x+20,z+20)/90),2)*15+Math.pow(Math.max(0,1-Math.hypot(x-51,z-46)/45),2)*8);
  const wall=kind==='town'?mats.concrete:(rand()>.5?mats.wall:mats.wall2);g.position.y=y;
  addMesh(new THREE.BoxGeometry(w,h,d),wall,[0,h/2,0],null,g);
  if(kind==='village'){
    const roof=addMesh(new THREE.ConeGeometry(Math.max(w,d)*.78,h*.5,4),mats.roof,[0,h+.5,0],null,g);roof.rotation.y=Math.PI/4;
  } else {
    addMesh(new THREE.BoxGeometry(w+1,.45,d+1),mats.roof,[0,h+.23,0],null,g);
    const rows=Math.max(1,Math.floor(h/3));for(let row=0;row<rows;row++)for(let side of [-1,1]){
      addMesh(new THREE.BoxGeometry(1.1,1.15,.12),mats.window,[side*(w/2+.065),2+row*2.7,-d*.2],null,g,false);
      addMesh(new THREE.BoxGeometry(.12,1.15,1.1),mats.window,[w*.22,2+row*2.7,side*(d/2+.065)],null,g,false);
    }
  }
  // Door and porch detail.
  addMesh(new THREE.BoxGeometry(1.2,2,.12),mats.trunk,[0,1,.5+d/2],null,g,false);
  return g;
}
// Hamlet, town blocks and an industrial yard define the map landmarks.
[[-65,-25,7,6,4],[-70,-34,6,7,3.3],[-58,-38,7,5,4.4],[-76,-15,6,6,3.5],[-51,-28,6,6,3.8],[-62,-48,8,7,4.5]].forEach(v=>makeBuilding(...v,'village'));
[[-2,27,10,8,11],[11,29,9,8,15],[3,40,8,9,8],[18,39,11,8,12],[-2,13,8,7,9],[15,17,7,8,7],[28,31,9,8,10]].forEach(v=>makeBuilding(...v,'town'));
[[56,-23,14,12,7],[67,-23,11,12,6],[59,-38,18,8,5],[71,-39,8,9,8]].forEach(v=>makeBuilding(...v,'town'));
// Warehouse containers and fuel tanks.
for(let i=0;i<5;i++){const c=addMesh(new THREE.BoxGeometry(7,2.4,2.5),i%2?mats.red:mats.metal,[48+i*4,.0,-53]);c.position.y=1.2;c.rotation.y=i%2?.06:0;}
for(let x of [51,61,71]){addMesh(new THREE.CylinderGeometry(3,3,6,12),mat(0x9a9b88),[x,3,-47]);addMesh(new THREE.CylinderGeometry(3.1,3.1,.3,12),mats.metal,[x,6.1,-47]);}

// Detailed, static 3D field vehicles. Clearcoat paint and the sky environment add broad reflections.
const vehicleGlass = new THREE.MeshPhysicalMaterial({color:0x263e48,roughness:.22,metalness:.18,clearcoat:.65,clearcoatRoughness:.16});
const rubber = new THREE.MeshStandardMaterial({color:0x171a18,roughness:.88});
const alloy = new THREE.MeshStandardMaterial({color:0x9ca49e,metalness:.82,roughness:.28});
const vehicleTrim = new THREE.MeshStandardMaterial({color:0x252b29,metalness:.35,roughness:.52});
function makeVehicle(x,z,color,rotation=0){
  const g=new THREE.Group();g.position.set(x,groundHeight(x,z)+.04,z);g.rotation.y=rotation;scene.add(g);
  const paint=new THREE.MeshPhysicalMaterial({color,metalness:.72,roughness:.27,clearcoat:.88,clearcoatRoughness:.2,envMapIntensity:1.35});
  const lamp=new THREE.MeshStandardMaterial({color:0xffe6aa,emissive:0x8c5c22,emissiveIntensity:.35,roughness:.25});
  const tail=new THREE.MeshStandardMaterial({color:0x9d2519,emissive:0x5e100b,emissiveIntensity:.4,roughness:.3});
  addMesh(new THREE.BoxGeometry(4.15,.62,1.82),paint,[0,.78,0],null,g);
  addMesh(new THREE.BoxGeometry(1.78,.28,1.2),paint,[0,1.13,-1.03],null,g);
  addMesh(new THREE.BoxGeometry(1.8,.42,1.05),paint,[0,1.13,1.18],null,g);
  addMesh(new THREE.BoxGeometry(1.58,.82,1.78),paint,[0,1.57,.05],null,g);
  addMesh(new THREE.BoxGeometry(1.6,.12,1.9),paint,[0,2.01,.04],null,g);
  // Windscreens and side windows sit above the door line, with a dark cabin beneath.
  const frontGlass=addMesh(new THREE.BoxGeometry(1.48,.67,.055),vehicleGlass,[0,1.62,-.82],null,g,false);frontGlass.rotation.x=.38;
  const rearGlass=addMesh(new THREE.BoxGeometry(1.48,.62,.055),vehicleGlass,[0,1.61,.91],null,g,false);rearGlass.rotation.x=-.38;
  for(const side of [-1,1]){
    addMesh(new THREE.BoxGeometry(.045,.57,.72),vehicleGlass,[side*.79,1.62,-.48],null,g,false);
    addMesh(new THREE.BoxGeometry(.045,.57,.72),vehicleGlass,[side*.79,1.62,.45],null,g,false);
    addMesh(new THREE.BoxGeometry(.08,.14,.12),vehicleTrim,[side*.91,1.49,-.58],null,g);
    addMesh(new THREE.BoxGeometry(.14,.08,.28),paint,[side*.96,1.48,-.64],null,g);
    for(const zDoor of [-.42,.48])addMesh(new THREE.BoxGeometry(.12,.035,.23),alloy,[side*.925,1.24,zDoor],null,g,false);
    addMesh(new THREE.BoxGeometry(.07,.1,1.65),vehicleTrim,[side*.92,.66,.05],null,g);
  }
  addMesh(new THREE.BoxGeometry(.8,.3,.04),vehicleTrim,[0,1.15,-1.95],null,g,false);
  addMesh(new THREE.BoxGeometry(1.9,.18,.12),vehicleTrim,[0,.61,-2.02],null,g);
  addMesh(new THREE.BoxGeometry(1.9,.17,.12),vehicleTrim,[0,.61,2.02],null,g);
  for(const side of [-1,1]){
    addMesh(new THREE.BoxGeometry(.38,.2,.08),lamp,[side*.66,.98,-1.96],null,g,false);
    addMesh(new THREE.BoxGeometry(.34,.22,.07),tail,[side*.68,1.03,1.96],null,g,false);
  }
  const wheelGeo=new THREE.CylinderGeometry(.43,.43,.28,20,1),hubGeo=new THREE.CylinderGeometry(.25,.25,.3,16,1);
  for(const side of [-1,1])for(const axle of [-1,1]){
    const wheel=addMesh(wheelGeo,rubber,[side*.98,.56,axle*1.35],null,g);wheel.rotation.z=Math.PI/2;
    const hub=addMesh(hubGeo,alloy,[side*1.13,.56,axle*1.35],null,g);hub.rotation.z=Math.PI/2;
    const cap=addMesh(new THREE.CylinderGeometry(.08,.08,.31,12),vehicleTrim,[side*1.14,.56,axle*1.35],null,g,false);cap.rotation.z=Math.PI/2;
  }
  // Roof rails, wipers, and an aerial break up the body silhouette at close range.
  for(const side of [-1,1])addMesh(new THREE.BoxGeometry(.055,.1,1.48),alloy,[side*.57,2.1,.04],null,g,false);
  for(const side of [-1,1]){const wiper=addMesh(new THREE.BoxGeometry(.55,.025,.035),vehicleTrim,[side*.34,1.99,-.75],null,g,false);wiper.rotation.y=side*.16;}
  addMesh(new THREE.CylinderGeometry(.025,.025,.45,8),vehicleTrim,[.55,2.27,.62],null,g,false).rotation.z=-.12;
  return g;
}
makeVehicle(25,11,0x596c51,-.08);
makeVehicle(-45,2,0xb47c3d,.22);
makeVehicle(58,-49,0x7d3028,Math.PI/2);

// Tree groves avoid roads and town centers.
for(let i=0;i<125;i++){let x=rand()*164-82,z=rand()*164-82;const nearTown=(x>-10&&x<31&&z>8&&z<46)||(x<-48&&z<-10)||(x>44&&z<-17&&z>-48);if(!nearTown&&Math.abs(x+38)>8&&Math.hypot(x-2,z-2)>13&&rand()>.22)makeTree(x,z,.65+rand()*.65);}
// A few rock groups on the ridge.
for(let i=0;i<28;i++){const x=-57+rand()*53,z=-65+rand()*82;if(Math.hypot(x+20,z+20)<53)continue;const rock=addMesh(new THREE.DodecahedronGeometry(1,0),i%2?mats.stone:mats.concrete,[x,1,z],[1+rand()*2,.7+rand()*2,1+rand()*1.5]);rock.rotation.set(rand(),rand(),rand());}
// Boundary beacons hint at the playable island edge.
for(let i=0;i<24;i++){const a=i/24*Math.PI*2,x=Math.cos(a)*82,z=Math.sin(a)*82;const p=addMesh(new THREE.CylinderGeometry(.08,.14,4,6),mats.gold,[x,2,z],null,scene,false);p.material=mat(0xc99b4d);}

// Original low-poly third-person character assembled from primitives.
function makeCharacter(){
 const g=new THREE.Group();
 addMesh(new THREE.CapsuleGeometry(.46,.78,4,8),mats.cloth,[0,1.55,0],null,g);
 addMesh(new THREE.SphereGeometry(.37,12,10),mats.skin,[0,2.52,0],null,g);
 addMesh(new THREE.CylinderGeometry(.39,.42,.18,12),mats.gold,[0,2.88,0],null,g);
 addMesh(new THREE.BoxGeometry(.88,.16,.48),mats.cloth,[0,2.76,0],null,g);
 const armGeo=new THREE.CapsuleGeometry(.14,.55,4,8),legGeo=new THREE.CapsuleGeometry(.18,.58,4,8);
 for(const side of [-1,1]){
   const arm=addMesh(armGeo,mats.cloth,[side*.53,1.68,-.08],null,g);arm.rotation.z=side*-.22;
   addMesh(new THREE.SphereGeometry(.2,10,8),characterGear.vest,[side*.51,1.9,-.08],[1,.78,1],g);
    addMesh(new THREE.SphereGeometry(.145,10,8),characterGear.glove,[side*.57,1.32,-.15],null,g);
   const leg=addMesh(legGeo,mats.pants,[side*.23,.66,0],null,g);leg.rotation.x=-.03;
    addMesh(new THREE.BoxGeometry(.32,.23,.13),characterGear.vestDark,[side*.23,.63,-.18],null,g);
    addMesh(new THREE.BoxGeometry(.39,.2,.56),characterGear.boot,[side*.23,.18,-.12],null,g);
    addMesh(new THREE.BoxGeometry(.4,.055,.55),characterGear.vestDark,[side*.23,.09,-.12],null,g,false);
 }
 // Plate carrier, webbing, radio pack, and utility pouches.
  addMesh(new THREE.BoxGeometry(.69,.66,.2),characterGear.vest,[0,1.69,-.27],null,g);
  addMesh(new THREE.BoxGeometry(.61,.12,.22),characterGear.vestDark,[0,1.96,-.28],null,g);
  for(const side of [-1,1]){
    addMesh(new THREE.BoxGeometry(.12,.65,.1),characterGear.straps,[side*.27,1.7,-.39],null,g,false);
    addMesh(new THREE.BoxGeometry(.22,.25,.16),characterGear.vestDark,[side*.2,1.48,-.4],null,g);
    addMesh(new THREE.BoxGeometry(.16,.18,.17),characterGear.straps,[side*.31,1.55,-.39],null,g,false);
  }
  addMesh(new THREE.BoxGeometry(.56,.65,.25),characterGear.vestDark,[0,1.68,.29],null,g);
  addMesh(new THREE.BoxGeometry(.6,.11,.29),characterGear.straps,[0,1.99,.29],null,g);
  // Helmet shell, chin strap, and simple face details face -Z.
  addMesh(new THREE.SphereGeometry(.38,16,12),characterGear.helmet,[0,2.96,0],[1,.68,1.05],g);
  addMesh(new THREE.BoxGeometry(.78,.08,.82),characterGear.helmet,[0,2.83,-.015],null,g);
  addMesh(new THREE.BoxGeometry(.055,.31,.055),characterGear.straps,[.28,2.68,-.2],null,g,false);
  addMesh(new THREE.BoxGeometry(.055,.31,.055),characterGear.straps,[-.28,2.68,-.2],null,g,false);
  for(const side of [-1,1]){
    addMesh(new THREE.SphereGeometry(.047,8,6),characterGear.lens,[side*.125,2.56,-.328],null,g,false);
    addMesh(new THREE.BoxGeometry(.12,.035,.035),characterGear.skinShadow,[side*.125,2.63,-.326],null,g,false);
  }
  addMesh(new THREE.BoxGeometry(.08,.13,.09),mats.skin,[0,2.43,-.34],null,g,false);
  addMesh(new THREE.BoxGeometry(.3,.07,.07),characterGear.vestDark,[0,2.34,-.32],null,g,false);
  // compact rifle silhouette carried across the chest
 const rifle=addMesh(new THREE.BoxGeometry(.13,.14,1.35),mats.metal,[.26,1.72,-.52],null,g);rifle.rotation.x=-.05;
 addMesh(new THREE.BoxGeometry(.2,.25,.24),mats.black,[.27,1.56,-.39],null,g);
 return g;
}
const player=makeCharacter();player.position.set(2,groundHeight(2,2),2);scene.add(player);

// Interactable loot and clearly visible practice targets.
const loot=[];
function addLoot(x,z,type,label){
 const group=new THREE.Group();group.position.set(x,groundHeight(x,z)+.5,z);scene.add(group);
 addMesh(new THREE.BoxGeometry(.85,.65,.65),type==='ammo'?mats.gold:mats.crate,[0,0,0],null,group);
 addMesh(new THREE.BoxGeometry(.9,.08,.7),mats.black,[0,.36,0],null,group,false);
 const halo=new THREE.Mesh(new THREE.TorusGeometry(.72,.035,6,28),new THREE.MeshBasicMaterial({color:type==='ammo'?0xffd66e:0x8ed9a2}));halo.rotation.x=Math.PI/2;halo.position.y=.12;group.add(halo);
 loot.push({group,type,label,active:true});
}
addLoot(7,4,'ammo','RANGER AMMO');addLoot(-42,-23,'medkit','FIELD MEDKIT');addLoot(23,26,'ammo','RANGER AMMO');addLoot(58,-33,'medkit','FIELD MEDKIT');
const enemies=[];
function makeEnemy(x,z){
 const g=makeCharacter();g.position.set(x,groundHeight(x,z),z);g.traverse(o=>{if(o.isMesh&&o.material===mats.cloth)o.material=mats.red;});
 // bright target marker above their shoulder
 const marker=new THREE.Mesh(new THREE.SphereGeometry(.13,8,8),new THREE.MeshBasicMaterial({color:0xff8167}));marker.position.set(0,3.3,0);g.add(marker);
 scene.add(g);const hp=addMesh(new THREE.BoxGeometry(1.1,.1,.08),mats.red,[x,groundHeight(x,z)+3.8,z],null,scene,false);return {group:g,hp,hpVal:100,alive:true,origin:new THREE.Vector3(x,groundHeight(x,z),z),phase:rand()*8};
}
for(const p of [[13,1],[-29,-15],[31,8],[-50,-34],[57,-11],[8,48]])enemies.push(makeEnemy(...p));

let playing=false,paused=false,mode='CLASSIC · SOLO',ammo=30,reserve=120,health=100,kills=0,zoneSeconds=120,elapsed=0,yaw=0,moveX=0,moveZ=0,lastShot=0,lastToast=0,jumpUntil=0,selectedMode='CLASSIC · SOLO';
const keys={};
function gameToast(text){const t=$('#toast');t.textContent=text;t.classList.add('show');clearTimeout(lastToast);lastToast=setTimeout(()=>t.classList.remove('show'),1900)}
function lobbyToast(text){const t=$('#toastLobby');t.textContent=text;t.classList.add('show');clearTimeout(lastToast);lastToast=setTimeout(()=>t.classList.remove('show'),2300)}
function updateHud(){ $('#healthText').textContent=Math.max(0,Math.round(health));$('#healthBar').style.width=`${Math.max(0,health)}%`;$('#ammo').textContent=ammo;$('#aliveCount').textContent=String(Math.max(1,enemies.filter(e=>e.alive).length+1)).padStart(2,'0');$('#gameModeLabel').textContent=mode; }
function setView(){
 const p=player.position;
 if(playing){const forward=new THREE.Vector3(Math.sin(yaw),0,-Math.cos(yaw));const desired=new THREE.Vector3(p.x-forward.x*7,p.y+5.3,p.z-forward.z*7);camera.position.lerp(desired,.14);camera.lookAt(p.x+forward.x*3,p.y+1.7,p.z+forward.z*3);}
 else {camera.position.lerp(new THREE.Vector3(22,12,27),.025);camera.lookAt(12,1,1);player.rotation.y=-.55;}
}
function movePlayer(dt){
 if(!playing||paused)return;
 let x=moveX,z=moveZ;
 if(keys.KeyA||keys.ArrowLeft)x-=1;if(keys.KeyD||keys.ArrowRight)x+=1;if(keys.KeyW||keys.ArrowUp)z-=1;if(keys.KeyS||keys.ArrowDown)z+=1;
 const len=Math.hypot(x,z);if(len>1){x/=len;z/=len;}
 const fX=Math.sin(yaw),fZ=-Math.cos(yaw),rX=Math.cos(yaw),rZ=Math.sin(yaw);
 const vx=(rX*x+fX*(-z))*7.5, vz=(rZ*x+fZ*(-z))*7.5;
 player.position.x=THREE.MathUtils.clamp(player.position.x+vx*dt,-78,78);player.position.z=THREE.MathUtils.clamp(player.position.z+vz*dt,-78,78);
 player.rotation.y=yaw;
 const moving=Math.hypot(x,z)>.1,bob=moving?Math.abs(Math.sin(elapsed*11))*.045:0,jump=performance.now()<jumpUntil?.65:0;
 player.position.y=groundHeight(player.position.x,player.position.z)+bob+jump;
 // gentle bot patrol within the training grounds
 for(const e of enemies)if(e.alive){e.phase+=dt*.62;e.group.position.x=e.origin.x+Math.sin(e.phase)*2;e.group.position.z=e.origin.z+Math.cos(e.phase*.7)*1.3;e.group.position.y=groundHeight(e.group.position.x,e.group.position.z);e.group.rotation.y=Math.atan2(player.position.x-e.group.position.x,player.position.z-e.group.position.z);e.hp.position.set(e.group.position.x,e.group.position.y+3.65+Math.sin(elapsed*2+e.phase)*.05,e.group.position.z);}
 // Training safe zone reduces to a central ring; it is a hazard, not a match-ending wall.
 zoneSeconds-=dt;if(zoneSeconds<=0){zoneSeconds=120;health=Math.max(25,health-6);gameToast('SAFE ZONE SHIFTED — MOVE INWARD');updateHud();}
 const mm=Math.ceil(zoneSeconds),m=String(Math.floor(mm/60)).padStart(2,'0'),s=String(mm%60).padStart(2,'0');$('#zoneTimer').textContent=`${m}:${s}`;
}
const raycaster=new THREE.Raycaster();
function fire(){
 if(!playing||paused)return;
 const now=performance.now();if(now-lastShot<210)return;lastShot=now;
 if(ammo<=0){gameToast('MAGAZINE EMPTY — RELOAD');return}ammo--;updateHud();
 // fire toward screen center, then select the closest practice target in the aim cone.
 const forward=new THREE.Vector3(Math.sin(yaw),0,-Math.cos(yaw));const origin=player.position.clone().add(new THREE.Vector3(0,1.75,0));
 raycaster.set(origin,forward);raycaster.far=58;
 let hit=null,best=1.7;
 for(const e of enemies)if(e.alive){const aimPoint=e.group.position.clone().add(new THREE.Vector3(0,1.8,0));const to=aimPoint.clone().sub(origin);const dist=to.length();const along=to.dot(forward);if(along<0||along>58)continue;const miss=to.sub(forward.clone().multiplyScalar(along)).length();const threshold=1.15+along*.018;if(miss<threshold&&miss<best){best=miss;hit=e;}}
 if(hit){hit.hpVal-=35;if(hit.hpVal<=0){hit.alive=false;hit.group.visible=false;hit.hp.visible=false;kills++;$('#objective').textContent=`${kills} PRACTICE TARGET${kills===1?'':'S'} CLEARED`;$('#level').textContent=String(1+Math.floor(kills/3)).padStart(2,'0');addFeed('YOU','TARGET');gameToast('TARGET ELIMINATED  +100 XP');}else gameToast('HIT CONFIRMED');}
 else {makeTracer(origin,forward);}
}
function makeTracer(origin,forward){const end=origin.clone().add(forward.clone().multiplyScalar(23));const geo=new THREE.BufferGeometry().setFromPoints([origin,end]);const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color:0xffda87,transparent:true,opacity:.8}));scene.add(line);setTimeout(()=>{scene.remove(line);geo.dispose();line.material.dispose()},75)}
function addFeed(a,b){const el=document.createElement('div');el.className='feed-line';el.textContent=`${a}  ✦  ${b}`;$('#killFeed').prepend(el);setTimeout(()=>el.remove(),2800)}
function reload(){if(!playing||paused)return;if(ammo===30){gameToast('MAGAZINE FULL');return}if(!reserve){gameToast('NO RESERVE AMMO');return}const fill=Math.min(30-ammo,reserve);ammo+=fill;reserve-=fill;updateHud();gameToast('RANGER RELOADED')}
function collect(){let closest=null,distance=2.8;for(const item of loot)if(item.active){const dx=item.group.position.x-player.position.x,dz=item.group.position.z-player.position.z,d=Math.hypot(dx,dz);if(d<distance){closest=item;distance=d;}}if(!closest)return false;closest.active=false;closest.group.visible=false;if(closest.type==='ammo'){reserve+=45;gameToast('AMMO PICKED UP  +45')}else{health=Math.min(100,health+35);gameToast('MEDKIT USED  +35 VITALS')}updateHud();return true;}
function drawMap(){const c=$('#minimap');if(!c)return;const ctx=c.getContext('2d'),w=c.width,h=c.height;ctx.clearRect(0,0,w,h);ctx.save();ctx.beginPath();ctx.arc(w/2,h/2,w/2-2,0,Math.PI*2);ctx.clip();ctx.fillStyle='#64865b';ctx.fillRect(0,0,w,h);ctx.fillStyle='#6b9da0';ctx.beginPath();ctx.moveTo(0,20);ctx.bezierCurveTo(35,42,38,77,64,88);ctx.bezierCurveTo(98,102,98,125,156,145);ctx.lineTo(156,156);ctx.lineTo(0,156);ctx.fill();ctx.strokeStyle='#83795f';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,83);ctx.lineTo(49,72);ctx.lineTo(83,83);ctx.lineTo(156,59);ctx.stroke();ctx.fillStyle='#d9c99e';for(const [x,y] of [[17,57],[25,49],[35,64],[77,27],[91,35],[101,25],[122,108],[133,119]]){ctx.fillRect(x-2,y-2,4,4)}ctx.strokeStyle='rgba(246,215,142,.9)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(w/2,h/2,49,0,Math.PI*2);ctx.stroke();const px=w/2+player.position.x*.56,pz=h/2+player.position.z*.56;ctx.fillStyle='#f8e4a8';ctx.beginPath();ctx.arc(px,pz,4,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#19241b';ctx.lineWidth=2;ctx.stroke();ctx.restore();}

function loop(now){requestAnimationFrame(loop);const dt=Math.min(.2,(now-(loop.prev||now))/1000);loop.prev=now;elapsed+=dt;movePlayer(dt);setView();drawMap();for(const item of loot)if(item.active){item.group.rotation.y+=dt*.5;item.group.position.y=groundHeight(item.group.position.x,item.group.position.z)+.56+Math.sin(elapsed*2+item.group.position.x)*.12;}renderer.render(scene,camera)}requestAnimationFrame(loop);

function beginGame(which='CLASSIC · SOLO'){
 mode=which;selectedMode=which;playing=true;paused=false;ammo=30;reserve=120;health=100;kills=0;zoneSeconds=120;jumpUntil=0;player.position.set(2,groundHeight(2,2),2);yaw=0;camera.position.set(2,player.position.y+5.3,9);camera.lookAt(2,player.position.y+1.7,-1);
 enemies.forEach(e=>{e.alive=true;e.hpVal=100;e.group.visible=true;e.hp.visible=true});loot.forEach(v=>{v.active=true;v.group.visible=true});
 $('#lobby').classList.add('hidden');$('#game').classList.remove('hidden');$('#pauseOverlay').classList.add('hidden');$('#selectedMode').textContent=mode;$('#objective').textContent='Find gear. Stay in the zone.';$('#killFeed').innerHTML='';updateHud();
 gameToast('FIELD DEPLOYED — MOVE WITH WASD');
 try{if(screen.orientation?.lock)screen.orientation.lock('landscape').catch(()=>{});}catch{}
}
function leaveGame(){playing=false;paused=false;$('#game').classList.add('hidden');$('#lobby').classList.remove('hidden');$('#pauseOverlay').classList.add('hidden');document.exitPointerLock?.();}

// Touch + keyboard input
addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.code==='Escape'&&playing){paused=!paused;$('#pauseOverlay').classList.toggle('hidden',!paused)}if(e.code==='KeyR')reload();if(e.code==='KeyE'&&playing&&!collect())gameToast('NO SUPPLIES NEARBY');if(e.code==='Space'&&playing)jumpUntil=performance.now()+160});
addEventListener('keyup',e=>keys[e.code]=false);
world.addEventListener('pointerdown',e=>{if(!playing)return;world.dataset.dragX=e.clientX;world.dataset.dragY=e.clientY;world.setPointerCapture?.(e.pointerId)});
world.addEventListener('pointermove',e=>{if(!playing||!e.buttons)return;const dx=e.clientX-Number(world.dataset.dragX||e.clientX);world.dataset.dragX=e.clientX;yaw-=dx*.006;});
let joyActive=false;const joy=$('#joystick'),knob=$('#joyKnob');
function joystickMove(e){const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const max=37,l=Math.hypot(dx,dy);if(l>max){dx=dx/l*max;dy=dy/l*max}knob.style.transform=`translate(${dx}px,${dy}px)`;moveX=dx/max;moveZ=dy/max;}
joy.addEventListener('pointerdown',e=>{joyActive=true;joy.setPointerCapture(e.pointerId);joystickMove(e)});joy.addEventListener('pointermove',e=>{if(joyActive)joystickMove(e)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>joy.addEventListener(ev,()=>{joyActive=false;moveX=moveZ=0;knob.style.transform=''}));
let touchLook=null;world.addEventListener('touchstart',e=>{if(!playing||e.target.closest('button')||e.target.closest('#joystick'))return;const t=e.changedTouches[0];touchLook=t.clientX},{passive:true});world.addEventListener('touchmove',e=>{if(touchLook===null)return;const t=e.changedTouches[0];yaw-=(t.clientX-touchLook)*.009;touchLook=t.clientX},{passive:true});world.addEventListener('touchend',()=>touchLook=null,{passive:true});
$('#fireBtn').addEventListener('pointerdown',e=>{e.preventDefault();fire()});$('#reloadBtn').addEventListener('click',reload);$('#jumpBtn').addEventListener('pointerdown',e=>{e.preventDefault();jumpUntil=performance.now()+200});$('#crouchBtn').addEventListener('pointerdown',e=>{e.preventDefault();player.scale.y=.7;setTimeout(()=>player.scale.y=1,900)});
world.addEventListener('dblclick',e=>{if(playing){collect()}});
$('#playButton').addEventListener('click',()=>beginGame(selectedMode));$('#exitGame').addEventListener('click',()=>{paused=true;$('#pauseOverlay').classList.remove('hidden')});$('#resumeBtn').addEventListener('click',()=>{paused=false;$('#pauseOverlay').classList.add('hidden')});$('#pauseExit').addEventListener('click',leaveGame);

// Modal flows are intentionally honest: room setup is a local UI preview until a real server is configured.
const modal=$('#modalLayer'),content=$('#modalContent');
function openModal(html){content.innerHTML=html;modal.classList.remove('hidden');content.querySelector('[data-close]')?.addEventListener('click',closeModal);}
function closeModal(){modal.classList.add('hidden')}
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();if(e.target.id==='saveSettings'){const q=$('#quality').value;renderer.setPixelRatio(Math.min(devicePixelRatio,q==='Low'?1:q==='High'?2:1.5));lobbyToast(`${q.toUpperCase()} GRAPHICS SAVED`);closeModal()}});
function modalHeader(kicker,title,desc){return `<div class="modal-head"><div><div class="modal-eyebrow">${kicker}</div><h2>${title}</h2><p>${desc}</p></div><button class="modal-close" data-close aria-label="Close">×</button></div>`}
function openModes(){openModal(`${modalHeader('CHOOSE YOUR DEPLOYMENT','SELECT A MODE','Practice locally. Online matchmaking is not connected in this build.')}<div class="option-grid"><button class="option-card ${selectedMode.includes('CLASSIC')?'selected':''}" data-mode="CLASSIC · SOLO"><b>CLASSIC · SOLO</b><small>Explore Bharat Island and clear target camps.</small></button><button class="option-card" data-mode="CLASSIC · DUO"><b>CLASSIC · DUO</b><small>Two-player team rules preview · local practice.</small></button><button class="option-card" data-mode="CLASSIC · SQUAD"><b>CLASSIC · SQUAD</b><small>Four-player squad rules preview · local practice.</small></button><button class="option-card" data-mode="TEAM DEATHMATCH"><b>TEAM DEATHMATCH</b><small>Score attack practice with respawning targets.</small></button><button class="option-card" data-mode="TRAINING GROUND"><b>TRAINING GROUND</b><small>Practice movement, aim, and collect supplies.</small></button><button class="option-card" data-mode="CUSTOM MATCH"><b>CUSTOM MATCH</b><small>Configure a room locally; no server is connected.</small></button></div><div class="modal-actions"><button class="outline-button" data-close>CANCEL</button><button class="gold-button" id="chooseMode">CONFIRM MODE</button></div>`);
 content.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{content.querySelectorAll('[data-mode]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');selectedMode=b.dataset.mode});$('#chooseMode').onclick=()=>{mode=selectedMode;$('#selectedMode').textContent=mode;closeModal();if(mode==='CUSTOM MATCH')openCustom();};}
function openCustom(){openModal(`${modalHeader('ROOM SETUP · LOCAL PREVIEW','CUSTOM MATCH','Configure a room card. Real room sync requires dedicated multiplayer servers.')}<div class="room-form"><div class="field"><label>ROOM NAME</label><input id="roomName" maxlength="20" value="Bharat Battleground" /></div><div class="field"><label>ROOM ID</label><input id="roomId" value="BH${Math.floor(1000+Math.random()*8999)}" readonly /></div><div class="field"><label>GAME MODE</label><select id="roomMode"><option>Classic · Solo</option><option>Classic · Duo</option><option>Classic · Squad</option><option>Team Deathmatch</option></select></div><div class="field"><label>MAP</label><select><option>Bharat Island</option><option>Rajasthan Desert · coming soon</option><option>Mumbai City · coming soon</option><option>Himalayan Frontier · coming soon</option></select></div><div class="field"><label>PLAYER LIMIT</label><select><option>8 players · local preview</option><option>16 players · server required</option><option>32 players · server required</option><option>100 players · server required</option></select></div><div class="field"><label>ROOM PASSWORD (OPTIONAL)</label><input placeholder="No password" /></div><div class="field full"><label class="toggle-row">PRIVATE ROOM · INVITE ONLY <input type="checkbox" /></label></div></div><div class="modal-actions"><button class="outline-button" data-close>CANCEL</button><button class="gold-button" id="createRoom">CREATE ROOM PREVIEW</button></div>`);
 $('#createRoom').onclick=()=>{const id=$('#roomId').value;openModal(`${modalHeader('ROOM CREATED · LOCAL ONLY','ROOM READY',`${$('#roomName').value||'Custom Room'} · ${id}`)}<div class="profile-stats"><div class="profile-stat"><b>01 / 08</b><small>PLAYERS</small></div><div class="profile-stat"><b>READY</b><small>YOUR STATUS</small></div><div class="profile-stat"><b>HOST</b><small>ROOM ROLE</small></div></div><p class="simple-copy">This is a local room preview only. Invite, network sync, and starting with other players need a real multiplayer backend.</p><div class="modal-actions"><button class="outline-button" data-close>CLOSE ROOM</button><button class="gold-button" id="roomReady">READY UP</button></div>`);$('#roomReady').onclick=()=>{closeModal();lobbyToast(`ROOM ${id} · READY — SERVER NOT CONNECTED`);};};}
function simplePanel(panel){const cfg={character:['YOUR OPERATIVE','FIELD OPERATIVE','Outfit: Frontier scout','A low-poly operative built for Bharat Island. Custom outfits and character save data are not connected in this prototype.'],inventory:['LOADOUT','RANGER KIT','Ranger AR · 30 / 120','Your field kit is available in practice. Ammo and medkits can be collected in the generated map.'],missions:['DAILY MISSIONS','TODAY’S OBJECTIVES','Clear practice targets','Target practice is tracked for this session. Daily reset and reward syncing require a player account backend.'],friends:['SQUAD NETWORK','FRIENDS','No friends online','Real friend presence and invites are unavailable until a multiplayer service is connected.'],events:['LIVE OPERATIONS','EVENTS','THE FIRST FRONTIER','Season 01 field test — explore Bharat Island and try the practice range.']};const [kick,title,line,desc]=cfg[panel]||cfg.events;openModal(`${modalHeader(kick,title,desc)}<div class="item-list"><div class="list-row"><div class="item-icon">${panel==='missions'?'✦':panel==='friends'?'♧':panel==='events'?'◉':'◈'}</div><div><b>${line}</b><small>${panel==='missions'?'Progress: 0 / 3 · Reward: 100 XP':panel==='friends'?'Invite service not configured':panel==='inventory'?'Primary weapon · Assault rifle':'FOUNDER · PRANIKK'}</small></div></div><div class="list-row"><div class="item-icon">⌖</div><div><b>BHARAT ISLAND</b><small>Available now · offline practice</small></div></div></div><div class="modal-actions"><button class="gold-button" data-close>GOT IT</button></div>`)}
$('#modeChange').addEventListener('click',openModes);$('#settingsOpen').addEventListener('click',()=>openModal(`${modalHeader('FIELD OPTIONS','SETTINGS','Mobile-first graphics and input settings.')}<div class="room-form"><div class="field"><label>GRAPHICS QUALITY</label><select id="quality"><option>Balanced</option><option>Low</option><option>High</option></select></div><div class="field"><label>FRAME RATE</label><select><option>60 FPS · device dependent</option><option>30 FPS · battery saver</option></select></div><div class="field"><label>LOOK SENSITIVITY</label><input id="sensitivity" type="range" min="2" max="14" value="6" /></div><div class="field"><label>MASTER AUDIO</label><input type="range" min="0" max="100" value="60" /></div><div class="field full"><label class="toggle-row">LANDSCAPE GAMEPLAY <input type="checkbox" checked /></label></div></div><p class="simple-copy">Audio, cloud saves, and Android APK packaging are not included in this web prototype.</p><div class="modal-actions"><button class="gold-button" id="saveSettings">SAVE SETTINGS</button></div>`));
// Settings controls are injected when the modal opens; handle their clicks via delegation.
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(b.dataset.panel==='play'){closeModal();return}simplePanel(b.dataset.panel)}));

// Nearby interaction hint and simple map tap-to-loot.
$('#world').addEventListener('pointerup',e=>{if(playing&&e.detail===2)collect()});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));});
// set a lobby framing on first paint
camera.position.set(22,12,27);camera.lookAt(12,1,1);
