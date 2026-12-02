(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oo="170",Yh=0,pc=1,qh=2,$l=1,za=2,Xn=3,ui=0,Qe=1,Te=2,hi=0,es=1,ss=2,mc=3,gc=4,Kh=5,bi=100,jh=101,Zh=102,Jh=103,Qh=104,td=200,ed=201,nd=202,id=203,Ga=204,Ha=205,sd=206,rd=207,ad=208,od=209,cd=210,ld=211,hd=212,dd=213,ud=214,Va=0,Wa=1,Xa=2,rs=3,$a=4,Ya=5,qa=6,Ka=7,Yl=0,fd=1,pd=2,di=0,md=1,gd=2,vd=3,ja=4,xd=5,yd=6,_d=7,ql=300,as=301,os=302,Za=303,Ja=304,Wr=306,cs=1e3,En=1001,Qa=1002,on=1003,Md=1004,qs=1005,Nn=1006,Zr=1007,Ti=1008,jn=1009,Kl=1010,jl=1011,Os=1012,Bo=1013,Ai=1014,kn=1015,Ws=1016,zo=1017,Go=1018,ls=1020,Zl=35902,Jl=1021,Ql=1022,Tn=1023,th=1024,eh=1025,ns=1026,hs=1027,Ho=1028,Vo=1029,nh=1030,Wo=1031,Xo=1033,Rr=33776,Pr=33777,Ir=33778,Lr=33779,to=35840,eo=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37808,co=37809,lo=37810,ho=37811,uo=37812,fo=37813,po=37814,mo=37815,go=37816,vo=37817,xo=37818,yo=37819,_o=37820,Mo=37821,Dr=36492,So=36494,wo=36495,ih=36283,bo=36284,Eo=36285,To=36286,Sd=3200,wd=3201,sh=0,bd=1,li="",je="srgb",us="srgb-linear",Xr="linear",oe="srgb",Ui=7680,vc=519,Ed=512,Td=513,Ad=514,rh=515,Cd=516,Rd=517,Pd=518,Id=519,Ao=35044,Ld=35048,xc="300 es",Yn=2e3,kr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jr=Math.PI/180,Fr=180/Math.PI;function qn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ke(s,t,e){return Math.max(t,Math.min(e,s))}function Dd(s,t){return(s%t+t)%t}function Qr(s,t,e){return(1-e)*s+e*t}function Un(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,i,r,a,o,c,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],_=i[1],y=i[4],x=i[7],L=i[2],E=i[5],C=i[8];return r[0]=a*v+o*_+c*L,r[3]=a*g+o*y+c*E,r[6]=a*p+o*x+c*C,r[1]=l*v+h*_+d*L,r[4]=l*g+h*y+d*E,r[7]=l*p+h*x+d*C,r[2]=u*v+f*_+m*L,r[5]=u*g+f*y+m*E,r[8]=u*p+f*x+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(i*l-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ta.makeScale(t,e)),this}rotate(t){return this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ta=new Vt;function ah(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ud(){const s=Or("canvas");return s.style.display="block",s}const yc={};function Is(s){s in yc||(yc[s]=!0,console.warn(s))}function Nd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function kd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Xr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const _c=[.64,.33,.3,.6,.15,.06],Mc=[.2126,.7152,.0722],Sc=[.3127,.329],wc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[us]:{primaries:_c,whitePoint:Sc,transfer:Xr,toXYZ:wc,fromXYZ:bc,luminanceCoefficients:Mc,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:_c,whitePoint:Sc,transfer:oe,toXYZ:wc,fromXYZ:bc,luminanceCoefficients:Mc,outputColorSpaceConfig:{drawingBufferColorSpace:je}}});let Ni;class Od{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=Or("canvas")),Ni.width=t.width,Ni.height=t.height;const n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Or("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bd=0;class oh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ea(i[a].image)):r.push(ea(i[a]))}else r=ea(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ea(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Od.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zd=0;class Ye extends fs{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=En,i=En,r=Nn,a=Ti,o=Tn,c=jn,l=Ye.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=qn(),this.name="",this.source=new oh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=ql;Ye.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,i=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(f+1)/2,L=(p+1)/2,E=(h+u)/4,C=(d+v)/4,I=(m+g)/4;return y>x&&y>L?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=C/n):x>L?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=I/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=C/r,i=I/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gd extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ye(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new oh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Gd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ch extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hd extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||c!==u||l!==f||h!==m){let g=1-o;const p=c*u+l*f+h*m+d*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const L=Math.sqrt(y),E=Math.atan2(L,p*_);g=Math.sin(g*E)/L,o=Math.sin(o*E)/L}const x=o*_;if(c=c*g+u*x,l=l*g+f*x,h=h*g+m*x,d=d*g+v*x,g===1-o){const L=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=L,l*=L,h*=L,d*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-o*f,t[e+2]=l*m+h*f+o*u-c*d,t[e+3]=h*m-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(r/2),u=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=i+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return na.copy(this).projectOnVector(t),this.sub(na)}reflect(t){return this.sub(na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const na=new A,Ec=new Pi;class Ii{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),js.subVectors(this.max,vs),ki.subVectors(t.a,vs),Fi.subVectors(t.b,vs),Oi.subVectors(t.c,vs),ti.subVectors(Fi,ki),ei.subVectors(Oi,Fi),mi.subVectors(ki,Oi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-mi.z,mi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,mi.z,0,-mi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-mi.y,mi.x,0];return!ia(e,ki,Fi,Oi,js)||(e=[1,0,0,0,1,0,0,0,1],!ia(e,ki,Fi,Oi,js))?!1:(Zs.crossVectors(ti,ei),e=[Zs.x,Zs.y,Zs.z],ia(e,ki,Fi,Oi,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new A,new A,new A,new A,new A,new A,new A,new A],Sn=new A,Ks=new Ii,ki=new A,Fi=new A,Oi=new A,ti=new A,ei=new A,mi=new A,vs=new A,js=new A,Zs=new A,gi=new A;function ia(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){gi.fromArray(s,r);const o=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),c=t.dot(gi),l=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Vd=new Ii,xs=new A,sa=new A;class Li{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(sa)),this.expandByPoint(xs.copy(t.center).sub(sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new A,ra=new A,Js=new A,ni=new A,aa=new A,Qs=new A,oa=new A;class $o{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ra.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(ra);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Js),o=ni.dot(this.direction),c=-ni.dot(Js),l=ni.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ra).addScaledVector(Js,u),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,r){aa.subVectors(e,t),Qs.subVectors(n,t),oa.crossVectors(aa,Qs);let a=this.direction.dot(oa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);const c=o*this.direction.dot(Qs.crossVectors(ni,Qs));if(c<0)return null;const l=o*this.direction.dot(aa.cross(ni));if(l<0||c+l>a)return null;const h=-o*ni.dot(oa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,i,r,a,o,c,l,h,d,u,f,m,v,g){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,d,u,f,m,v,g)}set(t,e,n,i,r,a,o,c,l,h,d,u,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u+v*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u-v*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,v=o*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,f=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*c,f=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wd,t,Xd)}lookAt(t,e,n){const i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ii.crossVectors(n,rn),ii.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ii.crossVectors(n,rn)),ii.normalize(),tr.crossVectors(rn,ii),i[0]=ii.x,i[4]=tr.x,i[8]=rn.x,i[1]=ii.y,i[5]=tr.y,i[9]=rn.y,i[2]=ii.z,i[6]=tr.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],x=n[11],L=n[15],E=i[0],C=i[4],I=i[8],b=i[12],S=i[1],R=i[5],O=i[9],N=i[13],V=i[2],Y=i[6],X=i[10],K=i[14],G=i[3],nt=i[7],ct=i[11],it=i[15];return r[0]=a*E+o*S+c*V+l*G,r[4]=a*C+o*R+c*Y+l*nt,r[8]=a*I+o*O+c*X+l*ct,r[12]=a*b+o*N+c*K+l*it,r[1]=h*E+d*S+u*V+f*G,r[5]=h*C+d*R+u*Y+f*nt,r[9]=h*I+d*O+u*X+f*ct,r[13]=h*b+d*N+u*K+f*it,r[2]=m*E+v*S+g*V+p*G,r[6]=m*C+v*R+g*Y+p*nt,r[10]=m*I+v*O+g*X+p*ct,r[14]=m*b+v*N+g*K+p*it,r[3]=_*E+y*S+x*V+L*G,r[7]=_*C+y*R+x*Y+L*nt,r[11]=_*I+y*O+x*X+L*ct,r[15]=_*b+y*N+x*K+L*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*d-i*l*d-r*o*u+n*l*u+i*o*f-n*c*f)+v*(+e*c*f-e*l*u+r*a*u-i*a*f+i*l*h-r*c*h)+g*(+e*l*d-e*o*f-r*a*d+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-e*c*d+e*o*u+i*a*d-n*a*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=d*g*l-v*u*l+v*c*f-o*g*f-d*c*p+o*u*p,y=m*u*l-h*g*l-m*c*f+a*g*f+h*c*p-a*u*p,x=h*v*l-m*d*l+m*o*f-a*v*f-h*o*p+a*d*p,L=m*d*c-h*v*c-m*o*u+a*v*u+h*o*g-a*d*g,E=e*_+n*y+i*x+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=_*C,t[1]=(v*u*r-d*g*r-v*i*f+n*g*f+d*i*p-n*u*p)*C,t[2]=(o*g*r-v*c*r+v*i*l-n*g*l-o*i*p+n*c*p)*C,t[3]=(d*c*r-o*u*r-d*i*l+n*u*l+o*i*f-n*c*f)*C,t[4]=y*C,t[5]=(h*g*r-m*u*r+m*i*f-e*g*f-h*i*p+e*u*p)*C,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*p-e*c*p)*C,t[7]=(a*u*r-h*c*r+h*i*l-e*u*l-a*i*f+e*c*f)*C,t[8]=x*C,t[9]=(m*d*r-h*v*r-m*n*f+e*v*f+h*n*p-e*d*p)*C,t[10]=(a*v*r-m*o*r+m*n*l-e*v*l-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*f-e*o*f)*C,t[12]=L*C,t[13]=(h*v*i-m*d*i+m*n*u-e*v*u-h*n*g+e*d*g)*C,t[14]=(m*o*i-a*v*i-m*n*c+e*v*c+a*n*g-e*o*g)*C,t[15]=(a*d*i-h*o*i+h*n*c-e*d*c-a*n*u+e*o*u)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,m=r*d,v=a*h,g=a*d,p=o*d,_=c*l,y=c*h,x=c*d,L=n.x,E=n.y,C=n.z;return i[0]=(1-(v+p))*L,i[1]=(f+x)*L,i[2]=(m-y)*L,i[3]=0,i[4]=(f-x)*E,i[5]=(1-(u+p))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(m+y)*C,i[9]=(g-_)*C,i[10]=(1-(u+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Bi.set(i[0],i[1],i[2]).length();const a=Bi.set(i[4],i[5],i[6]).length(),o=Bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const l=1/r,h=1/a,d=1/o;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,e.setFromRotationMatrix(wn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Yn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,m;if(o===Yn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===kr)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Yn){const c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(a-r),u=(e+t)*l,f=(n+i)*h;let m,v;if(o===Yn)m=(a+r)*d,v=-2*d;else if(o===kr)m=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bi=new A,wn=new te,Wd=new A(0,0,0),Xd=new A(1,1,1),ii=new A,tr=new A,rn=new A,Tc=new te,Ac=new Pi;class yn{constructor(t=0,e=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class lh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $d=0;const Cc=new A,zi=new Pi,Hn=new te,er=new A,ys=new A,Yd=new A,qd=new Pi,Rc=new A(1,0,0),Pc=new A(0,1,0),Ic=new A(0,0,1),Lc={type:"added"},Kd={type:"removed"},Gi={type:"childadded",child:null},ca={type:"childremoved",child:null};class _e extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new A,e=new yn,n=new Pi,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Vt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Rc,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rc,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(ys,er,this.up):Hn.lookAt(er,ys,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(Hn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kd),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}_e.DEFAULT_UP=new A(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new A,Vn=new A,la=new A,Wn=new A,Hi=new A,Vi=new A,Dc=new A,ha=new A,da=new A,ua=new A,fa=new he,pa=new he,ma=new he;class gn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){bn.subVectors(i,e),Vn.subVectors(n,e),la.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(Vn),c=bn.dot(la),l=Vn.dot(Vn),h=Vn.dot(la),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(a,Wn.y),c.addScaledVector(o,Wn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ma.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(pa,r.y),a.addScaledVector(ma,r.z),a}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Vn.subVectors(t,e),bn.cross(Vn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Hi.subVectors(i,n),Vi.subVectors(r,n),ha.subVectors(t,n);const c=Hi.dot(ha),l=Vi.dot(ha);if(c<=0&&l<=0)return e.copy(n);da.subVectors(t,i);const h=Hi.dot(da),d=Vi.dot(da);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Hi,a);ua.subVectors(t,r);const f=Hi.dot(ua),m=Vi.dot(ua);if(m>=0&&f<=m)return e.copy(r);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Vi,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Dc.subVectors(r,i),o=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(Dc,o);const p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(Hi,a).addScaledVector(Vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},nr={h:0,s:0,l:0};function ga(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=Dd(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ga(a,r,t+1/3),this.g=ga(a,r,t),this.b=ga(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Jt.fromWorkingColorSpace(We.copy(this),t),Math.round(ke(We.r*255,0,255))*65536+Math.round(ke(We.g*255,0,255))*256+Math.round(ke(We.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(We.copy(this),e);const n=We.r,i=We.g,r=We.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=je){Jt.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(nr);const n=Qr(si.h,nr.h,e),i=Qr(si.s,nr.s,e),r=Qr(si.l,nr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new mt;mt.NAMES=hh;let jd=0;class fi extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=qn(),this.name="",this.blending=es,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Ha,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $e extends fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new A,ir=new at;class nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ao,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ao&&(t.usage=this.usage),t}}class dh extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class uh extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ft extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zd=0;const dn=new te,va=new _e,Wi=new A,an=new Ii,_s=new Ii,Ne=new A;class xe extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?uh:dh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return va.lookAt(t),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(an.min,_s.min),an.expandByPoint(Ne),Ne.addVectors(an.max,_s.max),an.expandByPoint(Ne)):(an.expandByPoint(_s.min),an.expandByPoint(_s.max))}an.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ne.fromBufferAttribute(o,l),c&&(Wi.fromBufferAttribute(t,l),Ne.add(Wi)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new A,c[I]=new A;const l=new A,h=new A,d=new A,u=new at,f=new at,m=new at,v=new A,g=new A;function p(I,b,S){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),o[I].add(v),o[b].add(v),o[S].add(v),c[I].add(g),c[b].add(g),c[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,b=_.length;I<b;++I){const S=_[I],R=S.start,O=S.count;for(let N=R,V=R+O;N<V;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new A,x=new A,L=new A,E=new A;function C(I){L.fromBufferAttribute(i,I),E.copy(L);const b=o[I];y.copy(b),y.sub(L.multiplyScalar(L.dot(b))).normalize(),x.crossVectors(E,b);const R=x.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,R)}for(let I=0,b=_.length;I<b;++I){const S=_[I],R=S.start,O=S.count;for(let N=R,V=R+O;N<V;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new A,r=new A,a=new A,o=new A,c=new A,l=new A,h=new A,d=new A;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new nn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uc=new te,vi=new $o,sr=new Li,Nc=new A,rr=new A,ar=new A,or=new A,xa=new A,cr=new A,kc=new A,lr=new A;class q extends _e{constructor(t=new xe,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){cr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(xa.fromBufferAttribute(d,t),a?cr.addScaledVector(xa,h):cr.addScaledVector(xa.sub(e),h))}e.add(cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(sr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(sr,Nc)===null||vi.origin.distanceToSquared(Nc)>(t.far-t.near)**2))&&(Uc.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=_,L=y;x<L;x+=3){const E=o.getX(x),C=o.getX(x+1),I=o.getX(x+2);i=hr(this,p,t,n,l,h,d,E,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const _=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);i=hr(this,a,t,n,l,h,d,_,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=_,L=y;x<L;x+=3){const E=x,C=x+1,I=x+2;i=hr(this,p,t,n,l,h,d,E,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const _=g,y=g+1,x=g+2;i=hr(this,a,t,n,l,h,d,_,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Jd(s,t,e,n,i,r,a,o){let c;if(t.side===Qe?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===ui,o),c===null)return null;lr.copy(o),lr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(lr);return l<e.near||l>e.far?null:{distance:l,point:lr.clone(),object:s}}function hr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,rr),s.getVertexPosition(c,ar),s.getVertexPosition(l,or);const h=Jd(s,t,e,n,rr,ar,or,kc);if(h){const d=new A;gn.getBarycoord(kc,rr,ar,or,d),i&&(h.uv=gn.getInterpolatedAttribute(i,o,c,l,d,new at)),r&&(h.uv1=gn.getInterpolatedAttribute(r,o,c,l,d,new at)),a&&(h.normal=gn.getInterpolatedAttribute(a,o,c,l,d,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new A,materialIndex:0};gn.getNormal(rr,ar,or,u.normal),h.face=u,h.barycoord=d}return h}class ot extends xe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(d,2));function m(v,g,p,_,y,x,L,E,C,I,b){const S=x/C,R=L/I,O=x/2,N=L/2,V=E/2,Y=C+1,X=I+1;let K=0,G=0;const nt=new A;for(let ct=0;ct<X;ct++){const it=ct*R-N;for(let Mt=0;Mt<Y;Mt++){const Ot=Mt*S-O;nt[v]=Ot*_,nt[g]=it*y,nt[p]=V,l.push(nt.x,nt.y,nt.z),nt[v]=0,nt[g]=0,nt[p]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Mt/C),d.push(1-ct/I),K+=1}}for(let ct=0;ct<I;ct++)for(let it=0;it<C;it++){const Mt=u+it+Y*ct,Ot=u+it+Y*(ct+1),W=u+(it+1)+Y*(ct+1),tt=u+(it+1)+Y*ct;c.push(Mt,Ot,tt),c.push(Ot,W,tt),G+=6}o.addGroup(f,G,b),f+=G,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(s){const t={};for(let e=0;e<s.length;e++){const n=ds(s[e]);for(const i in n)t[i]=n[i]}return t}function Qd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const tu={clone:ds,merge:Ke};var eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ph extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new A,Fc=new at,Oc=new at;class Ze extends ph{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Fc,Oc),e.subVectors(Oc,Fc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,$i=1;class iu extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ze(Xi,$i,t,e);i.layers=this.layers,this.add(i);const r=new Ze(Xi,$i,t,e);r.layers=this.layers,this.add(r);const a=new Ze(Xi,$i,t,e);a.layers=this.layers,this.add(a);const o=new Ze(Xi,$i,t,e);o.layers=this.layers,this.add(o);const c=new Ze(Xi,$i,t,e);c.layers=this.layers,this.add(c);const l=new Ze(Xi,$i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class mh extends Ye{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class su extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new mh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ot(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:hi});r.uniforms.tEquirect.value=e;const a=new q(i,r),o=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Nn),new iu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const ya=new A,ru=new A,au=new Vt;class Si{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ya.subVectors(n,e).cross(ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ya),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||au.getNormalMatrix(t),i=this.coplanarPoint(ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Li,dr=new A;class Yo{constructor(t=new Si,e=new Si,n=new Si,i=new Si,r=new Si,a=new Si){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],_=i[13],y=i[14],x=i[15];if(n[0].setComponents(c-r,u-l,g-f,x-p).normalize(),n[1].setComponents(c+r,u+l,g+f,x+p).normalize(),n[2].setComponents(c+a,u+h,g+m,x+_).normalize(),n[3].setComponents(c-a,u-h,g-m,x-_).normalize(),n[4].setComponents(c-o,u-d,g-v,x-y).normalize(),e===Yn)n[5].setComponents(c+o,u+d,g+v,x+y).normalize();else if(e===kr)n[5].setComponents(o,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(dr.x=i.normal.x>0?t.max.x:t.min.x,dr.y=i.normal.y>0?t.max.y:t.min.y,dr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ou(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class vn extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=t/o,u=e/c,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const _=p*u-a;for(let y=0;y<l;y++){const x=y*d-r;m.push(x,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const y=_+l*p,x=_+l*(p+1),L=_+1+l*(p+1),E=_+1+l*p;f.push(y,x,E),f.push(x,L,E)}this.setIndex(f),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.width,t.height,t.widthSegments,t.heightSegments)}}var cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_u=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Mu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Su=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Iu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Du=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Uu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ou="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ku=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ju=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ju=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,tf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,of=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Af=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Of=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Yf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ep=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ip=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ep=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ap=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ip=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Np=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Op=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:cu,alphahash_pars_fragment:lu,alphamap_fragment:hu,alphamap_pars_fragment:du,alphatest_fragment:uu,alphatest_pars_fragment:fu,aomap_fragment:pu,aomap_pars_fragment:mu,batching_pars_vertex:gu,batching_vertex:vu,begin_vertex:xu,beginnormal_vertex:yu,bsdfs:_u,iridescence_fragment:Mu,bumpmap_pars_fragment:Su,clipping_planes_fragment:wu,clipping_planes_pars_fragment:bu,clipping_planes_pars_vertex:Eu,clipping_planes_vertex:Tu,color_fragment:Au,color_pars_fragment:Cu,color_pars_vertex:Ru,color_vertex:Pu,common:Iu,cube_uv_reflection_fragment:Lu,defaultnormal_vertex:Du,displacementmap_pars_vertex:Uu,displacementmap_vertex:Nu,emissivemap_fragment:ku,emissivemap_pars_fragment:Fu,colorspace_fragment:Ou,colorspace_pars_fragment:Bu,envmap_fragment:zu,envmap_common_pars_fragment:Gu,envmap_pars_fragment:Hu,envmap_pars_vertex:Vu,envmap_physical_pars_fragment:tf,envmap_vertex:Wu,fog_vertex:Xu,fog_pars_vertex:$u,fog_fragment:Yu,fog_pars_fragment:qu,gradientmap_pars_fragment:Ku,lightmap_pars_fragment:ju,lights_lambert_fragment:Zu,lights_lambert_pars_fragment:Ju,lights_pars_begin:Qu,lights_toon_fragment:ef,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:af,lights_physical_pars_fragment:of,lights_fragment_begin:cf,lights_fragment_maps:lf,lights_fragment_end:hf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:ff,logdepthbuf_vertex:pf,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:vf,map_particle_pars_fragment:xf,metalnessmap_fragment:yf,metalnessmap_pars_fragment:_f,morphinstance_vertex:Mf,morphcolor_vertex:Sf,morphnormal_vertex:wf,morphtarget_pars_vertex:bf,morphtarget_vertex:Ef,normal_fragment_begin:Tf,normal_fragment_maps:Af,normal_pars_fragment:Cf,normal_pars_vertex:Rf,normal_vertex:Pf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Lf,clearcoat_normal_fragment_maps:Df,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:Nf,opaque_fragment:kf,packing:Ff,premultiplied_alpha_fragment:Of,project_vertex:Bf,dithering_fragment:zf,dithering_pars_fragment:Gf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:Xf,shadowmap_vertex:$f,shadowmask_pars_fragment:Yf,skinbase_vertex:qf,skinning_pars_vertex:Kf,skinning_vertex:jf,skinnormal_vertex:Zf,specularmap_fragment:Jf,specularmap_pars_fragment:Qf,tonemapping_fragment:tp,tonemapping_pars_fragment:ep,transmission_fragment:np,transmission_pars_fragment:ip,uv_pars_fragment:sp,uv_pars_vertex:rp,uv_vertex:ap,worldpos_vertex:op,background_vert:cp,background_frag:lp,backgroundCube_vert:hp,backgroundCube_frag:dp,cube_vert:up,cube_frag:fp,depth_vert:pp,depth_frag:mp,distanceRGBA_vert:gp,distanceRGBA_frag:vp,equirect_vert:xp,equirect_frag:yp,linedashed_vert:_p,linedashed_frag:Mp,meshbasic_vert:Sp,meshbasic_frag:wp,meshlambert_vert:bp,meshlambert_frag:Ep,meshmatcap_vert:Tp,meshmatcap_frag:Ap,meshnormal_vert:Cp,meshnormal_frag:Rp,meshphong_vert:Pp,meshphong_frag:Ip,meshphysical_vert:Lp,meshphysical_frag:Dp,meshtoon_vert:Up,meshtoon_frag:Np,points_vert:kp,points_frag:Fp,shadow_vert:Op,shadow_frag:Bp,sprite_vert:zp,sprite_frag:Gp},lt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Dn={basic:{uniforms:Ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new mt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ke([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ke([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new mt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ke([lt.points,lt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ke([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ke([lt.common,lt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ke([lt.sprite,lt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ke([lt.common,lt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ke([lt.lights,lt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Dn.physical={uniforms:Ke([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const ur={r:0,b:0,g:0},yi=new yn,Hp=new te;function Vp(s,t,e,n,i,r,a){const o=new mt(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const x=m(_);x===null?p(o,c):x&&x.isColor&&(p(x,1),y=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){const x=m(y);x&&(x.isCubeTexture||x.mapping===Wr)?(h===void 0&&(h=new q(new ot(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:ds(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),yi.copy(y.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(yi)),h.material.toneMapped=Jt.getTransfer(x.colorSpace)!==oe,(d!==x||u!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new q(new vn(2,2),new Zn({name:"BackgroundMaterial",uniforms:ds(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(x.colorSpace)!==oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(ur,fh(s)),n.buffers.color.setClear(ur.r,ur.g,ur.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:v,addToRenderList:g}}function Wp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(S,R,O,N,V){let Y=!1;const X=d(N,O,R);r!==X&&(r=X,l(r.object)),Y=f(S,N,O,V),Y&&m(S,N,O,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(S,R,O,N),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function d(S,R,O){const N=O.wireframe===!0;let V=n[S.id];V===void 0&&(V={},n[S.id]=V);let Y=V[R.id];Y===void 0&&(Y={},V[R.id]=Y);let X=Y[N];return X===void 0&&(X=u(c()),Y[N]=X),X}function u(S){const R=[],O=[],N=[];for(let V=0;V<e;V++)R[V]=0,O[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,R,O,N){const V=r.attributes,Y=R.attributes;let X=0;const K=O.getAttributes();for(const G in K)if(K[G].location>=0){const ct=V[G];let it=Y[G];if(it===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),ct===void 0||ct.attribute!==it||it&&ct.data!==it.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function m(S,R,O,N){const V={},Y=R.attributes;let X=0;const K=O.getAttributes();for(const G in K)if(K[G].location>=0){let ct=Y[G];ct===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor));const it={};it.attribute=ct,ct&&ct.data&&(it.data=ct.data),V[G]=it,X++}r.attributes=V,r.attributesNum=X,r.index=N}function v(){const S=r.newAttributes;for(let R=0,O=S.length;R<O;R++)S[R]=0}function g(S){p(S,0)}function p(S,R){const O=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;O[S]=1,N[S]===0&&(s.enableVertexAttribArray(S),N[S]=1),V[S]!==R&&(s.vertexAttribDivisor(S,R),V[S]=R)}function _(){const S=r.newAttributes,R=r.enabledAttributes;for(let O=0,N=R.length;O<N;O++)R[O]!==S[O]&&(s.disableVertexAttribArray(O),R[O]=0)}function y(S,R,O,N,V,Y,X){X===!0?s.vertexAttribIPointer(S,R,O,V,Y):s.vertexAttribPointer(S,R,O,N,V,Y)}function x(S,R,O,N){v();const V=N.attributes,Y=O.getAttributes(),X=R.defaultAttributeValues;for(const K in Y){const G=Y[K];if(G.location>=0){let nt=V[K];if(nt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const ct=nt.normalized,it=nt.itemSize,Mt=t.get(nt);if(Mt===void 0)continue;const Ot=Mt.buffer,W=Mt.type,tt=Mt.bytesPerElement,vt=W===s.INT||W===s.UNSIGNED_INT||nt.gpuType===Bo;if(nt.isInterleavedBufferAttribute){const ht=nt.data,St=ht.stride,yt=nt.offset;if(ht.isInstancedInterleavedBuffer){for(let Dt=0;Dt<G.locationSize;Dt++)p(G.location+Dt,ht.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Dt=0;Dt<G.locationSize;Dt++)g(G.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,Ot);for(let Dt=0;Dt<G.locationSize;Dt++)y(G.location+Dt,it/G.locationSize,W,ct,St*tt,(yt+it/G.locationSize*Dt)*tt,vt)}else{if(nt.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)p(G.location+ht,nt.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Ot);for(let ht=0;ht<G.locationSize;ht++)y(G.location+ht,it/G.locationSize,W,ct,it*tt,it/G.locationSize*ht*tt,vt)}}else if(X!==void 0){const ct=X[K];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(G.location,ct);break;case 3:s.vertexAttrib3fv(G.location,ct);break;case 4:s.vertexAttrib4fv(G.location,ct);break;default:s.vertexAttrib1fv(G.location,ct)}}}}_()}function L(){I();for(const S in n){const R=n[S];for(const O in R){const N=R[O];for(const V in N)h(N[V].object),delete N[V];delete R[O]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const O in R){const N=R[O];for(const V in N)h(N[V].object),delete N[V];delete R[O]}delete n[S.id]}function C(S){for(const R in n){const O=n[R];if(O[S.id]===void 0)continue;const N=O[S.id];for(const V in N)h(N[V].object),delete N[V];delete O[S.id]}}function I(){b(),a=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Xp(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function $p(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==Tn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==jn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==kn&&!I)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:L,maxSamples:E}}function Yp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Si,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{const _=r?0:n,y=_*4;let x=p.clippingState||null;c.value=x,x=h(m,u,y,f);for(let L=0;L!==y;++L)x[L]=e[L];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)a.copy(d[y]).applyMatrix4(_,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function qp(s){let t=new WeakMap;function e(a,o){return o===Za?a.mapping=as:o===Ja&&(a.mapping=os),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Za||o===Ja)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new su(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class vh extends ph{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Qi=4,Bc=[.125,.215,.35,.446,.526,.582],Ei=20,_a=new vh,zc=new mt;let Ma=null,Sa=0,wa=0,ba=!1;const wi=(1+Math.sqrt(5))/2,Yi=1/wi,Gc=[new A(-wi,Yi,0),new A(wi,Yi,0),new A(-Yi,0,wi),new A(Yi,0,wi),new A(0,wi,-Yi),new A(0,wi,Yi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,Sa,wa),this._renderer.xr.enabled=ba,t.scissorTest=!1,fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Ws,format:Tn,colorSpace:us,depthBuffer:!1},i=Vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(r)),this._blurMaterial=jp(r,t,e)}return i}_compileMaterial(t){const e=new q(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,n,i){const o=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(zc),h.toneMapping=di,h.autoClear=!1;const f=new $e({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new q(new ot,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(zc),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const y=this._cubeSize;fr(i,_*y,p>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===as||t.mapping===os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new q(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;fr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,_a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gc[(i-r-1)%Gc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new q(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ei-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Ei;g>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ei}`);const p=[];let _=0;for(let C=0;C<Ei;++C){const I=C/v,b=Math.exp(-I*I/2);p.push(b),C===0?_+=b:C<g&&(_+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const x=this._sizeLods[i],L=3*x*(i>y-Qi?i-y+Qi:0),E=4*(this._cubeSize-x);fr(e,L,E,3*x,2*x),c.setRenderTarget(e),c.render(d,_a)}}function Kp(s){const t=[],e=[],n=[];let i=s;const r=s-Qi+1+Bc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Qi?c=Bc[a-s+Qi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let E=0;E<f;E++){const C=E%3*2/3-1,I=E>2?0:-1,b=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];_.set(b,v*m*E),y.set(u,g*m*E);const S=[E,E,E,E,E,E];x.set(S,p*m*E)}const L=new xe;L.setAttribute("position",new nn(_,v)),L.setAttribute("uv",new nn(y,g)),L.setAttribute("faceIndex",new nn(x,p)),t.push(L),i>Qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vc(s,t,e){const n=new Ci(s,t,e);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function jp(s,t,e){const n=new Float32Array(Ei),i=new A(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Wc(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Xc(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function qo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Za||c===Ja,h=c===as||c===os;if(l||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Hc(s)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Hc(s)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Jp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qp(s,t,e,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const m in u)t.update(u[m],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){const L=_[y+0],E=_[y+1],C=_[y+2];u.push(L,E,E,C,C,L)}}else if(m!==void 0){const _=m.array;v=m.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const L=y+0,E=y+1,C=y+2;u.push(L,E,E,C,C,L)}}else return;const g=new(ah(u)?uh:dh)(u,1);g.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function tm(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function em(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function nm(s,t,e){const n=new WeakMap,i=new he;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let L=o.attributes.position.count*x,E=1;L>t.maxTextureSize&&(E=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const C=new Float32Array(L*E*4*d),I=new ch(C,L,E,d);I.type=kn,I.needsUpdate=!0;const b=x*4;for(let R=0;R<d;R++){const O=p[R],N=_[R],V=y[R],Y=L*E*4*R;for(let X=0;X<O.count;X++){const K=X*b;m===!0&&(i.fromBufferAttribute(O,X),C[Y+K+0]=i.x,C[Y+K+1]=i.y,C[Y+K+2]=i.z,C[Y+K+3]=0),v===!0&&(i.fromBufferAttribute(N,X),C[Y+K+4]=i.x,C[Y+K+5]=i.y,C[Y+K+6]=i.z,C[Y+K+7]=0),g===!0&&(i.fromBufferAttribute(V,X),C[Y+K+8]=i.x,C[Y+K+9]=i.y,C[Y+K+10]=i.z,C[Y+K+11]=V.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new at(L,E)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function im(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class xh extends Ye{constructor(t,e,n,i,r,a,o,c,l,h=ns){if(h!==ns&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Ai),n===void 0&&h===hs&&(n=ls),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const yh=new Ye,$c=new xh(1,1),_h=new ch,Mh=new Hd,Sh=new mh,Yc=[],qc=[],Kc=new Float32Array(16),jc=new Float32Array(9),Zc=new Float32Array(4);function ps(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Yc[i];if(r===void 0&&(r=new Float32Array(i),Yc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function $r(s,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function sm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function cm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Zc.set(n),s.uniformMatrix2fv(this.addr,!1,Zc),Ue(e,n)}}function lm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;jc.set(n),s.uniformMatrix3fv(this.addr,!1,jc),Ue(e,n)}}function hm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Kc.set(n),s.uniformMatrix4fv(this.addr,!1,Kc),Ue(e,n)}}function dm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?($c.compareFunction=rh,r=$c):r=yh,e.setTexture2D(t||r,i)}function _m(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mh,i)}function Mm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Sh,i)}function Sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_h,i)}function wm(s){switch(s){case 5126:return sm;case 35664:return rm;case 35665:return am;case 35666:return om;case 35674:return cm;case 35675:return lm;case 35676:return hm;case 5124:case 35670:return dm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return vm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return Sm}}function bm(s,t){s.uniform1fv(this.addr,t)}function Em(s,t){const e=ps(t,this.size,2);s.uniform2fv(this.addr,e)}function Tm(s,t){const e=ps(t,this.size,3);s.uniform3fv(this.addr,e)}function Am(s,t){const e=ps(t,this.size,4);s.uniform4fv(this.addr,e)}function Cm(s,t){const e=ps(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rm(s,t){const e=ps(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pm(s,t){const e=ps(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Im(s,t){s.uniform1iv(this.addr,t)}function Lm(s,t){s.uniform2iv(this.addr,t)}function Dm(s,t){s.uniform3iv(this.addr,t)}function Um(s,t){s.uniform4iv(this.addr,t)}function Nm(s,t){s.uniform1uiv(this.addr,t)}function km(s,t){s.uniform2uiv(this.addr,t)}function Fm(s,t){s.uniform3uiv(this.addr,t)}function Om(s,t){s.uniform4uiv(this.addr,t)}function Bm(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||yh,r[a])}function zm(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Mh,r[a])}function Gm(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Sh,r[a])}function Hm(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||_h,r[a])}function Vm(s){switch(s){case 5126:return bm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Cm;case 35675:return Rm;case 35676:return Pm;case 5124:case 35670:return Im;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return km;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Hm}}class Wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wm(e.type)}}class Xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vm(e.type)}}class $m{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function Jc(s,t){s.seq.push(t),s.map[t.id]=t}function Ym(s,t,e){const n=s.name,i=n.length;for(Ea.lastIndex=0;;){const r=Ea.exec(n),a=Ea.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Jc(e,l===void 0?new Wm(o,s,t):new Xm(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new $m(o),Jc(e,d)),e=d}}}class Ur{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Ym(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Qc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const qm=37297;let Km=0;function jm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const tl=new Vt;function Zm(s){Jt._getMatrix(tl,Jt.workingColorSpace,s);const t=`mat3( ${tl.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Xr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function el(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+jm(s.getShaderSource(t),a)}else return i}function Jm(s,t){const e=Zm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qm(s,t){let e;switch(t){case md:e="Linear";break;case gd:e="Reinhard";break;case vd:e="Cineon";break;case ja:e="ACESFilmic";break;case yd:e="AgX";break;case _d:e="Neutral";break;case xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pr=new A;function t0(){Jt.getLuminanceCoefficients(pr);const s=pr.x.toFixed(4),t=pr.y.toFixed(4),e=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function n0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ls(s){return s!==""}function nl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function il(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Co(s){return s.replace(s0,a0)}const r0=new Map;function a0(s,t){let e=$t[t];if(e===void 0){const n=r0.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Co(e)}const o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(s){return s.replace(o0,c0)}function c0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function rl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function l0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===za?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function h0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case as:case os:t="ENVMAP_TYPE_CUBE";break;case Wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function u0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case pd:t="ENVMAP_BLENDING_ADD";break}return t}function f0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function p0(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=l0(e),l=h0(e),h=d0(e),d=u0(e),u=f0(e),f=e0(e),m=n0(r),v=i.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ls).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(g=[rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?$t.tonemapping_pars_fragment:"",e.toneMapping!==di?Qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Jm("linearToOutputTexel",e.outputColorSpace),t0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),a=Co(a),a=nl(a,e),a=il(a,e),o=Co(o),o=nl(o,e),o=il(o,e),a=sl(a),o=sl(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+g+a,x=_+p+o,L=Qc(i,i.VERTEX_SHADER,y),E=Qc(i,i.FRAGMENT_SHADER,x);i.attachShader(v,L),i.attachShader(v,E),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(R){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(L).trim(),V=i.getShaderInfoLog(E).trim();let Y=!0,X=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,L,E);else{const K=el(i,L,"vertex"),G=el(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+K+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||V==="")&&(X=!1);X&&(R.diagnostics={runnable:Y,programLog:O,vertexShader:{log:N,prefix:g},fragmentShader:{log:V,prefix:p}})}i.deleteShader(L),i.deleteShader(E),I=new Ur(i,v),b=i0(i,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,qm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=E,this}let m0=0;class g0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new v0(t),e.set(t,n)),n}}class v0{constructor(t){this.id=m0++,this.code=t,this.usedTimes=0}}function x0(s,t,e,n,i,r,a){const o=new lh,c=new g0,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,R,O,N){const V=O.fog,Y=N.geometry,X=b.isMeshStandardMaterial?O.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),G=K&&K.mapping===Wr?K.image.height:null,nt=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ct=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,it=ct!==void 0?ct.length:0;let Mt=0;Y.morphAttributes.position!==void 0&&(Mt=1),Y.morphAttributes.normal!==void 0&&(Mt=2),Y.morphAttributes.color!==void 0&&(Mt=3);let Ot,W,tt,vt;if(nt){const re=Dn[nt];Ot=re.vertexShader,W=re.fragmentShader}else Ot=b.vertexShader,W=b.fragmentShader,c.update(b),tt=c.getVertexShaderID(b),vt=c.getFragmentShaderID(b);const ht=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),yt=N.isInstancedMesh===!0,Dt=N.isBatchedMesh===!0,Bt=!!b.map,zt=!!b.matcap,se=!!K,U=!!b.aoMap,ln=!!b.lightMap,Yt=!!b.bumpMap,qt=!!b.normalMap,Lt=!!b.displacementMap,pe=!!b.emissiveMap,It=!!b.metalnessMap,T=!!b.roughnessMap,M=b.anisotropy>0,B=b.clearcoat>0,Z=b.dispersion>0,et=b.iridescence>0,j=b.sheen>0,Rt=b.transmission>0,ut=M&&!!b.anisotropyMap,_t=B&&!!b.clearcoatMap,jt=B&&!!b.clearcoatNormalMap,st=B&&!!b.clearcoatRoughnessMap,wt=et&&!!b.iridescenceMap,Ut=et&&!!b.iridescenceThicknessMap,Nt=j&&!!b.sheenColorMap,bt=j&&!!b.sheenRoughnessMap,Kt=!!b.specularMap,Xt=!!b.specularColorMap,de=!!b.specularIntensityMap,D=Rt&&!!b.transmissionMap,dt=Rt&&!!b.thicknessMap,$=!!b.gradientMap,J=!!b.alphaMap,gt=b.alphaTest>0,ft=!!b.alphaHash,Gt=!!b.extensions;let Me=di;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Me=s.toneMapping);const He={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:Ot,fragmentShader:W,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:vt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&N._colorsTexture!==null,instancing:yt,instancingColor:yt&&N.instanceColor!==null,instancingMorph:yt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:us,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:zt,envMap:se,envMapMode:se&&K.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:ln,bumpMap:Yt,normalMap:qt,displacementMap:u&&Lt,emissiveMap:pe,normalMapObjectSpace:qt&&b.normalMapType===bd,normalMapTangentSpace:qt&&b.normalMapType===sh,metalnessMap:It,roughnessMap:T,anisotropy:M,anisotropyMap:ut,clearcoat:B,clearcoatMap:_t,clearcoatNormalMap:jt,clearcoatRoughnessMap:st,dispersion:Z,iridescence:et,iridescenceMap:wt,iridescenceThicknessMap:Ut,sheen:j,sheenColorMap:Nt,sheenRoughnessMap:bt,specularMap:Kt,specularColorMap:Xt,specularIntensityMap:de,transmission:Rt,transmissionMap:D,thicknessMap:dt,gradientMap:$,opaque:b.transparent===!1&&b.blending===es&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:gt,alphaHash:ft,combine:b.combine,mapUv:Bt&&v(b.map.channel),aoMapUv:U&&v(b.aoMap.channel),lightMapUv:ln&&v(b.lightMap.channel),bumpMapUv:Yt&&v(b.bumpMap.channel),normalMapUv:qt&&v(b.normalMap.channel),displacementMapUv:Lt&&v(b.displacementMap.channel),emissiveMapUv:pe&&v(b.emissiveMap.channel),metalnessMapUv:It&&v(b.metalnessMap.channel),roughnessMapUv:T&&v(b.roughnessMap.channel),anisotropyMapUv:ut&&v(b.anisotropyMap.channel),clearcoatMapUv:_t&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(b.sheenRoughnessMap.channel),specularMapUv:Kt&&v(b.specularMap.channel),specularColorMapUv:Xt&&v(b.specularColorMap.channel),specularIntensityMapUv:de&&v(b.specularIntensityMap.channel),transmissionMapUv:D&&v(b.transmissionMap.channel),thicknessMapUv:dt&&v(b.thicknessMap.channel),alphaMapUv:J&&v(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(qt||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(Bt||J),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:St,skinning:N.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&Jt.getTransfer(b.map.colorSpace)===oe,decodeVideoTextureEmissive:pe&&b.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(b.emissiveMap.colorSpace)===oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Te,flipSided:b.side===Qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(S,b),y(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const S=m[b.type];let R;if(S){const O=Dn[S];R=tu.clone(O.uniforms)}else R=b.uniforms;return R}function L(b,S){let R;for(let O=0,N=h.length;O<N;O++){const V=h[O];if(V.cacheKey===S){R=V,++R.usedTimes;break}}return R===void 0&&(R=new p0(s,S,b,r),h.push(R)),R}function E(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){c.remove(b)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:L,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:I}}function y0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function _0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function al(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ol(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,m,v,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function o(d,u,f,m,v,g){const p=a(d,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,m,v,g){const p=a(d,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||_0),n.length>1&&n.sort(u||al),i.length>1&&i.sort(u||al)}function h(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function M0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new ol,s.set(n,[a])):i>=r.length?(a=new ol,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function S0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new mt};break;case"SpotLight":e={position:new A,direction:new A,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function w0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let b0=0;function E0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function T0(s){const t=new S0,e=w0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const i=new A,r=new te,a=new te;function o(l){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,_=0,y=0,x=0,L=0,E=0,C=0;l.sort(E0);for(let b=0,S=l.length;b<S;b++){const R=l[b],O=R.color,N=R.intensity,V=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*N,d+=O.g*N,u+=O.b*N;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],N);C++}else if(R.isDirectionalLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,G=e.get(R);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=R.shadow.matrix,_++}n.directional[f]=X,f++}else if(R.isSpotLight){const X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(O).multiplyScalar(N),X.distance=V,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[v]=X;const K=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,K.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=K.matrix,R.castShadow){const G=e.get(R);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=Y,x++}v++}else if(R.isRectAreaLight){const X=t.get(R);X.color.copy(O).multiplyScalar(N),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=X,g++}else if(R.isPointLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){const K=R.shadow,G=e.get(R);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=X,m++}else if(R.isHemisphereLight){const X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(N),X.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==L||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=L,I.numLightProbes=C,n.version=b0++)}function c(l,h){let d=0,u=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const y=l[p];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function cl(s){const t=new T0(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function A0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new cl(s),t.set(i,[o])):r>=a.length?(o=new cl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class C0 extends fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class R0 extends fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function L0(s,t,e){let n=new Yo;const i=new at,r=new at,a=new he,o=new C0({depthPacking:wd}),c=new R0,l={},h=e.maxTextureSize,d={[ui]:Qe,[Qe]:ui,[Te]:Te},u=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:P0,fragmentShader:I0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new xe;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new q(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let p=this.type;this.render=function(E,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),O=s.state;O.setBlending(hi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const N=p!==Xn&&this.type===Xn,V=p===Xn&&this.type!==Xn;for(let Y=0,X=E.length;Y<X;Y++){const K=E[Y],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const nt=G.getFrameExtents();if(i.multiply(nt),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,G.mapSize.y=r.y)),G.map===null||N===!0||V===!0){const it=this.type!==Xn?{minFilter:on,magFilter:on}:{};G.map!==null&&G.map.dispose(),G.map=new Ci(i.x,i.y,it),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ct=G.getViewportCount();for(let it=0;it<ct;it++){const Mt=G.getViewport(it);a.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),O.viewport(a),G.updateMatrices(K,it),n=G.getFrustum(),x(C,I,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Xn&&_(G,I),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,S,R)};function _(E,C){const I=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ci(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,I,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,I,f,v,null)}function y(E,C,I,b){let S=null;const R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)S=R;else if(S=I.isPointLight===!0?c:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const O=S.uuid,N=C.uuid;let V=l[O];V===void 0&&(V={},l[O]=V);let Y=V[N];Y===void 0&&(Y=S.clone(),V[N]=Y,C.addEventListener("dispose",L)),S=Y}if(S.visible=C.visible,S.wireframe=C.wireframe,b===Xn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=s.properties.get(S);O.light=I}return S}function x(E,C,I,b,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Xn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const N=t.update(E),V=E.material;if(Array.isArray(V)){const Y=N.groups;for(let X=0,K=Y.length;X<K;X++){const G=Y[X],nt=V[G.materialIndex];if(nt&&nt.visible){const ct=y(E,nt,b,S);E.onBeforeShadow(s,E,C,I,N,ct,G),s.renderBufferDirect(I,null,N,ct,E,G),E.onAfterShadow(s,E,C,I,N,ct,G)}}}else if(V.visible){const Y=y(E,V,b,S);E.onBeforeShadow(s,E,C,I,N,Y,null),s.renderBufferDirect(I,null,N,Y,E,null),E.onAfterShadow(s,E,C,I,N,Y,null)}}const O=E.children;for(let N=0,V=O.length;N<V;N++)x(O[N],C,I,b,S)}function L(E){E.target.removeEventListener("dispose",L);for(const I in l){const b=l[I],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const D0={[Va]:Wa,[Xa]:qa,[$a]:Ka,[rs]:Ya,[Wa]:Va,[qa]:Xa,[Ka]:$a,[Ya]:rs};function U0(s,t){function e(){let D=!1;const dt=new he;let $=null;const J=new he(0,0,0,0);return{setMask:function(gt){$!==gt&&!D&&(s.colorMask(gt,gt,gt,gt),$=gt)},setLocked:function(gt){D=gt},setClear:function(gt,ft,Gt,Me,He){He===!0&&(gt*=Me,ft*=Me,Gt*=Me),dt.set(gt,ft,Gt,Me),J.equals(dt)===!1&&(s.clearColor(gt,ft,Gt,Me),J.copy(dt))},reset:function(){D=!1,$=null,J.set(-1,0,0,0)}}}function n(){let D=!1,dt=!1,$=null,J=null,gt=null;return{setReversed:function(ft){if(dt!==ft){const Gt=t.get("EXT_clip_control");dt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const Me=gt;gt=null,this.setClear(Me)}dt=ft},getReversed:function(){return dt},setTest:function(ft){ft?ht(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(ft){$!==ft&&!D&&(s.depthMask(ft),$=ft)},setFunc:function(ft){if(dt&&(ft=D0[ft]),J!==ft){switch(ft){case Va:s.depthFunc(s.NEVER);break;case Wa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case rs:s.depthFunc(s.LEQUAL);break;case $a:s.depthFunc(s.EQUAL);break;case Ya:s.depthFunc(s.GEQUAL);break;case qa:s.depthFunc(s.GREATER);break;case Ka:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=ft}},setLocked:function(ft){D=ft},setClear:function(ft){gt!==ft&&(dt&&(ft=1-ft),s.clearDepth(ft),gt=ft)},reset:function(){D=!1,$=null,J=null,gt=null,dt=!1}}}function i(){let D=!1,dt=null,$=null,J=null,gt=null,ft=null,Gt=null,Me=null,He=null;return{setTest:function(re){D||(re?ht(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(re){dt!==re&&!D&&(s.stencilMask(re),dt=re)},setFunc:function(re,_n,On){($!==re||J!==_n||gt!==On)&&(s.stencilFunc(re,_n,On),$=re,J=_n,gt=On)},setOp:function(re,_n,On){(ft!==re||Gt!==_n||Me!==On)&&(s.stencilOp(re,_n,On),ft=re,Gt=_n,Me=On)},setLocked:function(re){D=re},setClear:function(re){He!==re&&(s.clearStencil(re),He=re)},reset:function(){D=!1,dt=null,$=null,J=null,gt=null,ft=null,Gt=null,Me=null,He=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,L=null,E=null,C=new mt(0,0,0),I=0,b=!1,S=null,R=null,O=null,N=null,V=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=K>=2);let nt=null,ct={};const it=s.getParameter(s.SCISSOR_BOX),Mt=s.getParameter(s.VIEWPORT),Ot=new he().fromArray(it),W=new he().fromArray(Mt);function tt(D,dt,$,J){const gt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(D,ft),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<$;Gt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(dt+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return ft}const vt={};vt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(rs),Yt(!1),qt(pc),ht(s.CULL_FACE),U(hi);function ht(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function St(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function yt(D,dt){return d[D]!==dt?(s.bindFramebuffer(D,dt),d[D]=dt,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=dt),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Dt(D,dt){let $=f,J=!1;if(D){$=u.get(dt),$===void 0&&($=[],u.set(dt,$));const gt=D.textures;if($.length!==gt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Gt=gt.length;ft<Gt;ft++)$[ft]=s.COLOR_ATTACHMENT0+ft;$.length=gt.length,J=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,J=!0);J&&s.drawBuffers($)}function Bt(D){return m!==D?(s.useProgram(D),m=D,!0):!1}const zt={[bi]:s.FUNC_ADD,[jh]:s.FUNC_SUBTRACT,[Zh]:s.FUNC_REVERSE_SUBTRACT};zt[Jh]=s.MIN,zt[Qh]=s.MAX;const se={[td]:s.ZERO,[ed]:s.ONE,[nd]:s.SRC_COLOR,[Ga]:s.SRC_ALPHA,[cd]:s.SRC_ALPHA_SATURATE,[ad]:s.DST_COLOR,[sd]:s.DST_ALPHA,[id]:s.ONE_MINUS_SRC_COLOR,[Ha]:s.ONE_MINUS_SRC_ALPHA,[od]:s.ONE_MINUS_DST_COLOR,[rd]:s.ONE_MINUS_DST_ALPHA,[ld]:s.CONSTANT_COLOR,[hd]:s.ONE_MINUS_CONSTANT_COLOR,[dd]:s.CONSTANT_ALPHA,[ud]:s.ONE_MINUS_CONSTANT_ALPHA};function U(D,dt,$,J,gt,ft,Gt,Me,He,re){if(D===hi){v===!0&&(St(s.BLEND),v=!1);return}if(v===!1&&(ht(s.BLEND),v=!0),D!==Kh){if(D!==g||re!==b){if((p!==bi||x!==bi)&&(s.blendEquation(s.FUNC_ADD),p=bi,x=bi),re)switch(D){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFunc(s.ONE,s.ONE);break;case mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,L=null,E=null,C.set(0,0,0),I=0,g=D,b=re}return}gt=gt||dt,ft=ft||$,Gt=Gt||J,(dt!==p||gt!==x)&&(s.blendEquationSeparate(zt[dt],zt[gt]),p=dt,x=gt),($!==_||J!==y||ft!==L||Gt!==E)&&(s.blendFuncSeparate(se[$],se[J],se[ft],se[Gt]),_=$,y=J,L=ft,E=Gt),(Me.equals(C)===!1||He!==I)&&(s.blendColor(Me.r,Me.g,Me.b,He),C.copy(Me),I=He),g=D,b=!1}function ln(D,dt){D.side===Te?St(s.CULL_FACE):ht(s.CULL_FACE);let $=D.side===Qe;dt&&($=!$),Yt($),D.blending===es&&D.transparent===!1?U(hi):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const J=D.stencilWrite;o.setTest(J),J&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),pe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(D){S!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),S=D)}function qt(D){D!==Yh?(ht(s.CULL_FACE),D!==R&&(D===pc?s.cullFace(s.BACK):D===qh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),R=D}function Lt(D){D!==O&&(X&&s.lineWidth(D),O=D)}function pe(D,dt,$){D?(ht(s.POLYGON_OFFSET_FILL),(N!==dt||V!==$)&&(s.polygonOffset(dt,$),N=dt,V=$)):St(s.POLYGON_OFFSET_FILL)}function It(D){D?ht(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function T(D){D===void 0&&(D=s.TEXTURE0+Y-1),nt!==D&&(s.activeTexture(D),nt=D)}function M(D,dt,$){$===void 0&&(nt===null?$=s.TEXTURE0+Y-1:$=nt);let J=ct[$];J===void 0&&(J={type:void 0,texture:void 0},ct[$]=J),(J.type!==D||J.texture!==dt)&&(nt!==$&&(s.activeTexture($),nt=$),s.bindTexture(D,dt||vt[D]),J.type=D,J.texture=dt)}function B(){const D=ct[nt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function jt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ut(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(D){Ot.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ot.copy(D))}function bt(D){W.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),W.copy(D))}function Kt(D,dt){let $=l.get(dt);$===void 0&&($=new WeakMap,l.set(dt,$));let J=$.get(D);J===void 0&&(J=s.getUniformBlockIndex(dt,D.name),$.set(D,J))}function Xt(D,dt){const J=l.get(dt).get(D);c.get(dt)!==J&&(s.uniformBlockBinding(dt,J,D.__bindingPointIndex),c.set(dt,J))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ct={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,L=null,E=null,C=new mt(0,0,0),I=0,b=!1,S=null,R=null,O=null,N=null,V=null,Ot.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:St,bindFramebuffer:yt,drawBuffers:Dt,useProgram:Bt,setBlending:U,setMaterial:ln,setFlipSided:Yt,setCullFace:qt,setLineWidth:Lt,setPolygonOffset:pe,setScissorTest:It,activeTexture:T,bindTexture:M,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:et,texImage2D:wt,texImage3D:Ut,updateUBOMapping:Kt,uniformBlockBinding:Xt,texStorage2D:jt,texStorage3D:st,texSubImage2D:j,texSubImage3D:Rt,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Nt,viewport:bt,reset:de}}function ll(s,t,e,n){const i=N0(n);switch(e){case Jl:return s*t;case th:return s*t;case eh:return s*t*2;case Ho:return s*t/i.components*i.byteLength;case Vo:return s*t/i.components*i.byteLength;case nh:return s*t*2/i.components*i.byteLength;case Wo:return s*t*2/i.components*i.byteLength;case Ql:return s*t*3/i.components*i.byteLength;case Tn:return s*t*4/i.components*i.byteLength;case Xo:return s*t*4/i.components*i.byteLength;case Rr:case Pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case eo:case io:return Math.max(s,16)*Math.max(t,8)/4;case to:case no:return Math.max(s,8)*Math.max(t,8)/2;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case lo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Dr:case So:case wo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ih:case bo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Eo:case To:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N0(s){switch(s){case jn:case Kl:return{byteLength:1,components:1};case Os:case jl:case Ws:return{byteLength:2,components:1};case zo:case Go:return{byteLength:2,components:4};case Ai:case Bo:case kn:return{byteLength:4,components:1};case Zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function k0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,M){return f?new OffscreenCanvas(T,M):Or("canvas")}function v(T,M,B){let Z=1;const et=It(T);if((et.width>B||et.height>B)&&(Z=B/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor(Z*et.width),Rt=Math.floor(Z*et.height);d===void 0&&(d=m(j,Rt));const ut=M?m(j,Rt):d;return ut.width=j,ut.height=Rt,ut.getContext("2d").drawImage(T,0,0,j,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+j+"x"+Rt+")."),ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(T,M,B,Z,et=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=M;if(M===s.RED&&(B===s.FLOAT&&(j=s.R32F),B===s.HALF_FLOAT&&(j=s.R16F),B===s.UNSIGNED_BYTE&&(j=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.R8UI),B===s.UNSIGNED_SHORT&&(j=s.R16UI),B===s.UNSIGNED_INT&&(j=s.R32UI),B===s.BYTE&&(j=s.R8I),B===s.SHORT&&(j=s.R16I),B===s.INT&&(j=s.R32I)),M===s.RG&&(B===s.FLOAT&&(j=s.RG32F),B===s.HALF_FLOAT&&(j=s.RG16F),B===s.UNSIGNED_BYTE&&(j=s.RG8)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RG8UI),B===s.UNSIGNED_SHORT&&(j=s.RG16UI),B===s.UNSIGNED_INT&&(j=s.RG32UI),B===s.BYTE&&(j=s.RG8I),B===s.SHORT&&(j=s.RG16I),B===s.INT&&(j=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGB8UI),B===s.UNSIGNED_SHORT&&(j=s.RGB16UI),B===s.UNSIGNED_INT&&(j=s.RGB32UI),B===s.BYTE&&(j=s.RGB8I),B===s.SHORT&&(j=s.RGB16I),B===s.INT&&(j=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),B===s.UNSIGNED_INT&&(j=s.RGBA32UI),B===s.BYTE&&(j=s.RGBA8I),B===s.SHORT&&(j=s.RGBA16I),B===s.INT&&(j=s.RGBA32I)),M===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),M===s.RGBA){const Rt=et?Xr:Jt.getTransfer(Z);B===s.FLOAT&&(j=s.RGBA32F),B===s.HALF_FLOAT&&(j=s.RGBA16F),B===s.UNSIGNED_BYTE&&(j=Rt===oe?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(T,M){let B;return T?M===null||M===Ai||M===ls?B=s.DEPTH24_STENCIL8:M===kn?B=s.DEPTH32F_STENCIL8:M===Os&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===ls?B=s.DEPTH_COMPONENT24:M===kn?B=s.DEPTH_COMPONENT32F:M===Os&&(B=s.DEPTH_COMPONENT16),B}function L(T,M){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==on&&T.minFilter!==Nn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function E(T){const M=T.target;M.removeEventListener("dispose",E),I(M),M.isVideoTexture&&h.delete(M)}function C(T){const M=T.target;M.removeEventListener("dispose",C),S(M)}function I(T){const M=n.get(T);if(M.__webglInit===void 0)return;const B=T.source,Z=u.get(B);if(Z){const et=Z[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(T),Object.keys(Z).length===0&&u.delete(B)}n.remove(T)}function b(T){const M=n.get(T);s.deleteTexture(M.__webglTexture);const B=T.source,Z=u.get(B);delete Z[M.__cacheKey],a.memory.textures--}function S(T){const M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let et=0;et<M.__webglFramebuffer[Z].length;et++)s.deleteFramebuffer(M.__webglFramebuffer[Z][et]);else s.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)s.deleteFramebuffer(M.__webglFramebuffer[Z]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=T.textures;for(let Z=0,et=B.length;Z<et;Z++){const j=n.get(B[Z]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(T)}let R=0;function O(){R=0}function N(){const T=R;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),R+=1,T}function V(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function Y(T,M){const B=n.get(T);if(T.isVideoTexture&&Lt(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(B,T,M);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function X(T,M){const B=n.get(T);if(T.version>0&&B.__version!==T.version){W(B,T,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function K(T,M){const B=n.get(T);if(T.version>0&&B.__version!==T.version){W(B,T,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function G(T,M){const B=n.get(T);if(T.version>0&&B.__version!==T.version){tt(B,T,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}const nt={[cs]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},ct={[on]:s.NEAREST,[Md]:s.NEAREST_MIPMAP_NEAREST,[qs]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[Zr]:s.LINEAR_MIPMAP_NEAREST,[Ti]:s.LINEAR_MIPMAP_LINEAR},it={[Ed]:s.NEVER,[Id]:s.ALWAYS,[Td]:s.LESS,[rh]:s.LEQUAL,[Ad]:s.EQUAL,[Pd]:s.GEQUAL,[Cd]:s.GREATER,[Rd]:s.NOTEQUAL};function Mt(T,M){if(M.type===kn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Nn||M.magFilter===Zr||M.magFilter===qs||M.magFilter===Ti||M.minFilter===Nn||M.minFilter===Zr||M.minFilter===qs||M.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,nt[M.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,nt[M.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,nt[M.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ct[M.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ct[M.minFilter]),M.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,it[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===on||M.minFilter!==qs&&M.minFilter!==Ti||M.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ot(T,M){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",E));const Z=M.source;let et=u.get(Z);et===void 0&&(et={},u.set(Z,et));const j=V(M);if(j!==T.__cacheKey){et[j]===void 0&&(et[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),et[j].usedTimes++;const Rt=et[T.__cacheKey];Rt!==void 0&&(et[T.__cacheKey].usedTimes--,Rt.usedTimes===0&&b(M)),T.__cacheKey=j,T.__webglTexture=et[j].texture}return B}function W(T,M,B){let Z=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=s.TEXTURE_3D);const et=Ot(T,M),j=M.source;e.bindTexture(Z,T.__webglTexture,s.TEXTURE0+B);const Rt=n.get(j);if(j.version!==Rt.__version||et===!0){e.activeTexture(s.TEXTURE0+B);const ut=Jt.getPrimaries(Jt.workingColorSpace),_t=M.colorSpace===li?null:Jt.getPrimaries(M.colorSpace),jt=M.colorSpace===li||ut===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let st=v(M.image,!1,i.maxTextureSize);st=pe(M,st);const wt=r.convert(M.format,M.colorSpace),Ut=r.convert(M.type);let Nt=y(M.internalFormat,wt,Ut,M.colorSpace,M.isVideoTexture);Mt(Z,M);let bt;const Kt=M.mipmaps,Xt=M.isVideoTexture!==!0,de=Rt.__version===void 0||et===!0,D=j.dataReady,dt=L(M,st);if(M.isDepthTexture)Nt=x(M.format===hs,M.type),de&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,Nt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Nt,st.width,st.height,0,wt,Ut,null));else if(M.isDataTexture)if(Kt.length>0){Xt&&de&&e.texStorage2D(s.TEXTURE_2D,dt,Nt,Kt[0].width,Kt[0].height);for(let $=0,J=Kt.length;$<J;$++)bt=Kt[$],Xt?D&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,bt.width,bt.height,wt,Ut,bt.data):e.texImage2D(s.TEXTURE_2D,$,Nt,bt.width,bt.height,0,wt,Ut,bt.data);M.generateMipmaps=!1}else Xt?(de&&e.texStorage2D(s.TEXTURE_2D,dt,Nt,st.width,st.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,wt,Ut,st.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,st.width,st.height,0,wt,Ut,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Xt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Nt,Kt[0].width,Kt[0].height,st.depth);for(let $=0,J=Kt.length;$<J;$++)if(bt=Kt[$],M.format!==Tn)if(wt!==null)if(Xt){if(D)if(M.layerUpdates.size>0){const gt=ll(bt.width,bt.height,M.format,M.type);for(const ft of M.layerUpdates){const Gt=bt.data.subarray(ft*gt/bt.data.BYTES_PER_ELEMENT,(ft+1)*gt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,ft,bt.width,bt.height,1,wt,Gt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,st.depth,wt,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Nt,bt.width,bt.height,st.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,st.depth,wt,Ut,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Nt,bt.width,bt.height,st.depth,0,wt,Ut,bt.data)}else{Xt&&de&&e.texStorage2D(s.TEXTURE_2D,dt,Nt,Kt[0].width,Kt[0].height);for(let $=0,J=Kt.length;$<J;$++)bt=Kt[$],M.format!==Tn?wt!==null?Xt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,bt.width,bt.height,wt,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Nt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?D&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,bt.width,bt.height,wt,Ut,bt.data):e.texImage2D(s.TEXTURE_2D,$,Nt,bt.width,bt.height,0,wt,Ut,bt.data)}else if(M.isDataArrayTexture)if(Xt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Nt,st.width,st.height,st.depth),D)if(M.layerUpdates.size>0){const $=ll(st.width,st.height,M.format,M.type);for(const J of M.layerUpdates){const gt=st.data.subarray(J*$/st.data.BYTES_PER_ELEMENT,(J+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,wt,Ut,gt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,wt,Ut,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,st.width,st.height,st.depth,0,wt,Ut,st.data);else if(M.isData3DTexture)Xt?(de&&e.texStorage3D(s.TEXTURE_3D,dt,Nt,st.width,st.height,st.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,wt,Ut,st.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,st.width,st.height,st.depth,0,wt,Ut,st.data);else if(M.isFramebufferTexture){if(de)if(Xt)e.texStorage2D(s.TEXTURE_2D,dt,Nt,st.width,st.height);else{let $=st.width,J=st.height;for(let gt=0;gt<dt;gt++)e.texImage2D(s.TEXTURE_2D,gt,Nt,$,J,0,wt,Ut,null),$>>=1,J>>=1}}else if(Kt.length>0){if(Xt&&de){const $=It(Kt[0]);e.texStorage2D(s.TEXTURE_2D,dt,Nt,$.width,$.height)}for(let $=0,J=Kt.length;$<J;$++)bt=Kt[$],Xt?D&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,wt,Ut,bt):e.texImage2D(s.TEXTURE_2D,$,Nt,wt,Ut,bt);M.generateMipmaps=!1}else if(Xt){if(de){const $=It(st);e.texStorage2D(s.TEXTURE_2D,dt,Nt,$.width,$.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,Ut,st)}else e.texImage2D(s.TEXTURE_2D,0,Nt,wt,Ut,st);g(M)&&p(Z),Rt.__version=j.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function tt(T,M,B){if(M.image.length!==6)return;const Z=Ot(T,M),et=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+B);const j=n.get(et);if(et.version!==j.__version||Z===!0){e.activeTexture(s.TEXTURE0+B);const Rt=Jt.getPrimaries(Jt.workingColorSpace),ut=M.colorSpace===li?null:Jt.getPrimaries(M.colorSpace),_t=M.colorSpace===li||Rt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const jt=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,wt=[];for(let J=0;J<6;J++)!jt&&!st?wt[J]=v(M.image[J],!0,i.maxCubemapSize):wt[J]=st?M.image[J].image:M.image[J],wt[J]=pe(M,wt[J]);const Ut=wt[0],Nt=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),Kt=y(M.internalFormat,Nt,bt,M.colorSpace),Xt=M.isVideoTexture!==!0,de=j.__version===void 0||Z===!0,D=et.dataReady;let dt=L(M,Ut);Mt(s.TEXTURE_CUBE_MAP,M);let $;if(jt){Xt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Kt,Ut.width,Ut.height);for(let J=0;J<6;J++){$=wt[J].mipmaps;for(let gt=0;gt<$.length;gt++){const ft=$[gt];M.format!==Tn?Nt!==null?Xt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,0,0,ft.width,ft.height,Nt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,Kt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,0,0,ft.width,ft.height,Nt,bt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,Kt,ft.width,ft.height,0,Nt,bt,ft.data)}}}else{if($=M.mipmaps,Xt&&de){$.length>0&&dt++;const J=It(wt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Kt,J.width,J.height)}for(let J=0;J<6;J++)if(st){Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,wt[J].width,wt[J].height,Nt,bt,wt[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,wt[J].width,wt[J].height,0,Nt,bt,wt[J].data);for(let gt=0;gt<$.length;gt++){const Gt=$[gt].image[J].image;Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,0,0,Gt.width,Gt.height,Nt,bt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,Kt,Gt.width,Gt.height,0,Nt,bt,Gt.data)}}else{Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Nt,bt,wt[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,Nt,bt,wt[J]);for(let gt=0;gt<$.length;gt++){const ft=$[gt];Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,0,0,Nt,bt,ft.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,Kt,Nt,bt,ft.image[J])}}}g(M)&&p(s.TEXTURE_CUBE_MAP),j.__version=et.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function vt(T,M,B,Z,et,j){const Rt=r.convert(B.format,B.colorSpace),ut=r.convert(B.type),_t=y(B.internalFormat,Rt,ut,B.colorSpace),jt=n.get(M),st=n.get(B);if(st.__renderTarget=M,!jt.__hasExternalTextures){const wt=Math.max(1,M.width>>j),Ut=Math.max(1,M.height>>j);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,j,_t,wt,Ut,M.depth,0,Rt,ut,null):e.texImage2D(et,j,_t,wt,Ut,0,Rt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),qt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,et,st.__webglTexture,0,Yt(M)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,et,st.__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(T,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,T),M.depthBuffer){const Z=M.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,j=x(M.stencilBuffer,et),Rt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=Yt(M);qt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,j,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,j,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,j,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,T)}else{const Z=M.textures;for(let et=0;et<Z.length;et++){const j=Z[et],Rt=r.convert(j.format,j.colorSpace),ut=r.convert(j.type),_t=y(j.internalFormat,Rt,ut,j.colorSpace),jt=Yt(M);B&&qt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,jt,_t,M.width,M.height):qt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,jt,_t,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,_t,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function St(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);const et=Z.__webglTexture,j=Yt(M);if(M.depthTexture.format===ns)qt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(M.depthTexture.format===hs)qt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function yt(T){const M=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=Z}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");St(M.__webglFramebuffer,T)}else if(B){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=s.createRenderbuffer(),ht(M.__webglDepthbuffer[Z],T,!1);else{const et=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ht(M.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(T,M,B){const Z=n.get(T);M!==void 0&&vt(Z.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&yt(T)}function Bt(T){const M=T.texture,B=n.get(T),Z=n.get(M);T.addEventListener("dispose",C);const et=T.textures,j=T.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=M.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ut]=[];for(let _t=0;_t<M.mipmaps.length;_t++)B.__webglFramebuffer[ut][_t]=s.createFramebuffer()}else B.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)B.__webglFramebuffer[ut]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let ut=0,_t=et.length;ut<_t;ut++){const jt=n.get(et[ut]);jt.__webglTexture===void 0&&(jt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&qt(T)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){const _t=et[ut];B.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ut]);const jt=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),wt=y(_t.internalFormat,jt,st,_t.colorSpace,T.isXRRenderTarget===!0),Ut=Yt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,wt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,B.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)vt(B.__webglFramebuffer[ut][_t],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else vt(B.__webglFramebuffer[ut],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(M)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ut=0,_t=et.length;ut<_t;ut++){const jt=et[ut],st=n.get(jt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),Mt(s.TEXTURE_2D,jt),vt(B.__webglFramebuffer,T,jt,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,0),g(jt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,Z.__webglTexture),Mt(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)vt(B.__webglFramebuffer[_t],T,M,s.COLOR_ATTACHMENT0,ut,_t);else vt(B.__webglFramebuffer,T,M,s.COLOR_ATTACHMENT0,ut,0);g(M)&&p(ut),e.unbindTexture()}T.depthBuffer&&yt(T)}function zt(T){const M=T.textures;for(let B=0,Z=M.length;B<Z;B++){const et=M[B];if(g(et)){const j=_(T),Rt=n.get(et).__webglTexture;e.bindTexture(j,Rt),p(j),e.unbindTexture()}}}const se=[],U=[];function ln(T){if(T.samples>0){if(qt(T)===!1){const M=T.textures,B=T.width,Z=T.height;let et=s.COLOR_BUFFER_BIT;const j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(T),ut=M.length>1;if(ut)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);const jt=n.get(M[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,jt,0)}s.blitFramebuffer(0,0,B,Z,0,0,B,Z,et,s.NEAREST),c===!0&&(se.length=0,U.length=0,se.push(s.COLOR_ATTACHMENT0+_t),T.depthBuffer&&T.resolveDepthBuffer===!1&&(se.push(j),U.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);const jt=n.get(M[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const M=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Yt(T){return Math.min(i.maxSamples,T.samples)}function qt(T){const M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Lt(T){const M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function pe(T,M){const B=T.colorSpace,Z=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==us&&B!==li&&(Jt.getTransfer(B)===oe?(Z!==Tn||et!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function It(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=Dt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=qt}function F0(s,t){function e(n,i=li){let r;const a=Jt.getTransfer(i);if(n===jn)return s.UNSIGNED_BYTE;if(n===zo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return s.BYTE;if(n===jl)return s.SHORT;if(n===Os)return s.UNSIGNED_SHORT;if(n===Bo)return s.INT;if(n===Ai)return s.UNSIGNED_INT;if(n===kn)return s.FLOAT;if(n===Ws)return s.HALF_FLOAT;if(n===Jl)return s.ALPHA;if(n===Ql)return s.RGB;if(n===Tn)return s.RGBA;if(n===th)return s.LUMINANCE;if(n===eh)return s.LUMINANCE_ALPHA;if(n===ns)return s.DEPTH_COMPONENT;if(n===hs)return s.DEPTH_STENCIL;if(n===Ho)return s.RED;if(n===Vo)return s.RED_INTEGER;if(n===nh)return s.RG;if(n===Wo)return s.RG_INTEGER;if(n===Xo)return s.RGBA_INTEGER;if(n===Rr||n===Pr||n===Ir||n===Lr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ao)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oo||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===yo||n===_o||n===Mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dr||n===So||n===wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dr)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===bo||n===Eo||n===To)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class O0 extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Wt extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B0={type:"move"};class Ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class H0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ye,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Zn({vertexShader:z0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new q(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V0 extends fs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const v=new H0,g=e.getContextAttributes();let p=null,_=null;const y=[],x=[],L=new at;let E=null;const C=new Ze;C.viewport=new he;const I=new Ze;I.viewport=new he;const b=[C,I],S=new O0;let R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=y[W];return tt===void 0&&(tt=new Ta,y[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=y[W];return tt===void 0&&(tt=new Ta,y[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=y[W];return tt===void 0&&(tt=new Ta,y[W]=tt),tt.getHandSpace()};function N(W){const tt=x.indexOf(W.inputSource);if(tt===-1)return;const vt=y[tt];vt!==void 0&&(vt.update(W.inputSource,W.frame,l||a),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Y);for(let W=0;W<y.length;W++){const tt=x[W];tt!==null&&(x[W]=null,y[W].disconnect(tt))}R=null,O=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,_=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ci(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,vt=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?hs:ns,vt=g.stencil?ls:Ai);const St={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(St),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Ci(u.textureWidth,u.textureHeight,{format:Tn,type:jn,depthTexture:new xh(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ot.setContext(i),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(W){for(let tt=0;tt<W.removed.length;tt++){const vt=W.removed[tt],ht=x.indexOf(vt);ht>=0&&(x[ht]=null,y[ht].disconnect(vt))}for(let tt=0;tt<W.added.length;tt++){const vt=W.added[tt];let ht=x.indexOf(vt);if(ht===-1){for(let yt=0;yt<y.length;yt++)if(yt>=x.length){x.push(vt),ht=yt;break}else if(x[yt]===null){x[yt]=vt,ht=yt;break}if(ht===-1)break}const St=y[ht];St&&St.connect(vt)}}const X=new A,K=new A;function G(W,tt,vt){X.setFromMatrixPosition(tt.matrixWorld),K.setFromMatrixPosition(vt.matrixWorld);const ht=X.distanceTo(K),St=tt.projectionMatrix.elements,yt=vt.projectionMatrix.elements,Dt=St[14]/(St[10]-1),Bt=St[14]/(St[10]+1),zt=(St[9]+1)/St[5],se=(St[9]-1)/St[5],U=(St[8]-1)/St[0],ln=(yt[8]+1)/yt[0],Yt=Dt*U,qt=Dt*ln,Lt=ht/(-U+ln),pe=Lt*-U;if(tt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(pe),W.translateZ(Lt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),St[10]===-1)W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const It=Dt+Lt,T=Bt+Lt,M=Yt-pe,B=qt+(ht-pe),Z=zt*Bt/T*It,et=se*Bt/T*It;W.projectionMatrix.makePerspective(M,B,Z,et,It,T),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function nt(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let tt=W.near,vt=W.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(vt=v.depthFar)),S.near=I.near=C.near=tt,S.far=I.far=C.far=vt,(R!==S.near||O!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,O=S.far),C.layers.mask=W.layers.mask|2,I.layers.mask=W.layers.mask|4,S.layers.mask=C.layers.mask|I.layers.mask;const ht=W.parent,St=S.cameras;nt(S,ht);for(let yt=0;yt<St.length;yt++)nt(St[yt],ht);St.length===2?G(S,C,I):S.projectionMatrix.copy(C.projectionMatrix),ct(W,S,ht)};function ct(W,tt,vt){vt===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Fr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let it=null;function Mt(W,tt){if(h=tt.getViewerPose(l||a),m=tt,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ht=!1;vt.length!==S.cameras.length&&(S.cameras.length=0,ht=!0);for(let yt=0;yt<vt.length;yt++){const Dt=vt[yt];let Bt=null;if(f!==null)Bt=f.getViewport(Dt);else{const se=d.getViewSubImage(u,Dt);Bt=se.viewport,yt===0&&(t.setRenderTargetTextures(_,se.colorTexture,u.ignoreDepthValues?void 0:se.depthStencilTexture),t.setRenderTarget(_))}let zt=b[yt];zt===void 0&&(zt=new Ze,zt.layers.enable(yt),zt.viewport=new he,b[yt]=zt),zt.matrix.fromArray(Dt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Dt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),yt===0&&(S.matrix.copy(zt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ht===!0&&S.cameras.push(zt)}const St=i.enabledFeatures;if(St&&St.includes("depth-sensing")){const yt=d.getDepthInformation(vt[0]);yt&&yt.isValid&&yt.texture&&v.init(t,yt,i.renderState)}}for(let vt=0;vt<y.length;vt++){const ht=x[vt],St=y[vt];ht!==null&&St!==void 0&&St.update(ht,tt,l||a)}it&&it(W,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}const Ot=new gh;Ot.setAnimationLoop(Mt),this.setAnimationLoop=function(W){it=W},this.dispose=function(){}}}const _i=new yn,W0=new te;function X0(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,_i.copy(x),_i.x*=-1,_i.y*=-1,_i.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),g.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(_i)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $0(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=i[_.id];x===void 0&&(m(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",g));const L=y.program;n.updateUBOMapping(_,L);const E=t.render.frame;r[_.id]!==E&&(u(_),r[_.id]=E)}function h(_){const y=d();_.__bindingPointIndex=y;const x=s.createBuffer(),L=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,L,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const y=i[_.id],x=_.uniforms,L=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,C=x.length;E<C;E++){const I=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,S=I.length;b<S;b++){const R=I[b];if(f(R,E,b,L)===!0){const O=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let Y=0;Y<N.length;Y++){const X=N[Y],K=v(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,O+V,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,V),V+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,x,L){const E=_.value,C=y+"_"+x;if(L[C]===void 0)return typeof E=="number"||typeof E=="boolean"?L[C]=E:L[C]=E.clone(),!0;{const I=L[C];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return L[C]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(_){const y=_.uniforms;let x=0;const L=16;for(let C=0,I=y.length;C<I;C++){const b=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,R=b.length;S<R;S++){const O=b[S],N=Array.isArray(O.value)?O.value:[O.value];for(let V=0,Y=N.length;V<Y;V++){const X=N[V],K=v(X),G=x%L,nt=G%K.boundary,ct=G+nt;x+=nt,ct!==0&&L-ct<K.storage&&(x+=L-ct),O.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=K.storage}}}const E=x%L;return E>0&&(x+=L-E),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class hl{constructor(t={}){const{canvas:e=Ud(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=di,this.toneMappingExposure=1;const x=this;let L=!1,E=0,C=0,I=null,b=-1,S=null;const R=new he,O=new he;let N=null;const V=new mt(0);let Y=0,X=e.width,K=e.height,G=1,nt=null,ct=null;const it=new he(0,0,X,K),Mt=new he(0,0,X,K);let Ot=!1;const W=new Yo;let tt=!1,vt=!1;const ht=new te,St=new te,yt=new A,Dt=new he,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function se(){return I===null?G:1}let U=n;function ln(w,k){return e.getContext(w,k)}try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oo}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){const k="webgl2";if(U=ln(k,w),U===null)throw ln(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Yt,qt,Lt,pe,It,T,M,B,Z,et,j,Rt,ut,_t,jt,st,wt,Ut,Nt,bt,Kt,Xt,de,D;function dt(){Yt=new Jp(U),Yt.init(),Xt=new F0(U,Yt),qt=new $p(U,Yt,t,Xt),Lt=new U0(U,Yt),qt.reverseDepthBuffer&&u&&Lt.buffers.depth.setReversed(!0),pe=new em(U),It=new y0,T=new k0(U,Yt,Lt,It,qt,Xt,pe),M=new qp(x),B=new Zp(x),Z=new ou(U),de=new Wp(U,Z),et=new Qp(U,Z,pe,de),j=new im(U,et,Z,pe),Nt=new nm(U,qt,T),st=new Yp(It),Rt=new x0(x,M,B,Yt,qt,de,st),ut=new X0(x,It),_t=new M0,jt=new A0(Yt),Ut=new Vp(x,M,B,Lt,j,f,c),wt=new L0(x,j,qt),D=new $0(U,pe,qt,Lt),bt=new Xp(U,Yt,pe),Kt=new tm(U,Yt,pe),pe.programs=Rt.programs,x.capabilities=qt,x.extensions=Yt,x.properties=It,x.renderLists=_t,x.shadowMap=wt,x.state=Lt,x.info=pe}dt();const $=new V0(x,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=Yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(X,K,!1))},this.getSize=function(w){return w.set(X,K)},this.setSize=function(w,k,z=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,K=k,e.width=Math.floor(w*G),e.height=Math.floor(k*G),z===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(X*G,K*G).floor()},this.setDrawingBufferSize=function(w,k,z){X=w,K=k,G=z,e.width=Math.floor(w*z),e.height=Math.floor(k*z),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(it)},this.setViewport=function(w,k,z,H){w.isVector4?it.set(w.x,w.y,w.z,w.w):it.set(w,k,z,H),Lt.viewport(R.copy(it).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Mt)},this.setScissor=function(w,k,z,H){w.isVector4?Mt.set(w.x,w.y,w.z,w.w):Mt.set(w,k,z,H),Lt.scissor(O.copy(Mt).multiplyScalar(G).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(w){Lt.setScissorTest(Ot=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(w=!0,k=!0,z=!0){let H=0;if(w){let F=!1;if(I!==null){const rt=I.texture.format;F=rt===Xo||rt===Wo||rt===Vo}if(F){const rt=I.texture.type,pt=rt===jn||rt===Ai||rt===Os||rt===ls||rt===zo||rt===Go,Tt=Ut.getClearColor(),At=Ut.getClearAlpha(),kt=Tt.r,Ht=Tt.g,Ct=Tt.b;pt?(m[0]=kt,m[1]=Ht,m[2]=Ct,m[3]=At,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=kt,v[1]=Ht,v[2]=Ct,v[3]=At,U.clearBufferiv(U.COLOR,0,v))}else H|=U.COLOR_BUFFER_BIT}k&&(H|=U.DEPTH_BUFFER_BIT),z&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),jt.dispose(),It.dispose(),M.dispose(),B.dispose(),j.dispose(),de.dispose(),D.dispose(),Rt.dispose(),$.dispose(),$.removeEventListener("sessionstart",ac),$.removeEventListener("sessionend",oc),pi.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=pe.autoReset,k=wt.enabled,z=wt.autoUpdate,H=wt.needsUpdate,F=wt.type;dt(),pe.autoReset=w,wt.enabled=k,wt.autoUpdate=z,wt.needsUpdate=H,wt.type=F}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Gt(w){const k=w.target;k.removeEventListener("dispose",Gt),Me(k)}function Me(w){He(w),It.remove(w)}function He(w){const k=It.get(w).programs;k!==void 0&&(k.forEach(function(z){Rt.releaseProgram(z)}),w.isShaderMaterial&&Rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,z,H,F,rt){k===null&&(k=Bt);const pt=F.isMesh&&F.matrixWorld.determinant()<0,Tt=Wh(w,k,z,H,F);Lt.setMaterial(H,pt);let At=z.index,kt=1;if(H.wireframe===!0){if(At=et.getWireframeAttribute(z),At===void 0)return;kt=2}const Ht=z.drawRange,Ct=z.attributes.position;let Qt=Ht.start*kt,ue=(Ht.start+Ht.count)*kt;rt!==null&&(Qt=Math.max(Qt,rt.start*kt),ue=Math.min(ue,(rt.start+rt.count)*kt)),At!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,At.count)):Ct!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,Ct.count));const me=ue-Qt;if(me<0||me===1/0)return;de.setup(F,H,Tt,z,At);let tn,ne=bt;if(At!==null&&(tn=Z.get(At),ne=Kt,ne.setIndex(tn)),F.isMesh)H.wireframe===!0?(Lt.setLineWidth(H.wireframeLinewidth*se()),ne.setMode(U.LINES)):ne.setMode(U.TRIANGLES);else if(F.isLine){let Pt=H.linewidth;Pt===void 0&&(Pt=1),Lt.setLineWidth(Pt*se()),F.isLineSegments?ne.setMode(U.LINES):F.isLineLoop?ne.setMode(U.LINE_LOOP):ne.setMode(U.LINE_STRIP)}else F.isPoints?ne.setMode(U.POINTS):F.isSprite&&ne.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ne.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ne.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Pt=F._multiDrawStarts,Bn=F._multiDrawCounts,ie=F._multiDrawCount,Mn=At?Z.get(At).bytesPerElement:1,Di=It.get(H).currentProgram.getUniforms();for(let sn=0;sn<ie;sn++)Di.setValue(U,"_gl_DrawID",sn),ne.render(Pt[sn]/Mn,Bn[sn])}else if(F.isInstancedMesh)ne.renderInstances(Qt,me,F.count);else if(z.isInstancedBufferGeometry){const Pt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Bn=Math.min(z.instanceCount,Pt);ne.renderInstances(Qt,me,Bn)}else ne.render(Qt,me)};function re(w,k,z){w.transparent===!0&&w.side===Te&&w.forceSinglePass===!1?(w.side=Qe,w.needsUpdate=!0,Ys(w,k,z),w.side=ui,w.needsUpdate=!0,Ys(w,k,z),w.side=Te):Ys(w,k,z)}this.compile=function(w,k,z=null){z===null&&(z=w),p=jt.get(z),p.init(k),y.push(p),z.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==z&&w.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const H=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const rt=F.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){const Tt=rt[pt];re(Tt,z,F),H.add(Tt)}else re(rt,z,F),H.add(rt)}),y.pop(),p=null,H},this.compileAsync=function(w,k,z=null){const H=this.compile(w,k,z);return new Promise(F=>{function rt(){if(H.forEach(function(pt){It.get(pt).currentProgram.isReady()&&H.delete(pt)}),H.size===0){F(w);return}setTimeout(rt,10)}Yt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let _n=null;function On(w){_n&&_n(w)}function ac(){pi.stop()}function oc(){pi.start()}const pi=new gh;pi.setAnimationLoop(On),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(w){_n=w,$.setAnimationLoop(w),w===null?pi.stop():pi.start()},$.addEventListener("sessionstart",ac),$.addEventListener("sessionend",oc),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,k,I),p=jt.get(w,y.length),p.init(k),y.push(p),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W.setFromProjectionMatrix(St),vt=this.localClippingEnabled,tt=st.init(this.clippingPlanes,vt),g=_t.get(w,_.length),g.init(),_.push(g),$.enabled===!0&&$.isPresenting===!0){const rt=x.xr.getDepthSensingMesh();rt!==null&&jr(rt,k,-1/0,x.sortObjects)}jr(w,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(nt,ct),zt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,zt&&Ut.addToRenderList(g,w),this.info.render.frame++,tt===!0&&st.beginShadows();const z=p.state.shadowsArray;wt.render(z,w,k),tt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,F=g.transmissive;if(p.setupLights(),k.isArrayCamera){const rt=k.cameras;if(F.length>0)for(let pt=0,Tt=rt.length;pt<Tt;pt++){const At=rt[pt];lc(H,F,w,At)}zt&&Ut.render(w);for(let pt=0,Tt=rt.length;pt<Tt;pt++){const At=rt[pt];cc(g,w,At,At.viewport)}}else F.length>0&&lc(H,F,w,k),zt&&Ut.render(w),cc(g,w,k);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(x,w,k),de.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],tt===!0&&st.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function jr(w,k,z,H){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||W.intersectsSprite(w)){H&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(St);const pt=j.update(w),Tt=w.material;Tt.visible&&g.push(w,pt,Tt,z,Dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||W.intersectsObject(w))){const pt=j.update(w),Tt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Dt.copy(pt.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(St)),Array.isArray(Tt)){const At=pt.groups;for(let kt=0,Ht=At.length;kt<Ht;kt++){const Ct=At[kt],Qt=Tt[Ct.materialIndex];Qt&&Qt.visible&&g.push(w,pt,Qt,z,Dt.z,Ct)}}else Tt.visible&&g.push(w,pt,Tt,z,Dt.z,null)}}const rt=w.children;for(let pt=0,Tt=rt.length;pt<Tt;pt++)jr(rt[pt],k,z,H)}function cc(w,k,z,H){const F=w.opaque,rt=w.transmissive,pt=w.transparent;p.setupLightsView(z),tt===!0&&st.setGlobalState(x.clippingPlanes,z),H&&Lt.viewport(R.copy(H)),F.length>0&&$s(F,k,z),rt.length>0&&$s(rt,k,z),pt.length>0&&$s(pt,k,z),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function lc(w,k,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Ci(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Ws:jn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const rt=p.state.transmissionRenderTarget[H.id],pt=H.viewport||R;rt.setSize(pt.z,pt.w);const Tt=x.getRenderTarget();x.setRenderTarget(rt),x.getClearColor(V),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),zt&&Ut.render(z);const At=x.toneMapping;x.toneMapping=di;const kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),tt===!0&&st.setGlobalState(x.clippingPlanes,H),$s(w,z,H),T.updateMultisampleRenderTarget(rt),T.updateRenderTargetMipmap(rt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Ct=0,Qt=k.length;Ct<Qt;Ct++){const ue=k[Ct],me=ue.object,tn=ue.geometry,ne=ue.material,Pt=ue.group;if(ne.side===Te&&me.layers.test(H.layers)){const Bn=ne.side;ne.side=Qe,ne.needsUpdate=!0,hc(me,z,H,tn,ne,Pt),ne.side=Bn,ne.needsUpdate=!0,Ht=!0}}Ht===!0&&(T.updateMultisampleRenderTarget(rt),T.updateRenderTargetMipmap(rt))}x.setRenderTarget(Tt),x.setClearColor(V,Y),kt!==void 0&&(H.viewport=kt),x.toneMapping=At}function $s(w,k,z){const H=k.isScene===!0?k.overrideMaterial:null;for(let F=0,rt=w.length;F<rt;F++){const pt=w[F],Tt=pt.object,At=pt.geometry,kt=H===null?pt.material:H,Ht=pt.group;Tt.layers.test(z.layers)&&hc(Tt,k,z,At,kt,Ht)}}function hc(w,k,z,H,F,rt){w.onBeforeRender(x,k,z,H,F,rt),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,k,z,H,w,rt),F.transparent===!0&&F.side===Te&&F.forceSinglePass===!1?(F.side=Qe,F.needsUpdate=!0,x.renderBufferDirect(z,k,H,F,w,rt),F.side=ui,F.needsUpdate=!0,x.renderBufferDirect(z,k,H,F,w,rt),F.side=Te):x.renderBufferDirect(z,k,H,F,w,rt),w.onAfterRender(x,k,z,H,F,rt)}function Ys(w,k,z){k.isScene!==!0&&(k=Bt);const H=It.get(w),F=p.state.lights,rt=p.state.shadowsArray,pt=F.state.version,Tt=Rt.getParameters(w,F.state,rt,k,z),At=Rt.getProgramCacheKey(Tt);let kt=H.programs;H.environment=w.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(w.isMeshStandardMaterial?B:M).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",Gt),kt=new Map,H.programs=kt);let Ht=kt.get(At);if(Ht!==void 0){if(H.currentProgram===Ht&&H.lightsStateVersion===pt)return uc(w,Tt),Ht}else Tt.uniforms=Rt.getUniforms(w),w.onBeforeCompile(Tt,x),Ht=Rt.acquireProgram(Tt,At),kt.set(At,Ht),H.uniforms=Tt.uniforms;const Ct=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=st.uniform),uc(w,Tt),H.needsLights=$h(w),H.lightsStateVersion=pt,H.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.directionalShadowMap.value=F.state.directionalShadowMap,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotShadowMap.value=F.state.spotShadowMap,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMap.value=F.state.pointShadowMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ht,H.uniformsList=null,Ht}function dc(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=Ur.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function uc(w,k){const z=It.get(w);z.outputColorSpace=k.outputColorSpace,z.batching=k.batching,z.batchingColor=k.batchingColor,z.instancing=k.instancing,z.instancingColor=k.instancingColor,z.instancingMorph=k.instancingMorph,z.skinning=k.skinning,z.morphTargets=k.morphTargets,z.morphNormals=k.morphNormals,z.morphColors=k.morphColors,z.morphTargetsCount=k.morphTargetsCount,z.numClippingPlanes=k.numClippingPlanes,z.numIntersection=k.numClipIntersection,z.vertexAlphas=k.vertexAlphas,z.vertexTangents=k.vertexTangents,z.toneMapping=k.toneMapping}function Wh(w,k,z,H,F){k.isScene!==!0&&(k=Bt),T.resetTextureUnits();const rt=k.fog,pt=H.isMeshStandardMaterial?k.environment:null,Tt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:us,At=(H.isMeshStandardMaterial?B:M).get(H.envMap||pt),kt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ht=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!z.morphAttributes.position,Qt=!!z.morphAttributes.normal,ue=!!z.morphAttributes.color;let me=di;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(me=x.toneMapping);const tn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ne=tn!==void 0?tn.length:0,Pt=It.get(H),Bn=p.state.lights;if(tt===!0&&(vt===!0||w!==S)){const hn=w===S&&H.id===b;st.setState(H,w,hn)}let ie=!1;H.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Bn.state.version||Pt.outputColorSpace!==Tt||F.isBatchedMesh&&Pt.batching===!1||!F.isBatchedMesh&&Pt.batching===!0||F.isBatchedMesh&&Pt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pt.instancing===!1||!F.isInstancedMesh&&Pt.instancing===!0||F.isSkinnedMesh&&Pt.skinning===!1||!F.isSkinnedMesh&&Pt.skinning===!0||F.isInstancedMesh&&Pt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pt.instancingMorph===!1&&F.morphTexture!==null||Pt.envMap!==At||H.fog===!0&&Pt.fog!==rt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==st.numPlanes||Pt.numIntersection!==st.numIntersection)||Pt.vertexAlphas!==kt||Pt.vertexTangents!==Ht||Pt.morphTargets!==Ct||Pt.morphNormals!==Qt||Pt.morphColors!==ue||Pt.toneMapping!==me||Pt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Pt.__version=H.version);let Mn=Pt.currentProgram;ie===!0&&(Mn=Ys(H,k,F));let Di=!1,sn=!1,ms=!1;const ge=Mn.getUniforms(),Rn=Pt.uniforms;if(Lt.useProgram(Mn.program)&&(Di=!0,sn=!0,ms=!0),H.id!==b&&(b=H.id,sn=!0),Di||S!==w){Lt.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),kd(ht),Fd(ht),ge.setValue(U,"projectionMatrix",ht)):ge.setValue(U,"projectionMatrix",w.projectionMatrix),ge.setValue(U,"viewMatrix",w.matrixWorldInverse);const Jn=ge.map.cameraPosition;Jn!==void 0&&Jn.setValue(U,yt.setFromMatrixPosition(w.matrixWorld)),qt.logarithmicDepthBuffer&&ge.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,sn=!0,ms=!0)}if(F.isSkinnedMesh){ge.setOptional(U,F,"bindMatrix"),ge.setOptional(U,F,"bindMatrixInverse");const hn=F.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ge.setValue(U,"boneTexture",hn.boneTexture,T))}F.isBatchedMesh&&(ge.setOptional(U,F,"batchingTexture"),ge.setValue(U,"batchingTexture",F._matricesTexture,T),ge.setOptional(U,F,"batchingIdTexture"),ge.setValue(U,"batchingIdTexture",F._indirectTexture,T),ge.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&ge.setValue(U,"batchingColorTexture",F._colorsTexture,T));const gs=z.morphAttributes;if((gs.position!==void 0||gs.normal!==void 0||gs.color!==void 0)&&Nt.update(F,z,Mn),(sn||Pt.receiveShadow!==F.receiveShadow)&&(Pt.receiveShadow=F.receiveShadow,ge.setValue(U,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Rn.envMap.value=At,Rn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(Rn.envMapIntensity.value=k.environmentIntensity),sn&&(ge.setValue(U,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&Xh(Rn,ms),rt&&H.fog===!0&&ut.refreshFogUniforms(Rn,rt),ut.refreshMaterialUniforms(Rn,H,G,K,p.state.transmissionRenderTarget[w.id]),Ur.upload(U,dc(Pt),Rn,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ur.upload(U,dc(Pt),Rn,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(U,"center",F.center),ge.setValue(U,"modelViewMatrix",F.modelViewMatrix),ge.setValue(U,"normalMatrix",F.normalMatrix),ge.setValue(U,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const hn=H.uniformsGroups;for(let Jn=0,Qn=hn.length;Jn<Qn;Jn++){const fc=hn[Jn];D.update(fc,Mn),D.bind(fc,Mn)}}return Mn}function Xh(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function $h(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,k,z){It.get(w.texture).__webglTexture=k,It.get(w.depthTexture).__webglTexture=z;const H=It.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){const z=It.get(w);z.__webglFramebuffer=k,z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,z=0){I=w,E=k,C=z;let H=!0,F=null,rt=!1,pt=!1;if(w){const At=It.get(w);if(At.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(U.FRAMEBUFFER,null),H=!1;else if(At.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(At.__hasExternalTextures)T.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ct=w.depthTexture;if(At.__boundDepthTexture!==Ct){if(Ct!==null&&It.has(Ct)&&(w.width!==Ct.image.width||w.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}const kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(pt=!0);const Ht=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?F=Ht[k][z]:F=Ht[k],rt=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?F=It.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?F=Ht[z]:F=Ht,R.copy(w.viewport),O.copy(w.scissor),N=w.scissorTest}else R.copy(it).multiplyScalar(G).floor(),O.copy(Mt).multiplyScalar(G).floor(),N=Ot;if(Lt.bindFramebuffer(U.FRAMEBUFFER,F)&&H&&Lt.drawBuffers(w,F),Lt.viewport(R),Lt.scissor(O),Lt.setScissorTest(N),rt){const At=It.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,At.__webglTexture,z)}else if(pt){const At=It.get(w.texture),kt=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.__webglTexture,z||0,kt)}b=-1},this.readRenderTargetPixels=function(w,k,z,H,F,rt,pt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(Tt=Tt[pt]),Tt){Lt.bindFramebuffer(U.FRAMEBUFFER,Tt);try{const At=w.texture,kt=At.format,Ht=At.type;if(!qt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-H&&z>=0&&z<=w.height-F&&U.readPixels(k,z,H,F,Xt.convert(kt),Xt.convert(Ht),rt)}finally{const At=I!==null?It.get(I).__webglFramebuffer:null;Lt.bindFramebuffer(U.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(w,k,z,H,F,rt,pt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(Tt=Tt[pt]),Tt){const At=w.texture,kt=At.format,Ht=At.type;if(!qt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-H&&z>=0&&z<=w.height-F){Lt.bindFramebuffer(U.FRAMEBUFFER,Tt);const Ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.bufferData(U.PIXEL_PACK_BUFFER,rt.byteLength,U.STREAM_READ),U.readPixels(k,z,H,F,Xt.convert(kt),Xt.convert(Ht),0);const Qt=I!==null?It.get(I).__webglFramebuffer:null;Lt.bindFramebuffer(U.FRAMEBUFFER,Qt);const ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Nd(U,ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,rt),U.deleteBuffer(Ct),U.deleteSync(ue),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,z=0){w.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-z),F=Math.floor(w.image.width*H),rt=Math.floor(w.image.height*H),pt=k!==null?k.x:0,Tt=k!==null?k.y:0;T.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,z,0,0,pt,Tt,F,rt),Lt.unbindTexture()},this.copyTextureToTexture=function(w,k,z=null,H=null,F=0){w.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],k=arguments[2],F=arguments[3]||0,z=null);let rt,pt,Tt,At,kt,Ht,Ct,Qt,ue;const me=w.isCompressedTexture?w.mipmaps[F]:w.image;z!==null?(rt=z.max.x-z.min.x,pt=z.max.y-z.min.y,Tt=z.isBox3?z.max.z-z.min.z:1,At=z.min.x,kt=z.min.y,Ht=z.isBox3?z.min.z:0):(rt=me.width,pt=me.height,Tt=me.depth||1,At=0,kt=0,Ht=0),H!==null?(Ct=H.x,Qt=H.y,ue=H.z):(Ct=0,Qt=0,ue=0);const tn=Xt.convert(k.format),ne=Xt.convert(k.type);let Pt;k.isData3DTexture?(T.setTexture3D(k,0),Pt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(T.setTexture2DArray(k,0),Pt=U.TEXTURE_2D_ARRAY):(T.setTexture2D(k,0),Pt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const Bn=U.getParameter(U.UNPACK_ROW_LENGTH),ie=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Mn=U.getParameter(U.UNPACK_SKIP_PIXELS),Di=U.getParameter(U.UNPACK_SKIP_ROWS),sn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,At),U.pixelStorei(U.UNPACK_SKIP_ROWS,kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ht);const ms=w.isDataArrayTexture||w.isData3DTexture,ge=k.isDataArrayTexture||k.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Rn=It.get(w),gs=It.get(k),hn=It.get(Rn.__renderTarget),Jn=It.get(gs.__renderTarget);Lt.bindFramebuffer(U.READ_FRAMEBUFFER,hn.__webglFramebuffer),Lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Qn=0;Qn<Tt;Qn++)ms&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(w).__webglTexture,F,Ht+Qn),w.isDepthTexture?(ge&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(k).__webglTexture,F,ue+Qn),U.blitFramebuffer(At,kt,rt,pt,Ct,Qt,rt,pt,U.DEPTH_BUFFER_BIT,U.NEAREST)):ge?U.copyTexSubImage3D(Pt,F,Ct,Qt,ue+Qn,At,kt,rt,pt):U.copyTexSubImage2D(Pt,F,Ct,Qt,ue+Qn,At,kt,rt,pt);Lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ge?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Pt,F,Ct,Qt,ue,rt,pt,Tt,tn,ne,me.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,F,Ct,Qt,ue,rt,pt,Tt,tn,me.data):U.texSubImage3D(Pt,F,Ct,Qt,ue,rt,pt,Tt,tn,ne,me):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,Ct,Qt,rt,pt,tn,ne,me.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,Ct,Qt,me.width,me.height,tn,me.data):U.texSubImage2D(U.TEXTURE_2D,F,Ct,Qt,rt,pt,tn,ne,me);U.pixelStorei(U.UNPACK_ROW_LENGTH,Bn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ie),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Di),U.pixelStorei(U.UNPACK_SKIP_IMAGES,sn),F===0&&k.generateMipmaps&&U.generateMipmap(Pt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(w,k,z=null,H=null,F=0){return w.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,w=arguments[2],k=arguments[3],F=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,z,H,F)},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),Lt.unbindTexture()},this.resetState=function(){E=0,C=0,I=null,Lt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class Ko{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(t),this.density=e}clone(){return new Ko(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class dl extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Y0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ao,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new A;class Br{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Br(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ro extends fi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qi;const Ms=new A,Ki=new A,ji=new A,Zi=new at,Ss=new at,wh=new te,mr=new A,ws=new A,gr=new A,ul=new at,Aa=new at,fl=new at;class pl extends _e{constructor(t=new Ro){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Y0(e,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new Br(n,3,0,!1)),qi.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=qi,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),wh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-ji.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;vr(mr.set(-.5,-.5,0),ji,a,Ki,i,r),vr(ws.set(.5,-.5,0),ji,a,Ki,i,r),vr(gr.set(.5,.5,0),ji,a,Ki,i,r),ul.set(0,0),Aa.set(1,0),fl.set(1,1);let o=t.ray.intersectTriangle(mr,ws,gr,!1,Ms);if(o===null&&(vr(ws.set(-.5,.5,0),ji,a,Ki,i,r),Aa.set(0,1),o=t.ray.intersectTriangle(mr,gr,ws,!1,Ms),o===null))return;const c=t.ray.origin.distanceTo(Ms);c<t.near||c>t.far||e.push({distance:c,point:Ms.clone(),uv:gn.getInterpolation(Ms,mr,ws,gr,ul,Aa,fl,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function vr(s,t,e,n,i,r){Zi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ss.x=r*Zi.x-i*Zi.y,Ss.y=i*Zi.x+r*Zi.y):Ss.copy(Zi),s.copy(t),s.x+=Ss.x,s.y+=Ss.y,s.applyMatrix4(wh)}class q0 extends Ye{constructor(t=null,e=1,n=1,i,r,a,o,c,l=on,h=on,d,u){super(null,a,o,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ml extends nn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new te,gl=new te,xr=[],vl=new Ii,K0=new te,bs=new q,Es=new Li;class yr extends q{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ml(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,K0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),vl.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(vl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Es.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ji),gl.multiplyMatrices(n,Ji),bs.matrixWorld=gl,bs.raycast(t,xr);for(let a=0,o=xr.length;a<o;a++){const c=xr[a];c.instanceId=r,c.object=this,e.push(c)}xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new q0(new Float32Array(i*this.count),i,this.count,Ho,kn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Yr extends fi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zr=new A,Gr=new A,xl=new te,Ts=new $o,_r=new Li,Ca=new A,yl=new A;class j0 extends _e{constructor(t=new xe,e=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zr.fromBufferAttribute(e,i-1),Gr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zr.distanceTo(Gr);t.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(i),_r.radius+=r,t.ray.intersectsSphere(_r)===!1)return;xl.copy(i).invert(),Ts.copy(t.ray).applyMatrix4(xl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=l){const p=h.getX(v),_=h.getX(v+1),y=Mr(this,t,Ts,c,p,_);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=Mr(this,t,Ts,c,v,g);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=l){const p=Mr(this,t,Ts,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Mr(this,t,Ts,c,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Mr(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(zr.fromBufferAttribute(a,i),Gr.fromBufferAttribute(a,r),e.distanceSqToSegment(zr,Gr,Ca,yl)>n)return;Ca.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ca);if(!(c<t.near||c>t.far))return{distance:c,point:yl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const _l=new A,Ml=new A;class jo extends j0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)_l.fromBufferAttribute(e,i),Ml.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_l.distanceTo(Ml);t.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bh extends fi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sl=new te,Po=new $o,Sr=new Li,wr=new A;class Z0 extends _e{constructor(t=new xe,e=new bh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),Sr.radius+=r,t.ray.intersectsSphere(Sr)===!1)return;Sl.copy(i).invert(),Po.copy(t.ray).applyMatrix4(Sl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,v=f;m<v;m++){const g=l.getX(m);wr.fromBufferAttribute(d,g),wl(wr,g,c,i,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,v=f;m<v;m++)wr.fromBufferAttribute(d,m),wl(wr,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wl(s,t,e,n,i,r,a){const o=Po.distanceSqToPoint(s);if(o<e){const c=new A;Po.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Eh extends Ye{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new at:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,i=[],r=[],a=[],o=new A,c=new te;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new A)}r[0]=new A,a[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ke(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ke(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Zo extends Fn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new at){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class J0 extends Zo{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jo(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const br=new A,Ra=new Jo,Pa=new Jo,Ia=new Jo;class Qo extends Fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(br.subVectors(i[0],i[1]).add(i[0]),l=br);const d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(br.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Ra.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,v,g),Pa.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,v,g),Ia.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Ra.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Pa.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ia.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Ra.calc(c),Pa.calc(c),Ia.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bl(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function Q0(s,t){const e=1-s;return e*e*t}function tg(s,t){return 2*(1-s)*s*t}function eg(s,t){return s*s*t}function Ds(s,t,e,n){return Q0(s,t)+tg(s,e)+eg(s,n)}function ng(s,t){const e=1-s;return e*e*e*t}function ig(s,t){const e=1-s;return 3*e*e*s*t}function sg(s,t){return 3*(1-s)*s*s*t}function rg(s,t){return s*s*s*t}function Us(s,t,e,n,i){return ng(s,t)+ig(s,e)+sg(s,n)+rg(s,i)}class Th extends Fn{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,i.x,r.x,a.x,o.x),Us(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ag extends Fn{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,i.x,r.x,a.x,o.x),Us(t,i.y,r.y,a.y,o.y),Us(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ah extends Fn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class og extends Fn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ch extends Fn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ds(t,i.x,r.x,a.x),Ds(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rh extends Fn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ds(t,i.x,r.x,a.x),Ds(t,i.y,r.y,a.y),Ds(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(bl(o,c.x,l.x,h.x,d.x),bl(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var Io=Object.freeze({__proto__:null,ArcCurve:J0,CatmullRomCurve3:Qo,CubicBezierCurve:Th,CubicBezierCurve3:ag,EllipseCurve:Zo,LineCurve:Ah,LineCurve3:og,QuadraticBezierCurve:Ch,QuadraticBezierCurve3:Rh,SplineCurve:Ph});class cg extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Io[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Io[i.type]().fromJSON(i))}return this}}class Lo extends cg{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ah(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Ch(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Th(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ph(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new Zo(t,e,n,i,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tc extends xe{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ke(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,d=new A,u=new at,f=new A,m=new A,v=new A;let g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=e;_++){const y=n+_*h*i,x=Math.sin(y),L=Math.cos(y);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*x,d.y=t[E].y,d.z=t[E].x*L,a.push(d.x,d.y,d.z),u.x=_/e,u.y=E/(t.length-1),o.push(u.x,u.y);const C=c[3*E+0]*x,I=c[3*E+1],b=c[3*E+0]*L;l.push(C,I,b)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,L=x,E=x+t.length,C=x+t.length+1,I=x+1;r.push(L,E,I),r.push(C,I,E)}this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.points,t.segments,t.phiStart,t.phiLength)}}class Oe extends tc{constructor(t=1,e=1,n=4,i=8){const r=new Lo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Oe(t.radius,t.length,t.capSegments,t.radialSegments)}}class Be extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new A,h=new at;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ae extends xe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const v=[],g=n/2;let p=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(f,2));function _(){const x=new A,L=new A;let E=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const b=[],S=I/r,R=S*(e-t)+t;for(let O=0;O<=i;O++){const N=O/i,V=N*c+o,Y=Math.sin(V),X=Math.cos(V);L.x=R*Y,L.y=-S*n+g,L.z=R*X,d.push(L.x,L.y,L.z),x.set(Y,C,X).normalize(),u.push(x.x,x.y,x.z),f.push(N,1-S),b.push(m++)}v.push(b)}for(let I=0;I<i;I++)for(let b=0;b<r;b++){const S=v[b][I],R=v[b+1][I],O=v[b+1][I+1],N=v[b][I+1];(t>0||b!==0)&&(h.push(S,R,N),E+=3),(e>0||b!==r-1)&&(h.push(R,O,N),E+=3)}l.addGroup(p,E,0),p+=E}function y(x){const L=m,E=new at,C=new A;let I=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;const R=m;for(let O=0;O<=i;O++){const V=O/i*c+o,Y=Math.cos(V),X=Math.sin(V);C.x=b*X,C.y=g*S,C.z=b*Y,d.push(C.x,C.y,C.z),u.push(0,S,0),E.x=Y*.5+.5,E.y=X*.5*S+.5,f.push(E.x,E.y),m++}for(let O=0;O<i;O++){const N=L+O,V=R+O;x===!0?h.push(V,V+1,N):h.push(V+1,V,N),I+=3}l.addGroup(p,I,x===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qr extends ae{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new qr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ec extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new A,x=new A,L=new A;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],x),f(e[E+2],L),c(y,x,L,_)}function c(_,y,x,L){const E=L+1,C=[];for(let I=0;I<=E;I++){C[I]=[];const b=_.clone().lerp(x,I/E),S=y.clone().lerp(x,I/E),R=E-I;for(let O=0;O<=R;O++)O===0&&I===E?C[I][O]=b:C[I][O]=b.clone().lerp(S,O/R)}for(let I=0;I<E;I++)for(let b=0;b<2*(E-I)-1;b++){const S=Math.floor(b/2);b%2===0?(u(C[I][S+1]),u(C[I+1][S]),u(C[I][S])):(u(C[I][S+1]),u(C[I+1][S+1]),u(C[I+1][S]))}}function l(_){const y=new A;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const _=new A;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=g(_)/2/Math.PI+.5,L=p(_)/Math.PI+.5;a.push(x,1-L)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],L=a[_+4],E=Math.max(y,x,L),C=Math.min(y,x,L);E>.9&&C<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),L<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){const _=new A,y=new A,x=new A,L=new A,E=new at,C=new at,I=new at;for(let b=0,S=0;b<r.length;b+=9,S+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),E.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),L.copy(_).add(y).add(x).divideScalar(3);const R=g(L);v(E,S+0,_,R),v(C,S+2,y,R),v(I,S+4,x,R)}}function v(_,y,x,L){L<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=L/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.vertices,t.indices,t.radius,t.details)}}class Ih extends Lo{constructor(t){super(t),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Lo().fromJSON(i))}return this}}const lg={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Lh(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,u,f;if(n&&(r=pg(s,t,r,e)),s.length>80*e){o=l=s[0],c=h=s[1];for(let m=e;m<i;m+=e)d=s[m],u=s[m+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return Bs(r,a,e,o,c,f,0),a}};function Lh(s,t,e,n,i){let r,a;if(i===Eg(s,t,e,n)>0)for(r=t;r<e;r+=n)a=El(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=El(r,s[r],s[r+1],a);return a&&Kr(a,a.next)&&(Gs(a),a=a.next),a}function Ri(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Kr(e,e.next)||ye(e.prev,e,e.next)===0)){if(Gs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&yg(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?dg(s,n,i,r):hg(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Gs(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=ug(Ri(s),t,e),Bs(s,t,e,n,i,r,2)):a===2&&fg(s,t,e,n,i,r):Bs(Ri(s),t,e,n,i,r,1);break}}}function hg(s){const t=s.prev,e=s,n=s.next;if(ye(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,u=i>r?i>a?i:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&ts(i,o,r,c,a,l,m.x,m.y)&&ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dg(s,t,e,n){const i=s.prev,r=s,a=s.next;if(ye(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,d=r.y,u=a.y,f=o<c?o<l?o:l:c<l?c:l,m=h<d?h<u?h:u:d<u?d:u,v=o>c?o>l?o:l:c>l?c:l,g=h>d?h>u?h:u:d>u?d:u,p=Do(f,m,t,e,n),_=Do(v,g,t,e,n);let y=s.prevZ,x=s.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&ts(o,h,c,d,l,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&ts(o,h,c,d,l,u,x.x,x.y)&&ye(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&ts(o,h,c,d,l,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&ts(o,h,c,d,l,u,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ug(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Kr(i,r)&&Dh(i,n,n.next,r)&&zs(i,r)&&zs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Gs(n),Gs(n.next),n=s=r),n=n.next}while(n!==s);return Ri(n)}function fg(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sg(a,o)){let c=Uh(a,o);a=Ri(a,a.next),c=Ri(c,c.next),Bs(a,t,e,n,i,r,0),Bs(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function pg(s,t,e,n){const i=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=Lh(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Mg(l));for(i.sort(mg),r=0;r<i.length;r++)e=gg(i[r],e);return e}function mg(s,t){return s.x-t.x}function gg(s,t){const e=vg(s,t);if(!e)return t;const n=Uh(e,s);return Ri(n,n.next),Ri(e,e.next)}function vg(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,c=i.x,l=i.y;let h=1/0,d;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&ts(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),zs(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&xg(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function xg(s,t){return ye(s.prev,s,t.prev)<0&&ye(t.next,s,s.next)<0}function yg(s,t,e,n){let i=s;do i.z===0&&(i.z=Do(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,_g(i)}function _g(s){let t,e,n,i,r,a,o,c,l=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(a>1);return s}function Do(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Mg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ts(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Sg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!wg(s,t)&&(zs(s,t)&&zs(t,s)&&bg(s,t)&&(ye(s.prev,s,t.prev)||ye(s,t.prev,t))||Kr(s,t)&&ye(s.prev,s,s.next)>0&&ye(t.prev,t,t.next)>0)}function ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Kr(s,t){return s.x===t.x&&s.y===t.y}function Dh(s,t,e,n){const i=Tr(ye(s,t,e)),r=Tr(ye(s,t,n)),a=Tr(ye(e,n,s)),o=Tr(ye(e,n,t));return!!(i!==r&&a!==o||i===0&&Er(s,e,t)||r===0&&Er(s,n,t)||a===0&&Er(e,s,n)||o===0&&Er(e,t,n))}function Er(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Tr(s){return s>0?1:s<0?-1:0}function wg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Dh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function zs(s,t){return ye(s.prev,s,s.next)<0?ye(s,t,s.next)>=0&&ye(s,s.prev,t)>=0:ye(s,t,s.prev)<0||ye(s,s.next,t)<0}function bg(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Uh(s,t){const e=new Uo(s.i,s.x,s.y),n=new Uo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function El(s,t,e,n){const i=new Uo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Gs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Uo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Eg(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Ns{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ns.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Tl(t),Al(n,t);let a=t.length;e.forEach(Tl);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Al(n,e[c]);const o=lg.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Tl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Al(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class nc extends ec{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nc(t.radius,t.detail)}}class Hs extends xe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let d=t;const u=(e-t)/i,f=new A,m=new at;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const _=p+g,y=_,x=_+n+1,L=_+n+2,E=_+1;o.push(y,x,E),o.push(x,L,E)}}this.setIndex(o),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ic extends xe{constructor(t=new Ih([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ft(i,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(a,2));function l(h){const d=i.length/3,u=h.extractPoints(e);let f=u.shape;const m=u.holes;Ns.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const _=m[g];Ns.isClockWise(_)===!0&&(m[g]=_.reverse())}const v=Ns.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const _=m[g];f=f.concat(_)}for(let g=0,p=f.length;g<p;g++){const _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,p=v.length;g<p;g++){const _=v[g],y=_[0]+d,x=_[1]+d,L=_[2]+d;n.push(y,x,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Tg(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const a=e[t.shapes[i]];n.push(a)}return new ic(n,t.curveSegments)}}function Tg(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Ee extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new A,u=new A,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){const E=L/e;d.x=-t*Math.cos(i+E*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(i+E*r)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(E+x,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const y=h[p][_+1],x=h[p][_],L=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&f.push(y,x,E),(p!==n-1||c<Math.PI)&&f.push(x,L,E)}this.setIndex(f),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class An extends xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new A,d=new A,u=new A;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const v=m/i*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const v=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,_=(i+1)*f+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class sc extends xe{constructor(t=new Rh(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new A,c=new A,l=new at;let h=new A;const d=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(f,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),p()}function g(y){h=t.getPointAt(y/e,h);const x=a.normals[y],L=a.binormals[y];for(let E=0;E<=i;E++){const C=E/i*Math.PI*2,I=Math.sin(C),b=-Math.cos(C);c.x=b*x.x+I*L.x,c.y=b*x.y+I*L.y,c.z=b*x.z+I*L.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let x=1;x<=i;x++){const L=(i+1)*(y-1)+(x-1),E=(i+1)*y+(x-1),C=(i+1)*y+x,I=(i+1)*(y-1)+x;m.push(L,E,I),m.push(E,C,I)}}function _(){for(let y=0;y<=e;y++)for(let x=0;x<=i;x++)l.x=y/e,l.y=x/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new sc(new Io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class le extends fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cl extends le{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Xs extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Nh extends Xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const La=new te,Rl=new A,Pl=new A;class rc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rl),Pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pl),e.updateMatrixWorld(),La.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(La)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ag extends rc{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Fr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Cg extends Xs{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ag}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Il=new te,As=new A,Da=new A;class Rg extends rc{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),Da.copy(n.position),Da.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Da),n.updateMatrixWorld(),i.makeTranslation(-As.x,-As.y,-As.z),Il.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il)}}class No extends Xs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Pg extends rc{constructor(){super(new vh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ko extends Xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Pg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ig extends Xs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Lg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ll(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ll();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ll(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);function kh(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new xe;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=s[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Dl(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][u]);const m=Dl(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Dl(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new nn(a,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){const v=h.getComponent(u,m);o.setComponent(u+d,m,v)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function Ul(s,t,e,n=1){const i=[],r=[],a=[],o=s.length,c=[];for(let d=0;d<o;d++){const u=s[Math.max(0,d-1)],f=s[Math.min(o-1,d+1)],m=f[0]-u[0],v=f[1]-u[1],g=Math.hypot(m,v)||1;c.push([-v/g,m/g])}let l=0;for(let d=0;d<o;d++){const[u,f]=s[d],[m,v]=c[d];d>0&&(l+=Math.hypot(u-s[d-1][0],f-s[d-1][1]));const g=t/2;if(i.push(u+m*g,e,f+v*g),i.push(u-m*g,e,f-v*g),r.push(0,l*n,1,l*n),d<o-1){const p=d*2;a.push(p,p+2,p+1,p+1,p+2,p+3)}}const h=new xe;return h.setAttribute("position",new Ft(i,3)),h.setAttribute("uv",new Ft(r,2)),h.setIndex(a),h.computeVertexNormals(),h}function Nl(s,t,e,n,i=0,r=0){const a=new vn(e,n);return a.rotateX(-Math.PI/2),a.rotateY(i),a.translate(s,r,t),a}class In{constructor(){this.parts=new Map}add(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const a=new yn(i[0],i[1],i[2]),o=new Pi().setFromEuler(a),c=new te().compose(new A(n[0],n[1],n[2]),o,new A(r[0],r[1],r[2]));return t.applyMatrix4(c),this.parts.has(e)||this.parts.set(e,[]),this.parts.get(e).push(t),t}box(t,e,n,i,r,a,o,c=0,l=0,h=0){return this.add(new ot(t,e,n),o,[i,r,a],[c,l,h])}rounded(t,e,n,i,r,a,o,c=.1,l=0){return this.add(new ot(t,e,n),o,[i,r,a],[0,l,0])}cyl(t,e,n,i,r,a,o,c=16,l=0,h=0,d=0){return this.add(new ae(t,e,n,c),o,[i,r,a],[l,h,d])}cone(t,e,n,i,r,a,o=16,c=0,l=0,h=0){return this.add(new qr(t,e,o),a,[n,i,r],[c,l,h])}sphere(t,e,n,i,r,a=1,o=1,c=1,l=18){return this.add(new Ee(t,l,Math.max(8,Math.floor(l*.7))),r,[e,n,i],[0,0,0],[a,o,c])}dome(t,e,n,i,r,a=.6,o=18){return this.add(new Ee(t,o,12,0,Math.PI*2,0,Math.PI/2),r,[e,n,i],[0,0,0],[1,a,1])}torus(t,e,n,i,r,a,o=0,c=0,l=0){return this.add(new An(t,e,8,24),a,[n,i,r],[o,c,l])}build(t,{castShadow:e=!0,receiveShadow:n=!0}={}){const i=new Wt;for(const[r,a]of this.parts){if(!a.length)continue;const o=a.map(h=>{let d=h.index?h.toNonIndexed():h;return d.getAttribute("uv")||d.setAttribute("uv",new Ft(new Float32Array(d.getAttribute("position").count*2),2)),d.getAttribute("normal")||d.computeVertexNormals(),d}),c=o.length===1?o[0]:kh(o,!1);if(!c)continue;c.computeBoundingSphere();const l=new q(c,r);l.castShadow=e,l.receiveShadow=n,i.add(l)}return t.add(i),i}}const ve=Math.PI*2,fe=(s,t,e)=>Math.max(t,Math.min(e,s)),en=(s,t,e)=>s+(t-s)*e,Ar=(s,t,e)=>{const n=fe((e-s)/(t-s),0,1);return n*n*(3-2*n)},Pe=(s,t,e,n)=>en(s,t,1-Math.exp(-e*n)),fn=(s,t,e,n)=>Math.hypot(s-e,t-n),Dg=(s,t)=>{let e=(t-s)%ve;return e>Math.PI&&(e-=ve),e<-Math.PI&&(e+=ve),e},Fh=(s,t,e,n)=>s+Dg(s,t)*(1-Math.exp(-e*n));function Vs(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ug(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Je(s){return Vs(Ug(s))}function ks(s,t){return t[Math.floor(s()*t.length)%t.length]}function Xe(s,t,e){return t+s()*(e-t)}function Se(s){return s.toLocaleString("en-IN")}function Ng(s=48){const t=new Map,e=(n,i)=>`${Math.floor(n/s)},${Math.floor(i/s)}`;return{add(n){const i=Math.floor(n.minX/s),r=Math.floor(n.maxX/s),a=Math.floor(n.minZ/s),o=Math.floor(n.maxZ/s);for(let c=i;c<=r;c++)for(let l=a;l<=o;l++){const h=`${c},${l}`;t.has(h)||t.set(h,[]),t.get(h).push(n)}},near(n,i){const r=e(n,i);return t.get(r)||[]},nearest(n,i,r=50){const a=[],o=Math.ceil(r/s),c=Math.floor(n/s),l=Math.floor(i/s);for(let h=-o;h<=o;h++)for(let d=-o;d<=o;d++){const u=t.get(`${c+h},${l+d}`);u&&a.push(...u)}return a}}}function kg(s,t,e,n){let i=s,r=t;for(const a of n){const o=fe(i,a.minX,a.maxX),c=fe(r,a.minZ,a.maxZ);let l=i-o,h=r-c;const d=l*l+h*h;if(d<e*e){let u=Math.sqrt(d);if(u<1e-4){const f=i-a.minX,m=a.maxX-i,v=r-a.minZ,g=a.maxZ-r,p=Math.min(f,m,v,g);p===f?i=a.minX-e:p===m?i=a.maxX+e:p===v?r=a.minZ-e:r=a.maxZ+e}else{const f=(e-u)/u;i+=l*f,r+=h*f}}}return[i,r]}function Nr(s,t=.5){return new Qo(s.map(e=>new A(e[0],0,e[1])),!1,"catmullrom",t)}function Fg(s){const t=Math.floor(s)%24,e=Math.floor(s%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function Og(s){return["SUN","MON","TUE","WED","THU","FRI","SAT"][s%7]}function cn(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}const Ua=new Map;function Cn(s,t){return Ua.has(s)||Ua.set(s,t()),Ua.get(s)}function xn(s,{repeat:t=[1,1],srgb:e=!0,aniso:n=8,wrap:i=cs}={}){const r=new Eh(s);return r.wrapS=r.wrapT=i,r.repeat.set(t[0],t[1]),r.anisotropy=n,e&&(r.colorSpace=je),r.needsUpdate=!0,r}function kl(s,t,e,n,i=.12,r=120){for(let a=0;a<r;a++){const o=n()*t,c=n()*e,l=8+n()*90,h=s.createLinearGradient(o,c,o,c+l);h.addColorStop(0,`rgba(20,18,15,${i*n()})`),h.addColorStop(1,"rgba(20,18,15,0)"),s.fillStyle=h,s.fillRect(o,c,1+n()*4,l)}}const Fl={rajkot:{base:"#cbb18b",trim:"#a98a60",glass:"#33424a",lit:"#ffd391",floors:9,cols:5,balcony:!0},ahmedabad:{base:"#c9c3b5",trim:"#948b7d",glass:"#344854",lit:"#ffd08a",floors:10,cols:6,balcony:!0},kutch:{base:"#d7b98c",trim:"#9e7950",glass:"#3d4a48",lit:"#ffcf8d",floors:5,cols:4,balcony:!1},mumbai:{base:"#b4afa5",trim:"#77746e",glass:"#2e4652",lit:"#ffd9a0",floors:12,cols:5,balcony:!0},gurugram:{base:"#8b969d",trim:"#5d666c",glass:"#294b5c",lit:"#cfe8f5",floors:12,cols:6,balcony:!1,modern:!0},bahadurgarh:{base:"#a9866f",trim:"#725744",glass:"#38433f",lit:"#ffc985",floors:6,cols:5,balcony:!1},delhi:{base:"#c6a47c",trim:"#91704f",glass:"#374046",lit:"#ffd191",floors:8,cols:6,balcony:!1},goa:{base:"#d9c5a0",trim:"#a8835b",glass:"#34494d",lit:"#ffd295",floors:4,cols:4,balcony:!0},kashmir:{base:"#b19a7b",trim:"#6e543b",glass:"#36444a",lit:"#ffd091",floors:5,cols:4,balcony:!0,wood:!0},bhopal:{base:"#cec7b7",trim:"#999080",glass:"#344750",lit:"#ffd091",floors:7,cols:5,balcony:!0},jaipur:{base:"#d5a08b",trim:"#ac745f",glass:"#384245",lit:"#ffd49a",floors:7,cols:5,balcony:!0,pink:!0},mountabu:{base:"#d8d0bf",trim:"#a69b86",glass:"#37484e",lit:"#ffd091",floors:5,cols:4,balcony:!0},kerala:{base:"#cfbf9e",trim:"#8e7657",glass:"#34484c",lit:"#ffd08a",floors:4,cols:4,balcony:!0,wood:!0}};function Bg(s){return Cn("facade-"+s,()=>{const t=Fl[s]||Fl.rajkot,e=Je("facade"+s),n=384,i=768,r=cn(n,i),a=r.getContext("2d"),o=cn(n,i),c=o.getContext("2d"),l=cn(n,i),h=l.getContext("2d");h.fillStyle="#000",h.fillRect(0,0,n,i);const d=a.createLinearGradient(0,0,n,i);d.addColorStop(0,t.base),d.addColorStop(.55,t.base),d.addColorStop(1,t.trim),a.fillStyle=d,a.fillRect(0,0,n,i),c.fillStyle="#b8b8b8",c.fillRect(0,0,n,i);const u=i/t.floors,f=n/t.cols;for(let m=0;m<t.floors;m++){const v=m*u;if(a.fillStyle="rgba(45,38,30,.11)",a.fillRect(0,v+u-3,n,3),t.balcony){a.fillStyle="rgba(255,255,255,.045)",a.fillRect(0,v+u-15,n,4),a.fillStyle="rgba(35,30,24,.16)";for(let g=5;g<n;g+=15)a.fillRect(g,v+u-22,1,8)}for(let g=0;g<t.cols;g++){const p=g*f+f*.2,_=f*.6,y=v+u*.2,x=u*.47,L=e()<(t.modern?.33:.21),E=a.createLinearGradient(p,y,p+_,y+x);if(t.modern?(E.addColorStop(0,L?"#8fb4c5":"#4f7180"),E.addColorStop(.5,L?"#b8d9e5":"#37525f"),E.addColorStop(1,L?"#7fa4b8":"#263e49")):(E.addColorStop(0,L?t.lit:t.glass),E.addColorStop(1,L?"#cfa05f":"#1c2529")),a.fillStyle=E,a.fillRect(p,y,_,x),a.strokeStyle="rgba(238,232,220,.24)",a.lineWidth=1.5,a.strokeRect(p,y,_,x),a.beginPath(),a.moveTo(p+_/2,y),a.lineTo(p+_/2,y+x),a.strokeStyle="rgba(238,232,220,.15)",a.lineWidth=1,a.stroke(),e()<.34&&(a.fillStyle="rgba(225,220,208,.6)",a.fillRect(p+_*.15,y+x+5,_*.3,8),a.strokeStyle="rgba(50,48,44,.5)",a.strokeRect(p+_*.15,y+x+5,_*.3,8)),L){const C=h.createLinearGradient(p,y,p,y+x);C.addColorStop(0,t.lit),C.addColorStop(1,"#7d5c2c"),h.fillStyle=C,h.fillRect(p+1,y+1,_-2,x-2),h.fillStyle="rgba(0,0,0,.28)",h.fillRect(p+_/2-1,y,2,x)}c.fillStyle="#333",c.fillRect(p,y,_,x),c.strokeStyle="#999",c.strokeRect(p,y,_,x)}}return kl(a,n,i,e,.2,90),kl(c,n,i,e,.3,60),a.fillStyle="rgba(30,26,21,.2)",a.fillRect(0,0,n,8),{map:xn(r,{repeat:[1,1]}),roughnessMap:xn(o,{srgb:!1,repeat:[1,1]}),emissiveMap:xn(l,{repeat:[1,1]})}})}function zg(){return Cn("asphalt",()=>{const s=Je("asphalt"),t=cn(512,512),e=t.getContext("2d");e.fillStyle="#323335",e.fillRect(0,0,512,512);for(let n=0;n<14e3;n++){const i=28+s()*70;e.fillStyle=`rgba(${i},${i},${i-2},${.15+s()*.4})`,e.fillRect(s()*512,s()*512,1+s()*2,1+s()*2)}for(let n=0;n<16;n++){e.strokeStyle=`rgba(15,15,16,${.08+s()*.16})`,e.lineWidth=1+s()*3,e.beginPath();let i=s()*512,r=s()*512;e.moveTo(i,r);for(let a=0;a<5;a++)i+=(s()-.5)*80,r+=(s()-.5)*80,e.lineTo(i,r);e.stroke()}return xn(t,{repeat:[1,1]})})}function Oh(){return Cn("pavement",()=>{const s=Je("pavement"),t=cn(512,512),e=t.getContext("2d");e.fillStyle="#85817a",e.fillRect(0,0,512,512);const n=64;for(let i=0;i<512;i+=n)for(let r=0;r<512;r+=n){const a=118+Math.floor(s()*24);e.fillStyle=`rgb(${a},${a-3},${a-8})`,e.fillRect(r+2,i+2,n-4,n-4),e.strokeStyle="rgba(40,38,35,.3)",e.strokeRect(r,i,n,n);for(let o=0;o<8;o++)e.fillStyle="rgba(40,38,35,.08)",e.fillRect(r+s()*n,i+s()*n,2,2)}return xn(t,{repeat:[1,1]})})}function Bh(){return Cn("grass",()=>{const s=Je("grass"),t=cn(512,512),e=t.getContext("2d");e.fillStyle="#536044",e.fillRect(0,0,512,512);for(let n=0;n<18e3;n++){const i=55+s()*50;e.fillStyle=`rgba(${i*.7},${i},${i*.55},${.12+s()*.25})`,e.fillRect(s()*512,s()*512,1+s()*3,1+s()*2)}for(let n=0;n<40;n++)e.fillStyle="rgba(150,135,90,.07)",e.beginPath(),e.ellipse(s()*512,s()*512,10+s()*40,5+s()*20,s()*3,0,Math.PI*2),e.fill();return xn(t,{repeat:[90,90]})})}function Gg(){return Cn("sand",()=>{const s=Je("sand"),t=cn(512,512),e=t.getContext("2d");e.fillStyle="#cdb98f",e.fillRect(0,0,512,512);for(let n=0;n<15e3;n++){const i=150+s()*70;e.fillStyle=`rgba(${i+20},${i+5},${i-30},${.1+s()*.3})`,e.fillRect(s()*512,s()*512,1+s()*2,1+s()*2)}for(let n=0;n<20;n++)e.strokeStyle="rgba(150,128,88,.18)",e.lineWidth=1,e.beginPath(),e.arc(s()*512,s()*512,12+s()*35,0,Math.PI*1.4),e.stroke();return xn(t,{repeat:[8,8]})})}function Hg(){return Cn("salt",()=>{const s=Je("salt"),t=cn(512,512),e=t.getContext("2d");e.fillStyle="#e9e7dd",e.fillRect(0,0,512,512);for(let n=0;n<6e3;n++){const i=200+s()*55;e.fillStyle=`rgba(${i},${i},${i-5},${.1+s()*.3})`,e.fillRect(s()*512,s()*512,1+s()*4,1+s()*3)}for(let n=0;n<26;n++)e.strokeStyle="rgba(155,155,150,.16)",e.lineWidth=1+s()*3,e.beginPath(),e.moveTo(0,s()*512),e.bezierCurveTo(180,s()*512,330,s()*512,512,s()*512),e.stroke();return xn(t,{repeat:[10,10]})})}function Vg(){return Cn("water-normal",()=>{const s=Je("water"),t=256,e=cn(t,t),n=e.getContext("2d");n.fillStyle="#8080ff",n.fillRect(0,0,t,t);for(let r=0;r<900;r++){const a=s()*t,o=s()*t,c=2+s()*10,l=n.createRadialGradient(a,o,0,a,o,c);l.addColorStop(0,`rgba(${90+s()*80},${120+s()*60},255,.2)`),l.addColorStop(1,"rgba(128,128,255,0)"),n.fillStyle=l,n.beginPath(),n.arc(a,o,c,0,Math.PI*2),n.fill()}const i=new Eh(e);return i.wrapS=i.wrapT=cs,i.repeat.set(30,30),i.needsUpdate=!0,i})}function Wg(){return Cn("cloud",()=>{const s=Je("cloud"),t=cn(512,256),e=t.getContext("2d");e.clearRect(0,0,512,256);for(let n=0;n<34;n++){const i=70+s()*370,r=100+s()*80,a=28+s()*60,o=e.createRadialGradient(i,r,0,i,r,a);o.addColorStop(0,"rgba(255,250,240,.55)"),o.addColorStop(.6,"rgba(245,240,232,.2)"),o.addColorStop(1,"rgba(240,238,232,0)"),e.fillStyle=o,e.beginPath(),e.arc(i,r,a,0,Math.PI*2),e.fill()}return xn(t,{wrap:En})})}function Xg(){return Cn("glow",()=>{const s=cn(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,245,220,.65)"),e.addColorStop(1,"rgba(255,240,210,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),xn(s,{wrap:En})})}function Fo(s,t="",e={}){const n="sign:"+s+":"+t+":"+JSON.stringify(e);return Cn(n,()=>{const i=e.w||1024,r=e.h||256,a=cn(i,r),o=a.getContext("2d"),c=e.bg||"#121514";return o.fillStyle=c,o.fillRect(0,0,i,r),e.border!==!1&&(o.strokeStyle=e.accent||"#e7b45b",o.lineWidth=6,o.strokeRect(9,9,i-18,r-18)),o.textAlign="center",o.textBaseline="middle",o.fillStyle=e.accent||"#e7b45b",o.font=`700 ${Math.floor(r*.18)}px "Lato", sans-serif`,o.fillText(e.kicker||"PRANIKK",i/2,r*.22),o.fillStyle=e.fg||"#f4ecdf",o.font=`${e.bold===!1?400:600} ${Math.floor(r*(e.titleScale||.34))}px "Noto Sans Devanagari", "Noto Sans Gujarati", Georgia, serif`,o.fillText(s,i/2,r*.5),t&&(o.fillStyle=e.accent||"#e7b45b",o.font=`600 ${Math.floor(r*.115)}px "Noto Sans Devanagari", "Noto Sans Gujarati", "Lato", sans-serif`,o.fillText(t,i/2,r*.78)),xn(a,{wrap:En})})}function $g(){return Cn("clockface",()=>{const s=cn(256,256),t=s.getContext("2d");t.clearRect(0,0,256,256),t.fillStyle="#f2e5c9",t.beginPath(),t.arc(128,128,120,0,Math.PI*2),t.fill(),t.strokeStyle="#5e4b30",t.lineWidth=9,t.stroke(),t.strokeStyle="#3d3222",t.lineWidth=3;for(let e=0;e<12;e++){const n=e/12*Math.PI*2;t.beginPath(),t.moveTo(128+Math.cos(n)*103,128+Math.sin(n)*103),t.lineTo(128+Math.cos(n)*113,128+Math.sin(n)*113),t.stroke()}return t.lineWidth=6,t.lineCap="round",t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(-Math.PI/3)*56,128+Math.sin(-Math.PI/3)*56),t.stroke(),t.lineWidth=4,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(Math.PI/6)*82,128+Math.sin(Math.PI/6)*82),t.stroke(),t.fillStyle="#3d3222",t.beginPath(),t.arc(128,128,8,0,Math.PI*2),t.fill(),xn(s,{wrap:En})})}const Yg=A;function qg(s,t,e,n,i=1){s.cyl(.18*i,.3*i,3.3*i,e,1.6*i,n,t.bark,7),s.sphere(2*i,e,4.2*i,n,t.leaf,1.15,.9,1.05,10),s.sphere(1.35*i,e+.7*i,3.7*i,n+.4*i,t.leaf2,1.1,.85,1,9),s.sphere(1.2*i,e-.65*i,3.9*i,n-.5*i,t.leaf,1,.8,.95,9)}function zh(s,t,e,n,i=1,r=0){s.cyl(.13*i,.22*i,5.2*i,e,2.6*i,n,t.bark,7,0,0,r);const a=e+Math.sin(r)*-5.2*i*.5;for(let o=0;o<7;o++){const c=o/7*ve;s.box(.5*i,.09*i,3.2*i,a+Math.cos(c)*1.35*i,5.15*i,n+Math.sin(c)*1.35*i,t.palm,.28,-c,0)}s.sphere(.38*i,a,5.1*i,n,t.coconut,1,1,1,8)}function Kg(s,t,e,n,i=6){s.cyl(.08,.12,i,e,i/2,n,t.metal,8),s.box(.5,.16,1.2,e,i,n,t.metal,0,0,0),s.box(.34,.06,.42,e,i-.02,n+.5,t.lampGlow,0,0,0)}function ze(s,t,e,n,i,r,a,o,c=0,l={}){const h=Fo(t,e,l),d=new $e({map:h,transparent:!0,side:Te,toneMapped:!1}),u=new q(new vn(a,o),d);return u.position.set(n,i,r),u.rotation.y=c,s.group.add(u),u}function Ge(s,t,e,n,i,r,a,o=0){s.box(r+.5,a+.5,.3,e,n,i-.02,t.dark,0,o,0)}function jg(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1],a=i+62,o=r+62;e.add(new Be(27,40),n.pavement,[a,.11,o],[-Math.PI/2,0,0]),e.cyl(4.2,4.8,.9,a,.5,o,n.stone,18),e.cyl(.7,.7,2,a,1.4,o,n.stone,12),e.box(11,16,11,a,8,o,n.sandstone),e.box(8.2,7,8.2,a,19.5,o,n.sandstone),e.cyl(5.4,5.4,1.2,a,23.2,o,n.stone,24),e.cyl(4.6,4.9,1.1,a,24.1,o,n.sandstone,24),e.dome(4.9,a,24.6,o,n.gold,.72,24),e.cyl(.12,.2,3.2,a,29.2,o,n.gold,8),e.sphere(.36,a,30.9,o,n.gold,1,1,1,10);for(let d=0;d<4;d++){const u=d*Math.PI/2,f=Math.sin(u),m=Math.cos(u);e.box(2.8,7,.4,a+f*5.55,5.5,o+m*5.55,n.dark,0,u,0),e.box(2.1,4.6,.5,a+f*5.65,8.3,o+m*5.65,n.stoneDark,0,u,0)}const c=$g();for(let d=0;d<4;d++){const u=d*Math.PI/2,f=new q(new Be(2.9,32),new $e({map:c,transparent:!0,side:Te,toneMapped:!1}));f.position.set(a+Math.sin(u)*5.65,20.4,o+Math.cos(u)*5.65),f.rotation.y=u,s.group.add(f)}s.addCollider(a,o,12,12),Ge(e,n,a,4.8,o+5.7,8,1.5),ze(s,"राजकोट","CLOCK TOWER · RAJKOT",a,4.8,o+5.85,7.4,1.85,0,{w:900,h:220,accent:"#e7b45b"});const l=i-155,h=r+155;e.add(new Be(46,48),n.lawn,[l,.1,h],[-Math.PI/2,0,0]),e.add(new Hs(32,36,48),n.pavement,[l,.13,h],[-Math.PI/2,0,0]);for(let d=0;d<9;d++){const u=d/9*ve;qg(e,n,l+Math.cos(u)*41,h+Math.sin(u)*41,.8+d%3*.15)}e.box(13,4,8,l,2,h-18,n.white),e.box(14.5,.4,9.5,l,4.2,h-18,n.terracotta),s.addCollider(l,h-18,14,9),Ge(e,n,l,3.2,h-13.7,8,1.16),ze(s,"रेस कोर्स","RACE COURSE · RAJKOT",l,3.2,h-13.55,8,1.3,0,{w:900,h:180,accent:"#e7b45b"})}function Zg(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1];e.box(14,.6,540,i-154,.35,r,n.pavement),e.box(14,.6,540,i-94,.35,r,n.pavement);for(let l=-250;l<=250;l+=18)e.box(.16,1.1,.16,i-148,1.3,r+l,n.metal),e.box(.16,1.1,.16,i-100,1.3,r+l,n.metal),l%36===0&&(e.box(4.5,.1,.1,i-148,1.9,r+l,n.metal),e.box(4.5,.1,.1,i-100,1.9,r+l,n.metal));e.box(120,.9,12,i-124,6.2,r,n.concrete),e.box(120,1.2,.7,i-124,7,r-5.7,n.metal),e.box(120,1.2,.7,i-124,7,r+5.7,n.metal);for(const l of[i-162,i-86])e.cyl(.5,.75,32,l,16,r,n.white,10),e.box(4.4,1.1,1.1,l,30.5,r,n.white),s.addCollider(l,r,2,2);const a=[];for(const l of[i-162,i-86])for(let h=0;h<9;h++){const d=h/8,u=l+(d-.5)*100,f=30-Math.abs(d-.5)*18;a.push(l,30,r,u,f,r-9),a.push(l,30,r,u,f,r+9)}const o=new xe;o.setAttribute("position",new Ft(a,3));const c=new jo(o,new Yr({color:"#e5dfd1",transparent:!0,opacity:.45}));s.group.add(c),e.box(70,.5,3.2,i-124,5.2,r-120,n.orange),e.torus(35,.4,i-124,5.2,r-120,n.orange,0,Math.PI/2,0),e.box(18,.5,12,i-100,4.5,r+190,n.white);for(const[l,h]of[[-8,-5],[8,-5],[-8,5],[8,5]])e.box(.4,4.5,.4,i-100+l,2.3,r+190+h,n.metal);Ge(e,n,i-100,3.6,r+175,10,1.4),ze(s,"साबरमती रिवरफ्रंट","SABARMATI RIVERFRONT · AHMEDABAD",i-100,3.6,r+175.2,10,1.6,0,{w:1e3,h:170,accent:"#e0b46f"});for(let l=0;l<3;l++){const h=i+130+l*22,d=r+140-l*8;e.box(18,13,16,h,6.5,d,l%2?n.sandstone:n.pink);for(let u=0;u<3;u++)for(let f=0;f<3;f++)e.box(2.1,2.7,.3,h-5.5+f*5.5,3.2+u*3.4,d+8.1,n.dark);e.box(19,.5,17,h,13.2,d,n.terracotta),s.addCollider(h,d,18,16)}}function Jg(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1];for(let h=0;h<6;h++){const d=i+90+h%3*42,u=r+85+Math.floor(h/3)*55;e.cyl(.55,1,34,d,17,u,n.white,12),e.box(2.2,1.1,4.2,d,34.2,u,n.white);const f=new Wt;f.position.set(d,34.2,u+2.2);const m=new q(new ae(.6,.6,.9,10),n.metal);m.rotation.x=Math.PI/2,f.add(m);for(let v=0;v<3;v++){const g=new q(new ot(.28,12.5,.16),n.white);g.position.set(0,6.4,.2);const p=new Wt;p.rotation.z=v/3*ve,p.add(g),f.add(p)}s.group.add(f),s.addAnimated(v=>{f.rotation.z=v*.55+h}),s.addCollider(d,u,2.5,2.5)}for(let h=0;h<5;h++){const d=h/5*ve,u=i+Math.cos(d)*105,f=r+Math.sin(d)*105;e.cyl(6.2,6.8,3,u,1.5,f,n.mud,18),e.cone(7.2,4,u,5,f,n.thatch,18),e.box(1.4,2.2,.3,u,1.2,f+6.5,n.dark),e.box(.9,.5,.3,u+3.5,1.8,f+6,n.dark),s.addCollider(u,f,12,12)}const a=new Wt,o=new q(new Oe(.55,1.2,4,8),n.sand);o.rotation.z=Math.PI/2,o.position.y=1.7,a.add(o);const c=new q(new ae(.18,.28,1.6,8),n.sand);c.position.set(1.15,2.25,0),c.rotation.z=-.35,a.add(c);const l=new q(new Ee(.36,10,8),n.sand);l.scale.set(1.3,.8,.7),l.position.set(1.65,2.95,0),a.add(l);for(const[h,d]of[[-.7,.35],[.7,.35],[-.7,-.35],[.7,-.35]]){const u=new q(new ae(.08,.1,1.5,6),n.sand);u.position.set(h,.85,d),a.add(u)}a.position.set(i-40,0,r+80),a.rotation.y=.7,a.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),s.group.add(a),Ge(e,n,i-130,4,r+165,12,1.5),ze(s,"सफ़ेद रण","WHITE RANN · KUTCH",i-130,4,r+165.2,12,1.7,0,{w:1100,h:170,accent:"#d8cfb0"})}function Qg(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1],a=i-155,o=r+62;e.box(94,1.2,88,a,.65,o,n.stone),e.box(110,.3,104,a+10,.15,o,n.stoneDark);for(let m=0;m<7;m++)e.box(94,.22,1,a,1.1-m*.13,o-44-m*1.3,n.stone);e.box(9,26,9,a-14,13.2,o,n.basalt),e.box(9,26,9,a+14,13.2,o,n.basalt),e.box(38,8,10,a,28,o,n.basalt),e.box(34,.8,11,a,32.3,o,n.stoneDark),e.torus(10,1,a,23,o,n.basalt,0,0,0);for(const m of[-1,1])e.dome(5.2,a+m*14,33.5,o,n.basalt,.85,18),e.cyl(.15,.2,2,a+m*14,39,o,n.stoneDark,7);for(let m=0;m<8;m++)e.box(2.8,1,10,a-16+m*4.6,32.3,o,n.basalt);e.box(7,4,7,a,8,o,n.dark),s.addCollider(a-14,o,9,9),s.addCollider(a+14,o,9,9),s.addCollider(a,o,38,10),Ge(e,n,a,35.5,o+5.6,14,1.8),ze(s,"गेटवे ऑफ इंडिया","GATEWAY OF INDIA · MUMBAI",a,35.5,o+5.75,14,2,0,{w:1200,h:170,accent:"#c9b38d"});const c=i-300,l=r-20;e.box(520,1.4,12,c-210,11,l,n.concrete),e.box(520,.5,.5,c-210,12.2,l-5.7,n.metal),e.box(520,.5,.5,c-210,12.2,l+5.7,n.metal);for(const m of[c-70,c-300])e.cyl(1.2,1.7,95,m,47,l,n.white,12),e.box(4.4,2,4.4,m,92,l,n.white),s.addCollider(m,l,3,3);const h=[];for(const m of[c-70,c-300])for(let v=0;v<18;v++){const g=v/17;h.push(m,92,l,m+(g-.5)*220,12+Math.abs(g-.5)*-14+15,l-5.7),h.push(m,92,l,m+(g-.5)*220,12+Math.abs(g-.5)*-14+15,l+5.7)}const d=new xe;d.setAttribute("position",new Ft(h,3)),s.group.add(new jo(d,new Yr({color:"#d8d7cf",transparent:!0,opacity:.42})));const u=[];for(let m=0;m<=30;m++){const v=m/30;u.push([i-90-Math.sin(v*Math.PI)*74,r-150+v*270])}const f=new q(new sc(new Qo(u.map(m=>new Yg(m[0],.9,m[1]))),40,.8,6,!1),n.stoneDark);f.castShadow=!0,s.group.add(f);for(let m=0;m<12;m++){const v=u[Math.round(m/11*30)];e.box(.2,1.4,.2,v[0],1.8,v[1],n.metal),e.box(.3,.12,.5,v[0],2.5,v[1],n.lampGlow)}for(let m=0;m<6;m++){const v=u[4+m*4];e.box(22,13+m%3*5,18,v[0]+24,7+m%3*2.5,v[1],m%2?n.cream:n.white),e.box(23,.6,19,v[0]+24,13.6+m%3*5,v[1],n.terracotta),s.addCollider(v[0]+24,v[1],22,18)}Ge(e,n,i+145,7,r-140,14,1.8),ze(s,"मुंबई","MUMBAI · MAHARASHTRA",i+145,7,r-140.2,14,2,0,{w:1200,h:170,accent:"#81a9b8"})}function tv(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1],a=i,o=r+62;e.cyl(58,60,.4,a,.2,o,n.concrete,40);for(let c=0;c<4;c++){const l=c<2?-34:34,h=c%2?-30:34,d=[72,96,64,82][c];e.box(26,d,26,a+l,d/2,o+h,n.cyberGlass),e.box(26.5,1.2,26.5,a+l,d,o+h,n.metal);for(let u=1;u<Math.floor(d/4);u++)e.box(26.4,.12,26.4,a+l,u*4,o+h,n.cyan,0,0,0);s.addCollider(a+l,o+h,26,26)}e.box(46,2.2,5,a,42,o+2,n.cyanGlass),e.box(2,26,2,a-62,13,o-40,n.metal),e.box(34,8,1,a-62,24,o-40,n.dark),Ge(e,n,a-62,24,o-40.7,32,7),ze(s,"साइबर हब","CYBER HUB · GURUGRAM",a-62,24,o-40.2,32,7,0,{w:1400,h:420,accent:"#8bd6ef",bg:"#0b1115"});for(let c=0;c<7;c++)e.cyl(.9,1.1,11,a-90+c*30,5.5,r-155,n.concrete,10),e.box(3.5,.8,3.5,a-90+c*30,11,r-155,n.concrete);e.box(220,1.3,9,a-0,12,r-155,n.concrete),e.box(220,.3,.3,a,12.8,r-159,n.metal),e.box(220,.3,.3,a,12.8,r-151,n.metal);for(let c=0;c<4;c++)e.rounded(14,3,3.2,a-20+c*15,14,r-155,n.metal),e.box(14.2,1,3.3,a-20+c*15,14.2,r-155,n.blue);e.box(50,18,34,i+100,9,r+120,n.white),e.box(52,1.2,36,i+100,18.3,r+120,n.concrete),s.addCollider(i+100,r+120,50,34),Ge(e,n,i+145,6,r-120,13,1.7),ze(s,"गुरुग्राम","GURUGRAM · HARYANA",i+145,6,r-120.2,13,1.9,0,{w:1200,h:170,accent:"#88b8cc"})}function ev(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1],a=i+62,o=r;e.box(76,13,42,a,6.5,o,n.warehouse),e.box(78,1,44,a,13.3,o,n.metal);for(let d=0;d<8;d++)e.box(1.4,13.5,42.2,a-33+d*9.4,6.7,o,n.warehouseDark);for(let d=0;d<3;d++)e.cyl(2.2,3.4,42+d*6,a-22+d*18,21+d*3,o-12,n.brick,14),e.cyl(2.4,2.4,1.2,a-22+d*18,42+d*6,o-12,n.darkRed,14);e.cyl(.4,.5,18,a+20,9,o+12,n.metal,8),e.cyl(4.5,4.5,5,a+20,20,o+12,n.metal,16),e.cone(4.8,2.2,a+20,23.6,o+12,n.metal,16);for(let d=0;d<5;d++)e.box(12,3.2,3.2,a+38,1.6+d%2*3.2,o-8+Math.floor(d/2)*5,d%2?n.redContainer:n.blueContainer);e.box(230,1.2,11,i,8,r,n.concrete),e.box(230,.3,.3,i,8.7,r-5.2,n.metal),e.box(230,.3,.3,i,8.7,r+5.2,n.metal);for(let d=-3;d<=3;d++)e.cyl(.8,1,8,i+d*32,4,r,n.concrete,10);e.box(70,1.1,11,i-150,4.2,r,n.concrete,0,0,-.11),e.box(70,1.1,11,i+150,4.2,r,n.concrete,0,0,.11),s.addCollider(a,o,76,42),Ge(e,n,a,6,o+21.5,20,2.2),ze(s,"बहादुरगढ़ फैक्ट्री","BAHADURGARH WORKS · NH-9",a,6,o+21.7,20,2.5,0,{w:1300,h:180,accent:"#c7905c"});const c=new Wt,l=new q(new ot(3.2,3.4,3),n.redContainer);l.position.set(0,2.2,3.4),c.add(l);const h=new q(new ot(3.2,3,7.5),n.warehouseDark);h.position.set(0,2.2,-1.8),c.add(h);for(const[d,u]of[[-1.5,2.5],[1.5,2.5],[-1.5,-3.2],[1.5,-3.2]]){const f=new q(new ae(.7,.7,.45,12).rotateZ(Math.PI/2),n.tire);f.position.set(d,.7,u),c.add(f)}c.position.set(i+110,0,r-40),c.rotation.y=.4,c.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),s.group.add(c),s.addCollider(i+110,r-40,4,11)}function nv(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1];e.add(new Be(62,48),n.pavement,[i,.08,r],[-Math.PI/2,0,0]),e.add(new Be(52,48),n.lawn,[i,.1,r],[-Math.PI/2,0,0]),e.box(130,.12,10,i,.14,r,n.pavement),e.box(10,.12,130,i,.14,r,n.pavement),e.box(11,30,11,i-13,15,r,n.sandstone),e.box(11,30,11,i+13,15,r,n.sandstone),e.box(38,9,12,i,32,r,n.sandstone),e.box(34,1,13,i,36.7,r,n.stone),e.torus(12,1.2,i,27,r,n.sandstone,0,0,0);for(let c=0;c<9;c++)e.box(2.6,1,12.2,i-14.4+c*3.6,36.8,r,n.sandstone);e.box(7,6,7,i,7,r,n.stoneDark),e.sphere(.7,i,10.8,r,n.flame,1,1.4,1,10),e.cyl(2.2,2.8,1.2,i,9.7,r,n.stoneDark,12),s.addCollider(i-13,r,11,11),s.addCollider(i+13,r,11,11),s.addCollider(i,r,38,12);for(let c=0;c<8;c++){const l=c/8*ve;e.add(new Be(.4,10),n.water,[i+Math.cos(l)*38,.2,r+Math.sin(l)*38],[-Math.PI/2,0,0])}const a=i+124,o=r+62;for(let c=0;c<4;c++){if(c===0)continue;if(c%2===0){e.box(96,14,5,a,7,o+(c===1?-38:38),n.redStone);for(let h=0;h<16;h++)e.box(3.2,2.5,5.4,a-45+h*6,15,o+(c===1?-38:38),n.redStone)}else{e.box(5,14,82,a+(c===2?-48:48),7,o,n.redStone);for(let h=0;h<13;h++)e.box(5.4,2.5,3.2,a+(c===2?-48:48),15,o-36+h*6,n.redStone)}}e.box(22,20,6,a,10,o+38,n.redStone),e.torus(8,1.4,a,13,o+40.8,n.redStone,0,0,0);for(const c of[-1,1])e.dome(7,a+c*13,20,o+38,n.white,.7);e.box(14,8,10,a,5,o,n.redStone),s.addCollider(a,o+38,96,5),s.addCollider(a,o-38,96,5),s.addCollider(a-48,o,5,82),s.addCollider(a+48,o,5,82);for(let c=0;c<8;c++)e.cyl(.8,1,10,i-110+c*30,5,r-145,n.concrete,10);e.box(250,1,8,i,11,r-145,n.concrete);for(let c=0;c<4;c++)e.rounded(13,2.8,3,i-20+c*14,13,r-145,n.metal),e.box(13.2,.6,3.1,i-20+c*14,13.2,r-145,n.blue);Ge(e,n,i,39.5,r+6.4,13,1.6),ze(s,"भारत गेट","BHARAT GATE · NEW DELHI",i,39.5,r+6.55,13,1.8,0,{w:1200,h:170,accent:"#d7a96a"});for(let c=0;c<8;c++){const l=c/8*ve;Kg(e,n,i+Math.cos(l)*55,r+Math.sin(l)*55,7)}}function iv(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1],a=i-124,o=r+124;e.add(new Be(80,40),n.sand,[a,.1,o],[-Math.PI/2,0,0],[1.4,1,.7]);for(let d=0;d<4;d++){const u=a+26+d*22,f=o-18+d%2*8;e.box(12,.2,8,u,.3,f,n.wood),e.box(10,3.2,.3,u,2,f-4,n.paint[d%n.paint.length]),e.box(.3,3.2,8,u-5,2,f,n.wood),e.box(.3,3.2,8,u+5,2,f,n.wood),e.box(12,.3,9,u,4,f,n.thatch),e.box(3,.2,.8,u,.9,f-2,n.wood)}for(let d=0;d<5;d++){const u=a+8+d*17,f=o+18-d%3*8;e.cyl(.06,.06,2.4,u,1.2,f,n.metal,6),e.cone(2.4,.7,u,2.6,f,n.paint[d%n.paint.length],12)}for(let d=0;d<8;d++)zh(e,n,a+40+d*9,o+24-d%4*7,.9+d%3*.18,.05);for(let d=0;d<7;d++)e.box(8,.3,1.2,a-54-d*5,.5,o-22,n.wood);for(let d=0;d<4;d++)e.cyl(.15,.2,3,a-58-d*9,1.3,o-22,n.wood,8);const c=i+62,l=r+62;e.box(24,10,16,c,5,l,n.white),e.box(7,18,7,c-9,9,l-8,n.white),e.box(7,18,7,c+9,9,l-8,n.white),e.dome(3.2,c-9,17.7,l-8,n.white,1.2),e.dome(3.2,c+9,17.7,l-8,n.white,1.2),e.torus(1.4,.18,c,13,l-8,n.gold,0,0,0),e.box(5,7,3,c,13,l-8,n.white),s.addCollider(c,l,24,16);const h=[n.paint[0],n.paint[1],n.paint[2],n.paint[3]];for(let d=0;d<6;d++){const u=i-10+d%3*26,f=r-70-Math.floor(d/3)*20;e.box(15,8,12,u,4,f,h[d%h.length]),e.box(16,.6,13,u,8.2,f,n.terracotta),e.box(4,5,.3,u,2.5,f+6.1,n.dark);for(let m=1;m<3;m++)for(let v=0;v<2;v++)e.box(2.2,2.2,.3,u-3+v*6,m*2.7,f+6.1,n.dark);s.addCollider(u,f,15,12)}Ge(e,n,a+40,5.5,o+30,12,1.6),ze(s,"कँडोलिम बीच","CANDOLIM BEACH · GOA",a+40,5.5,o+30.2,12,1.8,0,{w:1200,h:170,accent:"#e0a86f"})}function sv(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1],a=i,o=r;for(let c=0;c<9;c++)e.box(12,.25,1.8,a-c*0,.4,o+c*2,n.wood);e.box(8,.2,14,a,.4,o+10,n.wood);for(let c=0;c<5;c++)e.cyl(.16,.2,2.6,a-3.6+c*1.8,1.3,o+15+c%2*2,n.wood,8);for(let c=0;c<5;c++)e.cyl(.16,.2,2.6,a-3.6+c*1.8,1.3,o+2,n.wood,8);Ge(e,n,a,4.2,o+15.6,12,1.7),ze(s,"डल झील","DAL LAKE · SRINAGAR",a,4.2,o+15.75,12,1.9,0,{w:1200,h:180,accent:"#8bb9c9"});for(let c=0;c<3;c++){const l=a-140+c*32,h=r+30+c%2*28,d=new Wt,u=new q(new Oe(3.4,12,4,10),n.hull);u.rotation.z=Math.PI/2,u.scale.set(1,.45,.9),u.position.y=.55,d.add(u);const f=new q(new ot(10,3.2,4.4),n.houseboatWood);f.position.y=2.1,d.add(f);const m=new q(new ot(11,.45,5.2),n.houseboatRoof);m.position.y=3.95,d.add(m);for(let v=0;v<4;v++){const g=new q(new ot(1.5,1.2,.08),n.cyan);g.position.set(-3.6+v*2.4,2.3,2.25),d.add(g)}d.position.set(l,.25,h),d.rotation.y=.1+c*.15,d.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.receiveShadow=!0)}),s.group.add(d),s.addAnimated(v=>{d.position.y=.25+Math.sin(v*.6+c)*.08,d.rotation.z=Math.sin(v*.35+c)*.012})}for(let c=0;c<4;c++){const l=new Wt,h=new q(new Oe(.55,3.2,4,8),n.wood);h.rotation.z=Math.PI/2,h.scale.set(1,.35,.6),h.position.y=.3,l.add(h);const d=new q(new ot(1.4,1,1.1),n.terracotta);d.position.set(-.2,.85,0),l.add(d),l.position.set(a-150+c*25,.2,r+5+c%2*18),l.rotation.y=c*.7,s.group.add(l);const u=12+c*7,f=.1+c*.02,m=c*1.6;s.addAnimated(v=>{l.position.x=a-140+Math.cos(v*f+m)*u,l.position.z=r+20+Math.sin(v*f+m)*u,l.rotation.y=Math.atan2(-Math.sin(v*f+m),Math.cos(v*f+m))})}for(let c=0;c<20;c++){const l=a-155+c%5*18,h=r-30+Math.floor(c/5)*16;e.add(new Be(2.2+c%3,10),n.lotus,[l,.2,h],[-Math.PI/2,0,0])}for(let c=0;c<10;c++){const l=a+30+c%5*22,h=r-40+Math.floor(c/5)*40;e.cyl(.25,.4,8,l,4,h,n.bark,7),e.cone(3.2,8,l,9,h,n.pine,9)}}function rv(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1],a=i,o=r+124;e.box(26,8,18,a,4,o,n.white),e.dome(9,a,8.2,o,n.white,1.1,24),e.cyl(3.2,3.6,9,a,4.5,o,n.white,16),e.dome(3.1,a,9.1,o,n.white,1.3,16);for(const c of[-1,1])e.cyl(1.5,2.1,17,a+c*14,8.5,o-4,n.white,12),e.dome(2.1,a+c*14,17.3,o-4,n.white,1.2,12);for(let c=0;c<3;c++)e.torus(2.8,.3,a,13,o+9.2+c*2,n.white,0,0,0);e.box(30,.4,24,a,.2,o,n.stone),s.addCollider(a,o,26,18);for(let c=0;c<8;c++)e.box(30,.22,1.4,a,.11+c*.1,o+22+c*1.2,n.stone);e.box(130,.6,6,i+112,4.5,r+125,n.concrete);for(let c=0;c<5;c++)e.cyl(.5,.7,9,i+60+c*26,4.5,r+125,n.stone,8),e.box(.25,1,6,i+60+c*26,5.4,r+125,n.metal);for(let c=0;c<4;c++){const l=new Wt,h=new q(new Oe(1.6,4.2,4,8),n.wood);h.rotation.z=Math.PI/2,h.scale.set(1,.35,.7),h.position.y=.2,l.add(h);const d=new q(new ot(3.6,.2,2),n.white);d.position.y=1.25,l.add(d);for(const f of[-1,1]){const m=new q(new ae(.06,.06,1.1,6),n.metal);m.position.set(f*1.5,.7,0),l.add(m)}l.position.set(i+60+c*19,.15,r+110+c%2*18),l.rotation.y=c*.5,s.group.add(l);const u=c*1.3;s.addAnimated(f=>{l.position.y=.15+Math.sin(f*.8+u)*.05})}e.cyl(9,9,1,i+160,.55,r+140,n.stone,20);for(let c=0;c<6;c++){const l=c/6*ve;e.cyl(.2,.2,3.2,i+160+Math.cos(l)*5,2.1,r+140+Math.sin(l)*5,n.white,8)}e.dome(6,i+160,3.5,r+140,n.white,.7,20),Ge(e,n,i,5.5,r+155,11,1.5),ze(s,"बड़ा ताल","UPPER LAKE · BHOPAL",i,5.5,r+155.2,11,1.7,0,{w:1100,h:170,accent:"#9db7ae"})}function av(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1],a=i+6,o=r-42;e.box(50,6,12,a,3,o,n.pink),e.box(46,18,9,a,15,o-2,n.pink);for(let u=0;u<5;u++)for(let f=0;f<9;f++){const m=a-20+f*5,v=7+u*3.2;e.box(3,2.3,.4,m,v,o+2.7,n.pinkDark),e.box(2.2,1.5,.5,m,v,o+3,n.dark),e.box(3.4,.4,1,m,v+1.2,o+2.9,n.pinkLight),(f+u)%2===0&&e.dome(.9,m,v+1.6,o+2.8,n.pinkLight,.8,10)}e.box(52,1,13,a,24.5,o,n.pinkLight);for(let u=0;u<5;u++)e.dome(2.2,a-20+u*10,25.2,o,n.pinkLight,.8,12);s.addCollider(a,o,50,12),Ge(e,n,a,6,r-35.6,15,1.8),ze(s,"हवा महल","HAWA MAHAL · JAIPUR",a,6,r-35.4,15,2,0,{w:1200,h:180,accent:"#dc8b78"});const c=i-124,l=r+124;e.cyl(70,90,22,c,11,l,n.rock,24),e.cyl(56,64,6,c,25,l,n.sandstone,20);for(let u=0;u<7;u++){const f=u/7*ve;e.box(12,10,8,c+Math.cos(f)*40,32,l+Math.sin(f)*40,n.sandstone,0,-f,0),u%2===0&&e.dome(4,c+Math.cos(f)*40,38,l+Math.sin(f)*40,n.white,.8,14)}e.box(30,14,22,c,35,l,n.sandstone),e.dome(9,c,43,l,n.white,1,20);for(let u=0;u<9;u++){const f=u/8;e.box(8,.3,10,c+65*Math.cos(f*3.4)*(1-f*.4),1+u*2.6,l+65*Math.sin(f*3.4)*(1-f*.4),n.asphalt,0,f*2.4,0)}s.addCollider(c,l,140,140);const h=i+124,d=r+124;e.add(new Be(46,36),n.water,[h,.16,d],[-Math.PI/2,0,0],[1.2,1,.85]),e.box(26,10,20,h,5.2,d,n.pinkLight),e.dome(7.5,h,10.5,d,n.white,.9,18);for(const u of[-1,1])e.dome(3.4,h+u*9,10.3,d,n.white,1,12);Ge(e,n,i-155,5,r-140,12,1.6),ze(s,"गुलाबी नगर","PINK CITY · JAIPUR",i-155,5,r-140.2,12,1.8,0,{w:1200,h:170,accent:"#dc8b78"})}function ov(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1],a=i+124,o=r;e.box(34,3,26,a,1.5,o,n.marble),e.box(24,9,18,a,7.5,o,n.marble);for(let h=0;h<4;h++)e.cyl(1.2,1.4,10,a-9+h*6,5,o+11,n.marble,10);e.dome(9,a,12.5,o,n.marble,.95,22),e.dome(3.2,a,17.5,o,n.gold,1.2,14);for(const h of[-1,1])e.dome(4.2,a+h*10,12.4,o-8,n.marble,1,14),e.cyl(1,1.2,12,a+h*10,6,o-8,n.marble,10);e.box(8,5,2,a,4.5,o+19,n.dark),s.addCollider(a,o,34,26);for(let h=0;h<3;h++){const d=new Wt,u=new q(new Oe(1.3,3.4,4,8),n.white);u.rotation.z=Math.PI/2,u.scale.set(1,.35,.65),u.position.y=.2,d.add(u),d.position.set(i-70+h*12,.16,r+53+h%2*9),d.rotation.y=h*.6,s.group.add(d),s.addAnimated(f=>{d.position.y=.16+Math.sin(f+h)*.045})}const c=i-124,l=r+124;e.cyl(32,45,26,c,13,l,n.rock,18),e.box(10,3,8,c,27,l,n.stone);for(const[h,d]of[[-4,-3],[4,-3],[-4,3],[4,3]])e.cyl(.25,.25,4,c+h,30,l+d,n.wood,8);e.box(11,.4,9,c,32,l,n.thatch);for(let h=0;h<8;h++){const d=h/8*ve;e.cyl(.22,.34,7,i+Math.cos(d)*115,3.5,r+Math.sin(d)*105,n.bark,7),e.cone(2.8,7,i+Math.cos(d)*115,8,r+Math.sin(d)*105,n.pine,9)}Ge(e,n,i-55,5.2,r+58,12,1.6),ze(s,"नक्की झील","NAKKI LAKE · MOUNT ABU",i-55,5.2,r+58.2,12,1.8,0,{w:1100,h:170,accent:"#9ec0a0"})}function cv(s,t,e){const n=s.mats,i=t.center[0],r=t.center[1];e.box(8,.4,30,i,.4,r+70,n.wood);for(let c=0;c<8;c++)e.cyl(.15,.2,2.5,i-3.4+c%3*3.4,1.2,r+58+Math.floor(c/3)*10,n.wood,7);Ge(e,n,i,4,r+85,11,1.6),ze(s,"वेम्बनाड","VEMBANAD BACKWATERS · KERALA",i,4,r+85.2,11,1.8,0,{w:1200,h:170,accent:"#88b58b"});for(let c=0;c<3;c++){const l=i-45+c*28,h=r+115+c%2*22,d=new Wt,u=new q(new Oe(3,12,4,10),n.hull);u.rotation.z=Math.PI/2,u.scale.set(1,.4,.95),u.position.y=.55,d.add(u);const f=new q(new ot(10,2.8,4.2),n.wood);f.position.y=2,d.add(f);const m=new q(new ae(2.8,2.8,10.5,10,1,!1,0,Math.PI),n.thatch);m.rotation.z=Math.PI/2,m.position.y=3.5,d.add(m);for(let v=0;v<3;v++){const g=new q(new ot(1.4,1.1,.08),n.cyan);g.position.set(-3+v*3,2.1,2.2),d.add(g)}d.position.set(l,.2,h),d.rotation.y=.1,d.traverse(v=>{v.isMesh&&(v.castShadow=!0)}),s.group.add(d),s.addAnimated(v=>{d.position.y=.2+Math.sin(v*.5+c)*.06})}const a=i+95,o=r+30;e.cyl(.4,.5,10,a,5,o,n.wood,8),e.cyl(.3,.4,8,a+8,4,o+2,n.wood,8),e.box(10,.3,.3,a+4,9,o+1,n.wood),e.add(new vn(9,6),n.net,[a+4,5.5,o+3],[0,0,0]);for(let c=0;c<12;c++){const l=i-140+c%6*34,h=r+40+Math.floor(c/6)*46;zh(e,n,l,h,.8+c%4*.16,.08)}for(let c=0;c<5;c++){e.cyl(40+c*8,65+c*8,22+c*3,i+150,11+c*1.5,r-130-c*12,n.tea,18);for(let l=0;l<4;l++)e.torus(38+c*7,.5,i+150,4+l*5,r-130-c*12,n.teaDark,Math.PI/2,0,0)}for(let c=0;c<4;c++){const l=i+80+c%2*30,h=r-60-Math.floor(c/2)*32;e.box(16,6,12,l,3,h,n.cream),e.cone(12,3.2,l,7.5,h,n.terracotta,4,0,Math.PI/4,0),s.addCollider(l,h,16,12)}}const lv={rajkot:jg,ahmedabad:Zg,kutch:Jg,mumbai:Qg,gurugram:tv,bahadurgarh:ev,delhi:nv,goa:iv,kashmir:sv,bhopal:rv,jaipur:av,mountabu:ov,kerala:cv};function hv(s,t){const e=new In,n=lv[t.style];n&&(n(s,t,e),e.build(s.group))}const Ce={minX:-1500,maxX:1500,minZ:-1400,maxZ:1500},mn=[{id:"kashmir",name:"Srinagar",region:"Kashmir",state:"JAMMU & KASHMIR",center:[260,-1150],radius:205,style:"kashmir",landmark:"Dal Lake",landmarkOffset:[0,0],tagline:"The valley holds its breath.",description:"Snow light on Dal Lake, carved houseboats and the last quiet road before the mountains.",accent:"#8bb9c9",population:"1.2M",discovered:!0,weather:"mist"},{id:"delhi",name:"Delhi",region:"Delhi NCR",state:"DELHI",center:[620,-650],radius:235,style:"delhi",landmark:"Bharat Gate",landmarkOffset:[0,0],tagline:"Power has a postcode.",description:"Broad avenues, sandstone monuments and a city that never stops arguing.",accent:"#d7a96a",population:"32M",discovered:!0,weather:"smog"},{id:"gurugram",name:"Gurugram",region:"Haryana",state:"HARYANA",center:[465,-555],radius:185,style:"gurugram",landmark:"Cyber Hub",landmarkOffset:[0,62],tagline:"Glass towers, old deals.",description:"A skyline of mirrored glass above service lanes, parking towers and late-night cafés.",accent:"#88b8cc",population:"1.1M",discovered:!0,weather:"clear"},{id:"bahadurgarh",name:"Bahadurgarh",region:"Haryana",state:"HARYANA",center:[360,-710],radius:155,style:"bahadurgarh",landmark:"NH-9 Junction",landmarkOffset:[0,0],tagline:"The factory town on the capital’s edge.",description:"Foundries, warehouses and a flyover that ties Gurugram to Delhi. Every truck knows this junction.",accent:"#c7905c",population:"0.3M",discovered:!0,weather:"clear"},{id:"jaipur",name:"Jaipur",region:"Rajasthan",state:"RAJASTHAN",center:[150,-620],radius:205,style:"jaipur",landmark:"Hawa Mahal",landmarkOffset:[0,0],tagline:"The pink city remembers.",description:"Pink façades, jharokha windows and the long climb to Amer under a copper sky.",accent:"#dc8b78",population:"3.9M",discovered:!0,weather:"clear"},{id:"mountabu",name:"Mount Abu",region:"Rajasthan",state:"RAJASTHAN",center:[-360,-500],radius:150,style:"mountabu",landmark:"Nakki Lake",landmarkOffset:[0,0],tagline:"A hill station above the heat.",description:"Granite hills, Nakki Lake and a white marble temple in the trees.",accent:"#9ec0a0",population:"0.03M",discovered:!0,weather:"mist"},{id:"kutch",name:"Kutch",region:"Gujarat",state:"GUJARAT",center:[-980,-230],radius:215,style:"kutch",landmark:"White Rann",landmarkOffset:[-155,155],tagline:"White earth, endless sky.",description:"Salt flats that shine after rain, bhunga huts and wind turbines turning on the horizon.",accent:"#d8cfb0",population:"0.2M",discovered:!0,weather:"clear"},{id:"rajkot",name:"Rajkot",region:"Gujarat",state:"GUJARAT",center:[-760,160],radius:195,style:"rajkot",landmark:"Clock Tower",landmarkOffset:[62,62],tagline:"Where the story begins.",description:"Warm sandstone, chai corners and the old clock tower at the heart of Kathiawar.",accent:"#e0b46f",population:"1.8M",discovered:!0,weather:"clear"},{id:"ahmedabad",name:"Ahmedabad",region:"Gujarat",state:"GUJARAT",center:[-480,60],radius:215,style:"ahmedabad",landmark:"Sabarmati Riverfront",landmarkOffset:[-124,0],tagline:"Old city, new bridges.",description:"A riverfront of glass and stone, pol lanes behind it and the smell of fafda in the morning.",accent:"#d6b277",population:"8.6M",discovered:!0,weather:"haze"},{id:"mumbai",name:"Mumbai",region:"Maharashtra",state:"MAHARASHTRA",center:[-250,440],radius:235,style:"mumbai",landmark:"Gateway of India",landmarkOffset:[-155,62],tagline:"The city that swallows you whole.",description:"Monsoon, sea link, film dreams and a skyline that refuses to sit still.",accent:"#81a9b8",population:"21M",discovered:!0,weather:"rain"},{id:"bhopal",name:"Bhopal",region:"Madhya Pradesh",state:"MADHYA PRADESH",center:[350,210],radius:195,style:"bhopal",landmark:"Upper Lake",landmarkOffset:[0,124],tagline:"A lake with a long memory.",description:"White domes, slow boats and a city built around water.",accent:"#9db7ae",population:"2.4M",discovered:!0,weather:"haze"},{id:"goa",name:"Goa",region:"Goa",state:"GOA",center:[-60,720],radius:195,style:"goa",landmark:"Candolim Beach",landmarkOffset:[-124,124],tagline:"Susegad, but keep moving.",description:"Palm shade, painted villas, a white church and the Arabian Sea at the end of every lane.",accent:"#e0a86f",population:"1.5M",discovered:!0,weather:"clear"},{id:"kerala",name:"Kerala",region:"Kerala",state:"KERALA",center:[180,1010],radius:210,style:"kerala",landmark:"Vembanad Backwaters",landmarkOffset:[0,124],tagline:"The water keeps its own time.",description:"Backwaters, houseboats, coconut palms and tea hills fading into rain.",accent:"#88b58b",population:"3.3M",discovered:!0,weather:"rain"}],Zt=Object.fromEntries(mn.map(s=>[s.id,s])),Gh=[[-1280,-1500],[-1210,-620],[-1150,-150],[-1080,260],[-980,470],[-830,530],[-620,500],[-430,470],[-338,520],[-310,620],[-260,710],[-170,840],[-50,1e3],[120,1180],[390,1440],[1500,1500]],Hr=[{id:"rajkot-ahmedabad",from:"rajkot",to:"ahmedabad",points:[[-760,160],[-680,135],[-590,105],[-480,60]],width:16},{id:"rajkot-kutch",from:"rajkot",to:"kutch",points:[[-760,160],[-845,60],[-900,-70],[-945,-175],[-980,-230]],width:15},{id:"ahmedabad-mumbai",from:"ahmedabad",to:"mumbai",points:[[-480,60],[-440,150],[-390,250],[-330,345],[-285,405],[-250,440]],width:18},{id:"mumbai-goa",from:"mumbai",to:"goa",points:[[-250,440],[-225,520],[-175,600],[-110,675],[-60,720]],width:16},{id:"goa-kerala",from:"goa",to:"kerala",points:[[-60,720],[10,800],[75,875],[125,945],[180,1010]],width:16},{id:"kutch-mountabu",from:"kutch",to:"mountabu",points:[[-980,-230],[-940,-340],[-830,-440],[-680,-500],[-520,-530],[-360,-500]],width:15},{id:"mountabu-ahmedabad",from:"mountabu",to:"ahmedabad",points:[[-360,-500],[-300,-390],[-330,-250],[-400,-100],[-450,-20],[-480,60]],width:15},{id:"ahmedabad-bhopal",from:"ahmedabad",to:"bhopal",points:[[-480,60],[-340,90],[-190,130],[-40,160],[120,185],[260,200],[350,210]],width:18},{id:"bhopal-delhi",from:"bhopal",to:"delhi",points:[[350,210],[410,60],[470,-110],[530,-310],[585,-500],[620,-650]],width:20},{id:"delhi-gurugram",from:"delhi",to:"gurugram",points:[[620,-650],[575,-620],[520,-590],[465,-555]],width:20},{id:"delhi-bahadurgarh",from:"delhi",to:"bahadurgarh",points:[[620,-650],[600,-690],[520,-708],[430,-716],[360,-710]],width:18},{id:"gurugram-bahadurgarh",from:"gurugram",to:"bahadurgarh",points:[[465,-555],[430,-600],[400,-655],[375,-692],[360,-710]],width:15},{id:"delhi-jaipur",from:"delhi",to:"jaipur",points:[[620,-650],[540,-660],[450,-665],[350,-650],[250,-638],[150,-620]],width:18},{id:"gurugram-jaipur",from:"gurugram",to:"jaipur",points:[[465,-555],[400,-570],[340,-590],[260,-605],[150,-620]],width:14},{id:"jaipur-mountabu",from:"jaipur",to:"mountabu",points:[[150,-620],[40,-610],[-80,-585],[-200,-555],[-300,-525],[-360,-500]],width:15},{id:"delhi-kashmir",from:"delhi",to:"kashmir",points:[[620,-650],[600,-780],[560,-915],[500,-1020],[420,-1100],[330,-1140],[260,-1150]],width:18},{id:"jaipur-kutch",from:"jaipur",to:"kutch",points:[[150,-620],[20,-560],[-120,-480],[-260,-430],[-430,-400],[-620,-355],[-800,-310],[-980,-230]],width:14}],oi=[{id:"rajkot_flat",name:"Pranikk’s Rajkot Flat",city:"rajkot",offset:[-124,62],price:45e3,type:"SAFEHOUSE",color:"#6fb9d6",desc:"Two rooms above the old garage. A charpai, a kettle and a view of the clock tower.",heal:!0,interior:"house"},{id:"mumbai_sea",name:"Marine Drive Apartment",city:"mumbai",offset:[-124,-62],price:15e4,type:"PENTHOUSE",color:"#6fb9d6",desc:"A glass balcony over the Queen’s Necklace. The city hums below all night.",heal:!0,interior:"house"},{id:"goa_villa",name:"Susegad Villa",city:"goa",offset:[-62,-62],price:95e3,type:"VILLA",color:"#6fb9d6",desc:"A yellow Goan villa behind the palms. The gate sticks, the hammock does not.",heal:!0,interior:"house"},{id:"kashmir_houseboat",name:"Dal Lake Houseboat",city:"kashmir",offset:[-124,124],price:25e4,type:"HOUSEBOAT",color:"#6fb9d6",desc:"Carved deodar wood, a shikara at the door and snow on the Pir Panjal.",heal:!0,interior:"house"}],Cr=Object.fromEntries(oi.map(s=>[s.id,s])),we={ambassador:{id:"ambassador",name:"The Ambassador",brand:"Hindustan Motors",type:"sedan",price:0,topSpeed:31,accel:8.2,handling:1,color:"#e7dfc9",desc:"Your father’s 1998 Ambassador. Dented left door. Runs like a prayer."},sedan:{id:"sedan",name:"Vayudoot Sedan",brand:"Tata",type:"sedan",price:28e3,topSpeed:36,accel:10.5,handling:1.05,color:"#1d2732",desc:"A quiet highway sedan with cold AC and a boot full of secrets."},hatchback:{id:"hatchback",name:"Chhota Rocket",brand:"Maruti",type:"hatchback",price:18e3,topSpeed:32,accel:12.5,handling:1.22,color:"#b23b30",desc:"Light, loud and impossible to hate. The city car of choice."},suv:{id:"suv",name:"Bharat SUV",brand:"Mahindra",type:"suv",price:58e3,topSpeed:38,accel:9.2,handling:.88,color:"#2d3b33",desc:"High ground clearance for salt flats, ghats and bad decisions."},taxi:{id:"taxi",name:"Kaali-Peeli Taxi",brand:"Premier",type:"taxi",price:16e3,topSpeed:27,accel:7.4,handling:1.06,color:"#e5b83d",desc:"Mumbai’s yellow memory. The meter has not worked since 2011."},auto:{id:"auto",name:"Auto Rickshaw",brand:"Bajaj",type:"auto",price:12e3,topSpeed:19,accel:6.2,handling:1.35,color:"#2d6b45",desc:"Three wheels, one loud engine and a green canopy. Best way through a pol."},bike:{id:"bike",name:"Bullet 500",brand:"Royal Enfield",type:"bike",price:22e3,topSpeed:34,accel:14.5,handling:1.32,color:"#181a1b",desc:"A thump you feel in your chest. Kashmir is waiting for this one."},bus:{id:"bus",name:"State Express",brand:"Ashok Leyland",type:"bus",price:95e3,topSpeed:22,accel:4.2,handling:.6,color:"#8f2f2a",desc:"Forty seats, one cassette player. The whole country in a single aisle."}},be={city:"rajkot",offset:[0,74],yaw:Math.PI},Na=[{id:1,title:"Rajkot Roots",hindi:"राजकोट की जड़ें",range:[1,8],color:"#e7b45b",desc:"A garage, an old Ambassador and a ledger that should have stayed buried."},{id:2,title:"Gujarat Gold",hindi:"गुजरात का सोना",range:[9,16],color:"#d9a44d",desc:"Salt, wind and a smuggling route running from Kutch to the sea."},{id:3,title:"Mumbai Monsoon",hindi:"मुंबई का मानसून",range:[17,24],color:"#7ea8b9",desc:"The trail enters the film city as the rain washes the evidence into the sea."},{id:4,title:"Capital Conspiracy",hindi:"राजधानी का षड्यंत्र",range:[25,34],color:"#c99d6b",desc:"Gurugram glass, Bahadurgarh smoke and a minister who owns both."},{id:5,title:"Desert & Hills",hindi:"रेगिस्तान और पहाड़",range:[35,41],color:"#d89078",desc:"Jaipur, Mount Abu and the white desert — the second key changes everything."},{id:6,title:"Southern Tides",hindi:"दक्षिण की लहरें",range:[42,47],color:"#7fae83",desc:"Bhopal’s lake, Goa’s salt air and a backwater chase to the last clue."},{id:7,title:"Kashmir Finale",hindi:"कश्मीर का अंत",range:[48,50],color:"#8fb6c4",desc:"Snow, silence and the final run across the valley."}],Re=(s,t,e={})=>({type:"goto",p:s,label:t,...e}),Pn=(s,t,e={})=>({type:"talk",p:s,label:t,...e}),Ln=(s,t,e,n,i={})=>({type:"collect",p:s,count:t,radius:e,label:n,...i}),$n=(s,t,e,n={})=>({type:"race",p:s,time:t,label:e,...n}),Fe=(s,t,e={})=>({type:"delivery",p:s,label:t,...e}),Mi=(s,t,e,n={})=>({type:"chase",p:s,time:t,label:e,...n}),Cs=(s,t,e,n,i={})=>({type:"defend",p:s,time:t,radius:e,label:n,...i}),Rs=(s,t,e,n={})=>({type:"escape",p:s,time:t,label:e,...n}),ci=(s,t,e={})=>({type:"photo",p:s,label:t,...e}),dv=(s,t)=>({type:"buy",propertyId:s,label:t}),uv=(s,t)=>({type:"customize",target:s,label:t}),Q=(s,t,e,n)=>({s,hi:t,gu:e,en:n}),pn=[{id:1,chapter:1,title:"Ghar Wapsi",city:"rajkot",kind:"story",reward:1500,xp:250,flavor:"The old garage still smells of engine oil and your father’s beedis.",desc:"Ten years after leaving Rajkot, Pranikk returns to the garage his father left him. Bhavesh bhai is waiting with a key and a warning.",lines:[Q("BHAVESH BHAI","प्रणिक, दस साल बाद तू लौटा है। गैराज अब तेरा है।","પ્રણિક, દસ વર્ષ પછી તું પાછો આવ્યો. ગેરેજ હવે તારું છે.","Pranikk, you came back after ten years. The garage is yours now."),Q("PRANIKK","मेरे पापा का गैराज… और ये चाबी किसकी है?","મારા પપ્પાનું ગેરેજ… અને આ ચાવી કોની છે?","My father’s garage… and whose key is this?"),Q("BHAVESH BHAI","उसकी गाड़ी की। पर पहले अंदर आ, कुछ लोग तेरे बारे में पूछ रहे हैं।","એની ગાડીની. પણ પહેલા અંદર આવ, કેટલાક લોકો તારા વિશે પૂછી રહ્યા છે.","His car’s. But come inside first — some people have been asking about you.")],steps:[Pn([-62,62],"Meet Bhavesh bhai at Pranikk Garage")]},{id:2,chapter:1,title:"The Ambassador’s Key",city:"rajkot",kind:"story",reward:2200,xp:300,flavor:"Some machines remember the hands that built them.",desc:"The Ambassador has not run in years. Find three missing parts around the old market and bring them back to the garage.",lines:[Q("BHAVESH BHAI","गाड़ी चलानी है तो पहले उसके टुकड़े जोड़। मार्केट में तीन पुराने पुर्जे पड़े हैं।","ગાડી ચલાવવી છે તો પહેલા એના ભાગ જોડ. બજારમાં ત્રણ જૂના પુરજા પડ્યા છે.","If you want to drive it, put it together first. Three old parts are waiting in the market."),Q("PRANIKK","पापा की गाड़ी मुझे खुद ठीक करनी है।","પપ્પાની ગાડી મારે જાતે ઠીક કરવી છે.","I have to fix my father’s car myself.")],steps:[Ln([0,0],3,34,"Find 3 Ambassador parts around the old market"),Re([-62,62],"Return the parts to Pranikk Garage")]},{id:3,chapter:1,title:"Race Course Run",city:"rajkot",kind:"race",reward:2800,xp:350,flavor:"In Rajkot, a Sunday race is still a matter of family honour.",desc:"The local drivers want to see what the Trivedi boy can do. Win the Race Course sprint through five checkpoints.",lines:[Q("SALIM BHAI","गैराज का बेटा लौटा है? चल, रेस कोर्स पर दिखा दे कि तेरे पापा का खून है।","ગેરેજનો દીકરો પાછો આવ્યો? ચાલ, રેસ કોર્સ પર બતાવ કે તારા પપ્પાનું લોહી છે.","The garage boy is back? Come show us at Race Course that you have your father’s blood."),Q("PRANIKK","गाड़ी पुरानी है, सालिम भाई। ड्राइवर नया नहीं है।","ગાડી જૂની છે, સલીમ ભાઈ. ડ્રાઇવર નવો નથી.","The car is old, Salim bhai. The driver is not new.")],steps:[$n([0,0],86,"Win the Race Course sprint")]},{id:4,chapter:1,title:"Chai & Cables",city:"rajkot",kind:"delivery",reward:2100,xp:280,flavor:"Every revolution in this city starts with a glass of chai.",desc:"Bhavesh’s chai stall has a delivery to make, but the cables for the new generator have gone missing. Collect the crates and keep the stall open.",lines:[Q("BHAVESH BHAI","चार क्रेट चाय का माल है। रास्ते में कुछ लोगों ने जनरेटर की तारें भी उठा लीं।","ચાર ક્રેટ ચા નો માલ છે. રસ્તામાં કેટલાક લોકોએ જનરેટરની તાર પણ લઈ લીધી.","There are four crates of tea. Some people also took the generator cables on the way."),Q("PRANIKK","चाय ठंडी नहीं होगी, भाई।","ચા ઠંડી નહીં થાય, ભાઈ.","The tea will not go cold, bhai.")],steps:[Ln([62,-62],4,38,"Collect 4 chai crates and cable spools"),Fe([-124,62],"Deliver the crates to the chai stall")]},{id:5,chapter:1,title:"The Ledger",city:"rajkot",kind:"story",reward:2600,xp:340,flavor:"A notebook can be heavier than a truck.",desc:"Bhavesh says your father kept a second ledger. Meet him under the clock tower and photograph the pages before Vasant Seth’s men arrive.",lines:[Q("BHAVESH BHAI","तेरे पापा की एक दूसरी डायरी है। घड़ी टावर के नीचे मिलेगी। फोटो खींच लेना।","તારા પપ્પાની બીજી ડાયરી છે. ઘડિયાળ ટાવર નીચે મળશે. ફોટો પાડી લેવો.","Your father kept a second diary. It will be under the clock tower. Photograph the pages."),Q("PRANIKK","अगर ये सच है, तो वसंत सेठ सिर्फ़ कर्ज़ नहीं वसूल रहा।","જો આ સાચું છે, તો વસંત શેઠ ફક્ત દેવું નથી વસૂલતો.","If this is true, Vasant Seth is not just collecting debts.")],steps:[Re([62,62],"Reach the clock tower"),ci([62,62],"Photograph the ledger pages")]},{id:6,chapter:1,title:"Vasant’s Men",city:"rajkot",kind:"chase",reward:3200,xp:400,flavor:"The city looks different when someone is following you.",desc:"Vasant Seth’s men saw the photograph. Get back to the garage before they cut you off, then lose them in the old lanes.",lines:[Q("MEERA","प्रणिक, वो तुम्हें देख रहे हैं। गैराज तक सीधे मत जाओ।","પ્રણિક, તેઓ તને જોઈ રહ્યા છે. ગેરેજ સુધી સીધા ન જાઓ.","Pranikk, they have eyes on you. Do not go straight to the garage."),Q("PRANIKK","फिर गलियों से होकर जाऊँगा।","પછી ગલીઓમાંથી થઈને જઈશ.","Then I will go through the lanes.")],steps:[Rs([-62,62],42,"Escape to the garage through the old lanes")]},{id:7,chapter:1,title:"First Delivery",city:"rajkot",kind:"delivery",reward:3800,xp:460,flavor:"The first honest job is always a lie with good manners.",desc:"Bhavesh has a sealed box for a contact in Ahmedabad. Take the Ambassador, keep it under the speed limit, and do not open the box.",lines:[Q("BHAVESH BHAI","अहमदाबाद में एक डिब्बा पहुँचाना है। खोलना मत। पूछना भी मत।","અમદાવાદમાં એક ડબ્બો પહોંચાડવો છે. ખોલવો નહીં. પૂછવું પણ નહીં.","A box has to reach Ahmedabad. Do not open it. Do not even ask."),Q("PRANIKK","बीस साल का गैराज है, भाई। डिब्बे तो हम रोज़ उठाते हैं।","વીસ વર્ષનું ગેરેજ છે, ભાઈ. ડબ્બા તો આપણે રોજ ઉપાડીએ છીએ.","It is a twenty-year-old garage, bhai. We lift boxes every day.")],steps:[Re([-62,62],"Collect the sealed box from the garage"),Fe([0,0],"Drive the box to Ahmedabad",{city:"ahmedabad",vehicle:!0})]},{id:8,chapter:1,title:"Gujarat Calling",city:"rajkot",kind:"customize",reward:4200,xp:520,flavor:"A coat of paint is not vanity. It is armour.",desc:"The Ambassador survived the trip, but the box did not. Repaint the car, fit new rims, then take the highway north before Vasant’s men find the garage.",lines:[Q("MEERA","गाड़ी पहचानी जा रही है। रंग बदलो और शहर से बाहर निकलो।","ગાડી ઓળખાઈ રહી છે. રંગ બદલો અને શહેરની બહાર નીકળો.","The car is being recognised. Change the colour and get out of the city."),Q("PRANIKK","गुजरात छोड़ने से पहले एक काम बाकी है।","ગુજરાત છોડતા પહેલા એક કામ બાકી છે.","Before leaving Gujarat, there is one thing left to do.")],steps:[uv("vehicle","Repaint the Ambassador at Pranikk Garage"),Re([0,-186],"Reach the Ahmedabad highway junction")]},{id:9,chapter:2,title:"Sabarmati Sprint",city:"ahmedabad",kind:"race",reward:4800,xp:560,flavor:"The riverfront lights are kinder at 100 km/h.",desc:"Meera’s contact runs an illegal riverfront sprint. Win it to earn the attention of the salt-route brokers.",lines:[Q("MEERA","अहमदाबाद में हर रात रिवरफ्रंट पर रेस होती है। आज तुम भाग लो।","અમદાવાદમાં દર રાત રિવરફ્રન્ટ પર રેસ થાય છે. આજે તું ભાગ લે.","Every night there is a race on the riverfront. You are racing tonight."),Q("PRANIKK","और हार गया तो?","અને હારી ગયો તો?","And if I lose?"),Q("MEERA","तो तुम्हारी गाड़ी अगली बार किसी और के नाम पर होगी।","તો તારી ગાડી આગલી વાર બીજા કોઈના નામે હશે.","Then your car will be in someone else’s name next time.")],steps:[$n([-124,0],92,"Win the Sabarmati riverfront sprint")]},{id:10,chapter:2,title:"Old City Rickshaw",city:"ahmedabad",kind:"delivery",reward:3600,xp:430,flavor:"The pol lanes were not built for cars. That is the point.",desc:"Three parcels are stuck in the old city. Use an auto rickshaw, keep off the main roads and deliver them before the market closes.",lines:[Q("SALIM BHAI","तीन पार्सल पोल में फँसे हैं। ऑटो ले, गाड़ी से अंदर मत घुस।","ત્રણ પાર્સલ પોળમાં ફસાયા છે. ઓટો લે, ગાડીથી અંદર ન ઘુસ.","Three parcels are stuck in the pol. Take an auto, do not bring the car inside."),Q("PRANIKK","ऑटो की सीट पर बैठकर शहर देखना अलग ही बात है।","ઓટોની સીટ પર બેસીને શહેર જોવું અલગ જ વાત છે.","Seeing the city from an auto seat is something else.")],steps:[Ln([124,124],3,30,"Collect 3 parcels from the pol lanes"),Fe([-124,0],"Deliver the parcels to the riverfront")]},{id:11,chapter:2,title:"Riverfront Meeting",city:"ahmedabad",kind:"story",reward:3900,xp:470,flavor:"The Sabarmati carries everything quietly.",desc:"Meera has a name from the ledger: a broker called Vasant’s shadow. Meet her on the riverfront promenade.",lines:[Q("MEERA","डायरी में एक नाम है — ‘काला बाज़ार’。 ये सिर्फ़ राजकोट का खेल नहीं है।","ડાયરીમાં એક નામ છે — ‘કાળો બજાર’. આ ફક્ત રાજકોટની રમત નથી.","There is a name in the diary — Kaali Bazaar. This is not just a Rajkot game."),Q("PRANIKK","तो मुंबई चलेंगे।","તો મુંબઈ ચાલો.","Then we go to Mumbai.")],steps:[Pn([-124,0],"Meet Meera at the Sabarmati riverfront")]},{id:12,chapter:2,title:"Kutch Salt Run",city:"kutch",kind:"delivery",reward:5200,xp:600,flavor:"The white desert hides every track by morning.",desc:"A truck carrying ledger money is waiting at the edge of the White Rann. Drive it to the wind farm before the salt fog lifts.",lines:[Q("KABIR","सफ़ेद रण में ट्रक खड़ा है। सुबह होते ही रास्ता गायब हो जाएगा।","સફેદ રણમાં ટ્રક ઊભો છે. સવાર થતાં જ રસ્તો ગાયબ થઈ જશે.","The truck is waiting in the White Rann. By morning the track will be gone."),Q("PRANIKK","तो रात में ही निकलते हैं।","તો રાતમાં જ નીકળીએ.","Then we leave at night.")],steps:[Re([-155,155],"Reach the truck at the White Rann"),Fe([124,124],"Drive the truck to the Kutch wind farm",{vehicle:!0})]},{id:13,chapter:2,title:"White Desert Chase",city:"kutch",kind:"chase",reward:5600,xp:650,flavor:"In the Rann, headlights are the only landmarks.",desc:"A jeep leaves the wind farm with the ledger money. Follow it across the salt flats and stay close until the exchange point.",lines:[Q("MEERA","जीप भाग रही है! उसे नज़र से मत खोना — बस दूर मत जाना।","જીપ ભાગી રહી છે! એને નજરથી ન ખોવો — બસ દૂર ન જવું.","The jeep is running! Do not lose it — just do not get too far."),Q("PRANIKK","रण में छिपने की जगह नहीं होती।","રણમાં છુપાવાની જગ્યા નથી હોતી.","There is nowhere to hide in the Rann.")],steps:[Mi([124,124],38,"Tail the jeep across the White Rann")]},{id:14,chapter:2,title:"Windmill Sabotage",city:"kutch",kind:"collect",reward:5100,xp:590,flavor:"Four bolts can stop a village’s power.",desc:"Vasant’s men have sabotaged the wind farm. Find the four stolen turbine components before the grid fails.",lines:[Q("KABIR","टरबाइन के चार पुर्जे चोरी हो गए। गाँव अंधेरे में डूबेगा।","ટર્બાઇનના ચાર ભાગ ચોરાઈ ગયા. ગામ અંધારામાં ડૂબશે.","Four turbine parts were stolen. The village will go dark."),Q("PRANIKK","तो चारों वापस लाऊँगा।","તો ચારેય પાછા લાવીશ.","Then I will bring all four back.")],steps:[Ln([124,124],4,45,"Recover 4 turbine components"),Re([124,124],"Return the components to the wind farm")]},{id:15,chapter:2,title:"The Broker",city:"ahmedabad",kind:"defend",reward:6200,xp:720,flavor:"A broker’s office is a temple of other people’s money.",desc:"The broker agrees to talk, but Vasant’s men arrive first. Hold the office for thirty seconds until Meera arrives with the police.",lines:[Q("BROKER","तुम्हारे पास दो मिनट हैं। मेरी फ़ाइलें ले लो और जाओ।","તમારી પાસે બે મિનિટ છે. મારી ફાઇલો લઈ લો અને જાઓ.","You have two minutes. Take my files and go."),Q("PRANIKK","दरवाज़ा बंद करो। हम इंतज़ार करेंगे।","દરવાજો બંધ કરો. આપણે રાહ જોઈશું.","Close the door. We will wait.")],steps:[Cs([0,0],30,17,"Hold the broker’s office for 30 seconds")]},{id:16,chapter:2,title:"Gold Convoy",city:"ahmedabad",kind:"delivery",reward:7400,xp:850,flavor:"The convoy is not carrying gold. It is carrying names.",desc:"The broker’s files point to a convoy leaving Ahmedabad for Mumbai. Get the ledger to Arjun at the Gateway before the convoy is scrubbed.",lines:[Q("MEERA","काग़ज़ात मुंबई पहुँचाने हैं। अर्जुन गेटवे पर मिलेगा।","કાગળિયાં મુંબઈ પહોંચાડવાના છે. અર્જુન ગેટવે પર મળશે.","The papers must reach Mumbai. Arjun will be at the Gateway."),Q("PRANIKK","गुजरात का हिसाब अब मुंबई में मिलेगा।","ગુજરાતનો હિસાબ હવે મુંબઈમાં મળશે.","Gujarat’s account will now be settled in Mumbai.")],steps:[Re([0,0],"Collect the broker’s ledger"),Fe([-155,62],"Deliver the ledger to Arjun at the Gateway",{city:"mumbai",vehicle:!0})]},{id:17,chapter:3,title:"City of Dreams",city:"mumbai",kind:"story",reward:5600,xp:640,flavor:"The rain arrives before the train does.",desc:"Arjun, a film industry fixer, knows who bought the convoy. Meet him under the Gateway while the monsoon closes the harbour.",lines:[Q("ARJUN","गुजरात से आए हो? यहाँ हर चीज़ बिकती है — सपने भी, गवाह भी।","ગુજરાતથી આવ્યા છો? અહીં દરેક વસ્તુ વેચાય છે — સપના પણ, સાક્ષી પણ.","You came from Gujarat? Everything sells here — dreams, and witnesses too."),Q("PRANIKK","मुझे सिर्फ़ एक नाम चाहिए।","મને ફક્ત એક નામ જોઈએ.","I only need one name.")],steps:[Pn([-155,62],"Meet Arjun at the Gateway of India")]},{id:18,chapter:3,title:"Film City Package",city:"mumbai",kind:"delivery",reward:6100,xp:700,flavor:"Every film set has a second script nobody reads.",desc:"A package must reach a producer at Film City before the night shoot wraps. It is raining, the traffic is impossible, and someone is watching.",lines:[Q("ARJUN","पैकेज फ़िल्म सिटी पहुँचाना है। प्रोड्यूसर शूट खत्म होने से पहले चाहिए।","પેકેજ ફિલ્મ સિટી પહોંચાડવું છે. પ્રોડ્યુસરને શૂટ પૂરો થાય તે પહેલાં જોઈએ.","The package must reach Film City before the producer wraps the shoot."),Q("PRANIKK","बारिश में मुंबई की ट्रैफ़िक तो अपनी ही फ़िल्म है।","વરસાદમાં મુંબઈની ટ્રાફિક તો પોતાની જ ફિલ્મ છે.","Mumbai traffic in the rain is a film of its own.")],steps:[Re([124,-124],"Collect the package from Film City"),Fe([-124,-62],"Deliver it to the Marine Drive producer",{vehicle:!0})]},{id:19,chapter:3,title:"Sea Link Showdown",city:"mumbai",kind:"race",reward:6800,xp:780,flavor:"The sea link looks like a runway when the lights come on.",desc:"A street racer challenges you to a sea-link run. Beat him through the checkpoints, but keep the car in one piece.",lines:[Q("FARAH","समुद्र के ऊपर रेस? मुंबई में हिम्मत की कीमत होती है।","સમુદ્ર ઉપર રેસ? મુંબઈમાં હિંમતની કિંમત હોય છે.","A race over the sea? Courage has a price in Mumbai."),Q("PRANIKK","कीमत चुकाने के लिए ही तो आया हूँ।","કિંમત ચૂકવવા માટે જ તો આવ્યો છું.","I came here to pay it.")],steps:[$n([-186,0],98,"Win the Sea Link street race")]},{id:20,chapter:3,title:"Monsoon Tail",city:"mumbai",kind:"chase",reward:7200,xp:820,flavor:"The rain erases the road and the men who follow you.",desc:"A black SUV leaves the producer’s bungalow with the payment ledger. Tail it through the flooded streets of South Mumbai.",lines:[Q("ARJUN","काली SUV निकल गई। उसे फ़िल्म सिटी से पहले रोकना है।","કાળી SUV નીકળી ગઈ. એને ફિલ્મ સિટી પહોંચે તે પહેલાં રોકવી છે.","The black SUV is gone. Stop it before it reaches Film City."),Q("PRANIKK","बारिश में पीछा करना आसान नहीं।","વરસાદમાં પીછો કરવો સહેલો નથી.","Following in this rain is not easy.")],steps:[Mi([-124,-62],42,"Tail the black SUV through South Mumbai")]},{id:21,chapter:3,title:"Dharavi Drop",city:"mumbai",kind:"collect",reward:6500,xp:750,flavor:"The smallest lanes carry the biggest secrets.",desc:"Four parcels are hidden in Dharavi. Collect them without drawing attention and bring them to the safehouse.",lines:[Q("FARAH","धारावी में चार पैकेट हैं। सब अलग-अलग गलियों में।","ધારાવીમાં ચાર પેકેટ છે. બધા અલગ ગલીઓમાં.","There are four packets in Dharavi. All in different lanes."),Q("PRANIKK","गलियाँ जानता हूँ, अंदाज़ा नहीं।","ગલીઓ જાણું છું, અંદાજો નહીં.","I know lanes, not guesses.")],steps:[Ln([62,124],4,38,"Collect 4 parcels from Dharavi"),Fe([-124,-62],"Deliver the parcels to the Marine Drive safehouse",{vehicle:!0})]},{id:22,chapter:3,title:"Marine Drive Escape",city:"mumbai",kind:"escape",reward:7800,xp:880,flavor:"The Queen’s Necklace is brightest when you cannot stop.",desc:"Vasant’s men pick up your trail at the safehouse. Get to the Gateway before the road is blocked.",lines:[Q("FARAH","वो आ गए। गेटवे तक जाओ, वहाँ नाव है।","તેઓ આવી ગયા. ગેટવે સુધી જાઓ, ત્યાં નાવ છે.","They are here. Get to the Gateway — there is a boat waiting."),Q("PRANIKK","मुंबई में भागना भी एक कला है।","મુંબઈમાં ભાગવું પણ એક કળા છે.","Running in Mumbai is an art too.")],steps:[Rs([-155,62],46,"Escape to the Gateway before the road closes")]},{id:23,chapter:3,title:"The Producer",city:"mumbai",kind:"photo",reward:8200,xp:900,flavor:"A photograph is a witness that never blinks.",desc:"The producer is meeting Vasant’s man at Film City. Photograph the exchange, then confront the producer.",lines:[Q("ARJUN","फ़िल्म सिटी की छत से सब दिखेगा। बस फोटो साफ़ होनी चाहिए।","ફિલ્મ સિટીની છત પરથી બધું દેખાશે. ફક્ત ફોટો સાફ હોવો જોઈએ.","You will see everything from the Film City roof. The photo just has to be clear."),Q("PRANIKK","मेरे पापा कहते थे — सबूत कभी झूठ नहीं बोलता।","મારા પપ્પા કહેતા — પુરાવો કદી જૂઠું નથી બોલતું.","My father used to say — evidence never lies.")],steps:[Re([124,-124],"Reach the Film City rooftop"),ci([124,-124],"Photograph the exchange"),Pn([-124,-62],"Confront the producer at Marine Drive")]},{id:24,chapter:3,title:"Gateway Goodbye",city:"mumbai",kind:"story",reward:9200,xp:1e3,flavor:"Every city lets you leave. Mumbai makes you look back.",desc:"With the producer’s testimony, the trail turns to Delhi. Meet Meera at the Gateway one last time before the capital.",lines:[Q("MEERA","अगली कड़ी दिल्ली में है। गुरुग्राम, बहादुरगढ़… सब जुड़े हैं।","આગળની કડી દિલ્હીમાં છે. ગુરુગ્રામ, બહાદુરગઢ… બધું જોડાયેલું છે.","The next link is in Delhi. Gurugram, Bahadurgarh… all connected."),Q("PRANIKK","तो राजधानी चलते हैं।","તો રાજધાની ચાલો.","Then let us go to the capital.")],steps:[Pn([-155,62],"Meet Meera at the Gateway of India")]},{id:25,chapter:4,title:"Capital Entry",city:"delhi",kind:"story",reward:6400,xp:720,flavor:"Delhi keeps its promises in writing and its betrayals in person.",desc:"The convoy money was signed off in Delhi. Start at Bharat Gate and find the man who stamped the papers.",lines:[Q("ACP RATHORE","प्रणिक त्रिवेदी? तुम्हारा नाम एक बंद फ़ाइल में है।","પ્રણિક ત્રિવેદી? તમારું નામ એક બંધ ફાઇલમાં છે.","Pranikk Trivedi? Your name is in a closed file."),Q("PRANIKK","तो फ़ाइल खोलिए, सर। सच बाहर आना चाहता है।","તો ફાઇલ ખોલો, સર. સત્ય બહાર આવવા માંગે છે.","Then open the file, sir. The truth wants out.")],steps:[Pn([0,0],"Meet ACP Rathore at Bharat Gate")]},{id:26,chapter:4,title:"Metro Rush",city:"delhi",kind:"race",reward:7e3,xp:780,flavor:"The metro is faster. The car is louder.",desc:"A contact will hand over the stamp register only if you win the ring-road sprint under the metro line.",lines:[Q("FARAH","मेट्रो के नीचे रेस होगी। जीतो, तो रजिस्टर मिलेगा।","મેટ્રો નીચે રેસ થશે. જીતો, તો રજિસ્ટર મળશે.","There is a race under the metro. Win, and you get the register."),Q("PRANIKK","दिल्ली की सड़कें चौड़ी हैं, दिमाग़ भी चौड़ा रखना होगा।","દિલ્હીની સડકો પહોળી છે, દિમાગ પણ પહોળું રાખવું પડશે.","Delhi roads are wide. Keep your mind wider.")],steps:[$n([-124,0],96,"Win the metro ring-road sprint")]},{id:27,chapter:4,title:"Bahadurgarh Factory",city:"bahadurgarh",kind:"collect",reward:7600,xp:850,flavor:"The factory makes pipes. It also makes paper trails.",desc:"The convoy’s stamped papers are stored in a Bahadurgarh factory. Recover five evidence crates from the loading yard.",lines:[Q("ACP RATHORE","बहादुरगढ़ फैक्ट्री में पाँच क्रेट हैं। वहाँ गुरुग्राम का सुराग़ मिलेगा।","બહાદુરગઢ ફેક્ટરીમાં પાંચ ક્રેટ છે. ત્યાં ગુરુગ્રામનો સુરાગ મળશે.","There are five crates in the Bahadurgarh factory. They will lead to Gurugram."),Q("PRANIKK","फैक्ट्री की धूल में सच छिपा है।","ફેક્ટરીની ધૂળમાં સત્ય છુપાયું છે.","The truth is hidden in the factory dust.")],steps:[Ln([62,0],5,46,"Recover 5 evidence crates from the factory"),Fe([0,0],"Deliver the crates to the Bahadurgarh junction",{vehicle:!0})]},{id:28,chapter:4,title:"Gurugram Glass",city:"gurugram",kind:"story",reward:7800,xp:880,flavor:"The towers reflect everything except who owns them.",desc:"The crates contain a data key for a Gurugram cyber-hub. Photograph the server floor, then meet Rathore’s informant.",lines:[Q("DEVIKA","सर्वर फ्लोर पर कैमरा है। फोटो लो और बाहर आ जाओ।","સર્વર ફ્લોર પર કેમેરો છે. ફોટો લો અને બહાર આવી જાઓ.","There are cameras on the server floor. Take the photo and get out."),Q("PRANIKK","गुरुग्राम की रोशनी में सब कुछ दिखता है, सिवाय अपराध के।","ગુરુગ્રામની લાઇટમાં બધું દેખાય છે, ગુનો સિવાય.","Everything shows in Gurugram’s light, except the crime.")],steps:[Re([0,62],"Reach Cyber Hub"),ci([0,62],"Photograph the server floor"),Pn([124,0],"Meet Devika at the metro station")]},{id:29,chapter:4,title:"Cyber Heist",city:"gurugram",kind:"defend",reward:8500,xp:950,flavor:"Data does not bleed. The people around it do.",desc:"Devika needs thirty seconds to copy the server. Hold the data centre while Vasant’s men try to cut the power.",lines:[Q("DEVIKA","तीस सेकंड। बस तीस सेकंड मुझे दो।","ત્રીસ સેકન્ડ. બસ ત્રીસ સેકન્ડ મને આપો.","Thirty seconds. Just give me thirty seconds."),Q("PRANIKK","दरवाज़ा मेरा, कॉपी तुम्हारी।","દરવાજો મારો, કોપી તમારી.","The door is mine. The copy is yours.")],steps:[Cs([-124,62],30,18,"Defend the data centre for 30 seconds")]},{id:30,chapter:4,title:"NH-9 Run",city:"bahadurgarh",kind:"delivery",reward:8800,xp:980,flavor:"The highway connects three cities and one lie.",desc:"The copied data must reach Delhi before the minister’s office wipes the server. Take the NH-9 flyover and do not stop.",lines:[Q("ACP RATHORE","डेटा दिल्ली पहुँचाओ। बहादुरगढ़ से गुरुग्राम होते हुए।","ડેટા દિલ્હી પહોંચાડો. બહાદુરગઢથી ગુરુગ્રામ થઈને.","Get the data to Delhi. From Bahadurgarh through Gurugram."),Q("PRANIKK","NH-9 पर आज कोई नींद नहीं।","NH-9 પર આજે કોઈ ઊંઘ નહીં.","Nobody sleeps on NH-9 today.")],steps:[Re([0,0],"Collect the copied data at the junction"),Fe([0,0],"Deliver the data to Delhi",{city:"delhi",vehicle:!0})]},{id:31,chapter:4,title:"Red Fort Rally",city:"delhi",kind:"race",reward:9200,xp:1020,flavor:"The old walls have seen faster things than cars.",desc:"A decoy convoy leaves the Red Fort at midnight. Follow the race route to identify the minister’s lead car.",lines:[Q("FARAH","लाल किले से काफ़िला निकलेगा। रेस के रास्ते से उन्हें काटना है।","લાલ કિલ્લેથી કાફલો નીકળશે. રેસના રસ્તે તેમને કાપવા છે.","The convoy leaves the Red Fort. Cut them off on the race route."),Q("PRANIKK","दिल्ली की रात में रोशनी ही रास्ता है।","દિલ્હીની રાતમાં રોશની જ રસ્તો છે.","In a Delhi night, light is the only road.")],steps:[$n([124,62],94,"Win the Red Fort midnight rally")]},{id:32,chapter:4,title:"The Minister’s Man",city:"delhi",kind:"chase",reward:9800,xp:1100,flavor:"Every powerful car has a nervous passenger.",desc:"The minister’s aide is moving the payment records. Tail his car from Bharat Gate to the airport without being seen.",lines:[Q("ACP RATHORE","काली कार एयरपोर्ट जा रही है। उसके पीछे रहो, बहुत पीछे नहीं।","કાળી કાર એરપોર્ટ જઈ રહી છે. એની પાછળ રહો, બહુ પાછળ નહીં.","The black car is heading to the airport. Stay behind it, not too far."),Q("PRANIKK","दिल्ली में दूरी ही सबसे अच्छा सबूत है।","દિલ્હીમાં અંતર જ સૌથી સારો પુરાવો છે.","In Delhi, distance is the best evidence.")],steps:[Mi([124,62],46,"Tail the minister’s car to the airport")]},{id:33,chapter:4,title:"Blackout",city:"gurugram",kind:"escape",reward:10200,xp:1150,flavor:"When the power goes, the city becomes a different place.",desc:"The minister orders a blackout in Gurugram. Use the dark to reach Bahadurgarh with the server drive.",lines:[Q("DEVIKA","बिजली गई है। सर्वर ड्राइव लेकर बहादुरगढ़ निकलो।","લાઇટ ગઈ છે. સર્વર ડ્રાઇવ લઈને બહાદુરગઢ નીકળો.","The power is out. Take the server drive and get to Bahadurgarh."),Q("PRANIKK","अंधेरे में गाड़ी चलाना बचपन से आता है।","અંધારામાં ગાડી ચલાવવી બચપણથી આવડે છે.","I have driven in the dark since childhood.")],steps:[Rs([0,0],55,"Escape Gurugram and reach Bahadurgarh",{city:"bahadurgarh"})]},{id:34,chapter:4,title:"Delhi Files",city:"delhi",kind:"story",reward:11200,xp:1250,flavor:"The file is open now. So are old wounds.",desc:"Rathore has enough to arrest the minister’s aide. Meet him at Bharat Gate and decide where the story goes next.",lines:[Q("ACP RATHORE","ये फ़ाइल अब खुली है। लेकिन असली साज़िश कश्मीर में बैठी है।","આ ફાઇલ હવે ખુલ્લી છે. પણ અસલી કાવતરું કાશ્મીરમાં બેઠું છે.","This file is open now. But the real conspiracy sits in Kashmir."),Q("PRANIKK","तो कश्मीर जाऊँगा। पहले जयपुर से एक चाबी लेनी है।","તો કાશ્મીર જઈશ. પહેલા જયપુરથી એક ચાવી લેવી છે.","Then I will go to Kashmir. But first, a key from Jaipur.")],steps:[Pn([0,0],"Meet ACP Rathore at Bharat Gate")]},{id:35,chapter:5,title:"Pink City Meet",city:"jaipur",kind:"story",reward:7200,xp:800,flavor:"Jaipur paints its secrets the colour of hospitality.",desc:"The ledger’s second key is with an old restorer in Jaipur. Find him near Hawa Mahal.",lines:[Q("ZOY A","तुम्हारे पापा ने ये चाबी मेरे पास छोड़ी थी। दस साल से इंतज़ार कर रही हूँ।","તમારા પપ્પાએ આ ચાવી મારી પાસે મૂકી હતી. દસ વર્ષથી રાહ જોઈ રહી છું.","Your father left this key with me. I have been waiting for ten years."),Q("PRANIKK","तो आज दस साल का हिसाब बराबर होगा।","તો આજે દસ વર્ષનો હિસાબ બરાબર થશે.","Then ten years of accounts settle today.")],steps:[Pn([0,0],"Meet Zoya at Hawa Mahal")]},{id:36,chapter:5,title:"Hawa Mahal Heist",city:"jaipur",kind:"collect",reward:7800,xp:880,flavor:"A hundred windows, a hundred ways to disappear.",desc:"Vasant’s courier hid five ledger letters inside the Hawa Mahal restoration. Collect them before the palace closes.",lines:[Q("ZOY A","पाँच लिफ़ाफ़े महल के अंदर छिपे हैं। हर लिफ़ाफ़े में एक नाम है।","પાંચ પરબીડિયા મહેલની અંદર છુપાયા છે. દરેક પરબીડિયામાં એક નામ છે.","Five envelopes are hidden inside the palace. Each carries a name."),Q("PRANIKK","नाम इकट्ठे करेंगे, फिर कश्मीर जाएँगे।","નામ ભેગા કરીશું, પછી કાશ્મીર જઈશું.","We collect the names, then we go to Kashmir.")],steps:[Ln([0,0],5,38,"Collect 5 ledger letters inside Hawa Mahal"),Re([-124,124],"Return the letters to Zoya")]},{id:37,chapter:5,title:"Amer Fort Climb",city:"jaipur",kind:"race",reward:8400,xp:940,flavor:"The hill road has no guardrail for liars.",desc:"The courier is escaping up to Amer Fort. Beat him on the climb before he reaches the old gate.",lines:[Q("ZOY A","कूरियर अमेर की पहाड़ी पर भाग रहा है। उसे गेट से पहले रोको।","કુરિયર અમેરની ટેકરી પર ભાગી રહ્યો છે. એને ગેટ પહેલાં રોકો.","The courier is fleeing up the Amer hill. Stop him before the gate."),Q("PRANIKK","पहाड़ी रास्ता गाड़ी से ज़्यादा दिल से चलता है।","ટેકરીનો રસ્તો ગાડીથી વધુ દિલથી ચાલે છે.","A hill road is driven with the heart more than the car.")],steps:[$n([-124,124],100,"Win the Amer Fort hill climb")]},{id:38,chapter:5,title:"Mount Abu Monsoon",city:"mountabu",kind:"photo",reward:8800,xp:980,flavor:"The clouds come to Mount Abu to rest.",desc:"The courier’s phone was last active near Nakki Lake. Photograph the meeting at the temple, then follow the car down the hill.",lines:[Q("ZOY A","नक्की झील के पास मुलाक़ात है। फोटो लो, फिर पीछा करो।","નક્કી ઝીલ પાસે મુલાકાત છે. ફોટો લો, પછી પીછો કરો.","There is a meeting near Nakki Lake. Take the photo, then follow."),Q("PRANIKK","पहाड़ पर बारिश और शहर में आग — दोनों एक जैसी तेज़ हैं।","પહાડ પર વરસાદ અને શહેરમાં આગ — બંને એકસરખા ઝડપી છે.","Rain on the hill and fire in the city — both move fast.")],steps:[ci([0,0],"Photograph the meeting at Nakki Lake"),Mi([-124,124],42,"Follow the courier down the hill")]},{id:39,chapter:5,title:"Nakki Lake Drop",city:"mountabu",kind:"delivery",reward:9e3,xp:1e3,flavor:"A lake remembers every stone thrown into it.",desc:"The courier dropped a waterproof case into Nakki Lake. Recover it and deliver it to Zoya before Vasant’s men return.",lines:[Q("ZOY A","केस झील में गिरा है। तुम्हें तैरना आता है?","કેસ સરોવરમાં પડ્યો છે. તને તરવું આવડે છે?","The case fell into the lake. Can you swim?"),Q("PRANIKK","गुजरात के किनारे पर बड़ा हुआ हूँ।","ગુજરાતના કિનારે મોટો થયો છું.","I grew up on the Gujarat coast.")],steps:[Re([0,0],"Reach Nakki Lake"),Fe([124,0],"Deliver the waterproof case to the temple",{vehicle:!0})]},{id:40,chapter:5,title:"Desert Mirage",city:"kutch",kind:"defend",reward:9600,xp:1080,flavor:"In the Rann, even a lie can look like water.",desc:"The case contains coordinates for a Kutch drop. Hold the salt-flat waypoint while Kabir’s team recovers the final crate.",lines:[Q("KABIR","रण में एक क्रेट है। हमें बीस सेकंड चाहिए। तुम रास्ता रोको।","રણમાં એક ક્રેટ છે. અમને વીસ સેકન્ડ જોઈએ. તમે રસ્તો રોકો.","There is a crate in the Rann. We need twenty seconds. You hold the road."),Q("PRANIKK","सफ़ेद ज़मीन, लाल धूल। ठीक है।","સફેદ જમીન, લાલ ધૂળ. ઠીક છે.","White ground, red dust. Fine.")],steps:[Cs([-155,155],28,20,"Hold the White Rann drop for 28 seconds")]},{id:41,chapter:5,title:"The Second Key",city:"jaipur",kind:"escape",reward:10500,xp:1180,flavor:"The second key does not open a lock. It opens a name.",desc:"The case holds the second key. Vasant’s men want it back. Get to Zoya’s workshop and photograph the final page.",lines:[Q("ZOY A","चाबी मेरे पास लाओ। अब पूरा नाम खुलेगा।","ચાવી મારી પાસે લાવો. હવે પૂરું નામ ખૂલશે.","Bring the key to me. Now the full name will open."),Q("PRANIKK","कश्मीर में जो बैठा है, उसका नाम।","કાશ્મીરમાં જે બેઠો છે, એનું નામ.","The name of the one sitting in Kashmir.")],steps:[Rs([0,0],48,"Escape to Zoya’s workshop with the second key"),ci([0,0],"Photograph the final ledger page")]},{id:42,chapter:6,title:"Bhopal Backwaters",city:"bhopal",kind:"chase",reward:8500,xp:960,flavor:"The lake keeps the city calm. The roads do not.",desc:"A witness from the Delhi file is hiding in Bhopal. Follow the courier along the Upper Lake before he reaches the highway.",lines:[Q("ACP RATHORE","भोपाल में एक गवाह है। कूरियर उसे लेने जा रहा है।","ભોપાલમાં એક સાક્ષી છે. કુરિયર એને લેવા જઈ રહ્યો છે.","There is a witness in Bhopal. The courier is going to collect him."),Q("PRANIKK","झील के किनारे पीछा, फिर शहर में।","સરોવર કિનારે પીછો, પછી શહેરમાં.","Follow along the lake, then into the city.")],steps:[Mi([0,124],45,"Tail the courier along Upper Lake")]},{id:43,chapter:6,title:"Lake City Delivery",city:"bhopal",kind:"delivery",reward:8800,xp:980,flavor:"The witness speaks only once. Make sure he gets heard.",desc:"The witness’s statement must reach the Bhopal mosque archive before the courier’s men burn it.",lines:[Q("WITNESS","मेरी बात सिर्फ़ उसी को देना जो झील के पास रहता है।","મારી વાત ફક્ત એને જ આપવી જે સરોવર પાસે રહે છે.","Give my statement only to the one who lives by the lake."),Q("PRANIKK","आपकी आवाज़ सुरक्षित पहुँचेगी।","તમારો અવાજ સુરક્ષિત પહોંચશે.","Your voice will arrive safely.")],steps:[Re([0,124],"Collect the witness statement"),Fe([62,62],"Deliver it to the mosque archive",{vehicle:!0})]},{id:44,chapter:6,title:"Goa Beach Run",city:"goa",kind:"race",reward:9200,xp:1040,flavor:"The sea does not care who wins. The crowd does.",desc:"A beachside race in Goa decides who gets the safehouse key. Win it without ending up in the water.",lines:[Q("FARAH","गोवा में रेस है। जीतो, तो विला की चाबी तुम्हारी।","ગોવામાં રેસ છે. જીતો, તો વિલાની ચાવી તમારી.","There is a race in Goa. Win it and the villa key is yours."),Q("PRANIKK","समुद्र के किनारे गाड़ी चलाना नया है।","સમુદ્ર કિનારે ગાડી ચલાવવી નવી છે.","Driving by the sea is new to me.")],steps:[$n([-124,124],92,"Win the Goa beach run")]},{id:45,chapter:6,title:"Susegad Safehouse",city:"goa",kind:"buy",reward:11e3,xp:1250,flavor:"A yellow house, a broken gate and a place to breathe.",desc:"The race prize is first refusal on a Goan villa. Buy the safehouse, then hold it while the courier’s men make one last attempt.",lines:[Q("FARAH","विला बिक रहा है। तुम्हारे पास पैसे हैं ना?","વિલા વેચાય છે. તમારી પાસે પૈસા છે ને?","The villa is for sale. You have the money, right?"),Q("PRANIKK","सुरक्षित घर होना भी एक जवाब है।","સુરક્ષિત ઘર હોવું પણ એક જવાબ છે.","Having a safe house is an answer too.")],steps:[dv("goa_villa","Buy the Susegad Villa"),Cs([-62,-62],25,18,"Hold the villa for 25 seconds")]},{id:46,chapter:6,title:"Kerala Houseboat",city:"kerala",kind:"collect",reward:9600,xp:1080,flavor:"The backwaters carry letters better than roads.",desc:"The final ledger page is split across four houseboats. Collect the pages from the backwater jetty.",lines:[Q("KABIR","केरल में चार नावें हैं। हर नाव पर एक पन्ना है।","કેરાલામાં ચાર નાવો છે. દરેક નાવ પર એક પાનું છે.","There are four boats in Kerala. Each carries a page."),Q("PRANIKK","पानी पर चलने वाला शहर अलग ही होता है।","પાણી પર ચાલતું શહેર અલગ જ હોય છે.","A city that moves on water is a different thing.")],steps:[Re([0,0],"Reach the Kerala backwater jetty"),Ln([0,124],4,42,"Collect 4 pages from the houseboats")]},{id:47,chapter:6,title:"Backwater Chase",city:"kerala",kind:"chase",reward:10200,xp:1150,flavor:"The last page names the man in Kashmir.",desc:"The courier escapes by boat. Follow the wake through the backwaters until he reaches the sea.",lines:[Q("KABIR","वो नाव से भाग रहा है! पीछे रहो, पानी उथला है।","એ નાવથી ભાગી રહ્યો છે! પાછળ રહો, પાણી ઓછું છે.","He is escaping by boat! Stay behind — the water is shallow."),Q("PRANIKK","केरल की हवा भी पीछा करती है।","કેરાલાની હવા પણ પીછો કરે છે.","Even the Kerala air follows.")],steps:[Mi([0,124],52,"Follow the courier through the backwaters")]},{id:48,chapter:7,title:"Valley of Silence",city:"kashmir",kind:"story",reward:12e3,xp:1400,flavor:"Snow makes every sound important.",desc:"The final name leads to a houseboat on Dal Lake. Meet Meera and Rathore at the lake before the last meeting.",lines:[Q("MEERA","कश्मीर पहुँच गए। अब वापसी नहीं।","કાશ્મીર પહોંચી ગયા. હવે પાછા નહીં.","We reached Kashmir. No turning back now."),Q("ACP RATHORE","यहाँ कानून धीरे चलता है। तुम तेज़ चलो।","અહીં કાયદો ધીમે ચાલે છે. તમે ઝડપથી ચાલો.","The law moves slowly here. You move fast."),Q("PRANIKK","मेरे पापा का हिसाब आज पूरा होगा।","મારા પપ્પાનો હિસાબ આજે પૂરો થશે.","My father’s account ends today.")],steps:[Pn([0,0],"Meet Meera at Dal Lake")]},{id:49,chapter:7,title:"Dal Lake Duel",city:"kashmir",kind:"chase",reward:14e3,xp:1600,flavor:"The shikara does not leave a wake. The truth does.",desc:"Vasant’s boat makes a run for the far shore. Follow it across Dal Lake, then hold the houseboat until the police arrive.",lines:[Q("MEERA","नाव भाग रही है! उसे किनारे तक जाने मत दो।","નાવ ભાગી રહી છે! એને કિનારે જવા દેવો નહીં.","The boat is running! Do not let it reach the shore."),Q("PRANIKK","झील में कोई छिप नहीं सकता।","સરોવરમાં કોઈ છુપાઈ શકતું નથી.","Nobody can hide on a lake.")],steps:[Mi([0,0],46,"Follow Vasant’s boat across Dal Lake"),Cs([-124,124],30,18,"Hold the houseboat until the police arrive")]},{id:50,chapter:7,title:"The Last Run",city:"kashmir",kind:"finale",reward:25e3,xp:3e3,flavor:"One country. One man. One last run.",desc:"Vasant Seth is escaping through the valley with the original ledger. Race him to the mountain pass, expose the ledger, and end the Kaali Bazaar for good.",lines:[Q("VASANT SETH","तुम्हारे पापा भी ऐसे ही आए थे, प्रणिक। सच लेकर।","તમારા પપ્પા પણ આવા જ આવ્યા હતા, પ્રણિક. સાચ લઈને.","Your father came like this too, Pranikk. Carrying the truth."),Q("PRANIKK","और तुमने उन्हें चुप करा दिया। आज शहर सुन रहा है।","અને તમે તેમને ચૂપ કરાવી દીધા. આજે શહેર સાંભળી રહ્યું છે.","And you silenced him. Today the city is listening."),Q("MEERA","दौड़ो, प्रणिक! पास तक!","દોડો, પ્રણિક! પાસ સુધી!","Drive, Pranikk! To the pass!")],steps:[$n([124,-124],105,"Race Vasant to the mountain pass"),Rs([0,0],60,"Escape the valley with the original ledger"),ci([0,0],"Expose the ledger at Dal Lake")]}],Fs=[{id:"side_chai",title:"Chai Express",city:"rajkot",kind:"side",reward:900,xp:80,desc:"Four chai flasks, one morning, and half of Rajkot waiting.",repeatable:!0,steps:[Ln([0,0],4,34,"Collect 4 chai flasks"),Fe([-124,62],"Deliver the flasks to the market")]},{id:"side_airport",title:"Airport Pickup",city:"ahmedabad",kind:"side",reward:1200,xp:100,desc:"A nervous passenger needs a quiet ride from the airport.",repeatable:!0,steps:[Re([0,186],"Reach Ahmedabad airport"),Fe([-124,0],"Drive the passenger to the riverfront",{vehicle:!0})]},{id:"side_taxi",title:"Taxi Shift",city:"mumbai",kind:"side",reward:1500,xp:120,desc:"Three fares, one monsoon, no meter.",repeatable:!0,steps:[Ln([62,124],3,32,"Pick up 3 taxi fares"),Fe([-124,-62],"Drop them at Marine Drive",{vehicle:!0})]},{id:"side_courier",title:"Monsoon Courier",city:"mumbai",kind:"side",reward:1600,xp:130,desc:"A sealed envelope must cross the city before the tide turns.",repeatable:!0,steps:[Re([-155,62],"Collect the envelope at the Gateway"),Fe([124,-124],"Deliver it to Film City",{vehicle:!0})]},{id:"side_photos",title:"Heritage Photo Tour",city:"jaipur",kind:"side",reward:1100,xp:100,desc:"Three frames for a travel magazine that pays in cash.",repeatable:!0,steps:[ci([0,0],"Photograph Hawa Mahal"),ci([-124,124],"Photograph Amer Fort"),Re([124,124],"Return to Jal Mahal")]},{id:"side_cargo",title:"Backwater Cargo",city:"kerala",kind:"side",reward:1400,xp:120,desc:"A crate of tea and spice needs to reach the jetty before dusk.",repeatable:!0,steps:[Re([124,-124],"Reach the tea estate"),Fe([-124,124],"Deliver the cargo to the houseboat",{vehicle:!0})]},{id:"side_mail",title:"Mountain Mail",city:"kashmir",kind:"side",reward:1800,xp:150,desc:"Letters for the far shore. The lake is calm, for now.",repeatable:!0,steps:[Re([0,0],"Collect the mail at Dal Lake"),Fe([124,-124],"Deliver the mail to the mountain post",{vehicle:!0})]},{id:"side_nightrace",title:"Night Race",city:"delhi",kind:"side",reward:2200,xp:180,desc:"The capital after midnight belongs to whoever brakes last.",repeatable:!0,steps:[$n([-124,0],85,"Win the Delhi night race")]}],ka=[...pn,...Fs],Et=(s,t=.85,e=0,n={})=>new le({color:s,roughness:t,metalness:e,...n});function fv(){const s=zg(),t=Oh(),e=Gg(),n=Hg(),i={asphalt:Et("#cfcfd2",.96,.02,{map:s}),pavement:Et("#e9e5dd",.9,0,{map:t}),lawn:Et("#c8d2ac",.95,0,{map:Bh()}),dirt:Et("#9d8a6c",.97,0),stone:Et("#b6aa94",.82,.02),stoneDark:Et("#6f6a60",.9,.02),sandstone:Et("#c9a578",.86,0),gold:Et("#d7b167",.32,.75),marble:Et("#e9e4d8",.42,.03),white:Et("#ddd8cc",.75,.02),cream:Et("#d9cfb9",.82,0),dark:Et("#25282a",.7,.18),metal:Et("#8f9497",.34,.82),tire:Et("#141516",.96,.03),wood:Et("#7a5636",.9,0),brick:Et("#8c4d39",.95,0),darkRed:Et("#5c2c24",.9,0),terracotta:Et("#b4654a",.9,0),mud:Et("#a8835f",.98,0),thatch:Et("#9c7c48",.98,0),sand:Et("#e4d6b8",.96,0,{map:e}),salt:Et("#f4f1e7",.85,0,{map:n}),basalt:Et("#4d4d4b",.88,.02),redStone:Et("#a55b45",.9,0),pink:Et("#caa18e",.88,0),pinkDark:Et("#a97863",.9,0),pinkLight:Et("#e0bdab",.82,0),rock:Et("#8c8377",.98,0),orange:Et("#d47a3e",.86,0),blue:Et("#3f6c8c",.7,.15),cyan:Et("#67c4de",.35,.2,{emissive:"#1d6a80",emissiveIntensity:.4}),cyberGlass:Et("#243d47",.16,.55,{transparent:!0,opacity:.82}),cyanGlass:Et("#3c8ba1",.12,.4,{transparent:!0,opacity:.6}),warehouse:Et("#9b958a",.92,.02),warehouseDark:Et("#585b5c",.9,.08),redContainer:Et("#9e3d31",.82,.1),blueContainer:Et("#2f557b",.82,.1),concrete:Et("#bdb8ad",.95,0),hull:Et("#5c4027",.85,0),houseboatWood:Et("#8b6239",.85,0),houseboatRoof:Et("#5c3a24",.9,0),lotus:Et("#6b8c5f",.7,0),pine:Et("#3c5a3c",.95,0),bark:Et("#5b4633",.96,0),leaf:Et("#4c6b3d",.96,0),leaf2:Et("#5d7a47",.96,0),palm:Et("#4f6e3d",.95,0),coconut:Et("#6e5332",.9,0),tea:Et("#496a42",.98,0),teaDark:Et("#3a5836",.98,0),net:Et("#d9d2c0",.85,0,{transparent:!0,opacity:.4,side:Te}),flame:Et("#ffb247",.3,0,{emissive:"#ff8b2c",emissiveIntensity:2.2}),lampGlow:Et("#ffd999",.2,0,{emissive:"#ffce7d",emissiveIntensity:1.7}),roadLine:Et("#d9d3c2",.8,0,{emissive:"#8a8476",emissiveIntensity:.2}),water:new le({color:"#2b515a",roughness:.16,metalness:.35,transparent:!0,opacity:.92,normalMap:Vg(),normalScale:new at(.7,.7)}),paint:[Et("#b06445",.8,.02),Et("#3d6f87",.8,.02),Et("#d4a84d",.8,.02),Et("#7d8f5f",.8,.02)]};return i.water.normalMap.wrapS=i.water.normalMap.wrapT=cs,i.water.normalMap.repeat.set(12,12),i}function pv(s){const t=Bg(s);return new le({map:t.map,roughnessMap:t.roughnessMap,emissiveMap:t.emissiveMap,emissive:new mt("#ffffff"),emissiveIntensity:.36,roughness:.88,metalness:.02})}class mv{constructor(t,e="medium"){this.scene=t,this.quality=e,this.group=new Wt,this.group.name="world",t.add(this.group),this.mats=fv(),this.facadeMaterials={},this.colliderBoxes=[],this.spatial=Ng(58),this.animated=[],this.trafficRoutes=[],this.pedestrianLoops=[],this.rng=Vs(20260101),this.time=0,this.currentCity=Zt[be.city],this.waterMaterials=[this.mats.water],this.cameraWilayah=42,this.buildGround(),this.buildSea(),this.buildExclusions(),this.buildCities(),this.buildHighways(),this.buildTrafficRoutes(),this.buildPedestrianLoops(),this.buildMountains(),this.buildSpecialPlaces(),this.buildLakes()}buildGround(){const t=new vn(3400,3200,1,1);t.rotateX(-Math.PI/2);const e=Bh(),n=new le({map:e,color:"#d9d2b8",roughness:1,metalness:0}),i=new q(t,n);i.position.set(-20,-.02,20),i.receiveShadow=!0,this.group.add(i),this.ground=i;const r=[{x:-900,z:-50,r:560,color:"#bda778"},{x:260,z:-700,r:430,color:"#a9a08a"},{x:-250,z:480,r:330,color:"#8d9575"},{x:80,z:980,r:340,color:"#8aa47a"}];for(const a of r){const o=new Be(a.r,30);o.rotateX(-Math.PI/2);const c=new q(o,Et(a.color,1,0,{transparent:!0,opacity:.35}));c.position.set(a.x,.005,a.z),this.group.add(c)}}buildSea(){const t=Gh.map(r=>new at(r[0],-r[1]));t.push(new at(-1650,1650)),t.push(new at(-1650,-1600));const e=new Ih(t),n=new ic(e,22);n.rotateX(-Math.PI/2);const i=new q(n,this.mats.water);i.position.y=.045,i.receiveShadow=!0,this.group.add(i)}buildExclusions(){const t=new Map,e=(i,r,a)=>{!i||!Zt[i]||!Array.isArray(r)||(t.has(i)||t.set(i,[]),t.get(i).push({x:r[0],z:r[1],r:a}))};for(const i of mn)e(i.id,i.landmarkOffset,62);e("rajkot",[-62,78],26),e("rajkot",[-124,62],20),e("rajkot",be.offset,18),e("ahmedabad",[-124,0],46),e("mumbai",[-155,62],48),e("delhi",[0,0],72),e("jaipur",[0,-42],46),e("kutch",[-155,155],120),e("bhopal",[0,124],100),e("kashmir",[-95,18],150),e("mountabu",[-30,53],56),e("goa",[-124,124],82),e("kerala",[0,100],132);const n=[...pn,...Fs];for(const i of n)for(const r of i.steps||[]){const a=r.city||i.city;e(a,r.p,r.type==="collect"?42:30)}for(const i of oi)e(i.city,i.offset,22);for(let i=-260;i<=260;i+=40)e("ahmedabad",[-124,i],40);for(let i=0;i<10;i++)e("bhopal",[-80+i*18,118],62);for(let i=0;i<12;i++)e("kashmir",[-220+i*30,25],46);this.exclusions=t}exclusionAir(t,e,n){var r;const i=(r=this.exclusions)==null?void 0:r.get(t);if(!i)return!1;for(const a of i)if((e-a.x)*(e-a.x)+(n-a.z)*(n-a.z)<a.r*a.r)return!0;return!1}buildCities(){const t=new In,e=new In,n=new In,i=new In,r=new In,a=new In,o=this.mats;for(const l of mn){const h=Je("city-"+l.id),d=l.center[0],u=l.center[1],f=l.radius;this.facadeMaterials[l.id]=pv(l.style);const m=new Be(f*1.08,42);m.rotateX(-Math.PI/2);const v=new le({map:Oh(),color:new mt(l.accent).lerp(new mt("#ece3d1"),.78),roughness:.98,metalness:0}),g=new q(m,v);g.position.set(d,.025,u),g.receiveShadow=!0,this.group.add(g);const p=f*1.62,_=fe(Math.round(f/31),4,7),y=p/_,x=Math.max(7,y*.24),L=p/2+y/2;for(let R=0;R<=_;R++){const O=-p/2+R*y,N=d+O,V=u+O,Y=Nl(d,V,p+y,x,0,.075),X=Nl(N,u,x,p+y,0,.075),K=new q(Y,o.asphalt);K.receiveShadow=!0;const G=new q(X,o.asphalt);G.receiveShadow=!0,this.group.add(K,G);const nt=3.4;i.box(p+y,.1,nt,d,.058,V-x/2-nt/2,o.pavement),i.box(p+y,.1,nt,d,.058,V+x/2+nt/2,o.pavement),i.box(nt,.1,p+y,N-x/2-nt/2,.058,u,o.pavement),i.box(nt,.1,p+y,N+x/2+nt/2,.058,u,o.pavement);const ct=(it,Mt,Ot,W)=>{r.cyl(.085,.12,5.3,it,2.65,Mt,o.metal,6),r.box(.12,.12,.95,it+Ot*.45,5.22,Mt+W*.45,o.metal),a.box(.44,.14,.44,it+Ot*.92,5.14,Mt+W*.92,o.lampGlow)};for(let it=-p/2+y*.5;it<p/2;it+=y)for(const Mt of[-1,1])ct(d+it,V+Mt*(x/2+2.3),0,-Mt),ct(N+Mt*(x/2+2.3),u+it,-Mt,0);if(Math.abs(N-d)<1||Math.abs(V-u)<1)for(let it=-p/2+y*1.5;it<p/2;it+=y*2)l.style!=="gurugram"&&(this.addTree(n,d+it,V+x/2+4.6,Xe(h,.55,.85),l),this.addTree(n,N+x/2+4.6,u+it,Xe(h,.55,.85),l));for(let it=-L;it<L;it+=9)e.box(.2,.012,3,d+it,.091,V,o.roadLine),e.box(3,.012,.2,N,.091,u+it,o.roadLine)}const E=this.facadeMaterials[l.id];for(let R=0;R<_;R++)for(let O=0;O<_;O++){const N=d+(R-(_-1)/2)*y,V=u+(O-(_-1)/2)*y,Y=N-d,X=V-u;if(Y*Y+X*X>(f*.96)**2||this.exclusionAir(l.id,N,V))continue;if(h()<.16){const Ot=new Be(y*.3,14);Ot.rotateX(-Math.PI/2);const W=new q(Ot,o.lawn);W.position.set(N+Xe(h,-4,4),.06,V+Xe(h,-4,4)),this.group.add(W);for(let tt=0;tt<3;tt++)this.addTree(n,N+Xe(h,-y*.2,y*.2),V+Xe(h,-y*.2,y*.2),Xe(h,.7,1.1),l);continue}const K=y*Xe(h,.42,.6),G=y*Xe(h,.42,.6),nt=Xe(h,8,15)+h()*f*.16+(l.style==="mumbai"||l.style==="gurugram"?h()*26:0),ct=(h()-.5)*.14,it=N+Xe(h,-2,2),Mt=V+Xe(h,-2,2);if(t.box(K,nt,G,it,nt/2,Mt,E,0,ct,0),t.box(K+.7,.7,G+.7,it,nt+.35,Mt,o.stoneDark,0,ct,0),h()<.42&&t.cyl(1.4,1.4,1.8,it+Xe(h,-2,2),nt+1.25,Mt+Xe(h,-2,2),o.dark,10),h()<.35&&t.box(K*.35,1.2,G*.35,it,nt+1,Mt,o.concrete,0,ct,0),h()<.62){const Ot=Math.floor(h()*4),W=Math.min(K*.72,7.5),tt=1.45,vt=o.paint[Math.floor(h()*o.paint.length)];Ot===0?(a.box(W,.12,tt,it,2.95,Mt-G/2-tt/2,vt,.1,0,0),a.box(W*.62,.42,.09,it,3.55,Mt-G/2-.08,o.lampGlow)):Ot===1?(a.box(W,.12,tt,it,2.95,Mt+G/2+tt/2,vt,-.1,0,0),a.box(W*.62,.42,.09,it,3.55,Mt+G/2+.08,o.lampGlow)):Ot===2?(a.box(tt,.12,W,it-K/2-tt/2,2.95,Mt,vt,0,0,.1),a.box(.09,.42,W*.62,it-K/2-.08,3.55,Mt,o.lampGlow)):(a.box(tt,.12,W,it+K/2+tt/2,2.95,Mt,vt,0,0,-.1),a.box(.09,.42,W*.62,it+K/2+.08,3.55,Mt,o.lampGlow))}this.addCollider(it,Mt,K*.96,G*.96)}for(let R=0;R<18;R++){const O=R/18*Math.PI*2+h(),N=f*Xe(h,.78,1.02),V=d+Math.cos(O)*N,Y=u+Math.sin(O)*N;this.exclusionAir(l.id,V,Y)||this.addTree(n,V,Y,Xe(h,.7,1.25),l)}const C=[d+f*.62,u-f*.7],I=Fo(l.name.toUpperCase(),l.state,{w:1024,h:280,accent:l.accent,bg:"#151817"}),b=new $e({map:I,transparent:!0,side:Te,toneMapped:!1}),S=new q(new vn(24,5.6),b);S.position.set(C[0],9,C[1]),S.rotation.y=-.45,this.group.add(S),t.box(1.2,12,1.2,C[0],6,C[1]-.4,o.metal)}e.build(this.group,{castShadow:!1,receiveShadow:!1}),i.build(this.group,{castShadow:!1,receiveShadow:!0}),n.build(this.group),r.build(this.group),a.build(this.group),t.build(this.group).traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0)});for(const l of mn)hv(this,l)}buildHighways(){const t=new In,e=this.mats;for(const n of Hr){const i=Nr(n.points,.35),r=[],a=Math.max(24,Math.round(i.getLength()/14));for(let h=0;h<=a;h++){const d=i.getPointAt(h/a);r.push([d.x,d.z])}const o=new q(Ul(r,n.width+7,.055,.02),e.concrete);o.receiveShadow=!0,this.group.add(o);const c=new q(Ul(r,n.width,.082,.065),e.asphalt);c.receiveShadow=!0,this.group.add(c);for(let h=6;h<a-4;h+=3){const d=i.getPointAt(h/a),u=i.getTangentAt(h/a),f=Math.atan2(u.x,u.z);t.box(.22,.014,2.8,d.x,.096,d.z,e.roadLine,0,f,0)}n.curve=i,n.length=i.getLength();const l=Math.floor(n.length/95);for(let h=1;h<l;h++){const d=h/l,u=i.getPointAt(d),f=i.getTangentAt(d),m=-f.z,v=f.x,g=h%2?1:-1,p=u.x+m*(n.width*.75)*g,_=u.z+v*(n.width*.75)*g;this.addCollider(p,_,.5,.5)}}t.build(this.group,{castShadow:!1,receiveShadow:!1})}buildTrafficRoutes(){for(const t of Hr)t.curve&&this.trafficRoutes.push({curve:t.curve,length:t.length,laneOffset:2.6,cars:fe(Math.round(t.length/260),1,4),speed:t.width>17?19:13,type:t.width>19?"suv":void 0});for(const t of["rajkot","ahmedabad","mumbai","delhi","gurugram"]){const e=Zt[t],n=[],i=e.radius*.68;for(let a=0;a<12;a++){const o=a/12*Math.PI*2;n.push([e.center[0]+Math.cos(o)*i,e.center[1]+Math.sin(o)*i*.72])}const r=Nr([...n,n[0]],.4);this.trafficRoutes.push({curve:r,length:r.getLength(),laneOffset:2.2,cars:3,speed:9})}}buildPedestrianLoops(){for(const t of mn){const e=[],n=t.radius*.46;for(let r=0;r<10;r++){const a=r/10*Math.PI*2;e.push([t.center[0]+Math.cos(a)*n,t.center[1]+Math.sin(a)*n*.78])}const i=Nr([...e,e[0]],.45);this.pedestrianLoops.push({curve:i,length:i.getLength(),count:t.radius>190?3:2,lane:3.2})}}buildMountains(){const t=new In,e=this.mats,n=Vs(8181);for(let i=0;i<46;i++){const r=i/46*Math.PI*2+n()*.08,a=1320+n()*320,o=Math.cos(r)*a,c=Math.sin(r)*a-60,l=130+n()*250,h=150+n()*230;t.cone(h,l,o,l/2-20,c,i%5===0?e.sandstone:e.rock,6),i%4===0&&t.cone(h*.36,l*.33,o,l*.82-20,c,e.white,6)}for(let i=0;i<24;i++){const r=-520+i*92+n()*40,a=-1360-n()*260,o=230+n()*240,c=150+n()*140;t.cone(c,o,r,o/2,a,e.rock,6),t.cone(c*.4,o*.32,r,o*.8,a,e.white,6)}t.build(this.group,{castShadow:!1,receiveShadow:!1})}buildSpecialPlaces(){const t=Zt.rajkot,e=t.center[0]-62,n=t.center[1]+78,i=new In,r=this.mats;i.box(20,7,12,e,3.5,n,r.warehouse),i.box(21,.7,13,e,7.2,n,r.stoneDark),i.box(20.5,3.4,.5,e,1.9,n-6.05,r.dark),i.box(15,.14,10,e,.07,n-6.3,r.concrete),i.box(.5,6.5,.5,e-10,3.2,n-5.6,r.metal),i.box(.5,6.5,.5,e+10,3.2,n-5.6,r.metal),i.box(22,.3,3,e,6.4,n-7.4,r.terracotta),i.cyl(.6,.7,.9,e-7,.5,n-8.5,r.dark,10),i.cyl(.2,.24,1.6,e-10.5,.8,n-8.5,r.metal,8),i.build(this.group),this.addCollider(e,n,20,12);const a=Fo("प्रणिक गैराज","PRANIKK GARAGE · RAJKOT",{w:1200,h:260,accent:"#e7b45b",bg:"#0e1110"}),o=new q(new vn(15,3.2),new $e({map:a,transparent:!0,side:Te,toneMapped:!1}));o.position.set(e,6.1,n-7.62),o.rotation.y=Math.PI,this.group.add(o);const c=new No("#ffcf88",22,34,2);c.position.set(e,5.2,n-9),this.group.add(c),this.garagePoint=[e,n-8]}buildLakes(){const t=[{city:"ahmedabad",x:-124,z:0,rx:32,rz:245,rot:0,y:.05},{city:"bhopal",x:0,z:124,rx:92,rz:70,rot:.2,y:.052},{city:"kashmir",x:-95,z:22,rx:128,rz:112,rot:-.15,y:.052},{city:"mountabu",x:-30,z:54,rx:60,rz:43,rot:.3,y:.052},{city:"jaipur",x:124,z:124,rx:45,rz:40,rot:0,y:.052},{city:"kerala",x:0,z:104,rx:156,rz:62,rot:.15,y:.052}];for(const r of t){const a=Zt[r.city],o=new Be(1,56);o.rotateX(-Math.PI/2),o.scale(r.rx,1,r.rz);const c=new q(o,this.mats.water);c.position.set(a.center[0]+r.x,r.y,a.center[1]+r.z),c.rotation.y=r.rot,c.receiveShadow=!0,this.group.add(c)}const e=Zt.kutch,n=new Be(140,40);n.rotateX(-Math.PI/2);const i=new q(n,this.mats.salt);i.position.set(e.center[0]-148,.03,e.center[1]+148),i.receiveShadow=!0,this.group.add(i)}addTree(t,e,n,i,r){const a=this.mats;if(r.style==="goa"||r.style==="kerala"){t.cyl(.16*i,.24*i,4.6*i,e,2.3*i,n,a.bark,7);for(let o=0;o<6;o++){const c=o/6*Math.PI*2;t.box(.42*i,.08*i,3*i,e+Math.cos(c)*1.1*i,4.55*i,n+Math.sin(c)*1.1*i,a.palm,.3,-c,0)}}else t.cyl(.16*i,.26*i,3*i,e,1.5*i,n,a.bark,7),t.sphere(1.8*i,e,3.9*i,n,a.leaf,1.1,.9,1,9),t.sphere(1.2*i,e+.6*i,3.3*i,n+.4*i,a.leaf2,1,.85,1,8)}addCollider(t,e,n,i){const r={minX:t-n/2,maxX:t+n/2,minZ:e-i/2,maxZ:e+i/2};return this.colliderBoxes.push(r),this.spatial.add(r),r}collidePlayer(t,e,n=.34){const i=this.spatial.nearest(t,e,n+6),[r,a]=kg(t,e,n,i);return[fe(r,Ce.minX+30,Ce.maxX-30),fe(a,Ce.minZ+30,Ce.maxZ-30)]}addAnimated(t){this.animated.push(t)}update(t,e,n){this.time=e;for(let r=0;r<this.animated.length;r++)this.animated[r](e,t);this.mats.water.normalMap&&(this.mats.water.normalMap.offset.x+=t*.012,this.mats.water.normalMap.offset.y+=t*.006);const i=n!=null&&n.isNight?1:0;for(const r in this.facadeMaterials){const a=this.facadeMaterials[r],o=i?1.35:.32;a.emissiveIntensity+=(o-a.emissiveIntensity)*Math.min(1,t*.7)}}cityAt(t,e){let n=this.currentCity,i=1/0;for(const r of mn){const a=fn(t,e,r.center[0],r.center[1]);a<r.radius*1.08&&a<i&&(n=r,i=a)}return this.currentCity=n,n}isInCity(t,e,n,i=1){const r=Zt[t];return r?fn(e,n,r.center[0],r.center[1])<=r.radius*i:!1}getSpawnPoint(t=be.city){const e=Zt[t]||Zt[be.city],n=t===be.city?be.offset:[0,92];return{x:e.center[0]+n[0],z:e.center[1]+n[1],yaw:t===be.city?be.yaw:Math.PI}}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())}),this.scene.remove(this.group)}}const gv=`
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,vv=`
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
}`;class xv{constructor(t,e,n="medium"){this.scene=t,this.renderer=e,this.quality=n,this.time=8.9,this.targetTime=8.9,this.weather="clear",this.night=!1,this.flash=0,this.rng=Je("weather"),this.focus=new A(-760,0,160),this._lastNight=null,this.skyUniforms={uTop:{value:new mt("#3d7cb8")},uHorizon:{value:new mt("#c5d6dc")},uBottom:{value:new mt("#dbc7ad")},uSunColor:{value:new mt("#fff1cf")},uSunDir:{value:new A(.5,.6,.2)},uNight:{value:0}};const i=new Ee(3600,32,20),r=new Zn({uniforms:this.skyUniforms,vertexShader:gv,fragmentShader:vv,side:Qe,depthWrite:!1,fog:!1});this.sky=new q(i,r),this.sky.renderOrder=-100,t.add(this.sky),this.hemi=new Nh(12441583,6969668,1),t.add(this.hemi),this.ambient=new Ig(3752529,.35),t.add(this.ambient),this.sun=new ko(16771525,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-170,this.sun.shadow.camera.right=170,this.sun.shadow.camera.top=170,this.sun.shadow.camera.bottom=-170,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=900,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.55,t.add(this.sun),t.add(this.sun.target),this.moon=new pl(new Ro({map:Xg(),color:new mt("#d8e7ff"),transparent:!0,opacity:.9,depthWrite:!1,blending:ss})),this.moon.scale.set(180,180,1),this.moon.position.set(-900,1500,-2200),t.add(this.moon);const a=new xe,o=[],c=Je("stars");for(let d=0;d<1600;d++){const u=c()*Math.PI*2,f=.08+c()*.92,m=Math.sqrt(1-f*f);o.push(Math.cos(u)*m*3300,f*3300,Math.sin(u)*m*3300)}a.setAttribute("position",new Ft(o,3)),this.stars=new Z0(a,new bh({color:14477311,size:2.6,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),t.add(this.stars),this.clouds=[];const l=Je("clouds"),h=Wg();for(let d=0;d<13;d++){const u=new Ro({map:h,transparent:!0,opacity:.34,depthWrite:!1,color:new mt("#f4e7d4"),fog:!1}),f=new pl(u),m=l()*Math.PI*2,v=900+l()*1100;f.position.set(this.focus.x+Math.cos(m)*v,190+l()*280,this.focus.z+Math.sin(m)*v);const g=340+l()*560;f.scale.set(g,g*.36,1),t.add(f),this.clouds.push({sprite:f,drift:.8+l()*1.5,baseX:f.position.x,baseZ:f.position.z})}this.rain=this.makeRain(2200),t.add(this.rain.mesh),this.scene.fog=new Ko(13161430,35e-5),this.update(0,!0)}makeRain(t){const e=new xe,n=new Float32Array(t*6),i=new Float32Array(t),r=Je("rain");for(let c=0;c<t;c++){const l=(r()-.5)*90,h=r()*40,d=(r()-.5)*90;n[c*6+0]=l,n[c*6+1]=h,n[c*6+2]=d,n[c*6+3]=l+.07,n[c*6+4]=h-.65,n[c*6+5]=d,i[c]=22+r()*18}e.setAttribute("position",new nn(n,3));const a=new Yr({color:11125457,transparent:!0,opacity:.28,depthWrite:!1}),o=new jo(e,a);return o.frustumCulled=!1,o.visible=!1,{mesh:o,positions:n,velocities:i,count:t,geo:e,mat:a}}setTime(t){this.time=(t%24+24)%24}setWeather(t){this.weather=t}setQuality(t){this.quality=t;const n={low:768,medium:1536,high:2048,ultra:3072}[t]||2048;this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.sun.castShadow=t!=="low",this.rain.mesh.visible=this.weather==="rain"&&t!=="low"}setFocus(t,e){this.focus.set(t,0,e)}update(t,e=!1){var b,S;e||(this.time=(this.time+t*.0085)%24);const i=(this.time-6)/12*Math.PI,r=this.skyUniforms.uSunDir.value;r.set(Math.cos(i)*.82,Math.sin(i),.34).normalize();const a=Ar(-.08,.22,r.y),o=Ar(-.22,.06,r.y)*(1-Ar(.12,.4,r.y)),c=1-Ar(-.13,.11,r.y);this.night=c>.55;const l=new mt("#2f6fa9"),h=new mt("#c4d7dc"),d=new mt("#dcc9b1"),u=new mt("#243c60"),f=new mt("#d7895c"),m=new mt("#7d5b4b"),v=new mt("#02050b"),g=new mt("#0a1322"),p=new mt("#0f1720");new mt("#3e5e81"),new mt("#d8a17b"),new mt("#8e735f");const _=l.clone().lerp(u,o).lerp(v,c),y=h.clone().lerp(f,o).lerp(g,c),x=d.clone().lerp(m,o).lerp(p,c);this.skyUniforms.uTop.value.lerp(_,e?1:.1),this.skyUniforms.uHorizon.value.lerp(y,e?1:.1),this.skyUniforms.uBottom.value.lerp(x,e?1:.1),this.skyUniforms.uNight.value=c;const L=new mt("#ffe6b8").lerp(new mt("#ff8c48"),o*.9).lerp(new mt("#8ea6cc"),c);this.skyUniforms.uSunColor.value.copy(L),this.sun.color.copy(L),this.sun.intensity=a*3.25+o*.8,this.sun.castShadow=this.quality!=="low"&&a>.06,this.sun.position.set(this.focus.x+r.x*420,r.y*420+30,this.focus.z+r.z*420),this.sun.target.position.set(this.focus.x,0,this.focus.z),this.sun.target.updateMatrixWorld(),this.hemi.intensity=en(.28,1.5,a),this.hemi.color.setRGB(en(.2,.8,a),en(.24,.88,a),en(.34,1,a)),this.hemi.groundColor.setRGB(en(.06,.5,a),en(.055,.42,a),en(.05,.34,a)),this.ambient.intensity=en(.2,.55,a),this.stars.material.opacity=c*.95,this.moon.material.opacity=c*.9,this.moon.position.set(this.focus.x-1100,1500,this.focus.z-2500),this.moon.scale.setScalar(150+c*70);for(let R=0;R<this.clouds.length;R++){const O=this.clouds[R];O.sprite.position.x=O.baseX+Math.sin(performance.now()*2e-5*O.drift+R)*40,O.sprite.material.opacity=this.weather==="clear"?en(.08,.34,a):en(.2,.5,a),O.sprite.material.color.setRGB(en(.32,.98,a)*(1-o*.05),en(.34,.95,a),en(.42,.93,a))}let E=32e-5;this.weather==="fog"?E=.0019:this.weather==="rain"?E=62e-5:this.weather==="haze"?E=48e-5:this.weather==="clouds"&&(E=46e-5),c&&(E*=1.15),this.scene.fog.density=Pe(this.scene.fog.density,E,2.5,t);const C=y.clone().lerp(new mt("#39424a"),c*.55).lerp(new mt("#6d7d82"),this.weather==="rain"?.25:0);this.scene.fog.color.lerp(C,e?1:.06),this.renderer.setClearColor(this.scene.fog.color);const I=this.weather==="rain";if(this.rain.mesh.visible=I&&this.quality!=="low",this.rain.mat.opacity=I?.34:0,I){const R=this.rain.positions,O=this.rain.velocities;for(let N=0;N<this.rain.count;N++){const V=O[N]*t;if(R[N*6+1]-=V,R[N*6+4]-=V,R[N*6+0]+=t*3.2,R[N*6+3]+=t*3.2,R[N*6+1]<0){const Y=(this.rng()-.5)*90,X=(this.rng()-.5)*90,K=30+this.rng()*20;R[N*6+0]=Y,R[N*6+1]=K,R[N*6+2]=X,R[N*6+3]=Y+.07,R[N*6+4]=K-.65,R[N*6+5]=X}}this.rain.geo.attributes.position.needsUpdate=!0,this.rain.mesh.position.set(this.focus.x,0,this.focus.z)}this.stars.position.copy(this.sky.position),this.night!==this._lastNight&&(this._lastNight=this.night,(b=this.onNightChange)==null||b.call(this,this.night)),(S=this.onWeatherChange)==null||S.call(this,this.weather),this.flash>0?(this.flash=Math.max(0,this.flash-t*2.2),this.ambient.intensity+=this.flash*2.5,this.hemi.intensity+=this.flash*1.2):I&&Math.random()<t*.012&&(this.flash=1)}get clock(){return Fg(this.time)}get day(){return Og(Math.floor(this.time/24+2))}get isNight(){return this.night}get weatherLabel(){return{clear:"CLEAR",rain:"MONSOON RAIN",fog:"MORNING FOG",haze:"HAZE",clouds:"OVERCAST"}[this.weather]||"CLEAR"}get temperature(){return`${31-(this.night?7:0)-(this.weather==="rain"?5:0)-(this.weather==="fog"?3:0)}°C`}}const Ps=new A;function un(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Ps.copy(t),Ps[n]=0,Ps.normalize();const l=.5*a/(a+o),h=1-Ps.angleTo(s)/c;return Math.sign(Ps[e])===1?h*l:o/(a+o)+l+l*(1-h)}class Ie extends ot{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new A,c=new A,l=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,m=new A,v=.5/i;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),c.copy(o),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[g+0]=l.x*Math.sign(o.x)+c.x*r,h[g+1]=l.y*Math.sign(o.y)+c.y*r,h[g+2]=l.z*Math.sign(o.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/f)){case 0:m.set(1,0,0),u[p+0]=un(m,c,"z","y",r,n),u[p+1]=1-un(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),u[p+0]=1-un(m,c,"z","y",r,n),u[p+1]=1-un(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),u[p+0]=1-un(m,c,"x","z",r,t),u[p+1]=un(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),u[p+0]=1-un(m,c,"x","z",r,t),u[p+1]=1-un(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),u[p+0]=1-un(m,c,"x","y",r,t),u[p+1]=1-un(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),u[p+0]=un(m,c,"x","y",r,t),u[p+1]=1-un(m,c,"y","x",r,e);break}}}function Le(s,t=.7,e=.02,n={}){return new le({color:s,roughness:t,metalness:e,...n})}class Ol{constructor(t,e){this.scene=t,this.world=e,this.position=new A(-760,0,234),this.velocity=new A,this.yaw=Math.PI,this.targetYaw=Math.PI,this.speed=0,this.moveSpeed=0,this.stamina=100,this.health=100,this.inVehicle=null,this.jumpY=0,this.vy=0,this.grounded=!0,this.walkPhase=0,this.idleTime=0,this.action="idle",this.config={skin:"#a9795a",shirt:"#7d3f2e",jacket:"#2b2a27",pants:"#3a3b3d",shoes:"#171718",hair:"#1c1612",style:"side",accessory:"none",beard:!0},this.materials={},this.hairParts={},this.accessoryParts={},this.build()}build(){const t=new Wt;t.name="PranikkTrivedi",this.mesh=t,this.scene.add(t);const e=Le(this.config.skin,.58,0),n=Le(this.config.shirt,.86,0),i=Le(this.config.jacket,.82,.02),r=Le(this.config.pants,.9,0),a=Le(this.config.shoes,.42,.05),o=Le(this.config.hair,.78,0),c=Le(new mt(this.config.hair).offsetHSL(0,-.05,-.03),.92,0),l=Le("#151516",.4,.15),h=Le("#b9a98a",.32,.8);this.materials={skin:e,shirt:n,jacket:i,pants:r,shoes:a,hair:o,beard:c,dark:l,metal:h},this.hips=new Wt,this.hips.position.y=.95,t.add(this.hips);const d=new q(new Ie(.44,.22,.27,2,.04),r);d.position.y=-.02,d.castShadow=!0,this.hips.add(d),this.body=new Wt,this.body.position.y=1.02,t.add(this.body);const u=new q(new Ie(.5,.58,.3,3,.06),n);u.position.y=.34,u.castShadow=!0,u.receiveShadow=!0,this.body.add(u);const f=new q(new Ie(.15,.57,.04,2,.015),i);f.position.set(-.17,.34,.155),f.rotation.y=.06,f.castShadow=!0,this.body.add(f);const m=f.clone();m.position.x=.17,m.rotation.y=-.06,this.body.add(m);const v=new q(new Ie(.44,.54,.035,2,.015),i);v.position.set(0,.35,-.16),this.body.add(v);const g=new q(new Ie(.34,.08,.3,2,.02),i);g.position.y=.64,this.body.add(g);const p=new q(new ot(.46,.06,.29),l);p.position.y=.06,this.body.add(p);const _=new q(new ot(.07,.05,.02),h);_.position.set(0,.06,.16),this.body.add(_);const y=new q(new ot(.045,.7,.02),Le("#6d4e34",.8));y.position.set(.11,.34,.17),y.rotation.z=-.38,this.body.add(y);const x=new q(new Ie(.24,.19,.1,2,.02),Le("#5d402b",.82));x.position.set(-.28,.03,.06),x.rotation.z=.06,x.castShadow=!0,this.body.add(x);const L=new q(new ae(.075,.09,.12,12),e);L.position.y=.69,this.body.add(L),this.head=new Wt,this.head.position.y=.83,this.body.add(this.head);const E=new q(new Ee(.155,28,22),e);E.scale.set(.92,1.11,.96),E.position.y=.06,E.castShadow=!0,this.head.add(E);const C=new q(new Ee(.12,22,16),e);C.scale.set(.9,.82,.9),C.position.set(0,-.035,.02),this.head.add(C);for(const St of[-1,1]){const yt=new q(new Ee(.036,12,10),e);yt.scale.set(.5,1,.7),yt.position.set(St*.145,.045,.005),this.head.add(yt)}const I=Le("#e7e2d8",.4),b=Le("#1b1510",.3);for(const St of[-1,1]){const yt=new q(new Ee(.026,12,8),I);yt.scale.set(1,.8,.45),yt.position.set(St*.058,.085,.133),this.head.add(yt);const Dt=new q(new Ee(.011,8,8),b);Dt.position.set(St*.058,.085,.15),this.head.add(Dt);const Bt=new q(new ot(.055,.014,.016),o);Bt.position.set(St*.061,.126,.14),Bt.rotation.z=-St*.09,this.head.add(Bt)}const S=new q(new qr(.024,.065,8),e);S.rotation.x=Math.PI/2.05,S.position.set(0,.038,.152),this.head.add(S);const R=new q(new ot(.06,.013,.012),Le("#764a3c",.7));R.position.set(0,-.026,.137),this.head.add(R);const O=new q(new ot(.08,.015,.015),o);O.position.set(0,.004,.14),this.head.add(O),this.beardMesh=new q(new Ee(.128,20,14,0,Math.PI*2,Math.PI*.52,Math.PI*.42),c),this.beardMesh.scale.set(.98,1.05,.98),this.beardMesh.position.set(0,-.027,.02),this.head.add(this.beardMesh);const N=new q(new Ee(.161,24,16,0,Math.PI*2,0,Math.PI*.54),o);N.scale.set(.96,1.02,1),N.position.y=.082,this.head.add(N),this.hairParts.short=new Wt,this.hairParts.short.add(N);const V=new q(new ot(.28,.07,.08),o);V.position.set(0,.105,-.08),V.rotation.x=-.2,this.hairParts.short.add(V),this.head.add(this.hairParts.short);const Y=new q(new Ee(.058,12,10),o);Y.position.set(0,.12,-.145),this.hairParts.bun=new Wt,this.hairParts.bun.add(Y),this.head.add(this.hairParts.bun);const X=new q(new Oe(.075,.25,4,8),o);X.position.set(0,-.07,-.12),X.rotation.x=.1,this.hairParts.long=new Wt,this.hairParts.long.add(X),this.head.add(this.hairParts.long);const K=new q(new Ee(.07,12,8),o);K.scale.set(1.2,.4,.9),K.position.set(.03,.17,.07),K.rotation.z=-.18,this.hairParts.side=new Wt,this.hairParts.side.add(K),this.head.add(this.hairParts.side),this.setHairStyle(this.config.style);const G=new Wt;for(const St of[-1,1]){const yt=new q(new ot(.075,.042,.012),Le("#111416",.12,.3));yt.position.set(St*.062,.083,.151),G.add(yt)}const nt=new q(new ot(.035,.008,.012),l);nt.position.set(0,.086,.153),G.add(nt),this.accessoryParts.shades=G,this.head.add(G);const ct=new Wt,it=new q(new Ee(.17,16,10,0,Math.PI*2,0,Math.PI*.45),Le("#2a2c2d",.85));it.position.y=.105,ct.add(it);const Mt=new q(new ot(.3,.018,.15),Le("#242627",.8));Mt.position.set(0,.11,.13),ct.add(Mt),this.accessoryParts.cap=ct,this.head.add(ct);const Ot=new q(new An(.018,.004,6,12),h);Ot.position.set(.148,.02,.01),Ot.rotation.y=Math.PI/2,this.accessoryParts.earring=Ot,this.head.add(Ot);const W=Le("#b8762e",.9);this.scarfTail=new Wt;const tt=new q(new ot(.14,.36,.03),W);tt.position.set(0,-.18,0),this.scarfTail.add(tt),this.scarfTail.position.set(.12,.66,.16),this.body.add(this.scarfTail);const vt=new q(new An(.12,.027,6,16,Math.PI*1.3),W);vt.rotation.x=Math.PI/2,vt.position.set(0,.67,.04),vt.rotation.z=2.3,this.body.add(vt),this.arms={};for(const St of[-1,1]){const yt=new Wt;yt.position.set(St*.31,.56,0),this.body.add(yt);const Dt=new q(new Oe(.075,.2,4,10),n);Dt.position.y=-.12,Dt.castShadow=!0,yt.add(Dt);const Bt=new Wt;Bt.position.y=-.27,yt.add(Bt);const zt=new q(new Oe(.062,.21,4,10),e);zt.position.y=-.16,zt.castShadow=!0,Bt.add(zt);const se=new q(new Ee(.066,12,10),e);if(se.scale.set(.8,1.05,.55),se.position.y=-.31,Bt.add(se),St===1){const U=new q(new ae(.052,.052,.025,12),l);U.rotation.z=Math.PI/2,U.position.y=-.285,Bt.add(U)}this.arms[St]={shoulder:yt,elbow:Bt}}this.legs={};for(const St of[-1,1]){const yt=new Wt;yt.position.set(St*.135,-.03,0),this.hips.add(yt);const Dt=new q(new Oe(.09,.3,4,10),r);Dt.position.y=-.19,Dt.castShadow=!0,yt.add(Dt);const Bt=new Wt;Bt.position.y=-.4,yt.add(Bt);const zt=new q(new Oe(.074,.3,4,10),r);zt.position.y=-.17,zt.castShadow=!0,Bt.add(zt);const se=new q(new Ie(.15,.11,.29,2,.035),a);se.position.set(0,-.38,.05),se.castShadow=!0,Bt.add(se);const U=new q(new ot(.15,.025,.3),Le("#0b0b0c",.9));U.position.set(0,-.437,.05),Bt.add(U),this.legs[St]={hip:yt,knee:Bt}}const ht=new $e({color:0,transparent:!0,opacity:.28,depthWrite:!1});this.blob=new q(new vn(.9,.9),ht),this.blob.rotation.x=-Math.PI/2,this.blob.position.y=.015,t.add(this.blob),t.position.copy(this.position),t.rotation.y=this.yaw,this.applyConfig(this.config)}setHairStyle(t){for(const[e,n]of Object.entries(this.hairParts))n&&(n.visible=!1);this.hairParts[t]&&(this.hairParts[t].visible=!0),this.hairParts.short&&(this.hairParts.short.visible=t!=="bun"&&t!=="long"),this.hairParts.side&&(this.hairParts.side.visible=t==="side"),this.hairParts.bun&&(this.hairParts.bun.visible=t==="bun"),this.hairParts.long&&(this.hairParts.long.visible=t==="long")}applyConfig(t){this.config={...this.config,...t};const e=this.config;this.materials.skin.color.set(e.skin),this.materials.shirt.color.set(e.shirt),this.materials.jacket.color.set(e.jacket),this.materials.pants.color.set(e.pants),this.materials.shoes.color.set(e.shoes),this.materials.hair.color.set(e.hair),this.materials.beard.color.set(new mt(e.hair).offsetHSL(0,-.05,-.04)),this.beardMesh.visible=!!e.beard,this.setHairStyle(e.style||"side");for(const[n,i]of Object.entries(this.accessoryParts))i&&(i.visible=n===e.accessory);e.accessory==="cap"?this.hairParts.short.visible=!1:this.setHairStyle(e.style||"side"),this.blob.visible=!this.inVehicle}spawn(t,e,n=Math.PI){this.position.set(t,0,e),this.yaw=this.targetYaw=n,this.velocity.set(0,0,0),this.jumpY=0,this.vy=0,this.grounded=!0,this.mesh.visible=!0,this.mesh.position.copy(this.position),this.mesh.rotation.y=n,this.inVehicle=null}setVisible(t){this.mesh.visible=t}update(t,e,n,i){if(this.inVehicle)return;const r=new A(Math.sin(n),0,Math.cos(n)),a=new A(Math.cos(n),0,-Math.sin(n)),o=new A;e.forward&&o.add(r),e.back&&o.sub(r),e.right&&o.add(a),e.left&&o.sub(a);const c=o.lengthSq()>.001;c&&o.normalize();const l=e.run&&this.stamina>1,h=l?7.6:3.2,d=c?16:22;this.moveSpeed=Pe(this.moveSpeed,c?h:0,d,t),c?(this.velocity.x=o.x*this.moveSpeed,this.velocity.z=o.z*this.moveSpeed,this.targetYaw=Math.atan2(o.x,o.z)):(this.velocity.x=Pe(this.velocity.x,0,14,t),this.velocity.z=Pe(this.velocity.z,0,14,t)),this.speed=Math.hypot(this.velocity.x,this.velocity.z);let u=this.position.x+this.velocity.x*t,f=this.position.z+this.velocity.z*t;i&&i.collidePlayer&&([u,f]=i.collidePlayer(u,f,.34)),this.position.x=u,this.position.z=f,l&&c?this.stamina=fe(this.stamina-t*13,0,100):this.stamina=fe(this.stamina+t*(c?3.5:7.5),0,100),e.jump&&this.grounded&&(this.vy=5,this.grounded=!1,e.jump=!1),this.grounded||(this.vy-=14.5*t,this.jumpY+=this.vy*t,this.jumpY<=0&&(this.jumpY=0,this.vy=0,this.grounded=!0)),this.yaw=Fh(this.yaw,this.targetYaw,c?12:6,t),this.mesh.position.set(this.position.x,this.jumpY,this.position.z),this.mesh.rotation.y=this.yaw,this.blob.position.y=.015-this.jumpY,this.animate(t,this.speed,l,c)}animate(t,e,n,i){const r=fe(e/7.6,0,1);this.walkPhase+=t*(3.2+r*9.5);const a=this.walkPhase;if(this.idleTime+=t,i){const o=.32+r*.5,c=Math.sin(a)*o,l=Math.sin(a+Math.PI)*o,h=Math.sin(a+Math.PI)*o*.82,d=Math.sin(a)*o*.82;this.legs[-1].hip.rotation.x=c,this.legs[1].hip.rotation.x=l,this.legs[-1].knee.rotation.x=Math.max(0,-Math.sin(a-.7))*(.35+r*.65),this.legs[1].knee.rotation.x=Math.max(0,-Math.sin(a+Math.PI-.7))*(.35+r*.65),this.arms[-1].shoulder.rotation.x=h,this.arms[1].shoulder.rotation.x=d,this.arms[-1].elbow.rotation.x=-.25-Math.max(0,h)*.6,this.arms[1].elbow.rotation.x=-.25-Math.max(0,d)*.6,this.arms[-1].shoulder.rotation.z=.06,this.arms[1].shoulder.rotation.z=-.06,this.body.position.y=1.02+Math.abs(Math.sin(a*2))*.035*(.4+r),this.hips.position.y=.95+Math.abs(Math.sin(a*2))*.015*r,this.body.rotation.x=.03+r*.11,this.body.rotation.z=Math.sin(a)*.015*r,this.head.rotation.x=-.02-r*.06,this.head.rotation.y=Math.sin(a*.5)*.02}else{const o=Math.sin(this.idleTime*1.7)*.008;this.body.position.y=1.02+o,this.body.rotation.x=0,this.body.rotation.z=Math.sin(this.idleTime*.65)*.008,this.head.rotation.y=Math.sin(this.idleTime*.5)*.15,this.head.rotation.x=Math.sin(this.idleTime*.75)*.03,this.arms[-1].shoulder.rotation.x=Pe(this.arms[-1].shoulder.rotation.x,.04,6,t),this.arms[1].shoulder.rotation.x=Pe(this.arms[1].shoulder.rotation.x,.04,6,t),this.arms[-1].shoulder.rotation.z=Pe(this.arms[-1].shoulder.rotation.z,.08,4,t),this.arms[1].shoulder.rotation.z=Pe(this.arms[1].shoulder.rotation.z,-.08,4,t),this.arms[-1].elbow.rotation.x=Pe(this.arms[-1].elbow.rotation.x,-.08,6,t),this.arms[1].elbow.rotation.x=Pe(this.arms[1].elbow.rotation.x,-.08,6,t),this.legs[-1].hip.rotation.x=Pe(this.legs[-1].hip.rotation.x,0,8,t),this.legs[1].hip.rotation.x=Pe(this.legs[1].hip.rotation.x,0,8,t),this.legs[-1].knee.rotation.x=Pe(this.legs[-1].knee.rotation.x,.03,8,t),this.legs[1].knee.rotation.x=Pe(this.legs[1].knee.rotation.x,.03,8,t),this.hips.position.y=.95+o}this.scarfTail&&(this.scarfTail.rotation.x=-.1-r*.65+Math.sin(a)*.09*r,this.scarfTail.rotation.z=Math.sin(this.idleTime*1.3)*.045+r*.18),this.grounded||(this.legs[-1].hip.rotation.x=-.45,this.legs[1].hip.rotation.x=-.2,this.legs[-1].knee.rotation.x=.7,this.legs[1].knee.rotation.x=.45,this.arms[-1].shoulder.rotation.x=-.6,this.arms[1].shoulder.rotation.x=-.5,this.body.rotation.x=-.1)}get positionForCamera(){return this.mesh.position}get eyeY(){return 1.62+this.jumpY}damage(t){this.health=fe(this.health-t,0,100)}heal(t){this.health=fe(this.health+t,0,100),this.stamina=fe(this.stamina+t,0,100)}setInVehicle(t){this.inVehicle=t,this.mesh.visible=!t,this.blob.visible=!t}}const Bl=new te,zl=new Pi,Gl=new yn,Hl=new A,Vl=new A(1,1,1);function xt(s,t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){Gl.set(i[0],i[1],i[2]),zl.setFromEuler(Gl),Hl.set(n[0],n[1],n[2]),Vl.set(r[0],r[1],r[2]),Bl.compose(Hl,zl,Vl),e.applyMatrix4(Bl),s[t]||(s[t]=[]),s[t].push(e)}function yv(s,t){const e=new Wt;for(const[n,i]of Object.entries(s)){if(!i.length)continue;const r=i.map(c=>{let l=c.index?c.toNonIndexed():c;return l.getAttribute("uv")||l.setAttribute("uv",new Ft(new Float32Array(l.getAttribute("position").count*2),2)),l.getAttribute("normal")||l.computeVertexNormals(),l}),a=r.length===1?r[0]:kh(r,!1);if(!a)continue;a.computeBoundingSphere();const o=new q(a,t[n]||t.dark);o.castShadow=!0,o.receiveShadow=!0,e.add(o)}return e}function _v(s,t={}){const e=new Cl({color:new mt(s),roughness:.26,metalness:.52,clearcoat:.9,clearcoatRoughness:.16,envMapIntensity:.9}),n=new Cl({color:new mt("#18242a"),roughness:.06,metalness:.2,transmission:.28,transparent:!0,opacity:.58,side:Te}),i=new le({color:"#1c1d1e",roughness:.65,metalness:.25}),r=new le({color:"#c7c2b7",roughness:.22,metalness:.92}),a=new le({color:"#101111",roughness:.92,metalness:.03}),o=new le({color:"#c9c6bd",roughness:.25,metalness:.9}),c=new le({color:"#fff1cf",emissive:"#ffe6b8",emissiveIntensity:2.2,roughness:.15}),l=new le({color:"#6b0f0b",emissive:"#ff2e1e",emissiveIntensity:1.3,roughness:.3}),h=new le({color:"#3b332c",roughness:.88,metalness:.02}),d=new le({color:"#e9e4d6",roughness:.5,metalness:.1}),u=new le({color:t.secondary||"#e2b23c",roughness:.55,metalness:.25}),f=new le({color:t.tertiary||"#2a5c45",roughness:.6,metalness:.15});return{paint:e,glass:n,dark:i,chrome:r,tire:a,rim:o,headlight:c,taillight:l,interior:h,plate:d,yellow:u,green:f}}function Mv(s,t,e,n=!0){const i=new Wt,r=new Wt,a=new ae(t,t,e,20);a.rotateZ(Math.PI/2);const o=new q(a,s.tire);if(o.castShadow=!0,r.add(o),n){const c=new ae(t*.58,t*.58,e*1.05,12);c.rotateZ(Math.PI/2);const l=new q(c,s.rim);r.add(l);const h=new q(new ae(t*.18,t*.18,e*1.1,10),s.chrome);h.rotation.z=Math.PI/2,r.add(h)}return i.add(r),{steer:i,spin:r,radius:t}}function Sv(s,t,e,n,i,r,a){const o={},c=n*.34,l=a+c*.5+.04;xt(o,"paint",new Ie(e,c,t,4,.13),[0,l,0]),xt(o,"paint",new Ie(e*.94,c*.68,t*.3,3,.09),[0,l+c*.36,t*.34]),xt(o,"paint",new Ie(e*.92,c*.56,t*.2,3,.08),[0,l+c*.3,-t*.39]);const h=t*.43,d=l+c*.5+n*.24;xt(o,"glass",new Ie(e*.82,n*.32,h,3,.07),[0,d,-t*.04]),xt(o,"paint",new Ie(e*.8,n*.085,h*.92,3,.04),[0,d+n*.2,-t*.04]);for(const u of[-1,1])xt(o,"dark",new ot(.035,n*.34,.09),[u*e*.405,d,t*.15]),xt(o,"dark",new ot(.035,n*.34,.09),[u*e*.405,d,-t*.22]);xt(o,"chrome",new ot(e*.94,.09,.12),[0,a+.18,t*.498]),xt(o,"chrome",new ot(e*.94,.09,.12),[0,a+.18,-t*.498]),xt(o,"dark",new ot(e*.4,.16,.04),[0,l+.04,t*.505]);for(const u of[-1,1])xt(o,"paint",new ot(.13,.06,.08),[u*e*.48,d-n*.08,t*.13]);for(const u of[-1,1])xt(o,"headlight",new ot(e*.19,.1,.05),[u*e*.3,l+.08,t*.507]),xt(o,"taillight",new ot(e*.16,.09,.05),[u*e*.32,l+.05,-t*.507]);xt(o,"plate",new ot(.42,.12,.02),[0,a+.25,t*.508]),xt(o,"plate",new ot(.42,.12,.02),[0,a+.25,-t*.508]),xt(o,"interior",new ot(e*.62,.24,.42),[0,d-n*.1,-t*.05]),xt(o,"interior",new ot(e*.62,.2,.2),[0,d-n*.02,-t*.21]),xt(o,"interior",new ot(e*.72,.12,.16),[0,l+c*.42,t*.12]);for(const u of[-1,1])xt(o,"dark",new ot(.012,c*.55,.45),[u*e*.501,l,-t*.02]);for(const u of[i/2,-i/2])xt(o,"dark",new ot(e*1.005,.1,.56),[0,a+.33,u]);return o}function wv(s){const t=new Wt,e=new q(new Ie(.42,.55,.26,2,.05),new le({color:"#272728",roughness:.8}));e.position.set(0,.92,-.06),e.rotation.x=-.15,t.add(e);const n=new q(new Ee(.16,16,12),new le({color:"#b6b2a8",roughness:.35,metalness:.2}));n.position.set(0,1.36,.02),t.add(n);const i=new q(new ot(.2,.07,.02),new le({color:"#101416",roughness:.1,metalness:.4}));i.position.set(0,1.37,.16),t.add(i);for(const r of[-1,1]){const a=new q(new Oe(.045,.3,4,6),new le({color:"#313234",roughness:.8}));a.position.set(r*.25,1,.2),a.rotation.x=-.9,a.rotation.z=r*.18,t.add(a);const o=new q(new Oe(.055,.34,4,6),new le({color:"#25262a",roughness:.9}));o.position.set(r*.2,.55,.05),o.rotation.x=.65,t.add(o)}return t.visible=!1,t}function Hh(s,t,e={}){const n=we[s]||we.sedan,i=t||n.color,r=!!e.isTraffic,a=_v(i,e),o=new Wt;o.userData.typeId=s;const c={},l=[];let h=null;if(s==="bike"){if(xt(c,"tire",new An(.33,.075,8,22),[0,.33,.66],[0,Math.PI/2,0]),xt(c,"rim",new ae(.33*.55,.33*.55,.07,10),[0,.33,.66],[0,0,Math.PI/2]),xt(c,"tire",new An(.33,.075,8,22),[0,.33,-.66],[0,Math.PI/2,0]),xt(c,"rim",new ae(.33*.55,.33*.55,.07,10),[0,.33,-.66],[0,0,Math.PI/2]),xt(c,"dark",new ot(.14,.12,1.28),[0,.6,0]),xt(c,"paint",new ae(.15,.18,.42,12),[0,.82,.06],[Math.PI/2.1,0,0]),xt(c,"interior",new ot(.28,.1,.55),[0,.86,-.28]),xt(c,"chrome",new ot(.5,.035,.035),[0,1.02,.4]),xt(c,"headlight",new Ee(.1,12,8),[0,.86,.62]),xt(c,"chrome",new ae(.055,.07,.7,8),[.19,.43,-.3],[.3,0,0]),xt(c,"taillight",new ot(.1,.06,.03),[0,.82,-.62]),xt(c,"plate",new ot(.26,.09,.02),[0,.65,-.8]),!r)for(const g of[.66,-.66]){const p=new Wt,_=new An(.33,.075,8,22);_.rotateY(Math.PI/2);const y=new q(_,a.tire);p.add(y);const x=new q(new ae(.33*.55,.33*.55,.07,10).rotateZ(Math.PI/2),a.rim);p.add(x),p.position.set(0,.33,g),o.add(p),l.push({steer:p,spin:p,radius:.33})}h=wv(),o.add(h)}else if(s==="auto"){xt(c,"paint",new Ie(1.35,.55,2.25,3,.1),[0,.62,0]),xt(c,"paint",new Ie(1.3,.12,1.55,2,.02),[0,1.65,-.18]),xt(c,"dark",new ot(1.26,.08,1.4),[0,1.58,-.18]);for(const g of[-1,1])xt(c,"dark",new ot(.06,.95,.06),[g*.63,1.08,.45]),xt(c,"dark",new ot(.06,.95,.06),[g*.63,1.08,-.78]),xt(c,"green",new ot(.07,1.05,1.63),[g*.64,1.1,-.1]);if(xt(c,"glass",new Ie(1.18,.75,.04,2,.01),[0,1.12,.52],[-.12,0,0]),xt(c,"interior",new ot(.92,.22,.62),[0,.92,-.32]),xt(c,"interior",new ot(.92,.35,.15),[0,1,-.62]),xt(c,"dark",new ae(.1,.1,.05,12),[0,1.02,.16],[Math.PI/2,0,0]),xt(c,"headlight",new Ee(.13,12,8),[0,.72,1.13]),xt(c,"taillight",new ot(.2,.1,.03),[0,.7,-1.14]),xt(c,"plate",new ot(.28,.09,.02),[0,.5,1.14]),xt(c,"chrome",new ot(1.34,.06,.08),[0,.28,1.1]),r)for(const g of[[0,.29,1],[-.62,.29,-.78],[.62,.29,-.78]])xt(c,"tire",new ae(.29,.29,.18,16).rotateZ(Math.PI/2),g);else{const g=[[0,.29,1],[-.62,.29,-.78],[.62,.29,-.78]];for(const p of g){const _=new Wt,y=new q(new ae(.29,.29,.18,16).rotateZ(Math.PI/2),a.tire);_.add(y);const x=new q(new ae(.29*.5,.29*.5,.19,10).rotateZ(Math.PI/2),a.rim);_.add(x),_.position.set(...p),o.add(_),l.push({steer:_,spin:_,radius:.29})}}}else if(s==="bus"){xt(c,"paint",new Ie(2.52,3.15*.78,10.2,3,.18),[0,.48+3.15*.39,0]),xt(c,"glass",new ot(2.52*.9,.72,10.2*.86),[0,.48+3.15*.58,.1]),xt(c,"paint",new Ie(2.52*.98,.22,10.2,2,.03),[0,.48+3.15*.78,0]),xt(c,"dark",new ot(2.52*1.01,.35,10.2*.96),[0,.48+.16,0]),xt(c,"glass",new Ie(2.52*.86,3.15*.3,.06,2,.01),[0,.48+3.15*.6,10.2*.502]),xt(c,"dark",new ot(.08,3.15*.66,10.2*.9),[2.52*.43,.48+3.15*.42,0]),xt(c,"headlight",new ot(2.52*.22,.12,.04),[-2.52*.3,.48+.3,10.2*.505]),xt(c,"headlight",new ot(2.52*.22,.12,.04),[2.52*.3,.48+.3,10.2*.505]),xt(c,"taillight",new ot(2.52*.18,.2,.04),[-2.52*.32,.48+.3,-10.2*.505]),xt(c,"taillight",new ot(2.52*.18,.2,.04),[2.52*.32,.48+.3,-10.2*.505]),xt(c,"plate",new ot(.5,.14,.02),[0,.48+.2,10.2*.508]),xt(c,"chrome",new ot(2.52*.94,.14,.1),[0,.48+.05,10.2*.5]);for(const y of[10.2*.34,-10.2*.28])for(const x of[-1,1])xt(c,"tire",new ae(.48,.48,.3,16).rotateZ(Math.PI/2),[x*2.52*.42,.48,y]),xt(c,"rim",new ae(.48*.5,.48*.5,.31,10).rotateZ(Math.PI/2),[x*2.52*.42,.48,y])}else{const v=s==="suv",g=s==="ambassador",p=v?4.85:g?4.45:s==="hatchback"?3.68:4.55,_=v?2:g?1.8:s==="hatchback"?1.68:1.8,y=v?1.92:g?1.62:s==="hatchback"?1.48:1.5,x=v?2.9:g?2.75:s==="hatchback"?2.4:2.7,L=_*.84,E=v?.4:.34,I=Sv(s,p,_,y,x,L,0);if(Object.assign(c,I),s==="taxi"&&(xt(c,"paint",new Ie(_*.86,.08,p*.55,2,.02),[0,1.14,-.04]),xt(c,"yellow",new ot(.42,.18,.28),[0,1.26,-.02]),xt(c,"dark",new ot(.34,.06,.02),[0,1.28,.13])),v){for(const b of[-1,1])xt(c,"chrome",new ot(.05,.08,1.7),[b*_*.38,1.85,-.25]);xt(c,"dark",new ot(_*.92,.18,.1),[0,.82,p*.49])}if(r)for(const b of[x/2,-x/2])for(const S of[-1,1])xt(c,"tire",new ae(E,E,v?.36:.26,16).rotateZ(Math.PI/2),[S*L/2,E,b]);else for(const b of[x/2,-x/2])for(const S of[-1,1]){const R=Mv(a,E,v?.36:.26,!0);R.steer.position.set(S*L/2,E,b),o.add(R.steer),R.front=b>0,l.push(R)}}const d=yv(c,a);o.add(d);const u=new q(new vn(2.4,4.2),new $e({color:"#45d6ff",transparent:!0,opacity:.35,blending:ss,depthWrite:!1,side:Te}));u.rotation.x=-Math.PI/2,u.position.y=.03,u.visible=!1,o.add(u);const f=new Wt,m=new q(new ot(1.2,.06,.28),a.dark);m.position.set(0,.95,-1.85),f.add(m);for(const v of[-1,1]){const g=new q(new ot(.05,.22,.1),a.dark);g.position.set(v*.48,.84,-1.85),f.add(g)}return f.visible=!1,s!=="bike"&&s!=="bus"&&s!=="auto"&&o.add(f),o.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.receiveShadow=!0)}),{root:o,materials:a,wheels:l,rider:h,neon:u,spoiler:f,spec:n}}class Vr{constructor(t,e,n,i={}){this.scene=t,this.world=e,this.typeId=n,this.spec=we[n]||we.sedan,this.position=new A(i.x??0,0,i.z??0),this.yaw=i.yaw??0,this.speed=0,this.steerAngle=0,this.steerInput=0,this.isPlayer=!!i.isPlayer,this.isTraffic=!!i.isTraffic,this.parked=i.parked!==!1,this.health=100,this.config={color:i.color||this.spec.color,rim:"#c9c6bd",neon:!1,spoiler:!1,tint:!1};const r=Hh(n,this.config.color,{isTraffic:this.isTraffic,secondary:i.secondary,tertiary:i.tertiary});this.model=r.root,this.materials=r.materials,this.wheels=r.wheels,this.rider=r.rider,this.neon=r.neon,this.spoiler=r.spoiler,this.model.position.copy(this.position),this.model.rotation.y=this.yaw,t.add(this.model),this.headlight=new Cg("#ffe7bd",0,90,.55,.55,1.2),this.headlight.position.set(0,.9,2),this.headlight.target.position.set(0,.2,18),this.model.add(this.headlight),this.model.add(this.headlight.target),this.headlight.visible=!1,this.engineSound=null,this.audio=null,this.isEntered=!1,this.driver=null,this.bob=0}setColor(t){this.config.color=t,this.materials.paint.color.set(t)}applyCustomization(t){this.config={...this.config,...t},this.materials.paint.color.set(this.config.color),this.materials.rim.color.set(this.config.rim||"#c9c6bd"),this.neon.visible=!!this.config.neon,this.config.neon&&this.neon.material.color.set(this.config.neonColor||"#45d6ff"),this.spoiler.visible=!!this.config.spoiler,this.config.tint?(this.materials.glass.color.set("#0a1114"),this.materials.glass.opacity=.82):(this.materials.glass.color.set("#18242a"),this.materials.glass.opacity=.58)}updateLights(t){const e=t||this.isEntered;this.headlight.visible=e&&this.speed!==0,this.headlight.intensity=e?95:0,this.materials.headlight.emissiveIntensity=e?2.6:.6,this.materials.taillight.emissiveIntensity=e?2:.7}updatePlayer(t,e,n,i,r){const a=this.spec.topSpeed,o=this.spec.accel,c=e.forward?1:0,l=e.back?1:0;let d=((e.left?1:0)-(e.right?1:0))*.5;this.steerAngle=Pe(this.steerAngle,d,7,t),c?this.speed+=o*t:l?this.speed>.4?this.speed-=o*1.6*t:this.speed-=o*.55*t:this.speed=Pe(this.speed,0,.75,t),e.handbrake&&(this.speed=Pe(this.speed,0,3.6,t)),this.speed=fe(this.speed,-a*.28,a);const u=this.steerAngle*this.spec.handling*.6*fe(Math.abs(this.speed)/3,0,1)*Math.sign(this.speed||1);this.yaw+=u*t*(.5+Math.min(Math.abs(this.speed)/a,1)*.8);const f=Math.sin(this.yaw),m=Math.cos(this.yaw);let v=this.position.x+f*this.speed*t,g=this.position.z+m*this.speed*t;if(n&&n.collidePlayer){const[p,_]=n.collidePlayer(v,g,this.typeId==="bus"?1.5:this.typeId==="bike"?.55:1.15);(Math.abs(p-v)>.001||Math.abs(_-g)>.001)&&(this.speed*=-.12,this.health=Math.max(0,this.health-Math.abs(this.speed)*3)),v=p,g=_}this.position.x=v,this.position.z=g,this.position.x=fe(this.position.x,-1460,1460),this.position.z=fe(this.position.z,-1360,1460),this.model.position.copy(this.position),this.model.rotation.y=this.yaw;for(const p of this.wheels)p.spin.rotation.x-=this.speed*t/p.radius,p.front&&(p.steer.rotation.y=this.steerAngle);this.updateLights((i==null?void 0:i.isNight)||!1),this.rider&&(this.rider.visible=!0),r&&r.engine(this.speed,a,c>0)}updateParked(t,e,n){this.updateLights((n==null?void 0:n.isNight)||!1),this.bob=Math.sin(e*2+this.position.x)*.001}enter(t){this.isEntered=!0,this.parked=!1,this.driver=t,t.setInVehicle(this),this.rider.visible=!0,this.neon.visible&&(this.neon.visible=!0)}exit(){this.isEntered=!1,this.parked=!0,this.driver=null}}class bv{constructor(t,e){this.scene=t,this.world=e,this.cars=[],this.routes=e.trafficRoutes||[],this.rng=Vs(7771),this.build()}build(){const t=["sedan","hatchback","taxi","suv","auto","sedan","hatchback"],e=["#d8d2c4","#2e3a44","#9c2f28","#3c4a3e","#d8b453","#e9e5db","#26333d","#5b6770","#c87a36"];for(const n of this.routes){const i=n.cars||1;for(let r=0;r<i;r++){const a=n.type||ks(this.rng,t),o=ks(this.rng,e),c=new Vr(this.scene,this.world,a,{x:n.curve.getPointAt((r/i+.12)%1).x,z:n.curve.getPointAt((r/i+.12)%1).z,yaw:0,isTraffic:!0,color:o,parked:!1});c.route=n,c.t=(r/i+.12+this.rng()*.2)%1,c.trafficSpeed=n.speed||8+this.rng()*7,c.lane=n.laneOffset??3.3+this.rng()*2,c.model.traverse(l=>{l.isMesh&&l.material===c.materials.glass&&(l.castShadow=!1)}),this.cars.push(c)}}}update(t,e,n){for(const i of this.cars){const r=i.route,a=r.length||400;i.t=(i.t+i.trafficSpeed*t/a)%1;const o=r.curve.getPointAt(i.t),c=r.curve.getTangentAt(i.t),l=-c.z,h=c.x;if(i.position.x=o.x+l*i.lane,i.position.z=o.z+h*i.lane,i.yaw=Math.atan2(c.x,c.z),i.model.position.set(i.position.x,0,i.position.z),i.model.rotation.y=i.yaw,i.model.rotation.z=Math.sin(e*1.7+i.t*20)*.005,i.updateLights((n==null?void 0:n.isNight)||!1),i.headlight.visible=!1,i.materials.headlight.emissiveIntensity=n!=null&&n.isNight?2.4:.7,i.materials.taillight.emissiveIntensity=n!=null&&n.isNight?1.8:.7,i.wheels.length)for(const d of i.wheels)d.spin.rotation.x-=i.trafficSpeed*t/d.radius}}}class Ev{constructor(t,e){this.scene=t,this.world=e,this.people=[],this.rng=Vs(11113),this.count=0,this.build()}build(){const t=this.world.pedestrianLoops||[];if(!t.length)return;const e=["#b44a3a","#496d8a","#d3b26a","#4e7c58","#8b5c9c","#d8d1c4","#3b3e42","#b07a4a","#7a3d36","#5e6b73"],n=["#2f3133","#3d4650","#6d5b46","#232426","#4a4c4f"],i=["#8d6247","#a9795a","#c19370","#6f4a36","#d2a57e"],r=26;this.people=[];for(const l of t){const h=l.count||2;for(let d=0;d<h;d++)this.people.push({loop:l,t:(d/h+this.rng()*.16)%1,speed:1.1+this.rng()*.7,phase:this.rng()*ve,scale:.9+this.rng()*.17,shirt:ks(this.rng,e),pants:ks(this.rng,n),skin:ks(this.rng,i),lane:l.lane??4.5})}this.people=this.people.slice(0,r),this.count=this.people.length;const a=this.count,o=new Oe(.19,.42,4,8);o.translate(0,0,0),this.bodyMesh=new yr(o,new le({roughness:.85,metalness:0}),a),this.headMesh=new yr(new Ee(.13,12,10),new le({roughness:.65}),a),this.legMesh=new yr(new ot(.1,.5,.13),new le({roughness:.9}),a*2),this.armMesh=new yr(new Oe(.05,.32,3,6),new le({roughness:.86}),a*2),this.torsoMesh=this.bodyMesh;for(const l of[this.bodyMesh,this.headMesh,this.legMesh,this.armMesh])l.instanceMatrix.setUsage(Ld),l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,this.scene.add(l);const c=new mt;for(let l=0;l<a;l++)this.bodyMesh.setColorAt(l,c.set(this.people[l].shirt)),this.headMesh.setColorAt(l,c.set(this.people[l].skin)),this.legMesh.setColorAt(l*2,c.set(this.people[l].pants)),this.legMesh.setColorAt(l*2+1,c.set(this.people[l].pants)),this.armMesh.setColorAt(l*2,c.set(this.people[l].shirt)),this.armMesh.setColorAt(l*2+1,c.set(this.people[l].shirt));this.bodyMesh.instanceColor.needsUpdate=!0,this.headMesh.instanceColor.needsUpdate=!0,this.legMesh.instanceColor.needsUpdate=!0,this.armMesh.instanceColor.needsUpdate=!0,this.dummy=new _e}update(t,e){if(!this.count)return;const n=this.dummy;for(let i=0;i<this.count;i++){const r=this.people[i],a=r.loop.length||500;r.t=(r.t+r.speed*t/a)%1;const o=r.loop.curve.getPointAt(r.t),c=r.loop.curve.getTangentAt(r.t),l=-c.z,h=c.x,d=o.x+l*r.lane,u=o.z+h*r.lane,f=Math.atan2(c.x,c.z),m=r.phase+r.t*(a/1.05)*.9,v=Math.sin(m)*.5,g=Math.abs(Math.sin(m))*.035,p=r.scale;n.position.set(d,(.72+g)*p,u),n.rotation.set(0,f,0),n.scale.set(p,p,p),n.updateMatrix(),this.bodyMesh.setMatrixAt(i,n.matrix),n.position.set(d,(1.34+g)*p,u),n.rotation.set(0,f,0),n.scale.set(p,p,p),n.updateMatrix(),this.headMesh.setMatrixAt(i,n.matrix);for(let _=0;_<2;_++){const y=_===0?-1:1;n.position.set(d+Math.cos(f)*y*.1*p,(.45+g)*p,u-Math.sin(f)*y*.1*p),n.rotation.set(v*(_===0?1:-1),f,0),n.scale.set(p,p,p),n.updateMatrix(),this.legMesh.setMatrixAt(i*2+_,n.matrix)}for(let _=0;_<2;_++){const y=_===0?-1:1;n.position.set(d+Math.cos(f)*y*.28*p,(1.05+g)*p,u-Math.sin(f)*y*.28*p),n.rotation.set(-v*(_===0?1:-1),f,y*.1),n.scale.set(p,p,p),n.updateMatrix(),this.armMesh.setMatrixAt(i*2+_,n.matrix)}}this.bodyMesh.instanceMatrix.needsUpdate=!0,this.headMesh.instanceMatrix.needsUpdate=!0,this.legMesh.instanceMatrix.needsUpdate=!0,this.armMesh.instanceMatrix.needsUpdate=!0}}function Tv(s,t){const e=[],n=[{city:"rajkot",type:"ambassador",offset:[-30,72],yaw:Math.PI/2,player:!0,color:"#e7dfc9"},{city:"rajkot",type:"auto",offset:[62,-62],yaw:.4,color:"#2d6b45",secondary:"#e2b23c"},{city:"rajkot",type:"taxi",offset:[124,0],yaw:Math.PI,color:"#e5b83d"},{city:"ahmedabad",type:"sedan",offset:[0,124],yaw:.2,color:"#26333d"},{city:"ahmedabad",type:"auto",offset:[-62,62],yaw:Math.PI/2,color:"#2d6b45"},{city:"mumbai",type:"taxi",offset:[-124,0],yaw:.9,color:"#e5b83d"},{city:"mumbai",type:"suv",offset:[62,62],yaw:-1.2,color:"#2d3b33"},{city:"mumbai",type:"bike",offset:[-62,-62],yaw:2.2,color:"#181a1b"},{city:"delhi",type:"suv",offset:[-62,0],yaw:0,color:"#232a30"},{city:"delhi",type:"sedan",offset:[124,0],yaw:Math.PI,color:"#d8d2c4"},{city:"gurugram",type:"suv",offset:[0,0],yaw:1.1,color:"#3c3c3c"},{city:"bahadurgarh",type:"bus",offset:[0,0],yaw:.1,color:"#8f2f2a"},{city:"jaipur",type:"hatchback",offset:[0,0],yaw:-.7,color:"#b23b30"},{city:"kutch",type:"suv",offset:[-124,62],yaw:.5,color:"#4b5641"},{city:"kashmir",type:"bike",offset:[0,0],yaw:1.4,color:"#181a1b"},{city:"goa",type:"hatchback",offset:[-62,62],yaw:.2,color:"#d6b85a"},{city:"kerala",type:"auto",offset:[0,0],yaw:-.4,color:"#2d6b45"},{city:"bhopal",type:"sedan",offset:[62,62],yaw:2.1,color:"#d8d2c4"}];for(const i of n){const r=Zt[i.city],a=r.center[0]+i.offset[0],o=r.center[1]+i.offset[1],c=new Vr(s,t,i.type,{x:a,z:o,yaw:i.yaw,color:i.color,secondary:i.secondary,parked:!0,isPlayer:i.player});c.playerCar=!!i.player,c.cityId=i.city,e.push(c)}return e}const P=s=>document.getElementById(s),Fa="pranikk-open-world-v1",Wl="pranikk-settings-v1",Xl=["#e7dfc9","#1d2732","#b23b30","#2d3b33","#e5b83d","#f0ede4","#6b7280","#7d3f2e","#2f557b","#181a1b","#9e3d31","#2d6b45"],Av=["#c9c6bd","#2b2b2b","#d8b56a","#8f9497","#8a2f2a"],Cv=["#8d6247","#a9795a","#c19370","#6f4a36","#d2a57e"],Rv=["short","side","bun","long"],Pv=["none","shades","cap","earring"];function Oa(s){return new Promise(t=>setTimeout(t,s))}function Ba(s,t){try{return s?JSON.parse(s):t}catch{return t}}function ai(s){return s>=1e3?`${(s/1e3).toFixed(2)} km`:`${Math.round(s)} m`}function ee(s){return String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}class Iv{constructor(){this.ctx=null,this.master=null,this.engineOsc=null,this.engineGain=null,this.engineFilter=null,this.started=!1}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.45,this.master.connect(this.ctx.destination),this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=1e-4,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=520,this.engineFilter.Q.value=3.2,this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=52,this.engineOsc.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.master),this.engineOsc.start(),this.started=!0}catch{this.ctx=null}}engine(t,e,n){if(!this.ctx||!this.engineOsc)return;const i=this.ctx.currentTime,r=fe(t/Math.max(1,e),0,1),a=this.started?.035+r*.075+(n?.03:0):1e-4;this.engineGain.gain.setTargetAtTime(a,i,.08),this.engineOsc.frequency.setTargetAtTime(46+r*105+(n?14:0),i,.08),this.engineFilter.frequency.setTargetAtTime(380+r*900,i,.1)}stopEngine(){!this.ctx||!this.engineGain||this.engineGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.2)}blip(t=520,e=.07,n="triangle",i=.06){if(this.ctx)try{const r=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=n,a.frequency.value=t,o.gain.setValueAtTime(i,r),o.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(o),o.connect(this.master),a.start(r),a.stop(r+e+.02)}catch{}}}class Lv{constructor(){this.canvas=P("scene"),this.clock=new Lg,this.elapsed=0,this.settings=Ba(localStorage.getItem(Wl),{quality:"medium",lang:"both",sens:1,showFps:0}),this.settings.quality=this.settings.quality||"medium",this.settings.sens=Number(this.settings.sens)||1,this.mode="loading",this.started=!1,this.pausedFrom="playing",this.mapReturn="playing",this.screenReturn="menu",this.money=12500,this.xp=0,this.completed=[],this.ownedVehicles=["ambassador"],this.ownedProperties=[],this.vehicleConfigs={},this.playerConfig=null,this.activeMission=null,this.stepIndex=0,this.activeStep=null,this.stepTarget=null,this.marker=null,this.stepActors=[],this.race=null,this.chase=null,this.defend=null,this.escapeTimer=null,this.currentVehicle=null,this.nearestVehicle=null,this.interactTarget=null,this.waypoint=null,this.waypointMarker=null,this.selectedCity="rajkot",this.selectedChapter=1,this.selectedMissionId=null,this.cameraYaw=Math.PI,this.cameraPitch=.26,this.cameraDist=5.4,this.dragging=!1,this.lastPointer={x:0,y:0},this.menuOrbit=0,this.keys=Object.create(null),this.joystick={x:0,y:0},this.touchDrive={forward:!1,back:!1,left:!1,right:!1},this.jumpQueued=!1,this.lastCityId=null,this.lastHud=0,this.fpsInfo={frames:0,last:performance.now(),value:0},this.autoSaveTimer=0,this.cineTimer=0,this.cineIndex=0,this.cineLines=[],this.cineOnDone=null,this.cineMission=null,this.garage=null,this.flashEl=null,this.audio=new Iv}async boot(){const t=["Waking up Rajkot…","Laying the highways of Gujarat…","Raising the clock tower…","Lighting the ghats of Varanasi-style lanes…","Seeding the White Rann…","Building the glass of Gurugram…","Saddling the Bullet…","Opening the world…"];let e=0;const n=setInterval(()=>{e=Math.min(92,e+4+Math.random()*7);const i=P("loadFill");i&&(i.style.width=e+"%");const r=P("loadStatus");r&&(r.textContent=t[Math.min(t.length-1,Math.floor(e/12))])},90);await Oa(120),this.init(),await Oa(260),clearInterval(n),P("loadFill").style.width="100%",P("loadStatus").textContent="A game by Pranikk.",await Oa(500),P("loader").classList.add("hidden"),P("menu").classList.remove("hidden"),this.mode="menu",this.menuOrbit=0,this.refreshContinueButton(),this.updateMenuMeta()}init(){const t=new hl({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1});t.setSize(window.innerWidth,window.innerHeight,!1),t.shadowMap.enabled=!0,t.shadowMap.type=za,t.toneMapping=ja,t.toneMappingExposure=1.1,t.outputColorSpace=je,this.renderer=t,this.applyQuality(this.settings.quality,!0),this.scene=new dl,this.camera=new Ze(58,window.innerWidth/window.innerHeight,.12,5200),this.camera.position.set(-760,18,320),this.camera.lookAt(-760,8,160),this.env=new xv(this.scene,this.renderer,this.settings.quality),this.env.setTime(9.33),this.env.setWeather("clear"),this.env.setFocus(-760,160),this.world=new mv(this.scene,this.settings.quality),this.player=new Ol(this.scene,this.world),this.playerConfig={...this.player.config},this.player.spawn(be.offset[0]+Zt[be.city].center[0],be.offset[1]+Zt[be.city].center[1],be.yaw),this.fleet=Tv(this.scene,this.world);for(const n of this.fleet)n.home={x:n.position.x,z:n.position.z,yaw:n.yaw};this.traffic=new bv(this.scene,this.world),this.peds=new Ev(this.scene,this.world);const e=new No("#ffd7a0",30,55,2);e.position.set(-822,7,222),this.scene.add(e),this.bindUI(),this.bindInput(),this.bindCanvasPointer(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.mode="menu",this.loop()}applyQuality(t,e=!1){this.settings.quality=t;const n=window.devicePixelRatio||1;let i=1;t==="low"?i=Math.min(n,1):t==="medium"?i=Math.min(n,1.35):t==="high"?i=Math.min(n,2):i=Math.min(n,2.25),this.renderer&&this.renderer.setPixelRatio(i),this.env&&this.env.setQuality(t),this.renderer&&(this.renderer.shadowMap.enabled=t!=="low"),e||this.saveSettings()}resize(){var n;if(!this.renderer||!this.camera)return;const t=window.innerWidth,e=window.innerHeight;if(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),(n=this.garage)!=null&&n.renderer){const i=P("garageCanvas");i&&i.clientWidth&&this.garage.renderer.setSize(i.clientWidth,i.clientHeight,!1),this.garage.camera&&(this.garage.camera.aspect=Math.max(.2,i.clientWidth/Math.max(1,i.clientHeight)),this.garage.camera.updateProjectionMatrix())}}bindUI(){var o;P("btnStart").addEventListener("click",()=>this.startNewGame()),P("btnContinue").addEventListener("click",()=>this.continueGame()),P("btnMenuMissions").addEventListener("click",()=>this.openMissions("menu")),P("btnMenuSettings").addEventListener("click",()=>this.openSettings("menu")),P("btnMenuCredits").addEventListener("click",()=>this.openCredits()),P("modalClose").addEventListener("click",()=>this.closeModal()),(o=P("modal").querySelector(".modal-backdrop"))==null||o.addEventListener("click",()=>this.closeModal()),P("mapClose").addEventListener("click",()=>this.closeMap()),P("btnFastTravel").addEventListener("click",()=>this.fastTravel()),P("btnWaypoint").addEventListener("click",()=>this.clearWaypoint()),P("minimapWrap").addEventListener("click",()=>{this.mode==="playing"&&this.openMap("playing")}),P("bigMap").addEventListener("click",c=>this.onBigMapClick(c)),P("bigMap").addEventListener("mousemove",c=>this.onBigMapMove(c)),document.querySelectorAll("#mapScreen .side-tabs .tab").forEach(c=>{c.addEventListener("click",()=>{document.querySelectorAll("#mapScreen .side-tabs .tab").forEach(l=>l.classList.remove("active")),c.classList.add("active"),this.renderMapSide(c.dataset.tab)})}),P("missionsClose").addEventListener("click",()=>this.closeMissions()),P("garageClose").addEventListener("click",()=>this.closeGarage()),P("garageApply").addEventListener("click",()=>this.applyGarage()),document.querySelectorAll("#garageScreen .side-tabs .tab").forEach(c=>{c.addEventListener("click",()=>{document.querySelectorAll("#garageScreen .side-tabs .tab").forEach(l=>l.classList.remove("active")),c.classList.add("active"),this.renderGarageBody(c.dataset.gtab)})}),P("pauseResume").addEventListener("click",()=>this.resumeFromPause()),P("pauseMissions").addEventListener("click",()=>{this.pausedFrom="paused",this.openMissions("pause")}),P("pauseGarage").addEventListener("click",()=>this.openGarage("pause")),P("pauseMap").addEventListener("click",()=>this.openMap("pause")),P("pauseSettings").addEventListener("click",()=>this.openSettings("pause")),P("pauseSave").addEventListener("click",()=>{this.saveGame(!0),this.toast("SAVED","Your progress is safe.")}),P("pauseMenu").addEventListener("click",()=>this.quitToMenu()),P("settingsClose").addEventListener("click",()=>this.closeSettings()),P("setQuality").addEventListener("change",c=>{this.applyQuality(c.target.value),this.updateQualityMeter()}),P("setTime").addEventListener("input",c=>{this.env.setTime(parseFloat(c.target.value))}),P("setWeather").addEventListener("change",c=>{this.env.setWeather(c.target.value),this.saveSettings()}),P("setSens").addEventListener("input",c=>{this.settings.sens=parseFloat(c.target.value),this.saveSettings()}),P("setLang").addEventListener("change",c=>{this.settings.lang=c.target.value,this.saveSettings(),this.refreshCineLine()}),P("setFps").addEventListener("change",c=>{this.settings.showFps=c.target.value==="1",P("fpsCounter").classList.toggle("hidden",!this.settings.showFps),this.saveSettings()}),P("cineNext").addEventListener("click",()=>this.nextCineLine()),P("cineSkip").addEventListener("click",()=>this.endCinematic()),P("completeNext").addEventListener("click",()=>this.onCompleteContinue()),P("creditsClose").addEventListener("click",()=>this.closeCredits()),P("btnTouchRun").addEventListener("pointerdown",c=>{c.preventDefault(),this.touchRun=!this.touchRun,P("btnTouchRun").style.background=this.touchRun?"rgba(231,180,91,.4)":"",this.audio.ensure()}),P("btnTouchJump").addEventListener("pointerdown",c=>{c.preventDefault(),this.jumpQueued=!0,this.audio.ensure()}),P("btnTouchInteract").addEventListener("pointerdown",c=>{c.preventDefault(),this.handleInteract(),this.audio.ensure()}),P("btnTouchMap").addEventListener("pointerdown",c=>{c.preventDefault(),this.mode==="playing"&&this.openMap("playing")});const t=P("joystick"),e=P("joystickKnob");let n=null;const i=c=>{const l=t.getBoundingClientRect(),h=l.left+l.width/2,d=l.top+l.height/2;let u=(c.clientX-h)/(l.width*.4),f=(c.clientY-d)/(l.height*.4);const m=Math.hypot(u,f);m>1&&(u/=m,f/=m),this.joystick.x=u,this.joystick.y=f,e.style.transform=`translate(calc(-50% + ${u*36}px), calc(-50% + ${f*36}px))`};t.addEventListener("pointerdown",c=>{c.preventDefault(),n=c.pointerId,t.setPointerCapture(c.pointerId),this.audio.ensure(),i(c)}),t.addEventListener("pointermove",c=>{c.pointerId===n&&i(c)});const r=c=>{c.pointerId===n&&(n=null,this.joystick.x=0,this.joystick.y=0,e.style.transform="translate(-50%, -50%)")};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r);const a=(c,l)=>{const h=P(c);h.addEventListener("pointerdown",u=>{u.preventDefault(),this.touchDrive[l]=!0,this.audio.ensure()});const d=u=>{u.preventDefault(),this.touchDrive[l]=!1};h.addEventListener("pointerup",d),h.addEventListener("pointercancel",d),h.addEventListener("pointerleave",d)};a("btnDriveGas","forward"),a("btnDriveBrake","back"),a("btnDriveLeft","left"),a("btnDriveRight","right"),P("btnDriveExit").addEventListener("pointerdown",c=>{c.preventDefault(),this.handleInteract()})}bindInput(){window.addEventListener("keydown",e=>{const n=e.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n)&&e.preventDefault(),this.keys[n]=!0,!e.repeat){if(n==="Space"){if(!this.mode||this.mode==="cinematic")return;this.mode==="playing"&&(this.jumpQueued=!0)}n==="KeyE"&&this.mode==="playing"&&this.handleInteract(),n==="Escape"&&this.handleEscape(),n==="KeyM"&&(this.mode==="map"?this.closeMap():(this.mode==="playing"||this.mode==="paused")&&this.openMap(this.mode)),n==="KeyJ"&&(this.mode==="playing"||this.mode==="paused")&&this.openMissions(this.mode),n==="KeyG"&&this.mode==="playing"&&this.openGarage("playing"),(n==="Enter"||n==="NumpadEnter"||n==="Space")&&this.mode==="cinematic"&&this.nextCineLine(),(n==="Enter"||n==="NumpadEnter")&&this.mode==="menu"&&this.startNewGame(),n==="KeyP"&&this.mode==="playing"&&this.openPause()}}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1}),window.addEventListener("blur",()=>{this.keys=Object.create(null),this.joystick.x=0,this.joystick.y=0}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode==="playing"&&this.openPause()});const t=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;this.isTouch=t,t&&document.body.classList.add("touch-mode")}bindCanvasPointer(){const t=i=>{this.mode==="playing"&&(this.audio.ensure(),!(i.target.closest&&i.target.closest("#touchUI")&&!i.target.closest("#lookZone"))&&(this.dragging=!0,this.lastPointer.x=i.clientX,this.lastPointer.y=i.clientY))},e=i=>{if(!this.dragging)return;const r=i.clientX-this.lastPointer.x,a=i.clientY-this.lastPointer.y;this.lastPointer.x=i.clientX,this.lastPointer.y=i.clientY,this.cameraYaw-=r*.0026*this.settings.sens,this.cameraPitch=fe(this.cameraPitch+a*.0022*this.settings.sens,-.08,.92)},n=()=>{this.dragging=!1};this.canvas.addEventListener("pointerdown",t),window.addEventListener("pointermove",e),window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n),P("lookZone").addEventListener("pointerdown",t),this.canvas.addEventListener("wheel",i=>{this.mode==="playing"&&(i.preventDefault(),this.cameraDist=fe(this.cameraDist+i.deltaY*.006,3.2,16))},{passive:!1}),this.canvas.addEventListener("contextmenu",i=>i.preventDefault())}loop(){requestAnimationFrame(()=>this.loop());const t=Math.min(this.clock.getDelta(),.05);this.elapsed+=t;const e=["paused","map","missions","garage","settings","complete","credits","modal"].includes(this.mode);this.mode==="menu"?(this.updateMenuCamera(t),this.player.animate(t,0,!1,!1)):this.mode==="playing"?this.updateGame(t):this.mode==="cinematic"&&(this.updateCinematic(t),this.updateCamera(t,!0)),e||(this.env.update(t,!1),this.world.update(t,this.elapsed,this.env),this.traffic.update(t,this.elapsed,this.env),this.peds.update(t,this.elapsed),this.mode==="menu"&&this.player.update(t,{forward:!1,back:!1,left:!1,right:!1,run:!1,jump:!1},this.cameraYaw,this.world)),this.started&&(this.mode==="playing"||this.mode==="cinematic")&&this.updateHud(t),this.mode==="garage"&&this.renderGaragePreview(t),this.renderer.render(this.scene,this.camera),this.fpsInfo.frames++;const n=performance.now();n-this.fpsInfo.last>600&&(this.fpsInfo.value=Math.round(this.fpsInfo.frames*1e3/(n-this.fpsInfo.last)),this.fpsInfo.frames=0,this.fpsInfo.last=n,this.settings.showFps&&(P("fpsCounter").textContent=`${this.fpsInfo.value} FPS`))}updateMenuCamera(t){this.menuOrbit+=t*.055;const e=Zt.rajkot.center[0],n=Zt.rajkot.center[1],i=this.menuOrbit+.4,r=e+Math.cos(i)*102,a=n+Math.sin(i)*102;this.camera.position.lerp(new A(r,30+Math.sin(this.menuOrbit*.7)*3,a),1-Math.exp(-2.4*t));const o=new A(e+30,14,n+20);this.camera.lookAt(o),this.env.setFocus(e,n)}updateCamera(t,e=!1){if(e){const l=this.player.mesh.position,h=this.elapsed*.12,d=new A(l.x+Math.cos(h)*8,l.y+2.2,l.z+Math.sin(h)*8);this.camera.position.lerp(d,1-Math.exp(-2.5*t)),this.camera.lookAt(l.x,l.y+1.35,l.z);return}const n=new A;let i=5.4,r=1.5;this.currentVehicle?(n.copy(this.currentVehicle.position),r=1.6,i=9.2,this.dragging||(this.cameraYaw=Fh(this.cameraYaw,this.currentVehicle.yaw,2.3,t)),this.cameraPitch=Pe(this.cameraPitch,.24,3,t),this.cameraDist=Pe(this.cameraDist,i,2,t)):(n.copy(this.player.mesh.position),r=1.5,this.cameraDist=Pe(this.cameraDist,5.4,3,t));const a=this.cameraDist,o=Math.cos(this.cameraPitch),c=new A(n.x-Math.sin(this.cameraYaw)*a*o,n.y+r+Math.sin(this.cameraPitch)*a+.4,n.z-Math.cos(this.cameraYaw)*a*o);c.y=Math.max(c.y,.85),this.camera.position.lerp(c,1-Math.exp(-13*t)),this.camera.lookAt(n.x,n.y+r*.62,n.z)}updateGame(t){this.activeMission&&this.updateMission(t);const e=this.buildInput();this.currentVehicle?(this.currentVehicle.updatePlayer(t,e,this.world,this.env,this.audio),this.player.position.set(this.currentVehicle.position.x,0,this.currentVehicle.position.z),this.player.yaw=this.currentVehicle.yaw):(this.player.update(t,e,this.cameraYaw,this.world),this.audio.stopEngine()),this.jumpQueued=!1,this.env.setFocus(this.player.position.x,this.player.position.z),this.updateCamera(t),this.checkCityChange(),this.detectInteraction(),this.updateMarkerPulse(t),this.updateWaypointMarker(),this.updateHudQuick(t),this.autoSaveTimer+=t,this.autoSaveTimer>25&&(this.autoSaveTimer=0,this.saveGame(!1))}buildInput(){const t=this.keys,e=this.joystick,n=this.touchDrive;return{forward:!!(t.KeyW||t.ArrowUp||n.forward||e.y<-.3),back:!!(t.KeyS||t.ArrowDown||n.back||e.y>.3),left:!!(t.KeyA||t.ArrowLeft||n.left||e.x<-.3),right:!!(t.KeyD||t.ArrowRight||n.right||e.x>.3),run:!!(t.ShiftLeft||t.ShiftRight||this.touchRun),jump:!!this.jumpQueued,handbrake:!!(t.Space&&this.currentVehicle)}}nearestParkedVehicle(t=6.2){let e=null,n=t;for(const i of this.fleet){if(i===this.currentVehicle)continue;const r=fn(this.player.position.x,this.player.position.z,i.position.x,i.position.z);r<n&&(n=r,e=i)}return e}enterVehicle(t){var n;if(!t||this.currentVehicle)return;t.enter(this.player),this.currentVehicle=t,this.player.position.copy(t.position),this.ownedVehicles.includes(t.typeId)||this.ownedVehicles.push(t.typeId),this.audio.ensure(),P("speedo").classList.remove("hidden"),this.isTouch&&P("driveUI").classList.remove("hidden"),this.applyVehicleConfig(t);const e=((n=we[t.typeId])==null?void 0:n.name)||t.typeId;this.toast("VEHICLE",`${e} started. Drive carefully.`),this.audio.blip(420,.06,"square",.04),this.saveGame(!1)}exitVehicle(){const t=this.currentVehicle;if(!t)return;t.exit();const e=t.yaw+Math.PI/2;let n=t.position.x+Math.sin(e)*2.1,i=t.position.z+Math.cos(e)*2.1;[n,i]=this.world.collidePlayer(n,i,.34),this.currentVehicle=null,this.player.spawn(n,i,t.yaw),P("speedo").classList.add("hidden"),P("driveUI").classList.add("hidden"),this.audio.stopEngine(),this.cameraPitch=.26,this.saveGame(!1)}applyVehicleConfig(t){const e=this.vehicleConfigs[t.typeId];e&&t.applyCustomization(e)}summonVehicle(t){var a;if(!we[t])return;const e=this.cameraYaw+Math.PI/2;let n=this.player.position.x+Math.sin(e)*5,i=this.player.position.z+Math.cos(e)*5;[n,i]=this.world.collidePlayer(n,i,1.2);const r=new Vr(this.scene,this.world,t,{x:n,z:i,yaw:this.cameraYaw,color:((a=this.vehicleConfigs[t])==null?void 0:a.color)||we[t].color,parked:!0});r.home={x:n,z:i,yaw:this.cameraYaw},this.fleet.push(r),this.applyVehicleConfig(r),this.toast("VEHICLE DELIVERED",`${we[t].name} is waiting outside.`)}detectInteraction(){var a;if(this.nearestVehicle=null,this.interactTarget=null,this.currentVehicle){this.setPrompt("E","Exit vehicle");return}const t=this.player.position.x,e=this.player.position.z;if(this.activeStep&&this.stepTarget&&["talk","photo","buy","customize"].includes(this.activeStep.type)&&fn(t,e,this.stepTarget.x,this.stepTarget.z)<8.5){const c={talk:"Talk to the contact",photo:"Take the photograph",buy:"Inspect the property",customize:"Open Pranikk Garage"};this.interactTarget={kind:"mission"},this.setPrompt("E",c[this.activeStep.type]||"Interact");return}const n=this.nearestParkedVehicle();if(n){this.nearestVehicle=n,this.interactTarget={kind:"vehicle",vehicle:n},this.setPrompt("E",`Enter ${((a=we[n.typeId])==null?void 0:a.name)||"vehicle"}`);return}let i=null,r=8;for(const o of oi){const c=Zt[o.city],l=c.center[0]+o.offset[0],h=c.center[1]+o.offset[1],d=fn(t,e,l,h);d<r&&(r=d,i=o)}if(i){this.interactTarget={kind:"property",property:i},this.setPrompt("E",this.ownedProperties.includes(i.id)?`Rest at ${i.name}`:`Inspect ${i.name}`);return}this.setPrompt("","")}setPrompt(t,e){const n=P("prompt");if(!e){n.classList.add("hidden");return}n.classList.remove("hidden"),n.querySelector(".key").textContent=t,P("promptText").textContent=e}handleInteract(){var t,e,n;if(this.mode==="playing"){if(this.audio.ensure(),this.currentVehicle){this.exitVehicle();return}if(((t=this.interactTarget)==null?void 0:t.kind)==="mission"){this.handleMissionInteract();return}if(((e=this.interactTarget)==null?void 0:e.kind)==="vehicle"){this.enterVehicle(this.interactTarget.vehicle);return}if(((n=this.interactTarget)==null?void 0:n.kind)==="property"){const i=this.interactTarget.property;this.ownedProperties.includes(i.id)?(this.player.heal(100),this.toast(i.name.toUpperCase(),"You rest, eat, and get back on the road. Health and stamina restored."),this.audio.blip(620,.12,"sine",.05)):this.openProperty(i);return}this.nearestVehicle&&this.enterVehicle(this.nearestVehicle)}}checkCityChange(){const t=this.world.cityAt(this.player.position.x,this.player.position.z);t.id!==this.lastCityId&&(this.lastCityId=t.id,P("minimapCity").textContent=t.name.toUpperCase(),this.started&&this.showLocationBanner(t),this.world.discovered||(this.world.discovered=new Set),this.world.discovered.add(t.id))}updateWaypointMarker(){if(!this.waypoint){this.waypointMarker&&(this.scene.remove(this.waypointMarker),this.waypointMarker=null);return}this.waypointMarker||(this.waypointMarker=this.buildMarker(this.waypoint.x,this.waypoint.z,"#6fb9d6",2.2,22),this.scene.add(this.waypointMarker)),this.waypointMarker.position.set(this.waypoint.x,0,this.waypoint.z)}chapterFor(t){return t.chapter?Na.find(e=>e.id===t.chapter)||Na[0]:{id:0,title:"Side Ops",hindi:"साइड मिशन",range:[0,0],color:"#6fb9d6",desc:"Work that pays while the main road waits."}}startMission(t,e={}){var i;const n=ka.find(r=>r.id===t);n&&(this.started=!0,this.activeMission=n,this.stepIndex=e.resumeStep?fe(e.stepIndex||0,0,n.steps.length-1):0,this.activeStep=null,this.clearMissionVisuals(),this.mode="playing",P("hud").classList.remove("hidden"),this.isTouch&&P("touchUI").classList.remove("hidden"),this.setMissionTrackVisible(!0),this.saveGame(!1),(i=n.lines)!=null&&i.length&&!e.silentIntro?this.showCinematic(n,()=>{this.activeMission===n&&this.setupStep()}):this.setupStep())}setMissionTrackVisible(t){P("missionTrack").classList.toggle("hidden",!t),t||P("sideTrack").classList.add("hidden")}setupStep(){const t=this.activeMission;if(!t)return;const e=t.steps[this.stepIndex];if(!e){this.completeMission();return}this.clearMissionVisuals(),this.activeStep=e;const n=e.city||t.city,i=Zt[n]||Zt.rajkot;let r=e.p;if(!r&&e.propertyId){const d=Cr[e.propertyId];d&&(r=d.offset)}!r&&e.type==="customize"&&(r=[-62,62]),r||(r=[0,0]);const a=i.center[0]+r[0],o=i.center[1]+r[1];this.stepTarget={x:a,z:o,cityId:n};const c=this.chapterFor(t),l=t.chapter?`CHAPTER ${["I","II","III","IV","V","VI","VII"][t.chapter-1]} · ${c.title.toUpperCase()}`:"SIDE OPS";P("mtChapter").textContent=l,P("mtTitle").textContent=t.title,P("mtObjective").textContent=e.label,P("mtReward").textContent=`₹ ${Se(t.reward||0)}`,this.race=null,this.chase=null,this.defend=null,this.escapeTimer=null,this.collectibles=[],this.stepResetAt=0,e.type==="collect"?(this.spawnCollectibles(e,a,o),this.marker=this.buildMarker(a,o,"#e7b45b",2.6,24)):e.type==="race"?this.setupRace(e,i):e.type==="chase"?this.setupChase(e,i):e.type==="defend"?(this.defend={elapsed:0,required:e.time,radius:e.radius||18,x:a,z:o},this.marker=this.buildMarker(a,o,"#e7b45b",e.radius||18,26)):e.type==="escape"?(this.escapeTimer=e.time,this.marker=this.buildMarker(a,o,"#e7b45b",2.6,26)):this.marker=this.buildMarker(a,o,"#e7b45b",2.4,22),this.marker&&this.scene.add(this.marker),this.audio.blip(680,.08,"sine",.045);const h=i.name.toUpperCase();this.toast("OBJECTIVE",`${e.label} · ${h}`),this.saveGame(!1)}clearMissionVisuals(){this.marker&&(this.scene.remove(this.marker),this.marker=null);for(const t of this.stepActors)t!=null&&t.parent&&t.parent.remove(t);this.stepActors=[],this.collectibles=[]}buildMarker(t,e,n="#e7b45b",i=2.4,r=22){const a=new Wt;a.position.set(t,0,e);const o=new $e({color:n,transparent:!0,opacity:.85,side:Te,toneMapped:!1}),c=new q(new An(i,Math.max(.09,i*.045),8,48),o);c.rotation.x=-Math.PI/2,c.position.y=.28,a.add(c);const l=new q(new Hs(i*.3,i*.95,40),new $e({color:n,transparent:!0,opacity:.1,side:Te,depthWrite:!1,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.y=.3,a.add(l);const h=new q(new ae(.07,i*.12,r,10,1,!0),new $e({color:n,transparent:!0,opacity:.16,depthWrite:!1,blending:ss,side:Te}));h.position.y=r/2,a.add(h);const d=new q(new nc(.55,0),new $e({color:n,toneMapped:!1}));return d.position.y=3.4,a.add(d),a.userData.ring=c,a.userData.inner=l,a.userData.diamond=d,a.userData.beam=h,a}updateMarkerPulse(t){const e=1+Math.sin(this.elapsed*3.4)*.08;for(const n of[this.marker,this.waypointMarker])n&&(n.userData.ring&&n.userData.ring.scale.setScalar(e),n.userData.inner&&(n.userData.inner.rotation.z+=t*.4),n.userData.diamond&&(n.userData.diamond.rotation.y+=t*1.6,n.userData.diamond.position.y=3.4+Math.sin(this.elapsed*2)*.25))}spawnCollectibles(t,e,n){const i=Je("collect-"+this.activeMission.id+"-"+this.stepIndex),r=t.count||3,a=Math.max(10,t.radius||30);for(let o=0;o<r;o++){const c=o/r*ve+i()*.5,l=a*(.45+i()*.4),h=e+Math.cos(c)*l,d=n+Math.sin(c)*l,u=new Wt;u.position.set(h,0,d);const f=new q(new ot(.72,.55,.72),new le({color:"#b58a4c",roughness:.65,metalness:.2,emissive:"#7a4f18",emissiveIntensity:.4}));f.position.y=1,f.castShadow=!0,u.add(f);const m=new q(new An(1.1,.06,6,28),new $e({color:"#ffd27d",transparent:!0,opacity:.8,toneMapped:!1}));m.rotation.x=Math.PI/2,m.position.y=.28,u.add(m);const v=new q(new ae(.04,.35,5,8,1,!0),new $e({color:"#ffc46b",transparent:!0,opacity:.14,blending:ss,depthWrite:!1,side:Te}));v.position.y=2.5,u.add(v),this.scene.add(u),this.stepActors.push(u),this.collectibles.push({mesh:u,crate:f,x:h,z:d,collected:!1}),this.world.addAnimated(g=>{u.parent&&(u.rotation.y=g*.9+o,f.position.y=1+Math.sin(g*2+o)*.14)})}}setupRace(t,e){const n=Je("race-"+this.activeMission.id+"-"+this.stepIndex),i=5,r=[],a=n()*ve;for(let o=0;o<i;o++){const c=a+o/i*ve,l=e.radius*.56,h=e.center[0]+Math.cos(c)*l,d=e.center[1]+Math.sin(c)*l*.78,u=new q(new An(4.2,.18,8,44),new $e({color:o===0?"#ffd27d":"#8fb9c9",transparent:!0,opacity:o===0?.9:.3,toneMapped:!1}));u.rotation.x=Math.PI/2,u.position.set(h,.5,d),this.scene.add(u),this.stepActors.push(u),r.push({x:h,z:d,mesh:u})}this.race={checkpoints:r,index:0,timeLeft:t.time||90,total:i},this.marker=this.buildMarker(r[0].x,r[0].z,"#e7b45b",4.4,26),this.marker.userData.ring.visible=!1,this.marker.position.set(r[0].x,0,r[0].z)}setupChase(t,e){const n=[],i=e.radius*.5;for(let l=0;l<12;l++){const h=l/12*ve;n.push([e.center[0]+Math.cos(h)*i,e.center[1]+Math.sin(h)*i*.8])}const r=Nr([...n,n[0]],.4),a=r.getPointAt(0),o=r.getTangentAt(0),c=new Vr(this.scene,this.world,"suv",{x:a.x,z:a.z,yaw:Math.atan2(o.x,o.z),color:"#1a1c1e",parked:!1});c.headlight.visible=!0,c.headlight.intensity=70,this.stepActors.push(c.model),this.chase={curve:r,length:r.getLength(),car:c,t:0,elapsed:0,required:t.time||40,warned:!1},this.marker=this.buildMarker(a.x,a.z,"#e56363",2.8,20),this.marker.userData.ring.visible=!1,this.marker.userData.beam.visible=!1}updateMission(t){if(!this.activeMission||!this.activeStep||this.stepResetAt&&performance.now()<this.stepResetAt)return;const e=this.activeStep,n=this.player.position.x,i=this.player.position.z,r=this.stepTarget?fn(n,i,this.stepTarget.x,this.stepTarget.z):0;if(e.type==="collect"){let a=0;for(const o of this.collectibles){if(o.collected){a++;continue}fn(n,i,o.x,o.z)<(this.currentVehicle?4.8:3.2)&&(o.collected=!0,o.mesh.parent&&o.mesh.parent.remove(o.mesh),a++,this.audio.blip(760,.08,"triangle",.05),this.toast("COLLECTED",`${a} / ${this.collectibles.length} recovered.`))}this.setObjectiveProgress(e,`${Math.min(a,this.collectibles.length)} / ${this.collectibles.length}`),P("mtDistance").textContent=`${Math.min(a,this.collectibles.length)} / ${this.collectibles.length}`,a>=this.collectibles.length&&this.advanceStep();return}if(e.type==="race")return this.updateRace(t);if(e.type==="chase")return this.updateChase(t);if(e.type==="defend")return this.updateDefend(t);if(e.type==="escape")return this.updateEscape(t,r);if(r<6.5){if(e.type==="goto"){this.advanceStep();return}if(e.type==="delivery"){if(e.vehicle&&!this.currentVehicle){this.setObjectiveProgress(e,"ARRIVE IN A VEHICLE"),P("mtDistance").textContent=ai(r);return}this.advanceStep();return}}this.marker&&this.marker.position.set(this.stepTarget.x,0,this.stepTarget.z),P("mtDistance").textContent=ai(r)}setObjectiveProgress(t,e){const n=t.label||"";P("mtObjective").textContent=e?`${n} — ${e}`:n}updateRace(t){const e=this.race;if(!e)return;e.timeLeft-=t;const n=e.checkpoints[e.index];if(!n){this.advanceStep();return}const i=fn(this.player.position.x,this.player.position.z,n.x,n.z);if(i<7.5){if(n.mesh.material.color.set("#7c8b78"),n.mesh.material.opacity=.25,e.index++,this.audio.blip(880,.1,"sine",.055),e.index>=e.total){this.advanceStep();return}const r=e.checkpoints[e.index];r.mesh.material.color.set("#ffd27d"),r.mesh.material.opacity=.95,this.marker.position.set(r.x,0,r.z),this.toast("CHECKPOINT",`${e.index} / ${e.total} cleared.`)}this.setObjectiveProgress(this.activeStep,`CHECKPOINT ${Math.min(e.index+1,e.total)} / ${e.total}`),P("mtDistance").textContent=`${Math.ceil(Math.max(0,e.timeLeft))}s · ${ai(i)}`,e.timeLeft<=0&&this.failStep("The clock beat you. The race will run again.")}updateChase(t){const e=this.chase;if(!e)return;e.t=(e.t+16*t/e.length)%1;const n=e.curve.getPointAt(e.t),i=e.curve.getTangentAt(e.t);e.car.position.set(n.x,0,n.z),e.car.yaw=Math.atan2(i.x,i.z),e.car.model.position.set(n.x,0,n.z),e.car.model.rotation.y=e.car.yaw,e.car.materials.headlight.emissiveIntensity=2.6,e.car.materials.taillight.emissiveIntensity=2.2,this.marker&&this.marker.position.set(n.x,0,n.z);const r=fn(this.player.position.x,this.player.position.z,n.x,n.z);r<34&&(e.elapsed+=t),r>58&&!e.warned?(e.warned=!0,this.toast("TOO FAR","Close the distance to keep the tail alive.")):r<42&&(e.warned=!1),this.setObjectiveProgress(this.activeStep,r>48?"CLOSE THE GAP":"KEEP THE TAIL"),P("mtDistance").textContent=`${Math.ceil(Math.max(0,e.required-e.elapsed))}s · ${ai(r)}`,e.elapsed>=e.required&&this.advanceStep()}updateDefend(t){const e=this.defend;if(!e)return;const n=fn(this.player.position.x,this.player.position.z,e.x,e.z);n<e.radius+2?(e.elapsed+=t,this.marker.userData.ring.material.color.set("#ffd27d")):this.marker.userData.ring.material.color.set("#e56363"),this.setObjectiveProgress(this.activeStep,n<e.radius+2?"HOLDING":"RETURN TO THE ZONE"),P("mtDistance").textContent=`${Math.ceil(Math.max(0,e.required-e.elapsed))}s · ${ai(n)}`,e.elapsed>=e.required&&this.advanceStep()}updateEscape(t,e){if(this.escapeTimer-=t,P("mtDistance").textContent=`${Math.ceil(Math.max(0,this.escapeTimer))}s · ${ai(e)}`,this.setObjectiveProgress(this.activeStep,"GET OUT"),e<9){this.advanceStep();return}this.escapeTimer<=0&&this.failStep("The road closed before you did.")}handleMissionInteract(){const t=this.activeStep;if(t){if(t.type==="talk")this.audio.blip(520,.1,"triangle",.05),this.toast("CONVERSATION","Words exchanged. The road opens a little more."),this.advanceStep();else if(t.type==="photo")this.takePhoto(),this.advanceStep();else if(t.type==="customize")this.openGarage("mission");else if(t.type==="buy"){const e=Cr[t.propertyId]||oi.find(n=>n.city===(t.city||this.activeMission.city));if(!e){this.advanceStep();return}if(this.ownedProperties.includes(e.id)){this.advanceStep();return}this.openProperty(e,!0)}}}takePhoto(){const t=P("flash");t&&(t.classList.remove("fire"),t.offsetWidth,t.classList.add("fire")),this.audio.blip(1200,.12,"sine",.05),this.toast("PHOTOGRAPHED","Evidence saved. The picture is sharp.")}advanceStep(){if(!this.activeMission)return;const t=this.activeMission.steps.length;this.audio.blip(880,.12,"sine",.06),this.stepIndex++,this.stepIndex>=t?this.completeMission():(this.toast("STEP COMPLETE","Next objective marked on your map."),this.setupStep())}failStep(t){if(this.activeMission){this.stepResetAt=performance.now()+1600,this.toast("OBJECTIVE FAILED",t||"The window closed. Try again."),this.audio.blip(180,.2,"sawtooth",.05);for(const e of this.collectibles)e.mesh.parent&&e.mesh.parent.remove(e.mesh);setTimeout(()=>{this.activeMission&&this.mode==="playing"&&this.setupStep()},1400)}}completeMission(){const t=this.activeMission;if(!t)return;this.mode="complete",this.clearMissionVisuals(),this.setMissionTrackVisible(!1),this.setPrompt("",""),this.completed.includes(t.id)||this.completed.push(t.id),this.money+=t.reward||0,this.xp+=t.xp||0,this.saveGame(!0);const e=this.chapterFor(t);let n="FREE ROAM · SIDE OP";if(t.chapter){const r=pn.filter(o=>o.chapter===t.chapter),a=r.filter(o=>this.completed.includes(o.id)).length;n=`${e.title.toUpperCase()} · ${a} / ${r.length}`}P("completeTitle").textContent=t.title.toUpperCase(),P("completeReward").textContent=`₹ ${Se(t.reward||0)}`,P("completeXp").textContent=`+${Se(t.xp||0)} XP`,P("completeStory").textContent=n,P("completeFlavor").textContent=t.flavor||"The road keeps its promises.",P("completeScreen").classList.remove("hidden"),P("hud").classList.add("hidden"),this.audio.blip(980,.18,"sine",.06);const i=pn.findIndex(r=>r.id===t.id);this.nextMissionId=i>=0&&i<pn.length-1?pn[i+1].id:null,this.lastMissionCompleted=t.id}onCompleteContinue(){if(P("completeScreen").classList.add("hidden"),!this.activeMission){this.mode="playing",P("hud").classList.remove("hidden");return}const t=!this.activeMission.chapter,e=this.activeMission.id===50;if(this.activeMission=null,this.stepIndex=0,this.mode="playing",P("hud").classList.remove("hidden"),this.isTouch&&P("touchUI").classList.remove("hidden"),t){this.setMissionTrackVisible(!1),this.toast("FREE ROAM","Side job complete. The city is yours.");return}if(e){this.finalDone=!0,this.openCredits("final");return}this.nextMissionId?this.startMission(this.nextMissionId):(this.setMissionTrackVisible(!1),this.toast("FREE ROAM","All missions complete. The road is yours."))}showCinematic(t,e){this.mode="cinematic",this.cineMission=t,this.cineOnDone=e,this.cineIndex=0,this.cineTimer=0,this.cineLines=t.lines||[];const n=this.chapterFor(t),i=Zt[t.city]||Zt[be.city];P("cineChapter").textContent=t.chapter?`CHAPTER ${["I","II","III","IV","V","VI","VII"][t.chapter-1]} · ${n.title.toUpperCase()}`:"SIDE OPS · THE INDIAN OPEN WORLD",P("cineTitle").textContent=t.title,P("cineState").textContent=i.state,P("cinePlace").textContent=i.name.toUpperCase(),P("cineTime").textContent=`${this.env.clock} · ${this.env.weatherLabel}`,P("cinematic").classList.remove("hidden"),P("prompt").classList.add("hidden"),this.refreshCineLine()}refreshCineLine(){var a;if(!((a=this.cineLines)!=null&&a.length))return;const t=this.cineLines[Math.min(this.cineIndex,this.cineLines.length-1)],e=this.settings.lang||"both";let n=t.hi;e==="gu"?n=t.gu:e==="en"&&(n=t.en);let i=t.en;e==="en"&&(i=""),e==="hi"&&(i=t.en),P("cineSpeaker").textContent=t.s,P("cineText").textContent=n,P("cineEn").textContent=i,P("cineEn").style.display=i?"":"none";const r=this.cineIndex>=this.cineLines.length-1;P("cineNext").innerHTML=`${r?"BEGIN":"CONTINUE"} <small>SPACE</small>`}nextCineLine(){this.mode==="cinematic"&&(this.cineIndex++,this.cineTimer=0,this.cineIndex>=this.cineLines.length?this.endCinematic():(this.refreshCineLine(),this.audio.blip(440,.04,"triangle",.025)))}endCinematic(){if(this.mode!=="cinematic")return;P("cinematic").classList.add("hidden"),this.mode="playing",this.started&&P("hud").classList.remove("hidden");const t=this.cineOnDone;this.cineOnDone=null,t&&t()}updateCinematic(t){this.cineTimer+=t,this.cineTimer>6.8&&this.nextCineLine()}startNewGame(){var e;this.audio.ensure(),this.currentVehicle&&this.exitVehicle(),this.money=12500,this.xp=0,this.completed=[],this.ownedVehicles=["ambassador"],this.ownedProperties=[],this.vehicleConfigs={},this.waypoint=null,this.clearWaypoint(),this.playerConfig={...this.player.config,skin:"#a9795a",shirt:"#7d3f2e",jacket:"#2b2a27",pants:"#3a3b3d",hair:"#1c1612",style:"side",accessory:"none",beard:!0},this.player.applyConfig(this.playerConfig),this.player.health=100,this.player.stamina=100;const t=this.world.getSpawnPoint(be.city);this.player.spawn(t.x,t.z,be.yaw),this.cameraYaw=be.yaw,this.cameraPitch=.26,this.cameraDist=5.4;for(const n of this.fleet)n.home&&(n.position.set(n.home.x,0,n.home.z),n.yaw=n.home.yaw,n.model.position.copy(n.position),n.model.rotation.y=n.yaw,n.isEntered&&n.exit(),n.speed=0,n.applyCustomization({color:((e=we[n.typeId])==null?void 0:e.color)||n.config.color,rim:"#c9c6bd",neon:!1,spoiler:!1,tint:!1}));this.env.setTime(9.33),this.env.setWeather("clear"),this.env.setFocus(t.x,t.z),this.lastCityId=null,P("menu").classList.add("hidden"),P("loader").classList.add("hidden"),P("creditsScreen").classList.add("hidden"),P("hud").classList.remove("hidden"),this.isTouch&&P("touchUI").classList.remove("hidden"),P("completeScreen").classList.add("hidden"),this.started=!0,this.mode="playing",this.activeMission=null,this.stepIndex=0,this.clearMissionVisuals(),this.setMissionTrackVisible(!0),this.updateHud(0,!0),this.saveGame(!0),this.startMission(1)}continueGame(){const t=this.loadSave();if(!t){this.toast("NO SAVE","Start a new game first.");return}if(this.audio.ensure(),P("menu").classList.add("hidden"),P("hud").classList.remove("hidden"),this.isTouch&&P("touchUI").classList.remove("hidden"),this.started=!0,this.mode="playing",this.updateHud(0,!0),t.activeMissionId){const n=ka.find(i=>i.id===t.activeMissionId);if(n){this.startMission(n.id,{resumeStep:!0,stepIndex:t.stepIndex||0,silentIntro:!0}),this.toast("WELCOME BACK",`${n.title} · resuming your run.`);return}}const e=pn.find(n=>!this.completed.includes(n.id));e?(this.startMission(e.id,{silentIntro:!0}),this.toast("WELCOME BACK",`${e.title} is waiting.`)):(this.activeMission=null,this.setMissionTrackVisible(!1),this.toast("WELCOME BACK","All main missions complete. Free roam enabled."))}quitToMenu(){this.currentVehicle&&this.exitVehicle(),this.saveGame(!1),this.started=!1,this.activeMission=null,this.clearMissionVisuals(),this.setMissionTrackVisible(!1),P("hud").classList.add("hidden"),P("touchUI").classList.add("hidden"),P("pauseScreen").classList.add("hidden"),P("mapScreen").classList.add("hidden"),P("missionsScreen").classList.add("hidden"),P("garageScreen").classList.add("hidden"),P("settingsScreen").classList.add("hidden"),P("creditsScreen").classList.add("hidden"),P("cinematic").classList.add("hidden"),P("completeScreen").classList.add("hidden"),P("modal").classList.add("hidden"),P("menu").classList.remove("hidden"),this.audio.stopEngine(),this.refreshContinueButton(),this.menuOrbit=0,this.mode="menu"}saveGame(t){var e,n;try{const i={version:1,money:this.money,xp:this.xp,completed:this.completed,ownedVehicles:this.ownedVehicles,ownedProperties:this.ownedProperties,vehicleConfigs:this.vehicleConfigs,playerConfig:this.playerConfig,position:[this.player.position.x,this.player.position.z],currentVehicleType:((e=this.currentVehicle)==null?void 0:e.typeId)||null,activeMissionId:((n=this.activeMission)==null?void 0:n.id)||null,stepIndex:this.stepIndex,time:this.env.time,weather:this.env.weather,waypoint:this.waypoint,health:this.player.health,stamina:this.player.stamina,city:this.world.cityAt(this.player.position.x,this.player.position.z).id,discovered:mn.map(r=>r.id)};localStorage.setItem(Fa,JSON.stringify(i)),t&&this.refreshContinueButton()}catch(i){console.warn("Save failed",i)}}loadSave(){const t=Ba(localStorage.getItem(Fa),null);if(!t)return null;this.money=Number(t.money)||0,this.xp=Number(t.xp)||0,this.completed=Array.isArray(t.completed)?t.completed:[],this.ownedVehicles=Array.isArray(t.ownedVehicles)&&t.ownedVehicles.length?t.ownedVehicles:["ambassador"],this.ownedProperties=Array.isArray(t.ownedProperties)?t.ownedProperties:[],this.vehicleConfigs=t.vehicleConfigs||{},this.playerConfig=t.playerConfig||this.playerConfig,this.player.applyConfig(this.playerConfig),this.player.health=fe(Number(t.health)||100,0,100),this.player.stamina=fe(Number(t.stamina)||100,0,100);const e=Array.isArray(t.position)?t.position:[be.offset[0]+Zt.rajkot.center[0],be.offset[1]+Zt.rajkot.center[1]];this.player.spawn(e[0],e[1],be.yaw),this.cameraYaw=be.yaw,this.cameraPitch=.26,this.cameraDist=5.4,this.env.setTime(Number(t.time)||9.33),this.env.setWeather(t.weather||"clear"),this.env.setFocus(e[0],e[1]),this.waypoint=t.waypoint||null,this.stepIndex=Number(t.stepIndex)||0,this.lastCityId=null;for(const n of this.fleet)this.applyVehicleConfig(n);return t}refreshContinueButton(){const t=Ba(localStorage.getItem(Fa),null),e=P("btnContinue"),n=P("continueMeta");if(!t){e.classList.add("disabled"),n.textContent="NO SAVE FOUND";return}e.classList.remove("disabled");const i=t.activeMissionId?ka.find(a=>a.id===t.activeMissionId):null,r=Array.isArray(t.completed)?t.completed.length:0;n.textContent=i?`${i.title.toUpperCase()} · ₹${Se(Number(t.money)||0)}`:`FREE ROAM · ₹${Se(Number(t.money)||0)} · ${r} MISSIONS`}updateMenuMeta(){const t=P("btnStart");t&&(t.querySelector("small").textContent="RAJKOT • 09:20")}toast(t,e){const n=P("toastWrap");if(!n)return;const i=document.createElement("div");for(i.className="toast",i.innerHTML=`<b>${ee(t)}</b>${ee(e)}`,n.appendChild(i);n.children.length>4;)n.removeChild(n.firstChild);setTimeout(()=>{i.style.opacity="0",i.style.transform="translateX(20px)",i.style.transition="opacity .5s, transform .5s",setTimeout(()=>i.remove(),520)},3800)}showLocationBanner(t){const e=P("locationBanner");P("lbState").textContent=t.state,P("lbName").textContent=t.name.toUpperCase(),P("minimapCity").textContent=t.name.toUpperCase(),e.classList.remove("hidden"),e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),clearTimeout(this._bannerTimer),this._bannerTimer=setTimeout(()=>e.classList.add("hidden"),4900)}saveSettings(){try{localStorage.setItem(Wl,JSON.stringify(this.settings))}catch{}}updateQualityMeter(){const t=this.settings.quality||"medium",e={low:[24,"BATTERY"],medium:[58,"BALANCED"],high:[82,"HIGH"],ultra:[100,"CINEMATIC"]},[n,i]=e[t]||e.medium,r=P("qualityBar"),a=P("qualityLabel");r&&(r.style.width=n+"%"),a&&(a.textContent=i);const o=P("setQuality");o&&(o.value=t)}openSettings(t="menu"){this.settingsReturn=t,t==="pause"&&P("pauseScreen").classList.add("hidden"),P("settingsScreen").classList.remove("hidden"),this.mode="settings",P("setQuality").value=this.settings.quality||"medium",P("setWeather").value=this.env.weather||"clear",P("setTime").value=String(this.env.time||9.3),P("setSens").value=String(this.settings.sens||1),P("setLang").value=this.settings.lang||"both",P("setFps").value=this.settings.showFps?"1":"0",this.updateQualityMeter()}closeSettings(){P("settingsScreen").classList.add("hidden");const t=this.settingsReturn||"menu";t==="pause"?(P("pauseScreen").classList.remove("hidden"),this.mode="paused"):t==="menu"?this.mode="menu":this.mode="playing",this.saveSettings()}openCredits(t="menu"){this.creditsReturn=t,P("creditsScreen").classList.remove("hidden"),this.mode="credits"}closeCredits(){P("creditsScreen").classList.add("hidden");const t=this.creditsReturn||"menu";if(t==="final"){this.quitToMenu();return}t==="pause"?(P("pauseScreen").classList.remove("hidden"),this.mode="paused"):this.mode="menu"}openPause(){if(this.mode!=="playing")return;this.pausedFrom=this.mode,this.mode="paused";const t=this.world.cityAt(this.player.position.x,this.player.position.z),e=P("pauseLoc");e&&(e.textContent=`${t.name.toUpperCase()} · ${t.state}`),this.setPrompt("",""),P("pauseScreen").classList.remove("hidden")}resumeFromPause(){P("pauseScreen").classList.add("hidden"),this.mode="playing",this.started&&P("hud").classList.remove("hidden")}handleEscape(){if(this.mode==="cinematic"){this.endCinematic();return}if(this.mode==="map"){this.closeMap();return}if(this.mode==="missions"){this.closeMissions();return}if(this.mode==="garage"){this.closeGarage();return}if(this.mode==="settings"){this.closeSettings();return}if(this.mode==="credits"){this.closeCredits();return}if(this.mode==="modal"){this.closeModal();return}if(this.mode==="paused"){this.resumeFromPause();return}this.mode==="playing"&&this.openPause()}openMissions(t="menu"){var e;this.missionsReturn=t,t==="pause"&&P("pauseScreen").classList.add("hidden"),P("missionsScreen").classList.remove("hidden"),P("hud").classList.add("hidden"),this.mode="missions",(e=this.activeMission)!=null&&e.chapter&&(this.selectedChapter=this.activeMission.chapter),this.selectedChapter||(this.selectedChapter=1),this.renderMissions()}closeMissions(){P("missionsScreen").classList.add("hidden");const t=this.missionsReturn||"menu";t==="pause"?(P("pauseScreen").classList.remove("hidden"),this.mode="paused"):t==="menu"?(this.mode="menu",P("menu").classList.remove("hidden")):(this.mode="playing",this.started&&P("hud").classList.remove("hidden"))}missionUnlocked(t){if(!t)return!1;if(t.chapter){const e=pn.findIndex(n=>n.id===t.id);return e<=0?!0:this.completed.includes(pn[e-1].id)}return this.completed.length>0}renderMissions(){var u,f,m,v,g;const t=P("chapterRail"),e=P("missionList"),n=P("missionDetail");if(!t||!e||!n)return;P("missionDoneCount").textContent=String(this.completed.length);const i=Fs.filter(p=>this.completed.includes(p.id)).length;t.innerHTML=Na.map(p=>{const _=pn.filter(x=>x.chapter===p.id).length,y=pn.filter(x=>x.chapter===p.id&&this.completed.includes(x.id)).length;return`<div class="chapter-item ${this.selectedChapter===p.id?"active":""}" data-chapter="${p.id}">
        <div class="ci-num">CHAPTER ${["I","II","III","IV","V","VI","VII"][p.id-1]}</div>
        <div class="ci-name">${ee(p.title)}</div>
        <div class="ci-count">${y} / ${_} · ${ee(p.hindi)}</div>
      </div>`}).join("")+`<div class="chapter-item ${this.selectedChapter==="side"?"active":""}" data-chapter="side">
      <div class="ci-num">SIDE OPS</div>
      <div class="ci-name">Odd Jobs</div>
      <div class="ci-count">${i} / ${Fs.length} COMPLETE</div>
    </div>`,t.querySelectorAll("[data-chapter]").forEach(p=>{p.addEventListener("click",()=>{this.selectedChapter=p.dataset.chapter==="side"?"side":Number(p.dataset.chapter),this.selectedMissionId=null,this.renderMissions()})});const r=this.selectedChapter==="side"?Fs:pn.filter(p=>p.chapter===this.selectedChapter),a=r.find(p=>String(p.id)===String(this.selectedMissionId))||r[0];if(a&&(this.selectedMissionId=a.id),e.innerHTML=r.map(p=>{var E;const _=this.completed.includes(p.id),y=this.missionUnlocked(p),x=String(this.selectedMissionId)===String(p.id),L=(p.kind||"story").toUpperCase();return`<div class="mission-row ${_?"done":""} ${y?"":"locked"} ${x?"active":""}" data-mission="${p.id}">
        <div class="mr-icon">${_?"✓":String(p.id).replace("side_","S").slice(0,2).toUpperCase()}</div>
        <div class="mr-main">
          <div class="mr-title">${ee(p.title)}</div>
          <div class="mr-meta">${L} · ${ee(((E=Zt[p.city])==null?void 0:E.name)||p.city)}${y?"":" · LOCKED"}</div>
        </div>
        <div class="mr-reward">₹${Se(p.reward||0)}</div>
      </div>`}).join(""),e.querySelectorAll("[data-mission]").forEach(p=>{p.addEventListener("click",()=>{const _=r.find(y=>String(y.id)===p.dataset.mission);!_||!this.missionUnlocked(_)||(this.selectedMissionId=_.id,this.renderMissions())})}),!a){n.innerHTML='<div class="md-empty">NO MISSIONS IN THIS CHAPTER</div>';return}const o=a;this.chapterFor(o);const c=this.completed.includes(o.id),l=this.missionUnlocked(o),h=Zt[o.city]||Zt.rajkot;n.innerHTML=`<div class="md-kicker">${o.chapter?`CHAPTER ${["I","II","III","IV","V","VI","VII"][o.chapter-1]}`:"SIDE OP"} · ${ee(o.kind||"story").toUpperCase()}</div>
      <div class="md-title">${ee(o.title)}</div>
      <div class="md-loc">${ee(h.name.toUpperCase())} · ${ee(h.state)}</div>
      <div class="md-rule"></div>
      <div class="md-desc">${ee(o.desc||"")}</div>
      <div class="md-steps">${(o.steps||[]).map((p,_)=>`<div class="md-step"><i>${String(_+1).padStart(2,"0")}</i><span>${ee(p.label)}</span></div>`).join("")}</div>
      <div class="md-brief"><p>${ee(((f=(u=o.lines)==null?void 0:u[0])==null?void 0:f.hi)||o.flavor||"")}</p><span>${ee(((v=(m=o.lines)==null?void 0:m[0])==null?void 0:v.en)||"")}</span></div>
      <div class="md-reward"><span>REWARD</span><b>₹ ${Se(o.reward||0)} · ${Se(o.xp||0)} XP</b></div>
      <button id="missionStart" class="btn btn-gold btn-block" style="margin-top:18px" ${l?"":"disabled"}>${c?"REPLAY MISSION":((g=this.activeMission)==null?void 0:g.id)===o.id?"RESUME MISSION":"START MISSION"}</button>`;const d=P("missionStart");d&&d.addEventListener("click",()=>{var p;this.missionUnlocked(o)&&(P("missionsScreen").classList.add("hidden"),P("menu").classList.add("hidden"),this.startMission(o.id,{silentIntro:((p=this.activeMission)==null?void 0:p.id)===o.id}))})}mapProject(t,e,n=86){return[n+(t-Ce.minX)/(Ce.maxX-Ce.minX)*(1600-n*2),n+(e-Ce.minZ)/(Ce.maxZ-Ce.minZ)*(1100-n*2)]}mapUnproject(t,e,n=86){return[Ce.minX+(t-n)/(1600-n*2)*(Ce.maxX-Ce.minX),Ce.minZ+(e-n)/(1100-n*2)*(Ce.maxZ-Ce.minZ)]}openMap(t="playing"){this.mapReturn=t,t==="pause"&&P("pauseScreen").classList.add("hidden"),P("mapScreen").classList.remove("hidden"),P("hud").classList.add("hidden"),this.mode="map",this.mapSelectedCity=this.mapSelectedCity||this.world.cityAt(this.player.position.x,this.player.position.z).id,this.renderMapSide("cities"),this.drawBigMap()}closeMap(){P("mapScreen").classList.add("hidden"),(this.mapReturn||"playing")==="pause"?(P("pauseScreen").classList.remove("hidden"),this.mode="paused"):(this.mode="playing",this.started&&P("hud").classList.remove("hidden"))}setWaypoint(t,e,n="WAYPOINT"){this.waypoint={x:t,z:e,label:n},this.updateWaypointMarker()}clearWaypoint(){this.waypoint=null,this.waypointMarker&&(this.scene.remove(this.waypointMarker),this.waypointMarker=null),this.started&&this.toast("WAYPOINT CLEARED","Follow the mission marker instead.")}drawBigMap(){const t=P("bigMap");if(!t)return;const e=t.getContext("2d"),n=t.width,i=t.height,r=(p,_)=>this.mapProject(p,_);e.clearRect(0,0,n,i);const a=e.createLinearGradient(0,0,n,i);a.addColorStop(0,"#0b1a18"),a.addColorStop(.55,"#081311"),a.addColorStop(1,"#0a171c"),e.fillStyle=a,e.fillRect(0,0,n,i),e.strokeStyle="rgba(231,180,91,.05)",e.lineWidth=1;for(let p=0;p<=n;p+=80)e.beginPath(),e.moveTo(p,0),e.lineTo(p,i),e.stroke();for(let p=0;p<=i;p+=80)e.beginPath(),e.moveTo(0,p),e.lineTo(n,p),e.stroke();e.beginPath(),Gh.forEach(([p,_],y)=>{const[x,L]=r(p,_);y===0?e.moveTo(x,L):e.lineTo(x,L)});const[o,c]=r(Ce.maxX,Ce.maxZ),[l,h]=r(Ce.maxX,Ce.minZ);e.lineTo(o,c),e.lineTo(l,h),e.closePath();const d=e.createLinearGradient(0,0,0,i);d.addColorStop(0,"#283029"),d.addColorStop(.55,"#222b23"),d.addColorStop(1,"#1a231e"),e.fillStyle=d,e.fill(),e.strokeStyle="rgba(224,190,120,.22)",e.lineWidth=2,e.stroke();for(const p of Hr)e.beginPath(),p.points.forEach(([_,y],x)=>{const[L,E]=r(_,y);x===0?e.moveTo(L,E):e.lineTo(L,E)}),e.strokeStyle="rgba(224,190,120,.28)",e.lineWidth=Math.max(2,p.width*.22),e.stroke(),e.strokeStyle="rgba(244,224,184,.16)",e.lineWidth=1,e.stroke();for(const p of oi){const _=Zt[p.city],[y,x]=r(_.center[0]+p.offset[0],_.center[1]+p.offset[1]);e.save(),e.translate(y,x),e.rotate(Math.PI/4),e.fillStyle=this.ownedProperties.includes(p.id)?"#6fb9d6":"rgba(111,185,214,.4)",e.fillRect(-5,-5,10,10),e.restore()}for(const p of mn){const[_,y]=r(p.center[0],p.center[1]);e.beginPath(),e.arc(_,y,7,0,ve),e.fillStyle=p.id===this.mapSelectedCity?"#f5dca8":"#e7b45b",e.fill(),e.beginPath(),e.arc(_,y,16,0,ve),e.strokeStyle=p.id===this.mapSelectedCity?"rgba(245,220,168,.8)":"rgba(231,180,91,.28)",e.lineWidth=2,e.stroke(),e.font=p.id===this.mapSelectedCity?"bold 17px Georgia, serif":"15px Georgia, serif",e.fillStyle=p.id===this.mapSelectedCity?"#f7e7c6":"#cabfa9",e.textAlign="center",e.fillText(p.name.toUpperCase(),_,y-22),e.font="10px Lato, sans-serif",e.fillStyle="rgba(160,152,138,.8)",e.fillText(p.state,_,y+33)}if(this.stepTarget){const[p,_]=r(this.stepTarget.x,this.stepTarget.z),y=14+Math.sin(this.elapsed*3.2)*4;e.beginPath(),e.arc(p,_,y,0,ve),e.strokeStyle="rgba(255,208,124,.85)",e.lineWidth=3,e.stroke(),e.beginPath(),e.arc(p,_,4,0,ve),e.fillStyle="#ffd27d",e.fill()}if(this.waypoint){const[p,_]=r(this.waypoint.x,this.waypoint.z);e.save(),e.translate(p,_),e.rotate(Math.PI/4),e.fillStyle="#6fb9d6",e.fillRect(-7,-7,14,14),e.restore()}const[u,f]=r(this.player.position.x,this.player.position.z),m=this.player.yaw,v=Math.sin(m),g=Math.cos(m);e.beginPath(),e.moveTo(u+v*15,f+g*15),e.lineTo(u-v*8-g*9,f-g*8+v*9),e.lineTo(u-v*8+g*9,f-g*8-v*9),e.closePath(),e.fillStyle="#f4ecdf",e.fill(),e.strokeStyle="#0a0d0c",e.lineWidth=2,e.stroke(),this._bigMapPad=86}onBigMapClick(t){var c;const e=P("bigMap");if(!e)return;const n=e.getBoundingClientRect(),i=(t.clientX-n.left)*e.width/n.width,r=(t.clientY-n.top)*e.height/n.height;let a=null,o=34;for(const l of mn){const[h,d]=this.mapProject(l.center[0],l.center[1]),u=Math.hypot(h-i,d-r);u<o&&(o=u,a={type:"city",data:l})}if(!a)for(const l of oi){const h=Zt[l.city],[d,u]=this.mapProject(h.center[0]+l.offset[0],h.center[1]+l.offset[1]),f=Math.hypot(d-i,u-r);f<24&&(o=f,a={type:"property",data:l})}if(a)if(a.type==="city")this.mapSelectedCity=a.data.id,this.setWaypoint(a.data.center[0],a.data.center[1],a.data.name.toUpperCase()),this.toast("WAYPOINT SET",`${a.data.name.toUpperCase()} · ${a.data.state}`);else{const l=Zt[a.data.city];this.mapSelectedCity=a.data.city,this.setWaypoint(l.center[0]+a.data.offset[0],l.center[1]+a.data.offset[1],a.data.name.toUpperCase()),this.toast("PROPERTY MARKED",a.data.name)}else{const[l,h]=this.mapUnproject(i,r);this.setWaypoint(l,h,"CUSTOM PIN"),this.toast("WAYPOINT SET","Custom pin marked on the map.")}this.drawBigMap(),this.renderMapSide(((c=document.querySelector("#mapScreen .side-tabs .tab.active"))==null?void 0:c.dataset.tab)||"cities")}onBigMapMove(t){const e=P("bigMap"),n=P("mapTooltip");if(!e||!n)return;const i=e.getBoundingClientRect(),r=(t.clientX-i.left)*e.width/i.width,a=(t.clientY-i.top)*e.height/i.height;let o=null,c=28;for(const u of mn){const[f,m]=this.mapProject(u.center[0],u.center[1]),v=Math.hypot(f-r,m-a);v<c&&(c=v,o=u)}const[l,h]=this.mapUnproject(r,a);if(P("mapCoords").textContent=`${(22.3+h/1e3*.9).toFixed(4)}° N · ${(70.8+l/1e3*1.1).toFixed(4)}° E`,!o){n.classList.add("hidden");return}const d=e.parentElement.getBoundingClientRect();n.textContent=`${o.name.toUpperCase()} · ${o.state} · ${o.tagline}`,n.style.left=t.clientX-d.left+"px",n.style.top=t.clientY-d.top+"px",n.classList.remove("hidden")}renderMapSide(t){const e=P("mapSideBody");if(!e)return;const n=this.player.position.x,i=this.player.position.z;if(t==="properties"){e.innerHTML=oi.map(r=>{const a=Zt[r.city],o=fn(n,i,a.center[0]+r.offset[0],a.center[1]+r.offset[1]),c=this.ownedProperties.includes(r.id);return`<div class="city-row" data-property="${r.id}">
          <div><span class="cr-name">${ee(r.name)}</span><span class="cr-state">${ee(r.type)} · ${ee(a.name)}</span></div>
          <div class="cr-dist">${c?"OWNED":"₹"+Se(r.price)}<br><small style="color:#7d7568">${ai(o)}</small></div>
        </div>`}).join(""),e.querySelectorAll("[data-property]").forEach(r=>r.addEventListener("click",()=>{const a=Cr[r.dataset.property],o=Zt[a.city];this.mapSelectedCity=a.city,this.setWaypoint(o.center[0]+a.offset[0],o.center[1]+a.offset[1],a.name.toUpperCase()),this.drawBigMap()}));return}if(t==="fleet"){const r=Object.values(we);e.innerHTML=r.map(a=>{const o=this.ownedVehicles.includes(a.id);return`<div class="city-row" data-fleet="${a.id}">
          <div><span class="cr-name">${ee(a.name)}</span><span class="cr-state">${ee(a.brand)} · TOP ${a.topSpeed*3} KM/H</span></div>
          <div class="cr-dist">${o?"SUMMON":"₹"+Se(a.price)}</div>
        </div>`}).join(""),e.querySelectorAll("[data-fleet]").forEach(a=>a.addEventListener("click",()=>{const o=a.dataset.fleet,c=we[o];if(c){if(!this.ownedVehicles.includes(o)){if(this.money<c.price){this.toast("NOT ENOUGH CASH",`${c.name} costs ₹${Se(c.price)}.`);return}this.money-=c.price,this.ownedVehicles.push(o),this.saveGame(!0),this.toast("VEHICLE BOUGHT",`${c.name} added to your fleet.`)}this.closeMap(),this.summonVehicle(o)}}));return}e.innerHTML=mn.map(r=>{const a=fn(n,i,r.center[0],r.center[1]),o=this.mapSelectedCity===r.id;return`<div class="city-row" data-city="${r.id}" style="${o?"background:rgba(231,180,91,.08)":""}">
        <div><span class="cr-name">${ee(r.name)}</span><span class="cr-state">${ee(r.state)} · ${ee(r.landmark)}</span></div>
        <div class="cr-dist">${ai(a)}</div>
      </div>`}).join(""),e.querySelectorAll("[data-city]").forEach(r=>r.addEventListener("click",()=>{const a=Zt[r.dataset.city];this.mapSelectedCity=a.id,this.setWaypoint(a.center[0],a.center[1],a.name.toUpperCase()),this.drawBigMap(),this.renderMapSide("cities"),this.toast("WAYPOINT SET",`${a.name.toUpperCase()} · ${a.state}`)}))}fastTravel(){const t=Zt[this.mapSelectedCity]||this.world.cityAt(this.player.position.x,this.player.position.z);if(!t)return;const e=500;if(this.money<e){this.toast("NOT ENOUGH CASH",`Fast travel costs ₹${e}.`);return}this.money-=e,this.currentVehicle&&this.exitVehicle();const n=this.world.getSpawnPoint(t.id),[i,r]=this.world.collidePlayer(n.x,n.z,.34);this.player.spawn(i,r,n.yaw),this.cameraYaw=n.yaw,this.cameraPitch=.26,this.cameraDist=5.4,this.env.setFocus(i,r),this.lastCityId=null,this.saveGame(!0),this.closeMap(),this.toast("FAST TRAVEL",`${t.name.toUpperCase()} · ₹${e} spent. The road continues.`),this.audio.blip(720,.12,"sine",.05)}openProperty(t,e=!1){var a;if(!t)return;this.modalReturn=this.mode==="modal"?this.modalReturn:this.mode,this.propertyMission=!!e,this.propertyId=t.id;const n=this.ownedProperties.includes(t.id),i=Zt[t.city],r=this.money>=t.price;P("modalBody").innerHTML=`<div class="md-kicker">${ee(t.type)} · ${ee(i.name.toUpperCase())}</div>
      <div class="md-title">${ee(t.name)}</div>
      <div class="md-loc">${ee(i.state)} · ${ee(i.landmark)}</div>
      <div class="md-rule"></div>
      <div class="md-desc">${ee(t.desc)}</div>
      <div class="md-reward"><span>PRICE</span><b>₹ ${Se(t.price)}</b></div>
      <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px">
        ${n?'<button id="propAction" class="btn btn-gold btn-block">REST &amp; RESTORE</button>':`<button id="propAction" class="btn btn-gold btn-block" ${r?"":"disabled"}>${r?"BUY PROPERTY":"NOT ENOUGH CASH"}</button>`}
        <div style="font-size:8px;letter-spacing:.12em;color:#7d766b;text-align:center">${n?"Owned · safehouse unlocked":`Your balance ₹${Se(this.money)}`}</div>
      </div>`,P("modal").classList.remove("hidden"),this.mode="modal",(a=P("propAction"))==null||a.addEventListener("click",()=>{var l;const o=Cr[this.propertyId];if(!o)return;if(this.ownedProperties.includes(o.id)){this.player.heal(100),this.toast(o.name.toUpperCase(),"You rest and recover. Health and stamina restored."),this.closeModal();return}if(this.money<o.price){this.toast("NOT ENOUGH CASH",`${o.name} costs ₹${Se(o.price)}.`);return}this.money-=o.price,this.ownedProperties.push(o.id),this.saveGame(!0),this.toast("PROPERTY BOUGHT",`${o.name} is yours. Safehouse unlocked.`);const c=this.propertyMission;this.closeModal(),c&&((l=this.activeStep)==null?void 0:l.type)==="buy"&&this.advanceStep()})}closeModal(){P("modal").classList.add("hidden"),this.mode==="modal"&&(this.mode=this.modalReturn||"playing")}openGarage(t="playing"){var i,r;this.garageReturn=t,this.garageForMission=t==="mission"||((i=this.activeStep)==null?void 0:i.type)==="customize",this.mode="garage",P("pauseScreen").classList.add("hidden"),P("hud").classList.add("hidden"),P("garageScreen").classList.remove("hidden"),this.garageTab="vehicle",document.querySelectorAll("#garageScreen .side-tabs .tab").forEach(a=>a.classList.toggle("active",a.dataset.gtab==="vehicle"));const e=((r=this.currentVehicle)==null?void 0:r.typeId)||this.ownedVehicles[0]||"ambassador";this.garageVehicle=we[e]?e:"ambassador";const n=this.vehicleConfigs[this.garageVehicle]||{};this.garageDraft={color:n.color||we[this.garageVehicle].color,rim:n.rim||"#c9c6bd",neon:!!n.neon,neonColor:n.neonColor||"#45d6ff",spoiler:!!n.spoiler,tint:!!n.tint},this.garageCharDraft={...this.player.config},this.initGarageScene(),this.garageScreenVisible=!0,this.garageMoney=this.money,P("garageMoney").textContent=Se(this.money),P("garageVehicleName").textContent=we[this.garageVehicle].name.toUpperCase(),this.rebuildGaragePreview(),this.renderGarageBody("vehicle"),this.resize(),this.garageSpin=0}initGarageScene(){if(this.garage)return;const t=P("garageCanvas");if(!t)return;const e=new hl({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=je,e.toneMapping=ja,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=za;const n=new dl,i=new Ze(36,1.45,.1,80);i.position.set(4.9,2.3,6.2),i.lookAt(0,.75,0),n.add(new Nh(15134719,2760984,1.35));const r=new ko("#fff0d6",3.1);r.position.set(4,7,5),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),n.add(r);const a=new ko("#7fb7d0",1.5);a.position.set(-6,4,-4),n.add(a);const o=new No("#ffca86",24,22,2);o.position.set(-3,2.4,4),n.add(o);const c=new q(new Be(7.5,56),new le({color:"#202325",roughness:.72,metalness:.1}));c.rotation.x=-Math.PI/2,c.position.y=-.02,c.receiveShadow=!0,n.add(c);const l=new q(new Hs(2.6,2.75,64),new $e({color:"#e7b45b",transparent:!0,opacity:.22,side:Te,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.y=.01,n.add(l),this.garage={renderer:e,scene:n,camera:i},this.garagePreviewRoot=new Wt,n.add(this.garagePreviewRoot),this.garageChar=new Ol(n,this.world),this.garageChar.mesh.visible=!1,this.garageChar.mesh.position.set(0,0,0)}rebuildGaragePreview(){if(!this.garage)return;this.garageModel&&(this.garagePreviewRoot.remove(this.garageModel.root),this.garageModel.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(n=>n.dispose()):e.material.dispose())}),this.garageModel=null);const t=Hh(this.garageVehicle,this.garageDraft.color);this.garageModel=t,t.root.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),this.garagePreviewRoot.add(t.root),this.applyGarageDraft(),this.garagePreviewRoot.visible=this.garageTab!=="character",this.garageChar&&(this.garageChar.mesh.visible=this.garageTab==="character")}applyGarageDraft(){const t=this.garageDraft,e=this.garageModel;e&&(e.materials.paint.color.set(t.color),e.materials.rim.color.set(t.rim),e.neon.visible=!!t.neon,t.neon&&e.neon.material.color.set(t.neonColor||"#45d6ff"),e.spoiler.visible=!!t.spoiler,t.tint?(e.materials.glass.color.set("#0a1114"),e.materials.glass.opacity=.82):(e.materials.glass.color.set("#18242a"),e.materials.glass.opacity=.58))}renderGarageBody(t){const e=P("garageBody");if(!e)return;if(this.garageTab=t,t==="character"){const a=this.garageCharDraft,o=(c,l,h,d=u=>u.toUpperCase())=>c.map(u=>`<button class="opt ${h===u?"active":""}" data-char="${l}" data-value="${u}">${d(u)}</button>`).join("");e.innerHTML=`
        <div class="gsection"><h4>SKIN</h4><div class="swatches">${Cv.map(c=>`<div class="swatch ${a.skin===c?"active":""}" data-skin="${c}" style="background:${c}"></div>`).join("")}</div></div>
        <div class="gsection"><h4>HAIR COLOUR</h4><div class="swatches">${["#1c1612","#2e2119","#4a3222","#6b5540","#8e8781"].map(c=>`<div class="swatch ${a.hair===c?"active":""}" data-hair="${c}" style="background:${c}"></div>`).join("")}</div></div>
        <div class="gsection"><h4>STYLE</h4><div class="opt-row">${o(Rv,"style",a.style)}</div></div>
        <div class="gsection"><h4>ACCESSORY</h4><div class="opt-row">${o(Pv,"accessory",a.accessory)}</div></div>
        <div class="gsection"><h4>SHIRT</h4><div class="swatches">${["#7d3f2e","#2f557b","#d9cfb9","#2d6b45","#9e3d31","#1d2732"].map(c=>`<div class="swatch ${a.shirt===c?"active":""}" data-shirt="${c}" style="background:${c}"></div>`).join("")}</div></div>
        <div class="gsection"><h4>JACKET</h4><div class="swatches">${["#2b2a27","#3a3b3d","#5c4b36","#171a1b","#5a2f2b"].map(c=>`<div class="swatch ${a.jacket===c?"active":""}" data-jacket="${c}" style="background:${c}"></div>`).join("")}</div></div>
        <div class="gsection"><h4>TROUSERS</h4><div class="swatches">${["#3a3b3d","#20242a","#4b4437","#2b3a33"].map(c=>`<div class="swatch ${a.pants===c?"active":""}" data-pants="${c}" style="background:${c}"></div>`).join("")}</div></div>
        <div class="gsection"><h4>FACIAL HAIR</h4><div class="opt-row"><button class="opt ${a.beard?"active":""}" data-beard="1">BEARD</button><button class="opt ${a.beard?"":"active"}" data-beard="0">CLEAN</button></div></div>`,e.querySelectorAll("[data-skin],[data-hair],[data-shirt],[data-jacket],[data-pants]").forEach(c=>c.addEventListener("click",()=>{const l=c.dataset.skin?"skin":c.dataset.hair?"hair":c.dataset.shirt?"shirt":c.dataset.jacket?"jacket":"pants";this.garageCharDraft[l]=c.dataset[l],this.garageChar.applyConfig(this.garageCharDraft),this.renderGarageBody("character")})),e.querySelectorAll("[data-char]").forEach(c=>c.addEventListener("click",()=>{this.garageCharDraft[c.dataset.char]=c.dataset.value,this.garageChar.applyConfig(this.garageCharDraft),this.renderGarageBody("character")})),e.querySelectorAll("[data-beard]").forEach(c=>c.addEventListener("click",()=>{this.garageCharDraft.beard=c.dataset.beard==="1",this.garageChar.applyConfig(this.garageCharDraft),this.renderGarageBody("character")})),this.garagePreviewRoot.visible=!1,this.garageChar.mesh.visible=!0,this.garageChar.applyConfig(this.garageCharDraft),P("garageVehicleName").textContent="PRANIKK TRIVEDI";return}const n=this.garageDraft,i=this.ownedVehicles.map(a=>{const o=we[a];return o?`<div class="owned-vehicle"><span>${ee(o.name)}<br><small>${ee(o.brand)}</small></span><button data-select-vehicle="${a}">${a===this.garageVehicle?"SELECTED":"SELECT"}</button></div>`:""}).join(""),r=Object.values(we).filter(a=>!this.ownedVehicles.includes(a.id)).map(a=>`<div class="owned-vehicle"><span>${ee(a.name)}<br><small>₹${Se(a.price)}</small></span><button data-buy-vehicle="${a.id}">BUY</button></div>`).join("");e.innerHTML=`
      <div class="gsection"><h4>PAINT · ${Xl.length} FINISHES</h4><div class="swatches">${Xl.map(a=>`<div class="swatch ${n.color===a?"active":""}" data-color="${a}" style="background:${a}"></div>`).join("")}</div></div>
      <div class="gsection"><h4>RIMS</h4><div class="swatches">${Av.map(a=>`<div class="swatch ${n.rim===a?"active":""}" data-rim="${a}" style="background:${a}"></div>`).join("")}</div></div>
      <div class="gsection"><h4>FITTINGS</h4><div class="opt-row">
        <button class="opt ${n.neon?"active":""}" data-toggle="neon">UNDERGLOW</button>
        <button class="opt ${n.spoiler?"active":""}" data-toggle="spoiler">SPOILER</button>
        <button class="opt ${n.tint?"active":""}" data-toggle="tint">DARK TINT</button>
      </div></div>
      <div class="gsection"><h4>YOUR FLEET</h4>${i||'<div class="md-empty">NO VEHICLES YET</div>'}</div>
      <div class="gsection"><h4>DEALERSHIP</h4>${r||'<div class="md-empty">EVERYTHING OWNED</div>'}</div>`,e.querySelectorAll("[data-color]").forEach(a=>a.addEventListener("click",()=>{this.garageDraft.color=a.dataset.color,this.applyGarageDraft(),this.renderGarageBody("vehicle")})),e.querySelectorAll("[data-rim]").forEach(a=>a.addEventListener("click",()=>{this.garageDraft.rim=a.dataset.rim,this.applyGarageDraft(),this.renderGarageBody("vehicle")})),e.querySelectorAll("[data-toggle]").forEach(a=>a.addEventListener("click",()=>{const o=a.dataset.toggle;this.garageDraft[o]=!this.garageDraft[o],this.applyGarageDraft(),this.renderGarageBody("vehicle")})),e.querySelectorAll("[data-select-vehicle]").forEach(a=>a.addEventListener("click",()=>{this.garageVehicle=a.dataset.selectVehicle;const o=this.vehicleConfigs[this.garageVehicle]||{};this.garageDraft={color:o.color||we[this.garageVehicle].color,rim:o.rim||"#c9c6bd",neon:!!o.neon,neonColor:o.neonColor||"#45d6ff",spoiler:!!o.spoiler,tint:!!o.tint},P("garageVehicleName").textContent=we[this.garageVehicle].name.toUpperCase(),this.rebuildGaragePreview(),this.renderGarageBody("vehicle")})),e.querySelectorAll("[data-buy-vehicle]").forEach(a=>a.addEventListener("click",()=>{const o=a.dataset.buyVehicle,c=we[o];if(c){if(this.money<c.price){this.toast("NOT ENOUGH CASH",`${c.name} costs ₹${Se(c.price)}.`);return}this.money-=c.price,this.ownedVehicles.push(o),P("garageMoney").textContent=Se(this.money),this.saveGame(!0),this.garageVehicle=o,this.garageDraft={color:c.color,rim:"#c9c6bd",neon:!1,neonColor:"#45d6ff",spoiler:!1,tint:!1},P("garageVehicleName").textContent=c.name.toUpperCase(),this.rebuildGaragePreview(),this.renderGarageBody("vehicle"),this.toast("VEHICLE BOUGHT",`${c.name} is now in your fleet.`)}})),this.garagePreviewRoot.visible=!0,this.garageChar&&(this.garageChar.mesh.visible=!1),P("garageVehicleName").textContent=we[this.garageVehicle].name.toUpperCase()}renderGaragePreview(t){if(!this.garage)return;const e=P("garageCanvas");if(!e)return;const n=e.clientWidth,i=e.clientHeight;!n||!i||((e.width!==Math.floor(n*this.garage.renderer.getPixelRatio())||e.height!==Math.floor(i*this.garage.renderer.getPixelRatio()))&&(this.garage.renderer.setSize(n,i,!1),this.garage.camera.aspect=n/i,this.garage.camera.updateProjectionMatrix()),this.garageSpin=(this.garageSpin||0)+t*.22,this.garageTab==="character"?this.garageChar.mesh.rotation.y=this.garageSpin:this.garagePreviewRoot.rotation.y=this.garageSpin,this.garage.renderer.render(this.garage.scene,this.garage.camera))}applyGarage(){var e,n;if(!this.garage)return;this.vehicleConfigs[this.garageVehicle]={...this.garageDraft};for(const i of this.fleet)i.typeId===this.garageVehicle&&i.applyCustomization(this.garageDraft);((e=this.currentVehicle)==null?void 0:e.typeId)===this.garageVehicle&&this.currentVehicle.applyCustomization(this.garageDraft),this.playerConfig={...this.playerConfig,...this.garageCharDraft},this.player.applyConfig(this.playerConfig),this.garageChar&&this.garageChar.applyConfig(this.playerConfig),this.saveGame(!0);const t=this.garageForMission;this.garageForMission=!1,this.closeGarage(),this.toast("GARAGE SAVED","Paint, fittings and character updated."),this.audio.blip(760,.12,"sine",.05),t&&((n=this.activeStep)==null?void 0:n.type)==="customize"&&this.advanceStep()}closeGarage(){P("garageScreen").classList.add("hidden"),(this.garageReturn||"playing")==="pause"?(P("pauseScreen").classList.remove("hidden"),this.mode="paused"):(this.mode="playing",this.started&&P("hud").classList.remove("hidden"))}updateHud(t,e=!1){!this.player||!this.env||(P("moneyText")&&(P("moneyText").textContent=Se(this.money)),P("xpText")&&(P("xpText").textContent=`${Se(this.xp)} XP`),P("garageMoney")&&(P("garageMoney").textContent=Se(this.money)),P("playerLevel")&&(P("playerLevel").textContent=String(1+Math.floor(this.xp/1e3)).padStart(2,"0")),P("healthFill")&&(P("healthFill").style.width=`${fe(this.player.health,0,100)}%`),P("staminaFill")&&(P("staminaFill").style.width=`${fe(this.player.stamina,0,100)}%`),P("clockText")&&(P("clockText").textContent=this.env.clock),P("dayText")&&(P("dayText").textContent=this.env.day),P("weatherText")&&(P("weatherText").textContent=`${this.env.weatherLabel} · ${this.env.temperature}`),this.drawMinimap())}updateHudQuick(t){if(this._hudAcc=(this._hudAcc||0)+t,this._hudAcc<.09)return;this._hudAcc=0,this.updateHud(t),this.drawSpeedo();const e=this.stepTarget||this.waypoint,n=P("pingArrow"),i=P("pingText");if(e&&n&&i){const r=e.x-this.player.position.x,a=e.z-this.player.position.z,o=Math.atan2(r,a)-this.cameraYaw;n.style.transform=`rotate(${o}rad)`,i.textContent=this.activeStep?"MISSION":"WAYPOINT"}}drawMinimap(){const t=P("minimap");if(!t||!this.player)return;const e=t.getContext("2d"),n=t.width,i=n/2,a=(i-18)/175,o=this.player.position.x,c=this.player.position.z,l=(f,m)=>[i+(f-o)*a,i+(m-c)*a];e.clearRect(0,0,n,n),e.save(),e.beginPath(),e.arc(i,i,i-6,0,ve),e.clip(),e.fillStyle="#0e1513",e.fillRect(0,0,n,n),e.strokeStyle="rgba(231,180,91,.06)",e.lineWidth=1;for(let f=-3;f<=3;f++){const m=i+f*55;e.beginPath(),e.moveTo(m,0),e.lineTo(m,n),e.stroke(),e.beginPath(),e.moveTo(0,m),e.lineTo(n,m),e.stroke()}e.strokeStyle="rgba(214,178,110,.55)",e.lineCap="round";for(const f of Hr)e.beginPath(),f.points.forEach(([m,v],g)=>{const[p,_]=l(m,v);g===0?e.moveTo(p,_):e.lineTo(p,_)}),e.lineWidth=Math.max(2,f.width*a*.5),e.stroke();for(const f of mn){const[m,v]=l(f.center[0],f.center[1]);m<-30||v<-30||m>n+30||v>n+30||(e.beginPath(),e.arc(m,v,f.id===this.lastCityId?5:3.5,0,ve),e.fillStyle=f.id===this.lastCityId?"#e7b45b":"rgba(231,180,91,.7)",e.fill(),f.id===this.lastCityId&&(e.font="bold 13px Lato, sans-serif",e.fillStyle="rgba(231,180,91,.9)",e.textAlign="center",e.fillText(f.name.toUpperCase(),m,v-12)))}for(const f of oi){const m=Zt[f.city],[v,g]=l(m.center[0]+f.offset[0],m.center[1]+f.offset[1]);v<0||g<0||v>n||g>n||(e.fillStyle=this.ownedProperties.includes(f.id)?"#6fb9d6":"rgba(111,185,214,.5)",e.fillRect(v-3,g-3,6,6))}for(const f of this.fleet){if(f===this.currentVehicle)continue;const[m,v]=l(f.position.x,f.position.z);m<0||v<0||m>n||v>n||(e.fillStyle="rgba(240,232,216,.5)",e.fillRect(m-1.5,v-1.5,3,3))}if(this.stepTarget){const[f,m]=l(this.stepTarget.x,this.stepTarget.z);e.beginPath(),e.arc(f,m,8,0,ve),e.strokeStyle="rgba(255,208,124,.85)",e.lineWidth=2,e.stroke(),e.beginPath(),e.arc(f,m,3,0,ve),e.fillStyle="#ffd27d",e.fill()}if(this.waypoint){const[f,m]=l(this.waypoint.x,this.waypoint.z);e.save(),e.translate(f,m),e.rotate(Math.PI/4),e.fillStyle="#6fb9d6",e.fillRect(-4,-4,8,8),e.restore()}const h=this.player.yaw,d=Math.sin(h),u=Math.cos(h);e.beginPath(),e.moveTo(i+d*11,i+u*11),e.lineTo(i-d*5-u*7,i-u*5+d*7),e.lineTo(i-d*5+u*7,i-u*5-d*7),e.closePath(),e.fillStyle="#f4ecdf",e.fill(),e.strokeStyle="#0a0d0c",e.lineWidth=1.5,e.stroke(),e.restore()}drawSpeedo(){const t=P("speedoCanvas");if(!t)return;const e=t.getContext("2d"),n=t.width,i=n/2,r=i-18;e.clearRect(0,0,n,n);const a=this.currentVehicle?Math.abs(this.currentVehicle.speed)*3.6:0,o=this.currentVehicle?this.currentVehicle.spec.topSpeed*3.6:100,c=fe(a/Math.max(1,o),0,1);e.lineWidth=4,e.strokeStyle="rgba(255,255,255,.08)",e.beginPath(),e.arc(i,i,r,Math.PI*.75,Math.PI*2.25),e.stroke(),e.strokeStyle="#e7b45b",e.beginPath(),e.arc(i,i,r,Math.PI*.75,Math.PI*.75+Math.PI*1.5*c),e.stroke();for(let l=0;l<=8;l++){const h=Math.PI*.75+Math.PI*1.5*(l/8),d=i+Math.cos(h)*(r-9),u=i+Math.sin(h)*(r-9),f=i+Math.cos(h)*(r-2),m=i+Math.sin(h)*(r-2);e.strokeStyle=l/8<=c?"#f5dca8":"rgba(255,255,255,.14)",e.lineWidth=2,e.beginPath(),e.moveTo(d,u),e.lineTo(f,m),e.stroke()}P("speedVal")&&(P("speedVal").textContent=String(Math.round(a))),P("gearVal")&&(P("gearVal").textContent=a<1?"N":this.currentVehicle.speed<0?"R":"D")}}const Vh=new Lv;window.pranikkGame=Vh;Vh.boot().catch(s=>{console.error(s);const t=P("loadStatus");t&&(t.textContent="Could not start: "+s.message)});
