import{p as Ft,I as ul,x as xc,c as Mi,P as Bs,L as Np,m as Fp,a as Op,g as zp,e as ha,b as kp,l as Bp,u as Si,d as vt,t as Hp,i as Hh,f as zt,h as Uo,j as Gp,k as Td,n as Vp,o as Wp,q as Xp,r as Yp,s as qp,T as $p,v as vc,w as Mc}from"./loreLogs-C6LegIcw.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ad="188",wr={ROTATE:0,DOLLY:1,PAN:2},Sr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kp=0,Mu=1,Zp=2,_a=1,Jp=2,fa=3,Xs=0,Gn=1,En=2,Tr=0,xa=1,Sc=2,Su=3,yu=4,Qp=5,xr=100,jp=101,em=102,tm=103,nm=104,im=200,sm=201,rm=202,am=203,Gh=204,Vh=205,om=206,lm=207,cm=208,dm=209,um=210,hm=211,fm=212,pm=213,mm=214,yc=0,bc=1,Ec=2,ba=3,wc=4,Tc=5,Ac=6,Rc=7,Rd=0,gm=1,_m=2,ts=0,Wh=1,Xh=2,Yh=3,Cd=4,qh=5,$h=6,Kh=7,Zh=300,Ms=301,Ys=302,No=303,Fo=304,Ea=1e3,xi=1001,Cc=1002,Tt=1003,Pl=1004,bu=1005,wn=1006,xm=1007,Ir=1008,Jn=1009,Jh=1010,Qh=1011,wa=1012,Pd=1013,ki=1014,ai=1015,Bi=1016,Ld=1017,Dd=1018,Ur=1020,jh=35902,ef=35899,tf=1021,nf=1022,Ii=1023,is=1026,Qi=1027,sf=1028,Id=1029,qs=1030,Ud=1031,Nd=1033,Oo=33776,zo=33777,ko=33778,Bo=33779,Pc=35840,Lc=35841,Dc=35842,Ic=35843,Uc=36196,Nc=37492,Fc=37496,Oc=37488,zc=37489,Ko=37490,kc=37491,Bc=37808,Hc=37809,Gc=37810,Vc=37811,Wc=37812,Xc=37813,Yc=37814,qc=37815,$c=37816,Kc=37817,Zc=37818,Jc=37819,Qc=37820,jc=37821,ed=36492,td=36494,nd=36495,id=36283,sd=36284,Zo=36285,rd=36286,vm=3200,Jo=0,Mm=1,ji="",Bn="srgb",Qo="srgb-linear",jo="linear",_t="srgb",Ll=7680,Sm=519,ym=512,bm=513,Em=514,rf=515,wm=516,Tm=517,af=518,of=519,Am=35044,Eu="300 es",vi=2e3,Ta=2001;function Rm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cm(){const n=Aa("canvas");return n.style.display="block",n}const wu={};function Tu(...n){const e="THREE."+n.shift();console.log(e,...n)}function lf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=lf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ft(...n){n=lf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function es(...n){const e=n.join(" ");e in wu||(wu[e]=!0,$e(...n))}function Pm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Lm={[yc]:yc,[Ec]:Ac,[wc]:wc,[ba]:Tc,[bc]:bc,[Ac]:Ec,[Rc]:Rc,[Tc]:ba};class Es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ho=Math.PI/180,ad=180/Math.PI;function Ga(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Dm(n,e){return(n%e+e)%e}function Dl(n,e,t){return(1-t)*n+t*e}function od(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Fd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Im(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Um(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Nm={DEG2RAD:Ho};class He{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ss{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3],h=r[a+0],g=r[a+1],x=r[a+2],f=r[a+3];if(u!==f||l!==h||c!==g||d!==x){let m=l*h+c*g+d*x+u*f;m<0&&(h=-h,g=-g,x=-x,f=-f,m=-m);let p=1-o;if(m<.9995){const S=Math.acos(m),R=Math.sin(S);p=Math.sin(p*S)/R,o=Math.sin(o*S)/R,l=l*p+h*o,c=c*p+g*o,d=d*p+x*o,u=u*p+f*o}else{l=l*p+h*o,c=c*p+g*o,d=d*p+x*o,u=u*p+f*o;const S=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=S,c*=S,d*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=r[a],h=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+d*u+l*g-c*h,e[t+1]=l*x+d*h+c*u-o*g,e[t+2]=c*x+d*g+o*h-l*u,e[t+3]=d*x-o*u-l*h-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),u=o(r/2),h=l(i/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*g*x,this._y=c*g*u-h*d*x,this._z=c*d*x+h*g*u,this._w=c*d*u-h*g*x;break;case"YXZ":this._x=h*d*u+c*g*x,this._y=c*g*u-h*d*x,this._z=c*d*x-h*g*u,this._w=c*d*u+h*g*x;break;case"ZXY":this._x=h*d*u-c*g*x,this._y=c*g*u+h*d*x,this._z=c*d*x+h*g*u,this._w=c*d*u-h*g*x;break;case"ZYX":this._x=h*d*u-c*g*x,this._y=c*g*u+h*d*x,this._z=c*d*x-h*g*u,this._w=c*d*u+h*g*x;break;case"YZX":this._x=h*d*u+c*g*x,this._y=c*g*u+h*d*x,this._z=c*d*x-h*g*u,this._w=c*d*u-h*g*x;break;case"XZY":this._x=h*d*u-c*g*x,this._y=c*g*u-h*d*x,this._z=c*d*x+h*g*u,this._w=c*d*u+h*g*x;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>u){const g=2*Math.sqrt(1+i-o-u);this._w=(d-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>u){const g=2*Math.sqrt(1+o-i-u);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+d)/g}else{const g=2*Math.sqrt(1+u-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Au.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Il=new B,Au=new Ss;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],g=i[5],x=i[8],f=s[0],m=s[3],p=s[6],S=s[1],R=s[4],E=s[7],A=s[2],y=s[5],_=s[8];return r[0]=a*f+o*S+l*A,r[3]=a*m+o*R+l*y,r[6]=a*p+o*E+l*_,r[1]=c*f+d*S+u*A,r[4]=c*m+d*R+u*y,r[7]=c*p+d*E+u*_,r[2]=h*f+g*S+x*A,r[5]=h*m+g*R+x*y,r[8]=h*p+g*E+x*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,g=c*r-a*l,x=t*u+i*h+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const f=1/x;return e[0]=u*f,e[1]=(s*c-d*i)*f,e[2]=(o*i-s*a)*f,e[3]=h*f,e[4]=(d*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=g*f,e[7]=(i*l-c*t)*f,e[8]=(a*t-i*r)*f,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ul=new Je,Ru=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){const n={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qo]:{primaries:e,whitePoint:i,transfer:jo,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}const ut=Fm();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ir;class Om{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=Aa("canvas")),ir.width=e.width,ir.height=e.height;const s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ns(t[i]/255)*255):t[i]=ns(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zm=0;class Od{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ga(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nl(s[a].image)):r.push(Nl(s[a]))}else r=Nl(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Om.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let km=0;const Fl=new B;class _n extends Es{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,i=xi,s=xi,r=wn,a=Ir,o=Ii,l=Jn,c=_n.DEFAULT_ANISOTROPY,d=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ga(),this.name="",this.source=new Od(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ea:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ea:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Zh;_n.DEFAULT_ANISOTROPY=1;class kt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=at(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],g=l[5],x=l[9],f=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-f)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+f)<.1&&Math.abs(x+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,E=(g+1)/2,A=(p+1)/2,y=(d+h)/4,_=(u+f)/4,b=(x+m)/4;return R>E&&R>A?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=y/i,r=_/i):E>A?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=y/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=b/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(u-f)*(u-f)+(h-d)*(h-d));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(u-f)/S,this.z=(h-d)/S,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bm extends Es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Od(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends Bm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class cf extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hm extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Pt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,d,u,h,g,x,f,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,u,h,g,x,f,m)}set(e,t,i,s,r,a,o,l,c,d,u,h,g,x,f,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=g,p[7]=x,p[11]=f,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,g=a*u,x=o*d,f=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=g+x*c,t[5]=h-f*c,t[9]=-o*l,t[2]=f-h*c,t[6]=x+g*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,g=l*u,x=c*d,f=c*u;t[0]=h+f*o,t[4]=x*o-g,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=g*o-x,t[6]=f+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,g=l*u,x=c*d,f=c*u;t[0]=h-f*o,t[4]=-a*u,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*d,t[9]=f-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,g=a*u,x=o*d,f=o*u;t[0]=l*d,t[4]=x*c-g,t[8]=h*c+f,t[1]=l*u,t[5]=f*c+h,t[9]=g*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,g=a*c,x=o*l,f=o*c;t[0]=l*d,t[4]=f-h*u,t[8]=x*u+g,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=g*u+x,t[10]=h-f*u}else if(e.order==="XZY"){const h=a*l,g=a*c,x=o*l,f=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+f,t[5]=a*d,t[9]=g*u-x,t[2]=x*u-g,t[6]=o*d,t[10]=f*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gm,e,Vm)}lookAt(e,t,i){const s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),cs.crossVectors(i,Yn),cs.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),cs.crossVectors(i,Yn)),cs.normalize(),Qa.crossVectors(Yn,cs),s[0]=cs.x,s[4]=Qa.x,s[8]=Yn.x,s[1]=cs.y,s[5]=Qa.y,s[9]=Yn.y,s[2]=cs.z,s[6]=Qa.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],g=i[13],x=i[2],f=i[6],m=i[10],p=i[14],S=i[3],R=i[7],E=i[11],A=i[15],y=s[0],_=s[4],b=s[8],O=s[12],C=s[1],U=s[5],G=s[9],I=s[13],V=s[2],K=s[6],ne=s[10],w=s[14],k=s[3],L=s[7],q=s[11],J=s[15];return r[0]=a*y+o*C+l*V+c*k,r[4]=a*_+o*U+l*K+c*L,r[8]=a*b+o*G+l*ne+c*q,r[12]=a*O+o*I+l*w+c*J,r[1]=d*y+u*C+h*V+g*k,r[5]=d*_+u*U+h*K+g*L,r[9]=d*b+u*G+h*ne+g*q,r[13]=d*O+u*I+h*w+g*J,r[2]=x*y+f*C+m*V+p*k,r[6]=x*_+f*U+m*K+p*L,r[10]=x*b+f*G+m*ne+p*q,r[14]=x*O+f*I+m*w+p*J,r[3]=S*y+R*C+E*V+A*k,r[7]=S*_+R*U+E*K+A*L,r[11]=S*b+R*G+E*ne+A*q,r[15]=S*O+R*I+E*w+A*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],g=e[14],x=e[3],f=e[7],m=e[11],p=e[15],S=l*g-c*h,R=o*g-c*u,E=o*h-l*u,A=a*g-c*d,y=a*h-l*d,_=a*u-o*d;return t*(f*S-m*R+p*E)-i*(x*S-m*A+p*y)+s*(x*R-f*A+p*_)-r*(x*E-f*y+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],g=e[11],x=e[12],f=e[13],m=e[14],p=e[15],S=t*o-i*a,R=t*l-s*a,E=t*c-r*a,A=i*l-s*o,y=i*c-r*o,_=s*c-r*l,b=d*f-u*x,O=d*m-h*x,C=d*p-g*x,U=u*m-h*f,G=u*p-g*f,I=h*p-g*m,V=S*I-R*G+E*U+A*C-y*O+_*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/V;return e[0]=(o*I-l*G+c*U)*K,e[1]=(s*G-i*I-r*U)*K,e[2]=(f*_-m*y+p*A)*K,e[3]=(h*y-u*_-g*A)*K,e[4]=(l*C-a*I-c*O)*K,e[5]=(t*I-s*C+r*O)*K,e[6]=(m*E-x*_-p*R)*K,e[7]=(d*_-h*E+g*R)*K,e[8]=(a*G-o*C+c*b)*K,e[9]=(i*C-t*G-r*b)*K,e[10]=(x*y-f*E+p*S)*K,e[11]=(u*E-d*y-g*S)*K,e[12]=(o*O-a*U-l*b)*K,e[13]=(t*U-i*O+s*b)*K,e[14]=(f*R-x*A-m*S)*K,e[15]=(d*A-u*R+h*S)*K,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,g=r*d,x=r*u,f=a*d,m=a*u,p=o*u,S=l*c,R=l*d,E=l*u,A=i.x,y=i.y,_=i.z;return s[0]=(1-(f+p))*A,s[1]=(g+E)*A,s[2]=(x-R)*A,s[3]=0,s[4]=(g-E)*y,s[5]=(1-(h+p))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(x+R)*_,s[9]=(m-S)*_,s[10]=(1-(h+f))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length();const o=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);const c=1/a,d=1/o,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=d,ui.elements[5]*=d,ui.elements[6]*=d,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=vi,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),g=(i+s)/(i-s);let x,f;if(l)x=r/(a-r),f=a*r/(a-r);else if(o===vi)x=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===Ta)x=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=vi,l=!1){const c=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),g=-(i+s)/(i-s);let x,f;if(l)x=1/(a-r),f=a/(a-r);else if(o===vi)x=-2/(a-r),f=-(a+r)/(a-r);else if(o===Ta)x=-1/(a-r),f=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const sr=new B,ui=new Pt,Gm=new B(0,0,0),Vm=new B(1,1,1),cs=new B,Qa=new B,Yn=new B,Pu=new Pt,Lu=new Ss;class ss{constructor(e=0,t=0,i=0,s=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class zd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wm=0;const Du=new B,rr=new Ss,Vi=new Pt,ja=new B,jr=new B,Xm=new B,Ym=new Ss,Iu=new B(1,0,0),Uu=new B(0,1,0),Nu=new B(0,0,1),Fu={type:"added"},qm={type:"removed"},ar={type:"childadded",child:null},Ol={type:"childremoved",child:null};let zl=!0,kl=!0;class jn extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jn.DEFAULT_UP.clone();const e=new B,t=new ss,i=new Ss,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Je}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=zl,this.matrixWorldAutoUpdate=kl,this.matrixWorldNeedsUpdate=!1,this.layers=new zd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ja.copy(e):ja.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(jr,ja,this.up):Vi.lookAt(ja,jr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Vi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fu),ar.child=e,this.dispatchEvent(ar),ar.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fu),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl=e}}jn.DEFAULT_UP=new B(0,1,0);class Et extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $m={type:"move"};class Bl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const f of e.hand.values()){const m=t.getJointPose(f,i),p=this._getHandJoint(c,f);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),g=.02,x=.005;c.inputState.pinching&&h>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($m)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Hl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Dm(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Hl(a,r,e+1/3),this.g=Hl(a,r,e),this.b=Hl(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Bn){function i(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){const i=df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return ut.workingToColorSpace(bn.copy(this),e),Math.round(at(bn.r*255,0,255))*65536+Math.round(at(bn.g*255,0,255))*256+Math.round(at(bn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(bn.copy(this),t);const i=bn.r,s=bn.g,r=bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Bn){ut.workingToColorSpace(bn.copy(this),e);const t=bn.r,i=bn.g,s=bn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Ls),hi.s===0&&(hi.h=Ls.h),Ls.s===0&&(Ls.h=hi.h);const i=Dl(hi.h,Ls.h,t),s=Dl(hi.s,Ls.s,t),r=Dl(hi.l,Ls.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new it;it.NAMES=df;class kd{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new kd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Km extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fi=new B,Wi=new B,Gl=new B,Xi=new B,or=new B,lr=new B,Ou=new B,Vl=new B,Wl=new B,Xl=new B,Yl=new kt,ql=new kt,$l=new kt;class ms{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),Wi.subVectors(i,t),Gl.subVectors(e,t);const a=fi.dot(fi),o=fi.dot(Wi),l=fi.dot(Gl),c=Wi.dot(Wi),d=Wi.dot(Gl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,g=(c*l-o*d)*h,x=(a*d-o*l)*h;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Yl.setScalar(0),ql.setScalar(0),$l.setScalar(0),Yl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,i),$l.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),Wi.subVectors(e,t),fi.cross(Wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),fi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ms.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ms.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ms.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ms.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ms.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;or.subVectors(s,i),lr.subVectors(r,i),Vl.subVectors(e,i);const l=or.dot(Vl),c=lr.dot(Vl);if(l<=0&&c<=0)return t.copy(i);Wl.subVectors(e,s);const d=or.dot(Wl),u=lr.dot(Wl);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(or,a);Xl.subVectors(e,r);const g=or.dot(Xl),x=lr.dot(Xl);if(x>=0&&g<=x)return t.copy(r);const f=g*c-l*x;if(f<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(lr,o);const m=d*x-g*u;if(m<=0&&u-d>=0&&g-x>=0)return Ou.subVectors(r,s),o=(u-d)/(u-d+(g-x)),t.copy(s).addScaledVector(Ou,o);const p=1/(m+f+h);return a=f*p,o=h*p,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Va{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ea),to.subVectors(this.max,ea),cr.subVectors(e.a,ea),dr.subVectors(e.b,ea),ur.subVectors(e.c,ea),!Kl(Zm,cr,dr,ur,to)))return!1;ds.subVectors(dr,cr),us.subVectors(ur,dr),Ds.subVectors(cr,ur);let t=[0,-ds.z,ds.y,0,-us.z,us.y,0,-Ds.z,Ds.y,ds.z,0,-ds.x,us.z,0,-us.x,Ds.z,0,-Ds.x,-ds.y,ds.x,0,-us.y,us.x,0,-Ds.y,Ds.x,0];return Kl(t,cr,dr,ur,to)?(no.crossVectors(ds,us),t=[no.x,no.y,no.z],Kl(t,cr,dr,ur,to)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yi=[new B,new B,new B,new B,new B,new B,new B,new B],pi=new B,eo=new Va,cr=new B,dr=new B,ur=new B,ds=new B,us=new B,Ds=new B,ea=new B,to=new B,no=new B,Is=new B,Zm=[1,0,0,0,1,0,0,0,1];function Kl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Is.fromArray(n,r);const o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),d=i.dot(Is);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Zt=new B,io=new He;let Jm=0;class Oi extends Es{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Am,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?Fd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Im(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Um(e,this.array)}}class uf extends Oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class hf extends Oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class qt extends Oi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Qm=new Va,ta=new B,Zl=new B;class Bd{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);const t=ta.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ta,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(Zl)),this.expandByPoint(ta.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jm=0;const ii=new Pt,Jl=new jn,hr=new B,qn=new Va,na=new Va,bi=new B,so=new B,ro=new B;class oi extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rm(e)?hf:uf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Va);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,qn.min),ro.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(so.addVectors(qn.min,na.min),ro.addVectors(qn.max,na.max),qn.expandByPoint(so),qn.expandByPoint(ro)):(qn.expandByPoint(na.min),qn.expandByPoint(na.max))}qn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)bi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(bi));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)bi.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),bi.add(hr)),s=Math.max(s,i.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new B,l[O]=new B;const d=new B,u=new B,h=new B,g=new He,x=new He,f=new He,m=new B,p=new B;function S(O,C,U){c[O]=c[C]=c[U]=1,d.fromBufferAttribute(i,O),u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),g.fromBufferAttribute(r,O),x.fromBufferAttribute(r,C),f.fromBufferAttribute(r,U),u.sub(d),h.sub(d),x.sub(g),f.sub(g);const G=1/(x.x*f.y-f.x*x.y);isFinite(G)&&(m.copy(u).multiplyScalar(f.y).addScaledVector(h,-x.y).multiplyScalar(G),p.copy(h).multiplyScalar(x.x).addScaledVector(u,-f.x).multiplyScalar(G),o[O].add(m),o[C].add(m),o[U].add(m),l[O].add(p),l[C].add(p),l[U].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let O=0,C=R.length;O<C;++O){const U=R[O],G=U.start,I=U.count;for(let V=G,K=Math.min(e.count,G+I);V<K;V+=3)S(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const E=new B,A=new B,y=new B,_=new B;function b(O){y.fromBufferAttribute(s,O),_.copy(y);const C=o[O];E.copy(C),E.sub(y.multiplyScalar(y.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(_.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(_,E).normalize()),A.crossVectors(_,C);const G=A.dot(l[O])<0?-1:1;a.setXYZW(O,E.x,E.y,E.z,G)}for(let O=0,C=i.count;O<C;++O)c[O]&&b(O);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Oi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,d=new B,u=new B;if(e)for(let h=0,g=e.count;h<g;h+=3){const x=e.getX(h+0),f=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,f),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(f,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,g=t.count;h<g;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let g=0,x=0;for(let f=0,m=l.length;f<m;f++){o.isInterleavedBufferAttribute?g=l[f]*o.data.stride+o.offset:g=l[f]*d;for(let p=0;p<d;p++)h[x++]=c[g++]}return new Oi(h,d,u)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new oi,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],g=e(h,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const g=c[u];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,g=u.length;h<g;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ql=new B,e0=new B,t0=new Je;class Zi{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ql.subVectors(i,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||t0.getNormalMatrix(e),s=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let n0=0;class Vr extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ga(),this.name="",this.type="Material",this.blending=xa,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const qi=new B,jl=new B,ao=new B,oo=new B;class Hd{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jl.copy(e).add(t).multiplyScalar(.5),ao.copy(t).sub(e).normalize(),oo.copy(this.origin).sub(jl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),d=Math.abs(1-a*a);let u,h,g,x;if(d>0)if(u=a*l-o,h=a*o-l,x=r*d,u>=0)if(h>=-x)if(h<=x){const f=1/d;u*=f,h*=f,g=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),g=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),g=-u*u+h*(h+2*l)+c;else h<=-x?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+h*(h+2*l)+c):h<=x?(u=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),g=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jl).addScaledVector(ao,h),g}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);const i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,g=e.z-a.z,x=t.x-a.x,f=t.y-a.y,m=t.z-a.z,p=i.x-a.x,S=i.y-a.y,R=i.z-a.z,E=Math.abs(l),A=Math.abs(c),y=Math.abs(d);let _,b,O,C,U,G,I,V,K,ne,w,k;if(E>=A&&E>=y?(O=l,G=u,K=x,k=p,l>=0?(_=c,b=d,C=h,U=g,I=f,V=m,ne=S,w=R):(_=d,b=c,C=g,U=h,I=m,V=f,ne=R,w=S)):A>=y?(O=c,G=h,K=f,k=S,c>=0?(_=d,b=l,C=g,U=u,I=m,V=x,ne=R,w=p):(_=l,b=d,C=u,U=g,I=x,V=m,ne=p,w=R)):(O=d,G=g,K=m,k=R,d>=0?(_=l,b=c,C=u,U=h,I=x,V=f,ne=p,w=S):(_=c,b=l,C=h,U=u,I=f,V=x,ne=S,w=p)),O===0)return null;const L=_/O,q=b/O,J=1/O,re=C-L*G,Ae=U-q*G,H=I-L*K,Q=V-q*K,ce=ne-L*k,fe=w-q*k,se=ce*Q-fe*H,Fe=re*fe-Ae*ce,Qe=H*Ae-Q*re;if(s){if(se<0||Fe<0||Qe<0)return null}else if((se<0||Fe<0||Qe<0)&&(se>0||Fe>0||Qe>0))return null;const ue=se+Fe+Qe;if(ue===0)return null;const Oe=J*(se*G+Fe*K+Qe*k);return(ue>0?Oe<0:Oe>0)?null:this.at(Oe/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class et extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zu=new Pt,Us=new Hd,lo=new Bd,ku=new B,co=new B,uo=new B,ho=new B,Bu=new B,Hu=new B,Gu=new B,fo=new He,po=new He,mo=new He,ec=new kt,go=new kt,Vu=new B,_o=new B;class Te extends jn{constructor(e=new oi,t=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){go.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(ec.fromBufferAttribute(a[c],t),o?go.addScaledVector(ec,u):go.addScaledVector(ec.sub(i),u))}i.add(go)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(lo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(lo,ku)===null||Us.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(zu.copy(r).invert(),Us.copy(e.ray).applyMatrix4(zu),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,f=h.length;x<f;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,g.start),R=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let E=S,A=R;E<A;E+=3){const y=o.getX(E),_=o.getX(E+1),b=o.getX(E+2);s=xo(this,p,e,i,c,d,u,y,_,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,g.start),f=Math.min(o.count,g.start+g.count);for(let m=x,p=f;m<p;m+=3){const S=o.getX(m),R=o.getX(m+1),E=o.getX(m+2);s=xo(this,a,e,i,c,d,u,S,R,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,f=h.length;x<f;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,g.start),R=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let E=S,A=R;E<A;E+=3){const y=E,_=E+1,b=E+2;s=xo(this,p,e,i,c,d,u,y,_,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,g.start),f=Math.min(l.count,g.start+g.count);for(let m=x,p=f;m<p;m+=3){const S=m,R=m+1,E=m+2;s=xo(this,a,e,i,c,d,u,S,R,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function i0(n,e,t,i,s,r,a,o){let l;if(e.side===Gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Xs,o),l===null)return null;_o.copy(o),_o.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(_o);return c<t.near||c>t.far?null:{distance:c,point:_o.clone(),object:n}}function xo(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,co),n.getVertexAttribute("position",l,uo),n.getVertexAttribute("position",c,ho);const d=i0(n,e,t,i,co,uo,ho,Vu);if(d){const u=new B;ms.getBarycoord(Vu,co,uo,ho,u),s&&(n.getVertexAttribute("uv",o,fo),n.getVertexAttribute("uv",l,po),n.getVertexAttribute("uv",c,mo),d.uv=new He().addScaledVector(fo,u.x).addScaledVector(po,u.y).addScaledVector(mo,u.z)),r&&(n.getVertexAttribute("uv1",o,fo),n.getVertexAttribute("uv1",l,po),n.getVertexAttribute("uv1",c,mo),d.uv1=new He().addScaledVector(fo,u.x).addScaledVector(po,u.y).addScaledVector(mo,u.z)),a&&(n.getVertexAttribute("normal",o,Bu),n.getVertexAttribute("normal",l,Hu),n.getVertexAttribute("normal",c,Gu),d.normal=new B().addScaledVector(Bu,u.x).addScaledVector(Hu,u.y).addScaledVector(Gu,u.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new B,materialIndex:0};ms.getNormal(co,uo,ho,h.normal),d.face=h,d.barycoord=u}return d}class s0 extends _n{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Tt,d=Tt,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ns=new Bd,r0=new He(.5,.5),vo=new B;class Ra{constructor(e=new Zi,t=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],g=r[7],x=r[8],f=r[9],m=r[10],p=r[11],S=r[12],R=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-a,g-d,p-x,A-S).normalize(),s[1].setComponents(c+a,g+d,p+x,A+S).normalize(),s[2].setComponents(c+o,g+u,p+f,A+R).normalize(),s[3].setComponents(c-o,g-u,p-f,A-R).normalize(),i)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,g-h,p-m,A-E).normalize();else if(s[4].setComponents(c-l,g-h,p-m,A-E).normalize(),t===vi)s[5].setComponents(c+l,g+h,p+m,A+E).normalize();else if(t===Ta)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);const t=r0.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(vo.x=s.normal.x>0?e.max.x:e.min.x,vo.y=s.normal.y>0?e.max.y:e.min.y,vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Wu=new Pt;class Gd{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ra),i[s].setFromProjectionMatrix(Wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ra),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Gd().copy(this)}}class ff extends _n{constructor(e=[],t=Ms,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class a0 extends _n{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nr extends _n{constructor(e,t,i=ki,s,r,a,o=Tt,l=Tt,c,d=is,u=1){if(d!==is&&d!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Od(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class pf extends Nr{constructor(e,t=ki,i=Ms,s,r,a=Tt,o=Tt,l,c=is){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class mf extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class St extends oi{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,g=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(u,2));function x(f,m,p,S,R,E,A,y,_,b,O){const C=E/_,U=A/b,G=E/2,I=A/2,V=y/2,K=_+1,ne=b+1;let w=0,k=0;const L=new B;for(let q=0;q<ne;q++){const J=q*U-I;for(let re=0;re<K;re++){const Ae=re*C-G;L[f]=Ae*S,L[m]=J*R,L[p]=V,c.push(L.x,L.y,L.z),L[f]=0,L[m]=0,L[p]=y>0?1:-1,d.push(L.x,L.y,L.z),u.push(re/_),u.push(1-q/b),w+=1}}for(let q=0;q<b;q++)for(let J=0;J<_;J++){const re=h+J+K*q,Ae=h+J+K*(q+1),H=h+(J+1)+K*(q+1),Q=h+(J+1)+K*q;l.push(re,Ae,Q),l.push(Ae,H,Q),k+=6}o.addGroup(g,k,O),g+=k,h+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Wt extends oi{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],g=[];let x=0;const f=[],m=i/2;let p=0;S(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(d),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(g,2));function S(){const E=new B,A=new B;let y=0;const _=(t-e)/i;for(let b=0;b<=r;b++){const O=[],C=b/r,U=C*(t-e)+e;for(let G=0;G<=s;G++){const I=G/s,V=I*l+o,K=Math.sin(V),ne=Math.cos(V);A.x=U*K,A.y=-C*i+m,A.z=U*ne,u.push(A.x,A.y,A.z),E.set(K,_,ne).normalize(),h.push(E.x,E.y,E.z),g.push(I,1-C),O.push(x++)}f.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){const C=f[O][b],U=f[O+1][b],G=f[O+1][b+1],I=f[O][b+1];(e>0||O!==0)&&(d.push(C,U,I),y+=3),(t>0||O!==r-1)&&(d.push(U,G,I),y+=3)}c.addGroup(p,y,0),p+=y}function R(E){const A=x,y=new He,_=new B;let b=0;const O=E===!0?e:t,C=E===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*C,0),h.push(0,C,0),g.push(.5,.5),x++;const U=x;for(let G=0;G<=s;G++){const V=G/s*l+o,K=Math.cos(V),ne=Math.sin(V);_.x=O*ne,_.y=m*C,_.z=O*K,u.push(_.x,_.y,_.z),h.push(0,C,0),y.x=K*.5+.5,y.y=ne*.5*C+.5,g.push(y.x,y.y),x++}for(let G=0;G<s;G++){const I=A+G,V=U+G;E===!0?d.push(V,V+1,I):d.push(V+1,V,I),b+=3}c.addGroup(p,b,E===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class on extends oi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,g=[],x=[],f=[],m=[];for(let p=0;p<d;p++){const S=p*h-a;for(let R=0;R<c;R++){const E=R*u-r;x.push(E,-S,0),f.push(0,0,1),m.push(R/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const R=S+c*p,E=S+c*(p+1),A=S+1+c*(p+1),y=S+1+c*p;g.push(R,E,y),g.push(E,A,y)}this.setIndex(g),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wa extends oi{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/s,g=new B,x=new He;for(let f=0;f<=s;f++){for(let m=0;m<=i;m++){const p=r+m/i*a;g.x=u*Math.cos(p),g.y=u*Math.sin(p),l.push(g.x,g.y,g.z),c.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,d.push(x.x,x.y)}u+=h}for(let f=0;f<s;f++){const m=f*(i+1);for(let p=0;p<i;p++){const S=p+m,R=S,E=S+i+1,A=S+i+2,y=S+1;o.push(R,E,y),o.push(E,A,y)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xa extends oi{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new B,h=new B,g=[],x=[],f=[],m=[];for(let p=0;p<=i;p++){const S=[],R=p/i,E=a+R*o,A=e*Math.cos(E),y=Math.sqrt(e*e-A*A);let _=0;p===0&&a===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const O=b/t,C=s+O*r;u.x=-y*Math.cos(C),u.y=A,u.z=y*Math.sin(C),x.push(u.x,u.y,u.z),h.copy(u).normalize(),f.push(h.x,h.y,h.z),m.push(O+_,1-R),S.push(c++)}d.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){const R=d[p][S+1],E=d[p][S],A=d[p+1][S],y=d[p+1][S+1];(p!==0||a>0)&&g.push(R,E,y),(p!==i-1||l<Math.PI)&&g.push(E,A,y)}this.setIndex(g),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hl extends oi{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],u=[],h=new B,g=new B,x=new B;for(let f=0;f<=i;f++){const m=a+f/i*o;for(let p=0;p<=s;p++){const S=p/s*r;g.x=(e+t*Math.cos(m))*Math.cos(S),g.y=(e+t*Math.cos(m))*Math.sin(S),g.z=t*Math.sin(m),c.push(g.x,g.y,g.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),x.subVectors(g,h).normalize(),d.push(x.x,x.y,x.z),u.push(p/s),u.push(f/i)}}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){const p=(s+1)*f+m-1,S=(s+1)*(f-1)+m-1,R=(s+1)*(f-1)+m,E=(s+1)*f+m;l.push(p,S,E),l.push(S,R,E)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Fr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Xu(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Xu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Pn(n){const e={};for(let t=0;t<n.length;t++){const i=Fr(n[t]);for(const s in i)e[s]=i[s]}return e}function Xu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function o0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const l0={clone:Fr,merge:Pn};var c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $s extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(s.value);break;case"v2":this.uniforms[i].value=new He().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class u0 extends $s{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fl extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gt extends Vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Rd,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class h0 extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class f0 extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const tc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Yu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Yu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Yu(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class p0{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const g=c[u],x=c[u+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const m0=new p0;class Vd{constructor(e){this.manager=e!==void 0?e:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Vd.DEFAULT_MATERIAL_NAME="__DEFAULT";const fr=new WeakMap;class g0 extends Vd{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=tc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=fr.get(a);u===void 0&&(u=[],fr.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Aa("img");function l(){d(),t&&t(this);const u=fr.get(this)||[];for(let h=0;h<u.length;h++){const g=u[h];g.onLoad&&g.onLoad(this)}fr.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),tc.remove(`image:${e}`);const h=fr.get(this)||[];for(let g=0;g<h.length;g++){const x=h[g];x.onError&&x.onError(u)}fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),tc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class _0 extends Vd{constructor(e){super(e)}load(e,t,i,s){const r=new _n,a=new g0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Wd extends jn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class x0 extends Wd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const nc=new Pt,qu=new B,$u=new B;class _f{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ta||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Mo=new B,So=new Ss,Ei=new B;class xf extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mo,So,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Mo,So,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const hs=new B,Ku=new He,Zu=new He;class gi extends xf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ad*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ad*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Ku,Zu),t.subVectors(Zu,Ku)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ho*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class v0 extends _f{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}}class M0 extends Wd{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new v0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Xd extends xf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class S0 extends _f{constructor(){super(new Xd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class y0 extends Wd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new S0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const pr=-90,mr=1;class Yd extends jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gi(pr,mr,e,t);s.layers=this.layers,this.add(s);const r=new gi(pr,mr,e,t);r.layers=this.layers,this.add(r);const a=new gi(pr,mr,e,t);a.layers=this.layers,this.add(a);const o=new gi(pr,mr,e,t);o.layers=this.layers,this.add(o);const l=new gi(pr,mr,e,t);l.layers=this.layers,this.add(l);const c=new gi(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class b0 extends gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Ju=new Pt;class E0{constructor(e,t,i=0,s=1/0){this.ray=new Hd(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ju.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ju),this}intersectObject(e,t=!0,i=[]){return ld(e,this,i,t),i.sort(Qu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ld(e[s],this,i,t);return i.sort(Qu),i}}function Qu(n,e){return n.distance-e.distance}function ld(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)ld(r[a],e,t,!0)}}class ju{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class w0 extends Es{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function eh(n,e,t,i){const s=T0(i);switch(t){case tf:return n*e;case sf:return n*e/s.components*s.byteLength;case Id:return n*e/s.components*s.byteLength;case qs:return n*e*2/s.components*s.byteLength;case Ud:return n*e*2/s.components*s.byteLength;case nf:return n*e*3/s.components*s.byteLength;case Ii:return n*e*4/s.components*s.byteLength;case Nd:return n*e*4/s.components*s.byteLength;case Oo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ko:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lc:case Ic:return Math.max(n,16)*Math.max(e,8)/4;case Pc:case Dc:return Math.max(n,8)*Math.max(e,8)/2;case Uc:case Nc:case Oc:case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Ko:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ed:case td:case nd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case id:case sd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zo:case rd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T0(n){switch(n){case Jn:case Jh:return{byteLength:1,components:1};case wa:case Qh:case Bi:return{byteLength:2,components:1};case Ld:case Dd:return{byteLength:2,components:4};case ki:case Pd:case ai:return{byteLength:4,components:1};case jh:case ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ad}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ad);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function A0(n){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,d,u),l.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=n.HALF_FLOAT;else if(d instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){const u=c.array,h=c.updateRanges;if(n.bindBuffer(d,l),h.length===0)n.bufferSubData(d,0,u);else{h.sort(s);let g=0;for(let x=1;x<h.length;x++){const f=h[g],m=h[x];m.start<=f.start+f.count+1?f.count=Math.max(f.count,m.start+m.count-f.start):(++g,h[g]=m)}h.length=g+1;for(let x=0,f=h.length;x<f;x++){const m=h[x];n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,wg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Tg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Og=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,i_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,u_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,h_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,f_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const A_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,N_=`#define DISTANCE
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
}`,F_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,X_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,q_=`#define NORMAL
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
}`,$_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K_=`#define PHONG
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
}`,Z_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,J_=`#define STANDARD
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
}`,Q_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,j_=`#define TOON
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
}`,ex=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,tx=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,rx=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:R0,alphahash_pars_fragment:C0,alphamap_fragment:P0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:I0,aomap_fragment:U0,aomap_pars_fragment:N0,batching_pars_vertex:F0,batching_vertex:O0,begin_vertex:z0,beginnormal_vertex:k0,bsdfs:B0,iridescence_fragment:H0,bumpmap_pars_fragment:G0,clipping_planes_fragment:V0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:Y0,color_fragment:q0,color_pars_fragment:$0,color_pars_vertex:K0,color_vertex:Z0,common:J0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:j0,displacementmap_vertex:eg,emissivemap_fragment:tg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:ag,envmap_pars_fragment:og,envmap_pars_vertex:lg,envmap_physical_pars_fragment:vg,envmap_vertex:cg,fog_vertex:dg,fog_pars_vertex:ug,fog_fragment:hg,fog_pars_fragment:fg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:_g,lights_pars_begin:xg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:yg,lights_phong_pars_fragment:bg,lights_physical_fragment:Eg,lights_physical_pars_fragment:wg,lights_fragment_begin:Tg,lights_fragment_maps:Ag,lights_fragment_end:Rg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ig,map_fragment:Ug,map_pars_fragment:Ng,map_particle_fragment:Fg,map_particle_pars_fragment:Og,metalnessmap_fragment:zg,metalnessmap_pars_fragment:kg,morphinstance_vertex:Bg,morphcolor_vertex:Hg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Wg,normal_fragment_begin:Xg,normal_fragment_maps:Yg,normal_pars_fragment:qg,normal_pars_vertex:$g,normal_vertex:Kg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:e_,opaque_fragment:t_,packing:n_,premultiplied_alpha_fragment:i_,project_vertex:s_,dithering_fragment:r_,dithering_pars_fragment:a_,roughnessmap_fragment:o_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:c_,shadowmap_pars_vertex:d_,shadowmap_vertex:u_,shadowmask_pars_fragment:h_,skinbase_vertex:f_,skinning_pars_vertex:p_,skinning_vertex:m_,skinnormal_vertex:g_,specularmap_fragment:__,specularmap_pars_fragment:x_,tonemapping_fragment:v_,tonemapping_pars_fragment:M_,transmission_fragment:S_,transmission_pars_fragment:y_,uv_pars_fragment:b_,uv_pars_vertex:E_,uv_vertex:w_,worldpos_vertex:T_,background_vert:A_,background_frag:R_,backgroundCube_vert:C_,backgroundCube_frag:P_,cube_vert:L_,cube_frag:D_,depth_vert:I_,depth_frag:U_,distance_vert:N_,distance_frag:F_,equirect_vert:O_,equirect_frag:z_,linedashed_vert:k_,linedashed_frag:B_,meshbasic_vert:H_,meshbasic_frag:G_,meshlambert_vert:V_,meshlambert_frag:W_,meshmatcap_vert:X_,meshmatcap_frag:Y_,meshnormal_vert:q_,meshnormal_frag:$_,meshphong_vert:K_,meshphong_frag:Z_,meshphysical_vert:J_,meshphysical_frag:Q_,meshtoon_vert:j_,meshtoon_frag:ex,points_vert:tx,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ax};class qd extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ff(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new St(5,5,5),r=new $s({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:Tr});r.uniforms.tEquirect.value=t;const a=new Te(s,r),o=t.minFilter;return t.minFilter===Ir&&(t.minFilter=wn),new Yd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Mf{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yd(1,10,null),this._boxMesh=new Te(new St(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ms||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=th(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function el(n,e,t){return new qd(n,{minFilter:Ir,generateMipmaps:e,type:Bi,colorSpace:Qo,depthBuffer:t})}function Wr(n,e,t){return new $s({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Gn,blending:Tr,depthTest:!1,depthWrite:!1})}function th(n){return Wr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nh(n){return Wr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ox=256,ih=256,lx=512;class cx{constructor(e){this._cubeMapGenerator=new Mf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(od(6/r),16),ox),o=Math.min(2*a,ih),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=el(a,!1,!1),i.texture.minFilter=wn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dx());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ms||e.mapping===Ys?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(od(s),ih),lx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=el(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function dx(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const be={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ci={basic:{uniforms:Pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Pn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Pn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new it(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Pn([be.points,be.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Pn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Pn([be.common,be.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Pn([be.sprite,be.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Pn([be.common,be.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Pn([be.lights,be.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ci.physical={uniforms:Pn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const yo={r:0,b:0,g:0},ux=new Pt,Sf=new Je;Sf.set(-1,0,0,0,1,0,0,0,1);function hx(n,e,t,i,s,r){const a=new it(0);let o=s===!0?0:1,l,c,d=null,u=0,h=null,g=new WeakMap,x=null;function f(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const _=y.mapping;(_===Ms||_===Ys||_===No||_===Fo)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(A):y=e.get(y)}return y}function m(A){const y=A.background;let _=g.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},g.set(A,_));const b=A.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==b){const O=y.image;if(!(O&&(y.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;x===null&&(x=new cx(n)),_.renderTarget=x.fromTexture(y,b,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function p(A){let y=!1;const _=f(A);_===null?R(a,o):_&&_.isColor&&(R(_,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(A,y){const _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new Te(new St(1,1,1),new $s({name:"BackgroundCubeMaterial",uniforms:Fr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,O,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sf),c.material.toneMapped=ut.getTransfer(_.colorSpace)!==_t,(d!==_||u!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Te(new on(2,2),new $s({name:"BackgroundMaterial",uniforms:Fr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function R(A,y){A.getRGB(yo,gf(n)),t.buffers.color.setClear(yo.r,yo.g,yo.b,y,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,R(a,o)},render:p,addToRenderList:S,dispose:E}}function fx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(U,G,I,V,K){let ne=!1;const w=u(U,V,I,G);r!==w&&(r=w,c(r.object)),ne=g(U,V,I,K),ne&&x(U,V,I,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,E(U,G,I,V),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function d(U){return n.deleteVertexArray(U)}function u(U,G,I,V){const K=V.wireframe===!0;let ne=i[G.id];ne===void 0&&(ne={},i[G.id]=ne);const w=U.isInstancedMesh===!0?U.id:0;let k=ne[w];k===void 0&&(k={},ne[w]=k);let L=k[I.id];L===void 0&&(L={},k[I.id]=L);let q=L[K];return q===void 0&&(q=h(l()),L[K]=q),q}function h(U){const G=[],I=[],V=[];for(let K=0;K<t;K++)G[K]=0,I[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:I,attributeDivisors:V,object:U,attributes:{},index:null}}function g(U,G,I,V){const K=r.attributes,ne=G.attributes;let w=0;const k=I.getAttributes();for(const L in k)if(k[L].location>=0){const J=K[L];let re=ne[L];if(re===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(re=U.instanceColor)),J===void 0||J.attribute!==re||re&&J.data!==re.data)return!0;w++}return r.attributesNum!==w||r.index!==V}function x(U,G,I,V){const K={},ne=G.attributes;let w=0;const k=I.getAttributes();for(const L in k)if(k[L].location>=0){let J=ne[L];J===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(J=U.instanceColor));const re={};re.attribute=J,J&&J.data&&(re.data=J.data),K[L]=re,w++}r.attributes=K,r.attributesNum=w,r.index=V}function f(){const U=r.newAttributes;for(let G=0,I=U.length;G<I;G++)U[G]=0}function m(U){p(U,0)}function p(U,G){const I=r.newAttributes,V=r.enabledAttributes,K=r.attributeDivisors;I[U]=1,V[U]===0&&(n.enableVertexAttribArray(U),V[U]=1),K[U]!==G&&(n.vertexAttribDivisor(U,G),K[U]=G)}function S(){const U=r.newAttributes,G=r.enabledAttributes;for(let I=0,V=G.length;I<V;I++)G[I]!==U[I]&&(n.disableVertexAttribArray(I),G[I]=0)}function R(U,G,I,V,K,ne,w){w===!0?n.vertexAttribIPointer(U,G,I,K,ne):n.vertexAttribPointer(U,G,I,V,K,ne)}function E(U,G,I,V){f();const K=V.attributes,ne=I.getAttributes(),w=G.defaultAttributeValues;for(const k in ne){const L=ne[k];if(L.location>=0){let q=K[k];if(q===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(q=U.instanceColor)),q!==void 0){const J=q.normalized,re=q.itemSize,Ae=e.get(q);if(Ae===void 0)continue;const H=Ae.buffer,Q=Ae.type,ce=Ae.bytesPerElement,fe=Q===n.INT||Q===n.UNSIGNED_INT||q.gpuType===Pd;if(q.isInterleavedBufferAttribute){const se=q.data,Fe=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Qe=q.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ue=0;ue<L.locationSize;ue++)p(L.location+ue,se.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ue=0;ue<L.locationSize;ue++)m(L.location+ue);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ue=0;ue<L.locationSize;ue++)R(L.location+ue,re/L.locationSize,Q,J,Fe*ce,(Qe+re/L.locationSize*ue)*ce,fe)}else{if(q.isInstancedBufferAttribute){for(let se=0;se<L.locationSize;se++)p(L.location+se,q.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let se=0;se<L.locationSize;se++)m(L.location+se);n.bindBuffer(n.ARRAY_BUFFER,H);for(let se=0;se<L.locationSize;se++)R(L.location+se,re/L.locationSize,Q,J,re*ce,re/L.locationSize*se*ce,fe)}}else if(w!==void 0){const J=w[k];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(L.location,J);break;case 3:n.vertexAttrib3fv(L.location,J);break;case 4:n.vertexAttrib4fv(L.location,J);break;default:n.vertexAttrib1fv(L.location,J)}}}}S()}function A(){O();for(const U in i){const G=i[U];for(const I in G){const V=G[I];for(const K in V){const ne=V[K];for(const w in ne)d(ne[w].object),delete ne[w];delete V[K]}}delete i[U]}}function y(U){if(i[U.id]===void 0)return;const G=i[U.id];for(const I in G){const V=G[I];for(const K in V){const ne=V[K];for(const w in ne)d(ne[w].object),delete ne[w];delete V[K]}}delete i[U.id]}function _(U){for(const G in i){const I=i[G];for(const V in I){const K=I[V];if(K[U.id]===void 0)continue;const ne=K[U.id];for(const w in ne)d(ne[w].object),delete ne[w];delete K[U.id]}}}function b(U){for(const G in i){const I=i[G],V=U.isInstancedMesh===!0?U.id:0,K=I[V];if(K!==void 0){for(const ne in K){const w=K[ne];for(const k in w)d(w[k].object),delete w[k];delete K[ne]}delete I[V],Object.keys(I).length===0&&delete i[G]}}}function O(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:f,enableAttribute:m,disableUnusedAttributes:S}}function px(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let g=0;g<d;g++)h+=c[g];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Ii&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Jn&&_!==ai&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&($e("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:x,maxTextureSize:f,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:E,maxSamples:A,samples:y}}function gx(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Zi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const g=u.length!==0||h||i!==0||s;return s=h,i=u.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,g){const x=u.clippingPlanes,f=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?d(null):c();else{const S=r?0:i,R=S*4;let E=p.clippingState||null;l.value=E,E=d(x,h,R,g);for(let A=0;A!==R;++A)E[A]=t[A];p.clippingState=E,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,g,x){const f=u!==null?u.length:0;let m=null;if(f!==0){if(m=l.value,x!==!0||m===null){const p=g+f*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,E=g;R!==f;++R,E+=4)a.copy(u[R]).applyMatrix4(S,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,m}}const sh=256,_x=3,xx=20,yf=256,bf=16,vx=3,Mx=new B,Sx=new it;class tl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Mx}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,f=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(e.background=l.getClearColor(Sx));const m=new Yd(i,s,d);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=x,e.background=f,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sh,od(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ys?this._setSize(e.image.length===0?sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=el(e,!1,!1),i=Math.log2(e)-_x;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=el(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yx(),this._integrationMaterial=bx());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bf);for(let a=0;a<=i;a++){const o=tl.lodToRoughness(a,i);if(a>i-vx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ex());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function yx(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bx(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ex(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){const g=h.mapping;if(g===No||g===Fo)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const f=new qd(x.height);return f.fromEquirectangularTexture(n,h),e.set(h,f),h.addEventListener("dispose",c),o(f.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const g=h.mapping,x=g===No||g===Fo,f=g===Ms||g===Ys;if(x||f){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new tl(n)),m=x?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const S=h.image;return x&&S&&S.height>0||f&&S&&l(S)?(i===null&&(i=new tl(n)),m=x?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,g){return g===No?h.mapping=Ms:g===Fo&&(h.mapping=Ys),h}function l(h){let g=0;const x=6;for(let f=0;f<x;f++)h[f]!==void 0&&g++;return g===x}function c(h){const g=h.target;g.removeEventListener("dispose",c);const x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(h){const g=h.target;g.removeEventListener("dispose",d);const x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Tx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&es("WebGLRenderer: "+i+" extension not supported."),s}}}function Ax(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);const f=r.get(x);f&&(e.remove(f),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,f){return s[f.id]!==void 0||(f.addEventListener("dispose",o),s[f.id]=new WeakRef(f),a.register(f,f.id,f),t.memory.geometries++),f}function d(x){const f=x.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function u(x){const f=x.index,m=x.attributes.position;let p=0;if(m===void 0)return;const S=f!==null?f.count:m.count-1,R=m.count>=65535?hf:uf,E=new R(Math.ceil(S/3)*6,1),A=E.array;if(f!==null){const _=f.array;p=f.version;for(let b=0,O=0;b<S;b+=3){const C=_[b+0],U=_[b+1],G=_[b+2];A[O++]=C,A[O++]=U,A[O++]=U,A[O++]=G,A[O++]=G,A[O++]=C}}else{p=m.version;for(let _=0,b=0;_<S;_+=3){const O=_+0,C=_+1,U=_+2;A[b++]=O,A[b++]=C,A[b++]=C,A[b++]=U,A[b++]=U,A[b++]=O}}E.version=p;const y=r.get(x);y&&e.remove(y),r.set(x,E)}function h(x){const f=r.get(x);if(f){const m=x.index;m!==null&&f.version<m.version&&u(x)}else u(x);return r.get(x)}function g(){for(const x in s){const f=s[x].deref();f!==void 0&&l(f)}}return{get:c,update:d,getWireframeAttribute:h,dispose:g}}function Rx(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*a),t.update(h,i,1)}function c(u,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,u*a,g),t.update(h,i,g))}function d(u,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,g);let f=0;for(let m=0;m<g;m++)f+=h[m];t.update(f,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Cx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Px(n,e,t){const i=new WeakMap,s=new kt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let O=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",O)};h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let R=0;g===!0&&(R=1),x===!0&&(R=2),f===!0&&(R=3);let E=o.attributes.position.count*R,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*A*4*u),_=new cf(y,E,A,u);_.type=ai,_.needsUpdate=!0;const b=R*4;for(let C=0;C<u;C++){const U=m[C],G=p[C],I=S[C],V=E*A*4*C;for(let K=0;K<U.count;K++){const ne=K*b;g===!0&&(s.fromBufferAttribute(U,K),y[V+ne+0]=s.x,y[V+ne+1]=s.y,y[V+ne+2]=s.z,y[V+ne+3]=0),x===!0&&(s.fromBufferAttribute(G,K),y[V+ne+4]=s.x,y[V+ne+5]=s.y,y[V+ne+6]=s.z,y[V+ne+7]=0),f===!0&&(s.fromBufferAttribute(I,K),y[V+ne+8]=s.x,y[V+ne+9]=s.y,y[V+ne+10]=s.z,y[V+ne+11]=I.itemSize===4?s.w:1)}}h={count:u,texture:_,size:new He(E,A)},i.set(o,h),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Lx(n,e,t,i,s){let r=new WeakMap;function a(c){const d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const Dx={[Wh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Cd]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function Ix(n,e,t,i,s,r){const a=new Fi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new oi;d.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new qt([0,2,0,0,2,0],2));const u=new u0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Te(d,u),g=new Xd(-1,1,1,-1,0,1);let x=null,f=null,m=!1,p,S=null,R=[],E=!1,A=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let b=0;b<R.length;b++){const O=R[b];O.setSize&&O.setSize(y,_)}},this.setEffects=function(y){R=y,E=R.length>0&&R[0].isRenderPass===!0;const _=a.width,b=a.height;R.length>0&&o===null&&(o=new Fi(_,b,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),l=new Fi(_,b,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));const O=s===!0&&R.some(C=>C.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new Nr(_,b),r===!0&&(c.format=Qi,c.type=Ur)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let C=0;C<R.length;C++){const U=R[C];U.setSize&&U.setSize(_,b),O&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,_){if(m||y.toneMapping===ts&&R.length===0)return!1;if(S=_,_!==null){const b=_.width,O=_.height;(a.width!==b||a.height!==O)&&this.setSize(b,O)}return E===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=ts,!0},this.hasRenderPass=function(){return E},this.end=function(y){y.toneMapping=p,m=!0;const _=performance.now(),b=(_-A)/1e3;A=_;let O=a,C=o;for(let U=0;U<R.length;U++){const G=R[U];G.enabled!==!1&&(G.render(y,C,O,b),G.needsSwap!==!1&&(O=C,C=C===o?l:o))}if(x!==y.outputColorSpace||f!==y.toneMapping){x=y.outputColorSpace,f=y.toneMapping,u.defines={},ut.getTransfer(x)===_t&&(u.defines.SRGB_TRANSFER="");const U=Dx[f];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=O.texture,y.setRenderTarget(S),y.render(h,g),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const Ef=new _n,wf=new Nr(1,1),Tf=new pf(1),Af=new cf,Rf=new Hm,Cf=new ff,rh=[],ah=[],oh=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function Xr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pl(n,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ux(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function Fx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function Ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function zx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;ch.set(i),n.uniformMatrix2fv(this.addr,!1,ch),cn(t,i)}}function kx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;lh.set(i),n.uniformMatrix3fv(this.addr,!1,lh),cn(t,i)}}function Bx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;oh.set(i),n.uniformMatrix4fv(this.addr,!1,oh),cn(t,i)}}function Hx(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function Vx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function Wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function Xx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function qx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function $x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function ml(n){return n.version===0&&(n.compareFunction=of,n.needsUpdate=!0),n}function Kx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ml(wf):r=Ef,t.setTexture2D(e||r,s)}function Zx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rf,s)}function Jx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ml(Tf):r=Cf,t.setTextureCube(e||r,s)}function Qx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Af,s)}function jx(n){switch(n){case 5126:return Ux;case 35664:return Nx;case 35665:return Fx;case 35666:return Ox;case 35674:return zx;case 35675:return kx;case 35676:return Bx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return Yx;case 36295:return qx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Qx}}function e1(n,e){n.uniform1fv(this.addr,e)}function t1(n,e){const t=Xr(e,this.size,2);n.uniform2fv(this.addr,t)}function n1(n,e){const t=Xr(e,this.size,3);n.uniform3fv(this.addr,t)}function i1(n,e){const t=Xr(e,this.size,4);n.uniform4fv(this.addr,t)}function s1(n,e){const t=Xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function r1(n,e){const t=Xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function a1(n,e){const t=Xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function o1(n,e){n.uniform1iv(this.addr,e)}function l1(n,e){n.uniform2iv(this.addr,e)}function c1(n,e){n.uniform3iv(this.addr,e)}function d1(n,e){n.uniform4iv(this.addr,e)}function u1(n,e){n.uniform1uiv(this.addr,e)}function h1(n,e){n.uniform2uiv(this.addr,e)}function f1(n,e){n.uniform3uiv(this.addr,e)}function p1(n,e){n.uniform4uiv(this.addr,e)}function m1(n,e,t){const i=this.cache,s=e.length,r=pl(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ml(wf):a=Ef;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function g1(n,e,t){const i=this.cache,s=e.length,r=pl(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rf,r[a])}function _1(n,e,t){const i=this.cache,s=e.length,r=pl(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ml(Tf):a=Cf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function x1(n,e,t){const i=this.cache,s=e.length,r=pl(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Af,r[a])}function v1(n){switch(n){case 5126:return e1;case 35664:return t1;case 35665:return n1;case 35666:return i1;case 35674:return s1;case 35675:return r1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return d1;case 5125:return u1;case 36294:return h1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return x1}}class M1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jx(t.type)}}class S1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v1(t.type)}}class y1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const ic=/(\w+)(\])?(\[|\.)?/g;function dh(n,e){n.seq.push(e),n.map[e.id]=e}function b1(n,e,t){const i=n.name,s=i.length;for(ic.lastIndex=0;;){const r=ic.exec(i),a=ic.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dh(t,c===void 0?new M1(o,n,e):new S1(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new y1(o),dh(t,u)),t=u}}}class Go{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);b1(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function uh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const E1=37297;let w1=0;function T1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const hh=new Je;function A1(n){ut._getMatrix(hh,ut.workingColorSpace,n);const e=`mat3( ${hh.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case jo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+T1(n.getShaderSource(e),o)}else return r}function R1(n,e){const t=A1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const C1={[Wh]:"Linear",[Xh]:"Reinhard",[Yh]:"Cineon",[Cd]:"ACESFilmic",[$h]:"AgX",[Kh]:"Neutral",[qh]:"Custom"};function P1(n,e){const t=C1[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bo=new B;function L1(){ut.getLuminanceCoefficients(bo);const n=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function I1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function U1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function pa(n){return n!==""}function ph(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const N1=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(n){return n.replace(N1,F1)}function F1(n,e){const t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}const O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(n){return n.replace(O1,z1)}function z1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const k1={[_a]:"SHADOWMAP_TYPE_PCF",[fa]:"SHADOWMAP_TYPE_VSM"};function B1(n){return k1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const H1={[Ys]:"ENVMAP_MODE_REFRACTION"};function G1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const V1={[Rd]:"ENVMAP_BLENDING_MULTIPLY",[gm]:"ENVMAP_BLENDING_MIX",[_m]:"ENVMAP_BLENDING_ADD"};function W1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":V1[n.combine]||"ENVMAP_BLENDING_NONE"}function X1(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=B1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=G1(t),u=W1(t),h=D1(t),g=I1(r),x=s.createProgram();let f,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),m.length>0&&(m+=`
`)):(f=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),m=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?nt.tonemapping_pars_fragment:"",t.toneMapping!==ts?P1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,R1("linearToOutputTexel",t.outputColorSpace),L1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),a=cd(a),a=ph(a,t),a=mh(a,t),o=cd(o),o=ph(o,t),o=mh(o,t),a=gh(a),o=gh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,f=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=p+f+a,R=p+m+o,E=uh(s,s.VERTEX_SHADER,S),A=uh(s,s.FRAGMENT_SHADER,R);s.attachShader(x,E),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(C){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(A)||"",V=U.trim(),K=G.trim(),ne=I.trim();let w=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(w=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,A);else{const L=fh(s,E,"vertex"),q=fh(s,A,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+L+`
`+q)}else V!==""?$e("WebGLProgram: Program Info Log:",V):(K===""||ne==="")&&(k=!1);k&&(C.diagnostics={runnable:w,programLog:V,vertexShader:{log:K,prefix:f},fragmentShader:{log:ne,prefix:m}})}s.deleteShader(E),s.deleteShader(A),_=new Go(s,x),b=U1(s,x)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,E1)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}let Y1=0;class q1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new $1(e),t.set(e,i)),i}}class $1{constructor(e){this.id=Y1++,this.code=e,this.usedTimes=0}}function K1(n){return n===qs||n===Ko||n===Zo}function Z1(n,e,t,i,s,r){const a=new zd,o=new q1,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,b,O,C,U,G){const I=C.fog,V=U.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,w=e.get(_.envMap||K,ne),k=h[_.type];let L=i.precision;_.precision!==null&&(L=i.getMaxPrecision(_.precision),L!==_.precision&&$e("WebGLProgram.getParameters:",_.precision,"not supported, using",L,"instead."));const q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,J=q!==void 0?q.length:0;let re=0;V.morphAttributes.position!==void 0&&(re=1),V.morphAttributes.normal!==void 0&&(re=2),V.morphAttributes.color!==void 0&&(re=3);let Ae,H,Q,ce;if(k){const ye=Ci[k];Ae=ye.vertexShader,H=ye.fragmentShader}else{Ae=_.vertexShader,H=_.fragmentShader;const ye=o.getVertexShaderStage(_),tt=o.getFragmentShaderStage(_);o.update(_,ye,tt),Q=ye.id,ce=tt.id}const fe=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),Fe=U.isInstancedMesh===!0,Qe=U.isBatchedMesh===!0,ue=!!_.map,Oe=!!_.matcap,st=!!w,Be=st&&w.isPMREMTexture===!0,Lt=!!_.aoMap,ct=!!_.lightMap,Qt=!!_.bumpMap&&_.wireframe===!1,Dt=!!_.normalMap,li=!!_.displacementMap,fn=!!_.emissiveMap,Xn=!!_.metalnessMap,ei=!!_.roughnessMap,ti=_.anisotropy>0,z=_.clearcoat>0,ni=_.diffuseRoughness>0,It=_.dispersion>0,Ut=_.retroreflectivity>0,ge=_.iridescence>0,jt=_.sheen>0,Ge=_.transmission>0,qe=ti&&!!_.anisotropyMap,T=z&&!!_.clearcoatMap,v=z&&!!_.clearcoatNormalMap,W=z&&!!_.clearcoatRoughnessMap,ae=ni&&!!_.diffuseRoughnessMap,ie=ge&&!!_.iridescenceMap,pe=ge&&!!_.iridescenceThicknessMap,_e=jt&&!!_.sheenColorMap,ee=jt&&!!_.sheenRoughnessMap,te=!!_.specularMap,me=!!_.specularColorMap,Re=!!_.specularIntensityMap,P=Ge&&!!_.transmissionMap,j=Ge&&!!_.thicknessMap,oe=!!_.gradientMap,he=!!_.alphaMap,Me=_.alphaTest>0,Se=!!_.alphaHash,Ve=!!_.extensions;let le=ts;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(le=n.toneMapping);const je=Be?w.isCompressedCubeTexture?w.image[0].mipmaps:w.mipmaps:null,Ue={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:Ae,fragmentShader:H,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:L,batching:Qe,batchingColor:Qe&&U._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&U.instanceColor!==null,instancingMorph:Fe&&U.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ue,matcap:Oe,envMap:st,envMapMode:st&&w.mapping,envMapPMREM:Be,envMapMaxLod:Be?je.length-1:null,envMapSize:Be?je[0].width:null,aoMap:Lt,lightMap:ct,bumpMap:Qt,normalMap:Dt,displacementMap:li,emissiveMap:fn,normalMapObjectSpace:Dt&&_.normalMapType===Mm,normalMapTangentSpace:Dt&&_.normalMapType===Jo,packedNormalMap:Dt&&_.normalMapType===Jo&&K1(_.normalMap.format),metalnessMap:Xn,roughnessMap:ei,anisotropy:ti,anisotropyMap:qe,clearcoat:z,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:ni,diffuseRoughnessMap:ae,dispersion:It,retroreflection:Ut,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:jt,sheenColorMap:_e,sheenRoughnessMap:ee,specularMap:te,specularColorMap:me,specularIntensityMap:Re,transmission:Ge,transmissionMap:P,thicknessMap:j,gradientMap:oe,opaque:_.transparent===!1&&_.blending===xa&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:Se,combine:_.combine,mapUv:ue&&g(_.map.channel),aoMapUv:Lt&&g(_.aoMap.channel),lightMapUv:ct&&g(_.lightMap.channel),bumpMapUv:Qt&&g(_.bumpMap.channel),normalMapUv:Dt&&g(_.normalMap.channel),displacementMapUv:li&&g(_.displacementMap.channel),emissiveMapUv:fn&&g(_.emissiveMap.channel),metalnessMapUv:Xn&&g(_.metalnessMap.channel),roughnessMapUv:ei&&g(_.roughnessMap.channel),anisotropyMapUv:qe&&g(_.anisotropyMap.channel),clearcoatMapUv:T&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&g(_.sheenRoughnessMap.channel),specularMapUv:te&&g(_.specularMap.channel),specularColorMapUv:me&&g(_.specularColorMap.channel),specularIntensityMapUv:Re&&g(_.specularIntensityMap.channel),transmissionMapUv:P&&g(_.transmissionMap.channel),thicknessMapUv:j&&g(_.thicknessMap.channel),alphaMapUv:he&&g(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Dt||ti),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(ue||he),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&Dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:ue&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:fn&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===En,flipSided:_.side===Gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function f(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const O in _.defines)b.push(O),b.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){const b=h[_.type];let O;if(b){const C=Ci[b];O=l0.clone(C.uniforms)}else O=_.uniforms;return O}function R(_,b){let O=d.get(b);return O!==void 0?++O.usedTimes:(O=new X1(n,b,_,s),c.push(O),d.set(b,O)),O}function E(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:S,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:y}}function J1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Q1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,x,f,m,p){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:g,material:x,materialVariant:a(h),groupOrder:f,renderOrder:h.renderOrder,z:m,group:p},n[e]=S):(S.id=h.id,S.object=h,S.geometry=g,S.material=x,S.materialVariant=a(h),S.groupOrder=f,S.renderOrder=h.renderOrder,S.z=m,S.group=p),e++,S}function l(h,g,x,f,m,p,S){S.reversedDepth===!0&&(m=-m);const R=o(h,g,x,f,m,p);x.transmission>0?i.push(R):x.transparent===!0?s.push(R):t.push(R)}function c(h,g,x,f,m,p){const S=o(h,g,x,f,m,p);x.transmission>0?i.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function d(h,g){t.length>1&&t.sort(h||Q1),i.length>1&&i.sort(g||xh),s.length>1&&s.sort(g||xh)}function u(){for(let h=e,g=n.length;h<g;h++){const x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function j1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new vh,n.set(i,[a])):s>=r.length?(a=new vh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ev(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new it};break;case"SpotLight":t={position:new B,direction:new B,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function tv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let nv=0;function iv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sv(n){const e=new ev,t=tv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Pt,a=new Pt;function o(c){let d=0,u=0,h=0,g=0,x=0,f=0,m=0,p=0,S=0,R=0,E=0,A=0,y=0,_=0,b=0,O=0;c.sort(iv);for(let U=0,G=c.length;U<G;U++){const I=c[U],V=I.color,K=I.intensity,ne=I.distance;let w=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===qs?w=I.shadow.map.texture:w=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=V.r*K,u+=V.g*K,h+=V.b*K;else if(I.isSunLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const L=I.shadow,q=t.get(I);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=w;const J=L.getViewportCount();for(let re=0;re<J;re++)i.sunShadowMatrix[f+re]=L.getMatrix(re),i.sunShadowCascade[f+re]=L._cascadeData[re];f+=J,x++}i.sun[g]=k,g++}else if(I.isDirectionalLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const L=I.shadow,q=t.get(I);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize=L.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=w,i.directionalShadowMatrix[m]=I.shadow.matrix,A++}i.directional[m]=k,m++}else if(I.isSpotLight){const k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(V).multiplyScalar(K),k.distance=ne,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[S]=k;const L=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,L.updateMatrices(I),I.castShadow&&O++),i.spotLightMatrix[S]=L.matrix,I.castShadow){const q=t.get(I);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize=L.mapSize,i.spotShadow[S]=q,i.spotShadowMap[S]=w,_++}S++}else if(I.isRectAreaLight){const k=e.get(I);k.color.copy(V).multiplyScalar(K),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[R]=k,R++}else if(I.isPointLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){const L=I.shadow,q=t.get(I);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize=L.mapSize,q.shadowCameraNear=L.camera.near,q.shadowCameraFar=L.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=w,i.pointShadowMatrix[p]=I.shadow.matrix,y++}i.point[p]=k,p++}else if(I.isHemisphereLight){const k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(K),k.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[E]=k,E++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const C=i.hash;(C.sunLength!==g||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==S||C.rectAreaLength!==R||C.hemiLength!==E||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==b)&&(i.sun.length=g,i.directional.length=m,i.spot.length=S,i.rectArea.length=R,i.point.length=p,i.hemi.length=E,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=f,i.sunShadowCascade.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-O,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=O,C.sunLength=g,C.directionalLength=m,C.pointLength=p,C.spotLength=S,C.rectAreaLength=R,C.hemiLength=E,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=b,i.version=nv++)}function l(c,d){let u=0,h=0,g=0,x=0,f=0,m=0;const p=d.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){const E=c[S];if(E.isSunLight){const A=i.sun[u];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(p),u++}else if(E.isDirectionalLight){const A=i.directional[h];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(E.isSpotLight){const A=i.spot[x];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),x++}else if(E.isRectAreaLight){const A=i.rectArea[f];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),f++}else if(E.isPointLight){const A=i.point[g];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(p),g++}else if(E.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Mh(n){const e=new sv(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rv(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Mh(n),e.set(s,[o])):r>=a.length?(o=new Mh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],cv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Sh=new Pt,ia=new B,sc=new B;function dv(n,e,t){let i=new Ra;const s=new He,r=new He,a=new kt,o=new h0,l=new f0,c={},d=t.maxTextureSize,u={[Xs]:Gn,[Gn]:Xs,[En]:En},h=new $s({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:av,fragmentShader:ov}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const x=new oi;x.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const f=new Te(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let p=this.type;this.render=function(y,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Jp&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);const O=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Tr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const I=p!==this.type;I&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(K=>K.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,K=y.length;V<K;V++){const ne=y[V],w=ne.shadow;if(w===void 0){$e("WebGLShadowMap:",ne,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;s.copy(w.mapSize);const k=w.getFrameExtents();s.multiply(k),r.copy(w.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/k.x),s.x=r.x*k.x,w.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/k.y),s.y=r.y*k.y,w.mapSize.y=r.y));const L=n.state.buffers.depth.getReversed();if(w.camera._reversedDepth=L,w.map===null||I===!0){if(w.map!==null&&(w.map.depthTexture!==null&&(w.map.depthTexture.dispose(),w.map.depthTexture=null),w.map.dispose()),this.type===fa){if(ne.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}w.map=new Fi(s.x,s.y,{format:qs,type:Bi,minFilter:wn,magFilter:wn,generateMipmaps:!1}),w.map.texture.name=ne.name+".shadowMap",w.map.depthTexture=new Nr(s.x,s.y,ai),w.map.depthTexture.name=ne.name+".shadowMapDepth",w.map.depthTexture.format=is,w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=Tt,w.map.depthTexture.magFilter=Tt}else ne.isPointLight?(w.map=new qd(s.x),w.map.depthTexture=new pf(s.x,ki)):(w.map=new Fi(s.x,s.y),w.map.depthTexture=new Nr(s.x,s.y,ki)),w.map.depthTexture.name=ne.name+".shadowMap",w.map.depthTexture.format=is,this.type===_a?(w.map.depthTexture.compareFunction=L?af:rf,w.map.depthTexture.minFilter=wn,w.map.depthTexture.magFilter=wn):(w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=Tt,w.map.depthTexture.magFilter=Tt);w.camera.updateProjectionMatrix()}w.map.isWebGLCubeRenderTarget!==!0&&(w.map.width!==s.x||w.map.height!==s.y)&&w.map.setSize(s.x,s.y);const q=w.map.isWebGLCubeRenderTarget?6:w.getViewportCount();ne.isPointLight!==!0&&w.updateMatrices(ne,b);const J=(w.camera.layers.mask&4294967294)!==0?w.camera.layers:b.layers;for(let re=0;re<q;re++){const Ae=w.getCamera(re);if(ne.isPointLight){const H=w.camera,Q=w.matrix,ce=ne.distance||H.far;ce!==H.far&&(H.far=ce,H.updateProjectionMatrix()),ia.setFromMatrixPosition(ne.matrixWorld),H.position.copy(ia),sc.copy(H.position),sc.add(lv[re]),H.up.copy(cv[re]),H.lookAt(sc),H.updateMatrixWorld(),Q.makeTranslation(-ia.x,-ia.y,-ia.z),Sh.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),w._frustum.setFromProjectionMatrix(Sh,H.coordinateSystem,H.reversedDepth)}if(w.map.isWebGLCubeRenderTarget)n.setRenderTarget(w.map,re),n.clear();else{re===0&&(n.setRenderTarget(w.map),n.clear());const H=w.getViewport(re);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),G.viewport(a)}i=w.getFrustum(re),E(_,b,Ae,ne,J,this.type)}w.isPointLightShadow!==!0&&this.type===fa&&S(w,b),w.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(O,C,U)};function S(y,_){const b=e.update(f);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new Fi(s.x,s.y,{format:qs,type:Bi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,f,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(_,null,b,g,f,null)}function R(y,_,b,O){let C=null;const U=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const G=C.uuid,I=_.uuid;let V=c[G];V===void 0&&(V={},c[G]=V);let K=V[I];K===void 0&&(K=C.clone(),V[I]=K,_.addEventListener("dispose",A)),C=K}if(C.visible=_.visible,C.wireframe=_.wireframe,O===fa?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const G=n.properties.get(C);G.light=b}return C}function E(y,_,b,O,C,U){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===fa)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const V=e.update(y),K=y.material;if(Array.isArray(K)){const ne=V.groups;for(let w=0,k=ne.length;w<k;w++){const L=ne[w],q=K[L.materialIndex];if(q&&q.visible){const J=R(y,q,O,U);y.onBeforeShadow(n,y,_,b,V,J,L),n.renderBufferDirect(b,null,V,J,y,L),y.onAfterShadow(n,y,_,b,V,J,L)}}}else if(K.visible){const ne=R(y,K,O,U);y.onBeforeShadow(n,y,_,b,V,ne,null),n.renderBufferDirect(b,null,V,ne,y,null),y.onAfterShadow(n,y,_,b,V,ne,null)}}const I=y.children;for(let V=0,K=I.length;V<K;V++)E(I[V],_,b,O,C,U)}function A(y){y.target.removeEventListener("dispose",A);for(const b in c){const O=c[b],C=y.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function uv(n,e){function t(){let P=!1;const j=new kt;let oe=null;const he=new kt(0,0,0,0);return{setMask:function(Me){oe!==Me&&!P&&(n.colorMask(Me,Me,Me,Me),oe=Me)},setLocked:function(Me){P=Me},setClear:function(Me,Se,Ve,le,je){je===!0&&(Me*=le,Se*=le,Ve*=le),j.set(Me,Se,Ve,le),he.equals(j)===!1&&(n.clearColor(Me,Se,Ve,le),he.copy(j))},reset:function(){P=!1,oe=null,he.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,oe=null,he=null,Me=null;return{setReversed:function(Se){if(j!==Se){const Ve=e.get("EXT_clip_control");Se?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),j=Se;const le=Me;Me=null,this.setClear(le)}},getReversed:function(){return j},setTest:function(Se){Se?se(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(Se){oe!==Se&&!P&&(n.depthMask(Se),oe=Se)},setFunc:function(Se){if(j&&(Se=Lm[Se]),he!==Se){switch(Se){case yc:n.depthFunc(n.NEVER);break;case bc:n.depthFunc(n.ALWAYS);break;case Ec:n.depthFunc(n.LESS);break;case ba:n.depthFunc(n.LEQUAL);break;case wc:n.depthFunc(n.EQUAL);break;case Tc:n.depthFunc(n.GEQUAL);break;case Ac:n.depthFunc(n.GREATER);break;case Rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Se}},setLocked:function(Se){P=Se},setClear:function(Se){Me!==Se&&(Me=Se,j&&(Se=1-Se),n.clearDepth(Se))},reset:function(){P=!1,oe=null,he=null,Me=null,j=!1}}}function s(){let P=!1,j=null,oe=null,he=null,Me=null,Se=null,Ve=null,le=null,je=null;return{setTest:function(Ue){P||(Ue?se(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Ue){j!==Ue&&!P&&(n.stencilMask(Ue),j=Ue)},setFunc:function(Ue,ye,tt){(oe!==Ue||he!==ye||Me!==tt)&&(n.stencilFunc(Ue,ye,tt),oe=Ue,he=ye,Me=tt)},setOp:function(Ue,ye,tt){(Se!==Ue||Ve!==ye||le!==tt)&&(n.stencilOp(Ue,ye,tt),Se=Ue,Ve=ye,le=tt)},setLocked:function(Ue){P=Ue},setClear:function(Ue){je!==Ue&&(n.clearStencil(Ue),je=Ue)},reset:function(){P=!1,j=null,oe=null,he=null,Me=null,Se=null,Ve=null,le=null,je=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let d={},u={},h={},g=new WeakMap,x=[],f=null,m=!1,p=null,S=null,R=null,E=null,A=null,y=null,_=null,b=new it(0,0,0),O=0,C=!1,U=null,G=null,I=null,V=null,K=null;const ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let w=!1,k=0;const L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(L)[1]),w=k>=1):L.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),w=k>=2);let q=null,J={};const re=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),H=new kt().fromArray(re),Q=new kt().fromArray(Ae);function ce(P,j,oe,he){const Me=new Uint8Array(4),Se=n.createTexture();n.bindTexture(P,Se),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<oe;Ve++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(j+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Se}const fe={};fe[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(ba),Dt(!1),li(Mu),se(n.CULL_FACE),ct(Tr);function se(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Fe(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function Qe(P,j){return P===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[P]===j?!1:(n.bindFramebuffer(P,j),h[P]=j,!0)}function ue(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),h[P]||null}function Oe(P,j){let oe=x,he=!1;if(P){oe=g.get(j),oe===void 0&&(oe=[],g.set(j,oe));const Me=P.textures;if(oe.length!==Me.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ve=Me.length;Se<Ve;Se++)oe[Se]=n.COLOR_ATTACHMENT0+Se;oe.length=Me.length,he=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,he=!0);he&&n.drawBuffers(oe)}function st(P){return f!==P?(n.useProgram(P),f=P,!0):!1}const Be={[xr]:n.FUNC_ADD,[jp]:n.FUNC_SUBTRACT,[em]:n.FUNC_REVERSE_SUBTRACT};Be[tm]=n.MIN,Be[nm]=n.MAX;const Lt={[im]:n.ZERO,[sm]:n.ONE,[rm]:n.SRC_COLOR,[Gh]:n.SRC_ALPHA,[um]:n.SRC_ALPHA_SATURATE,[cm]:n.DST_COLOR,[om]:n.DST_ALPHA,[am]:n.ONE_MINUS_SRC_COLOR,[Vh]:n.ONE_MINUS_SRC_ALPHA,[dm]:n.ONE_MINUS_DST_COLOR,[lm]:n.ONE_MINUS_DST_ALPHA,[hm]:n.CONSTANT_COLOR,[fm]:n.ONE_MINUS_CONSTANT_COLOR,[pm]:n.CONSTANT_ALPHA,[mm]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(P,j,oe,he,Me,Se,Ve,le,je,Ue){if(P===Tr){m===!0&&(Fe(n.BLEND),m=!1);return}if(m===!1&&(se(n.BLEND),m=!0),P!==Qp){if(P!==p||Ue!==C){if((S!==xr||A!==xr)&&(n.blendEquation(n.FUNC_ADD),S=xr,A=xr),Ue)switch(P){case xa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sc:n.blendFunc(n.ONE,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ft("WebGLState: Invalid blending: ",P);break}else switch(P){case xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Su:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",P);break}R=null,E=null,y=null,_=null,b.set(0,0,0),O=0,p=P,C=Ue}return}Me=Me||j,Se=Se||oe,Ve=Ve||he,(j!==S||Me!==A)&&(n.blendEquationSeparate(Be[j],Be[Me]),S=j,A=Me),(oe!==R||he!==E||Se!==y||Ve!==_)&&(n.blendFuncSeparate(Lt[oe],Lt[he],Lt[Se],Lt[Ve]),R=oe,E=he,y=Se,_=Ve),(le.equals(b)===!1||je!==O)&&(n.blendColor(le.r,le.g,le.b,je),b.copy(le),O=je),p=P,C=!1}function Qt(P,j){P.side===En?Fe(n.CULL_FACE):se(n.CULL_FACE);let oe=P.side===Gn;j&&(oe=!oe),Dt(oe),P.blending===xa&&P.transparent===!1?ct(Tr):ct(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const he=P.stencilWrite;o.setTest(he),he&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Xn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(P){U!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),U=P)}function li(P){P!==Kp?(se(n.CULL_FACE),P!==G&&(P===Mu?n.cullFace(n.BACK):P===Zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),G=P}function fn(P){P!==I&&(w&&n.lineWidth(P),I=P)}function Xn(P,j,oe){P?(se(n.POLYGON_OFFSET_FILL),(V!==j||K!==oe)&&(V=j,K=oe,a.getReversed()&&(j=-j,oe=-oe),n.polygonOffset(j,oe))):Fe(n.POLYGON_OFFSET_FILL)}function ei(P){P?se(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function ti(P){P===void 0&&(P=n.TEXTURE0+ne-1),q!==P&&(n.activeTexture(P),q=P)}function z(P,j,oe){oe===void 0&&(q===null?oe=n.TEXTURE0+ne-1:oe=q);let he=J[oe];he===void 0&&(he={type:void 0,texture:void 0},J[oe]=he),(he.type!==P||he.texture!==j)&&(q!==oe&&(n.activeTexture(oe),q=oe),n.bindTexture(P,j||fe[P]),he.type=P,he.texture=j)}function ni(){const P=J[q];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function It(){try{n.compressedTexImage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function Ut(){try{n.compressedTexImage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function ge(){try{n.texSubImage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function jt(){try{n.texSubImage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function T(){try{n.texStorage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function v(){try{n.texStorage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function W(){try{n.texImage2D(...arguments)}catch(P){ft("WebGLState:",P)}}function ae(){try{n.texImage3D(...arguments)}catch(P){ft("WebGLState:",P)}}function ie(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function pe(P,j){u[P]!==j&&(n.pixelStorei(P,j),u[P]=j)}function _e(P){H.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),H.copy(P))}function ee(P){Q.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Q.copy(P))}function te(P,j){let oe=c.get(j);oe===void 0&&(oe=new WeakMap,c.set(j,oe));let he=oe.get(P);he===void 0&&(he=n.getUniformBlockIndex(j,P.name),n.uniformBlockBinding(j,he,he),oe.set(P,he))}function me(P,j,oe){const Me=c.get(j).get(P);l[Me]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,oe),l[Me]=oe)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},q=null,J={},h={},l={},g=new WeakMap,x=[],f=null,m=!1,p=null,S=null,R=null,E=null,A=null,y=null,_=null,b=new it(0,0,0),O=0,C=!1,U=null,G=null,I=null,V=null,K=null,H.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Fe,bindFramebuffer:Qe,getBoundFramebuffer:ue,drawBuffers:Oe,useProgram:st,setBlending:ct,setMaterial:Qt,setFlipSided:Dt,setCullFace:li,setLineWidth:fn,setPolygonOffset:Xn,setScissorTest:ei,activeTexture:ti,bindTexture:z,unbindTexture:ni,compressedTexImage2D:It,compressedTexImage3D:Ut,texImage2D:W,texImage3D:ae,pixelStorei:pe,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:me,texStorage2D:T,texStorage3D:v,texSubImage2D:ge,texSubImage3D:jt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:qe,scissor:_e,viewport:ee,reset:Re}}function hv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,d=new WeakMap,u=new Set;let h;const g=new WeakMap,x=new Set,f=new FinalizationRegistry(T=>x.delete(T));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return m?new OffscreenCanvas(T,v):Aa("canvas")}function S(T,v,W){let ae=1;const ie=qe(T);if((ie.width>W||ie.height>W)&&(ae=W/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const pe=Math.floor(ae*ie.width),_e=Math.floor(ae*ie.height);h===void 0&&(h=p(pe,_e));const ee=v?p(pe,_e):h;return ee.width=pe,ee.height=_e,ee.getContext("2d").drawImage(T,0,0,pe,_e),$e("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+_e+")."),ee}else return"data"in T&&$e("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function R(T){return T.type===ai&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function E(T){n.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(T,v,W,ae,ie,pe=!1){if(T!==null){if(n[T]!==void 0)return n[T];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _e;ae&&(_e=e.get("EXT_texture_norm16"),_e||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===n.RED&&(W===n.FLOAT&&(ee=n.R32F),W===n.HALF_FLOAT&&(ee=n.R16F),W===n.UNSIGNED_BYTE&&(ee=n.R8),W===n.UNSIGNED_SHORT&&_e&&(ee=_e.R16_EXT),W===n.SHORT&&_e&&(ee=_e.R16_SNORM_EXT)),v===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.R8UI),W===n.UNSIGNED_SHORT&&(ee=n.R16UI),W===n.UNSIGNED_INT&&(ee=n.R32UI),W===n.BYTE&&(ee=n.R8I),W===n.SHORT&&(ee=n.R16I),W===n.INT&&(ee=n.R32I)),v===n.RG&&(W===n.FLOAT&&(ee=n.RG32F),W===n.HALF_FLOAT&&(ee=n.RG16F),W===n.UNSIGNED_BYTE&&(ee=n.RG8),W===n.UNSIGNED_SHORT&&_e&&(ee=_e.RG16_EXT),W===n.SHORT&&_e&&(ee=_e.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RG8UI),W===n.UNSIGNED_SHORT&&(ee=n.RG16UI),W===n.UNSIGNED_INT&&(ee=n.RG32UI),W===n.BYTE&&(ee=n.RG8I),W===n.SHORT&&(ee=n.RG16I),W===n.INT&&(ee=n.RG32I)),v===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),W===n.UNSIGNED_INT&&(ee=n.RGB32UI),W===n.BYTE&&(ee=n.RGB8I),W===n.SHORT&&(ee=n.RGB16I),W===n.INT&&(ee=n.RGB32I)),v===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),W===n.UNSIGNED_INT&&(ee=n.RGBA32UI),W===n.BYTE&&(ee=n.RGBA8I),W===n.SHORT&&(ee=n.RGBA16I),W===n.INT&&(ee=n.RGBA32I)),v===n.RGB&&(W===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGB16_EXT),W===n.SHORT&&_e&&(ee=_e.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),v===n.RGBA){const te=pe?jo:ut.getTransfer(ie);W===n.FLOAT&&(ee=n.RGBA32F),W===n.HALF_FLOAT&&(ee=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ee=te===_t?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGBA16_EXT),W===n.SHORT&&_e&&(ee=_e.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(T,v){let W;return T?v===null||v===ki||v===Ur?W=n.DEPTH24_STENCIL8:v===ai?W=n.DEPTH32F_STENCIL8:v===wa&&(W=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ki||v===Ur?W=n.DEPTH_COMPONENT24:v===ai?W=n.DEPTH_COMPONENT32F:v===wa&&(W=n.DEPTH_COMPONENT16),W}function b(T,v){return R(T)===!0||T.isFramebufferTexture&&T.minFilter!==Tt&&T.minFilter!==wn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function O(T){const v=new WeakRef(T);i.get(T).__ref=v,x.add(v),f.register(T,v,v)}function C(T){const v=i.get(T).__ref;v!==void 0&&(x.delete(v),f.unregister(v))}function U(T){I(T.target)}function G(T){V(T.target)}function I(T){T.removeEventListener("dispose",U),C(T),ne(T),T.isVideoTexture&&d.delete(T),T.isHTMLTexture&&u.delete(T)}function V(T){T.removeEventListener("dispose",G),C(T),k(T)}function K(){for(const T of x){const v=T.deref();v!==void 0&&(v.isRenderTarget===!0?V(v):I(v))}x.clear(),u.clear()}function ne(T){const v=i.get(T);if(v.__webglInit===void 0)return;const W=T.source,ae=g.get(W);if(ae){const ie=ae[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&w(T),Object.keys(ae).length===0&&g.delete(W)}i.remove(T)}function w(T){const v=i.get(T);n.deleteTexture(v.__webglTexture);const W=T.source,ae=g.get(W);delete ae[v.__cacheKey],a.memory.textures--}function k(T){const v=i.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();const W=T.depthTexture;if(W&&W.renderTarget===T&&I(W),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(v.__webglFramebuffer[ie]))for(let pe=0;pe<v.__webglFramebuffer[ie].length;pe++)n.deleteFramebuffer(v.__webglFramebuffer[ie][pe]);else n.deleteFramebuffer(v.__webglFramebuffer[ie]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ie])}else{if(Array.isArray(v.__webglFramebuffer))for(let ie=0;ie<v.__webglFramebuffer.length;ie++)n.deleteFramebuffer(v.__webglFramebuffer[ie]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ie=0;ie<v.__webglColorRenderbuffer.length;ie++)v.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ie]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const ae=T.textures;for(let ie=0,pe=ae.length;ie<pe;ie++){const _e=i.get(ae[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(ae[ie])}i.remove(T)}let L=0;function q(){L=0}function J(){return L}function re(T){L=T}function Ae(){const T=L;return T>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function H(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Q(T,v){const W=i.get(T);if(T.isVideoTexture&&jt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){const ae=T.image;if(ae===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(W,T,v);return}}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+v)}function ce(T,v){const W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){ct(W,T,v);return}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+v)}function fe(T,v){const W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){ct(W,T,v);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+v)}function se(T,v){const W=i.get(T);if(T.version>0&&W.__version!==T.version){Qt(W,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+v)}const Fe={[Ea]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[Cc]:n.MIRRORED_REPEAT},Qe={[Tt]:n.NEAREST,[Pl]:n.NEAREST_MIPMAP_NEAREST,[bu]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[xm]:n.LINEAR_MIPMAP_NEAREST,[Ir]:n.LINEAR_MIPMAP_LINEAR},ue={[ym]:n.NEVER,[of]:n.ALWAYS,[bm]:n.LESS,[rf]:n.LEQUAL,[Em]:n.EQUAL,[af]:n.GEQUAL,[wm]:n.GREATER,[Tm]:n.NOTEQUAL};function Oe(T,v){let W=v.magFilter,ae=v.minFilter;if(v.type===ai&&v.format!==is&&v.format!==Qi&&e.has("OES_texture_float_linear")===!1&&((W!==Tt||ae!==Tt&&ae!==Pl)&&es("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Tt,ae=ae!==Tt&&ae!==wn&&v.mipmaps.length>0?Pl:Tt),n.texParameteri(T,n.TEXTURE_WRAP_S,Fe[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Fe[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Fe[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Qe[W]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Qe[ae]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tt||v.minFilter!==bu&&v.minFilter!==Ir||v.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function st(T,v){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",U),O(v));const ae=v.source;let ie=g.get(ae);ie===void 0&&(ie={},g.set(ae,ie));const pe=H(v);if(pe!==T.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[pe].usedTimes++;const _e=ie[T.__cacheKey];_e!==void 0&&(ie[T.__cacheKey].usedTimes--,_e.usedTimes===0&&w(v)),T.__cacheKey=pe,T.__webglTexture=ie[pe].texture}return W}function Be(T,v,W){return Math.floor(Math.floor(T/W)/v)}function Lt(T,v,W,ae){const pe=T.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,W,ae,v.data);else{pe.sort((Re,P)=>Re.start-P.start);let _e=0;for(let Re=1;Re<pe.length;Re++){const P=pe[_e],j=pe[Re],oe=P.start+P.count,he=Be(j.start,v.width,4),Me=Be(P.start,v.width,4);j.start<=oe+1&&he===Me&&Be(j.start+j.count-1,v.width,4)===he?P.count=Math.max(P.count,j.start+j.count-P.start):(++_e,pe[_e]=j)}pe.length=_e+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Re=0,P=pe.length;Re<P;Re++){const j=pe[Re],oe=Math.floor(j.start/4),he=Math.ceil(j.count/4),Me=oe%v.width,Se=Math.floor(oe/v.width),Ve=he,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,Me,Se,Ve,le,W,ae,v.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function ct(T,v,W){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);const ie=st(T,v),pe=v.source;t.bindTexture(ae,T.__webglTexture,n.TEXTURE0+W);const _e=i.get(pe);if(pe.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const le=ut.getPrimaries(ut.workingColorSpace),je=v.colorSpace===ji?null:ut.getPrimaries(v.colorSpace),Ue=v.colorSpace===ji||le===je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let te=S(v.image,!1,s.maxTextureSize);te=Ge(v,te);const me=r.convert(v.format,v.colorSpace),Re=r.convert(v.type);let P=y(v.internalFormat,me,Re,v.normalized,v.colorSpace,v.isVideoTexture);Oe(ae,v);let j;const oe=v.mipmaps,he=v.isVideoTexture!==!0,Me=_e.__version===void 0||ie===!0,Se=pe.dataReady,Ve=b(v,te);if(v.isDepthTexture)P=_(v.format===Qi,v.type),Me&&(he?t.texStorage2D(n.TEXTURE_2D,1,P,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,P,te.width,te.height,0,me,Re,null));else if(v.isDataTexture)if(oe.length>0){he&&Me&&t.texStorage2D(n.TEXTURE_2D,Ve,P,oe[0].width,oe[0].height);for(let le=0,je=oe.length;le<je;le++)j=oe[le],he?Se&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,j.width,j.height,me,Re,j.data):t.texImage2D(n.TEXTURE_2D,le,P,j.width,j.height,0,me,Re,j.data);v.generateMipmaps=!1}else he?(Me&&t.texStorage2D(n.TEXTURE_2D,Ve,P,te.width,te.height),Se&&Lt(v,te,me,Re)):t.texImage2D(n.TEXTURE_2D,0,P,te.width,te.height,0,me,Re,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){he&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,P,oe[0].width,oe[0].height,te.depth);for(let le=0,je=oe.length;le<je;le++)if(j=oe[le],v.format!==Ii)if(me!==null)if(he){if(Se)if(v.layerUpdates.size>0){const Ue=eh(j.width,j.height,v.format,v.type);for(const ye of v.layerUpdates){const tt=j.data.subarray(ye*Ue/j.data.BYTES_PER_ELEMENT,(ye+1)*Ue/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,ye,j.width,j.height,1,me,tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,me,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,P,j.width,j.height,te.depth,0,j.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,me,Re,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,P,j.width,j.height,te.depth,0,me,Re,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{he&&Me&&t.texStorage2D(n.TEXTURE_2D,Ve,P,oe[0].width,oe[0].height);for(let le=0,je=oe.length;le<je;le++)j=oe[le],v.format!==Ii?me!==null?he?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,j.width,j.height,me,j.data):t.compressedTexImage2D(n.TEXTURE_2D,le,P,j.width,j.height,0,j.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Se&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,j.width,j.height,me,Re,j.data):t.texImage2D(n.TEXTURE_2D,le,P,j.width,j.height,0,me,Re,j.data)}else if(v.isDataArrayTexture)if(he){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,P,te.width,te.height,te.depth),Se)if(v.layerUpdates.size>0){const le=eh(te.width,te.height,v.format,v.type);for(const je of v.layerUpdates){const Ue=te.data.subarray(je*le/te.data.BYTES_PER_ELEMENT,(je+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,je,te.width,te.height,1,me,Re,Ue)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,Re,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,te.width,te.height,te.depth,0,me,Re,te.data);else if(v.isData3DTexture)he?(Me&&t.texStorage3D(n.TEXTURE_3D,Ve,P,te.width,te.height,te.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,Re,te.data)):t.texImage3D(n.TEXTURE_3D,0,P,te.width,te.height,te.depth,0,me,Re,te.data);else if(v.isFramebufferTexture){if(Me)if(he)t.texStorage2D(n.TEXTURE_2D,Ve,P,te.width,te.height);else{let le=te.width,je=te.height;for(let Ue=0;Ue<Ve;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,P,le,je,0,me,Re,null),le>>=1,je>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),u.add(v),le.onpaint=tt=>{const Kt=tt.changedElements;for(const ci of u)Kt.includes(ci.image)&&(ci.needsUpdate=!0)},le.requestPaint();return}let je;try{je=le.getElementImageDefaultSize(te)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;le.requestPaint();return}const Ue=Math.ceil(je.width),ye=Math.ceil(je.height);if(Ue===0||ye===0)return;(Me||T.__width!==Ue||T.__height!==ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ue,ye,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Ue,T.__height=ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Ue,height:ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(he&&Me){const le=qe(oe[0]);t.texStorage2D(n.TEXTURE_2D,Ve,P,le.width,le.height)}for(let le=0,je=oe.length;le<je;le++)j=oe[le],he?Se&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,me,Re,j):t.texImage2D(n.TEXTURE_2D,le,P,me,Re,j);v.generateMipmaps=!1}else if(he){if(Me){const le=qe(te);t.texStorage2D(n.TEXTURE_2D,Ve,P,le.width,le.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Re,te)}else t.texImage2D(n.TEXTURE_2D,0,P,me,Re,te);R(v)&&v.mipmapsAutoUpdate===!0&&E(ae),_e.__version=pe.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Qt(T,v,W){if(v.image.length!==6)return;const ae=st(T,v),ie=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+W);const pe=i.get(ie);if(ie.version!==pe.__version||ae===!0){t.activeTexture(n.TEXTURE0+W);const _e=ut.getPrimaries(ut.workingColorSpace),ee=v.colorSpace===ji?null:ut.getPrimaries(v.colorSpace),te=v.colorSpace===ji||_e===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const me=v.isCompressedTexture||v.image[0].isCompressedTexture,Re=v.image[0]&&v.image[0].isDataTexture,P=[];for(let ye=0;ye<6;ye++)!me&&!Re?P[ye]=S(v.image[ye],!0,s.maxCubemapSize):P[ye]=Re?v.image[ye].image:v.image[ye],P[ye]=Ge(v,P[ye]);const j=P[0],oe=r.convert(v.format,v.colorSpace),he=r.convert(v.type);let Me=y(v.internalFormat,oe,he,v.normalized,v.colorSpace);const Se=v.isVideoTexture!==!0,Ve=pe.__version===void 0||ae===!0,le=ie.dataReady;let je=b(v,j);Oe(n.TEXTURE_CUBE_MAP,v);let Ue;if(v.isDepthTexture){if(Me=_(v.format===Qi,v.type),Ve)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Me,j.width,j.height,0,oe,he,null)}else if(me){Se&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,Me,j.width,j.height);for(let ye=0;ye<6;ye++){Ue=P[ye].mipmaps;for(let tt=0;tt<Ue.length;tt++){const Kt=Ue[tt];v.format!==Ii?oe!==null?Se?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,0,0,Kt.width,Kt.height,oe,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,Me,Kt.width,Kt.height,0,Kt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,0,0,Kt.width,Kt.height,oe,he,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,Me,Kt.width,Kt.height,0,oe,he,Kt.data)}}}else{if(Ue=v.mipmaps,Se&&Ve){Ue.length>0&&je++;const ye=qe(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,Me,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Re){Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,P[ye].width,P[ye].height,oe,he,P[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Me,P[ye].width,P[ye].height,0,oe,he,P[ye].data);for(let tt=0;tt<Ue.length;tt++){const ci=Ue[tt].image[ye].image;Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,0,0,ci.width,ci.height,oe,he,ci.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,Me,ci.width,ci.height,0,oe,he,ci.data)}}else{Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,oe,he,P[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Me,oe,he,P[ye]);for(let tt=0;tt<Ue.length;tt++){const Kt=Ue[tt];Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,0,0,oe,he,Kt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,Me,oe,he,Kt.image[ye])}}}R(v)&&v.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),pe.__version=ie.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Dt(T,v,W,ae,ie,pe){const _e=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),te=y(W.internalFormat,_e,ee,W.normalized,W.colorSpace),me=i.get(v),Re=i.get(W);if(Re.__renderTarget=v,!me.__hasExternalTextures){const P=Math.max(1,v.width>>pe),j=Math.max(1,v.height>>pe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,te,P,j,v.depth,0,_e,ee,null):t.texImage2D(ie,pe,te,P,j,0,_e,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ie,Re.__webglTexture,0,Ut(v)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ie,Re.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function li(T,v,W){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){const ae=v.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,pe=_(v.stencilBuffer,ie),_e=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(v),pe,v.width,v.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(v),pe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,pe,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,T)}else{const ae=v.textures;for(let ie=0;ie<ae.length;ie++){const pe=ae[ie],_e=r.convert(pe.format,pe.colorSpace),ee=r.convert(pe.type),te=y(pe.internalFormat,_e,ee,pe.normalized,pe.colorSpace);ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(v),te,v.width,v.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(v),te,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,te,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fn(T,v,W){const ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(v.depthTexture);ie.__renderTarget=v;const pe=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ie.__webglTexture||pe.width!==v.width||pe.height!==v.height)&&(pe.width=v.width,pe.height=v.height,v.depthTexture.needsUpdate=!0),ae?se(v.depthTexture,0):Q(v.depthTexture,0);const _e=ie.__webglTexture,ee=Ut(v),te=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,me=v.depthTexture.format===Qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===is)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,_e,0);else if(v.depthTexture.format===Qi)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xn(T){const v=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const ae=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){const ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=ae}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let ae=0;ae<6;ae++)fn(v.__webglFramebuffer[ae],T,ae);else T.texture.mipmaps.length>0?fn(v.__webglFramebuffer[0],T,0):fn(v.__webglFramebuffer,T,0);else if(W){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),li(v.__webglDepthbuffer[ae],T,!1);else{const ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),li(v.__webglDepthbuffer,T,!1);else{const ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ei(T,v,W){const ae=i.get(T);v!==void 0&&Dt(ae.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Xn(T)}function ti(T){const v=T.texture,W=i.get(T),ae=i.get(v);T.addEventListener("dispose",G),O(T);const ie=T.textures,pe=T.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,a.memory.textures++),pe){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let te=0;te<v.mipmaps.length;te++)W.__webglFramebuffer[ee][te]=n.createFramebuffer()}else W.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)W.__webglFramebuffer[ee]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ee=0,te=ie.length;ee<te;ee++){const me=i.get(ie[ee]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&ge(T)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){const te=ie[ee];W.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);const me=r.convert(te.format,te.colorSpace),Re=r.convert(te.type),P=y(te.internalFormat,me,Re,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),j=Ut(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,P,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),li(W.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)Dt(W.__webglFramebuffer[ee][te],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Dt(W.__webglFramebuffer[ee],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);R(v)?E(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ee=0,te=ie.length;ee<te;ee++){const me=ie[ee],Re=i.get(me);let P=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,Re.__webglTexture),Oe(P,me),Dt(W.__webglFramebuffer,T,me,n.COLOR_ATTACHMENT0+ee,P,0),R(me)&&E(P)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ae.__webglTexture),Oe(ee,v),v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)Dt(W.__webglFramebuffer[te],T,v,n.COLOR_ATTACHMENT0,ee,te);else Dt(W.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,ee,0);R(v)?E(ee):v.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Xn(T)}function z(T){const v=T.textures;for(let W=0,ae=v.length;W<ae;W++){const ie=v[W];if(R(ie)&&ie.mipmapsAutoUpdate===!0){const pe=A(T),_e=i.get(ie).__webglTexture;t.bindTexture(pe,_e),E(pe),t.unbindTexture()}}}const ni=[];function It(T){if(T.samples>0){if(ge(T)===!1){const v=T.textures,W=T.width,ae=T.height;let ie=n.COLOR_BUFFER_BIT;const pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(T),ee=v.length>1;if(ee)for(let me=0;me<v.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let me=0;me<v.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);const Re=i.get(v[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,W,ae,0,0,W,ae,ie,n.NEAREST),l===!0&&(ni.length=0,ni.push(n.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ni.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ni))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let me=0;me<v.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);const Re=i.get(v[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ut(T){return Math.min(s.maxSamples,T.samples)}function ge(T){const v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function jt(T){const v=a.render.frame;d.get(T)!==v&&(d.set(T,v),T.update())}function Ge(T,v){const W=T.colorSpace,ae=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==Qo&&W!==ji&&(ut.getTransfer(W)===_t?(ae!==Ii||ie!==Jn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",W)),v}function qe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ae,this.resetTextureUnits=q,this.getTextureUnits=J,this.setTextureUnits=re,this.setTexture2D=Q,this.setTexture2DArray=ce,this.setTexture3D=fe,this.setTextureCube=se,this.rebindTextures=ei,this.setupRenderTarget=ti,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Xn,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ge,this.dispose=K}function fv(n,e){function t(i,s=ji){let r;const a=ut.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Ld)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===Pd)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Bi)return n.HALF_FLOAT;if(i===tf)return n.ALPHA;if(i===nf)return n.RGB;if(i===Ii)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===Qi)return n.DEPTH_STENCIL;if(i===sf)return n.RED;if(i===Id)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===Ud)return n.RG_INTEGER;if(i===Nd)return n.RGBA_INTEGER;if(i===Oo||i===zo||i===ko||i===Bo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Lc||i===Dc||i===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uc||i===Nc||i===Fc||i===Oc||i===zc||i===Ko||i===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uc||i===Nc)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oc)return r.COMPRESSED_R11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ko)return r.COMPRESSED_RG11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===Yc||i===qc||i===$c||i===Kc||i===Zc||i===Jc||i===Qc||i===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ed||i===td||i===nd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ed)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===td)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===id||i===sd||i===Zo||i===rd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===id)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`;class gv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new mf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $s({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new on(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _v extends Es{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,g=null,x=null;const f=typeof XRWebGLBinding<"u",m=new gv,p={},S=t.getContextAttributes();let R=null,E=null;const A=[],y=[],_=new He;let b=null,O=null;const C=new gi;C.viewport=new kt;const U=new gi;U.viewport=new kt;const G=[C,U],I=new b0;let V=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Q=A[H];return Q===void 0&&(Q=new Bl,A[H]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(H){let Q=A[H];return Q===void 0&&(Q=new Bl,A[H]=Q),Q.getGripSpace()},this.getHand=function(H){let Q=A[H];return Q===void 0&&(Q=new Bl,A[H]=Q),Q.getHandSpace()};function ne(H){const Q=y.indexOf(H.inputSource);if(Q===-1)return;const ce=A[Q];ce!==void 0&&(ce.update(H.inputSource,H.frame,c||a),ce.dispatchEvent({type:H.type,data:H.inputSource}))}function w(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",w),s.removeEventListener("inputsourceschange",k);for(let H=0;H<A.length;H++){const Q=y[H];Q!==null&&(y[H]=null,A[H].disconnect(Q))}V=null,K=null,m.reset();for(const H in p)delete p[H];if(e.setRenderTarget(R),g=null,h=null,u=null,s=null,E=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),O!==null){const H=O.camera;H.fov=O.fov,H.zoom=O.zoom,H.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return u===null&&f&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",w),s.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,fe=null,se=null;S.depth&&(se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=S.stencil?Qi:is,fe=S.stencil?Ur:ki);const Fe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Fi(h.textureWidth,h.textureHeight,{format:Ii,type:Jn,depthTexture:new Nr(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Fi(g.framebufferWidth,g.framebufferHeight,{format:Ii,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ae.setContext(s),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(H){for(let Q=0;Q<H.removed.length;Q++){const ce=H.removed[Q],fe=y.indexOf(ce);fe>=0&&(y[fe]=null,A[fe].disconnect(ce))}for(let Q=0;Q<H.added.length;Q++){const ce=H.added[Q];let fe=y.indexOf(ce);if(fe===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=y.length){y.push(ce),fe=Fe;break}else if(y[Fe]===null){y[Fe]=ce,fe=Fe;break}if(fe===-1)break}const se=A[fe];se&&se.connect(ce)}}function L(H,Q){Q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Q=H.near,ce=H.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),I.near=U.near=C.near=Q,I.far=U.far=C.far=ce,(V!==I.near||K!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,K=I.far),I.layers.mask=H.layers.mask|6,C.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;const fe=H.parent,se=I.cameras;L(I,fe);for(let Fe=0;Fe<se.length;Fe++)L(se[Fe],fe);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&H.isPerspectiveCamera&&(O={camera:H,fov:H.fov,zoom:H.zoom}),q(H,I,fe)};function q(H,Q,ce){ce===null?H.matrix.copy(Q.matrixWorld):(H.matrix.copy(ce.matrixWorld),H.matrix.invert(),H.matrix.multiply(Q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ad*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(H){return p[H]};let J=null;function re(H,Q){if(d=Q.getViewerPose(c||a),x=Q,d!==null){const ce=d.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let fe=!1;ce.length!==I.cameras.length&&(I.cameras.length=0,fe=!0);for(let ue=0;ue<ce.length;ue++){const Oe=ce[ue];let st=null;if(g!==null)st=g.getViewport(Oe);else{const Lt=u.getViewSubImage(h,Oe);st=Lt.viewport,ue===0&&(e.setRenderTargetTextures(E,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(E))}let Be=G[ue];Be===void 0&&(Be=new gi,Be.layers.enable(ue),Be.viewport=new kt,G[ue]=Be),Be.matrix.fromArray(Oe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Oe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(st.x,st.y,st.width,st.height),ue===0&&(I.matrix.copy(Be.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),fe===!0&&I.cameras.push(Be)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){u=i.getBinding();const ue=u.getDepthInformation(ce[0]);ue&&ue.isValid&&ue.texture&&m.init(ue,s.renderState)}if(se&&se.includes("camera-access")&&f){e.state.unbindTexture(),u=i.getBinding();for(let ue=0;ue<ce.length;ue++){const Oe=ce[ue].camera;if(Oe){let st=p[Oe];st||(st=new mf,p[Oe]=st);const Be=u.getCameraImage(Oe);st.sourceTexture=Be}}}}for(let ce=0;ce<A.length;ce++){const fe=y[ce],se=A[ce];fe!==null&&se!==void 0&&se.update(fe,Q,c||a)}J&&J(H,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}const Ae=new vf;Ae.setAnimationLoop(re),this.setAnimationLoop=function(H){J=H},this.dispose=function(){}}}const xv=new Pt,Pf=new Je;Pf.set(-1,0,0,0,1,0,0,0,1);function vv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,gf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,R,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&g(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),f(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,R):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),R=S.envMap,E=S.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=R*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function f(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mv(n,e,t,i){let s={},r={};function a(S,R){const E=R.program;i.uniformBlockBinding(S,E,s[S.id])}function o(S,R){let E=s[S.id];E===void 0&&(x(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",m));const A=R.program;i.updateUBOMapping(S,A);const y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){const R=n.createBuffer(),E=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(S){const R=s[S.id],E=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let y=0,_=E.length;y<_;y++){const b=E[y];if(Array.isArray(b))for(let O=0,C=b.length;O<C;O++)d(b[O],y,O,A);else d(b,y,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,R,E,A){if(h(S,R,E,A)===!0){const y=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let O=0;O<_.length;O++){const C=_[O],U=f(C,!0);u(C,S.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,S.__data)}}function u(S,R,E){typeof S=="number"||typeof S=="boolean"?R[E]=S:S.isMatrix3?(R[E]=S.elements[0],R[E+1]=S.elements[1],R[E+2]=S.elements[2],R[E+3]=0,R[E+4]=S.elements[3],R[E+5]=S.elements[4],R[E+6]=S.elements[5],R[E+7]=0,R[E+8]=S.elements[6],R[E+9]=S.elements[7],R[E+10]=S.elements[8],R[E+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-E),E):S.toArray(R,E)}function h(S,R,E,A){const y=S.value,_=R+"_"+E;if(Array.isArray(y)){A[_]===void 0&&(A[_]=[]);const b=A[_];let O=!1;for(let C=0;C<y.length;C++)g(y[C],b,C)===!0&&(O=!0);return O}return g(y,A,_)}function g(S,R,E){if(R[E]===void 0)return typeof S=="number"||typeof S=="boolean"?R[E]=S:ArrayBuffer.isView(S)?R[E]=S.slice():R[E]=S.clone(),!0;{const A=R[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return R[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function x(S){const R=S.uniforms;let E=0;const A=16;for(let _=0,b=R.length;_<b;_++){const O=Array.isArray(R[_])?R[_]:[R[_]];for(let C=0,U=O.length;C<U;C++){const G=O[C],I=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(R[_])||Array.isArray(G.value);let K=E;for(let w=0,k=I.length;w<k;w++){const L=I[w],q=f(L,V),J=E%A,re=J%q.boundary,Ae=J+re;E+=re,Ae!==0&&A-Ae<q.storage&&(E+=A-Ae),w===0&&(K=E),E+=q.storage}const ne=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ne((E-K)/Float32Array.BYTES_PER_ELEMENT),G.__offset=K}}const y=E%A;return y>0&&(E+=A-y),S.__size=E,S.__cache={},this}function f(S,R){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(S){const R=S.target;R.removeEventListener("dispose",m),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}const Sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function yv(){return wi===null&&(wi=new s0(Sv,16,16,qs,Bi),wi.name="DFG_LUT",wi.minFilter=wn,wi.magFilter=wn,wi.wrapS=xi,wi.wrapT=xi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class bv{constructor(e={}){const{canvas:t=Cm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Jn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const f=g,m=new Set([Nd,Ud,Id]),p=new Set([Jn,ki,wa,Ur,Ld,Dd]),S=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const _=[],b=[];let O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,G=null,I=null,V=null,K=null;this._outputColorSpace=Bn;let ne=0,w=0,k=null,L=-1,q=null;const J=new kt,re=new kt;let Ae=null;const H=new it(0);let Q=0,ce=t.width,fe=t.height,se=1,Fe=null,Qe=null;const ue=new kt(0,0,ce,fe),Oe=new kt(0,0,ce,fe);let st=!1;const Be=new Ra,Lt=new Gd;let ct=!1,Qt=!1;const Dt=new Pt,li=new B,fn=new kt,Xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ei=!1;function ti(){return k===null?se:1}let z=i;function ni(M,N){return t.getContext(M,N)}let It,Ut,ge,jt,Ge,qe,T,v,W,ae,ie,pe,_e,ee,te,me,Re,P,j,oe,he,Me,Se;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ad}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ye,!1),z===null){const N="webgl2";if(z=ni(N,M),z===null)throw ni(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(M){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ft("WebGLRenderer: "+M.message),M}function Ve(){It=new Tx(z),It.init(),he=new fv(z,It),Ut=new mx(z,It,e,he),ge=new uv(z,It),Ut.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),I=z.createFramebuffer(),V=z.createFramebuffer(),K=z.createFramebuffer(),jt=new Cx(z),Ge=new J1,qe=new hv(z,It,ge,Ge,Ut,he,jt),T=new wx(C),v=new A0(z),Me=new fx(z,v),W=new Ax(z,v,jt,Me),ae=new Lx(z,W,v,Me,jt),P=new Px(z,Ut,qe),te=new gx(Ge),ie=new Z1(C,T,It,Ut,Me,te),pe=new vv(C,Ge),_e=new j1,ee=new rv(It),Re=new hx(C,T,ge,ae,x,l),me=new dv(C,ae,Ut),Se=new Mv(z,jt,Ut,ge),j=new px(z,It,jt),oe=new Rx(z,It,jt),jt.programs=ie.programs,C.capabilities=Ut,C.extensions=It,C.properties=Ge,C.renderLists=_e,C.shadowMap=me,C.state=ge,C.info=jt}f!==Jn&&(O=new Ix(f,t.width,t.height,o,s,r));const le=new _v(C,z);this.xr=le,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const M=It.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=It.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(M){M===void 0||M===se||(se=M,this.setSize(ce,fe,!1))},this.getSize=function(M){return M.set(ce,fe)},this.setSize=function(M,N,Z=!0){if(le.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=M,fe=N,t.width=Math.floor(M*se),t.height=Math.floor(N*se),Z===!0&&(t.style.width=M+"px",t.style.height=N+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(ce*se,fe*se).floor()},this.setDrawingBufferSize=function(M,N,Z){ce=M,fe=N,se=Z,t.width=Math.floor(M*Z),t.height=Math.floor(N*Z),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(f===Jn){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(J)},this.getViewport=function(M){return M.copy(ue)},this.setViewport=function(M,N,Z,X){M.isVector4?ue.set(M.x,M.y,M.z,M.w):ue.set(M,N,Z,X),ge.viewport(J.copy(ue).multiplyScalar(ti()).round())},this.getScissor=function(M){return M.copy(Oe)},this.setScissor=function(M,N,Z,X){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,N,Z,X),ge.scissor(re.copy(Oe).multiplyScalar(ti()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(M){ge.setScissorTest(st=M)},this.setOpaqueSort=function(M){Fe=M},this.setTransparentSort=function(M){Qe=M},this.getClearColor=function(M){return M.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,Z=!0){let X=0;if(M){let Y=!1;if(k!==null){const xe=k.texture.format;Y=m.has(xe)}if(Y){const xe=k.texture.type,Ce=p.has(xe),ve=Re.getClearColor(),Ee=Re.getClearAlpha(),ze=ve.r,Xe=ve.g,ot=ve.b;Ce?(S[0]=ze,S[1]=Xe,S[2]=ot,S[3]=Ee,z.clearBufferuiv(z.COLOR,0,S)):(R[0]=ze,R[1]=Xe,R[2]=ot,R[3]=Ee,z.clearBufferiv(z.COLOR,0,R))}else X|=z.COLOR_BUFFER_BIT}N&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),G=M},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),O!==null&&O.dispose(),Re.dispose(),_e.dispose(),ee.dispose(),qe.dispose(),Ge.dispose(),T.dispose(),ae.dispose(),W.dispose(),Me.dispose(),Se.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",du),le.removeEventListener("sessionend",uu),Rs.stop()};function je(M){M.preventDefault(),Tu("WebGLRenderer: Context Lost."),U=!0}function Ue(){Tu("WebGLRenderer: Context Restored."),U=!1;const M=jt.autoReset,N=me.enabled,Z=me.autoUpdate,X=me.needsUpdate,Y=me.type;Ve(),jt.autoReset=M,me.enabled=N,me.autoUpdate=Z,me.needsUpdate=X,me.type=Y}function ye(M){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function tt(M){const N=M.target;N.removeEventListener("dispose",tt),Kt(N)}function Kt(M){ci(M),Ge.remove(M)}function ci(M){const N=Ge.get(M).programs;N!==void 0&&(N.forEach(function(Z){ie.releaseProgram(Z)}),(M.isShaderMaterial||M.isNodeMaterial)&&ie.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,Z,X,Y,xe){N===null&&(N=Xn);const Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ve=Dp(M,N,Z,X,Y);ge.setMaterial(X,Ce);let Ee=Z.index,ze=1;if(X.wireframe===!0){if(Ee=W.getWireframeAttribute(Z),Ee===void 0)return;ze=2}const Xe=Z.drawRange,ot=Z.attributes.position;let De=Xe.start*ze,rt=(Xe.start+Xe.count)*ze;xe!==null&&(De=Math.max(De,xe.start*ze),rt=Math.min(rt,(xe.start+xe.count)*ze)),Ee!==null?(De=Math.max(De,0),rt=Math.min(rt,Ee.count)):ot!=null&&(De=Math.max(De,0),rt=Math.min(rt,ot.count));const Ht=rt-De;if(Ht<0||Ht===1/0)return;Me.setup(Y,X,ve,Z,Ee);let wt,bt=j;if(Ee!==null&&(wt=v.get(Ee),bt=oe,bt.setIndex(wt)),Y.isMesh)X.wireframe===!0?(ge.setLineWidth(X.wireframeLinewidth*ti()),bt.setMode(z.LINES)):bt.setMode(z.TRIANGLES);else if(Y.isLine){let Mn=X.linewidth;Mn===void 0&&(Mn=1),ge.setLineWidth(Mn*ti()),Y.isLineSegments?bt.setMode(z.LINES):Y.isLineLoop?bt.setMode(z.LINE_LOOP):bt.setMode(z.LINE_STRIP)}else Y.isPoints?bt.setMode(z.POINTS):Y.isSprite&&bt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(It.get("WEBGL_multi_draw"))bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Mn=Y._multiDrawStarts,Pe=Y._multiDrawCounts,An=Y._multiDrawCount,mt=Ee?v.get(Ee).bytesPerElement:1,Cs=Ge.get(X).currentProgram.getUniforms();for(let Sn=0;Sn<An;Sn++)Cs.setValue(z,"_gl_DrawID",Sn),bt.render(Mn[Sn]/mt,Pe[Sn])}else if(Y.isInstancedMesh)bt.renderInstances(De,Ht,Y.count);else if(Z.isInstancedBufferGeometry){const Mn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pe=Math.min(Z.instanceCount,Mn);bt.renderInstances(De,Ht,Pe)}else bt.render(De,Ht)};function cu(M,N,Z,X){G!==null&&M.isNodeMaterial&&G.setObject(X,M),ct===!0&&te.setState(M,Z,!1),M.transparent===!0&&M.side===En&&M.forceSinglePass===!1?(M.side=Gn,M.needsUpdate=!0,Qr(M,N,X),M.side=Xs,M.needsUpdate=!0,Qr(M,N,X),M.side=En):Qr(M,N,X)}this.compile=function(M,N,Z=null){Z===null&&(Z=M),G!==null&&G.renderStart(M,N,Z),y=ee.get(Z),y.init(N),b.push(y),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),M!==Z&&M.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),G!==null&&G.updateLights(y.state.lightsArray),Qt=this.localClippingEnabled,ct=te.init(this.clippingPlanes,Qt),ct===!0&&te.setGlobalState(this.clippingPlanes,N),G!==null&&me.render(y.state.shadowsArray,Z,N);const X=new Set;return M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const xe=Y.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){const ve=xe[Ce];cu(ve,Z,N,Y),X.add(ve)}else cu(xe,Z,N,Y),X.add(xe)}),y=b.pop(),G!==null&&G.renderEnd(),X},this.compileAsync=function(M,N,Z=null){const X=this.compile(M,N,Z);return new Promise(Y=>{function xe(){if(X.forEach(function(Ce){const Ee=Ge.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&X.delete(Ce)}),X.size===0){Y(M);return}setTimeout(xe,10)}It.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Rl=null;function Pp(M){Rl&&Rl(M)}function du(){Rs.stop()}function uu(){Rs.start()}const Rs=new vf;Rs.setAnimationLoop(Pp),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(M){Rl=M,le.setAnimationLoop(M),M===null?Rs.stop():Rs.start()},le.addEventListener("sessionstart",du),le.addEventListener("sessionend",uu),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(M,N);const Z=le.enabled===!0&&le.isPresenting===!0,X=O!==null&&(k===null||Z)&&O.begin(C,k);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,N,k),y=ee.get(M,b.length),y.init(N),y.state.textureUnits=qe.getTextureUnits(),b.push(y),Dt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Lt.setFromArrayCamera(N):Be.setFromProjectionMatrix(Dt,vi,N.reversedDepth),Qt=this.localClippingEnabled,ct=te.init(this.clippingPlanes,Qt),A=_e.get(M,_.length),A.init(),_.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&Cl(Ce,N,-1/0,C.sortObjects)}Cl(M,N,0,C.sortObjects),A.finish(),G!==null&&G.updateLights(y.state.lightsArray),C.sortObjects===!0&&A.sort(Fe,Qe),ei=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ei&&Re.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),ct===!0&&te.beginShadows();const Y=y.state.shadowsArray;if(me.render(Y,M,N),ct===!0&&te.endShadows(),(X&&O.hasRenderPass())===!1){const Ce=A.opaque,ve=A.transmissive;if(y.setupLights(),N.isArrayCamera){const Ee=N.cameras;if(ve.length>0)for(let ze=0,Xe=Ee.length;ze<Xe;ze++){const ot=Ee[ze];fu(Ce,ve,M,ot)}ei&&Re.render(M);for(let ze=0,Xe=Ee.length;ze<Xe;ze++){const ot=Ee[ze];hu(A,M,ot,ot.viewport)}}else ve.length>0&&fu(Ce,ve,M,N),ei&&Re.render(M),hu(A,M,N)}k!==null&&w===0&&(qe.updateMultisampleRenderTarget(k),qe.updateRenderTargetMipmap(k)),X&&O.end(C),M.isScene===!0&&M.onAfterRender(C,M,N),Me.resetDefaultState(),L=-1,q=null,b.pop(),b.length>0?(y=b[b.length-1],qe.setTextureUnits(y.state.textureUnits),ct===!0&&te.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,G!==null&&G.renderEnd()};function Cl(M,N,Z,X){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)y.pushLight(M),M.castShadow&&y.pushShadow(M);else if(M.isSprite){const Ce=N.isArrayCamera?Lt:Be;if(!M.frustumCulled||M.intersectsFrustum(Ce)){X&&fn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Dt);const ve=ae.update(M),Ee=M.material;Ee.visible&&A.push(M,ve,Ee,Z,fn.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){const Ce=N.isArrayCamera?Lt:Be;if(!M.frustumCulled||M.intersectsFrustum(Ce)){const ve=ae.update(M),Ee=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),fn.copy(M.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),fn.copy(ve.boundingSphere.center)),fn.applyMatrix4(M.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ee)){const ze=ve.groups;for(let Xe=0,ot=ze.length;Xe<ot;Xe++){const De=ze[Xe],rt=Ee[De.materialIndex];rt&&rt.visible&&A.push(M,ve,rt,Z,fn.z,De,N)}}else Ee.visible&&A.push(M,ve,Ee,Z,fn.z,null,N)}}}const xe=M.children;for(let Ce=0,ve=xe.length;Ce<ve;Ce++)Cl(xe[Ce],N,Z,X)}function hu(M,N,Z,X){const{opaque:Y,transmissive:xe,transparent:Ce}=M;y.setupLightsView(Z),ct===!0&&te.setGlobalState(C.clippingPlanes,Z),X&&ge.viewport(J.copy(X)),Y.length>0&&Za(Y,N,Z),xe.length>0&&Za(xe,N,Z),Ce.length>0&&Za(Ce,N,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function fu(M,N,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){const De=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new Fi(1,1,{generateMipmaps:!0,type:De?Bi:Jn,minFilter:Ir,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const xe=y.state.transmissionRenderTarget[X.id],Ce=X.viewport||J;xe.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);const ve=C.getRenderTarget(),Ee=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(xe),C.getClearColor(H),Q=C.getClearAlpha(),Q<1&&C.setClearColor(16777215,.5),C.clear(),ei&&Re.render(Z);const Xe=C.toneMapping;C.toneMapping=ts;const ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),ct===!0&&te.setGlobalState(C.clippingPlanes,X),Za(M,Z,X),qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe),It.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let rt=0,Ht=N.length;rt<Ht;rt++){const wt=N[rt],{object:bt,geometry:Mn,material:Pe,group:An}=wt;if(Pe.side===En&&bt.layers.test(X.layers)){const mt=Pe.side;Pe.side=Gn,Pe.needsUpdate=!0,pu(bt,Z,X,Mn,Pe,An),Pe.side=mt,Pe.needsUpdate=!0,De=!0}}De===!0&&(qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe))}C.setRenderTarget(ve,Ee,ze),C.setClearColor(H,Q),ot!==void 0&&(X.viewport=ot),C.toneMapping=Xe}function Za(M,N,Z){const X=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,xe=M.length;Y<xe;Y++){const Ce=M[Y],{object:ve,geometry:Ee,group:ze}=Ce;let Xe=Ce.material;Xe.allowOverride===!0&&X!==null&&(Xe=X),ve.layers.test(Z.layers)&&pu(ve,N,Z,Ee,Xe,ze)}}function pu(M,N,Z,X,Y,xe){G!==null&&Y.isNodeMaterial&&G.setObject(M,Y),M.onBeforeRender(C,N,Z,X,Y,xe),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(C,N,Z,X,M,xe),Y.transparent===!0&&Y.side===En&&Y.forceSinglePass===!1?(Y.side=Gn,Y.needsUpdate=!0,C.renderBufferDirect(Z,N,X,Y,M,xe),Y.side=Xs,Y.needsUpdate=!0,C.renderBufferDirect(Z,N,X,Y,M,xe),Y.side=En):C.renderBufferDirect(Z,N,X,Y,M,xe),M.onAfterRender(C,N,Z,X,Y,xe)}function mu(M){let N=0;for(const Z of M)Z.texture!==null&&N++;return N}function Qr(M,N,Z){N.isScene!==!0&&(N=Xn);const X=Ge.get(M),Y=y.state.lights,xe=y.state.shadowsArray,Ce=Y.state.version,ve=ie.getParameters(M,Y.state,xe,N,Z,y.state.lightProbeGridArray),Ee=ie.getProgramCacheKey(ve);let ze=X.programs;X.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,X.fog=N.fog;const Xe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;X.envMap=T.get(M.envMap||X.environment,Xe),X.envMapRotation=X.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,ze===void 0&&(M.addEventListener("dispose",tt),ze=new Map,X.programs=ze,X.programVariants=new Map);let ot=ze.get(Ee);if(ot!==void 0){if(X.currentProgram===ot&&X.lightsStateVersion===Ce)return _u(M,ve),ot}else ve.uniforms=ie.getUniforms(M),G!==null&&M.isNodeMaterial&&G.build(M,Z,ve),M.onBeforeCompile(ve,C),ot=ie.acquireProgram(ve,Ee),ze.set(Ee,ot),X.uniforms=ve.uniforms;const De=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(De.clippingPlanes=te.uniform),_u(M,ve),X.needsLights=Up(M),X.lightsStateVersion=Ce,X.needsLights&&(De.ambientLightColor.value=Y.state.ambient,De.sunLights.value=Y.state.sun,De.sunLightShadows.value=Y.state.sunShadow,De.directionalLights.value=Y.state.directional,De.directionalLightShadows.value=Y.state.directionalShadow,De.spotLights.value=Y.state.spot,De.spotLightShadows.value=Y.state.spotShadow,De.rectAreaLights.value=Y.state.rectArea,De.ltc_1.value=Y.state.rectAreaLTC1,De.ltc_2.value=Y.state.rectAreaLTC2,De.pointLights.value=Y.state.point,De.pointLightShadows.value=Y.state.pointShadow,De.hemisphereLights.value=Y.state.hemi,De.sunShadowMatrix.value=Y.state.sunShadowMatrix,De.sunShadowCascade.value=Y.state.sunShadowCascade,De.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,De.spotLightMatrix.value=Y.state.spotLightMatrix,De.spotLightMap.value=Y.state.spotLightMap,De.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=mu(y.state.lightProbeGridArray),X.currentProgram=ot,X.uniformsList=null,ot}function Lp(M,N,Z,X,Y){const xe=Ge.get(M),Ce=xe.currentProgram.id+","+X+","+Y;let ve=xe.programVariants.get(Ce);return ve===void 0?(ve=Qr(M,N,Z),xe.programVariants.set(Ce,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=X,xe.toneMapping=Y),ve}function gu(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=Go.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function _u(M,N){const Z=Ge.get(M);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function Dp(M,N,Z,X,Y){N.isScene!==!0&&(N=Xn),qe.resetTextureUnits();const xe=N.fog,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?N.environment:null,ve=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ut.workingColorSpace,Ee=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ze=T.get(X.envMap||Ce,Ee),Xe=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ot=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,Ht=!!Z.morphAttributes.color;let wt=ts;X.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(wt=C.toneMapping);const bt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mn=bt!==void 0?bt.length:0,Pe=Ge.get(X),An=y.state.lights;if(ct===!0&&(Qt===!0||M!==q)){const At=M===q&&X.id===L;te.setState(X,M,At)}let mt=!1,Cs=!1;X.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==An.state.version||Y.isBatchedMesh&&Pe.batching===!1||!Y.isBatchedMesh&&Pe.batching===!0||Y.isBatchedMesh&&Pe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pe.instancing===!1||!Y.isInstancedMesh&&Pe.instancing===!0||Y.isSkinnedMesh&&Pe.skinning===!1||!Y.isSkinnedMesh&&Pe.skinning===!0||Y.isInstancedMesh&&Pe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pe.instancingMorph===!1&&Y.morphTexture!==null||Pe.envMap!==ze||X.fog===!0&&Pe.fog!==xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==te.numPlanes||Pe.numIntersection!==te.numIntersection)||Pe.vertexAlphas!==Xe||Pe.vertexTangents!==ot||Pe.morphTargets!==De||Pe.morphNormals!==rt||Pe.morphColors!==Ht||Pe.morphTargetsCount!==Mn||Pe.numLightProbeGrids!==mu(y.state.lightProbeGridArray)?mt=!0:(Pe.outputColorSpace!==ve||Pe.toneMapping!==wt)&&(Cs=!0):(mt=!0,Pe.__version=X.version);let Sn=Pe.currentProgram;(mt===!0||Cs===!0)&&(Sn=Cs===!0?Lp(X,N,Y,ve,wt):Qr(X,N,Y),G&&X.isNodeMaterial&&G.onUpdateProgram(X,Sn,Pe));let Ja=!1,ls=!1,Ps=!1;const ht=Sn.getUniforms(),un=Pe.uniforms;if(ge.useProgram(Sn.program)&&(Ja=!0,ls=!0,Ps=!0),X.id!==L&&(L=X.id,ls=!0),Ja||q!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ht.setValue(z,"projectionMatrix",M.projectionMatrix),ht.setValue(z,"viewMatrix",M.matrixWorldInverse);const en=ht.map.cameraPosition;en!==void 0&&en.setValue(z,li.setFromMatrixPosition(M.matrixWorld)),Ut.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ht.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),q!==M&&(q=M,ls=!0,Ps=!0)}if(Pe.needsLights&&(An.state.sunShadowMap.length>0&&ht.setValue(z,"sunShadowMap",An.state.sunShadowMap,qe),An.state.directionalShadowMap.length>0&&ht.setValue(z,"directionalShadowMap",An.state.directionalShadowMap,qe),An.state.spotShadowMap.length>0&&ht.setValue(z,"spotShadowMap",An.state.spotShadowMap,qe),An.state.pointShadowMap.length>0&&ht.setValue(z,"pointShadowMap",An.state.pointShadowMap,qe)),Y.isSkinnedMesh){ht.setOptional(z,Y,"bindMatrix"),ht.setOptional(z,Y,"bindMatrixInverse");const At=Y.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ht.setValue(z,"boneTexture",At.boneTexture,qe))}Y.isBatchedMesh&&(ht.setOptional(z,Y,"batchingTexture"),ht.setValue(z,"batchingTexture",Y._matricesTexture,qe),ht.setOptional(z,Y,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",Y._indirectTexture,qe),ht.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",Y._colorsTexture,qe));const di=Z.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&P.update(Y,Z,Sn),(ls||Pe.receiveShadow!==Y.receiveShadow)&&(Pe.receiveShadow=Y.receiveShadow,ht.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=yv()),ls){if(ht.setValue(z,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&Ip(un,Ps),xe&&X.fog===!0&&pe.refreshFogUniforms(un,xe),pe.refreshMaterialUniforms(un,X,se,fe,y.state.transmissionRenderTarget[M.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const At=E;let en=0;for(const yi of y.state.lightProbeGridArray)yi.texture!==null&&(At.textures[en]=yi.texture,At.min[en]=yi.boundingBox.min,At.max[en]=yi.boundingBox.max,At.resolution[en]=yi.resolution,At.intensity[en]=yi.intensity,en++);for(const yi in At)At[yi].length=en;un.probesSH.value=At.textures,un.probesMin.value=At.min,un.probesMax.value=At.max,un.probesResolution.value=At.resolution,un.probesIntensity.value=At.intensity}Go.upload(z,gu(Pe),un,qe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Go.upload(z,gu(Pe),un,qe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ht.setValue(z,"center",Y.center),ht.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ht.setValue(z,"normalMatrix",Y.normalMatrix),ht.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const At=X.uniformsGroups;for(let en=0,yi=At.length;en<yi;en++){const vu=At[en];Se.update(vu,Sn),Se.bind(vu,Sn)}}return Sn}function Ip(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Up(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(M,N,Z){const X=Ge.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ge.get(M.texture).__webglTexture=N,Ge.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){const Z=Ge.get(M);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,Z=0){k=M,ne=N,w=Z;let X=null,Y=!1,xe=!1;if(M){const ve=Ge.get(M);if(ve.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,ve.__webglFramebuffer),J.copy(M.viewport),re.copy(M.scissor),Ae=M.scissorTest,ge.viewport(J),ge.scissor(re),ge.setScissorTest(Ae),L=-1;return}else if(ve.__webglFramebuffer===void 0)qe.setupRenderTarget(M);else if(ve.__hasExternalTextures)qe.rebindTextures(M,Ge.get(M.texture).__webglTexture,Ge.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Xe=M.depthTexture;if(ve.__boundDepthTexture!==Xe){if(Xe!==null&&Ge.has(Xe)&&(M.width!==Xe.image.width||M.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(M)}}const Ee=M.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);const ze=Ge.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?X=ze[N][Z]:X=ze[N],Y=!0):M.samples>0&&qe.useMultisampledRTT(M)===!1?X=Ge.get(M).__webglMultisampledFramebuffer:Array.isArray(ze)?X=ze[Z]:X=ze,J.copy(M.viewport),re.copy(M.scissor),Ae=M.scissorTest}else J.copy(ue).multiplyScalar(se).round(),re.copy(Oe).multiplyScalar(se).round(),Ae=st;if(Z!==0&&(X=I),ge.bindFramebuffer(z.FRAMEBUFFER,X)&&ge.drawBuffers(M,X),ge.viewport(J),ge.scissor(re),ge.setScissorTest(Ae),Y){const ve=Ge.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,Z)}else if(xe){const ve=N;for(let Ee=0;Ee<M.textures.length;Ee++){const ze=Ge.get(M.textures[Ee]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ee,ze.__webglTexture,Z,ve)}}else if(M!==null&&Z!==0){const ve=Ge.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,Z)}L=-1};function xu(M){const N=Ge.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Ut.textureFormatReadable(M.format),N.__typeReadable=Ut.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,Z,X,Y,xe,Ce,ve=0){if(!(M&&M.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){const ze=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ee);try{const Xe=M.textures[ve],ot=Xe.format,De=Xe.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);const rt=xu(Xe);if(rt.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-X&&Z>=0&&Z<=M.height-Y&&z.readPixels(N,Z,X,Y,he.convert(ot),he.convert(De),xe)}finally{ge.bindFramebuffer(z.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(M,N,Z,X,Y,xe,Ce,ve=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ge.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(N>=0&&N<=M.width-X&&Z>=0&&Z<=M.height-Y){const ze=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ee);const Xe=M.textures[ve],ot=Xe.format,De=Xe.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);const rt=xu(Xe);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ht),z.bufferData(z.PIXEL_PACK_BUFFER,xe.byteLength,z.STREAM_READ),z.readPixels(N,Z,X,Y,he.convert(ot),he.convert(De),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(z.READ_FRAMEBUFFER,ze);const wt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Pm(z,wt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ht),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ht),z.deleteSync(wt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,Z=0){const X=Math.pow(2,-Z),Y=Math.floor(M.image.width*X),xe=Math.floor(M.image.height*X),Ce=N!==null?N.x:0,ve=N!==null?N.y:0;qe.setTexture2D(M,0),ge.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Ce,ve,Y,xe),ge.unbindTexture()},this.copyTextureToTexture=function(M,N,Z=null,X=null,Y=0,xe=0){let Ce,ve,Ee,ze,Xe,ot,De,rt,Ht;const wt=M.isCompressedTexture?M.mipmaps[xe]:M.image;if(Z!==null)Ce=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,Xe=Z.min.y,ot=Z.isBox3?Z.min.z:0;else{const ht=Math.pow(2,-Y);Ce=Math.floor(M.width*ht),ve=Math.floor(M.height*ht),M.isDataArrayTexture?Ee=wt.depth:M.isData3DTexture?Ee=Math.floor(wt.depth*ht):Ee=1,ze=0,Xe=0,ot=0}X!==null?(De=X.x,rt=X.y,Ht=X.z):(De=0,rt=0,Ht=0);const bt=he.convert(N.format),Mn=he.convert(N.type);let Pe;N.isData3DTexture?(qe.setTexture3D(N,0),Pe=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qe.setTexture2DArray(N,0),Pe=z.TEXTURE_2D_ARRAY):(qe.setTexture2D(N,0),Pe=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);const An=ge.getParameter(z.UNPACK_ROW_LENGTH),mt=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),Cs=ge.getParameter(z.UNPACK_SKIP_PIXELS),Sn=ge.getParameter(z.UNPACK_SKIP_ROWS),Ja=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,ot);const ls=M.isDataArrayTexture||M.isData3DTexture,Ps=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const ht=Ge.get(M),un=Ge.get(N),di=Ge.get(ht.__renderTarget),At=Ge.get(un.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,di.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let en=0;en<Ee;en++)ls&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(M).__webglTexture,Y,ot+en),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,xe,Ht+en)),z.blitFramebuffer(ze,Xe,ze+Ce,Xe+ve,De,rt,De+Ce,rt+ve,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||Ge.has(M)){const ht=Ge.get(M),un=Ge.get(N);ge.bindFramebuffer(z.READ_FRAMEBUFFER,V),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,K);for(let di=0;di<Ee;di++)ls?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.__webglTexture,Y,ot+di):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,Y),Ps?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,xe,Ht+di):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,xe),Y!==0?z.blitFramebuffer(ze,Xe,ze+Ce,Xe+ve,De,rt,De+Ce,rt+ve,z.COLOR_BUFFER_BIT,z.NEAREST):Ps?z.copyTexSubImage3D(Pe,xe,De,rt,Ht+di,ze,Xe,Ce,ve):z.copyTexSubImage2D(Pe,xe,De,rt,ze,Xe,Ce,ve);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ps?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(Pe,xe,De,rt,Ht,Ce,ve,Ee,bt,Mn,wt.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Pe,xe,De,rt,Ht,wt.width,wt.height,Ee,bt,wt.data):z.texSubImage3D(Pe,xe,De,rt,Ht,Ce,ve,Ee,bt,Mn,wt):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xe,De,rt,Ce,ve,bt,Mn,wt.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xe,De,rt,wt.width,wt.height,bt,wt.data):z.texSubImage2D(z.TEXTURE_2D,xe,De,rt,Ce,ve,bt,Mn,wt);ge.pixelStorei(z.UNPACK_ROW_LENGTH,An),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,mt),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Cs),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Sn),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,Ja),xe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(Pe),ge.unbindTexture()},this.initRenderTarget=function(M){Ge.get(M).__webglFramebuffer===void 0&&qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qe.setTextureCube(M,0):M.isData3DTexture?qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qe.setTexture2DArray(M,0):qe.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){ne=0,w=0,k=null,ge.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const yh={type:"change"},$d={type:"start"},Lf={type:"end"},Eo=new Hd,bh=new Zi,Ev=Math.cos(70*Nm.DEG2RAD),tn=new B,Fn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rc=1e-6;class wv extends w0{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:wr.ROTATE,MIDDLE:wr.DOLLY,RIGHT:wr.PAN},this.touches={ONE:Sr.ROTATE,TWO:Sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Ss,this._lastTargetPosition=new B,this._quat=new Ss().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ju,this._sphericalDelta=new ju,this._scale=1,this._panOffset=new B,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new B,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Av.bind(this),this._onPointerDown=Tv.bind(this),this._onPointerUp=Rv.bind(this),this._onContextMenu=Nv.bind(this),this._onMouseWheel=Lv.bind(this),this._onKeyDown=Dv.bind(this),this._onTouchStart=Iv.bind(this),this._onTouchMove=Uv.bind(this),this._onMouseDown=Cv.bind(this),this._onMouseMove=Pv.bind(this),this._interceptControlDown=Fv.bind(this),this._interceptControlUp=Ov.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=gt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(yh),this.update(),this.state=gt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Fn:i>Math.PI&&(i-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=tn.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Eo.origin.copy(this.object.position),Eo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eo.direction))<Ev?this.object.lookAt(this.target):(bh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eo.intersectPlane(bh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>rc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rc||this._lastTargetPosition.distanceToSquared(this.target)>rc?(this.dispatchEvent(yh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Fn/60*this.autoRotateSpeed*e:Fn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new He,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Tv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Av(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Rv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lf),this.state=gt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Cv(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case wr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=gt.DOLLY;break;case wr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}break;case wr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent($d)}function Pv(n){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Lv(n){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(n.preventDefault(),this.dispatchEvent($d),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Lf))}function Dv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Iv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Sr.ROTATE:if(this.enableRotate===!1){this.state=gt.NONE;break}this._handleTouchStartRotate(n),this.state=gt.TOUCH_ROTATE;break;case Sr.PAN:if(this.enablePan===!1){this.state=gt.NONE;break}this._handleTouchStartPan(n),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Sr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=gt.TOUCH_DOLLY_PAN;break;case Sr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent($d)}function Uv(n){switch(this._trackPointer(n),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=gt.NONE}}function Nv(n){this.enabled!==!1&&n.preventDefault()}function Fv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ov(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new oi;l.morphTargetsRelative=o;let c=0;for(let d=0;d<n.length;++d){const u=n[d];let h=0,g=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in u.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(u.attributes[x]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in u.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(u.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,d),c+=x}}if(t){let d=0;const u=[];for(let h=0;h<n.length;++h){const g=n[h].index;for(let x=0;x<g.count;++x)u.push(g.getX(x)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(const d in r){const u=Eh(r[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in a){const u=a[d][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){const g=[];for(let f=0;f<a[d].length;++f)g.push(a[d][f][h]);const x=Eh(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(x)}}}return l}function Eh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=d.isInterleavedBufferAttribute?ai:d.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new e(r),o=new Oi(a,t,i);let l=0;for(let c=0;c<n.length;++c){const d=n[c];if(d.isInterleavedBufferAttribute){const u=l/t;for(let h=0,g=d.count;h<g;h++)for(let x=0;x<t;x++){const f=d.getComponent(h,x);o.setComponent(h+u,x,f)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}const kv=new Float64Array(1);new Int32Array(kv.buffer);function Vn(n,e,t=1337){let i=n*374761393+e*668265263+t*1442695041|0;return i=(i^i>>>13)*1274126177,((i^i>>>16)>>>0)/4294967295}function rn(n,e=1,t=1,i=!0,s=!1){const r=new a0(n);return r.magFilter=s?wn:Tt,r.minFilter=s?wn:Tt,r.generateMipmaps=!1,r.wrapS=e===1&&t===1&&s?xi:Ea,r.wrapT=e===1&&t===1&&s?xi:Ea,r.repeat.set(e,t),r.colorSpace=i?Bn:ji,r.needsUpdate=!0,r}function an(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return i.imageSmoothingEnabled=!1,[t,i]}function Bv(n){return[n>>16&255,n>>8&255,n&255]}function Bt(n){return Math.max(0,Math.min(255,Math.round(n)))}function Hv(n=3,e=3){const[i,s]=an(64,64),[r,a]=an(64,64),[o,l]=an(64,64),c=s.createImageData(64,64),d=a.createImageData(64,64),u=l.createImageData(64,64);for(let h=0;h<64;h+=1)for(let g=0;g<64;g+=1){const x=(h*64+g)*4,f=g%32,m=h%32,p=f===0||m===0,S=f===1||m===1,R=Vn(g,h,11),E=Vn(Math.floor(g/4),Math.floor(h/4),29),A=Vn(Math.floor(g/8),Math.floor(h/8),47);let y=54+E*14+(R-.5)*10,_=62+E*14+(R-.5)*10,b=74+E*15+(R-.5)*10,O=135+(R-.5)*28,C=212+(R-.5)*24;A>.72?(y*=.82,_*=.85,b*=.89,C=105+R*20):A<.16&&E>.5&&(y+=10,_+=4,b-=4),g>36&&g<58&&h===Math.floor(42+(g-36)*.45+(E>.5?1:0))&&(y-=16,_-=16,b-=16,O=45),p?(y-=26,_-=28,b-=30,O=24,C=245):S&&(y+=9,_+=10,b+=11,O=190),c.data[x]=Bt(y),c.data[x+1]=Bt(_),c.data[x+2]=Bt(b),c.data[x+3]=255,d.data[x]=d.data[x+1]=d.data[x+2]=Bt(O),d.data[x+3]=255,u.data[x]=u.data[x+1]=u.data[x+2]=Bt(C),u.data[x+3]=255}return s.putImageData(c,0,0),a.putImageData(d,0,0),l.putImageData(u,0,0),{map:rn(i,n,e,!0),bumpMap:rn(r,n,e,!1),roughnessMap:rn(o,n,e,!1)}}function Gv(n=2,e=1){const[s,r]=an(64,64),[a,o]=an(64,64),l=r.createImageData(64,64),c=o.createImageData(64,64);for(let d=0;d<64;d+=1)for(let u=0;u<64;u+=1){const h=(d*64+u)*4,g=Vn(u,d,71),x=Vn(Math.floor(u/4),Math.floor(d/4),83),f=Vn(Math.floor(u/2),3,97),m=u%32===0||d%21===0,p=(u%32===4||u%32===28)&&(d%21===4||d%21===17);let S=82+x*14+(g-.5)*10,R=88+x*13+(g-.5)*10,E=92+x*12+(g-.5)*10,A=135+(g-.5)*24;if(d<9){const y=.72+d/9*.28;S*=y,R*=y,E*=y}if(f>.78&&d<38*f){const y=1-d/(38*f);S+=18*y,R-=10*y,E-=20*y}if(d>49){const y=(d-49)/15;S=S*(1-y*.35)+46*(y*.35),R=R*(1-y*.42)+38*(y*.42),E=E*(1-y*.45)+32*(y*.45)}m?(S-=24,R-=26,E-=26,A=40):(u%32===1||d%21===1)&&(S+=8,R+=8,E+=8,A=178),p&&(S=56,R=58,E=62,A=225),l.data[h]=Bt(S),l.data[h+1]=Bt(R),l.data[h+2]=Bt(E),l.data[h+3]=255,c.data[h]=c.data[h+1]=c.data[h+2]=Bt(A),c.data[h+3]=255}return r.putImageData(l,0,0),o.putImageData(c,0,0),{map:rn(s,n,e,!0),bumpMap:rn(a,n,e,!1)}}function Vv(){const[e,t]=an(64,64),[i,s]=an(64,64),r=t.createImageData(64,64),a=s.createImageData(64,64);for(let o=0;o<64;o+=1)for(let l=0;l<64;l+=1){const c=(o*64+l)*4,d=l%4===0?16:l%4===2?-18:0,u=Vn(l,o,211),h=l>=26&&l<=52&&o>=34&&o<=54,g=l<3||l>60||o<3||o>60,x=Vn(Math.floor(l/3),Math.floor(o/5),227)>.72||o>50;let f=92+d+(u-.5)*12,m=98+d+(u-.5)*12,p=104+d+(u-.5)*12,S=128+d*4;h?(f=104+(u-.5)*12,m=86+(u-.5)*10,p=72+(u-.5)*10,S=215,(l===26||l===52||o===34||o===54)&&(f-=32,m-=32,p-=32,S=60)):x&&(f+=24,m-=4,p-=16),o>=16&&o<=20&&l>=10&&l<=54&&(f=198+(u-.5)*18,m=136+(u-.5)*14,p=34+(u-.5)*8),g&&(f=52,m=56,p=62,S=230),r.data[c]=Bt(f),r.data[c+1]=Bt(m),r.data[c+2]=Bt(p),r.data[c+3]=255,a.data[c]=a.data[c+1]=a.data[c+2]=Bt(S),a.data[c+3]=255}return t.putImageData(r,0,0),s.putImageData(a,0,0),{map:rn(e,1,1,!0),bumpMap:rn(i,1,1,!1)}}function Ya(n=3883597,e=.24,t=!0){const[s,r]=an(64,64),[a,o]=an(64,64),[l,c,d]=Bv(n),u=r.createImageData(64,64),h=o.createImageData(64,64);for(let g=0;g<64;g+=1)for(let x=0;x<64;x+=1){const f=(g*64+x)*4,m=Vn(x,g,307),p=Vn(Math.floor(x/6),Math.floor(g/3),313);let S=l+(m-.5)*16,R=c+(m-.5)*16,E=d+(m-.5)*16,A=128+(m-.5)*28;p>1-e&&(S+=34,R+=6,E-=12,A+=18),(g===0||g===63||x===0||x===63)&&(S-=14,R-=14,E-=14,A=70),u.data[f]=Bt(S),u.data[f+1]=Bt(R),u.data[f+2]=Bt(E),u.data[f+3]=255,h.data[f]=h.data[f+1]=h.data[f+2]=Bt(A),h.data[f+3]=255}return r.putImageData(u,0,0),t&&o.putImageData(h,0,0),{map:rn(s,1,1,!0),bumpMap:t?rn(a,1,1,!1):void 0}}function Wv(n=2,e=3,t=!0){const[s,r]=an(32,32),[a,o]=an(32,32),l=r.createImageData(32,32),c=o.createImageData(32,32);for(let d=0;d<32;d+=1)for(let u=0;u<32;u+=1){const h=(d*32+u)*4,g=u%4===0||d%4===0||u===31||d===31,x=u<2||d<2||u>29||d>29,f=Vn(u,d,401);if(x||g){const m=f>.78?16:0;l.data[h]=Bt(72+m+(f-.5)*14),l.data[h+1]=Bt(78+(f-.5)*14),l.data[h+2]=Bt(88+(f-.5)*14),c.data[h]=c.data[h+1]=c.data[h+2]=225}else l.data[h]=10,l.data[h+1]=14,l.data[h+2]=20,c.data[h]=c.data[h+1]=c.data[h+2]=20;l.data[h+3]=255,c.data[h+3]=255}return r.putImageData(l,0,0),t&&o.putImageData(c,0,0),{map:rn(s,n,e,!0),bumpMap:t?rn(a,n,e,!1):void 0}}function Xv(){const[n,e]=an(64,16);e.fillStyle="#eab308",e.fillRect(0,0,64,16),e.fillStyle="#18181b";for(let t=-16;t<80;t+=16)e.beginPath(),e.moveTo(t,0),e.lineTo(t+8,0),e.lineTo(t,16),e.lineTo(t-8,16),e.closePath(),e.fill();for(let t=0;t<16;t+=1)for(let i=0;i<64;i+=1)Vn(i,t,509)>.84&&(e.fillStyle="rgba(20, 18, 16, 0.35)",e.fillRect(i,t,1,1));return rn(n,2,1,!0)}function Yv(){const[n,e]=an(32,32);for(let t=0;t<32;t+=1)for(let i=0;i<32;i+=1){const s=(i+t)%2===0?6:-6,r=t%11===0?-12:0,a=(Vn(i,t,601)-.5)*10;e.fillStyle=`rgb(${Bt(88+s+r+a)}, ${Bt(98+s+r+a)}, ${Bt(72+s+r+a)})`,e.fillRect(i,t,1,1)}return rn(n,2,2,!0)}function qv(){const[n,e]=an(32,40);e.fillStyle="#c8be9d",e.fillRect(0,0,32,40),e.fillStyle="rgba(215, 200, 150, 0.75)",e.fillRect(10,0,12,4),e.fillStyle="#332e26",e.fillRect(4,7,24,3);for(let t=13;t<34;t+=4)e.fillStyle=t===21?"#8b2f24":"#4a4338",e.fillRect(5,t,10+Math.floor(Vn(t,1,709)*13),2);return rn(n,1,1,!0)}function $v(){const[e,t]=an(64,64),i=t.createRadialGradient(64/2,64/2,4,64/2,64/2,64/2);return i.addColorStop(0,"rgba(0, 0, 0, 0.58)"),i.addColorStop(.65,"rgba(0, 0, 0, 0.25)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),rn(e,1,1,!1,!0)}function Kv(){const[e,t]=an(64,64),i=t.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);return i.addColorStop(0,"rgba(255, 255, 255, 0.92)"),i.addColorStop(.38,"rgba(255, 255, 255, 0.44)"),i.addColorStop(.72,"rgba(255, 255, 255, 0.12)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),rn(e,1,1,!0,!0)}function Zv(){const[n,e]=an(32,24);e.fillStyle="#131820",e.fillRect(0,0,32,24);for(let t=2;t<22;t+=4)e.fillStyle="#3b424d",e.fillRect(2,t,28,2),e.fillStyle="#556070",e.fillRect(2,t,28,1);return e.strokeStyle="#475569",e.lineWidth=2,e.strokeRect(1,1,30,22),rn(n,1,1,!0)}function Jv(n,e,t,i){const[a,o]=an(128,44);o.fillStyle=e,o.fillRect(0,0,128,44),o.fillStyle="#0c1118",o.fillRect(0,0,128,4),o.fillRect(0,40,128,4),o.fillStyle=i,o.fillRect(4,6,8,32),o.fillRect(116,6,8,32),o.fillStyle="rgba(0,0,0,0.22)",o.fillRect(0,14,128,2),o.fillRect(0,30,128,2),o.fillStyle=t,o.font="bold 20px monospace",o.textAlign="center",o.textBaseline="middle",o.fillText(n,128/2,44/2+1),o.fillStyle="#64748b";for(const l of[16,110])for(const c of[9,33])o.fillRect(l,c,2,2);return rn(a,1,1,!0)}function Qv(n){const[e,t]=an(24,42);t.clearRect(0,0,24,42);const i=n===0?"#111824":n===1?"#171d29":"#141720",s=n===0?"#4a5d75":n===1?"#7c5333":"#3a5c66",r=n===1?10:9;return t.fillStyle=i,t.fillRect(r,n===2?9:4,6,7),t.fillStyle=s,t.fillRect(r,n===2?9:4,6,2),n===2?(t.fillStyle=i,t.fillRect(6,16,11,13),t.fillRect(5,29,5,11),t.fillRect(12,29,5,11),t.fillStyle=s,t.fillRect(6,16,11,2),t.fillRect(5,18,2,8)):(t.fillStyle=i,t.fillRect(6,12,12,15),n===1?(t.fillRect(4,14,3,9),t.fillRect(17,14,4,7),t.fillStyle="#c88d42",t.fillRect(19,17,3,3)):(t.fillRect(4,13,3,12),t.fillRect(17,13,3,12)),t.fillStyle=s,t.fillRect(6,12,12,2),t.fillRect(6,12,2,14),t.fillStyle=i,t.fillRect(7,27,4,14),t.fillRect(13,27,4,14)),rn(e,1,1,!0)}const hn=.42,Yr=[{id:"bunk",title:"UNIT 0 · SLEEP CUBBY",x0:-2.2,x1:1.6,z0:-2.4,z1:2.8,floorY:0},{id:"granny",title:"SOUP PLAZA · GRANNY TANG'S",x0:2.02,x1:9.6,z0:-3.2,z1:2.8,floorY:0},{id:"buck",title:"LOWER MARKET · BUCK'S STALL",x0:10.02,x1:19.2,z0:-3.8,z1:3.4,floorY:0},{id:"caisson",title:"CAISSON STAGING YARD",x0:19.62,x1:27.6,z0:-3,z1:3,floorY:0},{id:"pump_bay",title:"TURBINE HALL · 0-E",x0:28.02,x1:34.8,z0:-3.6,z1:3,floorY:0},{id:"control",title:"CONTROL OVERLOOK",x0:35.22,x1:40.6,z0:-2.4,z1:2.6,floorY:.45},{id:"relay_hub",title:"EAST POWER RELAY",x0:41.02,x1:47.4,z0:-3.2,z1:2.6,floorY:.65},{id:"util",title:"UTILITY STASH NOOK",x0:2.02,x1:4.4,z0:-6.8,z1:-3.62,floorY:0},{id:"pipe",title:"PIPE SEAM CATWALK",x0:4.82,x1:9.6,z0:-6.8,z1:-3.62,floorY:.35},{id:"tenement",title:"COFFIN-BUNK ALLEY",x0:10.02,x1:19.2,z0:-8.6,z1:-4.22,floorY:.4},{id:"sec_hall",title:"SECURITY CATWALK",x0:19.62,x1:27.6,z0:-7.2,z1:-3.42,floorY:.3},{id:"lift",title:"LIFT F14 · HOIST TOWER",x0:28.02,x1:34.8,z0:-9.4,z1:-4.02,floorY:.55},{id:"scrap_yard",title:"UPPER SCRAP YARD",x0:10.02,x1:19.2,z0:-14.2,z1:-9.02,floorY:.6},{id:"night_market",title:"UPPER NIGHT MARKET",x0:19.62,x1:27.6,z0:-13.6,z1:-7.62,floorY:.65},{id:"black_doc",title:"PATCH-DOC CLINIC",x0:28.02,x1:34.8,z0:-14.8,z1:-9.82,floorY:.7},{id:"foundry",title:"WEST SALVAGE FOUNDRY",x0:-7.8,x1:-2.62,z0:3.22,z1:12.2,floorY:-.15},{id:"filter",title:"WEST RIM WATERWORKS",x0:-2.2,x1:9.6,z0:3.22,z1:7.6,floorY:-.3},{id:"cistern",title:"TOXIC CISTERN BASIN",x0:10.02,x1:19.2,z0:3.82,z1:9.6,floorY:-.4},{id:"culvert",title:"DEEP DRAINAGE CULVERT",x0:19.62,x1:27.6,z0:3.42,z1:8,floorY:-.35},{id:"medbay",title:"MED-BAY DRAIN",x0:28.02,x1:34.8,z0:3.42,z1:7.6,floorY:-.15},{id:"valves",title:"VALVE PIT · SUB-DECK",x0:35.22,x1:40.6,z0:3.02,z1:7.2,floorY:-.25},{id:"bio_sump",title:"FUNGAL BIO-SUMP",x0:41.02,x1:47.4,z0:3.02,z1:8.6,floorY:-.55},{id:"hydro_deck",title:"HANGING HYDROPONICS",x0:-2.2,x1:9.6,z0:8.02,z1:12.8,floorY:-.5},{id:"barge_dock",title:"CHASM BARGE DOCK",x0:10.02,x1:19.2,z0:10.02,z1:14.6,floorY:-.65}],Mt=Object.fromEntries(Yr.map(n=>[n.id,n]));function Rn(n,e,t,i,s,r,a,o){const l=Math.max(.45,s*.5-.14);return{id:n,label:e,axis:"x",x:t,z:i,width:s,initialState:r,rooms:a,lockHint:o,passBox:{x0:t-l,x1:t+l,z0:i-.64,z1:i+.64},approaches:[{x:t,z:i-1.02},{x:t,z:i+1.02}]}}function Jt(n,e,t,i,s,r,a,o){const l=Math.max(.45,s*.5-.14);return{id:n,label:e,axis:"z",x:t,z:i,width:s,initialState:r,rooms:a,lockHint:o,passBox:{x0:t-.64,x1:t+.64,z0:i-l,z1:i+l},approaches:[{x:t-1,z:i},{x:t+1,z:i}]}}const rs=[Jt("d_bunk_granny","Cubby Hatch",1.81,0,1.44,"closed",["bunk","granny"]),Rn("d_granny_pipe","Catwalk Ladder Hatch",7.2,-3.41,1.46,"closed",["pipe","granny"]),Jt("d_pipe_util","Utility Stash Door",4.61,-5.2,1.28,"locked",["util","pipe"],"chalk_code"),Rn("d_granny_filter","Waterworks Steps",5.6,3.01,2,"open",["granny","filter"]),Jt("d_pipe_tenement","Alley Duct Hatch",9.81,-5.5,1.4,"locked",["pipe","tenement"],"chalk_code"),Jt("d_granny_buck","Market Shutter Arch",9.81,-.2,2.6,"open",["granny","buck"]),Jt("d_filter_cistern","Cistern Airlock",9.81,5.7,1.5,"closed",["filter","cistern"]),Rn("d_tenement_buck","Alley Stair Hatch",12.4,-4.01,1.56,"closed",["tenement","buck"]),Rn("d_buck_cistern","Basin Overlook Steps",14.6,3.61,2.1,"open",["buck","cistern"]),Jt("d_tenement_sec","Security Duct Door",19.41,-5.7,1.42,"closed",["tenement","sec_hall"]),Jt("d_buck_caisson","Yard Blast Arch",19.41,0,2.2,"closed",["buck","caisson"]),Jt("d_cistern_culvert","Culvert Drop Hatch",19.41,5.8,1.5,"closed",["cistern","culvert"]),Rn("d_sec_caisson","Staging Steps",23.6,-3.21,1.8,"open",["sec_hall","caisson"]),Rn("d_caisson_culvert","Culvert Steps",23.6,3.21,1.9,"open",["caisson","culvert"]),Jt("d_sec_lift","Hoist Back-Stair Hatch",27.81,-5.6,1.44,"locked",["sec_hall","lift"],"sec_override"),Jt("d_caisson_pump","Turbine Blast Door",27.81,0,1.8,"closed",["caisson","pump_bay"]),Jt("d_culvert_medbay","Med-Bay Drain Door",27.81,5.5,1.48,"closed",["culvert","medbay"]),Rn("d_lift_pump","Lift Service Hatch",31.4,-3.81,1.5,"locked",["lift","pump_bay"],"act1_done"),Rn("d_pump_medbay","Med-Bay North Door",31.4,3.21,1.5,"closed",["pump_bay","medbay"]),Jt("d_pump_control","Control Bunker Door",35.01,.1,1.54,"closed",["pump_bay","control"]),Jt("d_medbay_valves","Valve Pit Door",35.01,5.1,1.46,"closed",["medbay","valves"]),Rn("d_control_valves","Control Flank Hatch",37.6,2.81,1.44,"locked",["control","valves"],"builder_code"),Jt("d_foundry_filter","Foundry Gate",-2.41,3.95,1.35,"closed",["foundry","filter"]),Jt("d_foundry_hydro","Hydro Access Hatch",-2.41,10.2,1.7,"closed",["foundry","hydro_deck"]),Rn("d_filter_hydro","Grow-Deck Steps",3.8,7.81,1.9,"closed",["filter","hydro_deck"]),Jt("d_hydro_barge","Dock Gantry Door",9.81,11.4,1.9,"closed",["hydro_deck","barge_dock"]),Rn("d_cistern_barge","Barge Overlook Hatch",14.6,9.81,2,"closed",["cistern","barge_dock"]),Rn("d_ten_scrap","Scrap Yard Ladder",13.9,-8.81,1.5,"closed",["tenement","scrap_yard"]),Jt("d_scrap_nmarket","Night Market Arch",19.41,-11.6,2.2,"open",["scrap_yard","night_market"]),Rn("d_sec_nmarket","Upper Market Steps",24.45,-7.41,1.4,"closed",["sec_hall","night_market"]),Jt("d_nmarket_doc","Clinic Curtain Door",27.81,-11.6,1.6,"closed",["night_market","black_doc"]),Rn("d_lift_doc","Clinic Hoist Hatch",28.72,-9.61,1.2,"locked",["lift","black_doc"],"sec_override"),Jt("d_control_relay","Relay Bulkhead",40.81,2,1.25,"closed",["control","relay_hub"]),Jt("d_valves_biosump","Bio-Sump Airlock",40.81,5.2,1.6,"closed",["valves","bio_sump"]),Rn("d_relay_biosump","Cooling Catwalk Hatch",44.2,2.81,1.7,"closed",["relay_hub","bio_sump"])],jv=[{x0:-2.15,x1:-.05,z0:-2.35,z1:-1.18},{x0:-.05,x1:.72,z0:-2.35,z1:-1.65},{x0:-2.1,x1:-1.2,z0:-.45,z1:.65},{x0:-2.02,x1:-1.32,z0:1.4,z1:2.25},{x0:.78,x1:1.32,z0:-2.1,z1:-1.52},{x0:2.75,x1:5.85,z0:-3.05,z1:-1.65},{x0:5.55,x1:7.25,z0:.6,z1:1.95},{x0:8.55,x1:9.35,z0:-2.75,z1:-1.95},{x0:2.32,x1:3.35,z0:-6.58,z1:-5.7},{x0:6.2,x1:8.6,z0:-6.72,z1:-5.85},{x0:-2.1,x1:-.9,z0:4.7,z1:7.45},{x0:.9,x1:2.3,z0:3.45,z1:4.45},{x0:3.85,x1:4.65,z0:3.35,z1:4.15},{x0:10.5,x1:12.95,z0:-8.5,z1:-7.15},{x0:14.8,x1:17.6,z0:-8.5,z1:-7.15},{x0:17.85,x1:18.95,z0:-8.45,z1:-7.35},{x0:13.3,x1:16.45,z0:-3.65,z1:-2.15},{x0:10.55,x1:11.7,z0:1.85,z1:2.95},{x0:17.4,x1:18.65,z0:1.75,z1:2.9},{x0:10.35,x1:11.15,z0:-3.55,z1:-2.75},{x0:12.1,x1:17.15,z0:5.5,z1:7.95},{x0:10.35,x1:11.35,z0:4.15,z1:5.05},{x0:21.8,x1:23.8,z0:-7.08,z1:-6.12},{x0:25.1,x1:26.6,z0:-7.08,z1:-6.15},{x0:21.2,x1:22.7,z0:-1.65,z1:-.75},{x0:24.8,x1:26.3,z0:.75,z1:1.65},{x0:26.1,x1:27.25,z0:-2.6,z1:-1.55},{x0:21.8,x1:25.2,z0:6.75,z1:7.82},{x0:29.4,x1:33.4,z0:-9.3,z1:-8.3},{x0:29.2,x1:30.8,z0:-3.25,z1:-1.9},{x0:32.1,x1:33.5,z0:-.65,z1:.85},{x0:29,x1:30.5,z0:4.5,z1:6.05},{x0:32.8,x1:34.3,z0:3.65,z1:4.6},{x0:38.65,x1:40.35,z0:-2.05,z1:1.35},{x0:36.2,x1:38,z0:4.75,z1:6.2},{x0:38.85,x1:40.25,z0:5.85,z1:7.05},{x0:-7.5,x1:-5.4,z0:3.6,z1:5.3},{x0:-7.4,x1:-5.8,z0:8.8,z1:10.6},{x0:10.8,x1:13,z0:-13.6,z1:-11.9},{x0:16,x1:18.2,z0:-13.6,z1:-12.1},{x0:20.6,x1:23.1,z0:-13.2,z1:-11.8},{x0:24.4,x1:26.8,z0:-13.2,z1:-11.9},{x0:29.2,x1:31.2,z0:-14.2,z1:-12.6},{x0:32.8,x1:34.3,z0:-14.1,z1:-12.9},{x0:42.4,x1:44,z0:-2.6,z1:-.9},{x0:45.2,x1:46.8,z0:-2.6,z1:-.9},{x0:42.2,x1:46,z0:5,z1:6.7},{x0:-.8,x1:2,z0:9.8,z1:11.4},{x0:5.2,x1:8,z0:9.8,z1:11.4},{x0:11.2,x1:13.6,z0:12.2,z1:13.8},{x0:16.2,x1:18.4,z0:12.3,z1:13.9}];function nl(n,e){for(const t of Yr)if(n>=t.x0-.16&&n<=t.x1+.16&&e>=t.z0-.16&&e<=t.z1+.16)return t;return null}function Vo(n,e){for(const i of rs){if(i.rooms.length!==2||!i.passBox)continue;const s=i.passBox;if(n>=s.x0&&n<=s.x1&&e>=s.z0&&e<=s.z1){const r=Mt[i.rooms[0]].floorY,a=Mt[i.rooms[1]].floorY;if(Math.abs(r-a)<.005)return r;const o=Mt[i.rooms[0]],l=Mt[i.rooms[1]];if(i.axis==="x"){const h=o.z0<l.z0?o:l,g=o.z0<l.z0?l:o,x=Math.max(0,Math.min(1,(e-s.z0)/Math.max(.01,s.z1-s.z0)));return h.floorY+(g.floorY-h.floorY)*x}const c=o.x0<l.x0?o:l,d=o.x0<l.x0?l:o,u=Math.max(0,Math.min(1,(n-s.x0)/Math.max(.01,s.x1-s.x0)));return c.floorY+(d.floorY-c.floorY)*u}}const t=nl(n,e);return t?t.floorY:0}const Or=.42,Kd=-7.8,Zd=-14.8,mi=Math.ceil((47.4-Kd)/Or)+1,Wo=Math.ceil((14.6-Zd)/Or)+1;function wh(n,e){return[Math.max(0,Math.min(mi-1,Math.round((n-Kd)/Or))),Math.max(0,Math.min(Wo-1,Math.round((e-Zd)/Or)))]}function wo(n,e){return{x:Kd+n*Or,z:Zd+e*Or}}function Th(n,e,t){return n>=t.x0&&n<=t.x1&&e>=t.z0&&e<=t.z1}function To(n,e,t){let i=!1;for(const s of rs)if(s.passBox&&t[s.id]==="open"&&Th(n,e,s.passBox)){i=!0;break}if(!i){for(const s of Yr)if(n>=s.x0+.28&&n<=s.x1-.28&&e>=s.z0+.28&&e<=s.z1-.28){i=!0;break}}if(!i)return!1;for(const s of jv)if(Th(n,e,s))return!1;return!0}function eM(n,e,t){const[i,s]=wh(n.x,n.z);let[r,a]=wh(e.x,e.z);const o=s*mi+i,l=wo(r,a);if(!To(l.x,l.z,t)){let p=!1;for(let S=1;S<=3&&!p;S+=1)for(let R=-S;R<=S&&!p;R+=1)for(let E=-S;E<=S&&!p;E+=1){const A=r+E,y=a+R;if(A<0||y<0||A>=mi||y>=Wo)continue;const _=wo(A,y);To(_.x,_.z,t)&&(r=A,a=y,p=!0)}if(!p)return[]}const c=a*mi+r;if(c===o)return[];const d=[o],u=new Int32Array(mi*Wo);u.fill(-1),u[o]=o;const h=[[1,0],[-1,0],[0,1],[0,-1]];let g=0,x=!1;for(;g<d.length;){const p=d[g++];if(p===c){x=!0;break}const S=p%mi,R=(p-S)/mi;for(const[E,A]of h){const y=S+E,_=R+A;if(y<0||_<0||y>=mi||_>=Wo)continue;const b=_*mi+y;if(u[b]!==-1)continue;const O=wo(y,_);To(O.x,O.z,t)&&(u[b]=p,d.push(b))}}if(!x)return[];const f=[];let m=c;for(;m!==o;){const p=m%mi,S=(m-p)/mi;f.push(wo(p,S)),m=u[m]}return f.reverse(),To(e.x,e.z,t)&&f.length>0&&(f[f.length-1]={x:e.x,z:e.z}),f}const tM={bunk:{color:16498468,intensity:6.4,x:-.25,y:2.35,z:-.1,dist:8.5},granny:{color:16096779,intensity:7.4,x:5.5,y:2.6,z:-.4,dist:12},util:{color:16498468,intensity:4.6,x:3.2,y:2.2,z:-5.2,dist:7},pipe:{color:9741240,intensity:5.4,x:7.2,y:2.75,z:-5.2,dist:10},filter:{color:2282478,intensity:6.2,x:2.6,y:2.1,z:5.3,dist:13},tenement:{color:16347926,intensity:6.6,x:14.5,y:2.8,z:-6.2,dist:12.5},buck:{color:16498468,intensity:7.6,x:14.6,y:2.65,z:-.2,dist:13.5},cistern:{color:1096065,intensity:7.2,x:14.6,y:2,z:6.5,dist:13},sec_hall:{color:16347926,intensity:6.2,x:23.6,y:2.7,z:-5.3,dist:11.5},caisson:{color:16096779,intensity:6.8,x:23.6,y:2.55,z:0,dist:12.5},culvert:{color:3718648,intensity:5.6,x:23.6,y:2.05,z:5.7,dist:11.5},lift:{color:16638023,intensity:7.8,x:31.4,y:3.05,z:-6.5,dist:13},pump_bay:{color:16347926,intensity:6.8,x:31.4,y:2.6,z:-.3,dist:12},medbay:{color:16478597,intensity:5.8,x:31.4,y:2.25,z:5.4,dist:11},control:{color:16007006,intensity:6.8,x:37.8,y:2.85,z:.1,dist:11},valves:{color:15381256,intensity:5.8,x:37.8,y:2.15,z:5.1,dist:10.5},foundry:{color:16347926,intensity:7.4,x:-5.2,y:2.35,z:7.6,dist:12.5},scrap_yard:{color:16096779,intensity:6.6,x:14.6,y:3.1,z:-11.6,dist:12.5},night_market:{color:15485081,intensity:7,x:23.6,y:3.1,z:-10.8,dist:12.5},black_doc:{color:440020,intensity:6.8,x:31.4,y:3.2,z:-12.3,dist:12},relay_hub:{color:16638023,intensity:7.2,x:44.2,y:3.1,z:-.3,dist:12},bio_sump:{color:1096065,intensity:6.8,x:44.2,y:1.95,z:5.8,dist:12},hydro_deck:{color:4906624,intensity:6.6,x:3.7,y:2,z:10.4,dist:13},barge_dock:{color:16096779,intensity:6.8,x:14.6,y:1.9,z:12.3,dist:13}},nn=Math.PI/2,Pi=n=>Mt[n].floorY;function F(n,e,t,i,s,r,a,o,l){return{room:n,x:e,y:Pi(n)+t,z:i,w:s,h:r,d:a,mat:o,...l}}function Le(n,e,t,i,s,r,a,o,l){return{room:n,x:e,y:Pi(n)+t,z:i,w:s,h:r,d:a,mat:o,shape:"cyl",...l}}function $i(n,e,t,i,s,r,a,o){return{room:n,x:e,y:Pi(n)+t,z:i,w:s,h:r,d:.02,mat:a,shape:"plane",...o}}function Ye(n,e,t,i,s,r){return F(n,e,.014,t,i,.022,s,r)}function ac(n,e,t,i=.72,s=3.4){return[F(n,e,s/2,t,i,s,i,"pipe",{castShadow:!0,inspect:"Load-bearing Spire mega-column carrying forty tiers overhead."}),F(n,e,.16,t,i+.14,.32,i+.14,"steel"),F(n,e,.65,t,i+.08,.22,i+.08,"hazard"),F(n,e,1.85,t,i+.1,.12,i+.1,"copper"),F(n,e,s-.1,t,i+.16,.2,i+.16,"steel"),Le(n,e+i*.52,s*.5,t,.12,s,.12,"copper")]}function Ah(n,e,t,i,s=1,r){const a=[F(n,e,1.38,t,i,2.76,1.18,"dark",{castShadow:!0,inspect:r})],o=Math.max(2,Math.round(i/1.15)),l=(i-.12)/o,c=["glowAmber","glowOrange","glowCyan"];for(let u=0;u<3;u+=1){const h=.18+u*.86;a.push(F(n,e,h-.05,t+.04,i+.04,.08,1.24,"steel"));for(let g=0;g<o;g+=1){const x=e-i/2+.06+(g+.5)*l,f=(s+u*5+g*3)%3!==0;a.push(F(n,x,h+.34,t+.6,l-.1,.68,.05,(u+g)%2===0?"rust":"slate")),a.push(F(n,x-l*.12,h+.34,t+.63,l*.42,.24,.03,f?c[(s+u+g)%3]:"dark")),u===0&&a.push(F(n,x,h+.12,t+.61,l-.16,.14,.04,"blanket"))}}const d=e+i*.36;a.push(F(n,d-.14,1.25,t+.68,.04,2.48,.04,"steel")),a.push(F(n,d+.14,1.25,t+.68,.04,2.48,.04,"steel"));for(let u=0;u<6;u+=1)a.push(F(n,d,.35+u*.4,t+.68,.28,.035,.035,"steel"));return a}function Nt(n,e,t,i,s,r=.2,a="pipe"){const o=t-e,l=(e+t)/2,c=[Le(n,l,i,s,r,o,r,a,{rotZ:nn})],d=Math.max(1.6,o/4);for(let u=e+.55;u<t-.3;u+=d)c.push(Le(n,u,i,s,r+.1,.09,r+.1,"steel",{rotZ:nn})),c.push(F(n,u,i,s-r*.55,.1,r+.12,.22,"steel"));return c}function Ti(n,e,t,i=.2,s=3.1,r="pipe"){return[Le(n,e,s/2,t,i,s,i,r),Le(n,e,.12,t,i+.12,.24,i+.14,"steel"),Le(n,e,1.4,t,i+.1,.09,i+.1,"steel"),Le(n,e,2.6,t,i+.1,.09,i+.1,"steel")]}function On(n,e,t,i,s=.82,r=.48,a=0){return[F(n,e,t,i,a?.08:s+.14,r+.12,a?s+.14:.08,"steel"),$i(n,e+(a?a>0?.05:-.05:0),t,i+(a?0:.05),s,r,"vent",{rotY:a})]}function Ke(n,e,t,i,s="glowAmber",r=0){const a=r===0?0:r>0?.1:-.1,o=r===0?.1:0;return[F(n,e,t,i,r?.06:.16,.28,r?.16:.06,"steel"),F(n,e+a*.6,t+.1,i+o*.6,.16,.06,.16,"dark"),Le(n,e+a,t-.04,i+o,.13,.18,.13,s),Le(n,e+a,t-.14,i+o,.15,.04,.15,"steel")]}function sa(n,e,t,i,s="glowAmber"){const r=Math.abs(t-i),a=(t+i)/2;return[F(n,e,2.66,i+(t>i?.05:-.05),.2,.34,.08,"steel"),F(n,e,2.72,a,.08,.08,r,"steel"),Le(n,e,2.52,t,.03,.36,.03,"steel"),Le(n,e,2.34,t,.14,.1,.28,"steel"),Le(n,e,2.22,t,.14,.16,.14,s)]}function Cn(n,e,t,i="rust",s=.86,r=.48,a){return[Le(n,e,s/2,t,r,s,r,i,{castShadow:!0,inspect:a}),Le(n,e,s*.28,t,r+.04,.06,r+.04,"steel"),Le(n,e,s*.72,t,r+.04,.06,r+.04,"steel"),Le(n,e,s+.02,t,r-.04,.04,r-.04,"dark")]}function zn(n,e,t,i,s,r,a,o="wood",l){const c=t+r/2;return[F(n,e,c,i,s,r,a,o,{castShadow:t===0,inspect:l}),F(n,e,c,i,s+.04,r+.02,.07,"steel"),F(n,e,c,i,.07,r+.02,a+.04,"steel")]}function ra(n,e,t,i="wood"){return[Le(n,e,.44,t,.34,.07,.34,i),F(n,e-.09,.21,t-.09,.045,.42,.045,"steel"),F(n,e+.09,.21,t-.09,.045,.42,.045,"steel"),F(n,e-.09,.21,t+.09,.045,.42,.045,"steel"),F(n,e+.09,.21,t+.09,.045,.42,.045,"steel")]}function aa(n,e,t,i,s=.4,r="wood"){const a=i*.38;return[F(n,e,.42,t,i,.075,s,r,{castShadow:!0}),F(n,e-a,.2,t,.07,.4,s*.85,"steel"),F(n,e+a,.2,t,.07,.4,s*.85,"steel"),F(n,e,.14,t,i*.72,.05,.06,"steel")]}function nM(n,e,t,i){const s=[F(n,e,.04,t,.68,.08,.44,"steel",{inspect:i}),F(n,e,.34,t+.04,.46,.34,.2,"glowOrange")];for(let r=0;r<6;r+=1)s.push(F(n,e-.25+r*.1,.38,t,.055,.62,.32,"red"));return s}function Fs(n,e,t,i,s,r="copper"){return[{room:n,x:e,y:Pi(n)+t,z:i,w:s,h:s*.18,d:s,mat:r,shape:"torus"},F(n,e,t,i,s-.06,.045,.045,r),F(n,e,t,i,.045,s-.06,.045,r),Le(n,e,t,i-.12,.08,.24,.08,"steel",{rotX:nn})]}const iM=[...Nt("util",2.1,4.35,2.38,-6.58,.18,"pipe"),F("util",3.75,1.72,-6.64,.85,.06,.28,"steel"),Le("util",3.58,1.88,-6.64,.18,.26,.18,"amber"),F("util",3.95,1.85,-6.64,.26,.2,.2,"olive"),...Ke("util",3.5,2,-6.78,"glowAmber"),...Cn("util",2.48,-4.05,"rust",.68,.4,"Spare gasket grease drum."),Ye("util",3.85,-5.2,.92,1.2,"dark"),...Nt("pipe",4.9,9.5,2.38,-6.55,.24,"pipe"),...Nt("pipe",4.9,9.5,1.72,-6.48,.2,"copper"),...Nt("pipe",4.9,9.5,.95,-6.36,.26,"pipe"),...Ti("pipe",5.2,-6.5,.22),...Ti("pipe",9.2,-6.5,.22),...Fs("pipe",6.4,.95,-6.08,.42,"copper"),...Fs("pipe",8,1.72,-6.2,.36,"red"),...Ke("pipe",7.2,2.05,-6.76,"glowAmber"),...On("pipe",6,2.02,-6.76,.78,.44),Ye("pipe",7.2,-4.05,1.4,.68,"hazard"),Ye("pipe",9.15,-5.5,.88,1.25,"dark"),...ac("granny",8.95,-2.35,.76,4.4),...Nt("granny",2.1,9.5,2.7,-2.98,.22,"pipe"),...Ke("granny",2.55,2.05,-3.16,"glowAmber"),...Ke("granny",6.35,2.05,-3.16,"glowOrange"),...aa("granny",8,2.3,1.45,.38,"wood"),...zn("granny",2.52,0,2.28,.68,.48,.56,"crate","Chili crates & spare ration tins."),...Cn("granny",9.05,2.22,"rust",.82,.46,"Used cooking oil drum."),Ye("granny",2.48,0,.9,1.35,"dark"),Ye("granny",9.3,-.2,.9,2.5,"hazard"),Ye("granny",5.6,2.38,1.8,.78,"dark"),...ac("filter",4.25,3.75,.72,3.4),...Nt("filter",-1.8,9.5,2.55,3.44,.22,"pipe"),...On("filter",2.8,2.06,3.26,.86,.48),...On("filter",7.6,2.06,3.26,.86,.48),...Ke("filter",.4,1.98,3.26,"glowCyan"),...Ke("filter",9.1,1.98,3.26,"glowCyan"),...aa("filter",7.2,3.88,1.8,.42,"wood"),...zn("filter",8.85,0,3.85,.68,.56,.58,"crate","Replacement carbon filter cartridges."),...ra("filter",-.45,6.05,"wood"),Ye("filter",9.05,5.7,.9,1.35,"dark"),$i("filter",1.45,.015,5.9,1.45,.98,"teal",{rotX:-nn}),...Ah("tenement",11.72,-7.85,2.45,1,"Three-tier coffin bunks — rent paid in shifts of eight hours."),...Ah("tenement",16.2,-7.85,2.75,7,"Dozens of workers crammed behind sheet-metal curtains."),...nM("tenement",18.4,-7.9,"Patchy kerosene heater warming an entire stack."),...Nt("tenement",10.1,19.1,2.68,-8.38,.22,"pipe"),...Ti("tenement",10.28,-8.35,.2),...Ke("tenement",10.45,2.02,-8.56,"glowAmber"),...Ke("tenement",12.6,2.02,-8.56,"glowOrange"),...Ke("tenement",18.6,2.02,-8.56,"glowAmber"),...sa("tenement",14.1,-6.2,-8.56,"glowAmber"),Ye("tenement",11.72,-6.65,2.2,.62,"rust"),Ye("tenement",16.2,-6.65,2.5,.62,"rust"),Le("tenement",13.9,.16,-6.65,.34,.32,.24,"pipe",{inspect:"Warm soapy basin shared by twelve bunks."}),F("tenement",18.55,.25,-4.85,.78,.5,.66,"crate",{castShadow:!0,crateLoot:{id:"p3d_ten_crate",money:45,itemId:"med_stim",label:"Alley Footlocker"}}),F("tenement",18.55,.25,-4.5,.8,.08,.04,"hazard"),...ra("tenement",17.55,-6.35,"wood"),Ye("tenement",12.4,-4.65,1.45,.68,"dark"),...ac("buck",10.75,-3.15,.72,3.4),F("buck",14.88,.5,-2.92,3.05,1,1.18,"wood",{castShadow:!0}),F("buck",14.88,.22,-2.31,2.98,.08,.06,"steel"),F("buck",14.88,.76,-2.31,2.98,.08,.06,"steel"),F("buck",14.88,1.04,-2.92,3.16,.09,1.28,"steel"),F("buck",13.45,1.32,-3.38,.09,2.64,.09,"steel"),F("buck",16.3,1.32,-3.38,.09,2.64,.09,"steel"),F("buck",14.88,2.66,-2.8,3.36,.1,1.56,"awning",{rotX:.14,castShadow:!0}),F("buck",14.88,2.54,-2.08,3.38,.12,.06,"amber"),Le("buck",13.5,2.42,-2.18,.03,.28,.03,"steel"),Le("buck",13.5,2.22,-2.18,.22,.28,.2,"glowOrange"),Le("buck",16.26,2.42,-2.18,.03,.28,.03,"steel"),Le("buck",16.26,2.22,-2.18,.22,.28,.2,"glowOrange"),F("buck",13.95,1.28,-2.92,.52,.4,.42,"dark",{inspect:"Cracked CRT tracking Sump IOU rates."}),F("buck",13.95,1.29,-2.7,.4,.28,.03,"glowCyan"),F("buck",14.9,1.2,-2.82,.68,.18,.36,"olive"),F("buck",14.9,1.2,-2.63,.6,.06,.03,"hazard"),Le("buck",15.82,1.22,-2.9,.26,.26,.26,"copper"),F("buck",14.88,1.66,-3.72,2.75,.82,.08,"dark"),F("buck",14.88,2.08,-3.56,2.82,.06,.28,"steel"),F("buck",14.15,1.68,-3.6,.66,.12,.1,"rust"),F("buck",15.45,1.68,-3.6,.74,.1,.1,"brass"),...zn("buck",18.02,0,2.32,.92,.56,.78,"crate","Unclaimed off-world salvage bundles."),...zn("buck",18.02,.56,2.32,.66,.42,.56,"olive"),F("buck",17.52,1.25,2.82,.07,2.5,.07,"steel"),F("buck",18.54,1.25,2.82,.07,2.5,.07,"steel"),F("buck",18.02,2.48,2.35,1.48,.08,1.22,"rust",{rotX:-.14}),...Cn("buck",10.92,2.22,"red",.9,.48,"Salvaged copper valves & coil drums."),...Cn("buck",11.42,2.46,"copper",.76,.44),{room:"buck",x:11.08,y:.14,z:2.75,w:.42,h:.12,d:.42,mat:"brass",shape:"torus",rotX:nn},...Nt("buck",10.1,19.1,2.78,-3.56,.22,"pipe"),...Ti("buck",18.92,-3.52,.22),...On("buck",17.6,2.15,-3.76,.84,.48),...Ke("buck",10.45,2.08,-3.76,"glowAmber"),...Ke("buck",19.16,2.08,-1.65,"glowAmber",-nn),...ra("buck",16.05,-1.65,"wood"),Ye("buck",10.35,-.2,.95,2.45,"hazard"),Ye("buck",18.95,0,.95,2.05,"hazard"),Ye("buck",14.88,-1.85,2.9,.86,"rust"),Ye("buck",14.6,3.05,1.95,.78,"dark"),F("cistern",14.62,.08,6.72,4.78,.16,2.28,"toxic",{inspect:"Caustic green runoff basin — catwalk edges only!"}),F("cistern",14.62,.18,5.52,5.05,.26,.2,"hazard"),F("cistern",14.62,.18,7.92,5.05,.26,.2,"hazard"),F("cistern",12.16,.18,6.72,.2,.26,2.6,"hazard"),F("cistern",17.08,.18,6.72,.2,.26,2.6,"hazard"),Le("cistern",12.16,.5,5.52,.14,.64,.14,"amber"),Le("cistern",17.08,.5,5.52,.14,.64,.14,"amber"),Le("cistern",12.16,.5,7.92,.14,.64,.14,"amber"),Le("cistern",17.08,.5,7.92,.14,.64,.14,"amber"),Le("cistern",12.16,.88,5.52,.18,.18,.18,"glowGreen"),Le("cistern",17.08,.88,5.52,.18,.18,.18,"glowGreen"),Le("cistern",14.62,.66,7.92,.035,4.9,.035,"steel",{rotZ:nn}),$i("cistern",14.62,.19,6.72,3.2,1.45,"glowGreen",{rotX:-nn}),...Cn("cistern",10.68,4.48,"copper",.92,.48,"Corroded retention chemical drum."),Le("cistern",11.12,.24,4.62,.42,.72,.42,"red",{rotZ:1.48}),$i("cistern",11.45,.025,5.05,.88,.76,"toxic",{rotX:-nn}),...Nt("cistern",10.1,19.1,2.55,4.02,.24,"pipe"),...Ti("cistern",12.2,4.05,.22),...Ti("cistern",18.6,4.05,.22),...On("cistern",16.5,2.04,3.86,.88,.48),...Ke("cistern",10.6,1.96,3.86,"glowGreen"),...Ke("cistern",18.75,1.96,3.86,"glowGreen"),...zn("cistern",10.65,0,8.95,.76,.52,.62,"olive","Emergency filter-mask tin — cracked seal."),F("cistern",18.4,.25,8.9,.74,.5,.64,"crate",{castShadow:!0,crateLoot:{id:"p3d_cis_crate",money:50,itemId:"med_stim",label:"Cistern Salvage Crate"}}),F("cistern",18.4,.25,8.56,.76,.08,.04,"hazard"),Ye("cistern",10.42,5.7,.9,1.35,"hazard"),Ye("cistern",18.95,5.8,.9,1.35,"dark"),F("sec_hall",22.05,.48,-6.58,.24,.96,.74,"dark",{castShadow:!0}),F("sec_hall",23.55,.48,-6.58,.24,.96,.74,"dark",{castShadow:!0}),F("sec_hall",22.8,.52,-6.85,1.68,.88,.16,"slate"),F("sec_hall",22.8,.99,-6.58,1.92,.08,.84,"steel"),F("sec_hall",22.8,1.32,-6.77,1.12,.54,.16,"dark",{pickupId:"sec_terminal"}),F("sec_hall",22.5,1.32,-6.67,.42,.34,.03,"glowAmber"),F("sec_hall",23.1,1.32,-6.67,.42,.34,.03,"glowCyan"),...ra("sec_hall",22.8,-5.78,"dark"),F("sec_hall",25.85,.08,-6.62,1.44,.16,.78,"dark"),F("sec_hall",25.85,.9,-6.62,1.38,1.56,.74,"slate",{castShadow:!0,inspect:"Bureau patrol lockers — stripped bare."}),F("sec_hall",25.85,1.74,-6.62,1.42,.14,.76,"steel",{rotX:.16}),...On("sec_hall",25.45,1.32,-6.24,.24,.16),...On("sec_hall",25.85,1.32,-6.24,.24,.16),...On("sec_hall",26.25,1.32,-6.24,.24,.16),F("sec_hall",20.15,.98,-6.62,.24,1.96,.4,"dark",{castShadow:!0,inspect:"Scanner arch offline; red standby lamp blinking."}),F("sec_hall",20.95,.98,-6.62,.24,1.96,.4,"dark",{castShadow:!0}),F("sec_hall",20.55,2.02,-6.62,1.04,.22,.42,"red"),F("sec_hall",20.55,2.18,-6.52,.24,.1,.12,"glowRed"),Ye("sec_hall",20.55,-6.15,.98,.92,"hazard"),...Nt("sec_hall",19.7,27.5,2.6,-6.96,.2,"pipe"),...sa("sec_hall",23.6,-5.25,-7.16,"glowOrange"),...Ke("sec_hall",21.4,2,-7.16,"glowAmber"),...Ke("sec_hall",24.4,2,-7.16,"glowRed"),...zn("sec_hall",20.3,0,-3.9,.72,.54,.56,"olive"),...zn("sec_hall",27,0,-3.9,.68,.48,.54,"dark"),Ye("sec_hall",23.6,-4.65,2.3,1.15,"dark"),F("caisson",21.95,.44,-1.2,1.42,.88,.52,"steel",{castShadow:!0,inspect:"Heavy Bureau barricade shielding the East gate."}),F("caisson",21.95,.72,-.92,1.32,.24,.06,"hazard"),F("caisson",21.95,.14,-1.52,1.24,.28,.34,"cloth"),F("caisson",25.55,.44,1.2,1.42,.88,.52,"steel",{castShadow:!0,inspect:"Dented riot barrier scored by rivet holes."}),F("caisson",25.55,.72,1.48,1.32,.24,.06,"hazard"),F("caisson",25.55,.14,.88,1.24,.28,.34,"cloth"),F("caisson",26.68,.78,-2.08,1.12,1.56,.96,"rust",{castShadow:!0,inspect:"Cargo container winched straight up from lower tiers."}),F("caisson",26.68,1.62,-2.08,1.18,.12,1.02,"steel"),F("caisson",26.68,1.98,-2.08,.96,.6,.82,"teal"),F("caisson",20.32,.34,-2.4,.52,.68,.52,"hazard"),Le("caisson",20.32,1.04,-2.4,.1,.78,.1,"steel"),Le("caisson",20.32,1.5,-2.4,.26,.22,.24,"glowAmber"),...Cn("caisson",20.32,2.38,"rust",.84,.46),...aa("caisson",25.6,2.45,1.65,.4,"wood"),...Nt("caisson",19.7,27.5,2.7,-2.76,.24,"pipe"),...On("caisson",21.4,2.1,-2.96,.82,.48),...On("caisson",25.2,2.1,-2.96,.82,.48),...Ke("caisson",20.1,2,-2.96,"glowAmber"),...Ke("caisson",27.15,2,-2.96,"glowOrange"),...sa("caisson",23.6,-.2,-2.96,"glowAmber"),Ye("caisson",23.6,0,6.8,.36,"hazard"),Ye("caisson",20.15,0,.95,2,"dark"),Ye("caisson",27.15,0,.95,1.75,"dark"),F("culvert",23.5,.14,7.28,3.3,.28,1.06,"dark"),F("culvert",23.5,.92,7.28,2.9,1.56,.82,"slate",{castShadow:!0,pickupId:"carved_wall"}),F("culvert",23.5,1.78,7.28,3.1,.16,.94,"rust"),F("culvert",22.3,1.15,6.85,.12,1.08,.08,"copper"),F("culvert",24.7,1.15,6.85,.12,1.08,.08,"copper"),F("culvert",23.5,1.22,6.85,1.9,.06,.03,"glowAmber"),F("culvert",23.5,.98,6.85,1.4,.05,.03,"glowAmber"),F("culvert",21.72,.12,7.05,.42,.24,.42,"slate"),Le("culvert",21.72,.4,7.05,.2,.34,.2,"glowAmber"),F("culvert",25.28,.12,7.05,.42,.24,.42,"slate"),Le("culvert",25.28,.4,7.05,.2,.34,.2,"glowAmber"),F("culvert",26.85,.28,7.12,.84,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_optic_cache",money:55,itemId:"pulse_pistol",label:"Optic Cache"}}),F("culvert",26.85,.34,6.76,.28,.16,.05,"glowCyan"),...zn("culvert",20.3,0,4.05,.72,.5,.62,"wood"),...Cn("culvert",26.95,4.05,"teal",.82,.46),...Nt("culvert",19.7,27.5,2.58,3.64,.22,"pipe"),...Ke("culvert",20.4,1.98,3.46,"glowCyan"),...Ke("culvert",26.8,1.98,3.46,"glowAmber"),$i("culvert",23.5,.015,5.75,2.9,1.15,"teal",{rotX:-nn}),Ye("culvert",20.1,5.8,.9,1.35,"dark"),Ye("culvert",27.15,5.5,.9,1.35,"dark"),F("lift",31.4,1.52,-8.82,3.85,3.04,.72,"brass",{castShadow:!0,pickupId:"lift_f14"}),F("lift",31.4,1.24,-8.42,1.82,2.38,.14,"dark"),F("lift",31.4,1.24,-8.34,.07,2.34,.06,"amber"),F("lift",30.38,1.48,-8.4,.22,2.9,.26,"steel"),F("lift",32.42,1.48,-8.4,.22,2.9,.26,"steel"),F("lift",31.4,2.68,-8.36,1.44,.3,.1,"dark"),F("lift",31.4,2.68,-8.3,1.04,.12,.04,"glowAmber"),Le("lift",30.68,1.55,-8.36,.06,3,.06,"pipe"),Le("lift",32.12,1.55,-8.36,.06,3,.06,"pipe"),F("lift",31.4,3.06,-8.36,4,.24,.36,"steel"),F("lift",29.62,.62,-7.95,.44,1.24,.44,"hazard",{inspect:"Waste-Lift pass scanner. Floor 14 uplink active."}),Le("lift",29.62,1.34,-7.95,.24,.22,.22,"glowAmber"),F("lift",33.8,.58,-8.4,.44,1.16,.44,"steel",{inspect:"Heavy brass gate turnstile."}),Le("lift",33.48,.88,-8.4,.06,.78,.06,"brass",{rotZ:nn}),...aa("lift",29.1,-4.55,1.45,.4,"wood"),...zn("lift",33.95,0,-4.6,.68,.52,.58,"crate","Stamped F14 transit crate."),...zn("lift",33.95,.52,-4.6,.48,.34,.42,"rust"),...Ke("lift",28.8,2.08,-9.36,"glowAmber"),...Ke("lift",34,2.08,-9.36,"glowAmber"),...sa("lift",31.4,-7.2,-9.36,"glowAmber"),Ye("lift",31.4,-7.55,3,1.3,"hazard"),Ye("lift",31.4,-6.45,2.4,.8,"dark"),Le("pump_bay",29.65,1.32,-2.58,.82,2.64,.82,"cyan",{castShadow:!0,inspect:"Industrial pressure column 0-E."}),Le("pump_bay",29.65,2.66,-2.58,.94,.22,.94,"steel"),Le("pump_bay",29.65,.14,-2.58,.94,.28,.94,"steel"),Le("pump_bay",30.48,1.32,-2.58,.68,2.64,.68,"copper",{castShadow:!0}),Le("pump_bay",30.48,2.66,-2.58,.78,.22,.78,"steel"),Le("pump_bay",30.06,1.78,-2.58,.18,.95,.18,"pipe",{rotZ:nn}),...Fs("pump_bay",30.48,1.44,-2.14,.42,"copper"),F("pump_bay",32.8,.64,.1,1.24,1.28,1.28,"crate",{castShadow:!0,inspect:"Bolted Bureau ballast crates — full cover!"}),F("pump_bay",32.8,.64,.1,1.3,1.32,.12,"steel"),F("pump_bay",32.8,.64,.1,.12,1.32,1.34,"steel"),F("pump_bay",32.8,1.32,.1,1.3,.08,1.34,"hazard"),Le("pump_bay",32.8,1.5,-.25,.16,.28,.16,"glowAmber"),...Nt("pump_bay",28.1,34.7,2.7,-3.32,.26,"pipe"),...Ti("pump_bay",34.35,-3.3,.24),...On("pump_bay",33,2.15,-3.56,.88,.5),...Ke("pump_bay",28.45,2.04,-3.56,"glowOrange"),...Ke("pump_bay",34.76,2.04,-1.65,"glowAmber",-nn),...Cn("pump_bay",34.18,2.38,"rust",.86,.48),...Cn("pump_bay",33.62,2.45,"red",.72,.42),...zn("pump_bay",28.75,0,2.42,.72,.46,.56,"wood","Spare steel pump impellers."),$i("pump_bay",30.8,.015,-.6,1.25,.78,"dark",{rotX:-nn}),Ye("pump_bay",28.48,0,.9,1.65,"hazard"),Ye("pump_bay",34.4,.1,.9,1.35,"dark"),F("medbay",29.75,.44,5.25,1.32,.12,1.42,"steel",{castShadow:!0,inspect:"Stained exam cot beside the floor drain."}),F("medbay",29.75,.56,5.25,1.22,.14,1.32,"cloth"),F("medbay",29.75,.68,4.75,.72,.1,.34,"slate"),F("medbay",29.75,.62,5.62,1.16,.06,.46,"teal"),Le("medbay",30.68,.88,4.65,.05,1.76,.05,"steel"),Le("medbay",30.68,.04,4.65,.38,.08,.38,"dark"),F("medbay",30.68,1.54,4.82,.16,.28,.1,"glowCyan"),F("medbay",31.8,.86,6.65,.06,1.72,.92,"cloth"),F("medbay",31.8,1.72,6.65,.08,.06,.96,"steel"),F("medbay",33.55,.08,4.12,1.36,.16,.82,"dark"),F("medbay",33.55,.88,4.12,1.28,1.56,.76,"cloth",{castShadow:!0,pickupId:"bureau_medkit"}),F("medbay",33.55,1.7,4.12,1.34,.12,.82,"steel"),F("medbay",33.55,1.28,4.52,.46,.14,.04,"glowRed"),F("medbay",33.55,1.28,4.52,.14,.46,.04,"glowRed"),F("medbay",32.95,.56,6.9,.68,.06,.48,"steel",{castShadow:!0}),Le("medbay",32.82,.7,6.9,.12,.22,.12,"glowCyan"),F("medbay",28.75,.28,6.82,.82,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_med_crate",money:50,itemId:"boiler_vest",label:"Bureau Supply Crate"}}),...Nt("medbay",28.1,34.7,2.55,3.62,.2,"pipe"),...On("medbay",29.4,2.04,3.46,.82,.46),...Ke("medbay",32.15,1.98,3.46,"glowRed"),...Ke("medbay",28.45,1.98,3.46,"glowCyan"),Ye("medbay",29.75,5.25,2,2,"dark"),Ye("medbay",34.4,5.1,.88,1.3,"dark"),F("control",39.5,.08,-.35,1.92,.16,3.55,"steel"),F("control",38.52,.09,-.35,.14,.18,3.55,"hazard"),F("control",39.5,.72,-.35,1.44,1.24,3.1,"dark",{castShadow:!0}),F("control",38.78,1.12,-.35,.12,.1,3,"hazard"),F("control",39.2,1.54,-.35,.46,.58,2.38,"red",{pickupId:"pressure_console"}),F("control",38.96,1.58,-1,.05,.36,.64,"glowAmber"),F("control",38.96,1.58,-.35,.05,.36,.54,"glowRed"),F("control",38.96,1.58,.3,.05,.36,.64,"glowCyan"),F("control",39.22,1.94,-.35,.24,.26,1.68,"brass"),Le("control",39.22,2.2,-.35,.22,.24,.22,"glowRed"),...Ti("control",40.18,-1.65,.34,3.1,"copper"),...Ti("control",40.18,.92,.34,3.1,"copper"),...Fs("control",40.18,1.62,-1.36,.44,"brass"),...ra("control",37.95,-1.45,"dark"),F("control",35.85,.92,-1.9,.72,1.84,.66,"dark",{castShadow:!0,inspect:"Encrypted Floor 14 dispatch server rack."}),F("control",35.85,1.55,-1.56,.52,.08,.03,"glowCyan"),F("control",35.85,1.32,-1.56,.52,.08,.03,"glowGreen"),F("control",35.85,1.09,-1.56,.52,.08,.03,"glowAmber"),F("control",37.8,2.55,-2.28,2.1,.14,.12,"glowRed"),...Nt("control",35.3,40.5,2.66,-2.22,.22,"pipe"),...On("control",37.65,2.02,-2.36,.88,.48),...Ke("control",36.6,1.98,-2.36,"glowRed"),...Ke("control",38.8,1.98,-2.36,"glowAmber"),Ye("control",35.65,.1,.95,1.35,"hazard"),Ye("control",37.35,.1,2.05,2,"dark"),F("valves",37.1,.09,5.48,1.82,.18,1.48,"steel"),F("valves",37.1,.58,5.48,1.48,.96,1.18,"copper",{castShadow:!0,pickupId:"valve_2"}),Le("valves",36.6,1.62,5.48,.28,1.25,.28,"pipe"),Le("valves",37.1,1.72,5.48,.32,1.45,.32,"copper"),Le("valves",37.6,1.62,5.48,.28,1.25,.28,"pipe"),Le("valves",37.1,2.18,5.48,.2,1.48,.2,"steel",{rotZ:nn}),...Fs("valves",36.6,1.46,5.78,.44,"copper"),...Fs("valves",37.1,1.76,5.8,.52,"red"),...Fs("valves",37.6,1.46,5.78,.44,"copper"),Le("valves",37.1,.68,6.1,.24,.06,.24,"brass",{rotX:nn}),$i("valves",37.1,.68,6.14,.18,.18,"cloth"),...Cn("valves",39.25,6.32,"pipe",.96,.52,"Overflow riser pipes humming steadily."),...Cn("valves",39.8,6.62,"steel",.96,.52),Le("valves",39.5,1.14,6.46,.18,.24,.18,"glowAmber"),$i("valves",38.75,.015,5.65,.95,.65,"dark",{rotX:-nn}),...zn("valves",35.85,0,3.6,.68,.48,.56,"wood","Heavy brass pipe wrenches & spare bolts."),...zn("valves",39.85,0,3.6,.64,.44,.52,"crate"),...Nt("valves",35.3,40.5,2.55,3.24,.24,"pipe"),...Ti("valves",40.18,3.28,.22),...On("valves",36.6,2.02,3.06,.82,.46),...Ke("valves",38.9,1.96,3.06,"glowAmber"),...Ke("valves",35.65,1.96,3.06,"glowAmber"),...sa("valves",37.1,5.2,3.06,"glowAmber"),Ye("valves",35.6,5.1,.88,1.3,"dark"),Ye("valves",37.6,3.52,1.25,.66,"hazard"),F("foundry",-6.45,1.15,4.45,1.95,2.3,1.52,"rust",{castShadow:!0,inspect:"Salvage furnace chewing up rusted Spire plates."}),F("foundry",-6.45,2.42,4.45,2.1,.24,1.66,"steel"),Le("foundry",-6.45,3.05,4.45,.72,1.1,.88,"pipe"),F("foundry",-6.45,.72,5.23,1.1,.85,.08,"glowOrange"),F("foundry",-6.6,.36,9.7,1.42,.72,1.48,"dark",{castShadow:!0}),F("foundry",-6.6,.78,9.7,1.18,.12,1.24,"glowAmber"),...zn("foundry",-3.35,0,11.4,.82,.56,.72,"crate","Rivet blanks & scrap iron."),F("foundry",-3.35,.28,6.2,.8,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_foundry_crate",money:60,itemId:"med_stim",label:"Foundry Tool Crate"}}),F("foundry",-3.35,.28,6.56,.82,.08,.04,"hazard"),...Cn("foundry",-7.2,6.8,"red",.9,.48),...Cn("foundry",-7.2,7.4,"rust",.8,.44),...Nt("foundry",-7.7,-2.7,2.65,3.44,.24,"pipe"),...Ke("foundry",-4.2,2.02,3.26,"glowOrange"),...Ke("foundry",-7.7,2.02,6.6,"glowAmber",nn),Ye("foundry",-2.95,3.95,.95,1.6,"hazard"),Ye("foundry",-2.95,10.2,.95,1.6,"dark"),F("scrap_yard",11.9,.72,-12.75,2.1,1.44,1.56,"rust",{castShadow:!0,inspect:"Crushed lift cab stripped down to bare ribs."}),F("scrap_yard",11.9,1.72,-12.75,1.65,.62,1.18,"slate",{rotY:.08}),F("scrap_yard",17.1,.68,-12.85,2.05,1.36,1.42,"olive",{castShadow:!0}),F("scrap_yard",17.1,1.62,-12.85,1.5,.56,1.05,"rust",{rotY:-.1}),...Cn("scrap_yard",10.55,-9.6,"copper",.88,.46),...Cn("scrap_yard",11.12,-9.6,"red",.78,.44),F("scrap_yard",18.4,.28,-9.7,.82,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_scrap_crate",money:65,itemId:"med_stim",label:"Scrapyard Salvage Box"}}),F("scrap_yard",18.4,.28,-9.35,.84,.08,.04,"hazard"),...Nt("scrap_yard",10.1,19.1,2.75,-13.98,.24,"pipe"),...Ke("scrap_yard",14.6,2.1,-14.16,"glowAmber"),...Ke("scrap_yard",10.6,2.1,-14.16,"glowOrange"),Ye("scrap_yard",13.9,-9.4,1.75,.72,"hazard"),Ye("scrap_yard",18.95,-11.6,.95,2,"dark"),F("night_market",21.85,.5,-12.5,2.4,1,1.25,"wood",{castShadow:!0}),F("night_market",21.85,1.04,-12.5,2.52,.09,1.32,"steel"),F("night_market",20.75,1.32,-13,.09,2.6,.09,"steel"),F("night_market",22.95,1.32,-13,.09,2.6,.09,"steel"),F("night_market",21.85,2.62,-12.42,2.72,.1,1.48,"awning",{rotX:.14}),F("night_market",21.85,2.48,-11.72,2.2,.12,.06,"glowRed"),F("night_market",25.6,.5,-12.55,2.3,1,1.18,"dark",{castShadow:!0,inspect:"Unlicensed optic chips and warm tea."}),F("night_market",25.6,1.28,-12.55,.6,.42,.36,"glowCyan"),F("night_market",25.6,2.48,-11.9,2.4,.1,1.32,"teal"),F("night_market",25.6,2.36,-11.28,2,.1,.06,"glowAmber"),...aa("night_market",21.85,-8.35,1.55,.4,"wood"),...Nt("night_market",19.7,27.5,2.8,-13.38,.22,"pipe"),...Ke("night_market",23.75,2.1,-13.56,"glowRed"),Ye("night_market",24.45,-8.05,1.75,.72,"hazard"),Ye("night_market",27.25,-11.6,.9,1.55,"dark"),F("black_doc",30.2,.48,-13.4,1.85,.14,1.42,"steel",{castShadow:!0,inspect:"Scuffed chrome patch-rig lit by cold cyan LEDs."}),F("black_doc",30.2,.62,-13.4,1.72,.16,1.28,"cloth"),F("black_doc",29.45,.22,-14,.1,.44,.1,"steel"),F("black_doc",30.95,.22,-14,.1,.44,.1,"steel"),F("black_doc",30.2,2.12,-13.4,1.1,.12,.34,"glowCyan"),F("black_doc",33.55,.92,-13.5,1.38,1.84,1.05,"slate",{castShadow:!0}),F("black_doc",33.55,1.28,-12.96,.56,.14,.04,"glowCyan"),F("black_doc",33.55,1.28,-12.96,.14,.56,.04,"glowCyan"),...Nt("black_doc",28.1,34.7,2.75,-14.58,.2,"pipe"),...Ke("black_doc",28.6,2.1,-14.76,"glowCyan"),...Ke("black_doc",32.1,2.1,-14.76,"glowCyan"),Ye("black_doc",30.2,-12.3,2.2,1.2,"dark"),Ye("black_doc",28.72,-10.25,1.3,.72,"hazard"),F("relay_hub",43.2,1.15,-1.75,1.48,2.3,1.52,"slate",{castShadow:!0,inspect:"High-voltage Spire step-down bank humming hot."}),F("relay_hub",43.2,2.48,-1.75,.9,.36,.9,"copper"),F("relay_hub",43.2,1.38,-.97,.65,.14,.05,"glowAmber"),F("relay_hub",46,1.15,-1.75,1.48,2.3,1.52,"slate",{castShadow:!0}),F("relay_hub",46,2.48,-1.75,.9,.36,.9,"copper"),F("relay_hub",44.6,1.05,-2.65,.72,1.28,.38,"red",{castShadow:!0,pickupId:"relay_breaker"}),F("relay_hub",44.6,1.24,-2.44,.42,.28,.05,"glowAmber"),...Nt("relay_hub",41.1,47.3,2.75,-2.98,.24,"pipe"),...Ke("relay_hub",41.5,2.1,-3.16,"glowAmber"),...Ke("relay_hub",47,2.1,-3.16,"glowRed"),Ye("relay_hub",41.45,2,.9,1.35,"hazard"),Ye("relay_hub",44.2,2.2,1.6,.72,"hazard"),F("bio_sump",44.1,.18,5.85,3.65,.36,1.55,"hazard",{castShadow:!0}),F("bio_sump",44.1,.32,5.85,3.35,.18,1.28,"toxic",{pickupId:"bio_sample"}),$i("bio_sump",44.1,.43,5.85,2.8,.95,"glowGreen",{rotX:-nn}),Le("bio_sump",43.2,.62,5.85,.38,.52,.22,"glowCyan"),Le("bio_sump",44.9,.58,5.85,.42,.46,.24,"glowGreen"),F("bio_sump",46.6,.28,7.85,.82,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_bio_crate",money:60,itemId:"med_stim",label:"Bio-Tech Salvage Box"}}),F("bio_sump",46.6,.28,7.5,.84,.08,.04,"hazard"),...Nt("bio_sump",41.1,47.3,2.6,3.24,.22,"pipe"),...Ke("bio_sump",42,2,3.06,"glowGreen"),...Ke("bio_sump",46.4,2,3.06,"glowCyan"),Ye("bio_sump",41.45,5.2,.9,1.55,"dark"),F("hydro_deck",.6,.52,10.6,2.65,1.04,1.38,"steel",{castShadow:!0,pickupId:"hydro_seeds"}),F("hydro_deck",.6,1.08,10.6,2.48,.14,1.22,"glowGreen"),F("hydro_deck",.6,2.2,10.6,2.6,.1,.8,"glowCyan"),F("hydro_deck",-.6,1.6,10.6,.08,1.2,.08,"steel"),F("hydro_deck",1.8,1.6,10.6,.08,1.2,.08,"steel"),F("hydro_deck",6.6,.52,10.6,2.65,1.04,1.38,"steel",{castShadow:!0,inspect:"Tiered algae-kale trays keeping Floor 0 fed."}),F("hydro_deck",6.6,1.08,10.6,2.48,.14,1.22,"glowGreen"),F("hydro_deck",6.6,2.2,10.6,2.6,.1,.8,"glowCyan"),F("hydro_deck",5.4,1.6,10.6,.08,1.2,.08,"steel"),F("hydro_deck",7.8,1.6,10.6,.08,1.2,.08,"steel"),...Nt("hydro_deck",-2,9.5,2.55,8.24,.2,"pipe"),...Ke("hydro_deck",.8,2,8.06,"glowGreen"),...Ke("hydro_deck",7.2,2,8.06,"glowCyan"),Ye("hydro_deck",3.8,8.45,1.8,.72,"dark"),Ye("hydro_deck",9.2,11.4,.9,1.7,"hazard"),F("barge_dock",12.4,.72,13,2.2,1.44,1.42,"amber",{castShadow:!0,inspect:"Chasm barge winch hauling scrap up from the deep."}),F("barge_dock",12.4,2.4,13,.42,3.2,.42,"steel"),F("barge_dock",13.6,3.8,13,2.8,.34,.34,"hazard"),F("barge_dock",17.3,.78,13.1,2.05,1.56,1.42,"teal",{castShadow:!0}),F("barge_dock",17.3,1.62,13.1,2.12,.12,1.5,"steel"),F("barge_dock",17.3,.34,11.72,.74,.52,.62,"copper",{castShadow:!0,pickupId:"fuse_coil"}),F("barge_dock",17.3,.64,11.72,.44,.12,.44,"glowAmber"),F("barge_dock",10.65,.28,13.6,.82,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_barge_crate",money:75,itemId:"scrap_shotgun",label:"Dockmaster Crate"}}),F("barge_dock",10.65,.28,13.25,.84,.08,.04,"hazard"),...Nt("barge_dock",10.1,19.1,2.6,10.24,.24,"pipe"),...Ke("barge_dock",12.4,2.02,10.06,"glowAmber"),...Ke("barge_dock",17.6,2.02,10.06,"glowOrange"),Ye("barge_dock",14.6,10.45,1.9,.72,"hazard"),Ye("barge_dock",10.35,11.4,.9,1.7,"dark")],sM=[{room:"tenement",logId:"log_rent_warning",x:10.06,y:Pi("tenement")+1.32,z:-6.05,wall:"w"},{room:"tenement",logId:"log_clinic_flyer",x:18,y:Pi("tenement")+1.28,z:-8.56,wall:"n"},{room:"buck",logId:"log_buck_ious",x:18.3,y:Pi("buck")+1.3,z:-3.76,wall:"n"},{room:"cistern",logId:"log_cistern_seal",x:11.4,y:Pi("cistern")+1.28,z:3.86,wall:"n"},{room:"sec_hall",logId:"log_staging_order",x:21,y:Pi("sec_hall")+1.3,z:-7.16,wall:"n"},{room:"control",logId:"log_dispatch_14f0",x:36.8,y:Pi("control")+1.32,z:-2.36,wall:"n"}];function lt(n){const e=Math.sin(n*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function dt(n,e,t,i,s,r,a,o=!1){const l=new Te(new St(n,e,t),i);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function gr(n,e,t,i,s,r,a,o=8){const l=new Te(new Wt(n,e,t,o),i);return l.position.set(s,r,a),l}function Rh(n,e,t,i,s,r=.022,a=6,o,l=1){const c=new B(0,1,0);let d=e.clone();for(let u=1;u<=a;u+=1){const h=u/a,g=e.clone().lerp(t,h);g.y-=4*i*h*(1-h);const x=g.clone().sub(d),f=x.length();if(f>.01){const m=new Te(new Wt(r,r,f,4),s);if(m.position.copy(d).addScaledVector(x,.5),m.quaternion.setFromUnitVectors(c,x.normalize()),n.add(m),o&&o.length>0&&u<a&&lt(l+u*7.3)>.25){const p=o[Math.floor(lt(l+u*13.1)*o.length)],S=.34+lt(l+u*3.7)*.24,R=.38+lt(l+u*5.9)*.28,E=dt(S,R,.025,p,g.x,g.y-R*.52,g.z);E.rotation.y=Math.atan2(t.z-e.z,t.x-e.x)*-1,n.add(E)}}d=g}}function rM(n){const{worldGroup:e,roomGroups:t,interiorNorthUppers:i,mats:s,mergeStatic:r}=n,a=[],o=[],l=[],c=[0,1,2].map(w=>new et({map:Qv(w),transparent:!0,alphaTest:.3,side:En})),d=new Map,u=(w,k,L,q)=>{const J=`${w}|${k}|${L}|${q}`;let re=d.get(J);return re||(re=new et({map:Jv(w,k,L,q)}),d.set(J,re)),re};function h(w,k,L,q,J=1,re=1,Ae=0,H=!1){const Q=Math.floor(lt(re*3.17)*3),ce=1.48*J,fe=ce*(24/42),se=new Te(new on(fe,ce),c[Q]);se.position.set(k,L+ce*.5,q),se.rotation.y=Ae,w.add(se),H&&(se.userData.noMerge=!0,a.push({mesh:se,baseY:se.position.y,baseRotZ:0,phase:lt(re*9.13)*Math.PI*2,speed:.9+lt(re*5.71)*.9}))}for(const w of rs){if(w.rooms.length!==2||!w.passBox)continue;const k=Mt[w.rooms[0]],L=Mt[w.rooms[1]],q=Math.abs(k.floorY-L.floorY);if(q<.02)continue;const J=w.passBox,re=new Et,Ae=w.axis==="x"?J.x1-J.x0:J.z1-J.z0,H=w.axis==="x"?J.z1-J.z0:J.x1-J.x0,Q=Math.hypot(H,q),ce=(J.x0+J.x1)/2,fe=(J.z0+J.z1)/2,se=(k.floorY+L.floorY)/2,Fe=dt(w.axis==="x"?Ae+.14:Q+.06,.08,w.axis==="x"?Q+.06:Ae+.14,s.grate,ce,se-.02,fe),Qe=w.axis==="x"?k.z0<L.z0:k.x0<L.x0,ue=Qe?k.floorY:L.floorY,Oe=Qe?L.floorY:k.floorY,st=Math.atan2(Oe-ue,H);w.axis==="x"?Fe.rotation.x=-st:Fe.rotation.z=st,re.add(Fe);const Be=w.axis==="x"?.07:Q,Lt=w.axis==="x"?Q:.07;for(const ct of[-1,1]){const Qt=dt(Be,.16,Lt,s.steel,w.axis==="x"?ce+ct*(Ae*.5+.02):ce,se+.04,w.axis==="x"?fe:fe+ct*(Ae*.5+.02));w.axis==="x"?Qt.rotation.x=-st:Qt.rotation.z=st,re.add(Qt)}re.add(dt(J.x1-J.x0,Math.max(.18,q+.3),J.z1-J.z0,s.dark,ce,Math.min(ue,Oe)-.16,fe)),t[k.id].add(re)}const g=[{room:"bunk",x0:-2.4,x1:1.81,zWall:-2.61,floors:4,baseY:3.15,sign:{label:"BLK-0",bg:"#2c1e16",fg:"#fde047",acc:"#f97316",tier:1,xFrac:.52},seed:11},{room:"util",x0:1.81,x1:4.61,zWall:-7.01,floors:4,baseY:3.15,seed:23},{room:"pipe",x0:4.61,x1:9.81,zWall:-7.01,floors:4,baseY:3.5,sign:{label:"STEAM-0",bg:"#18242e",fg:"#7dd3fc",acc:"#0284c7",tier:0,xFrac:.5},seed:31},{room:"scrap_yard",x0:9.81,x1:19.41,zWall:-14.41,floors:5,baseY:3.75,sign:{label:"SCRAP-9",bg:"#2e2116",fg:"#fdba74",acc:"#ea580c",tier:1,xFrac:.48},seed:47},{room:"night_market",x0:19.41,x1:27.81,zWall:-13.81,floors:5,baseY:3.8,sign:{label:"N-MKT",bg:"#2a1626",fg:"#f9a8d4",acc:"#db2777",tier:1,xFrac:.5},seed:59},{room:"black_doc",x0:27.81,x1:35.01,zWall:-15.01,floors:5,baseY:3.85,sign:{label:"DOC-0",bg:"#12262c",fg:"#67e8f9",acc:"#0891b2",tier:1,xFrac:.5},seed:71},{room:"control",x0:35.01,x1:40.81,zWall:-2.61,floors:4,baseY:3.6,sign:{label:"MAIN",bg:"#291519",fg:"#fb7185",acc:"#be123c",tier:0,xFrac:.5},seed:83},{room:"relay_hub",x0:40.81,x1:47.61,zWall:-3.41,floors:5,baseY:3.8,sign:{label:"HV-0E",bg:"#29220e",fg:"#fde047",acc:"#eab308",tier:1,xFrac:.5},seed:97}],x=[s.glowAmber,s.glowOrange,s.glowCyan,s.glowDim,s.glowDim,s.glowAmber],f=[s.cloth,s.rust,s.teal,s.amber,s.olive],m=[s.slate,s.rust,s.dark,s.olive,s.teal];for(const w of g){const k=t[w.room],L=w.x1-w.x0,q=(w.x0+w.x1)/2,J=2.95,re=w.floors*J+1.2;k.add(dt(L+.3,re,1.8,s.wallDark,q,w.baseY+re*.5,w.zWall-1.1));const Ae=Math.max(2,Math.round(L/3.2));for(let H=0;H<=Ae;H+=1){const Q=w.x0+L*H/Ae;k.add(dt(.32,re+.4,.52,s.steel,Q,w.baseY+re*.5,w.zWall-.14)),H%2===1&&lt(w.seed+H)>.3&&k.add(gr(.18,.18,re,H%3===0?s.copper:s.pipe,Q+.34,w.baseY+re*.5,w.zWall+.08,8))}for(let H=0;H<w.floors;H+=1){const Q=w.baseY+H*J,ce=Math.max(2,Math.floor(L/1.9)),fe=L/ce,se=.72+H%2*.22,Fe=w.zWall+se*.5;k.add(dt(L+.1,.14,se,s.dark,q,Q,Fe)),k.add(dt(L+.1,.06,.06,s.steel,q,Q+.92,w.zWall+se-.04)),k.add(dt(L+.1,.04,.04,s.steel,q,Q+.48,w.zWall+se-.04));for(let Qe=0;Qe<=ce;Qe+=1)k.add(dt(.06,.96,.06,s.steel,w.x0+Qe*fe,Q+.48,w.zWall+se-.04));if(H===0||H===2){const Qe=dt(L+.25,.08,.92,s.awning,q,Q+J-.18,w.zWall+.34);Qe.rotation.x=.16,k.add(Qe)}for(let Qe=0;Qe<ce;Qe+=1){const ue=w.seed*17+H*31+Qe*13,Oe=w.x0+(Qe+.5)*fe,st=m[Math.floor(lt(ue)*m.length)],Be=lt(ue+1)*.28;k.add(dt(fe-.12,J-.26,.42+Be,st,Oe,Q+J*.5,w.zWall-.15+Be*.3));const ct=lt(ue+2)>.35?x[Math.floor(lt(ue+3)*x.length)]:s.glowDim;lt(ue+4)>.52&&(k.add(dt(.58,1.68,.06,s.dark,Oe-fe*.18,Q+.92,w.zWall+Be*.4+.09)),k.add(dt(.36,.62,.04,ct,Oe-fe*.18,Q+1.38,w.zWall+Be*.4+.13)));const Qt=Math.min(fe*.5,.92);k.add(dt(Qt,.62,.05,s.dark,Oe+fe*.16,Q+1.56,w.zWall+Be*.4+.09)),k.add(dt(Qt-.12,.42,.04,ct,Oe+fe*.16,Q+1.56,w.zWall+Be*.4+.13)),lt(ue+5)>.48&&k.add(dt(.46,.32,.32,s.slate,Oe+fe*.26,Q+.72,w.zWall+Be*.4+.22)),H<3&&lt(ue+6)>.38&&h(k,Oe+(lt(ue+7)-.5)*fe*.55,Q+.07,w.zWall+se-.24,.92+lt(ue+8)*.14,ue)}if(H<=2&&Rh(k,new B(w.x0+.3,Q+2.15,w.zWall+se-.12),new B(w.x1-.3,Q+2.02,w.zWall+se-.12),.32,s.steel,.015,6,f,w.seed+H*9),H===w.floors-1){const Qe=w.room==="control"||w.room==="night_market"?s.glowRed:s.glowAmber,ue=gr(.11,.11,.24,Qe,w.x1-.45,Q+1.35,w.zWall+se-.1,6);ue.userData.noMerge=!0,k.add(ue),o.push(ue)}}if(w.sign){const H=w.sign,Q=w.x0+L*H.xFrac,ce=w.baseY+H.tier*J+1.5,fe=new Te(new St(2.35,.82,.14),u(H.label,H.bg,H.fg,H.acc));fe.position.set(Q,ce,w.zWall+1.05),fe.userData.noMerge=!0,k.add(fe),k.add(dt(.08,.08,.9,s.steel,Q-.9,ce+.32,w.zWall+.52)),k.add(dt(.08,.08,.9,s.steel,Q+.9,ce+.32,w.zWall+.52))}}const p=[{room:"granny",x0:2.02,x1:9.6,zWall:-3.2,sign:{label:"SOUP·0",bg:"#301d0e",fg:"#fde047",acc:"#f59e0b"},seed:101},{room:"buck",x0:10.02,x1:19.2,zWall:-3.8,sign:{label:"MKT·04",bg:"#261e14",fg:"#fdba74",acc:"#f97316"},seed:113},{room:"caisson",x0:19.62,x1:27.6,zWall:-3,sign:{label:"YRD·02",bg:"#1e242c",fg:"#fde047",acc:"#eab308"},seed:127},{room:"pump_bay",x0:28.02,x1:34.8,zWall:-3.6,sign:{label:"PUMP-E",bg:"#18242b",fg:"#7dd3fc",acc:"#06b6d4"},seed:139},{room:"tenement",x0:10.02,x1:19.2,zWall:-8.6,sign:{label:"STACK-4",bg:"#301d15",fg:"#fdba74",acc:"#ea580c"},seed:151},{room:"sec_hall",x0:19.62,x1:27.6,zWall:-7.2,sign:{label:"SEC-00",bg:"#2a161a",fg:"#fda4af",acc:"#e11d48"},seed:163},{room:"lift",x0:28.02,x1:34.8,zWall:-9.4,sign:{label:"F14 ▲",bg:"#29220e",fg:"#fde047",acc:"#eab308"},seed:173}];for(const w of p){const k=i[w.room];if(!k)continue;const L=w.x1-w.x0,q=(w.x0+w.x1)/2,J=Mt[w.room].floorY+3.2;k.add(dt(L-.1,.16,.72,s.dark,q,J,w.zWall+.18)),k.add(dt(L-.1,.06,.06,s.steel,q,J+.9,w.zWall+.48)),k.add(dt(L-.1,.04,.04,s.steel,q,J+.46,w.zWall+.48));const re=Math.max(3,Math.round(L/1.8));for(let Q=0;Q<=re;Q+=1)k.add(dt(.06,.92,.06,s.steel,w.x0+.15+(L-.3)*Q/re,J+.46,w.zWall+.48));const Ae=Math.max(2,Math.floor(L/2.6));for(let Q=0;Q<Ae;Q+=1){const ce=w.x0+(Q+.5)*(L/Ae),fe=Math.min(2.1,L/Ae-.25),se=m[(w.seed+Q)%m.length];k.add(dt(fe,1.55,.46,se,ce,J+.85,w.zWall-.1));const Fe=lt(w.seed+Q*5)>.3?x[(w.seed+Q)%x.length]:s.glowDim;k.add(dt(fe*.46,.42,.04,Fe,ce,J+1.05,w.zWall+.16)),lt(w.seed+Q*11)>.32&&h(k,ce+(Q%2===0?.38:-.38),J+.08,w.zWall+.32,.9,w.seed+Q)}const H=new Te(new St(2.15,.72,.12),u(w.sign.label,w.sign.bg,w.sign.fg,w.sign.acc));H.position.set(q+L*.14,J+1.18,w.zWall+.72),H.userData.noMerge=!0,k.add(H),k.add(dt(.06,.06,.55,s.steel,H.position.x-.8,H.position.y+.24,w.zWall+.42)),k.add(dt(.06,.06,.55,s.steel,H.position.x+.8,H.position.y+.24,w.zWall+.42))}const S=[{room:"granny",cables:4,laundry:!0,bulbGlow:s.glowAmber},{room:"buck",cables:5,laundry:!0,bulbGlow:s.glowOrange},{room:"tenement",cables:4,laundry:!0,bulbGlow:s.glowAmber},{room:"caisson",cables:4,laundry:!1,bulbGlow:s.glowAmber},{room:"pump_bay",cables:3,laundry:!1,bulbGlow:s.glowOrange},{room:"filter",cables:3,laundry:!0,bulbGlow:s.glowCyan},{room:"cistern",cables:3,laundry:!1,bulbGlow:s.glowGreen},{room:"lift",cables:4,laundry:!1,bulbGlow:s.glowAmber},{room:"foundry",cables:3,laundry:!1,bulbGlow:s.glowOrange},{room:"scrap_yard",cables:4,laundry:!1,bulbGlow:s.glowAmber},{room:"night_market",cables:5,laundry:!0,bulbGlow:s.glowRed},{room:"hydro_deck",cables:4,laundry:!0,bulbGlow:s.glowGreen},{room:"barge_dock",cables:4,laundry:!1,bulbGlow:s.glowAmber}];for(let w=0;w<S.length;w+=1){const k=S[w],L=Mt[k.room],q=t[k.room];for(let J=0;J<k.cables;J+=1){const re=w*53+J*17,Ae=L.z0+.4+lt(re)*Math.min(2.2,(L.z1-L.z0)*.45),H=L.z0+.35+lt(re+1)*Math.min(2.6,(L.z1-L.z0)*.55),Q=L.floorY+3.7+J*.34+lt(re+2)*.22,ce=L.floorY+3.65+J*.3+lt(re+3)*.25;if(Rh(q,new B(L.x0+.08,Q,Ae),new B(L.x1-.08,ce,H),.2+lt(re+4)*.16,J===0?s.pipe:s.dark,J===0?.028:.018,6,k.laundry&&J===1?f:void 0,re),k.bulbGlow&&J===2)for(let fe=0;fe<3;fe+=1){const se=(fe+1)/4,Fe=L.x0+(L.x1-L.x0)*se,Qe=Ae+(H-Ae)*se,ue=.2+lt(re+4)*.16,Oe=Q+(ce-Q)*se-4*ue*se*(1-se);q.add(gr(.018,.018,.16,s.dark,Fe,Oe-.08,Qe,4)),q.add(gr(.09,.07,.13,k.bulbGlow,Fe,Oe-.2,Qe,6))}}}const R=["foundry","hydro_deck","barge_dock","culvert","medbay","valves","bio_sump"];for(let w=0;w<R.length;w+=1){const k=R[w],L=Mt[k],q=t[k],J=L.x1-L.x0,re=(L.x0+L.x1)/2;for(const Ae of[L.floorY-3.6,L.floorY-7.4]){q.add(dt(J+.4,.26,1.4,s.dark,re,Ae,L.z1+.35)),q.add(dt(J+.4,.08,.08,s.steel,re,Ae+.85,L.z1+.98));for(const Q of[L.x0+.35,L.x1-.35])q.add(dt(.32,4.2,.32,s.steel,Q,Ae-2.1,L.z1+.45));const H=Math.max(2,Math.floor(J/2.2));for(let Q=0;Q<H;Q+=1){const ce=L.x0+(Q+.5)*(J/H),fe=lt(w*31+Q*7+Ae)>.42?s.glowAmber:s.glowCyan;q.add(dt(.9,.34,.08,fe,ce,Ae+1.3,L.z1+.08))}q.add(gr(.22,.22,12,s.pipe,re+(w%2===0?-1.4:1.4),L.floorY-6.4,L.z1+.32,8))}}const E=[{room:"granny",x:2.48,z:-2.65,seed:201},{room:"granny",x:6.25,z:-2.75,seed:202},{room:"granny",x:7.05,z:-2.85,seed:203},{room:"granny",x:9.15,z:2.45,seed:204},{room:"buck",x:11.45,z:-3.28,seed:211},{room:"buck",x:12.35,z:-3.32,seed:212},{room:"buck",x:17.65,z:-3.28,seed:213},{room:"buck",x:18.45,z:-3.18,seed:214},{room:"buck",x:18,z:2.25,seed:215},{room:"buck",x:11.1,z:2.35,seed:216},{room:"tenement",x:11.1,z:-6.92,scale:.94,seed:221},{room:"tenement",x:16.6,z:-6.92,scale:.94,seed:222},{room:"filter",x:2.75,z:7.22,seed:231},{room:"filter",x:7.55,z:7.24,seed:232},{room:"cistern",x:12.6,z:9.24,seed:241},{room:"culvert",x:26.85,z:7.56,seed:242},{room:"night_market",x:20.3,z:-12.9,seed:251},{room:"night_market",x:23.6,z:-13,seed:252},{room:"night_market",x:27.1,z:-12.8,seed:253},{room:"hydro_deck",x:3.4,z:12.25,seed:261},{room:"barge_dock",x:14.8,z:14,seed:271}];for(const w of E){const k=Mt[w.room];h(t[w.room],w.x,k.floorY,w.z,w.scale??.96,w.seed,0,!0)}const A=new Et,y=54,_=new B(19.8,4,-.1),b=new et({color:790810}),O=new et({color:1252136}),C=new et({color:1713204}),U=new et({color:16096779}),G=new et({color:15357964}),I=new et({color:3718648}),V=new et({color:16007006}),K=new et({color:2503236}),ne=36;for(let w=0;w<ne;w+=1){const k=w/ne*Math.PI*2,L=y+(lt(w*11.3)-.5)*6.5,q=_.x+Math.cos(k)*L,J=_.z+Math.sin(k)*L,re=6.2+lt(w*3.7)*3.4,Ae=4.2+lt(w*5.9)*3,H=42+lt(w*7.1)*30,Q=-20+H*.5,ce=dt(re,H,Ae,w%2===0?b:O,q,Q,J);if(ce.rotation.y=-k+Math.PI/2,A.add(ce),lt(w*19.3)>.35){const ue=4+lt(w*23.1)*6,Oe=dt(re*.66,ue,Ae*.72,C,q,-20+H+ue*.5,J);Oe.rotation.y=-k+Math.PI/2,A.add(Oe)}if(w%3===0){const ue=(w+1)/ne*Math.PI*2,Oe=_.x+Math.cos(ue)*y,st=_.z+Math.sin(ue)*y,Be=4+w%4*5.5,Lt=Math.hypot(Oe-q,st-J),ct=dt(Lt,.9,1.1,C,(q+Oe)/2,Be,(J+st)/2);ct.rotation.y=-Math.atan2(st-J,Oe-q),A.add(ct)}const fe=Ae*.5+.14,se=-Math.cos(k),Fe=-Math.sin(k),Qe=Math.floor(H/3.2);for(let ue=0;ue<Qe;ue+=1){const Oe=w*41+ue*19;if(lt(Oe)<.28)continue;const st=-16+ue*3.1,Be=lt(Oe+2),Lt=Be>.68?U:Be>.45?G:Be>.25?I:Be>.14?V:K,ct=new Te(new on(re*(.45+lt(Oe+3)*.35),.36+lt(Oe+4)*.28),Lt);ct.position.set(q+se*fe,st,J+Fe*fe),ct.lookAt(_.x,st,_.z),A.add(ct)}if(w%4===1){const ue=gr(.28,.28,.6,w%8===1?s.glowRed:s.glowAmber,q,-20+H+1.2,J,6);ue.userData.noMerge=!0,A.add(ue),o.push(ue)}if(w===4||w===13||w===22||w===31){const ue=dt(1.4,2.2,1,s.glowAmber,q+se*(fe+.8),2,J+Fe*(fe+.8));ue.rotation.y=-k+Math.PI/2,ue.userData.noMerge=!0,A.add(ue),l.push({mesh:ue,minY:-12,maxY:28,speed:1.5+w%3*.5,phase:w*1.1})}}return e.parent?.add(A),r(A),{crowdItems:a,pulseBeacons:o,liftCars:l,update(w){for(let k=0;k<a.length;k+=1){const L=a[k];L.mesh.position.y=L.baseY+Math.sin(w*L.speed+L.phase)*.024,L.mesh.rotation.z=L.baseRotZ+Math.sin(w*L.speed*.7+L.phase)*.028}for(let k=0;k<o.length;k+=1){const L=o[k],q=Math.sin(w*2.8+k*1.9)>-.2;L.scale.setScalar(q?1:.72)}for(let k=0;k<l.length;k+=1){const L=l[k],q=(Math.sin(w*L.speed*.08+L.phase)+1)*.5;L.mesh.position.y=L.minY+(L.maxY-L.minY)*q}}}}function aM(n){const e=[],t=Number(n.flags.act1_valves_found??0),i=!!n.flags.act1_valves_sold,s=n.flags.act1_claire,r=!!n.flags.act1_console_done;return(n.flags.act1_stage??"morning")==="complete"?e.push({id:"obj_main",title:"Floor 0 Complete · Lift F14",detail:"Cleared the Sump and ascended past Rust Bottom.",done:!0}):r?e.push({id:"obj_main",title:"Ride Lift F14 Upward",detail:"Head north from Pump Bay to Lift F14 & speak with Checker",done:!1}):s==="persuaded"||s==="defeated"?e.push({id:"obj_main",title:"Main Pressure Console",detail:"Use the Pressure Console in Control Chamber (east wing)",done:!1}):e.push({id:"obj_main",title:"Reach Control Chamber",detail:"Push east past Buck’s, Caisson, & Pump Bay to confront Inspector Claire",done:!1}),e.push({id:"obj_valves",title:`Salvage Copper Valves (${Math.min(2,t)}/2)`,detail:i?"Sold valves to Buck (+70¤)":t>=2?"Sell both copper valves to Buck in Buck’s Corner":"Find valves in Pipe Seam & Valve Floor (or Cistern)",done:i}),e.push({id:"obj_granny",title:"Granny Tang's Soup Stall",detail:n.flags.act1_has_noodle_bowl?"Bought hot noodles from Granny Tang":"Open Bunkhouse door east & speak with Granny Tang",done:!!n.flags.act1_has_noodle_bowl}),e.push({id:"obj_dignity",title:"Three Credits of Dignity",detail:n.flags.q_dignity==="paid"?"Paid off the F14 Scrapper levy (-20¤)":n.flags.q_dignity==="fought"?"Drove the F14 Scrapper out of Granny’s":"Confront or pay off the F14 Scrapper in Granny’s room",done:!!n.flags.q_dignity}),e.push({id:"obj_stash",title:"Locked Utility Stash",detail:n.lootedIds.includes("p3d_util_crate")?"Looted +65¤ & Salvaged Rivet Gun":n.flags.act1_cutter_hint?"Use chalk code 4-1-9 on the Utility Stash door":"Ask Old Valve-Cutter in Pipe Seam for the chalk code",done:n.lootedIds.includes("p3d_util_crate")}),e.push({id:"obj_sec",title:"Security Override",detail:n.flags.p3d_sec_hacked?"Weakened Pump Bay trooper & unlocked Lift back-stair":"Hack the Security Terminal north of Caisson Staging",done:!!n.flags.p3d_sec_hacked}),e.push({id:"obj_builder",title:"Dry Culvert Inscription",detail:n.readLogs?.includes("log_builder_scratches")?"Decoded carved bolt override for Control Flank Hatch":"Inspect the carved foundation wall south of Caisson",done:!!n.readLogs?.includes("log_builder_scratches")}),e.push({id:"obj_greens",title:"Fresh Greens for Granny",detail:n.flags.q_greens==="done"?"Delivered hydro-greens — free broth unlocked (+45¤ · +40 XP)":n.flags.q_greens==="got_seeds"?"Bring the Hydro Seed Tray back to Granny Tang":"Grab fresh greens from Hanging Hydroponics south of Waterworks",done:n.flags.q_greens==="done"}),e.push({id:"obj_foundry",title:"Foundry Power Core",detail:n.flags.q_foundry_core==="done"?"Replaced smelting fuse coil for Welder Mo (+70¤ · +50 XP)":n.flags.q_foundry_core==="got_coil"?"Deliver the Copper Fuse Coil to Welder Mo in West Salvage Foundry":"Recover the Copper Fuse Coil from Chasm Barge Dock south of Cistern",done:n.flags.q_foundry_core==="done"}),e.push({id:"obj_blackbox",title:"Night Market Black-Box",detail:n.flags.q_blackbox==="done"?"Tripped East Relay for Patch-Doc Reyes (+85¤ · +55 XP · +2 Stims)":n.flags.q_blackbox==="pulled"?"Report back to Patch-Doc Reyes north of Lift F14":"Pull the Relay Breaker inside East Power Relay past Control Overlook",done:n.flags.q_blackbox==="done"}),e.push({id:"obj_algae",title:"Algae Purge Sample",detail:n.flags.q_algae==="done"?"Delivered fungal bio-sample (+60¤ · +55 XP · +2 Stims)":n.flags.q_algae==="got_sample"?"Give the Bioluminescent Sample to Patch-Doc Reyes or Old Shen":"Harvest a glowing sample inside Fungal Bio-Sump east of Valve Pit",done:n.flags.q_algae==="done"}),e}function zi(n,e){const t=n.perks.includes("scavenger")?1.3:1,i=Math.round(e*t);return n.money=Math.max(0,n.money+i),Ft(n),i}function Jd(n,e){return n.money<e?!1:(n.money-=e,Ft(n),!0)}function In(n,e){n.xp+=Math.max(0,Math.round(e));let t=!1;for(;n.xp>=xc(n.level);)n.xp-=xc(n.level),n.level+=1,t=!0;const i=Mi(n);n.player.maxHp=i.maxHp,t?n.player.hp=i.maxHp:n.player.hp=Math.min(n.player.hp,i.maxHp),Ft(n);const s=Object.keys(Bs).filter(a=>!n.perks.includes(a)),r=n.perks.length<n.level-1&&s.length>0;return{leveledUp:t,pendingPerk:r}}function Xo(n,e){return e==="med_stim"?(n.stims+=1,Ft(n),!0):ul[e]?(n.ownedItems.includes(e)||n.ownedItems.push(e),n.inventory.includes(e)||n.inventory.push(e),Ft(n),!0):!1}function oM(n,e){const t=ul[e];if(!t||!n.ownedItems.includes(e))return!1;if(t.slot==="weapon")n.equippedWeapon=e;else if(t.slot==="armor")n.equippedArmor=e;else return!1;const i=Mi(n);return n.player.maxHp=i.maxHp,n.player.hp=Math.min(n.player.hp,i.maxHp),Ft(n),!0}function Df(n,e){const t=Mi(n);n.player.maxHp=t.maxHp;const i=Math.min(t.maxHp,n.player.hp);return n.player.hp=Math.min(t.maxHp,i+e),Ft(n),n.player.hp-i}function If(n){if(n.stims<=0)return null;const e=Mi(n);return n.player.hp>=e.maxHp?0:(n.stims-=1,Df(n,25))}function lM(n,e){if(n.perks.includes(e))return!1;n.perks.push(e);const t=Mi(n);return n.player.maxHp=t.maxHp,e==="street_tough"&&(n.player.hp=Math.min(t.maxHp,n.player.hp+15)),Ft(n),!0}function cM(n,e){const t=Np[e];return t?(n.readLogs||(n.readLogs=[]),n.readLogs.includes(e)||(n.readLogs.push(e),Ft(n)),t):null}function dM(n){return Array.from(n).sort().join(",")}function Uf(n){const e=n.flags.p3d_visited;if(typeof e!="string"||!e.trim())return["bunk"];const t=e.split(",").map(i=>i.trim()).filter(Boolean);return t.includes("bunk")?t:["bunk",...t]}function Nf(n){const e=n.flags.p3d_doors;if(typeof e!="string"||!e.trim())return{};const t={};for(const i of e.split(",")){const[s,r]=i.split(":");s&&(r==="open"||r==="closed"||r==="locked")&&(t[s]=r)}return t}function uM(n){return Object.entries(n).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>`${e}:${t}`).join(",")}const Ca=6,Pa=5,il=1.06,sl={act1_extorter:{id:"act1_extorter",label:"F14 SCRAPPER",archetype:"scrapper",spritePath:"./art/sprites/act1_extorter.webp",room:"granny",originX:3.1,originZ:-1.5,enemyCell:{x:4,y:1},heroDefaultCell:{x:1,y:2},camFocus:{x:5.8,z:-.2,zoom:1.06},cover:[[0,0,"cover_full"],[1,0,"cover_full"],[2,0,"cover_full"],[2,3,"cover_half"],[3,3,"cover_half"]],defeatedFlag:"q_dignity",defeatedValue:"fought"},cis_drone:{id:"cis_drone",label:"SEC-DRONE",archetype:"drone",spritePath:"./art/drone.png",room:"cistern",originX:11.4,originZ:4,enemyCell:{x:4,y:1},heroDefaultCell:{x:0,y:1},camFocus:{x:14.6,z:5.4,zoom:1.05},cover:[[2,2,"cover_half"],[3,2,"cover_half"],[2,3,"cover_half"]],defeatedFlag:"p3d_cis_drone",defeatedValue:"defeated"},tun_striker:{id:"tun_striker",label:"BUREAU SCOUT",archetype:"striker",spritePath:"./art/sprites/enemy_striker.webp",room:"culvert",originX:20.6,originZ:3.9,enemyCell:{x:4,y:2},heroDefaultCell:{x:1,y:1},camFocus:{x:23.6,z:5.4,zoom:1.06},cover:[[2,3,"cover_half"],[3,3,"cover_half"],[1,2,"cover_half"]],defeatedFlag:"p3d_tun_striker",defeatedValue:"defeated"},dep_enforcer:{id:"dep_enforcer",label:"BUREAU TROOPER",archetype:"enforcer",spritePath:"./art/sprites/enemy_enforcer.webp",room:"pump_bay",originX:28.8,originZ:-1.8,enemyCell:{x:4,y:2},heroDefaultCell:{x:0,y:2},camFocus:{x:31.4,z:-.2,zoom:1.04},cover:[[1,0,"cover_full"],[3,2,"cover_full"],[2,1,"cover_half"]],defeatedFlag:"p3d_dep_enforcer",defeatedValue:"defeated",hpPenaltyFlag:"p3d_sec_hacked",hpPenalty:14},act1_claire:{id:"act1_claire",label:"INSPECTOR CLAIRE",archetype:"claire",spritePath:"./art/sprites/act1_claire.webp",room:"control",originX:35.7,originZ:-1.6,enemyCell:{x:3,y:1},heroDefaultCell:{x:0,y:2},camFocus:{x:37.9,z:.1,zoom:1.08},cover:[[4,0,"cover_full"],[4,1,"cover_full"],[4,2,"cover_full"],[1,2,"cover_half"]],defeatedFlag:"act1_claire",defeatedValue:"defeated"},nm_striker:{id:"nm_striker",label:"MARKET ENFORCER",archetype:"striker",spritePath:"./art/sprites/enemy_striker.webp",room:"night_market",originX:20.4,originZ:-11.95,enemyCell:{x:4,y:1},heroDefaultCell:{x:0,y:1},camFocus:{x:23.6,z:-10.4,zoom:1.05},cover:[[1,0,"cover_half"],[3,0,"cover_half"],[2,2,"cover_half"]],defeatedFlag:"p3d_nm_striker",defeatedValue:"defeated"},barge_bruiser:{id:"barge_bruiser",label:"DOCK BRUISER",archetype:"enforcer",spritePath:"./art/sprites/enemy_enforcer.webp",room:"barge_dock",originX:11.4,originZ:10.22,enemyCell:{x:4,y:2},heroDefaultCell:{x:0,y:1},camFocus:{x:14.6,z:12,zoom:1.04},cover:[[1,2,"cover_full"],[3,2,"cover_full"],[2,1,"cover_half"]],defeatedFlag:"p3d_barge_bruiser",defeatedValue:"defeated"}};function Ks(n,e,t){if(e<0||t<0||e>=Ca||t>=Pa)return"wall";for(const[i,s,r]of n.cover)if(i===e&&s===t)return r;return"floor"}function Qn(n,e,t){return{x:n.originX+e*il,z:n.originZ+t*il}}function hM(n,e,t){const i=Math.max(0,Math.min(Ca-1,Math.round((e-n.originX)/il))),s=Math.max(0,Math.min(Pa-1,Math.round((t-n.originZ)/il)));if(Ks(n,i,s)==="floor")return{x:i,y:s};let r=n.heroDefaultCell,a=1/0;for(let o=0;o<Pa;o+=1)for(let l=0;l<Ca;l+=1){if(Ks(n,l,o)!=="floor")continue;const c=Qn(n,l,o),d=Math.hypot(c.x-e,c.z-t);d<a&&(a=d,r={x:l,y:o})}return r}function fM(n,e,t,i){const s=sl[e]??sl.act1_extorter,r=Mi(n),a=hM(s,t,i),o=Qn(s,a.x,a.y),l=Fp(n,o.x,o.z);l.x=a.x,l.y=a.y,l.facing={x:1,y:0};const c=Qn(s,s.enemyCell.x,s.enemyCell.y),d=Op({id:s.id,archetype:s.archetype,group:s.room,x:s.enemyCell.x,y:s.enemyCell.y},c.x,c.z);s.hpPenaltyFlag&&n.flags[s.hpPenaltyFlag]&&s.hpPenalty&&(d.hp=Math.max(12,d.hp-s.hpPenalty)),d.facing={x:-1,y:0};const u={active:!0,encounter:s,turn:"player",hero:l,enemy:d,selectedSkill:"fire",reachable:new Map,preview:null,round:1,flankMult:r.flankMultiplier,enemyBusy:!1};return as(u),u}function as(n){const e=(i,s)=>Ks(n.encounter,i,s),t=(i,s)=>e(i,s)!=="floor"?!0:i===n.enemy.x&&s===n.enemy.y&&n.enemy.hp>0;n.reachable=n.turn==="player"&&n.hero.ap>0?zp({x:n.hero.x,y:n.hero.y},n.hero.moveRange,(i,s)=>i===n.hero.x&&s===n.hero.y?!1:t(i,s)):new Map,n.preview=pM(n)}function pM(n){if(n.enemy.hp<=0)return null;const e=(t,i)=>Ks(n.encounter,t,i);if(n.selectedSkill==="emp"){const t=ha(n.hero,n.enemy,e,n.flankMult,!0);return{...t,damage:Math.max(8,Math.round(t.damage*.9))}}if(n.selectedSkill==="overcharge"){const t=ha(n.hero,n.enemy,e,n.flankMult,!1);return{...t,damage:Math.max(1,Math.round(t.damage*1.45))}}if(n.selectedSkill==="disruptor"){const t=ha(n.hero,n.enemy,e,n.flankMult,!1);return{...t,damage:Math.max(1,Math.round(t.damage*.75))}}return n.selectedSkill==="stim"?null:ha(n.hero,n.enemy,e,n.flankMult,!1)}function mM(n){for(const e of Object.keys(n.cooldowns)){const t=e,i=(n.cooldowns[t]??0)-1;i<=0?delete n.cooldowns[t]:n.cooldowns[t]=i}}function gM(n){const e=(i,s)=>Ks(n.encounter,i,s),t=(i,s)=>e(i,s)!=="floor"?!0:i===n.hero.x&&s===n.hero.y&&n.hero.hp>0;return kp(n.enemy,[n.hero],t,e)}function _M(n){const e=(t,i)=>Ks(n.encounter,t,i);return ha(n.enemy,n.hero,e,1.25,!1)}const gl=document.getElementById("scene-canvas"),Ch=document.getElementById("fps-readout"),Qd=document.getElementById("room-title"),xM=document.getElementById("hud-vitals"),Ph=document.getElementById("hp-fill"),vM=document.getElementById("hp-text"),MM=document.getElementById("money-text"),SM=document.getElementById("lvl-text"),dd=document.getElementById("btn-sfx"),yM=document.getElementById("btn-menu"),bM=document.getElementById("menu-dot"),Ff=document.getElementById("float-layer"),oc=document.getElementById("fx-flash"),lc=document.getElementById("toast"),Of=document.getElementById("dlg-card"),ri=document.getElementById("dlg-port"),EM=document.getElementById("dlg-speaker"),wM=document.getElementById("dlg-line"),Lh=document.getElementById("dlg-actions"),Dh=document.getElementById("combat-bar"),Ih=document.getElementById("combat-turn"),Uh=document.getElementById("combat-ap"),fs=document.getElementById("combat-preview"),ud=document.getElementById("btn-c-fire"),Yo=document.getElementById("btn-c-emp"),hd=document.getElementById("btn-c-ow"),fd=document.getElementById("btn-c-stim"),zf=document.getElementById("btn-c-end"),rl=document.getElementById("sheet-backdrop"),si=document.getElementById("sheet-body"),TM=document.getElementById("btn-sheet-close"),kf=Array.from(document.querySelectorAll(".tab-btn[data-tab]"));let cc=null;function Ie(n){lc.textContent=n,lc.classList.add("show"),cc!==null&&window.clearTimeout(cc),cc=window.setTimeout(()=>lc.classList.remove("show"),2600)}let qo=0;function ys(n,e,t,i){const s=qo+=1,r=`./art/portraits/${e}.webp`;ri.style.visibility="hidden",ri.onload=()=>{s===qo&&(ri.style.visibility="visible")},ri.onerror=()=>{s===qo&&(ri.style.visibility="hidden")},ri.removeAttribute("src"),ri.src=r,ri.complete&&ri.naturalWidth>0&&(ri.style.visibility="visible"),EM.textContent=n,wM.textContent=t,Lh.innerHTML="";for(const a of i){const o=document.createElement("button");o.className=`dlg-btn${a.accent?` ${a.accent}`:""}`,o.textContent=a.label,o.addEventListener("click",l=>{l.stopPropagation(),Si(),vt(),a.onClick()}),Lh.appendChild(o)}Of.classList.add("open")}function We(){qo+=1,ri.removeAttribute("src"),ri.style.visibility="hidden",Of.classList.remove("open")}const va=(()=>{const n=Math.min(window.devicePixelRatio||1,1.5),e=[n];return n>1.25&&e.push(1.25),e[e.length-1]>1&&e.push(1),e})();let yr=0;const Xt=new bv({canvas:gl,antialias:!1,powerPreference:"high-performance"});Xt.setPixelRatio(va[yr]);Xt.setSize(window.innerWidth,window.innerHeight);Xt.shadowMap.enabled=!0;Xt.shadowMap.type=_a;Xt.shadowMap.autoUpdate=!1;Xt.toneMapping=Cd;Xt.toneMappingExposure=1.48;let Ki=!0,pd=0;const ws=new Km;ws.background=new it(0);const AM=new kd(0,.0085);ws.fog=AM;const Nh=9.2,xt=new Xd(-5,5,5,-5,.5,160),RM=new B(-8.4,9.2,10.6),La={iso:{offset:new B(-8.4,9.2,10.6)}},Zs=new B(-.1,0,.05);xt.position.copy(Zs).add(RM);const Ct=new wv(xt,gl);Ct.target.set(Zs.x+.85,1.2,Zs.z-.35);Ct.enableDamping=!0;Ct.dampingFactor=.09;Ct.enablePan=!0;const Bf=Math.atan2(La.iso.offset.x,La.iso.offset.z),Hf=Math.PI/8;Ct.minAzimuthAngle=Bf-Hf;Ct.maxAzimuthAngle=Bf+Hf;Ct.maxPolarAngle=Math.PI*.46;Ct.minPolarAngle=Math.PI*.14;Ct.minZoom=.5;Ct.maxZoom=2.1;Ct.update();let ps=null,jd=0;Ct.addEventListener("start",()=>{ps=null,jd=performance.now()+500});Ct.addEventListener("change",()=>{jd=performance.now()+450});function Gf(){const n=window.innerWidth/Math.max(1,window.innerHeight),e=n<.7?Nh/Math.max(.58,n*1.18):Nh;xt.left=-e*n/2,xt.right=e*n/2,xt.top=e/2,xt.bottom=-e/2,xt.updateProjectionMatrix()}Gf();const dc=Hv(1,1),Fh=Gv(1,1),al=Vv(),CM=Ya(4608350,.28,!1),PM=Ya(5397608,.34,!1),LM=Ya(9319206,.35,!1),Vf=Ya(10116146,.28,!1),Ri=Ya(6581880,.18,!1),DM=Wv(1,1,!1),IM=Xv(),UM=Yv(),NM=qv(),FM=Zv(),OM=$v(),Wf=Kv(),zM=new fl({map:dc.map,bumpMap:dc.bumpMap,bumpScale:.035,roughnessMap:dc.roughnessMap,roughness:.9,metalness:.08,vertexColors:!0}),kM=new fl({map:Fh.map,bumpMap:Fh.bumpMap,bumpScale:.045,roughness:.89,metalness:.08,vertexColors:!0}),BM=new fl({map:al.map,bumpMap:al.bumpMap,bumpScale:.065,roughness:.66,metalness:.54}),HM=new fl({map:al.map,bumpMap:al.bumpMap,bumpScale:.065,color:10259322,roughness:.68,metalness:.62}),GM=new Gt({vertexColors:!0}),Ze=new Gt({map:CM.map,color:13687010}),Qs=new Gt({map:PM.map,color:14081251}),Da=new Gt({map:Vf.map,color:15716276}),Xf=new Gt({map:DM.map}),zr=new Gt({map:IM}),Yf=new Gt({map:UM}),qr=new Gt({map:Ri.map,color:9532247}),eu=new Gt({map:Ri.map,color:7823942}),tu=new Gt({map:Ri.map,color:15250741}),qf=new Gt({map:LM.map}),$f=new Gt({map:FM}),nu=new Gt({map:NM}),Kf=new Gt({color:2282478,emissive:947344,emissiveIntensity:.72,transparent:!0,opacity:.74}),VM=new et({vertexColors:!0}),Wn=new et({visible:!1}),Zf=new et({map:OM,transparent:!0,depthWrite:!1,opacity:.8}),WM=new et({color:4906624}),XM=new et({color:16498468}),YM=new et({color:16478597}),Jf=n=>n==="open"?WM:n==="locked"?YM:XM;function iu(n,e,t){const i=n.getAttribute("uv");if(!i)return n;for(let s=0;s<i.count;s+=1)i.setXY(s,i.getX(s)*e,i.getY(s)*t);return i.needsUpdate=!0,n}function qa(n,e){const t=n.getAttribute("position"),i=new it(e),s=new Float32Array(t.count*3);for(let r=0;r<t.count;r+=1)s[r*3]=i.r,s[r*3+1]=i.g,s[r*3+2]=i.b;return n.setAttribute("color",new Oi(s,3)),n}function Ne(n,e,t,i,s,r,a,o=!1,l=!0){const c=new Te(new St(n,e,t),i);return c.position.set(s,r,a),c.castShadow=o,c.receiveShadow=l,c}function _r(n,e,t,i,s,r,a,o,l,c){const d=new St(n,e,t);iu(d,l,c),qa(d,i);const u=new Te(d,kM);return u.position.set(s,r,a),u.castShadow=o,u.receiveShadow=!0,u}function kr(n){n.updateMatrixWorld(!0);const e=n.matrixWorld.clone().invert(),t=new Map,i=new Pt,s=r=>{if(r!==n&&r.userData.noMerge)return;if(r instanceof Te&&!Array.isArray(r.material)&&r.material!==Wn){const o=r.material,l=`${o.uuid}|${r.castShadow?1:0}|${r.receiveShadow?1:0}`;let c=t.get(l);c||(c={mat:o,cast:r.castShadow,recv:r.receiveShadow,geoms:[],sources:[]},t.set(l,c));const d=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();i.multiplyMatrices(e,r.matrixWorld),d.applyMatrix4(i),d.getAttribute("normal")||d.computeVertexNormals();const u=d.getAttribute("position").count;d.getAttribute("uv")||d.setAttribute("uv",new Oi(new Float32Array(u*2),2));const h="vertexColors"in o&&!!o.vertexColors;h&&!d.getAttribute("color")?qa(d,16777215):!h&&d.getAttribute("color")&&d.deleteAttribute("color");for(const g of Object.keys(d.attributes))g!=="position"&&g!=="normal"&&g!=="uv"&&!(h&&g==="color")&&d.deleteAttribute(g);c.geoms.push(d),c.sources.push(r);return}const a=[...r.children];for(const o of a)s(o)};s(n);for(const r of t.values()){if(r.sources.length<=1){for(const l of r.geoms)l.dispose();continue}const a=zv(r.geoms,!1);for(const l of r.geoms)l.dispose();if(!a)continue;const o=new Te(a,r.mat);o.castShadow=r.cast,o.receiveShadow=r.recv,n.add(o);for(const l of r.sources)l.parent?.remove(l),l.geometry.dispose()}}const md=3.15,Qf=.46,gd=.58,Ai=2.34,Vt=[],Hn=new Et;ws.add(Hn);const pt=Object.fromEntries(Yr.map(n=>[n.id,new Et]));for(const n of Object.values(pt))n.userData.noMerge=!0,Hn.add(n);const mn=new Set(["bunk"]),Hi={};for(const n of rs)Hi[n.id]=n.initialState;let D=Bp();for(const n of Uf(D))n in pt&&mn.add(n);const qM=Nf(D);for(const n of rs){if(n.sealedPreview)continue;const e=qM[n.id];(e==="open"||e==="closed"||e==="locked")&&(Hi[n.id]=e)}let Rr=!!D.flags.act1_cutter_hint,Cr=D.lootedIds.includes("p3d_bunk_crate"),Pr=D.lootedIds.includes("p3d_util_crate"),Lr="gear",$=null,Ao=0;function jf(){const n=Object.keys(Bs).filter(e=>!D.perks.includes(e));return D.perks.length<D.level-1&&n.length>0}function Yt(){const n=Mi(D);D.player.maxHp=n.maxHp,D.player.hp=Math.min(n.maxHp,D.player.hp);const e=$?$.hero.hp:D.player.hp,t=Math.max(0,Math.min(100,e/Math.max(1,n.maxHp)*100));Ph.style.width=`${t}%`,Ph.style.background=t<=30?"#f43f5e":t<=60?"#f59e0b":"#22c55e",vM.textContent=`${e}/${n.maxHp}`,MM.textContent=`${D.money}¤`,SM.textContent=`LV${D.level}`,bM.classList.toggle("show",jf())}function ep(){const n=Hh();dd.textContent=n?"MUTE":"SFX",dd.classList.toggle("muted",n)}ep();Yt();function su(){D.flags.p3d_visited=dM(mn),D.flags.p3d_doors=uM(Hi),Ft(D)}function $M(n){let e=n;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}const _l=[];function tp(n,e,t=!0){qa(n,e);const i=new Te(n,GM);return i.receiveShadow=t,i}function Js(n,e,t,i,s,r,a,o=!0){const l=tp(new St(n,e,t),i,o);return l.position.set(s,r,a),l}function js(n,e){return qa(n,e),new Te(n,VM)}function Ro(n,e,t,i,s){return Js(n,.1,e,2503492,t,i,s,!0)}function ke(n){const{axis:e,pos:t,min:i,max:s,tintHex:r,rooms:a,cutouts:o=[],shouldCut:l,decorateUpper:c}=n,d=a.map(U=>Mt[U].floorY),u=Math.min(...d),h=Math.max(...d),g=h+md,x=h+Qf,f=h+Ai,m=x-u,p=g-x,S=g-f,R=new Et;R.userData.noMerge=!0;const E=new Et;E.userData.noMerge=!0;const A=[...o].sort((U,G)=>U.center-G.center),y=[];let _=i;for(const U of A)U.center-U.width/2>_&&y.push([_,U.center-U.width/2]),_=U.center+U.width/2;s>_&&y.push([_,s]);const b=.42;for(const[U,G]of y){const I=G-U,V=(U+G)/2,K=Math.max(.4,I*b);e==="x"?(R.add(_r(I,m,hn,r,V,u+m/2,t,!1,K,.24)),R.add(Ro(I+.02,hn+.04,V,x+.05,t)),E.add(_r(I,p,hn,r,V,x+p/2,t,!0,K,1.38))):(R.add(_r(hn,m,I,r,t,u+m/2,V,!1,K,.24)),R.add(Ro(hn+.04,I+.02,t,x+.05,V)),E.add(_r(hn,p,I,r,t,x+p/2,V,!0,K,1.38)))}for(const U of A){const G=Math.max(.4,U.width*b),I=f-u+.06;e==="x"?(E.add(_r(U.width,S,hn,r,U.center,f+S/2,t,!0,G,.42)),E.add(Ne(.12,I,hn+.08,Ze,U.center-U.width/2,u+I/2-.03,t,!1,!0)),E.add(Ne(.12,I,hn+.08,Ze,U.center+U.width/2,u+I/2-.03,t,!1,!0)),E.add(Ne(U.width+.24,.14,hn+.12,Ze,U.center,f+.04,t,!1,!0)),R.add(Ne(U.width,.02,hn+.12,zr,U.center,h+.01,t,!1,!0))):(E.add(_r(hn,S,U.width,r,t,f+S/2,U.center,!0,G,.42)),E.add(Ne(hn+.08,I,.12,Ze,t,u+I/2-.03,U.center-U.width/2,!1,!0)),E.add(Ne(hn+.08,I,.12,Ze,t,u+I/2-.03,U.center+U.width/2,!1,!0)),E.add(Ne(hn+.12,.14,U.width+.24,Ze,t,f+.04,U.center,!1,!0)),R.add(Ne(hn+.12,.02,U.width,zr,t,h+.01,U.center,!1,!0)))}const O=s-i+.04,C=(i+s)/2;return e==="x"?E.add(Ro(O,hn+.06,C,g+.05,t)):E.add(Ro(hn+.06,O,t,g+.05,C)),c&&c(E),Hn.add(R),Hn.add(E),_l.push({rooms:a,curb:R,upper:E,allowed:!0,shouldCut:l,curCut:0}),E}function Ot(n,e,t=.21,i=.21,s=.21,r=.21){const a=Mt[n],o=a.x0-t,l=a.x1+i,c=a.z0-s,d=a.z1+r,u=l-o,h=d-c,g=(o+l)/2,x=(c+d)/2,f=a.floorY,m=Math.max(2,Math.round(u*.65)),p=Math.max(2,Math.round(h*.65)),S=pt[n],R=new on(u,h).toNonIndexed();R.rotateX(-Math.PI/2),R.translate(g,f,x),iu(R,m,p),qa(R,e);const E=new Te(R,zM);E.receiveShadow=!0,E.userData={kind:"floor",noMerge:!0},S.add(E),Vt.push(E);const A=Math.min(-gd-.5,f-gd-.2),y=f-A;S.add(Js(u,y,h,1844272,g,A+y/2-.002,x,!0))}Ot("bunk",15921387,.42,.21,.42,.21);Ot("granny",15262424,.21,.21,.42,.21);Ot("util",13226198,.42,.21,.42,.21);Ot("pipe",13226198,.21,.21,.42,.21);Ot("filter",14213094,.42,.21,.21,.42);Ot("tenement",13945794,.21,.21,.42,.21);Ot("buck",15130064,.21,.21,.21,.21);Ot("cistern",12504520,.21,.21,.21,.42);Ot("sec_hall",13291736,.21,.21,.42,.21);Ot("caisson",13883615,.21,.21,.21,.21);Ot("culvert",12897492,.21,.21,.21,.42);Ot("lift",15261648,.21,.42,.42,.21);Ot("pump_bay",14274500,.21,.21,.21,.21);Ot("medbay",14472664,.21,.21,.21,.42);Ot("control",14341592,.21,.21,.42,.21);Ot("valves",13946818,.21,.21,.21,.42);Ot("foundry",14075064,.42,.21,.42,.42);Ot("scrap_yard",13615796,.21,.21,.42,.21);Ot("night_market",13943502,.21,.21,.42,.21);Ot("black_doc",12637404,.21,.42,.42,.21);Ot("relay_hub",14209210,.21,.42,.42,.21);Ot("bio_sump",12242888,.21,.42,.21,.42);Ot("hydro_deck",12769480,.21,.21,.21,.42);Ot("barge_dock",13945528,.21,.42,.21,.42);function Tn(n,e,t,i,s,r,a,o){const l=new St(e,.02,t);iu(l,a,o);const c=new Te(l,Xf);c.position.set(i,Mt[n].floorY+s,r),c.receiveShadow=!0,pt[n].add(c)}Tn("granny",7.1,1.05,5.8,.01,-.2,5,1);Tn("buck",8.6,1.15,14.6,.01,-.2,6,1);Tn("caisson",7.2,1,23.6,.01,0,5,1);Tn("pump_bay",6.2,.96,31.4,.01,0,4,1);Tn("filter",11,.96,3.6,.01,5.5,8,1);Tn("cistern",8.5,.85,14.6,.01,4.7,6,1);Tn("culvert",7.2,.85,23.6,.01,5.6,5,1);Tn("medbay",6,.82,31.4,.01,5.2,4,1);Tn("valves",4.6,.8,37.8,.01,4.9,3,1);Tn("foundry",4.2,.86,-5.2,.01,6.8,3,1);Tn("scrap_yard",8.2,.9,14.6,.01,-10.8,6,1);Tn("night_market",7,.9,23.6,.01,-10.4,5,1);Tn("relay_hub",5.2,.86,44.2,.01,.4,4,1);Tn("bio_sump",5.2,.86,44.2,.01,4,4,1);Tn("hydro_deck",10.6,.86,3.7,.01,9,7,1);Tn("barge_dock",8.2,.88,14.6,.01,11.2,6,1);pt.bunk.add(Js(.95,.02,1.32,2503492,1.1,.012,0,!0));pt.bunk.add(Js(1.8,.022,.95,4140580,-1,.013,-.78,!0));const KM=[["foundry",-7.65,12.2],["foundry",-7.65,3.2],["hydro_deck",-2.25,12.8],["hydro_deck",9.45,12.8],["barge_dock",10.2,14.65],["barge_dock",19,14.65],["culvert",27.4,8.05],["medbay",34.6,7.65],["valves",40.4,7.25],["bio_sump",47.2,8.65],["relay_hub",47.2,-3.2],["bunk",-2.35,-2.55],["pipe",9.45,-6.95],["scrap_yard",10.2,-14.2],["black_doc",34.6,-14.8]];for(const[n,e,t]of KM){const i=pt[n],s=Mt[n].floorY-gd;i.add(Js(.92,16,.92,1712687,e,s-8,t,!1)),i.add(Ne(1.12,.34,1.12,Ze,e,s-.17,t,!1,!1)),i.add(Ne(1.06,.24,1.06,Ze,e,s-3.6,t,!1,!1)),i.add(Ne(1.06,.24,1.06,Ze,e,s-7.4,t,!1,!1))}const xn=(n,e)=>t=>n*-t.x+e*-t.z>.22,vn=(n,e=.22)=>(t,i,s)=>s>=n&&-t.z<-e||s<n&&-t.z>e,dn=(n,e=.22)=>(t,i)=>i<n&&-t.x>e||i>=n&&-t.x<-e,ZM=ke({axis:"x",pos:-2.61,min:-2.62,max:1.81,tintHex:16777215,rooms:["bunk"],shouldCut:xn(0,-1),decorateUpper:n=>{const e=new Te(new on(.78,.48),$f);e.position.set(.32,2.15,-2.33),n.add(Ne(.92,.62,.09,Ze,.32,2.15,-2.38),e);const t=new Te(new on(.32,.4),nu);t.position.set(-.22,1.56,-2.385),n.add(t);const i=new Te(new St(.68,.72,.36),Wn);i.position.set(-.22,1.56,-2.34),i.userData={kind:"log",logId:"log_tally",noMerge:!0},n.add(i),Vt.push(i),n.add(Ne(1.15,.05,.24,Ze,-1.25,2.16,-2.28));const s=new Te(new Wt(.125,.125,3.8,10),Qs);s.rotation.z=Math.PI/2,s.position.set(-.3,2.74,-2.18),n.add(s);for(const r of[-1.6,-.35,1]){const a=new Te(new Wt(.175,.175,.08,10),Ze);a.rotation.z=Math.PI/2,a.position.set(r,2.74,-2.18),n.add(a),n.add(Ne(.09,.26,.22,Ze,r,2.74,-2.29))}}}),er=new Et;er.userData.noMerge=!0;er.add(Ne(.24,.4,.08,Ze,.85,2.58,-2.36,!1,!1));er.add(Ne(.09,.09,1.18,Ze,.85,2.64,-1.78,!1,!1));const np=Ne(.06,.06,.78,Ze,.85,2.41,-2.06,!1,!1);np.rotation.x=-.58;er.add(np);const os=new Et;os.userData.noMerge=!0;os.position.set(.85,2.6,-1.24);os.add(Ne(.028,.44,.028,Ze,0,-.22,0,!1,!1));os.add(new Te(new Wt(.08,.16,.1,8),Ze).translateY(-.44));os.add(js(new Xa(.075,8,8),16707722).translateY(-.56));er.add(os);ZM.add(er);ke({axis:"z",pos:-2.41,min:-2.61,max:3.01,tintHex:16777215,rooms:["bunk"],shouldCut:xn(-1,0)});const JM=ke({axis:"z",pos:-2.41,min:3.01,max:7.81,tintHex:14075064,rooms:["foundry","filter"],cutouts:[{center:3.95,width:1.35}],shouldCut:dn(-2.41)}),QM=ke({axis:"z",pos:-2.41,min:7.81,max:12.81,tintHex:12769480,rooms:["foundry","hydro_deck"],cutouts:[{center:10.2,width:1.7}],shouldCut:dn(-2.41)});ke({axis:"z",pos:1.81,min:-7.01,max:-3.41,tintHex:12761262,rooms:["util"],shouldCut:xn(-1,0)});const jM=ke({axis:"z",pos:1.81,min:-3.41,max:3.01,tintHex:16777215,rooms:["bunk","granny"],cutouts:[{center:0,width:1.44}],shouldCut:(n,e,t)=>t<3.01?dn(1.81)(n,e):-n.x>.22,decorateUpper:n=>{n.add(Ne(.08,.09,3,Ze,1.53,Ai+.12,.72,!1,!1));const e=new Te(new Wt(.11,.11,md+.4,10),Qs);e.position.set(1.42,md/2,-2.14),n.add(e)}});ke({axis:"x",pos:-7.01,min:1.6,max:4.61,tintHex:12761262,rooms:["util"],shouldCut:xn(0,-1)});ke({axis:"x",pos:-7.01,min:4.61,max:10.02,tintHex:12761262,rooms:["pipe"],shouldCut:xn(0,-1),decorateUpper:n=>{const e=Mt.pipe.floorY,t=new Te(new on(.36,.44),nu);t.position.set(5.65,e+1.62,-6.78),n.add(t);const i=new Te(new St(.72,.78,.36),Wn);i.position.set(5.65,e+1.62,-6.72),i.userData={kind:"log",logId:"log_flush_schedule",noMerge:!0},n.add(i),Vt.push(i)}});const eS=ke({axis:"z",pos:4.61,min:-7.01,max:-3.41,tintHex:12761262,rooms:["pipe","util"],cutouts:[{center:-5.2,width:1.28}],shouldCut:(n,e,t)=>t<-3.41&&(e<4.61&&-n.x>.22||e>=4.61&&-n.x<-.22&&Hi.d_pipe_util==="open")});ke({axis:"x",pos:-3.41,min:1.81,max:4.61,tintHex:12761262,rooms:["util","granny"],shouldCut:vn(-3.41)});const ip=ke({axis:"x",pos:-3.41,min:4.61,max:9.81,tintHex:15130064,rooms:["granny","pipe"],cutouts:[{center:7.2,width:1.46}],shouldCut:vn(-3.41)}),sp=ke({axis:"x",pos:-8.81,min:9.6,max:19.62,tintHex:12761262,rooms:["tenement","scrap_yard"],cutouts:[{center:13.9,width:1.5}],shouldCut:vn(-8.81)}),rp=ke({axis:"x",pos:-7.41,min:19.2,max:28.02,tintHex:12042444,rooms:["sec_hall","night_market"],cutouts:[{center:24.45,width:1.4}],shouldCut:vn(-7.41)}),ap=ke({axis:"x",pos:-9.61,min:27.6,max:35.22,tintHex:14207144,rooms:["lift","black_doc"],cutouts:[{center:28.72,width:1.2}],shouldCut:vn(-9.61)});ke({axis:"x",pos:-2.61,min:34.8,max:41.02,tintHex:13022392,rooms:["control"],shouldCut:xn(0,-1)});ke({axis:"x",pos:3.01,min:-8.01,max:-2.41,tintHex:14075064,rooms:["foundry"],shouldCut:xn(0,-1)});ke({axis:"z",pos:-8.01,min:3.01,max:12.61,tintHex:14075064,rooms:["foundry"],shouldCut:xn(-1,0)});ke({axis:"x",pos:-14.41,min:9.6,max:19.62,tintHex:13615796,rooms:["scrap_yard"],shouldCut:xn(0,-1)});ke({axis:"x",pos:-13.81,min:19.2,max:28.02,tintHex:13943502,rooms:["night_market"],shouldCut:xn(0,-1)});ke({axis:"x",pos:-15.01,min:27.6,max:35.22,tintHex:12637404,rooms:["black_doc"],shouldCut:xn(0,-1)});ke({axis:"z",pos:9.81,min:-14.41,max:-8.81,tintHex:13615796,rooms:["scrap_yard"],shouldCut:xn(-1,0)});const tS=ke({axis:"z",pos:19.41,min:-14.41,max:-8.81,tintHex:13943502,rooms:["scrap_yard","night_market"],cutouts:[{center:-11.6,width:2.2}],shouldCut:dn(19.41)}),nS=ke({axis:"z",pos:27.81,min:-15.01,max:-9.61,tintHex:12637404,rooms:["night_market","black_doc"],cutouts:[{center:-11.6,width:1.6}],shouldCut:dn(27.81)});ke({axis:"z",pos:35.01,min:-15.01,max:-3.81,tintHex:14207144,rooms:["lift","black_doc"],shouldCut:xn(1,0)});ke({axis:"x",pos:-3.41,min:40.81,max:47.61,tintHex:14209210,rooms:["relay_hub"],shouldCut:xn(0,-1)});ke({axis:"z",pos:47.61,min:-3.41,max:2.81,tintHex:14209210,rooms:["relay_hub"],shouldCut:xn(1,0)});ke({axis:"z",pos:47.61,min:2.81,max:8.81,tintHex:12242888,rooms:["bio_sump"],shouldCut:xn(1,0)});const iS=ke({axis:"z",pos:40.81,min:-3.41,max:2.81,tintHex:13022392,rooms:["control","relay_hub"],cutouts:[{center:2,width:1.25}],shouldCut:dn(40.81)}),sS=ke({axis:"z",pos:40.81,min:2.81,max:8.81,tintHex:12893352,rooms:["valves","bio_sump"],cutouts:[{center:5.2,width:1.6}],shouldCut:dn(40.81)}),rS=ke({axis:"x",pos:2.81,min:40.81,max:47.61,tintHex:14209210,rooms:["relay_hub","bio_sump"],cutouts:[{center:44.2,width:1.7}],shouldCut:vn(2.81)}),aS=ke({axis:"x",pos:7.81,min:-2.41,max:9.81,tintHex:12769480,rooms:["filter","hydro_deck"],cutouts:[{center:3.8,width:1.9}],shouldCut:vn(7.81)}),oS=ke({axis:"z",pos:9.81,min:7.81,max:14.81,tintHex:13945528,rooms:["hydro_deck","barge_dock"],cutouts:[{center:11.4,width:1.9}],shouldCut:dn(9.81)}),lS=ke({axis:"x",pos:9.81,min:9.81,max:19.41,tintHex:12504520,rooms:["cistern","barge_dock"],cutouts:[{center:14.6,width:2}],shouldCut:vn(9.81)});ke({axis:"z",pos:19.41,min:9.81,max:14.81,tintHex:13945528,rooms:["barge_dock"],shouldCut:xn(1,0)});ke({axis:"x",pos:3.01,min:-2.41,max:1.81,tintHex:16777215,rooms:["bunk","filter"],shouldCut:vn(3.01)});const cS=ke({axis:"x",pos:3.01,min:1.81,max:9.81,tintHex:15262424,rooms:["granny","filter"],cutouts:[{center:5.6,width:2}],shouldCut:vn(3.01)}),op=ke({axis:"x",pos:-4.01,min:9.81,max:19.41,tintHex:14340290,rooms:["tenement","buck"],cutouts:[{center:12.4,width:1.56}],shouldCut:vn(-4.01)}),lp=ke({axis:"x",pos:-3.21,min:19.41,max:27.81,tintHex:13160408,rooms:["sec_hall","caisson"],cutouts:[{center:23.6,width:1.8}],shouldCut:vn(-3.21)}),cp=ke({axis:"x",pos:-3.81,min:27.81,max:35.01,tintHex:14470064,rooms:["lift","pump_bay"],cutouts:[{center:31.4,width:1.5}],shouldCut:vn(-3.81)}),dS=ke({axis:"x",pos:3.61,min:9.81,max:19.41,tintHex:13160393,rooms:["buck","cistern"],cutouts:[{center:14.6,width:2.1}],shouldCut:vn(3.61)}),uS=ke({axis:"x",pos:3.21,min:19.41,max:27.81,tintHex:12897492,rooms:["caisson","culvert"],cutouts:[{center:23.6,width:1.9}],shouldCut:vn(3.21)}),hS=ke({axis:"x",pos:3.21,min:27.81,max:35.01,tintHex:13616328,rooms:["pump_bay","medbay"],cutouts:[{center:31.4,width:1.5}],shouldCut:vn(3.21)}),fS=ke({axis:"x",pos:2.81,min:35.01,max:40.81,tintHex:13285556,rooms:["control","valves"],cutouts:[{center:37.6,width:1.44}],shouldCut:vn(2.81)}),pS=ke({axis:"z",pos:9.81,min:-8.81,max:-3.41,tintHex:12761262,rooms:["pipe","tenement"],cutouts:[{center:-5.5,width:1.4}],shouldCut:dn(9.81)}),mS=ke({axis:"z",pos:9.81,min:-4.01,max:3.61,tintHex:15130064,rooms:["granny","buck"],cutouts:[{center:-.2,width:2.6}],shouldCut:dn(9.81)}),gS=ke({axis:"z",pos:9.81,min:3.61,max:9.81,tintHex:13160393,rooms:["filter","cistern"],cutouts:[{center:5.7,width:1.5}],shouldCut:dn(9.81)}),_S=ke({axis:"z",pos:19.41,min:-8.81,max:-3.21,tintHex:12765394,rooms:["tenement","sec_hall"],cutouts:[{center:-5.7,width:1.42}],shouldCut:dn(19.41)}),xS=ke({axis:"z",pos:19.41,min:-3.81,max:3.61,tintHex:14209220,rooms:["buck","caisson"],cutouts:[{center:0,width:2.2}],shouldCut:dn(19.41)}),vS=ke({axis:"z",pos:19.41,min:3.61,max:9.81,tintHex:12372164,rooms:["cistern","culvert"],cutouts:[{center:5.8,width:1.5}],shouldCut:dn(19.41)}),MS=ke({axis:"z",pos:27.81,min:-9.61,max:-3.21,tintHex:13682360,rooms:["sec_hall","lift"],cutouts:[{center:-5.6,width:1.44}],shouldCut:dn(27.81)}),SS=ke({axis:"z",pos:27.81,min:-3.81,max:3.21,tintHex:13682878,rooms:["caisson","pump_bay"],cutouts:[{center:0,width:1.8}],shouldCut:dn(27.81)}),yS=ke({axis:"z",pos:27.81,min:3.21,max:8.21,tintHex:13157578,rooms:["culvert","medbay"],cutouts:[{center:5.5,width:1.48}],shouldCut:dn(27.81)}),bS=ke({axis:"z",pos:35.01,min:-3.81,max:3.21,tintHex:13285560,rooms:["pump_bay","control"],cutouts:[{center:.1,width:1.54}],shouldCut:dn(35.01)}),ES=ke({axis:"z",pos:35.01,min:3.21,max:7.81,tintHex:13353656,rooms:["medbay","valves"],cutouts:[{center:5.1,width:1.46}],shouldCut:dn(35.01)});for(const n of["foundry","hydro_deck","barge_dock","culvert","medbay","valves","bio_sump"]){const e=Mt[n],t=pt[n],i=e.x1-e.x0+.3,s=(e.x0+e.x1)/2,r=e.z1+.16,a=e.floorY;for(let o=e.x0;o<=e.x1+.05;o+=1.95)t.add(Ne(.06,.98,.06,Ze,o,a+.49,r,!1,!1));t.add(Ne(i,.065,.065,Ze,s,a+.96,r,!1,!1)),t.add(Ne(i,.045,.045,Ze,s,a+.48,r,!1,!1))}const $n={steel:Ze,copper:Da,pipe:Qs,wood:qr,awning:eu,crate:tu,dark:new Gt({map:Ri.map,color:3885145}),hazard:zr,toxic:new et({color:1096065,transparent:!0,opacity:.78}),cyan:Kf,red:qf,amber:new Gt({map:Ri.map,color:14257707}),brass:new Gt({map:Vf.map,color:15122024}),rust:new Gt({map:Ri.map,color:9065022}),olive:new Gt({map:Ri.map,color:6056792}),teal:new Gt({map:Ri.map,color:3894901}),slate:new Gt({map:Ri.map,color:6451844}),blanket:Yf,cloth:new Gt({map:Ri.map,color:13617594}),vent:$f,glowAmber:new et({color:16638023}),glowOrange:new et({color:16347926}),glowCyan:new et({color:3718648}),glowRed:new et({color:16478597}),glowGreen:new et({color:4906624})},Ia=new Map,xl=new Map;for(const n of iM){const e=pt[n.room],t=$n[n.mat]??Ze;let i;if(n.shape==="cyl"){const s=new Wt(n.w*.5,n.d*.5,n.h,10);i=new Te(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!!n.castShadow,i.receiveShadow=!0}else if(n.shape==="torus"){const s=new hl(n.w*.5,n.h*.5,6,12);i=new Te(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!!n.castShadow,i.receiveShadow=!0}else if(n.shape==="plane"){const s=new on(n.w,n.h);i=new Te(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!1,i.receiveShadow=!0}else i=Ne(n.w,n.h,n.d,t,n.x,n.y,n.z,!!n.castShadow,!0);if(n.rotX&&(i.rotation.x=n.rotX),n.rotY&&(i.rotation.y=n.rotY),n.rotZ&&(i.rotation.z=n.rotZ),n.inspect&&(i.userData={kind:"inspect",text:n.inspect,noMerge:!0},Vt.push(i)),n.pickupId){i.userData={kind:"pickup",pickupId:n.pickupId,noMerge:!0},Vt.push(i);const s=new Te(new St(Math.max(.95,n.w+.3),Math.max(1.2,n.h+.3),Math.max(.95,n.d+.3)),Wn);s.position.set(n.x,n.y,n.z),s.userData={kind:"pickup",pickupId:n.pickupId,noMerge:!0},e.add(s),Vt.push(s),xl.set(n.pickupId,i)}if(n.crateLoot){i.userData={kind:"extra_crate",crate:n.crateLoot,noMerge:!0},Vt.push(i);const s=Ne(n.w+.04,.08,n.d+.04,Ze,n.x,n.y+n.h/2+.04,n.z,!1,!0);s.userData.noMerge=!0,e.add(s),Ia.set(n.crateLoot.id,{lid:s,baseRotX:0,open:D.lootedIds.includes(n.crateLoot.id),bump:0});const r=new Te(new St(1.1,1.05,1.1),Wn);r.position.set(n.x,n.y+.15,n.z),r.userData={kind:"extra_crate",crate:n.crateLoot,noMerge:!0},e.add(r),Vt.push(r)}e.add(i)}const dp=Mt.pipe.floorY+1.05,$a=new Te(new hl(.26,.06,6,12),Da);$a.position.set(7.2,dp,-6.05);$a.userData={kind:"pickup",pickupId:"valve_1",noMerge:!0};pt.pipe.add($a);Vt.push($a);const vl=new Te(new St(.95,1.2,.95),Wn);vl.position.set(7.2,dp,-6.05);vl.userData={kind:"pickup",pickupId:"valve_1",noMerge:!0};pt.pipe.add(vl);Vt.push(vl);xl.set("valve_1",$a);for(const n of sM){const e=new Te(new on(.34,.42),nu);e.position.set(n.x,n.y,n.z),n.wall==="w"&&(e.rotation.y=Math.PI/2),e.userData.noMerge=!0,pt[n.room].add(e);const t=new Te(new St(n.wall==="w"?.42:.76,.84,n.wall==="w"?.76:.42),Wn);t.position.set(n.x+(n.wall==="w"?.06:0),n.y,n.z+(n.wall==="w"?0:.06)),t.userData={kind:"log",logId:n.logId,noMerge:!0},pt[n.room].add(t),Vt.push(t)}const $r=new Map,wS={d_bunk_granny:jM,d_granny_pipe:ip,d_pipe_util:eS,d_granny_filter:cS,d_pipe_tenement:pS,d_granny_buck:mS,d_filter_cistern:gS,d_tenement_buck:op,d_buck_cistern:dS,d_tenement_sec:_S,d_buck_caisson:xS,d_cistern_culvert:vS,d_sec_caisson:lp,d_caisson_culvert:uS,d_sec_lift:MS,d_caisson_pump:SS,d_culvert_medbay:yS,d_lift_pump:cp,d_pump_medbay:hS,d_pump_control:bS,d_medbay_valves:ES,d_control_valves:fS,d_foundry_filter:JM,d_foundry_hydro:QM,d_filter_hydro:aS,d_hydro_barge:oS,d_cistern_barge:lS,d_ten_scrap:sp,d_scrap_nmarket:tS,d_sec_nmarket:rp,d_nmarket_doc:nS,d_lift_doc:ap,d_control_relay:iS,d_valves_biosump:sS,d_relay_biosump:rS};for(const n of rs){const e=Hi[n.id],t=Jf(e),i=[],s=wS[n.id],r=[...n.rooms],a=Math.max(...r.map(u=>Mt[u].floorY)),o=new Et;o.userData.noMerge=!0,Hn.add(o);const l=new Te(new St(n.axis==="x"?n.width+.18:.68,Ai,n.axis==="z"?n.width+.18:.68),Wn);l.position.set(n.x,a+Ai/2,n.z),l.userData={kind:"door",doorId:n.id,noMerge:!0},o.add(l),Vt.push(l);let c=null;if(s&&n.initialState!=="open"){const u=n.axis==="x"?Ne(.28,.09,.08,t,n.x,a+Ai+.04,n.z+.25,!1,!1):Ne(.08,.09,.28,t,n.x-.25,a+Ai+.04,n.z,!1,!1);u.userData.noMerge=!0,s.add(u),i.push(u),c=new Et,c.userData.noMerge=!0;const h=n.id==="d_bunk_granny"?BM:HM,g=n.axis==="x"?Ne(n.width+.04,Ai-.06,.09,h,0,(Ai-.06)/2,0,!0,!0):Ne(.09,Ai-.06,n.width+.04,h,0,(Ai-.06)/2,0,!0,!0);if(c.add(g),n.initialState==="locked"){const m=n.axis==="x"?Ne(n.width*.72,.12,.15,Ze,0,1.12,0,!1,!0):Ne(.15,.12,n.width*.72,Ze,0,1.12,0,!1,!0);c.add(m)}const x=n.axis==="z"?-.22:0,f=n.axis==="x"?.22:0;c.position.set(n.x+x,a+.02,n.z+f),s.add(c)}const d=n.axis==="x"?Ne(n.width*.42,.028,.09,t,n.x,a+.024,n.z,!1,!1):Ne(.09,.028,n.width*.42,t,n.x,a+.024,n.z,!1,!1);d.userData.noMerge=!0,o.add(d),i.push(d),$r.set(n.id,{spec:n,rooms:r,metaGroup:o,slideGroup:c,ledMeshes:i,slideProgress:e==="open"?1:0,rattleT:0})}function ol(){for(const[n,e]of Object.entries(pt))e.visible=mn.has(n);for(const n of _l){const e=n.rooms.some(t=>mn.has(t));n.curb.visible=e,n.allowed=e,n.upper.visible=e&&n.curCut<.96}for(const n of $r.values())n.metaGroup.visible=n.rooms.some(e=>mn.has(e));Ki=!0}function TS(n,e=!0){return mn.has(n)?!1:(mn.add(n),ol(),Fa(),e&&su(),!0)}function gs(n,e,t=!0){Hi[n]=e;const i=$r.get(n);if(!i)return;const s=Jf(e);for(const r of i.ledMeshes)r.material=s;t&&su(),Ki=!0}const Ui=new Et;Ui.position.set(-1.1,0,-1.78);for(const n of[-.98,.98])for(const e of[-.46,.46])Ui.add(Ne(.075,2.08,.075,Ze,n,1.04,e,!0,!0));for(const n of[.36,1.44])Ui.add(Ne(2.04,.09,1,Ze,0,n,0,!0,!0)),Ui.add(Ne(1.94,.16,.9,Yf,0,n+.12,0,!0,!0)),Ui.add(Js(.4,.11,.66,13157040,-.7,n+.24,0,!0)),Ui.add(Js(.64,.06,.88,4140580,.62,n+.22,0,!0));for(const n of[.42,.84])Ui.add(Ne(.04,1.56,.04,Ze,n,.82,.53,!1,!0));for(let n=.32;n<=1.46;n+=.28)Ui.add(Ne(.42,.035,.035,Ze,.63,n,.53,!1,!0));const Ml=new Te(new St(2.14,2.05,1.1),Wn);Ml.position.set(0,1.02,0);Ml.userData={kind:"inspect",text:"Iron bunk bolted into Unit 0. Thin blanket, smells of rain & oil.",noMerge:!0};Ui.add(Ml);Vt.push(Ml);pt.bunk.add(Ui);const tr=new Et;tr.position.set(.32,0,-2);tr.add(Ne(.62,.66,.56,qr,0,.33,0,!0,!0));tr.add(Ne(.54,.04,.48,Ze,0,.67,0,!1,!0));tr.add(new Te(new Wt(.11,.14,.05,10),Ze).translateY(.71));tr.add(Ne(.04,.36,.04,Ze,0,.91,0,!1,!0));const up=js(new Wt(.11,.2,.22,12),16639626);up.position.set(0,1.14,0);tr.add(up);pt.bunk.add(tr);const _s=new Et;_s.userData.noMerge=!0;{const n=new Et;n.position.set(-1.65,0,.1),n.add(Ne(.76,.46,.92,tu,0,.23,0,!0,!0));for(const t of[-.34,.34])n.add(Ne(.79,.48,.08,Ze,0,.24,t,!1,!0));n.add(Ne(.03,.08,.84,zr,.38,.14,0,!1,!1)),n.add(js(new St(.24,.11,.14),3462041).translateY(.45)),_s.position.set(-.38,.46,0),_s.add(Ne(.78,.09,.94,Ze,.38,.045,0,!0,!0)),n.add(_s);const e=new Te(new St(1.12,.92,1.24),Wn);e.position.set(0,.46,0),e.userData={kind:"crate",id:"bunk",noMerge:!0},n.add(e),Vt.push(e),pt.bunk.add(n)}const Kr=new Et;Kr.position.set(-1.66,0,1.82);Kr.add(Ne(.46,.07,.72,Ze,0,.035,0,!1,!0));for(let n=0;n<6;n+=1)Kr.add(Ne(.32,.62,.055,qf,0,.38,-.26+n*.104,!1,!0));const hp=js(new St(.22,.34,.48),16347926);hp.position.set(.08,.34,0);Kr.add(hp);const Sl=new Te(new St(.68,.86,.88),Wn);Sl.position.set(0,.43,0);Sl.userData={kind:"inspect",text:"Rattling oil coil keeps the Sump damp off.",noMerge:!0};Kr.add(Sl);Vt.push(Sl);pt.bunk.add(Kr);pt.bunk.add(new Te(new Wt(.19,.15,.32,10),Qs).translateX(1.05).translateY(.16).translateZ(-1.8));const Ua=new Te(new Xa(.032,6,6),new et({color:9741240}));Ua.position.set(1.05,2.5,-1.8);Ua.userData.noMerge=!0;pt.bunk.add(Ua);const Gi=new Et;Gi.position.set(4.3,0,-2.35);Gi.add(Ne(2.95,.92,.98,qr,0,.46,0,!0,!0));Gi.add(Ne(3.05,.08,1.08,Ze,0,.95,0,!1,!0));for(const n of[-1.36,1.36])Gi.add(Ne(.08,2.58,.08,Ze,n,1.29,-.32,!1,!0));const fp=Ne(3.2,.09,1.02,eu,0,2.62,-.12,!0,!0);fp.rotation.x=.14;Gi.add(fp);for(const n of[-1.18,1.18]){const e=js(new Wt(.13,.12,.3,8),16486972);e.position.set(n,2.34,.3),Gi.add(e)}const pp=new Te(new Wt(.32,.28,.36,10),Qs);pp.position.set(-.78,1.16,.02);Gi.add(pp);const mp=js(new Wt(.27,.27,.04,10),14251782);mp.position.set(-.78,1.33,.02);Gi.add(mp);Gi.add(Ne(.56,.56,.56,qr,1.08,1.25,-.08,!0,!0));pt.granny.add(Gi);const Gs=new Et;Gs.position.set(6.4,0,1.28);Gs.add(Ne(1.52,.08,1.02,qr,0,.74,0,!0,!0));for(const n of[-.64,.64])for(const e of[-.38,.38])Gs.add(Ne(.07,.74,.07,Ze,n,.37,e,!1,!0));for(const n of[-.38,.36])Gs.add(tp(new Wt(.11,.07,.08,8),13157040,!0).translateX(n).translateY(.82)),Gs.add(new Te(new Wt(.18,.18,.06,8),Ze).translateX(n).translateY(.46).translateZ(.68)),Gs.add(Ne(.07,.44,.07,Ze,n,.22,.68,!1,!0));pt.granny.add(Gs);const xs=new Et;xs.userData.noMerge=!0;{const n=new Et;n.position.set(2.84,Mt.util.floorY,-6.12),n.add(Ne(.82,.5,.72,tu,0,.25,0,!0,!0)),n.add(Ne(.76,.08,.03,zr,0,.15,.37,!1,!1)),xs.position.set(0,.5,-.36),xs.add(Ne(.84,.09,.74,Ze,0,.045,.36,!0,!0)),n.add(xs);const e=new Te(new St(1.24,1.05,1.18),Wn);e.position.set(0,.52,0),e.userData={kind:"crate",id:"util",noMerge:!0},n.add(e),Vt.push(e),pt.util.add(n)}const ru=Mt.filter.floorY;for(const n of[5.15,6.05,6.95]){const e=new Et;e.position.set(-1.5,ru,n);const t=new Te(new Wt(.42,.46,.36,12),Da).translateY(.18);t.castShadow=!0,t.receiveShadow=!0,e.add(t);const i=new Te(new Wt(.36,.36,1.95,12),Kf).translateY(1.33);e.add(i);const s=new Te(new Wt(.42,.4,.34,12),Da).translateY(2.48);s.castShadow=!0,e.add(s);const r=new Te(new Wt(.08,.08,.72,8),Qs);r.rotation.z=Math.PI/2,r.position.set(-.56,1.9,0),e.add(r),pt.filter.add(e)}pt.filter.add(Ne(.68,.44,.54,qr,1.6,ru+.22,3.92,!0,!0));for(const[n,e]of[[1.38,3.86],[1.64,3.98],[1.8,3.8]])pt.filter.add(js(new Wt(.06,.06,.03,8),3718648).translateX(n).translateY(ru+.455).translateZ(e));const AS=rM({worldGroup:Hn,roomGroups:pt,interiorNorthUppers:{granny:ip,buck:op,caisson:lp,pump_bay:cp,tenement:sp,sec_hall:rp,lift:ap},mats:{steel:Ze,pipe:Qs,copper:Da,dark:$n.dark,slate:$n.slate,rust:$n.rust,olive:$n.olive,teal:$n.teal,amber:$n.amber,awning:eu,cloth:$n.cloth,hazard:zr,grate:Xf,glowAmber:$n.glowAmber,glowOrange:$n.glowOrange,glowCyan:$n.glowCyan,glowRed:$n.glowRed,glowGreen:$n.glowGreen,glowDim:new et({color:3228508}),wallDark:new et({color:1581876})},mergeStatic:kr}),RS=new x0(9087175,3226183,1.08);ws.add(RS);const $o=new B(-6.5,13,8.5),Nn=new y0(11191518,1.06);Nn.position.copy(Zs).add($o);Nn.castShadow=!0;Nn.shadow.mapSize.set(1024,1024);Nn.shadow.camera.near=2;Nn.shadow.camera.far=36;const yl=11.5;Nn.shadow.camera.left=-yl;Nn.shadow.camera.right=yl;Nn.shadow.camera.top=yl;Nn.shadow.camera.bottom=-yl;Nn.shadow.bias=-5e-4;Nn.shadow.normalBias=.03;ws.add(Nn);ws.add(Nn.target);let uc=new He(Zs.x,Zs.z);const Na=[];for(let n=0;n<4;n+=1){const e=new M0(16759896,n===0?6.4:0,10.8,1.38);e.position.set(.25,2.35,-.35),ws.add(e),Na.push({light:e,assignedRoom:n===0?"bunk":null,targetIntensity:n===0?6.4:0})}function Fa(){const n=de.position.x,e=de.position.z,t=Array.from(mn).map(i=>{const s=Mt[i],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;return{id:i,d:Math.hypot(r-n,a-e)}}).sort((i,s)=>i.d-s.d).slice(0,4);for(let i=0;i<Na.length;i+=1){const s=Na[i],r=t[i];if(!r){s.assignedRoom=null,s.targetIntensity=0;continue}const a=tM[r.id];s.assignedRoom!==r.id&&(s.assignedRoom=r.id,s.light.position.set(a.x,a.y,a.z),s.light.color.setHex(a.color),s.light.distance=a.dist,s.light.intensity=0),s.targetIntensity=a.intensity}}const CS=new on(1,1);function Ts(n,e,t,i,s,r,a,o=!1){const l=new et({map:Wf,color:e,transparent:!0,opacity:t,blending:Sc,depthWrite:!1}),c=new Te(CS,l);return c.rotation.x=-Math.PI/2,c.position.set(i,.017,s),c.scale.set(r,a,1),o&&(c.userData.noMerge=!0),pt[n].add(c),c}const PS=Ts("bunk",16347926,.34,-1.28,1.55,2.8,2.6,!0);Ts("bunk",16498468,.22,.36,-1.85,3,2.6,!0);Ts("granny",16096779,.2,4.55,-1.2,3.8,3,!0);Ts("filter",2282478,.22,-1.15,5.2,3.4,4.4,!0);Ts("buck",16498468,.22,12.8,-1.1,4.2,3.2,!0);Ts("cistern",1096065,.3,12.7,5.4,4.6,3.4,!0);Ts("lift",16638023,.28,25.35,-5,4.4,3,!0);Ts("control",16007006,.24,31.8,-.4,4,4,!0);const gp=[],LS=new on(.36,.36);function bl(n,e,t,i,s,r,a=14870768){for(let o=0;o<s;o+=1){const l=new et({map:Wf,color:a,transparent:!0,opacity:.26,depthWrite:!1}),c=new Te(LS,l);c.position.set(e,t,i),c.userData.noMerge=!0,pt[n].add(c),gp.push({mesh:c,mat:l,room:n,ox:e,oy:t,oz:i,phase:o/s,speed:.45+Math.random()*.22,rise:r})}}bl("granny",3.52,1.42,-2.33,4,.9,16708551);bl("pipe",7.2,Mt.pipe.floorY+1.65,-6.28,5,1.25,14870768);bl("cistern",14.62,Mt.cistern.floorY+.35,6.72,6,1.2,3462041);bl("pump_bay",30.06,1.9,-2.4,5,1.3,14870768);const DS=new _0,ll=new Map;function Zr(n,e){const t=ll.get(n);t&&e&&e(t);const i=DS.load(n,s=>{const r=s.image;if(r&&r.width&&r.height){const a=r.width/r.height;ll.set(n,a),e&&e(a)}});return i.magFilter=Tt,i.minFilter=Tt,i.generateMipmaps=!1,i.colorSpace=Bn,i}let Ma=.569,_p=.644,xp=.594;const _d=Zr("./art/hero.png",n=>{Ma=n}),IS=Zr("./art/hero_walk_a.png",n=>{_p=n}),US=Zr("./art/hero_walk_b.png",n=>{xp=n}),vp=new on(1,.76),Sa=new et({map:_d,transparent:!0,alphaTest:.42,side:En}),Dr=1.66,kn=new Te(new on(Dr,Dr),Sa);kn.position.y=Dr/2;kn.scale.set(Ma,1,1);const de=new Et;de.userData.noMerge=!0;de.position.copy(Zs);de.add(kn);const El=new Te(vp,Zf);El.scale.set(1.12,1.16,1);El.rotation.x=-Math.PI/2;El.position.y=.018;de.add(El);Hn.add(de);const wl=[],Mp=new Map;function $t(n){const e=n.h??1.62,t=pt[n.room],i=n.spritePath??`./art/sprites/${n.sprite}.webp`;let s=null;const r=Zr(i,g=>{s&&(s.aspect=g,s.mesh.scale.x=g)}),a=new et({map:r,transparent:!0,alphaTest:.42,side:En}),o=ll.get(i)??.54,l=Mt[n.room].floorY,c=new Te(new on(e,e),a);c.scale.x=o,c.position.set(n.x,l+e/2,n.z),c.userData={kind:"npc",cfg:n,noMerge:!0},t.add(c),Vt.push(c);const d=new Te(new St(.96,e+.16,.96),Wn);d.position.set(n.x,l+(e+.16)/2,n.z),d.userData={kind:"npc",cfg:n,noMerge:!0},t.add(d),Vt.push(d);const u=new Te(vp,Zf);u.rotation.x=-Math.PI/2,u.position.set(n.x,l+.018,n.z),t.add(u);const h={sprite:n.sprite,encounterId:n.encounterId,mesh:c,hitMesh:d,room:n.room,x:n.x,z:n.z,phase:n.x*1.7+n.z,h:e,aspect:o,talkBounce:0};s=h,wl.push(h),Mp.set(n.sprite,h)}function Un(n){Yt(),n.leveledUp&&(Gp(),_i("gold"),yt(de.position.x,de.position.z,16498468,.35,2.2,.62),Rt(de.position.x,1,de.position.z,16638023,16,2.6,4.2,.72),sn(de.position.x,2.1,de.position.z,`LEVEL ${D.level}!`,"#fde047"),Ie(`LEVEL UP! Reached LV ${D.level} — HP restored.`)),n.pendingPerk&&window.setTimeout(()=>Sp(),280)}function Sp(){const n=Object.keys(Bs).filter(e=>!D.perks.includes(e));n.length===0||D.perks.length>=D.level-1||ys(`LEVEL ${D.level} PERK`,"hero_determined","Choose one permanent upgrade for your run (saved in save_v1):",n.slice(0,4).map(e=>({label:`${Bs[e].name.toUpperCase()} (${Bs[e].desc})`,accent:"amber",onClick:()=>{lM(D,e),zt(),We(),Yt(),Ie(`Perk unlocked: ${Bs[e].name}!`)}})))}function cl(n){const e=cM(D,n);e&&ys(`${e.title.toUpperCase()} · ${e.tag}`,e.portrait??"obj_slab",`${e.location}

${e.body}`,[{label:"CLOSE",accent:"accent",onClick:We}])}$t({room:"granny",sprite:"npc_mina",x:4.3,z:-1.25,speaker:"GRANNY TANG",portrait:"granny_warm",line:()=>D.flags.q_dignity==="fought"?"Still shaking, kid. That scrapper won't sniff around this kettle again. Take a bowl on the house anytime you're bruised.":"Eat while it's hot. Those Floor-14 rats are circling again — watch the Pipe Seam hatch if you slip out back.",buttons:()=>{const n=[],e=D.flags.q_dignity==="fought"||D.flags.q_greens==="done";return D.flags.q_greens==="got_seeds"&&n.push({label:"GIVE HYDRO GREENS (+45¤ · +40 XP)",accent:"amber",onClick:()=>{D.flags.q_greens="done";const t=zi(D,45),i=In(D,40);zt(),Yt(),We(),Ie(`Granny loved the greens! Free broth forever (+${t}¤ · +40 XP).`),Un(i)}}),n.push({label:e?"HOT NOODLES (FREE · +15 HP)":"HOT NOODLES (-10¤ · +15 HP)",accent:"amber",onClick:()=>{if(!e&&!Jd(D,10)){Ie("Need 10¤ for a hot bowl.");return}const t=Df(D,15);D.flags.act1_has_noodle_bowl=!0,Ft(D),zt(),Yt(),We(),Ie(t>0?`Warm ginger broth! +${t} HP.`:"Warm broth settled your stomach.")}}),n.push({label:"RATION LEDGER",accent:"accent",onClick:()=>cl("log_granny_ledger")}),n.push({label:"CLOSE",onClick:We}),n}});$t({room:"granny",sprite:"npc_tessa",x:6.4,z:.35,speaker:"RESIDENT",portrait:"local_sister",line:"Ration cut again. At least Granny's broth still tastes like ginger instead of iron."});$t({room:"granny",sprite:"act1_extorter",encounterId:"act1_extorter",x:7.8,z:-.5,speaker:"F14 SCRAPPER",portrait:"scrapper_threat",line:()=>D.flags.q_dignity==="paid"?"Coin's square for this cycle, sump-rat. Keep your head down.":"Keep walking, sump-rat. Levy goes up tomorrow — tell the old woman to have double ready.",buttons:()=>D.flags.q_dignity==="paid"?[{label:"LEAVE",onClick:We}]:[{label:"PAY LEVY (-20¤ · +25 XP)",accent:"amber",onClick:()=>{if(!Jd(D,20)){Ie("Need 20¤ to pay the levy.");return}D.flags.q_dignity="paid",D.flags.p3d_tone_empathy=Number(D.flags.p3d_tone_empathy??0)+1;const n=In(D,25);We(),Ie("Paid Granny’s levy (-20¤ · +25 XP)."),Un(n)}},{label:"STAND FIRM [2AP FIGHT]",accent:"danger",onClick:()=>{We(),As("act1_extorter")}},{label:"NOT NOW",onClick:We}]});$t({room:"pipe",sprite:"npc_jin",x:7.5,z:-5.2,speaker:"OLD VALVE-CUTTER",portrait:"local_cutter",line:()=>Rr?"Chalk code is 4-1-9. Grab whatever is left inside the Utility Stash closet.":"Hear that hiss? Pressure's climbing. Take the chalk code for the locked closet west of here — 4-1-9.",onTalk:()=>{const n=!Rr;Rr=!0,D.flags.act1_cutter_hint=!0,n?(zt(),Ie("Learned Utility Stash chalk code (4-1-9 · +15 XP)."),Un(In(D,15))):Ft(D)}});$t({room:"filter",sprite:"act1_shen",x:-.2,z:5.4,speaker:"OLD SHEN",portrait:"shen_calm",line:()=>D.flags.q_algae==="done"?"Those fungal spores cleaned the carbon filter bed overnight. Maybe Floor 0 holds on a bit longer.":"All three filters are holding, barely. If you find living fungal spores east past Valve Pit, bring me a sample.",buttons:()=>{const n=[];return D.flags.q_algae==="got_sample"&&n.push({label:"GIVE ALGAE SAMPLE (+60¤ · +55 XP · +2 STIMS)",accent:"amber",onClick:()=>{D.flags.q_algae="done",D.stims+=2;const e=zi(D,60),t=In(D,55);zt(),Yt(),We(),Ie(`Delivered algae sample! (+${e}¤ · +55 XP · +2 Stims)`),Un(t)}}),n.push({label:"CLOSE",onClick:We}),n},onTalk:()=>{D.flags.p3d_checked_filters||(D.flags.p3d_checked_filters=!0,Ie("Checked West Filter Bank (+20 XP)."),Un(In(D,20)))}});$t({room:"filter",sprite:"act1_pea",x:1.75,z:4.75,h:1.24,speaker:"PEA",portrait:"pea_hopeful",line:"I washed the blue caps again. Is the sky really the same color above Floor 100?"});$t({room:"tenement",sprite:"npc_mina",x:12.2,z:-5.5,speaker:"WASHERWOMAN",portrait:"local_washer",line:"Air-exchange deduction went up again. Read the posted notice on the north wall if you want to see how they drain us."});$t({room:"tenement",sprite:"npc_tessa",x:15.9,z:-5.5,speaker:"SICK TENANT'S SISTER",portrait:"local_sister",line:"My brother’s coughing iron dust. The clinic flyer says allocation is deferred eleven cycles… check the East Med-Bay if you get past Caisson."});function xd(){const n=qp(D),e=Number(D.flags.act1_valves_found??0),t=[];e>=2&&!D.flags.act1_valves_sold&&t.push({label:"SELL 2 COPPER VALVES (+70¤ · +30 XP)",accent:"amber",onClick:()=>{D.flags.act1_valves_sold=!0;const i=zi(D,70),s=In(D,30);zt(),Yt(),Ie(`Sold 2 copper valves (+${i}¤ · +30 XP).`),Un(s),xd()}});for(const i of n.slice(0,6))i.slot!=="consumable"&&D.ownedItems.includes(i.id)||t.push({label:`${i.name} (${i.cost}¤)`,accent:i.slot==="weapon"?"accent":void 0,onClick:()=>{if(!Jd(D,i.cost)){Ie(`Need ${i.cost}¤ for ${i.name}.`);return}Xo(D,i.id),zt(),Yt(),Ie(`Bought ${i.name}!`),xd()}});t.push({label:"CLOSE",onClick:We}),ys("BUCK'S CORNER · SHOP","buck_shrewd",`Credits: ${D.money}¤. Fair prices don't patch a leaking bulkhead—keep the rivet gun oiled.`,t)}$t({room:"buck",sprite:"npc_dex",x:14.88,z:-1.85,speaker:"BUCK",portrait:"buck_shrewd",line:"Bring me clean copper valves and I pay fair coin. Need iron, vests, or stims before Pump Bay?",buttons:()=>[{label:"OPEN SHOP",accent:"amber",onClick:xd},{label:"CLOSE",onClick:We}]});$t({room:"cistern",sprite:"cis_drone",spritePath:"./art/drone.png",encounterId:"cis_drone",x:15.2,z:4.6,h:1.32,speaker:"SEC-DRONE",portrait:"obj_relay",line:"BZZT — RESTRICTED RETENTION WELL. CLEARANCE REVOKED.",buttons:()=>[{label:"ENGAGE DRONE [2AP FIGHT]",accent:"danger",onClick:()=>{We(),As("cis_drone")}},{label:"BACK OFF",onClick:We}]});$t({room:"caisson",sprite:"act1_guard_young",x:23.2,z:-1.1,speaker:"TOBY (YOUNG GUARD)",portrait:"toby_nervous",line:()=>D.flags.p3d_toby_done?"Keep low past Pump Bay. The trooper inside rotates toward the ballast crates.":"I'm only on gate shift till morning… you don't want trouble with Pump Bay. Just leave me out of it, okay?",buttons:()=>D.flags.p3d_toby_done?[{label:"NOD",onClick:We}]:[{label:"CALM HIM DOWN (+20 XP)",accent:"accent",onClick:()=>{D.flags.p3d_toby_done=!0,D.flags.p3d_tone_empathy=Number(D.flags.p3d_tone_empathy??0)+1,We(),Ie("Toby lowered his baton (+20 XP)."),Un(In(D,20))}},{label:"LEAVE",onClick:We}]});$t({room:"caisson",sprite:"npc_riko",x:21,z:1.85,speaker:"COURIER",portrait:"local_courier",line:"Control Chamber sits east past Pump Bay. Hack the Security Terminal north of here first if you want an easier breach."});$t({room:"culvert",sprite:"enemy_striker",encounterId:"tun_striker",x:25.4,z:5.3,speaker:"BUREAU SCOUT",portrait:"scrapper_threat",line:"No Sump-rats past the culvert line. Draw down and step back!",buttons:()=>[{label:"FIGHT SCOUT [2AP]",accent:"danger",onClick:()=>{We(),As("tun_striker")}},{label:"RETREAT",onClick:We}]});$t({room:"pump_bay",sprite:"enemy_enforcer",encounterId:"dep_enforcer",x:32.8,z:-1.35,speaker:"BUREAU TROOPER",portrait:"claire_cold",line:()=>D.flags.p3d_sec_hacked?"Suit servos glitching—! Hold the Pump Bay line!":"Authorized Bureau personnel only. Clear the bay immediately.",buttons:()=>[{label:"BREACH [2AP FIGHT]",accent:"danger",onClick:()=>{We(),As("dep_enforcer")}},{label:"FALL BACK",onClick:We}]});$t({room:"control",sprite:"act1_claire",encounterId:"act1_claire",x:38,z:-.45,speaker:"INSPECTOR CLAIRE",portrait:"claire_cold",line:()=>D.flags.act1_claire==="persuaded"?"Use the Main Pressure Console behind me. I never signed off on flooding those families.":!!D.readLogs?.includes("log_flush_schedule")&&!!D.readLogs?.includes("log_staging_order")?"You pulled both the Flush Schedule and Staging Order? My quota review was tied to this… put the console down, or prove it.":"Pump Bay is locked under Floor 14 overflow protocol. Step away from the pressure console.",buttons:()=>{if(D.flags.act1_claire==="persuaded")return[{label:"APPROACH CONSOLE",onClick:We}];const n=[];return!!D.readLogs?.includes("log_flush_schedule")&&!!D.readLogs?.includes("log_staging_order")&&n.push({label:"PRESENT EVIDENCE (+80 XP)",accent:"accent",onClick:()=>{D.flags.act1_claire="persuaded",D.flags.p3d_tone_empathy=Number(D.flags.p3d_tone_empathy??0)+2,We(),Ie("Inspector Claire stood down! (+80 XP)"),Un(In(D,80))}}),n.push({label:"FIGHT CLAIRE [2AP BOSS]",accent:"danger",onClick:()=>{We(),As("act1_claire")}}),n.push({label:"STEP BACK",onClick:We}),n}});function yp(){D.flags.act1_stage="complete",Ft(D);const n=D.readLogs?.length??0,e=D.flags.act1_claire==="persuaded"?"Persuaded Claire":"Defeated Claire";ys("ACT I COMPLETE · LIFT F14","obj_lift",`The brass Waste-Lift grinds upward past Rust Bottom.

LV ${D.level} · ${D.money}¤ · Logs ${n}/10
Control Chamber: ${e}
Rooms Explored: ${mn.size}/${Yr.length}

Export your GS1: code from ≡ SAVE to keep your run forever.`,[{label:"OPEN SAVE / EXPORT GS1:",accent:"accent",onClick:()=>{We(),Al("save")}},{label:"KEEP EXPLORING",onClick:We}])}$t({room:"lift",sprite:"npc_hale",x:31.4,z:-6.5,speaker:"CHECKER (LIFT F14)",portrait:"local_checker",line:()=>D.flags.act1_console_done?"Console green across Sub-Level 0. Lift F14 is cleared—ready to ride up?":"No passage past Sub-Level 0 until the Main Pressure Console in Control Chamber is resolved.",buttons:()=>D.flags.act1_console_done?[{label:"RIDE LIFT F14 (FINISH ACT I)",accent:"amber",onClick:yp},{label:"WAIT",onClick:We}]:[{label:"UNDERSTOOD",onClick:We}]});$t({room:"foundry",sprite:"npc_jin",x:-4.4,z:7.4,speaker:"WELDER MO",portrait:"local_cutter",line:()=>D.flags.q_foundry_core==="done"?"Furnace hums smooth again! Take care past the chasm docks.":D.flags.q_foundry_core==="got_coil"?"That copper fuse coil is gleaming — slot it right into my rig?":"Fuse coil blew this morning. Grab the spare Copper Fuse Coil down at Chasm Barge Dock south of Cistern and I pay 70¤.",buttons:()=>{const n=[];return D.flags.q_foundry_core==="got_coil"&&n.push({label:"DELIVER FUSE COIL (+70¤ · +50 XP)",accent:"amber",onClick:()=>{D.flags.q_foundry_core="done";const e=zi(D,70),t=In(D,50);zt(),Yt(),We(),Ie(`Foundry core restored! (+${e}¤ · +50 XP)`),Un(t)}}),n.push({label:"CLOSE",onClick:We}),n}});$t({room:"hydro_deck",sprite:"npc_tessa",x:3.6,z:10.6,speaker:"HYDRO-FARMER LIN",portrait:"local_sister",line:()=>D.flags.q_greens==="done"?"Granny's broth tastes twice as bright with fresh greens!":"Take a fresh tray from the west grow rack and run it up to Granny Tang in Soup Plaza."});$t({room:"black_doc",sprite:"npc_riko",x:31.8,z:-11.9,speaker:"PATCH-DOC REYES",portrait:"local_courier",line:()=>D.flags.q_blackbox==="done"?"Relay shunt keeps the scanners blind up here. Still buying bio-sump algae samples if you spot any.":"Flip the Relay Breaker east of Control Overlook so the Bureau loses eyes on Upper Market — pays 85¤ and two stims. I also buy glowing samples from Fungal Bio-Sump.",buttons:()=>{const n=[];return D.flags.q_blackbox==="pulled"&&n.push({label:"REPORT RELAY SHUNT (+85¤ · +55 XP · +2 STIMS)",accent:"amber",onClick:()=>{D.flags.q_blackbox="done",D.stims+=2;const e=zi(D,85),t=In(D,55);zt(),Yt(),We(),Ie(`Patch-Doc paid out! (+${e}¤ · +55 XP · +2 Stims)`),Un(t)}}),D.flags.q_algae==="got_sample"&&n.push({label:"SELL ALGAE SAMPLE (+60¤ · +55 XP · +2 STIMS)",accent:"accent",onClick:()=>{D.flags.q_algae="done",D.stims+=2;const e=zi(D,60),t=In(D,55);zt(),Yt(),We(),Ie(`Delivered algae sample! (+${e}¤ · +55 XP · +2 Stims)`),Un(t)}}),n.push({label:"CLOSE",onClick:We}),n}});$t({room:"night_market",sprite:"enemy_striker",encounterId:"nm_striker",x:24.4,z:-10.5,speaker:"MARKET ENFORCER",portrait:"scrapper_threat",line:"No unbadged scavs in Upper Market after lights-out. Pay up or step into the neon!",buttons:()=>[{label:"FIGHT ENFORCER [2AP]",accent:"danger",onClick:()=>{We(),As("nm_striker")}},{label:"BACK OFF",onClick:We}]});$t({room:"barge_dock",sprite:"enemy_enforcer",encounterId:"barge_bruiser",x:15.6,z:11.4,speaker:"DOCK BRUISER",portrait:"scrapper_threat",line:"Barge manifest says that copper fuse coil belongs to Floor 14. Hands off!",buttons:()=>[{label:"FIGHT BRUISER [2AP]",accent:"danger",onClick:()=>{We(),As("barge_bruiser")}},{label:"STEP BACK",onClick:We}]});function vd(){for(const n of wl){if(!n.encounterId)continue;const e=sl[n.encounterId],t=e&&D.flags[e.defeatedFlag]===e.defeatedValue,i=$&&$.encounter.id===n.encounterId,s=!!t||!!i;n.mesh.visible=!s,n.hitMesh.visible=!s}}const bs=new Et;bs.userData.noMerge=!0;bs.visible=!1;Hn.add(bs);const bp=new Map,NS=new on(.94,.94),au=new et({color:3718648,transparent:!0,opacity:.28,depthWrite:!1}),FS=new et({color:16498468,transparent:!0,opacity:.34,depthWrite:!1}),Ep=new et({color:16007006,transparent:!0,opacity:.42,depthWrite:!1}),OS=new et({color:6583435,transparent:!0,opacity:.24,depthWrite:!1});for(let n=0;n<Pa;n+=1)for(let e=0;e<Ca;e+=1){const t=Qn(sl.act1_extorter,e,n),i=new Te(NS,au);i.rotation.x=-Math.PI/2,i.position.set(t.x,.032,t.z),i.userData={kind:"combat_tile",gx:e,gy:n,noMerge:!0},bs.add(i),bp.set(`${e},${n}`,i),Vt.push(i)}let Oa=.596;const Br=new et({map:Zr("./art/sprites/act1_extorter.webp",n=>{Oa=n}),transparent:!0,alphaTest:.42,side:En}),Zn=new Te(new on(1.62,1.62),Br);Zn.userData={kind:"combat_enemy",noMerge:!0};bs.add(Zn);Vt.push(Zn);const za=new Te(new St(.98,1.78,.98),Wn);za.userData={kind:"combat_enemy",noMerge:!0};bs.add(za);Vt.push(za);const Ln=document.createElement("div");Ln.className="unit-tag";Ln.style.display="none";Ln.innerHTML='<div class="unit-tag-name" id="e-name">F14 SCRAPPER</div><div class="unit-tag-hp"><i id="e-hp-fill" style="width:100%"></i></div><div class="unit-tag-sub" id="e-sub"></div>';Ff.appendChild(Ln);const zS=Ln.querySelector("#e-name"),kS=Ln.querySelector("#e-hp-fill"),BS=Ln.querySelector("#e-sub"),oa=new B;function wp(n,e,t){return oa.set(n,e,t).project(xt),{x:(oa.x*.5+.5)*window.innerWidth,y:(-oa.y*.5+.5)*window.innerHeight,ok:oa.z>=-1&&oa.z<=1}}function sn(n,e,t,i,s="#fef08a"){const r=wp(n,e,t),a=document.createElement("div");a.className="float-pop",a.textContent=i,a.style.left=`${r.x+(Math.random()-.5)*20}px`,a.style.top=`${r.y}px`,a.style.color=s,Ff.appendChild(a),window.setTimeout(()=>a.remove(),960)}const Jr=new Et;Jr.userData.noMerge=!0;Hn.add(Jr);const HS=new St(.085,.085,.085),ka=[];for(let n=0;n<32;n+=1){const e=new et({color:16777215,transparent:!0,opacity:1,depthWrite:!1}),t=new Te(HS,e);t.visible=!1,Jr.add(t),ka.push({mesh:t,mat:e,vx:0,vy:0,vz:0,gravity:6,life:0,maxLife:.5})}let hc=0;function Rt(n,e,t,i,s=10,r=2,a=5.5,o=.5){for(let l=0;l<s;l+=1){const c=ka[hc];hc=(hc+1)%ka.length;const d=Math.random()*Math.PI*2,u=(.35+Math.random()*.75)*r;c.vx=Math.cos(d)*u,c.vz=Math.sin(d)*u,c.vy=(.45+Math.random()*.85)*r*.78,c.gravity=a,c.life=o*(.7+Math.random()*.45),c.maxLife=c.life,c.mat.color.setHex(i),c.mat.opacity=1,c.mesh.position.set(n,e,t),c.mesh.scale.setScalar(.75+Math.random()*.65),c.mesh.visible=!0}}const GS=new Wa(.32,.44,24),Ba=[];for(let n=0;n<8;n+=1){const e=new et({color:3718648,transparent:!0,opacity:0,side:En,depthWrite:!1}),t=new Te(GS,e);t.rotation.x=-Math.PI/2,t.visible=!1,Jr.add(t),Ba.push({mesh:t,mat:e,life:0,maxLife:.4,startScale:.4,endScale:2.2})}let fc=0;function yt(n,e,t,i=.4,s=2,r=.42){const a=Ba[fc];fc=(fc+1)%Ba.length,a.mat.color.setHex(t),a.mat.opacity=.92,a.startScale=i,a.endScale=s,a.life=r,a.maxLife=r,a.mesh.position.set(n,.036,e),a.mesh.scale.setScalar(i),a.mesh.visible=!0}const VS=new St(.055,.055,1),WS=new Xa(.16,8,8),Ha=[];for(let n=0;n<4;n+=1){const e=new et({color:16638023,transparent:!0,opacity:0,depthWrite:!1}),t=new Te(VS,e);t.visible=!1;const i=new et({color:16707722,transparent:!0,opacity:0,depthWrite:!1}),s=new Te(WS,i);s.visible=!1,Jr.add(t,s),Ha.push({mesh:t,mat:e,flash:s,flashMat:i,life:0,maxLife:.2})}let pc=0;const we=new B,Co=new B;function XS(n,e,t,i,s,r,a,o=1){const l=Ha[pc];pc=(pc+1)%Ha.length,we.set(n,e,t),Co.set(i,s,r);const c=Math.max(.25,we.distanceTo(Co));l.mesh.position.lerpVectors(we,Co,.5),l.mesh.lookAt(Co),l.mesh.scale.set(o,o,c),l.mat.color.setHex(a),l.mat.opacity=.96,l.mesh.visible=!0,l.flash.position.copy(we),l.flash.scale.setScalar(o*1.15),l.flashMat.color.setHex(a),l.flashMat.opacity=.95,l.flash.visible=!0,l.life=o>1.4?.28:.18,l.maxLife=l.life}const Ni=new Te(new Wa(.42,.54,28),new et({color:3718648,transparent:!0,opacity:0,side:En,depthWrite:!1}));Ni.rotation.x=-Math.PI/2;Ni.position.y=.032;Ni.visible=!1;Jr.add(Ni);function _i(n){oc.className="",oc.offsetWidth,oc.className=n}let Di=0,Dn=0,vs=0,ou=16777215,Hr=0,Gr=0,Ji=null,ma=0,Tl=!1,pn={x:7.6,z:-1.06},Li=null,ga=0,Hs=0,Tp=16777215,Vs=0,Ws=0,Kn=0,Md=-1,zs=0,ks=0;function YS(){if(Di>.002||Dn>.002||vs>0||Hs>0||Math.hypot(Hr,Gr)>.002||Math.hypot(Vs,Ws)>.002||Ji||Li||Kn>0||Tl||zs>.002||ks>.002||ka.some(n=>n.life>0)||Ba.some(n=>n.life>0)||Ha.some(n=>n.life>0)||wl.some(n=>n.talkBounce>0))return!0;for(const n of $r.values())if(n.rattleT>0)return!0;return!1}function Ap(){vs=0,Hr=0,Gr=0,Ji=null,ma=0,Tl=!1,Sa.color.setHex(16777215),kn.rotation.z=0,Hs=0,Vs=0,Ws=0,Li=null,ga=0,Kn=0,Br.color.setHex(16777215),Zn.rotation.z=0,Zn.scale.set(1,1,1)}function gn(n=!1){if(!$){bs.visible=!1,Ni.visible=!1,Ln.style.display="none",Dh.classList.remove("open"),Ap(),vd();return}bs.visible=!0,Dh.classList.add("open"),vd();const e=Mt[$.encounter.room].floorY;for(let o=0;o<Pa;o+=1)for(let l=0;l<Ca;l+=1){const c=bp.get(`${l},${o}`);if(!c)continue;const d=Qn($.encounter,l,o);c.position.set(d.x,e+.032,d.z);const u=Ks($.encounter,l,o);l===$.enemy.x&&o===$.enemy.y&&$.enemy.hp>0?(c.material=Ep,c.visible=!0):l===$.hero.x&&o===$.hero.y?(c.material=FS,c.visible=!0):u!=="floor"?(c.material=OS,c.visible=!0):$.reachable.has(`${l},${o}`)&&$.turn==="player"&&$.hero.ap>0?(c.material=au,c.visible=!0):c.visible=!1}const t=Qn($.encounter,$.enemy.x,$.enemy.y);n?(pn={x:t.x,z:t.z},Li=null,Zn.position.set(t.x,e+.81,t.z)):Math.hypot(t.x-pn.x,t.z-pn.z)>.04&&(Li={x:t.x,z:t.z}),za.position.set(t.x,e+.89,t.z),Zn.visible=$.enemy.hp>0||Kn>0,za.visible=$.enemy.hp>0,Ni.visible=$.hero.overwatch&&$.hero.hp>0,zS.textContent=$.encounter.label,Ih.textContent=$.turn==="player"?`TURN ${$.round}`:"ENEMY TURN",Ih.style.color=$.turn==="player"?"#fde68a":"#fda4af",Uh.innerHTML="";for(let o=0;o<$.hero.apMax;o+=1){const l=document.createElement("span");l.className=`ap-pip${o<$.hero.ap?" filled":""}`,Uh.appendChild(l)}const i=$.preview;if($.turn!=="player")fs.textContent="RESOLVING…",fs.className="preview-chip warn";else if(i&&i.inRange&&i.hasLos){const o=[`-${i.damage}`];i.flanked?o.push(`FLANK ${$.flankMult}×`):i.coverReduction>0&&o.push(`${Math.round(i.coverReduction*100)}% CVR`),$.selectedSkill==="emp"&&o.push("IGN CVR"),fs.textContent=o.join(" · "),fs.className="preview-chip"}else i&&!i.hasLos?(fs.textContent="NO LOS",fs.className="preview-chip warn"):(fs.textContent="OUT OF RANGE",fs.className="preview-chip warn");const s=$.hero.cooldowns.emp??0,r=$.turn==="player"&&!$.enemyBusy&&$.hero.ap>0;ud.classList.toggle("active",$.selectedSkill==="fire"),Yo.classList.toggle("active",$.selectedSkill==="emp"),hd.classList.toggle("active",$.hero.overwatch),Yo.textContent=s>0?`EMP ${s}`:"EMP",fd.textContent=`STIM ${D.stims}`,ud.disabled=!r,Yo.disabled=!r||s>0,hd.disabled=!r||$.hero.overwatch,fd.disabled=!r||D.stims<=0||$.hero.hp>=$.hero.maxHp,zf.disabled=$.turn!=="player"||$.enemyBusy;const a=Math.max(0,$.enemy.hp/$.enemy.maxHp*100);kS.style.width=`${a}%`,BS.textContent=`${$.enemy.hp}/${$.enemy.maxHp}`,Yt()}function As(n="act1_extorter"){Er=[],ya=null,Ap(),$=fM(D,n,de.position.x,de.position.z);const e=$.encounter;Oa=ll.get(e.spritePath)??.6,Br.map=Zr(e.spritePath,r=>{Oa=r}),Br.needsUpdate=!0;const t=Qn(e,$.hero.x,$.hero.y);de.position.set(t.x,Mt[$.encounter.room].floorY,t.z);const i=Qn(e,$.enemy.x,$.enemy.y),s=new B(e.camFocus.x,.9,e.camFocus.z);ps={pos:s.clone().add(La.iso.offset),target:s,zoom:e.camFocus.zoom},yt(t.x,t.z,16498468,.4,1.8,.46),yt(i.x,i.z,16007006,.4,2,.5),vt(),Ie(`2AP Combat vs ${e.label}! Tap blue tile or FIRE/enemy.`),gn(!0)}function Rp(){if(!$)return;const n=$.encounter,e=zi(D,$.enemy.rewardMoney??35),t=$.enemy.rewardXp??40,i=In(D,t);D.player.hp=Math.max(1,$.hero.hp),D.flags[n.defeatedFlag]=n.defeatedValue,Ft(D),$=null,gn(),zt(),_i("gold"),yt(de.position.x,de.position.z,16498468,.4,2,.5),Ie(`${n.label} routed! +${e}¤ · +${t} XP`),Un(i)}function qS(){const n=$?.encounter.id??"act1_extorter";$=null,gn(),ys("DOWNED","hero_neutral","You were knocked flat on the grate. Catch your breath and try a different flank.",[{label:"RETRY FIGHT",accent:"amber",onClick:()=>{const e=Mi(D);D.player.hp=e.maxHp,Ft(D),We(),As(n)}},{label:"RETREAT TO BUNKHOUSE",onClick:()=>{const e=Mi(D);D.player.hp=e.maxHp,Ft(D),de.position.set(-.1,0,.05),Ct.target.set(1.05,.95,-.05),xt.position.copy(Ct.target).add(La.iso.offset),dl="bunk",Qd.textContent="UNIT 0 · BUNKHOUSE",We(),Yt()}}])}function Sd(n,e,t,i,s,r,a){const o=t-n,l=i-e,c=Math.max(.01,Math.hypot(o,l)),d=o/c,u=l/c,h=r?3718648:s?a?16498468:16638023:16478597;XS(n+d*.35,1.02,e+u*.35,t,.96,i,h,r?1.8:1),s?(Hr=-d*.16,Gr=-u*.16,Vs=d*.24,Ws=u*.24,Hs=.2,Tp=r?3718648:a?16498468:16777215,Rt(t,.98,i,r?3718648:a?16498468:16478597,r?14:9,r?2.5:2,5.2,r?.54:.42),r?(yt(t,i,3718648,.35,2.35,.45),_i("emp")):a&&yt(t,i,16498468,.3,1.5,.3),Di=Math.max(Di,r?.16:a?.14:.09)):(Vs=-d*.16,Ws=-u*.16,Hr=d*.22,Gr=u*.22,vs=.24,ou=16007006,Rt(t,.98,i,16007006,10,2,5.5,.42),_i("hit"),Di=Math.max(Di,.15))}function lu(){if(!$||$.turn!=="player"||$.enemyBusy||$.hero.ap<=0)return;const n=$.preview;if(!n||!n.inRange||!n.hasLos){Ie(n&&!n.hasLos?"Line of sight blocked — move to flank!":"Out of range — move closer!");return}const e=Qn($.encounter,$.enemy.x,$.enemy.y),t=$.selectedSkill==="emp";t?(Uo(),$.hero.cooldowns.emp=$p.emp.cooldown,$.selectedSkill="fire"):(vc(),Mc(n.flanked)),Sd(de.position.x,de.position.z,e.x,e.z,!0,t,n.flanked),$.hero.ap-=1,$.enemy.hp=Math.max(0,$.enemy.hp-n.damage),sn(e.x,1.85,e.z,t?`-${n.damage} EMP`:n.flanked?`-${n.damage} FLANK!`:`-${n.damage}`,t?"#38bdf8":n.flanked?"#fbbf24":"#fb7185");const i=$;if($.enemy.hp<=0){Kn=.001,Rt(e.x,.85,e.z,16498468,16,2.6,5.2,.65),gn(),window.setTimeout(()=>{$===i&&Rp()},640);return}as($),gn(),$.hero.ap===0&&window.setTimeout(()=>{$===i&&Ka()},520)}function Ka(){if(!$||$.enemyBusy)return;const n=$;$.turn="enemy",$.enemyBusy=!0,$.enemy.ap=$.enemy.apMax,gn(),window.setTimeout(()=>{if($!==n)return;const e=gM(n);let t=280;if(e.moveTo){const i=Qn(n.encounter,n.enemy.x,n.enemy.y),s=Qn(n.encounter,e.moveTo.x,e.moveTo.y);if(Md=s.x>=i.x?1:-1,n.enemy.facing={x:Math.sign(e.moveTo.x-n.enemy.x)||n.enemy.facing.x,y:Math.sign(e.moveTo.y-n.enemy.y)||n.enemy.facing.y},n.enemy.x=e.moveTo.x,n.enemy.y=e.moveTo.y,Td(),Rt(i.x,.12,i.z,9741240,5,1,2.2,.34),t=480,n.hero.overwatch){n.hero.overwatch=!1,as(n);const r=n.preview;if(r&&r.inRange&&r.hasLos&&(vc(),Mc(!1),Sd(de.position.x,de.position.z,s.x,s.z,!0,!1,!1),n.enemy.hp=Math.max(0,n.enemy.hp-r.damage),sn(s.x,1.85,s.z,`-${r.damage} OW!`,"#38bdf8"),n.enemy.hp<=0)){Kn=.001,Rt(s.x,.85,s.z,3718648,15,2.5,5.2,.65),n.enemyBusy=!1,gn(),window.setTimeout(()=>{$===n&&Rp()},640);return}}gn()}window.setTimeout(()=>{if($!==n)return;const i=Qn(n.encounter,n.enemy.x,n.enemy.y);if(e.target){const s=_M(n),r=s.damage;if(vc(),Mc(s.flanked),Sd(i.x,i.z,de.position.x,de.position.z,!1,!1,s.flanked),n.hero.hp=Math.max(0,n.hero.hp-r),D.player.hp=Math.max(1,n.hero.hp),Ft(D),sn(de.position.x,1.85,de.position.z,s.coverReduction>0?`-${r} CVR`:s.flanked?`-${r} FLANK`:`-${r}`,"#f43f5e"),n.hero.hp<=0){Tl=!0,n.enemyBusy=!1,gn(),window.setTimeout(()=>{$===n&&qS()},560);return}}else sn(i.x,1.85,i.z,"HOLDING","#94a3b8");mM(n.hero),n.round+=1,n.turn="player",n.enemyBusy=!1,n.hero.ap=n.hero.apMax,n.hero.overwatch=!1,as(n),gn()},t)},300)}ud.addEventListener("click",()=>{Si(),!(!$||$.turn!=="player"||$.enemyBusy)&&($.selectedSkill==="fire"?lu():($.selectedSkill="fire",as($),gn()))});Yo.addEventListener("click",()=>{Si(),!(!$||$.turn!=="player"||$.enemyBusy)&&(($.hero.cooldowns.emp??0)>0||($.selectedSkill==="emp"?lu():($.selectedSkill="emp",as($),gn(),Ie("EMP ready — tap EMP again or tap Scrapper (ignores cover)."))))});hd.addEventListener("click",()=>{if(Si(),!$||$.turn!=="player"||$.enemyBusy||$.hero.ap<=0||$.hero.overwatch)return;const n=$;n.hero.overwatch=!0,n.hero.ap-=1,vt(),Dn=.22,yt(de.position.x,de.position.z,3718648,.35,1.6,.42),Rt(de.position.x,.9,de.position.z,3718648,7,1.3,1.8,.38),sn(de.position.x,1.9,de.position.z,"OVERWATCH","#38bdf8"),as(n),gn(),n.hero.ap===0&&window.setTimeout(()=>{$===n&&Ka()},460)});fd.addEventListener("click",()=>{if(Si(),!$||$.turn!=="player"||$.enemyBusy||$.hero.ap<=0)return;const n=$,e=If(D);e&&(n.hero.hp=Math.min(n.hero.maxHp,n.hero.hp+e),n.hero.ap-=1,zt(),vs=.28,ou=4906624,_i("heal"),yt(de.position.x,de.position.z,4906624,.3,1.7,.48),Rt(de.position.x,.5,de.position.z,4906624,12,1.6,-2.5,.58),sn(de.position.x,1.9,de.position.z,`+${e} HP`,"#4ade80"),as(n),gn(),n.hero.ap===0&&window.setTimeout(()=>{$===n&&Ka()},460))});zf.addEventListener("click",()=>{Si(),!(!$||$.turn!=="player"||$.enemyBusy)&&(vt(),Ka())});function Al(n=Lr){Lr=n;for(const e of kf)e.classList.toggle("active",e.dataset.tab===n);rl.classList.add("open"),yd()}function br(){rl.classList.remove("open")}for(const n of kf)n.addEventListener("click",()=>{Si(),vt(),Al(n.dataset.tab)});TM.addEventListener("click",()=>{vt(),br()});rl.addEventListener("click",n=>{n.target===rl&&br()});yM.addEventListener("click",()=>{Si(),vt(),Al(Lr)});xM.addEventListener("click",()=>{Si(),vt(),Al("quests")});dd.addEventListener("click",()=>{Si(),Hp(),ep(),Hh()||vt()});let Po=!1;function yd(){si.innerHTML="";const n=Mi(D);if(Lr==="gear"){const o=document.createElement("div");o.className="stat-grid",o.innerHTML=`
      <div class="stat-box"><span>HP</span><strong>${D.player.hp}/${n.maxHp}</strong></div>
      <div class="stat-box"><span>DMG</span><strong>${n.baseDamage}</strong></div>
      <div class="stat-box"><span>RNG</span><strong>${n.range}</strong></div>
      <div class="stat-box"><span>MOV</span><strong>${n.moveRange}</strong></div>
    `,si.appendChild(o);const l=document.createElement("div");if(l.className="muted-note",l.textContent=`LV ${D.level} (${D.xp}/${xc(D.level)} XP) · ${D.money}¤${n.soloBonusActive?" · SOLO +20% HP":""}`,si.appendChild(l),jf()){const u=document.createElement("button");u.className="dlg-btn amber",u.textContent="★ PICK UNLOCKED LEVEL PERK",u.onclick=()=>{br(),Sp()},si.appendChild(u)}const c=document.createElement("div");c.className="item-row",c.innerHTML=`<img class="item-icon" src="./art/icons/med_stim.webp" alt="" /><div class="item-info"><div class="item-name">Med-Stim ×${D.stims}</div><div class="item-desc">Restores +25 HP anytime</div></div>`;const d=document.createElement("button");d.className="dlg-btn accent",d.textContent="USE",d.disabled=D.stims<=0||D.player.hp>=n.maxHp,d.onclick=()=>{const u=If(D);u&&(zt(),Ie(`Used Med-Stim (+${u} HP).`),Yt(),yd())},c.appendChild(d),si.appendChild(c);for(const u of D.ownedItems){const h=ul[u];if(!h||h.slot==="consumable")continue;const g=D.equippedWeapon===u||D.equippedArmor===u,x=document.createElement("div");x.className=`item-row${g?" equipped":""}`,x.innerHTML=`<img class="item-icon" src="./art/icons/${u}.webp" alt="" /><div class="item-info"><div class="item-name">${h.name}</div><div class="item-desc">${h.desc}</div></div>`;const f=document.createElement("button");f.className=`dlg-btn${g?" amber":""}`,f.textContent=g?"ON":"EQUIP",f.disabled=g,f.onclick=()=>{oM(D,u),vt(),Yt(),yd()},x.appendChild(f),si.appendChild(x)}if(D.perks.length>0){const u=document.createElement("div");u.className="muted-note",u.textContent=`Perks: ${D.perks.map(h=>Bs[h].name).join(", ")}`,si.appendChild(u)}return}if(Lr==="quests"){for(const o of aM(D)){const l=document.createElement("div");l.className=`quest-row${o.done?" done":""}`,l.innerHTML=`<div class="quest-title">${o.done?"✓ ":""}${o.title}</div><div class="quest-detail">${o.detail}</div>`,si.appendChild(l)}return}if(Lr==="logs"){for(const o of Vp){const l=o.id,c=!!D.readLogs?.includes(l),d=document.createElement("div");d.className=`quest-row${c?"":" done"}`,d.innerHTML=`<div class="quest-title">${c?o.title:"UNDISCOVERED LOG"}</div><div class="quest-detail">${c?`${o.location} · Tap to read`:"Inspect notes inside the Sump to unlock"}</div>`,c&&(d.style.cursor="pointer",d.onclick=()=>{br(),cl(l)}),si.appendChild(d)}return}const e=document.createElement("div");e.className="muted-note",e.textContent=`Auto-saving locally as save_v1 (GS1: compatible with the main game). Rooms discovered: ${mn.size}/${Yr.length}.`,si.appendChild(e);const t=document.createElement("textarea");t.className="save-area",t.placeholder="Tap EXPORT to generate a GS1: code, or paste one here to IMPORT.",si.appendChild(t);const i=document.createElement("div");i.className="dlg-actions";const s=document.createElement("button");s.className="dlg-btn accent",s.textContent="EXPORT GS1:",s.onclick=()=>{su(),t.value=Wp(D),t.select(),navigator.clipboard?.writeText(t.value).catch(()=>{}),Ie("Exported GS1: save code.")};const r=document.createElement("button");r.className="dlg-btn amber",r.textContent="IMPORT GS1:",s.disabled=!1,r.onclick=()=>{const o=Xp(t.value);if(!o){Ie("Invalid GS1: code.");return}D=o,Ft(D),mn.clear();for(const c of Uf(D))c in pt&&mn.add(c);const l=Nf(D);for(const c of rs)c.sealedPreview||gs(c.id,l[c.id]||c.initialState,!1);Rr=!!D.flags.act1_cutter_hint,Cr=D.lootedIds.includes("p3d_bunk_crate"),Pr=D.lootedIds.includes("p3d_util_crate");for(const[c,d]of Ia.entries())d.open=D.lootedIds.includes(c);$=null,ol(),Fa(),gn(),Yt(),Ie("Imported save_v1 successfully!"),br()};const a=document.createElement("button");a.className="dlg-btn danger",a.textContent=Po?"CONFIRM RESET":"RESET RUN",a.onclick=()=>{if(!Po){Po=!0,a.textContent="CONFIRM RESET";return}Po=!1,D=Yp(),mn.clear(),mn.add("bunk");for(const o of rs)gs(o.id,o.initialState,!1);Rr=!1,Cr=!1,Pr=!1;for(const o of Ia.values())o.open=!1;$=null,de.position.set(-.1,0,.05),Ct.target.set(1.05,.95,-.05),xt.position.copy(Ct.target).add(La.iso.offset),dl="bunk",Qd.textContent="UNIT 0 · BUNKHOUSE",ol(),Fa(),gn(),Yt(),br(),Ie("Run reset to Unit 0 · Bunkhouse.")},i.append(s,r,a),si.appendChild(i)}const nr=new Te(new Wa(.22,.3,20),new et({color:3718648,transparent:!0,opacity:0,side:En,depthWrite:!1}));nr.rotation.x=-Math.PI/2;nr.position.y=.026;nr.userData.noMerge=!0;Hn.add(nr);let Os=0;kr(os);kr(er);for(const n of _l)kr(n.curb),kr(n.upper);for(const n of Object.values(pt))kr(n);ol();Fa();vd();if(D.lootedIds.includes("p3d_valve_1")){const n=xl.get("valve_1");n&&(n.visible=!1)}let Er=[],ya=null,vr=1,la=0,ca=0,dl="bunk";function $S(n){let e=n.approaches[0],t=1/0;for(const i of n.approaches){const s=Math.hypot(i.x-de.position.x,i.z-de.position.z);s<t&&(t=s,e=i)}return e}function Oh(n){const e=Hi[n.id],t=$r.get(n.id);if(n.sealedPreview){t&&(t.rattleT=.34),Dn=.14,Rt(n.x,1,n.z,16007006,6,1.2,4,.34),vt(),Ie(`${n.label} sealed.`);return}if(e==="closed"){gs(n.id,"open"),Dn=.16,yt(n.x,n.z,3718648,.3,1.45,.4),Rt(n.x,.9,n.z,9741240,7,1.3,3,.38),vt(),Ie(`${n.label} slid open.`);return}if(e==="locked"){t&&(t.rattleT=.34),Rt(n.x,1.1,n.z,16498468,6,1.2,4.2,.34);const i=a=>{gs(n.id,"open"),zt(),_i("emp"),yt(n.x,n.z,3718648,.35,1.85,.48),Rt(n.x,1.05,n.z,3718648,12,2,4.5,.5),sn(n.x,1.85,n.z,"UNLOCKED!","#38bdf8"),We(),Ie(a)},s=[];let r="Heavy padlock bars this door.";n.lockHint==="sec_override"?(r="Bureau magnetic lock. Hack the Security Terminal in Security Checkpoint to release it.",D.flags.p3d_sec_hacked&&s.push({label:"USE SECURITY OVERRIDE",accent:"accent",onClick:()=>i(`${n.label} overridden!`)})):n.lockHint==="builder_code"?(r="Old flank hatch bolted from the inside. Check the carved foundation slab in Dry Culvert for the release bolt.",D.readLogs?.includes("log_builder_scratches")&&s.push({label:"TRIP BUILDER BOLT",accent:"accent",onClick:()=>i(`${n.label} unbolted!`)})):n.lockHint==="act1_done"?(r="Waste-Lift service lock engages until the Main Pressure Console in Control Chamber is resolved.",D.flags.act1_console_done&&s.push({label:"RELEASE SERVICE HATCH",accent:"accent",onClick:()=>i(`${n.label} unlocked!`)})):(r="Heavy iron padlock bars this hatch. Talk to Old Valve-Cutter in Pipe Seam for the chalk code (4-1-9).",Rr&&s.push({label:"USE CHALK CODE (4-1-9)",accent:"accent",onClick:()=>i(`${n.label} unlocked via chalk code!`)})),s.push({label:"LEAVE LOCKED",onClick:We}),ys(n.label.toUpperCase(),"obj_lift",r,s)}}function da(n,e){const t={x:de.position.x,z:de.position.z},i=eM(t,n,Hi);if(i.length===0)return Math.hypot(n.x-t.x,n.z-t.z)<.72?(e&&e(),!0):!1;Er=i,ya=e??null;const s=i[i.length-1];return nr.position.set(s.x,Vo(s.x,s.z)+.028,s.z),Os=.9,yt(s.x,s.z,3718648,.24,1.05,.32),!0}const zh=new E0,mc=new He;let bd={x:0,y:0};gl.addEventListener("pointerdown",n=>{Si(),bd={x:n.clientX,y:n.clientY}});gl.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-bd.x,n.clientY-bd.y)>9)return;mc.x=n.clientX/window.innerWidth*2-1,mc.y=-(n.clientY/window.innerHeight)*2+1,zh.setFromCamera(mc,xt);const e=zh.intersectObjects(Vt,!1).filter(s=>$M(s.object));if(e.length===0)return;if($){if($.turn!=="player"||$.enemyBusy)return;if(e.find(a=>a.object.userData.kind==="combat_enemy")){lu();return}const r=e.find(a=>a.object.userData.kind==="combat_tile");if(r&&$.hero.ap>0){const a=r.object.userData.gx,o=r.object.userData.gy;if($.reachable.has(`${a},${o}`)&&!(a===$.hero.x&&o===$.hero.y)){const l=Qn($.encounter,a,o);vr=l.x>=de.position.x?1:-1,$.hero.facing={x:Math.sign(a-$.hero.x)||$.hero.facing.x,y:Math.sign(o-$.hero.y)||$.hero.facing.y},$.hero.x=a,$.hero.y=o,$.hero.ap-=1,Rt(de.position.x,.12,de.position.z,9741240,5,1,2.2,.34),yt(l.x,l.z,3718648,.28,1.1,.34),Ji={x:l.x,z:l.z},Td();const c=$;as(c),gn(),c.hero.ap===0&&window.setTimeout(()=>{$===c&&Ka()},520)}}return}const t=e.find(s=>s.object.userData.kind&&s.object.userData.kind!=="floor")??e[0],i=t.object.userData;if(i.kind==="log"){vt();const s=t.point;yt(s.x,s.z,3718648,.25,1.25,.4),Rt(s.x,Math.max(.6,s.y),s.z,3718648,8,1.4,2,.42),sn(s.x,Math.max(1.2,s.y+.4),s.z,"LOG SAVED","#38bdf8"),cl(i.logId);return}if(i.kind==="door"){const s=rs.find(o=>o.id===i.doorId);if(Hi[s.id]==="open"){const o=de.position.x,l=de.position.z,c=[...s.approaches].sort((d,u)=>Math.hypot(u.x-o,u.z-l)-Math.hypot(d.x-o,d.z-l))[0];da(c);return}const a=$S(s);if(!da(a,()=>Oh(s))){const o=s.approaches.find(l=>l!==a);(!o||!da(o,()=>Oh(s)))&&Ie(`Open the door between here and ${s.label} first.`)}return}if(i.kind==="npc"){const s=i.cfg;We();const r=()=>{vt();const l=Mp.get(s.sprite);l&&(l.talkBounce=1),Dn=.14,yt(s.x,s.z,16498468,.32,1.25,.42),s.onTalk&&s.onTalk();const c=s.buttons?s.buttons():[{label:"CLOSE",onClick:We}];ys(s.speaker,s.portrait,typeof s.line=="function"?s.line():s.line,c)},a=nl(de.position.x,de.position.z),o=nl(s.x,s.z);a&&o&&a.id===o.id&&Math.hypot(de.position.x-s.x,de.position.z-s.z)<=2.4?r():da({x:s.x,z:s.z+.95},r)||Ie(`Open the door to reach ${s.speaker}.`);return}if(i.kind==="crate"){if(t.object.getWorldPosition(we),Dn=.16,i.id==="bunk"){const s=!D.lootedIds.includes("p3d_bunk_crate");if(Cr=s?!0:!Cr,zs=.35,s){D.lootedIds.push("p3d_bunk_crate");const r=zi(D,30);Xo(D,"med_stim"),zt(),yt(we.x,we.z,16498468,.3,1.65,.48),Rt(we.x,.65,we.z,16638023,14,2.2,4.6,.62),sn(we.x,1.35,we.z,`+${r}¤ · +1 STIM`,"#fde047"),Yt(),Ie(`Bunkhouse stash looted! (+${r}¤ · +1 Med-Stim)`)}else vt(),Rt(we.x,.55,we.z,9741240,5,1,3,.3),Ie(Cr?"Bunkhouse stash is empty.":"Bunkhouse stash closed.")}else{const s=!D.lootedIds.includes("p3d_util_crate");if(Pr=s?!0:!Pr,ks=.35,s){D.lootedIds.push("p3d_util_crate");const r=zi(D,65);Xo(D,"rivet_gun"),zt(),yt(we.x,we.z,16498468,.3,1.75,.5),Rt(we.x,.7,we.z,16638023,16,2.4,4.5,.66),sn(we.x,1.4,we.z,`+${r}¤ · RIVET GUN`,"#fde047"),Yt(),Ie(`Utility Stash! (+${r}¤ · Salvaged Rivet Gun — check GEAR)`)}else vt(),Rt(we.x,.6,we.z,9741240,5,1,3,.3),Ie(Pr?"Utility Stash is empty.":"Utility Stash closed.")}return}if(i.kind==="extra_crate"){const s=i.crate;t.object.getWorldPosition(we),Dn=.16;const r=Ia.get(s.id),a=!D.lootedIds.includes(s.id);if(r&&(r.open=a?!0:!r.open,r.bump=.35),a){D.lootedIds.push(s.id);const o=zi(D,s.money);let l="";s.itemId&&(Xo(D,s.itemId),l=` · ${s.itemId==="med_stim"?"+1 Med-Stim":ul[s.itemId]?.name??s.itemId}`),zt(),yt(we.x,we.z,16498468,.3,1.65,.48),Rt(we.x,.7,we.z,16638023,14,2.2,4.6,.62),sn(we.x,1.4,we.z,`+${o}¤${l}`,"#fde047"),Yt(),Ie(`${s.label}! (+${o}¤${l})`)}else vt(),Ie(`${s.label} is empty.`);return}if(i.kind==="pickup"){const s=i.pickupId;if(t.object.getWorldPosition(we),Dn=.15,s==="valve_1"||s==="valve_2"){const r=`p3d_${s}`;if(D.lootedIds.includes(r)){vt(),Ie("Valve flange already salvaged.");return}D.lootedIds.push(r),D.flags.act1_valves_found=Number(D.flags.act1_valves_found??0)+1,Ft(D);const a=xl.get(s);a&&s==="valve_1"&&(a.visible=!1),zt(),yt(we.x,we.z,16096779,.3,1.5,.45),Rt(we.x,.9,we.z,16498468,12,2,4.5,.52),sn(we.x,1.45,we.z,`VALVE ${D.flags.act1_valves_found}/2`,"#fde047"),Ie(`Salvaged Copper Valve (${D.flags.act1_valves_found}/2) — sell to Buck!`);return}if(s==="sec_terminal"){if(D.flags.p3d_sec_hacked){vt(),Ie("Security override already active.");return}D.flags.p3d_sec_hacked=!0,gs("d_sec_lift","open"),gs("d_lift_doc","open"),Uo(),_i("emp"),yt(we.x,we.z,3718648,.35,1.9,.5),Rt(we.x,1.2,we.z,3718648,14,2.2,4,.52),sn(we.x,1.7,we.z,"OVERRIDDEN!","#38bdf8"),Ie("Pump Bay Trooper weakened (-14 HP) & Lift Back-Stair unlocked (+35 XP)!"),Un(In(D,35));return}if(s==="carved_wall"){vt(),yt(we.x,we.z,16498468,.3,1.6,.46),cl("log_builder_scratches"),Ie("Control Flank Hatch release bolt noted!");return}if(s==="bureau_medkit"){if(!D.lootedIds.includes("p3d_bureau_medkit")){D.lootedIds.push("p3d_bureau_medkit"),D.stims+=2;const a=Mi(D);D.player.hp=a.maxHp,Ft(D),zt(),_i("heal"),yt(we.x,we.z,4906624,.3,1.6,.46),Rt(we.x,.9,we.z,4906624,14,1.8,-2,.55),sn(we.x,1.6,we.z,"+2 STIMS · FULL HP","#4ade80"),Yt(),Ie("Bureau Medkit! Restored full HP & +2 Med-Stims.")}else vt(),Ie("Med cabinet is already emptied.");return}if(s==="hydro_seeds"){if(D.flags.q_greens){vt(),Ie(D.flags.q_greens==="done"?"Granny already has fresh greens!":"Take the Hydro Seed Tray to Granny Tang in Soup Plaza.");return}D.flags.q_greens="got_seeds",Ft(D),zt(),yt(we.x,we.z,4906624,.3,1.6,.46),sn(we.x,1.5,we.z,"HYDRO GREENS","#4ade80"),Ie("Picked Hydro Seed Tray — deliver to Granny Tang!");return}if(s==="fuse_coil"){if(D.flags.q_foundry_core){vt(),Ie(D.flags.q_foundry_core==="done"?"Welder Mo already installed the coil.":"Deliver the Copper Fuse Coil to Welder Mo in West Foundry.");return}D.flags.q_foundry_core="got_coil",Ft(D),zt(),yt(we.x,we.z,16096779,.3,1.6,.46),sn(we.x,1.5,we.z,"FUSE COIL","#fde047"),Ie("Recovered Copper Fuse Coil — bring to Welder Mo!");return}if(s==="relay_breaker"){if(D.flags.q_blackbox){vt(),Ie(D.flags.q_blackbox==="done"?"Relay shunt already paid out.":"Report back to Patch-Doc Reyes north of Lift F14.");return}D.flags.q_blackbox="pulled",Ft(D),Uo(),_i("emp"),yt(we.x,we.z,16638023,.35,1.9,.5),sn(we.x,1.6,we.z,"RELAY TRIPPED","#fde047"),Ie("Tripped East Relay — report to Patch-Doc Reyes!");return}if(s==="bio_sample"){if(D.flags.q_algae){vt(),Ie(D.flags.q_algae==="done"?"Bio-sample already delivered.":"Deliver to Patch-Doc Reyes or Old Shen.");return}D.flags.q_algae="got_sample",Ft(D),zt(),yt(we.x,we.z,1096065,.3,1.6,.46),sn(we.x,1.4,we.z,"BIO-SAMPLE","#4ade80"),Ie("Harvested Bioluminescent Sample — give to Old Shen or Patch-Doc!");return}if(s==="pressure_console"){if(!(D.flags.act1_claire==="persuaded"||D.flags.act1_claire==="defeated")){vt(),Ie("Confront Inspector Claire first!");return}if(D.flags.act1_console_done){vt(),Ie("Sub-Level 0 stabilized — ride Lift F14 north of Pump Bay!");return}ys("MAIN PRESSURE CONSOLE","obj_console","The master brass bypass pin sits live in the console. Reroute overflow pressure safely back down the drainage shaft, or blow the manifold to buy Floor 0 time?",[{label:"STABILIZE & UNLOCK LIFT F14 (+90 XP)",accent:"accent",onClick:()=>{D.flags.act1_console_done=!0,D.flags.act1_choice="stabilize",gs("d_lift_pump","open"),zt(),_i("gold"),yt(we.x,we.z,16498468,.4,2.2,.58),Rt(we.x,1.4,we.z,16638023,16,2.4,4,.65),We(),Ie("Console green! Lift Service Hatch unlocked (+90 XP)."),Un(In(D,90))}},{label:"BACKPRESSURE SURGE (+90 XP)",accent:"danger",onClick:()=>{D.flags.act1_console_done=!0,D.flags.act1_choice="backpressure",gs("d_lift_pump","open"),Uo(),_i("hit"),yt(we.x,we.z,16007006,.4,2.3,.58),We(),Ie("Manifold slammed back! Lift F14 open (+90 XP)."),Un(In(D,90))}},{label:"NOT YET",onClick:We}]);return}if(s==="lift_f14"){D.flags.act1_console_done?yp():(vt(),Ie("Lift F14 locked — resolve the Main Pressure Console east of Pump Bay."));return}}if(i.kind==="inspect"){vt(),yt(t.point.x,t.point.z,16498468,.22,.9,.3),Ie(i.text);return}if(i.kind==="floor"){We();const s=t.point;da({x:s.x,z:s.z})||Ie("Path blocked — tap a closed door directly to open it.")}});window.addEventListener("resize",()=>{Xt.setSize(window.innerWidth,window.innerHeight),Gf()});const KS=new B(0,1,0),Lo=new B,gc=new B,ZS=PS.material,JS=nr.material;let Ed=performance.now(),Mr=0,ua=0,Do=0,kh=0,Io=0,_c=0,Bh=0,wd=document.hidden;document.addEventListener("visibilitychange",()=>{wd=document.hidden,wd||(Ed=performance.now(),Mr=0)});Object.defineProperty(window,"__GS_PERF__",{configurable:!0,get:()=>({calls:Xt.info.render.calls,triangles:Xt.info.render.triangles,geometries:Xt.info.memory.geometries,textures:Xt.info.memory.textures,programs:Xt.info.programs?.length??0,dpr:va[yr],shadowUpdates:pd})});function Cp(n){if(requestAnimationFrame(Cp),wd)return;const e=(n-Ed)/1e3,t=Math.min(.05,Math.max(.001,e));Ed=n;let i=!1;if(ps){i=!0;const f=1-Math.exp(-t*7);xt.position.lerp(ps.pos,f),Ct.target.lerp(ps.target,f),xt.zoom+=(ps.zoom-xt.zoom)*f,xt.updateProjectionMatrix(),xt.position.distanceTo(ps.pos)<.05&&(ps=null)}if(Er.length>0){i=!0;const f=Er[0],m=f.x-de.position.x,p=f.z-de.position.z,S=Math.hypot(m,p),R=2.95;if(S<=R*t+.04){const A=f.x-de.position.x,y=f.z-de.position.z,_=Vo(f.x,f.z),b=_-de.position.y;if(de.position.set(f.x,_,f.z),Ct.target.x+=A,Ct.target.y+=b,Ct.target.z+=y,xt.position.x+=A,xt.position.y+=b,xt.position.z+=y,Er.shift(),Er.length===0&&ya){const O=ya;ya=null,O()}}else{const A=m/S*R*t,y=p/S*R*t;de.position.x+=A,de.position.z+=y;const _=Vo(de.position.x,de.position.z),b=_-de.position.y;de.position.y=_,Ct.target.x+=A,Ct.target.y+=b,Ct.target.z+=y,xt.position.x+=A,xt.position.y+=b,xt.position.z+=y,la+=t,Ao-=t,Ao<=0&&(Td(),Ao=.28),xt.getWorldDirection(Lo),gc.crossVectors(Lo,KS).normalize();const O=m*gc.x+p*gc.z;Math.abs(O)>.02&&(vr=O>=0?1:-1)}const E=nl(de.position.x,de.position.z);E&&(TS(E.id),E.id!==dl&&(dl=E.id,Qd.textContent=E.title,Fa()))}else la=0,Ao=0;if(Ct.update(),Ji){const f=Ji.x-de.position.x,m=Ji.z-de.position.z,p=Math.hypot(f,m),S=4.6;p<=S*t+.03?(de.position.x=Ji.x,de.position.z=Ji.z,Rt(de.position.x,.1,de.position.z,9741240,4,.85,2,.28),Ji=null,ma=0):(de.position.x+=f/p*S*t,de.position.z+=m/p*S*t,de.position.y=Vo(de.position.x,de.position.z),ma+=t),i=!0}if(Li){const f=Li.x-pn.x,m=Li.z-pn.z,p=Math.hypot(f,m),S=4.4;p<=S*t+.03?(pn.x=Li.x,pn.z=Li.z,Rt(pn.x,.1,pn.z,9741240,4,.85,2,.28),Li=null,ga=0):(pn.x+=f/p*S*t,pn.z+=m/p*S*t,ga+=t),i=!0}xt.getWorldDirection(Lo);for(const f of _l){const m=f.shouldCut(Lo,de.position.x,de.position.z)?1:0,p=f.curCut,S=f.upper.visible;f.curCut+=(m-f.curCut)*(1-Math.exp(-t*11)),f.upper.scale.y=Math.max(.001,1-f.curCut),f.upper.position.y=f.curCut*Qf,f.upper.visible=f.allowed&&f.curCut<.96,f.allowed&&(Math.abs(f.curCut-p)>.008||f.upper.visible!==S)&&(i=!0,Ki=!0)}for(const f of $r.values()){const m=Hi[f.spec.id]==="open"?1:0,p=f.slideProgress;f.slideProgress+=(m-f.slideProgress)*(1-Math.exp(-t*7.5)),Math.abs(f.slideProgress-p)>.004&&(i=!0,Ki=!0);let S=0;f.rattleT>0&&(f.rattleT=Math.max(0,f.rattleT-t),S=Math.sin(f.rattleT*52)*.065*(f.rattleT/.34),i=!0),f.slideGroup&&(f.spec.id==="d_pipe_util"?f.slideGroup.position.z=f.spec.z-f.slideProgress*1.19+S:f.spec.axis==="z"?f.slideGroup.position.z=f.spec.z+f.slideProgress*(f.spec.width+.08)+S:f.slideGroup.position.x=f.spec.x+f.slideProgress*(f.spec.width+.08)+S)}const s=_s.rotation.z,r=xs.rotation.x;zs=Math.max(0,zs-t),ks=Math.max(0,ks-t);const a=zs>0?Math.sin(zs/.35*Math.PI)*.22:0,o=ks>0?Math.sin(ks/.35*Math.PI)*.22:0;_s.rotation.z+=((Cr?Math.PI*.56+a:a*.4)-_s.rotation.z)*(1-Math.exp(-t*9)),xs.rotation.x+=((Pr?-Math.PI*.56-o:-o*.4)-xs.rotation.x)*(1-Math.exp(-t*9)),(Math.abs(_s.rotation.z-s)>.008||Math.abs(xs.rotation.x-r)>.008||zs>0||ks>0)&&(i=!0,Ki=!0);for(const f of Ia.values()){f.bump=Math.max(0,f.bump-t);const m=f.bump>0?Math.sin(f.bump/.35*Math.PI)*.25:0,p=f.open?-.95-m:-m*.35,S=f.lid.rotation.x;f.lid.rotation.x+=(p-f.lid.rotation.x)*(1-Math.exp(-t*9)),f.lid.position.y=f.lid.userData.baseY??f.lid.position.y,(Math.abs(f.lid.rotation.x-S)>.008||f.bump>0)&&(i=!0)}Math.hypot(de.position.x-uc.x,de.position.z-uc.y)>1.8&&(uc.set(de.position.x,de.position.z),Nn.target.position.set(de.position.x,0,de.position.z),Nn.position.set(de.position.x+$o.x,$o.y,de.position.z+$o.z),Ki=!0);const l=1-Math.exp(-t*5.5);for(const f of Na)Math.abs(f.light.intensity-f.targetIntensity)>.08&&(i=!0);if(!(i||Os>0||n<jd||Ki||YS())&&Mr>0&&n-Mr<32)return;const d=Mr>0?n-Mr:e*1e3;Mr=n,Di>.002?(Di*=Math.exp(-t*18),Hn.position.set((Math.random()-.5)*Di*2,0,(Math.random()-.5)*Di*2)):(Hn.position.x!==0||Hn.position.z!==0)&&(Di=0,Hn.position.set(0,0,0)),Dn>0&&(Dn=Math.max(0,Dn-t));const u=Dn>0?Math.sin(Dn/.22*Math.PI)*.16:0;Hr*=Math.exp(-t*14),Gr*=Math.exp(-t*14),Vs*=Math.exp(-t*14),Ws*=Math.exp(-t*14),vs>0&&(vs=Math.max(0,vs-t),Sa.color.setHex(vs>0?ou:16777215)),Hs>0&&(Hs=Math.max(0,Hs-t),Br.color.setHex(Hs>0?Tp:16777215)),kn.quaternion.copy(xt.quaternion),kn.position.x=Hr,kn.position.z=Gr;const h=la>0||ma>0,g=la>0?la:ma;if(Tl)kn.scale.set(vr*Ma,.72,1),kn.rotation.z+=vr*Math.PI*.36,kn.position.y=Dr*.25;else if(h){const f=Math.floor(g*7.5)%4;Sa.map=f===0?IS:f===2?US:_d;const m=f===0?_p:f===2?xp:Ma;kn.scale.set(vr*m,1,1),kn.position.y=Dr/2+Math.abs(Math.sin(g*11))*.08+u}else{Sa.map=_d;const f=Dn>0?.08*Math.sin(Dn/.22*Math.PI):0;kn.scale.set(vr*Ma*(1-f*.4),1+f,1),kn.position.y=Dr/2+Math.sin(n*.0028)*.022+u}for(const f of wl){if(!mn.has(f.room))continue;f.mesh.quaternion.copy(xt.quaternion);let m=0,p=0;if(f.talkBounce>0){f.talkBounce=Math.max(0,f.talkBounce-t*2.4);const S=Math.sin(f.talkBounce*Math.PI);m=S*.14,p=S*.09}f.mesh.scale.set(f.aspect*(1-p*.55),1+p,1),f.mesh.position.y=Mt[f.room].floorY+f.h/2+Math.sin(n*.0024+f.phase)*.018+m}if($){const f=Mt[$.encounter.room].floorY;if(au.opacity=.2+Math.sin(n*.0055)*.08,Ep.opacity=.34+Math.sin(n*.007)*.1,Ni.visible){Ni.position.set(de.position.x,f+.032,de.position.z);const m=.96+Math.sin(n*.0075)*.11;Ni.scale.setScalar(m),Ni.material.opacity=.58+Math.sin(n*.0075)*.24}if($.enemy.hp>0||Kn>0){Zn.quaternion.copy(xt.quaternion);let m=Math.sin(n*.0029+1.2)*.018;if(ga>0&&(m+=Math.abs(Math.sin(ga*12))*.09),Kn>0){Kn=Math.min(1,Kn+t*2.1),Zn.position.set(pn.x+Vs,f+.81*(1-Kn*.55),pn.z+Ws),Zn.rotation.z+=Kn*Math.PI*.42;const p=Math.max(.15,1-Kn*.35);Zn.scale.set(Md*Oa*p,p,1),Br.color.setHex(Kn<.22?16777215:16007006)}else Zn.position.set(pn.x+Vs,f+.81+m,pn.z+Ws),Zn.scale.set(Md*Oa,1,1);if($.enemy.hp>0){const p=wp(pn.x,f+1.85,pn.z);p.ok?(Ln.style.display="block",Ln.style.left=`${p.x}px`,Ln.style.top=`${p.y}px`):Ln.style.display="none"}else Ln.style.display="none"}}else Ln.style.display!=="none"&&(Ln.style.display="none");for(const f of ka)if(!(f.life<=0)){if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1;continue}f.vy-=f.gravity*t,f.mesh.position.x+=f.vx*t,f.mesh.position.y+=f.vy*t,f.mesh.position.z+=f.vz*t,f.mesh.position.y<.05&&f.vy<0&&(f.mesh.position.y=.05,f.vy*=-.35,f.vx*=.7,f.vz*=.7),f.mesh.rotation.x+=t*7,f.mesh.rotation.y+=t*9,f.mat.opacity=f.life/f.maxLife}for(const f of Ba){if(f.life<=0)continue;if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1;continue}const m=1-f.life/f.maxLife,p=1-(1-m)*(1-m);f.mesh.scale.setScalar(f.startScale+(f.endScale-f.startScale)*p),f.mat.opacity=(1-m)*.85}for(const f of Ha){if(f.life<=0)continue;if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1,f.flash.visible=!1;continue}const m=f.life/f.maxLife;f.mat.opacity=m,f.flashMat.opacity=m,f.flash.scale.setScalar(.6+m*.8)}for(const f of gp){if(!mn.has(f.room))continue;const m=(n*.001*f.speed+f.phase)%1;f.mesh.position.set(f.ox+Math.sin(n*.0018+f.phase*6)*.14,f.oy+m*f.rise,f.oz+Math.cos(n*.0015+f.phase*5)*.1),f.mesh.quaternion.copy(xt.quaternion);const p=.65+m*1.45;f.mesh.scale.set(p,p,1),f.mat.opacity=Math.sin(m*Math.PI)*.28}ca=(ca+t*.42)%1,Ua.position.y=2.58-ca*ca*2.34,Ua.visible=ca<.96;const x=Math.sin(n*.011)*.04+Math.sin(n*.027)*.025;ZS.opacity=.34+x;for(const f of Na){const m=f.assignedRoom==="bunk"||f.assignedRoom==="granny"?Math.sin(n*.0036)*.22:0;f.light.intensity+=(f.targetIntensity+m-f.light.intensity)*l}if(os.rotation.z=Math.sin(n*.0014)*.045,os.rotation.x=Math.cos(n*.0011)*.025,AS.update(n*.001),Os>0){Os=Math.max(0,Os-t*1.4),JS.opacity=Os;const f=1+(1-Os)*.65;nr.scale.set(f,f,1)}if(Ki&&(Xt.shadowMap.needsUpdate=!0,pd+=1,Ki=!1),Xt.render(ws,xt),ua+=Math.min(.5,d/1e3),Do+=1,ua>=.5){const f=Do/ua;Ch.textContent=`${Math.round(f)} FPS`,Ch.dataset.perf=JSON.stringify({calls:Xt.info.render.calls,triangles:Xt.info.render.triangles,geometries:Xt.info.memory.geometries,textures:Xt.info.memory.textures,programs:Xt.info.programs?.length??0,dpr:va[yr],shadowUpdates:pd,visited:mn.size,avgMs:Math.round(ua/Do*1e3)}),ua=0,Do=0}kh+=1,kh>15&&d<250&&yr<va.length-1&&(Io+=d,_c+=1,Io>=2e3&&n-Bh>2500&&(Io/_c>36&&(yr+=1,Xt.setPixelRatio(va[yr]),Bh=n),Io=0,_c=0))}requestAnimationFrame(Cp);
