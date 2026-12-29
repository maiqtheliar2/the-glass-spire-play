import{p as Vt,I as ll,x as fc,c as ui,P as Us,L as Sp,m as yp,a as bp,g as Ep,e as da,b as Tp,l as wp,u as hi,d as Mt,t as Ap,i as Oh,f as yn,h as pc,j as Rp,k as yu,n as Cp,o as Pp,q as Lp,r as Dp,s as Ip,T as Np,v as mc,w as gc}from"./loreLogs-C6LegIcw.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bu="188",Sr={ROTATE:0,DOLLY:1,PAN:2},gr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Up=0,gd=1,Fp=2,ga=1,Op=2,ha=3,Vs=0,bn=1,dn=2,yr=0,_a=1,_c=2,_d=3,xd=4,zp=5,fr=100,Bp=101,kp=102,Hp=103,Gp=104,Vp=200,Wp=201,Xp=202,qp=203,zh=204,Bh=205,Yp=206,$p=207,Kp=208,Zp=209,Jp=210,Qp=211,jp=212,em=213,tm=214,xc=0,vc=1,Mc=2,ba=3,Sc=4,yc=5,bc=6,Ec=7,Eu=0,nm=1,im=2,Ki=0,kh=1,Hh=2,Gh=3,Tu=4,Vh=5,Wh=6,Xh=7,qh=300,gs=301,Ws=302,No=303,Uo=304,Ea=1e3,li=1001,Tc=1002,gt=1003,wl=1004,vd=1005,hn=1006,sm=1007,Cr=1008,On=1009,Yh=1010,$h=1011,Ta=1012,wu=1013,Di=1014,Kn=1015,Ii=1016,Au=1017,Ru=1018,Pr=1020,Kh=35902,Zh=35899,Jh=1021,Qh=1022,Ei=1023,Ji=1026,qi=1027,jh=1028,Cu=1029,Xs=1030,Pu=1031,Lu=1033,Fo=33776,Oo=33777,zo=33778,Bo=33779,wc=35840,Ac=35841,Rc=35842,Cc=35843,Pc=36196,Lc=37492,Dc=37496,Ic=37488,Nc=37489,Yo=37490,Uc=37491,Fc=37808,Oc=37809,zc=37810,Bc=37811,kc=37812,Hc=37813,Gc=37814,Vc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,$c=37820,Kc=37821,Zc=36492,Jc=36494,Qc=36495,jc=36283,eu=36284,$o=36285,tu=36286,rm=3200,Ko=0,am=1,Yi="",An="srgb",Zo="srgb-linear",Jo="linear",ut="srgb",Al=7680,om=519,lm=512,cm=513,um=514,ef=515,dm=516,hm=517,tf=518,nf=519,fm=35044,Md="300 es",ci=2e3,wa=2001;function pm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mm(){const n=Aa("canvas");return n.style.display="block",n}const Sd={};function yd(...n){const e="THREE."+n.shift();console.log(e,...n)}function sf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=sf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function at(...n){n=sf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function $i(...n){const e=n.join(" ");e in Sd||(Sd[e]=!0,Ge(...n))}function gm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const _m={[xc]:xc,[Mc]:bc,[Sc]:Sc,[ba]:yc,[vc]:vc,[bc]:Mc,[Ec]:Ec,[yc]:ba};class ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ko=Math.PI/180,nu=180/Math.PI;function Ha(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function xm(n,e){return(n%e+e)%e}function Rl(n,e,t){return(1-t)*n+t*e}function iu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Du(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Mm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Sm={DEG2RAD:ko};class Ne{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _s{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],_=r[a+1],x=r[a+2],f=r[a+3];if(d!==f||l!==h||c!==_||u!==x){let m=l*h+c*_+u*x+d*f;m<0&&(h=-h,_=-_,x=-x,f=-f,m=-m);let p=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A,l=l*p+h*o,c=c*p+_*o,u=u*p+x*o,d=d*p+f*o}else{l=l*p+h*o,c=c*p+_*o,u=u*p+x*o,d=d*p+f*o;const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],_=r[a+2],x=r[a+3];return e[t]=o*x+u*d+l*_-c*h,e[t+1]=l*x+u*h+c*d-o*_,e[t+2]=c*x+u*_+o*h-l*d,e[t+3]=u*x-o*d-l*h-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),_=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*_*x,this._y=c*_*d-h*u*x,this._z=c*u*x+h*_*d,this._w=c*u*d-h*_*x;break;case"YXZ":this._x=h*u*d+c*_*x,this._y=c*_*d-h*u*x,this._z=c*u*x-h*_*d,this._w=c*u*d+h*_*x;break;case"ZXY":this._x=h*u*d-c*_*x,this._y=c*_*d+h*u*x,this._z=c*u*x+h*_*d,this._w=c*u*d-h*_*x;break;case"ZYX":this._x=h*u*d-c*_*x,this._y=c*_*d+h*u*x,this._z=c*u*x-h*_*d,this._w=c*u*d+h*_*x;break;case"YZX":this._x=h*u*d+c*_*x,this._y=c*_*d+h*u*x,this._z=c*u*x-h*_*d,this._w=c*u*d-h*_*x;break;case"XZY":this._x=h*u*d-c*_*x,this._y=c*_*d-h*u*x,this._z=c*u*x+h*_*d,this._w=c*u*d+h*_*x;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(i>o&&i>d){const _=2*Math.sqrt(1+i-o-d);this._w=(u-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>d){const _=2*Math.sqrt(1+o-i-d);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+u)/_}else{const _=2*Math.sqrt(1+d-i-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cl=new N,bd=new _s;class We{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],_=i[5],x=i[8],f=s[0],m=s[3],p=s[6],S=s[1],A=s[4],b=s[7],w=s[2],y=s[5],g=s[8];return r[0]=a*f+o*S+l*w,r[3]=a*m+o*A+l*y,r[6]=a*p+o*b+l*g,r[1]=c*f+u*S+d*w,r[4]=c*m+u*A+d*y,r[7]=c*p+u*b+d*g,r[2]=h*f+_*S+x*w,r[5]=h*m+_*A+x*y,r[8]=h*p+_*b+x*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,_=c*r-a*l,x=t*d+i*h+s*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const f=1/x;return e[0]=d*f,e[1]=(s*c-u*i)*f,e[2]=(o*i-s*a)*f,e[3]=h*f,e[4]=(u*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=_*f,e[7]=(i*l-c*t)*f,e[8]=(a*t-i*r)*f,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pl=new We,Ed=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){const n={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zo]:{primaries:e,whitePoint:i,transfer:Jo,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}const it=ym();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let js;class bm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{js===void 0&&(js=Aa("canvas")),js.width=e.width,js.height=e.height;const s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Em=0;class Iu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Ha(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ll(s[a].image)):r.push(Ll(s[a]))}else r=Ll(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Tm=0;const Dl=new N;class sn extends ys{constructor(e=sn.DEFAULT_IMAGE,t=sn.DEFAULT_MAPPING,i=li,s=li,r=hn,a=Cr,o=Ei,l=On,c=sn.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ha(),this.name="",this.source=new Iu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ea:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ea:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=qh;sn.DEFAULT_ANISOTROPY=1;class Pt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Je(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],_=l[5],x=l[9],f=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-f)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+f)<.1&&Math.abs(x+m)<.1&&Math.abs(c+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,b=(_+1)/2,w=(p+1)/2,y=(u+h)/4,g=(d+f)/4,E=(x+m)/4;return A>b&&A>w?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=y/i,r=g/i):b>w?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=y/s,r=E/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=g/r,s=E/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(d-f)*(d-f)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(d-f)/S,this.z=(h-u)/S,this.w=Math.acos((c+_+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wm extends ys{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Iu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends wm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class rf extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Am extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class yt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,d,h,_,x,f,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,_,x,f,m)}set(e,t,i,s,r,a,o,l,c,u,d,h,_,x,f,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=_,p[7]=x,p[11]=f,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),a=1/er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,_=a*d,x=o*u,f=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=_+x*c,t[5]=h-f*c,t[9]=-o*l,t[2]=f-h*c,t[6]=x+_*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,_=l*d,x=c*u,f=c*d;t[0]=h+f*o,t[4]=x*o-_,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=_*o-x,t[6]=f+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,_=l*d,x=c*u,f=c*d;t[0]=h-f*o,t[4]=-a*d,t[8]=x+_*o,t[1]=_+x*o,t[5]=a*u,t[9]=f-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,_=a*d,x=o*u,f=o*d;t[0]=l*u,t[4]=x*c-_,t[8]=h*c+f,t[1]=l*d,t[5]=f*c+h,t[9]=_*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,_=a*c,x=o*l,f=o*c;t[0]=l*u,t[4]=f-h*d,t[8]=x*d+_,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=_*d+x,t[10]=h-f*d}else if(e.order==="XZY"){const h=a*l,_=a*c,x=o*l,f=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+f,t[5]=a*u,t[9]=_*d-x,t[2]=x*d-_,t[6]=o*u,t[10]=f*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Cm)}lookAt(e,t,i){const s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),rs.crossVectors(i,Ln),rs.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),rs.crossVectors(i,Ln)),rs.normalize(),Ja.crossVectors(Ln,rs),s[0]=rs.x,s[4]=Ja.x,s[8]=Ln.x,s[1]=rs.y,s[5]=Ja.y,s[9]=Ln.y,s[2]=rs.z,s[6]=Ja.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],_=i[13],x=i[2],f=i[6],m=i[10],p=i[14],S=i[3],A=i[7],b=i[11],w=i[15],y=s[0],g=s[4],E=s[8],L=s[12],C=s[1],U=s[5],k=s[9],D=s[13],H=s[2],q=s[6],Q=s[10],X=s[14],ee=s[3],Y=s[7],te=s[11],Se=s[15];return r[0]=a*y+o*C+l*H+c*ee,r[4]=a*g+o*U+l*q+c*Y,r[8]=a*E+o*k+l*Q+c*te,r[12]=a*L+o*D+l*X+c*Se,r[1]=u*y+d*C+h*H+_*ee,r[5]=u*g+d*U+h*q+_*Y,r[9]=u*E+d*k+h*Q+_*te,r[13]=u*L+d*D+h*X+_*Se,r[2]=x*y+f*C+m*H+p*ee,r[6]=x*g+f*U+m*q+p*Y,r[10]=x*E+f*k+m*Q+p*te,r[14]=x*L+f*D+m*X+p*Se,r[3]=S*y+A*C+b*H+w*ee,r[7]=S*g+A*U+b*q+w*Y,r[11]=S*E+A*k+b*Q+w*te,r[15]=S*L+A*D+b*X+w*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],_=e[14],x=e[3],f=e[7],m=e[11],p=e[15],S=l*_-c*h,A=o*_-c*d,b=o*h-l*d,w=a*_-c*u,y=a*h-l*u,g=a*d-o*u;return t*(f*S-m*A+p*b)-i*(x*S-m*w+p*y)+s*(x*A-f*w+p*g)-r*(x*b-f*y+m*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],_=e[11],x=e[12],f=e[13],m=e[14],p=e[15],S=t*o-i*a,A=t*l-s*a,b=t*c-r*a,w=i*l-s*o,y=i*c-r*o,g=s*c-r*l,E=u*f-d*x,L=u*m-h*x,C=u*p-_*x,U=d*m-h*f,k=d*p-_*f,D=h*p-_*m,H=S*D-A*k+b*U+w*C-y*L+g*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/H;return e[0]=(o*D-l*k+c*U)*q,e[1]=(s*k-i*D-r*U)*q,e[2]=(f*g-m*y+p*w)*q,e[3]=(h*y-d*g-_*w)*q,e[4]=(l*C-a*D-c*L)*q,e[5]=(t*D-s*C+r*L)*q,e[6]=(m*b-x*g-p*A)*q,e[7]=(u*g-h*b+_*A)*q,e[8]=(a*k-o*C+c*E)*q,e[9]=(i*C-t*k-r*E)*q,e[10]=(x*y-f*b+p*S)*q,e[11]=(d*b-u*y-_*S)*q,e[12]=(o*L-a*U-l*E)*q,e[13]=(t*U-i*L+s*E)*q,e[14]=(f*A-x*w-m*S)*q,e[15]=(u*w-d*A+h*S)*q,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,_=r*u,x=r*d,f=a*u,m=a*d,p=o*d,S=l*c,A=l*u,b=l*d,w=i.x,y=i.y,g=i.z;return s[0]=(1-(f+p))*w,s[1]=(_+b)*w,s[2]=(x-A)*w,s[3]=0,s[4]=(_-b)*y,s[5]=(1-(h+p))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(x+A)*g,s[9]=(m-S)*g,s[10]=(1-(h+f))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=er.set(s[0],s[1],s[2]).length();const o=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);const c=1/a,u=1/o,d=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,t.setFromRotationMatrix(ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ci,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),_=(i+s)/(i-s);let x,f;if(l)x=r/(a-r),f=a*r/(a-r);else if(o===ci)x=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===wa)x=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ci,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),_=-(i+s)/(i-s);let x,f;if(l)x=1/(a-r),f=a/(a-r);else if(o===ci)x=-2/(a-r),f=-(a+r)/(a-r);else if(o===wa)x=-1/(a-r),f=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const er=new N,ni=new yt,Rm=new N(0,0,0),Cm=new N(1,1,1),rs=new N,Ja=new N,Ln=new N,wd=new yt,Ad=new _s;class Qi{constructor(e=0,t=0,i=0,s=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class Nu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pm=0;const Rd=new N,tr=new _s,Ui=new yt,Qa=new N,Qr=new N,Lm=new N,Dm=new _s,Cd=new N(1,0,0),Pd=new N(0,1,0),Ld=new N(0,0,1),Dd={type:"added"},Im={type:"removed"},nr={type:"childadded",child:null},Il={type:"childremoved",child:null};let Nl=!0,Ul=!0;class kn extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const e=new N,t=new Qi,i=new _s,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new We}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Nl,this.matrixWorldAutoUpdate=Ul,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qa.copy(e):Qa.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Qr,Qa,this.up):Ui.lookAt(Qa,Qr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ui),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),nr.child=e,this.dispatchEvent(nr),nr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Im),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,Lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),_=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),_.length>0&&(i.animations=_),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul=e}}kn.DEFAULT_UP=new N(0,1,0);class _t extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nm={type:"move"};class Fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const f of e.hand.values()){const m=t.getJointPose(f,i),p=this._getHandJoint(c,f);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),_=.02,x=.005;c.inputState.pinching&&h>_+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=_-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new _t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},As={h:0,s:0,l:0};function Ol(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=xm(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ol(a,r,e+1/3),this.g=Ol(a,r,e),this.b=Ol(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const i=af[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return it.workingToColorSpace(un.copy(this),e),Math.round(Je(un.r*255,0,255))*65536+Math.round(Je(un.g*255,0,255))*256+Math.round(Je(un.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(un.copy(this),t);const i=un.r,s=un.g,r=un.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=An){it.workingToColorSpace(un.copy(this),e);const t=un.r,i=un.g,s=un.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(As),ii.s===0&&(ii.h=As.h),As.s===0&&(As.h=ii.h);const i=Rl(ii.h,As.h,t),s=Rl(ii.s,As.s,t),r=Rl(ii.l,As.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new Ke;Ke.NAMES=af;class Uu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new Uu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Um extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const si=new N,Fi=new N,zl=new N,Oi=new N,ir=new N,sr=new N,Id=new N,Bl=new N,kl=new N,Hl=new N,Gl=new Pt,Vl=new Pt,Wl=new Pt;class hs{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),si.subVectors(e,t),s.cross(si);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){si.subVectors(s,t),Fi.subVectors(i,t),zl.subVectors(e,t);const a=si.dot(si),o=si.dot(Fi),l=si.dot(zl),c=Fi.dot(Fi),u=Fi.dot(zl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,_=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-_-x,x,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,i),Wl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(e,t,i,s){return si.subVectors(i,t),Fi.subVectors(e,t),si.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),si.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hs.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hs.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return hs.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return hs.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hs.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;ir.subVectors(s,i),sr.subVectors(r,i),Bl.subVectors(e,i);const l=ir.dot(Bl),c=sr.dot(Bl);if(l<=0&&c<=0)return t.copy(i);kl.subVectors(e,s);const u=ir.dot(kl),d=sr.dot(kl);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(ir,a);Hl.subVectors(e,r);const _=ir.dot(Hl),x=sr.dot(Hl);if(x>=0&&_<=x)return t.copy(r);const f=_*c-l*x;if(f<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(sr,o);const m=u*x-_*d;if(m<=0&&d-u>=0&&_-x>=0)return Id.subVectors(r,s),o=(d-u)/(d-u+(_-x)),t.copy(s).addScaledVector(Id,o);const p=1/(m+f+h);return a=f*p,o=h*p,t.copy(i).addScaledVector(ir,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ga{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jr),eo.subVectors(this.max,jr),rr.subVectors(e.a,jr),ar.subVectors(e.b,jr),or.subVectors(e.c,jr),!Xl(Fm,rr,ar,or,eo)))return!1;as.subVectors(ar,rr),os.subVectors(or,ar),Rs.subVectors(rr,or);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Rs.z,Rs.y,as.z,0,-as.x,os.z,0,-os.x,Rs.z,0,-Rs.x,-as.y,as.x,0,-os.y,os.x,0,-Rs.y,Rs.x,0];return Xl(t,rr,ar,or,eo)?(to.crossVectors(as,os),t=[to.x,to.y,to.z],Xl(t,rr,ar,or,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zi=[new N,new N,new N,new N,new N,new N,new N,new N],ri=new N,ja=new Ga,rr=new N,ar=new N,or=new N,as=new N,os=new N,Rs=new N,jr=new N,eo=new N,to=new N,Cs=new N,Fm=[1,0,0,0,1,0,0,0,1];function Xl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cs.fromArray(n,r);const o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),u=i.dot(Cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ht=new N,no=new Ne;let Om=0;class Ci extends ys{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Om++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fm,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?Du(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mm(e,this.array)}}class of extends Ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class lf extends Ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class zt extends Ci{constructor(e,t,i){super(new Float32Array(e),t,i)}}const zm=new Ga,ea=new N,ql=new N;class Fu{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);const t=ea.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(ql)),this.expandByPoint(ea.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Bm=0;const Xn=new yt,Yl=new kn,lr=new N,Dn=new Ga,ta=new Ga,mi=new N,io=new N,so=new N;class Zn extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pm(e)?lf:of)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ga);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,Dn.min),so.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fu);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(io.addVectors(Dn.min,ta.min),so.addVectors(Dn.max,ta.max),Dn.expandByPoint(io),Dn.expandByPoint(so)):(Dn.expandByPoint(ta.min),Dn.expandByPoint(ta.max))}Dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)mi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(mi));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)mi.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(e,c),mi.add(lr)),s=Math.max(s,i.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ci(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new N,l[L]=new N;const u=new N,d=new N,h=new N,_=new Ne,x=new Ne,f=new Ne,m=new N,p=new N;function S(L,C,U){c[L]=c[C]=c[U]=1,u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),_.fromBufferAttribute(r,L),x.fromBufferAttribute(r,C),f.fromBufferAttribute(r,U),d.sub(u),h.sub(u),x.sub(_),f.sub(_);const k=1/(x.x*f.y-f.x*x.y);isFinite(k)&&(m.copy(d).multiplyScalar(f.y).addScaledVector(h,-x.y).multiplyScalar(k),p.copy(h).multiplyScalar(x.x).addScaledVector(d,-f.x).multiplyScalar(k),o[L].add(m),o[C].add(m),o[U].add(m),l[L].add(p),l[C].add(p),l[U].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,C=A.length;L<C;++L){const U=A[L],k=U.start,D=U.count;for(let H=k,q=Math.min(e.count,k+D);H<q;H+=3)S(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const b=new N,w=new N,y=new N,g=new N;function E(L){y.fromBufferAttribute(s,L),g.copy(y);const C=o[L];b.copy(C),b.sub(y.multiplyScalar(y.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),w.crossVectors(g,C);const k=w.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,k)}for(let L=0,C=i.count;L<C;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ci(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,_=i.count;h<_;h++)i.setXYZ(h,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,d=new N;if(e)for(let h=0,_=e.count;h<_;h+=3){const x=e.getX(h+0),f=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,f),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(f,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,_=t.count;h<_;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let _=0,x=0;for(let f=0,m=l.length;f<m;f++){o.isInterleavedBufferAttribute?_=l[f]*o.data.stride+o.offset:_=l[f]*u;for(let p=0;p<u;p++)h[x++]=c[_++]}return new Ci(h,u,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],_=e(h,i);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const _=c[d];u.push(_.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,_=d.length;h<_;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $l=new N,km=new N,Hm=new We;class Vi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=$l.subVectors(i,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hm.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Gm=0;class kr extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ha(),this.name="",this.type="Material",this.blending=_a,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Bh,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Bi=new N,Kl=new N,ro=new N,ao=new N;class Ou{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Kl.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(Kl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),l=-ao.dot(ro),c=ao.lengthSq(),u=Math.abs(1-a*a);let d,h,_,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){const f=1/u;d*=f,h*=f,_=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),_=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),_=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),_=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),_=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),_=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),_=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Kl).addScaledVector(ro,h),_}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);const i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,_=e.z-a.z,x=t.x-a.x,f=t.y-a.y,m=t.z-a.z,p=i.x-a.x,S=i.y-a.y,A=i.z-a.z,b=Math.abs(l),w=Math.abs(c),y=Math.abs(u);let g,E,L,C,U,k,D,H,q,Q,X,ee;if(b>=w&&b>=y?(L=l,k=d,q=x,ee=p,l>=0?(g=c,E=u,C=h,U=_,D=f,H=m,Q=S,X=A):(g=u,E=c,C=_,U=h,D=m,H=f,Q=A,X=S)):w>=y?(L=c,k=h,q=f,ee=S,c>=0?(g=u,E=l,C=_,U=d,D=m,H=x,Q=A,X=p):(g=l,E=u,C=d,U=_,D=x,H=m,Q=p,X=A)):(L=u,k=_,q=m,ee=A,u>=0?(g=l,E=c,C=d,U=h,D=x,H=f,Q=p,X=S):(g=c,E=l,C=h,U=d,D=f,H=x,Q=S,X=p)),L===0)return null;const Y=g/L,te=E/L,Se=1/L,Ee=C-Y*k,Qe=U-te*k,J=D-Y*q,_e=H-te*q,we=Q-Y*ee,Ie=X-te*ee,xe=we*_e-Ie*J,Ve=Ee*Ie-Qe*we,Bt=J*Qe-_e*Ee;if(s){if(xe<0||Ve<0||Bt<0)return null}else if((xe<0||Ve<0||Bt<0)&&(xe>0||Ve>0||Bt>0))return null;const Fe=xe+Ve+Bt;if(Fe===0)return null;const ct=Se*(xe*k+Ve*q+Bt*ee);return(Fe>0?ct<0:ct>0)?null:this.at(ct/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nd=new yt,Ps=new Ou,oo=new Fu,Ud=new N,lo=new N,co=new N,uo=new N,Fd=new N,Od=new N,zd=new N,ho=new Ne,fo=new Ne,po=new Ne,Zl=new Pt,mo=new Pt,Bd=new N,go=new N;class ve extends kn{constructor(e=new Zn,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){mo.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(Zl.fromBufferAttribute(a[c],t),o?mo.addScaledVector(Zl,d):mo.addScaledVector(Zl.sub(i),d))}i.add(mo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oo.copy(i.boundingSphere),oo.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(oo.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(oo,Ud)===null||Ps.origin.distanceToSquared(Ud)>(e.far-e.near)**2))&&(Nd.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Nd),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,f=h.length;x<f;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,_.start),A=Math.min(o.count,Math.min(m.start+m.count,_.start+_.count));for(let b=S,w=A;b<w;b+=3){const y=o.getX(b),g=o.getX(b+1),E=o.getX(b+2);s=_o(this,p,e,i,c,u,d,y,g,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,_.start),f=Math.min(o.count,_.start+_.count);for(let m=x,p=f;m<p;m+=3){const S=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);s=_o(this,a,e,i,c,u,d,S,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,f=h.length;x<f;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,_.start),A=Math.min(l.count,Math.min(m.start+m.count,_.start+_.count));for(let b=S,w=A;b<w;b+=3){const y=b,g=b+1,E=b+2;s=_o(this,p,e,i,c,u,d,y,g,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,_.start),f=Math.min(l.count,_.start+_.count);for(let m=x,p=f;m<p;m+=3){const S=m,A=m+1,b=m+2;s=_o(this,a,e,i,c,u,d,S,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Vm(n,e,t,i,s,r,a,o){let l;if(e.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Vs,o),l===null)return null;go.copy(o),go.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(go);return c<t.near||c>t.far?null:{distance:c,point:go.clone(),object:n}}function _o(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,lo),n.getVertexAttribute("position",l,co),n.getVertexAttribute("position",c,uo);const u=Vm(n,e,t,i,lo,co,uo,Bd);if(u){const d=new N;hs.getBarycoord(Bd,lo,co,uo,d),s&&(n.getVertexAttribute("uv",o,ho),n.getVertexAttribute("uv",l,fo),n.getVertexAttribute("uv",c,po),u.uv=new Ne().addScaledVector(ho,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),r&&(n.getVertexAttribute("uv1",o,ho),n.getVertexAttribute("uv1",l,fo),n.getVertexAttribute("uv1",c,po),u.uv1=new Ne().addScaledVector(ho,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),a&&(n.getVertexAttribute("normal",o,Fd),n.getVertexAttribute("normal",l,Od),n.getVertexAttribute("normal",c,zd),u.normal=new N().addScaledVector(Fd,d.x).addScaledVector(Od,d.y).addScaledVector(zd,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new N,materialIndex:0};hs.getNormal(lo,co,uo,h.normal),u.face=h,u.barycoord=d}return u}class Wm extends sn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=gt,u=gt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ls=new Fu,Xm=new Ne(.5,.5),xo=new N;class Ra{constructor(e=new Vi,t=new Vi,i=new Vi,s=new Vi,r=new Vi,a=new Vi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],_=r[7],x=r[8],f=r[9],m=r[10],p=r[11],S=r[12],A=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,_-u,p-x,w-S).normalize(),s[1].setComponents(c+a,_+u,p+x,w+S).normalize(),s[2].setComponents(c+o,_+d,p+f,w+A).normalize(),s[3].setComponents(c-o,_-d,p-f,w-A).normalize(),i)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,_-h,p-m,w-b).normalize();else if(s[4].setComponents(c-l,_-h,p-m,w-b).normalize(),t===ci)s[5].setComponents(c+l,_+h,p+m,w+b).normalize();else if(t===wa)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);const t=Xm.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const kd=new yt;class zu{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ra),i[s].setFromProjectionMatrix(kd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ra),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new zu().copy(this)}}class cf extends sn{constructor(e=[],t=gs,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qm extends sn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lr extends sn{constructor(e,t,i=Di,s,r,a,o=gt,l=gt,c,u=Ji,d=1){if(u!==Ji&&u!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Iu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class uf extends Lr{constructor(e,t=Di,i=gs,s,r,a=gt,o=gt,l,c=Ji){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class df extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xt extends Zn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,_=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2));function x(f,m,p,S,A,b,w,y,g,E,L){const C=b/g,U=w/E,k=b/2,D=w/2,H=y/2,q=g+1,Q=E+1;let X=0,ee=0;const Y=new N;for(let te=0;te<Q;te++){const Se=te*U-D;for(let Ee=0;Ee<q;Ee++){const Qe=Ee*C-k;Y[f]=Qe*S,Y[m]=Se*A,Y[p]=H,c.push(Y.x,Y.y,Y.z),Y[f]=0,Y[m]=0,Y[p]=y>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Ee/g),d.push(1-te/E),X+=1}}for(let te=0;te<E;te++)for(let Se=0;Se<g;Se++){const Ee=h+Se+q*te,Qe=h+Se+q*(te+1),J=h+(Se+1)+q*(te+1),_e=h+(Se+1)+q*te;l.push(Ee,Qe,_e),l.push(Qe,J,_e),ee+=6}o.addGroup(_,ee,L),_+=ee,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class pt extends Zn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],_=[];let x=0;const f=[],m=i/2;let p=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(_,2));function S(){const b=new N,w=new N;let y=0;const g=(t-e)/i;for(let E=0;E<=r;E++){const L=[],C=E/r,U=C*(t-e)+e;for(let k=0;k<=s;k++){const D=k/s,H=D*l+o,q=Math.sin(H),Q=Math.cos(H);w.x=U*q,w.y=-C*i+m,w.z=U*Q,d.push(w.x,w.y,w.z),b.set(q,g,Q).normalize(),h.push(b.x,b.y,b.z),_.push(D,1-C),L.push(x++)}f.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){const C=f[L][E],U=f[L+1][E],k=f[L+1][E+1],D=f[L][E+1];(e>0||L!==0)&&(u.push(C,U,D),y+=3),(t>0||L!==r-1)&&(u.push(U,k,D),y+=3)}c.addGroup(p,y,0),p+=y}function A(b){const w=x,y=new Ne,g=new N;let E=0;const L=b===!0?e:t,C=b===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*C,0),h.push(0,C,0),_.push(.5,.5),x++;const U=x;for(let k=0;k<=s;k++){const H=k/s*l+o,q=Math.cos(H),Q=Math.sin(H);g.x=L*Q,g.y=m*C,g.z=L*q,d.push(g.x,g.y,g.z),h.push(0,C,0),y.x=q*.5+.5,y.y=Q*.5*C+.5,_.push(y.x,y.y),x++}for(let k=0;k<s;k++){const D=w+k,H=U+k;b===!0?u.push(H,H+1,D):u.push(H+1,H,D),E+=3}c.addGroup(p,E,b===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yt extends Zn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,_=[],x=[],f=[],m=[];for(let p=0;p<u;p++){const S=p*h-a;for(let A=0;A<c;A++){const b=A*d-r;x.push(b,-S,0),f.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const A=S+c*p,b=S+c*(p+1),w=S+1+c*(p+1),y=S+1+c*p;_.push(A,b,y),_.push(b,w,y)}this.setIndex(_),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Va extends Zn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/s,_=new N,x=new Ne;for(let f=0;f<=s;f++){for(let m=0;m<=i;m++){const p=r+m/i*a;_.x=d*Math.cos(p),_.y=d*Math.sin(p),l.push(_.x,_.y,_.z),c.push(0,0,1),x.x=(_.x/t+1)/2,x.y=(_.y/t+1)/2,u.push(x.x,x.y)}d+=h}for(let f=0;f<s;f++){const m=f*(i+1);for(let p=0;p<i;p++){const S=p+m,A=S,b=S+i+1,w=S+i+2,y=S+1;o.push(A,b,y),o.push(b,w,y)}}this.setIndex(o),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wa extends Zn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new N,h=new N,_=[],x=[],f=[],m=[];for(let p=0;p<=i;p++){const S=[],A=p/i,b=a+A*o,w=e*Math.cos(b),y=Math.sqrt(e*e-w*w);let g=0;p===0&&a===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let E=0;E<=t;E++){const L=E/t,C=s+L*r;d.x=-y*Math.cos(C),d.y=w,d.z=y*Math.sin(C),x.push(d.x,d.y,d.z),h.copy(d).normalize(),f.push(h.x,h.y,h.z),m.push(L+g,1-A),S.push(c++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){const A=u[p][S+1],b=u[p][S],w=u[p+1][S],y=u[p+1][S+1];(p!==0||a>0)&&_.push(A,b,y),(p!==i-1||l<Math.PI)&&_.push(b,w,y)}this.setIndex(_),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Hr extends Zn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],d=[],h=new N,_=new N,x=new N;for(let f=0;f<=i;f++){const m=a+f/i*o;for(let p=0;p<=s;p++){const S=p/s*r;_.x=(e+t*Math.cos(m))*Math.cos(S),_.y=(e+t*Math.cos(m))*Math.sin(S),_.z=t*Math.sin(m),c.push(_.x,_.y,_.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),x.subVectors(_,h).normalize(),u.push(x.x,x.y,x.z),d.push(p/s),d.push(f/i)}}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){const p=(s+1)*f+m-1,S=(s+1)*(f-1)+m-1,A=(s+1)*(f-1)+m,b=(s+1)*f+m;l.push(p,S,b),l.push(S,A,b)}this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Dr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Hd(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function xn(n){const e={};for(let t=0;t<n.length;t++){const i=Dr(n[t]);for(const s in i)e[s]=i[s]}return e}function Hd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ym(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const $m={clone:Dr,merge:xn};var Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qs extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Jm extends qs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cl extends kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nt extends kr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Eu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qm extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jm extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Gd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Gd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Gd(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class e0{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const _=c[d],x=c[d+1];if(_.global&&(_.lastIndex=0),_.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const t0=new e0;class Bu{constructor(e){this.manager=e!==void 0?e:t0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Bu.DEFAULT_MATERIAL_NAME="__DEFAULT";const cr=new WeakMap;class n0 extends Bu{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Jl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=cr.get(a);d===void 0&&(d=[],cr.set(a,d)),d.push({onLoad:t,onError:s})}return a}const o=Aa("img");function l(){u(),t&&t(this);const d=cr.get(this)||[];for(let h=0;h<d.length;h++){const _=d[h];_.onLoad&&_.onLoad(this)}cr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Jl.remove(`image:${e}`);const h=cr.get(this)||[];for(let _=0;_<h.length;_++){const x=h[_];x.onError&&x.onError(d)}cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Jl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class i0 extends Bu{constructor(e){super(e)}load(e,t,i,s){const r=new sn,a=new n0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class ku extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class s0 extends ku{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ql=new yt,Vd=new N,Wd=new N;class ff{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ql,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===wa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vo=new N,Mo=new _s,gi=new N;class pf extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,Mo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(vo,Mo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ls=new N,Xd=new Ne,qd=new Ne;class oi extends pf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nu*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ko*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class r0 extends ff{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0}}class a0 extends ku{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new r0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Hu extends pf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class o0 extends ff{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class l0 extends ku{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new o0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ur=-90,dr=1;class Gu extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new oi(ur,dr,e,t);s.layers=this.layers,this.add(s);const r=new oi(ur,dr,e,t);r.layers=this.layers,this.add(r);const a=new oi(ur,dr,e,t);a.layers=this.layers,this.add(a);const o=new oi(ur,dr,e,t);o.layers=this.layers,this.add(o);const l=new oi(ur,dr,e,t);l.layers=this.layers,this.add(l);const c=new oi(ur,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,_),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class c0 extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Yd=new yt;class u0{constructor(e,t,i=0,s=1/0){this.ray=new Ou(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Nu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(e,t=!0,i=[]){return su(e,this,i,t),i.sort($d),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)su(e[s],this,i,t);return i.sort($d),i}}function $d(n,e){return n.distance-e.distance}function su(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)su(r[a],e,t,!0)}}class Kd{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class d0 extends ys{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Zd(n,e,t,i){const s=h0(i);switch(t){case Jh:return n*e;case jh:return n*e/s.components*s.byteLength;case Cu:return n*e/s.components*s.byteLength;case Xs:return n*e*2/s.components*s.byteLength;case Pu:return n*e*2/s.components*s.byteLength;case Qh:return n*e*3/s.components*s.byteLength;case Ei:return n*e*4/s.components*s.byteLength;case Lu:return n*e*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Cc:return Math.max(n,16)*Math.max(e,8)/4;case wc:case Rc:return Math.max(n,8)*Math.max(e,8)/2;case Pc:case Lc:case Ic:case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Yo:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zc:case Jc:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jc:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $o:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h0(n){switch(n){case On:case Yh:return{byteLength:1,components:1};case Ta:case $h:case Ii:return{byteLength:2,components:1};case Au:case Ru:return{byteLength:2,components:4};case Di:case wu:case Kn:return{byteLength:4,components:1};case Kh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bu}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function f0(n){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,h=u.byteLength,_=n.createBuffer();n.bindBuffer(c,_),n.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let _=0;for(let x=1;x<h.length;x++){const f=h[_],m=h[x];m.start<=f.start+f.count+1?f.count=Math.max(f.count,m.start+m.count-f.start):(++_,h[_]=m)}h.length=_+1;for(let x=0,f=h.length;x<f;x++){const m=h[x];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,dg=`uniform sampler2D dfgLUT;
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
}`,hg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform float backgroundBlurriness;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`#include <common>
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
}`,M_=`#if DEPTH_PACKING == 3200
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
}`,S_=`#define DISTANCE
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
}`,y_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define LAMBERT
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
}`,L_=`#define MATCAP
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
}`,D_=`#define MATCAP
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
}`,I_=`#define NORMAL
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
}`,N_=`#define NORMAL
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
}`,U_=`#define PHONG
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
}`,F_=`#define PHONG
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
}`,O_=`#define STANDARD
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
}`,z_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,k_=`#define TOON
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
}`,H_=`uniform float size;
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,W_=`uniform vec3 color;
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
}`,X_=`uniform float rotation;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:x0,alphatest_pars_fragment:v0,aomap_fragment:M0,aomap_pars_fragment:S0,batching_pars_vertex:y0,batching_vertex:b0,begin_vertex:E0,beginnormal_vertex:T0,bsdfs:w0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:D0,color_fragment:I0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:z0,displacementmap_pars_vertex:B0,displacementmap_vertex:k0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:rg,envmap_vertex:K0,fog_vertex:Z0,fog_pars_vertex:J0,fog_fragment:Q0,fog_pars_fragment:j0,gradientmap_pars_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:ug,lights_physical_pars_fragment:dg,lights_fragment_begin:hg,lights_fragment_maps:fg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:vg,map_fragment:Mg,map_pars_fragment:Sg,map_particle_fragment:yg,map_particle_pars_fragment:bg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:wg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Pg,normal_fragment_begin:Lg,normal_fragment_maps:Dg,normal_pars_fragment:Ig,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:kg,opaque_fragment:Hg,packing:Gg,premultiplied_alpha_fragment:Vg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Qg,skinbase_vertex:jg,skinning_pars_vertex:e_,skinning_vertex:t_,skinnormal_vertex:n_,specularmap_fragment:i_,specularmap_pars_fragment:s_,tonemapping_fragment:r_,tonemapping_pars_fragment:a_,transmission_fragment:o_,transmission_pars_fragment:l_,uv_pars_fragment:c_,uv_pars_vertex:u_,uv_vertex:d_,worldpos_vertex:h_,background_vert:f_,background_frag:p_,backgroundCube_vert:m_,backgroundCube_frag:g_,cube_vert:__,cube_frag:x_,depth_vert:v_,depth_frag:M_,distance_vert:S_,distance_frag:y_,equirect_vert:b_,equirect_frag:E_,linedashed_vert:T_,linedashed_frag:w_,meshbasic_vert:A_,meshbasic_frag:R_,meshlambert_vert:C_,meshlambert_frag:P_,meshmatcap_vert:L_,meshmatcap_frag:D_,meshnormal_vert:I_,meshnormal_frag:N_,meshphong_vert:U_,meshphong_frag:F_,meshphysical_vert:O_,meshphysical_frag:z_,meshtoon_vert:B_,meshtoon_frag:k_,points_vert:H_,points_frag:G_,shadow_vert:V_,shadow_frag:W_,sprite_vert:X_,sprite_frag:q_};class Vu extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new cf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xt(5,5,5),r=new qs({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:yr});r.uniforms.tEquirect.value=t;const a=new ve(s,r),o=t.minFilter;return t.minFilter===Cr&&(t.minFilter=hn),new Gu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class gf{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gu(1,10,null),this._boxMesh=new ve(new xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===gs||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Qo(n,e,t){return new Vu(n,{minFilter:Cr,generateMipmaps:e,type:Ii,colorSpace:Zo,depthBuffer:t})}function Gr(n,e,t){return new qs({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:bn,blending:yr,depthTest:!1,depthWrite:!1})}function Jd(n){return Gr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qd(n){return Gr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Y_=256,jd=256,$_=512;class K_{constructor(e){this._cubeMapGenerator=new gf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(iu(6/r),16),Y_),o=Math.min(2*a,jd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Qo(a,!1,!1),i.texture.minFilter=hn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Z_());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===gs||e.mapping===Ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(iu(s),jd),$_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Z_(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ge={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Si={basic:{uniforms:xn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:xn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:xn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:xn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:xn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:xn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:xn([ge.points,ge.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:xn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:xn([ge.common,ge.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:xn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:xn([ge.sprite,ge.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:xn([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:xn([ge.lights,ge.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Si.physical={uniforms:xn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const So={r:0,b:0,g:0},J_=new yt,_f=new We;_f.set(-1,0,0,0,1,0,0,0,1);function Q_(n,e,t,i,s,r){const a=new Ke(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null,_=new WeakMap,x=null;function f(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){const g=y.mapping;(g===gs||g===Ws||g===No||g===Uo)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(w):y=e.get(y)}return y}function m(w){const y=w.background;let g=_.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},_.set(w,g));const E=w.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==E){const L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new K_(n)),g.renderTarget=x.fromTexture(y,E,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function p(w){let y=!1;const g=f(w);g===null?A(a,o):g&&g.isColor&&(A(g,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(w,y){const g=f(y);g&&g.isCubeTexture?(c===void 0&&(c=new ve(new xt(1,1,1),new qs({name:"BackgroundCubeMaterial",uniforms:Dr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_f),c.material.toneMapped=it.getTransfer(g.colorSpace)!==ut,(u!==g||d!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ve(new Yt(2,2),new qs({name:"BackgroundMaterial",uniforms:Dr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(g.colorSpace)!==ut,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,y){w.getRGB(So,hf(n)),t.buffers.color.setClear(So.r,So.g,So.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:p,addToRenderList:S,dispose:b}}function j_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(U,k,D,H,q){let Q=!1;const X=d(U,H,D,k);r!==X&&(r=X,c(r.object)),Q=_(U,H,D,q),Q&&x(U,H,D,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(U,k,D,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,k,D,H){const q=H.wireframe===!0;let Q=i[k.id];Q===void 0&&(Q={},i[k.id]=Q);const X=U.isInstancedMesh===!0?U.id:0;let ee=Q[X];ee===void 0&&(ee={},Q[X]=ee);let Y=ee[D.id];Y===void 0&&(Y={},ee[D.id]=Y);let te=Y[q];return te===void 0&&(te=h(l()),Y[q]=te),te}function h(U){const k=[],D=[],H=[];for(let q=0;q<t;q++)k[q]=0,D[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:H,object:U,attributes:{},index:null}}function _(U,k,D,H){const q=r.attributes,Q=k.attributes;let X=0;const ee=D.getAttributes();for(const Y in ee)if(ee[Y].location>=0){const Se=q[Y];let Ee=Q[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),Se===void 0||Se.attribute!==Ee||Ee&&Se.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function x(U,k,D,H){const q={},Q=k.attributes;let X=0;const ee=D.getAttributes();for(const Y in ee)if(ee[Y].location>=0){let Se=Q[Y];Se===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(Se=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(Se=U.instanceColor));const Ee={};Ee.attribute=Se,Se&&Se.data&&(Ee.data=Se.data),q[Y]=Ee,X++}r.attributes=q,r.attributesNum=X,r.index=H}function f(){const U=r.newAttributes;for(let k=0,D=U.length;k<D;k++)U[k]=0}function m(U){p(U,0)}function p(U,k){const D=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;D[U]=1,H[U]===0&&(n.enableVertexAttribArray(U),H[U]=1),q[U]!==k&&(n.vertexAttribDivisor(U,k),q[U]=k)}function S(){const U=r.newAttributes,k=r.enabledAttributes;for(let D=0,H=k.length;D<H;D++)k[D]!==U[D]&&(n.disableVertexAttribArray(D),k[D]=0)}function A(U,k,D,H,q,Q,X){X===!0?n.vertexAttribIPointer(U,k,D,q,Q):n.vertexAttribPointer(U,k,D,H,q,Q)}function b(U,k,D,H){f();const q=H.attributes,Q=D.getAttributes(),X=k.defaultAttributeValues;for(const ee in Q){const Y=Q[ee];if(Y.location>=0){let te=q[ee];if(te===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){const Se=te.normalized,Ee=te.itemSize,Qe=e.get(te);if(Qe===void 0)continue;const J=Qe.buffer,_e=Qe.type,we=Qe.bytesPerElement,Ie=_e===n.INT||_e===n.UNSIGNED_INT||te.gpuType===wu;if(te.isInterleavedBufferAttribute){const xe=te.data,Ve=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Bt=te.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Fe=0;Fe<Y.locationSize;Fe++)p(Y.location+Fe,xe.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Fe=0;Fe<Y.locationSize;Fe++)m(Y.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Fe=0;Fe<Y.locationSize;Fe++)A(Y.location+Fe,Ee/Y.locationSize,_e,Se,Ve*we,(Bt+Ee/Y.locationSize*Fe)*we,Ie)}else{if(te.isInstancedBufferAttribute){for(let xe=0;xe<Y.locationSize;xe++)p(Y.location+xe,te.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let xe=0;xe<Y.locationSize;xe++)m(Y.location+xe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let xe=0;xe<Y.locationSize;xe++)A(Y.location+xe,Ee/Y.locationSize,_e,Se,Ee*we,Ee/Y.locationSize*xe*we,Ie)}}else if(X!==void 0){const Se=X[ee];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(Y.location,Se);break;case 3:n.vertexAttrib3fv(Y.location,Se);break;case 4:n.vertexAttrib4fv(Y.location,Se);break;default:n.vertexAttrib1fv(Y.location,Se)}}}}S()}function w(){L();for(const U in i){const k=i[U];for(const D in k){const H=k[D];for(const q in H){const Q=H[q];for(const X in Q)u(Q[X].object),delete Q[X];delete H[q]}}delete i[U]}}function y(U){if(i[U.id]===void 0)return;const k=i[U.id];for(const D in k){const H=k[D];for(const q in H){const Q=H[q];for(const X in Q)u(Q[X].object),delete Q[X];delete H[q]}}delete i[U.id]}function g(U){for(const k in i){const D=i[k];for(const H in D){const q=D[H];if(q[U.id]===void 0)continue;const Q=q[U.id];for(const X in Q)u(Q[X].object),delete Q[X];delete q[U.id]}}}function E(U){for(const k in i){const D=i[k],H=U.isInstancedMesh===!0?U.id:0,q=D[H];if(q!==void 0){for(const Q in q){const X=q[Q];for(const ee in X)u(X[ee].object),delete X[ee];delete q[Q]}delete D[H],Object.keys(D).length===0&&delete i[k]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:f,enableAttribute:m,disableUnusedAttributes:S}}function ex(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let _=0;_<u;_++)h+=c[_];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Ei&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const E=g===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==On&&g!==Kn&&!E&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:x,maxTextureSize:f,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:w,samples:y}}function nx(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Vi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const _=d.length!==0||h||i!==0||s;return s=h,i=d.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,_){const x=d.clippingPlanes,f=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{const S=r?0:i,A=S*4;let b=p.clippingState||null;l.value=b,b=u(x,h,A,_);for(let w=0;w!==A;++w)b[w]=t[w];p.clippingState=b,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,_,x){const f=d!==null?d.length:0;let m=null;if(f!==0){if(m=l.value,x!==!0||m===null){const p=_+f*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,b=_;A!==f;++A,b+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,m}}const eh=256,ix=3,sx=20,xf=256,vf=16,rx=3,ax=new N,ox=new Ke;class jo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=ax}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,_=l.autoClearDepth,x=l.autoClearStencil,f=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(e.background=l.getClearColor(ox));const m=new Gu(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=_,l.autoClearStencil=x,e.background=f,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eh,iu(e))}_fromTexture(e,t){e.mapping===gs||e.mapping===Ws?this._setSize(e.image.length===0?eh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Qo(e,!1,!1),i=Math.log2(e)-ix;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lx(),this._integrationMaterial=cx());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vf);for(let a=0;a<=i;a++){const o=jo.lodToRoughness(a,i);if(a>i-rx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(xf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ux());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function lx(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xf}u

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
	`)}function cx(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vf}},`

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
	`)}function ux(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sx}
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
	`)}function dx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,_=!1){return h==null?null:_?a(h):r(h)}function r(h){if(h&&h.isTexture){const _=h.mapping;if(_===No||_===Uo)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const f=new Vu(x.height);return f.fromEquirectangularTexture(n,h),e.set(h,f),h.addEventListener("dispose",c),o(f.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const _=h.mapping,x=_===No||_===Uo,f=_===gs||_===Ws;if(x||f){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new jo(n)),m=x?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const S=h.image;return x&&S&&S.height>0||f&&S&&l(S)?(i===null&&(i=new jo(n)),m=x?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,_){return _===No?h.mapping=gs:_===Uo&&(h.mapping=Ws),h}function l(h){let _=0;const x=6;for(let f=0;f<x;f++)h[f]!==void 0&&_++;return _===x}function c(h){const _=h.target;_.removeEventListener("dispose",c);const x=e.get(_);x!==void 0&&(e.delete(_),x.dispose())}function u(h){const _=h.target;_.removeEventListener("dispose",u);const x=t.get(_);x!==void 0&&(t.delete(_),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function hx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&$i("WebGLRenderer: "+i+" extension not supported."),s}}}function fx(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);const f=r.get(x);f&&(e.remove(f),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,f){return s[f.id]!==void 0||(f.addEventListener("dispose",o),s[f.id]=new WeakRef(f),a.register(f,f.id,f),t.memory.geometries++),f}function u(x){const f=x.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function d(x){const f=x.index,m=x.attributes.position;let p=0;if(m===void 0)return;const S=f!==null?f.count:m.count-1,A=m.count>=65535?lf:of,b=new A(Math.ceil(S/3)*6,1),w=b.array;if(f!==null){const g=f.array;p=f.version;for(let E=0,L=0;E<S;E+=3){const C=g[E+0],U=g[E+1],k=g[E+2];w[L++]=C,w[L++]=U,w[L++]=U,w[L++]=k,w[L++]=k,w[L++]=C}}else{p=m.version;for(let g=0,E=0;g<S;g+=3){const L=g+0,C=g+1,U=g+2;w[E++]=L,w[E++]=C,w[E++]=C,w[E++]=U,w[E++]=U,w[E++]=L}}b.version=p;const y=r.get(x);y&&e.remove(y),r.set(x,b)}function h(x){const f=r.get(x);if(f){const m=x.index;m!==null&&f.version<m.version&&d(x)}else d(x);return r.get(x)}function _(){for(const x in s){const f=s[x].deref();f!==void 0&&l(f)}}return{get:c,update:u,getWireframeAttribute:h,dispose:_}}function px(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,_){_!==0&&(n.drawElementsInstanced(i,h,r,d*a,_),t.update(h,i,_))}function u(d,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,_);let f=0;for(let m=0;m<_;m++)f+=h[m];t.update(f,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function mx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gx(n,e,t){const i=new WeakMap,s=new Pt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let L=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;_===!0&&(A=1),x===!0&&(A=2),f===!0&&(A=3);let b=o.attributes.position.count*A,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const y=new Float32Array(b*w*4*d),g=new rf(y,b,w,d);g.type=Kn,g.needsUpdate=!0;const E=A*4;for(let C=0;C<d;C++){const U=m[C],k=p[C],D=S[C],H=b*w*4*C;for(let q=0;q<U.count;q++){const Q=q*E;_===!0&&(s.fromBufferAttribute(U,q),y[H+Q+0]=s.x,y[H+Q+1]=s.y,y[H+Q+2]=s.z,y[H+Q+3]=0),x===!0&&(s.fromBufferAttribute(k,q),y[H+Q+4]=s.x,y[H+Q+5]=s.y,y[H+Q+6]=s.z,y[H+Q+7]=0),f===!0&&(s.fromBufferAttribute(D,q),y[H+Q+8]=s.x,y[H+Q+9]=s.y,y[H+Q+10]=s.z,y[H+Q+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new Ne(b,w)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let f=0;f<c.length;f++)_+=c[f];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function _x(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const _=c.skeleton;r.get(_)!==u&&(_.update(),r.set(_,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const xx={[kh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Tu]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function vx(n,e,t,i,s,r){const a=new Ri(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Zn;u.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new zt([0,2,0,0,2,0],2));const d=new Jm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ve(u,d),_=new Hu(-1,1,1,-1,0,1);let x=null,f=null,m=!1,p,S=null,A=[],b=!1,w=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let E=0;E<A.length;E++){const L=A[E];L.setSize&&L.setSize(y,g)}},this.setEffects=function(y){A=y,b=A.length>0&&A[0].isRenderPass===!0;const g=a.width,E=a.height;A.length>0&&o===null&&(o=new Ri(g,E,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new Ri(g,E,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&A.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Lr(g,E),r===!0&&(c.format=qi,c.type=Pr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<A.length;C++){const U=A[C];U.setSize&&U.setSize(g,E),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===Ki&&A.length===0)return!1;if(S=g,g!==null){const E=g.width,L=g.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return b===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=Ki,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=p,m=!0;const g=performance.now(),E=(g-w)/1e3;w=g;let L=a,C=o;for(let U=0;U<A.length;U++){const k=A[U];k.enabled!==!1&&(k.render(y,C,L,E),k.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(x!==y.outputColorSpace||f!==y.toneMapping){x=y.outputColorSpace,f=y.toneMapping,d.defines={},it.getTransfer(x)===ut&&(d.defines.SRGB_TRANSFER="");const U=xx[f];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(S),y.render(h,_),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Mf=new sn,Sf=new Lr(1,1),yf=new uf(1),bf=new rf,Ef=new Am,Tf=new cf,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Vr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ul(n,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Ex(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;rh.set(i),n.uniformMatrix2fv(this.addr,!1,rh),Kt(t,i)}}function Tx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;sh.set(i),n.uniformMatrix3fv(this.addr,!1,sh),Kt(t,i)}}function wx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;ih.set(i),n.uniformMatrix4fv(this.addr,!1,ih),Kt(t,i)}}function Ax(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function Cx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function Px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Lx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function Ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function dl(n){return n.version===0&&(n.compareFunction=nf,n.needsUpdate=!0),n}function Ux(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=dl(Sf):r=Mf,t.setTexture2D(e||r,s)}function Fx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ef,s)}function Ox(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=dl(yf):r=Tf,t.setTextureCube(e||r,s)}function zx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bf,s)}function Bx(n){switch(n){case 5126:return Mx;case 35664:return Sx;case 35665:return yx;case 35666:return bx;case 35674:return Ex;case 35675:return Tx;case 35676:return wx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Ix;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return zx}}function kx(n,e){n.uniform1fv(this.addr,e)}function Hx(n,e){const t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function Gx(n,e){const t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function Vx(n,e){const t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function Wx(n,e){const t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xx(n,e){const t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qx(n,e){const t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yx(n,e){n.uniform1iv(this.addr,e)}function $x(n,e){n.uniform2iv(this.addr,e)}function Kx(n,e){n.uniform3iv(this.addr,e)}function Zx(n,e){n.uniform4iv(this.addr,e)}function Jx(n,e){n.uniform1uiv(this.addr,e)}function Qx(n,e){n.uniform2uiv(this.addr,e)}function jx(n,e){n.uniform3uiv(this.addr,e)}function ev(n,e){n.uniform4uiv(this.addr,e)}function tv(n,e,t){const i=this.cache,s=e.length,r=ul(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=dl(Sf):a=Mf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function nv(n,e,t){const i=this.cache,s=e.length,r=ul(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ef,r[a])}function iv(n,e,t){const i=this.cache,s=e.length,r=ul(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=dl(yf):a=Tf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function sv(n,e,t){const i=this.cache,s=e.length,r=ul(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bf,r[a])}function rv(n){switch(n){case 5126:return kx;case 35664:return Hx;case 35665:return Gx;case 35666:return Vx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return $x;case 35668:case 35672:return Kx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Qx;case 36295:return jx;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}class av{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bx(t.type)}}class ov{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rv(t.type)}}class lv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const jl=/(\w+)(\])?(\[|\.)?/g;function ah(n,e){n.seq.push(e),n.map[e.id]=e}function cv(n,e,t){const i=n.name,s=i.length;for(jl.lastIndex=0;;){const r=jl.exec(i),a=jl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ah(t,c===void 0?new av(o,n,e):new ov(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new lv(o),ah(t,d)),t=d}}}class Ho{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);cv(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function oh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const uv=37297;let dv=0;function hv(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const lh=new We;function fv(n){it._getMatrix(lh,it.workingColorSpace,n);const e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Jo:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ch(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hv(n.getShaderSource(e),o)}else return r}function pv(n,e){const t=fv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const mv={[kh]:"Linear",[Hh]:"Reinhard",[Gh]:"Cineon",[Tu]:"ACESFilmic",[Wh]:"AgX",[Xh]:"Neutral",[Vh]:"Custom"};function gv(n,e){const t=mv[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yo=new N;function _v(){it.getLuminanceCoefficients(yo);const n=yo.x.toFixed(4),e=yo.y.toFixed(4),t=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function vv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Mv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fa(n){return n!==""}function uh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(Sv,yv)}function yv(n,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ru(t)}const bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(n){return n.replace(bv,Ev)}function Ev(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Tv={[ga]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};function wv(n){return Tv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Av={[Ws]:"ENVMAP_MODE_REFRACTION"};function Rv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Av[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Cv={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[nm]:"ENVMAP_BLENDING_MIX",[im]:"ENVMAP_BLENDING_ADD"};function Pv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Cv[n.combine]||"ENVMAP_BLENDING_NONE"}function Lv(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=wv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Rv(t),d=Pv(t),h=xv(t),_=vv(r),x=s.createProgram();let f,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(fa).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(f=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ki?gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,pv("linearToOutputTexel",t.outputColorSpace),_v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=ru(a),a=uh(a,t),a=dh(a,t),o=ru(o),o=uh(o,t),o=dh(o,t),a=hh(a),o=hh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,f=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=p+f+a,A=p+m+o,b=oh(s,s.VERTEX_SHADER,S),w=oh(s,s.FRAGMENT_SHADER,A);s.attachShader(x,b),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(C){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(w)||"",H=U.trim(),q=k.trim(),Q=D.trim();let X=!0,ee=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,w);else{const Y=ch(s,b,"vertex"),te=ch(s,w,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+Y+`
`+te)}else H!==""?Ge("WebGLProgram: Program Info Log:",H):(q===""||Q==="")&&(ee=!1);ee&&(C.diagnostics={runnable:X,programLog:H,vertexShader:{log:q,prefix:f},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(b),s.deleteShader(w),g=new Ho(s,x),E=Mv(s,x)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,uv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}let Dv=0;class Iv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Nv(e),t.set(e,i)),i}}class Nv{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}}function Uv(n){return n===Xs||n===Yo||n===$o}function Fv(n,e,t,i,s,r){const a=new Nu,o=new Iv,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,E,L,C,U,k){const D=C.fog,H=U.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,X=e.get(g.envMap||q,Q),ee=h[g.type];let Y=i.precision;g.precision!==null&&(Y=i.getMaxPrecision(g.precision),Y!==g.precision&&Ge("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));const te=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Se=te!==void 0?te.length:0;let Ee=0;H.morphAttributes.position!==void 0&&(Ee=1),H.morphAttributes.normal!==void 0&&(Ee=2),H.morphAttributes.color!==void 0&&(Ee=3);let Qe,J,_e,we;if(ee){const me=Si[ee];Qe=me.vertexShader,J=me.fragmentShader}else{Qe=g.vertexShader,J=g.fragmentShader;const me=o.getVertexShaderStage(g),qe=o.getFragmentShaderStage(g);o.update(g,me,qe),_e=me.id,we=qe.id}const Ie=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Ve=U.isInstancedMesh===!0,Bt=U.isBatchedMesh===!0,Fe=!!g.map,ct=!!g.matcap,bt=!!X,et=bt&&X.isPMREMTexture===!0,jt=!!g.aoMap,Dt=!!g.lightMap,Hn=!!g.bumpMap&&g.wireframe===!1,Et=!!g.normalMap,jn=!!g.displacementMap,en=!!g.emissiveMap,Pn=!!g.metalnessMap,Gn=!!g.roughnessMap,Vn=g.anisotropy>0,I=g.clearcoat>0,Wn=g.diffuseRoughness>0,Tt=g.dispersion>0,wt=g.retroreflectivity>0,ce=g.iridescence>0,Wt=g.sheen>0,Oe=g.transmission>0,He=Vn&&!!g.anisotropyMap,T=I&&!!g.clearcoatMap,v=I&&!!g.clearcoatNormalMap,z=I&&!!g.clearcoatRoughnessMap,ne=Wn&&!!g.diffuseRoughnessMap,j=ce&&!!g.iridescenceMap,oe=ce&&!!g.iridescenceThicknessMap,ue=Wt&&!!g.sheenColorMap,K=Wt&&!!g.sheenRoughnessMap,Z=!!g.specularMap,le=!!g.specularColorMap,Te=!!g.specularIntensityMap,R=Oe&&!!g.transmissionMap,$=Oe&&!!g.thicknessMap,ie=!!g.gradientMap,re=!!g.alphaMap,fe=g.alphaTest>0,pe=!!g.alphaHash,ze=!!g.extensions;let se=Ki;g.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(se=n.toneMapping);const Xe=et?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Pe={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:Qe,fragmentShader:J,defines:g.defines,customVertexShaderID:_e,customFragmentShaderID:we,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:Bt,batchingColor:Bt&&U._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&U.instanceColor!==null,instancingMorph:Ve&&U.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Fe,matcap:ct,envMap:bt,envMapMode:bt&&X.mapping,envMapPMREM:et,envMapMaxLod:et?Xe.length-1:null,envMapSize:et?Xe[0].width:null,aoMap:jt,lightMap:Dt,bumpMap:Hn,normalMap:Et,displacementMap:jn,emissiveMap:en,normalMapObjectSpace:Et&&g.normalMapType===am,normalMapTangentSpace:Et&&g.normalMapType===Ko,packedNormalMap:Et&&g.normalMapType===Ko&&Uv(g.normalMap.format),metalnessMap:Pn,roughnessMap:Gn,anisotropy:Vn,anisotropyMap:He,clearcoat:I,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:Wn,diffuseRoughnessMap:ne,dispersion:Tt,retroreflection:wt,iridescence:ce,iridescenceMap:j,iridescenceThicknessMap:oe,sheen:Wt,sheenColorMap:ue,sheenRoughnessMap:K,specularMap:Z,specularColorMap:le,specularIntensityMap:Te,transmission:Oe,transmissionMap:R,thicknessMap:$,gradientMap:ie,opaque:g.transparent===!1&&g.blending===_a&&g.alphaToCoverage===!1,alphaMap:re,alphaTest:fe,alphaHash:pe,combine:g.combine,mapUv:Fe&&_(g.map.channel),aoMapUv:jt&&_(g.aoMap.channel),lightMapUv:Dt&&_(g.lightMap.channel),bumpMapUv:Hn&&_(g.bumpMap.channel),normalMapUv:Et&&_(g.normalMap.channel),displacementMapUv:jn&&_(g.displacementMap.channel),emissiveMapUv:en&&_(g.emissiveMap.channel),metalnessMapUv:Pn&&_(g.metalnessMap.channel),roughnessMapUv:Gn&&_(g.roughnessMap.channel),anisotropyMapUv:He&&_(g.anisotropyMap.channel),clearcoatMapUv:T&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&_(g.sheenRoughnessMap.channel),specularMapUv:Z&&_(g.specularMap.channel),specularColorMapUv:le&&_(g.specularColorMap.channel),specularIntensityMapUv:Te&&_(g.specularIntensityMap.channel),transmissionMapUv:R&&_(g.transmissionMap.channel),thicknessMapUv:$&&_(g.thicknessMap.channel),alphaMapUv:re&&_(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Et||Vn),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Fe||re),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&Et===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Fe&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===ut,decodeVideoTextureEmissive:en&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===dn,flipSided:g.side===bn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&g.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function f(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)E.push(L),E.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(E,g),p(E,g)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function p(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){const E=h[g.type];let L;if(E){const C=Si[E];L=$m.clone(C.uniforms)}else L=g.uniforms;return L}function A(g,E){let L=u.get(E);return L!==void 0?++L.usedTimes:(L=new Lv(n,E,g,s),c.push(L),u.set(E,L)),L}function b(g){if(--g.usedTimes===0){const E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:y}}function Ov(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ph(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function o(h,_,x,f,m,p){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:_,material:x,materialVariant:a(h),groupOrder:f,renderOrder:h.renderOrder,z:m,group:p},n[e]=S):(S.id=h.id,S.object=h,S.geometry=_,S.material=x,S.materialVariant=a(h),S.groupOrder=f,S.renderOrder=h.renderOrder,S.z=m,S.group=p),e++,S}function l(h,_,x,f,m,p,S){S.reversedDepth===!0&&(m=-m);const A=o(h,_,x,f,m,p);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):t.push(A)}function c(h,_,x,f,m,p){const S=o(h,_,x,f,m,p);x.transmission>0?i.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function u(h,_){t.length>1&&t.sort(h||zv),i.length>1&&i.sort(_||ph),s.length>1&&s.sort(_||ph)}function d(){for(let h=e,_=n.length;h<_;h++){const x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Bv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new mh,n.set(i,[a])):s>=r.length?(a=new mh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function kv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ke};break;case"SpotLight":t={position:new N,direction:new N,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Hv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Gv=0;function Vv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wv(n){const e=new kv,t=Hv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new yt,a=new yt;function o(c){let u=0,d=0,h=0,_=0,x=0,f=0,m=0,p=0,S=0,A=0,b=0,w=0,y=0,g=0,E=0,L=0;c.sort(Vv);for(let U=0,k=c.length;U<k;U++){const D=c[U],H=D.color,q=D.intensity,Q=D.distance;let X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xs?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=H.r*q,d+=H.g*q,h+=H.b*q;else if(D.isSunLight){const ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,te=t.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[x]=te,i.sunShadowMap[x]=X;const Se=Y.getViewportCount();for(let Ee=0;Ee<Se;Ee++)i.sunShadowMatrix[f+Ee]=Y.getMatrix(Ee),i.sunShadowCascade[f+Ee]=Y._cascadeData[Ee];f+=Se,x++}i.sun[_]=ee,_++}else if(D.isDirectionalLight){const ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,te=t.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=ee,m++}else if(D.isSpotLight){const ee=e.get(D);ee.position.setFromMatrixPosition(D.matrixWorld),ee.color.copy(H).multiplyScalar(q),ee.distance=Q,ee.coneCos=Math.cos(D.angle),ee.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ee.decay=D.decay,i.spot[S]=ee;const Y=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,Y.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[S]=Y.matrix,D.castShadow){const te=t.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.spotShadow[S]=te,i.spotShadowMap[S]=X,g++}S++}else if(D.isRectAreaLight){const ee=e.get(D);ee.color.copy(H).multiplyScalar(q),ee.halfWidth.set(D.width*.5,0,0),ee.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=ee,A++}else if(D.isPointLight){const ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),ee.distance=D.distance,ee.decay=D.decay,D.castShadow){const Y=D.shadow,te=t.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=D.shadow.matrix,y++}i.point[p]=ee,p++}else if(D.isHemisphereLight){const ee=e.get(D);ee.skyColor.copy(D.color).multiplyScalar(q),ee.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[b]=ee,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const C=i.hash;(C.sunLength!==_||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==S||C.rectAreaLength!==A||C.hemiLength!==b||C.numSunShadows!==x||C.numDirectionalShadows!==w||C.numPointShadows!==y||C.numSpotShadows!==g||C.numSpotMaps!==E)&&(i.sun.length=_,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=p,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=f,i.sunShadowCascade.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,C.sunLength=_,C.directionalLength=m,C.pointLength=p,C.spotLength=S,C.rectAreaLength=A,C.hemiLength=b,C.numSunShadows=x,C.numDirectionalShadows=w,C.numPointShadows=y,C.numSpotShadows=g,C.numSpotMaps=E,i.version=Gv++)}function l(c,u){let d=0,h=0,_=0,x=0,f=0,m=0;const p=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const b=c[S];if(b.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),d++}else if(b.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(b.isSpotLight){const w=i.spot[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),x++}else if(b.isRectAreaLight){const w=i.rectArea[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),f++}else if(b.isPointLight){const w=i.point[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),_++}else if(b.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function gh(n){const e=new Wv(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xv(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new gh(n),e.set(s,[o])):r>=a.length?(o=new gh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`,$v=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Kv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],_h=new yt,na=new N,ec=new N;function Zv(n,e,t){let i=new Ra;const s=new Ne,r=new Ne,a=new Pt,o=new Qm,l=new jm,c={},u=t.maxTextureSize,d={[Vs]:bn,[bn]:Vs,[dn]:dn},h=new qs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:qv,fragmentShader:Yv}),_=h.clone();_.defines.HORIZONTAL_PASS=1;const x=new Zn;x.setAttribute("position",new Ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const f=new ve(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let p=this.type;this.render=function(y,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Op&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);const L=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(yr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const D=p!==this.type;D&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=y.length;H<q;H++){const Q=y[H],X=Q.shadow;if(X===void 0){Ge("WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ee=X.getFrameExtents();s.multiply(ee),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,X.mapSize.y=r.y));const Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ha){if(Q.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ri(s.x,s.y,{format:Xs,type:Ii,minFilter:hn,magFilter:hn,generateMipmaps:!1}),X.map.texture.name=Q.name+".shadowMap",X.map.depthTexture=new Lr(s.x,s.y,Kn),X.map.depthTexture.name=Q.name+".shadowMapDepth",X.map.depthTexture.format=Ji,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gt,X.map.depthTexture.magFilter=gt}else Q.isPointLight?(X.map=new Vu(s.x),X.map.depthTexture=new uf(s.x,Di)):(X.map=new Ri(s.x,s.y),X.map.depthTexture=new Lr(s.x,s.y,Di)),X.map.depthTexture.name=Q.name+".shadowMap",X.map.depthTexture.format=Ji,this.type===ga?(X.map.depthTexture.compareFunction=Y?tf:ef,X.map.depthTexture.minFilter=hn,X.map.depthTexture.magFilter=hn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gt,X.map.depthTexture.magFilter=gt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const te=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Q.isPointLight!==!0&&X.updateMatrices(Q,E);const Se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let Ee=0;Ee<te;Ee++){const Qe=X.getCamera(Ee);if(Q.isPointLight){const J=X.camera,_e=X.matrix,we=Q.distance||J.far;we!==J.far&&(J.far=we,J.updateProjectionMatrix()),na.setFromMatrixPosition(Q.matrixWorld),J.position.copy(na),ec.copy(J.position),ec.add($v[Ee]),J.up.copy(Kv[Ee]),J.lookAt(ec),J.updateMatrixWorld(),_e.makeTranslation(-na.x,-na.y,-na.z),_h.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X._frustum.setFromProjectionMatrix(_h,J.coordinateSystem,J.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(X.map),n.clear());const J=X.getViewport(Ee);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(a)}i=X.getFrustum(Ee),b(g,E,Qe,Q,Se,this.type)}X.isPointLightShadow!==!0&&this.type===ha&&S(X,E),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,U)};function S(y,g){const E=e.update(f);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,_.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ri(s.x,s.y,{format:Xs,type:Ii}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,E,h,f,null),_.uniforms.shadow_pass.value=y.mapPass.texture,_.uniforms.resolution.value.set(y.map.width,y.map.height),_.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,E,_,f,null)}function A(y,g,E,L){let C=null;const U=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)C=U;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const k=C.uuid,D=g.uuid;let H=c[k];H===void 0&&(H={},c[k]=H);let q=H[D];q===void 0&&(q=C.clone(),H[D]=q,g.addEventListener("dispose",w)),C=q}if(C.visible=g.visible,C.wireframe=g.wireframe,L===ha?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const k=n.properties.get(C);k.light=E}return C}function b(y,g,E,L,C,U){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===ha)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const H=e.update(y),q=y.material;if(Array.isArray(q)){const Q=H.groups;for(let X=0,ee=Q.length;X<ee;X++){const Y=Q[X],te=q[Y.materialIndex];if(te&&te.visible){const Se=A(y,te,L,U);y.onBeforeShadow(n,y,g,E,H,Se,Y),n.renderBufferDirect(E,null,H,Se,y,Y),y.onAfterShadow(n,y,g,E,H,Se,Y)}}}else if(q.visible){const Q=A(y,q,L,U);y.onBeforeShadow(n,y,g,E,H,Q,null),n.renderBufferDirect(E,null,H,Q,y,null),y.onAfterShadow(n,y,g,E,H,Q,null)}}const D=y.children;for(let H=0,q=D.length;H<q;H++)b(D[H],g,E,L,C,U)}function w(y){y.target.removeEventListener("dispose",w);for(const E in c){const L=c[E],C=y.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Jv(n,e){function t(){let R=!1;const $=new Pt;let ie=null;const re=new Pt(0,0,0,0);return{setMask:function(fe){ie!==fe&&!R&&(n.colorMask(fe,fe,fe,fe),ie=fe)},setLocked:function(fe){R=fe},setClear:function(fe,pe,ze,se,Xe){Xe===!0&&(fe*=se,pe*=se,ze*=se),$.set(fe,pe,ze,se),re.equals($)===!1&&(n.clearColor(fe,pe,ze,se),re.copy($))},reset:function(){R=!1,ie=null,re.set(-1,0,0,0)}}}function i(){let R=!1,$=!1,ie=null,re=null,fe=null;return{setReversed:function(pe){if($!==pe){const ze=e.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),$=pe;const se=fe;fe=null,this.setClear(se)}},getReversed:function(){return $},setTest:function(pe){pe?xe(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(pe){ie!==pe&&!R&&(n.depthMask(pe),ie=pe)},setFunc:function(pe){if($&&(pe=_m[pe]),re!==pe){switch(pe){case xc:n.depthFunc(n.NEVER);break;case vc:n.depthFunc(n.ALWAYS);break;case Mc:n.depthFunc(n.LESS);break;case ba:n.depthFunc(n.LEQUAL);break;case Sc:n.depthFunc(n.EQUAL);break;case yc:n.depthFunc(n.GEQUAL);break;case bc:n.depthFunc(n.GREATER);break;case Ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=pe}},setLocked:function(pe){R=pe},setClear:function(pe){fe!==pe&&(fe=pe,$&&(pe=1-pe),n.clearDepth(pe))},reset:function(){R=!1,ie=null,re=null,fe=null,$=!1}}}function s(){let R=!1,$=null,ie=null,re=null,fe=null,pe=null,ze=null,se=null,Xe=null;return{setTest:function(Pe){R||(Pe?xe(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Pe){$!==Pe&&!R&&(n.stencilMask(Pe),$=Pe)},setFunc:function(Pe,me,qe){(ie!==Pe||re!==me||fe!==qe)&&(n.stencilFunc(Pe,me,qe),ie=Pe,re=me,fe=qe)},setOp:function(Pe,me,qe){(pe!==Pe||ze!==me||se!==qe)&&(n.stencilOp(Pe,me,qe),pe=Pe,ze=me,se=qe)},setLocked:function(Pe){R=Pe},setClear:function(Pe){Xe!==Pe&&(n.clearStencil(Pe),Xe=Pe)},reset:function(){R=!1,$=null,ie=null,re=null,fe=null,pe=null,ze=null,se=null,Xe=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},_=new WeakMap,x=[],f=null,m=!1,p=null,S=null,A=null,b=null,w=null,y=null,g=null,E=new Ke(0,0,0),L=0,C=!1,U=null,k=null,D=null,H=null,q=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ee=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ee>=2);let te=null,Se={};const Ee=n.getParameter(n.SCISSOR_BOX),Qe=n.getParameter(n.VIEWPORT),J=new Pt().fromArray(Ee),_e=new Pt().fromArray(Qe);function we(R,$,ie,re){const fe=new Uint8Array(4),pe=n.createTexture();n.bindTexture(R,pe),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<ie;ze++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D($+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return pe}const Ie={};Ie[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),a.setFunc(ba),Et(!1),jn(gd),xe(n.CULL_FACE),Dt(yr);function xe(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function Ve(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function Bt(R,$){return R===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===$&&h[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),h[n.DRAW_FRAMEBUFFER]=$,h[n.READ_FRAMEBUFFER]=$,!0):h[R]===$?!1:(n.bindFramebuffer(R,$),h[R]=$,!0)}function Fe(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),h[R]||null}function ct(R,$){let ie=x,re=!1;if(R){ie=_.get($),ie===void 0&&(ie=[],_.set($,ie));const fe=R.textures;if(ie.length!==fe.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,ze=fe.length;pe<ze;pe++)ie[pe]=n.COLOR_ATTACHMENT0+pe;ie.length=fe.length,re=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,re=!0);re&&n.drawBuffers(ie)}function bt(R){return f!==R?(n.useProgram(R),f=R,!0):!1}const et={[fr]:n.FUNC_ADD,[Bp]:n.FUNC_SUBTRACT,[kp]:n.FUNC_REVERSE_SUBTRACT};et[Hp]=n.MIN,et[Gp]=n.MAX;const jt={[Vp]:n.ZERO,[Wp]:n.ONE,[Xp]:n.SRC_COLOR,[zh]:n.SRC_ALPHA,[Jp]:n.SRC_ALPHA_SATURATE,[Kp]:n.DST_COLOR,[Yp]:n.DST_ALPHA,[qp]:n.ONE_MINUS_SRC_COLOR,[Bh]:n.ONE_MINUS_SRC_ALPHA,[Zp]:n.ONE_MINUS_DST_COLOR,[$p]:n.ONE_MINUS_DST_ALPHA,[Qp]:n.CONSTANT_COLOR,[jp]:n.ONE_MINUS_CONSTANT_COLOR,[em]:n.CONSTANT_ALPHA,[tm]:n.ONE_MINUS_CONSTANT_ALPHA};function Dt(R,$,ie,re,fe,pe,ze,se,Xe,Pe){if(R===yr){m===!0&&(Ve(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),R!==zp){if(R!==p||Pe!==C){if((S!==fr||w!==fr)&&(n.blendEquation(n.FUNC_ADD),S=fr,w=fr),Pe)switch(R){case _a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.ONE,n.ONE);break;case _d:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:at("WebGLState: Invalid blending: ",R);break}else switch(R){case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _d:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xd:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",R);break}A=null,b=null,y=null,g=null,E.set(0,0,0),L=0,p=R,C=Pe}return}fe=fe||$,pe=pe||ie,ze=ze||re,($!==S||fe!==w)&&(n.blendEquationSeparate(et[$],et[fe]),S=$,w=fe),(ie!==A||re!==b||pe!==y||ze!==g)&&(n.blendFuncSeparate(jt[ie],jt[re],jt[pe],jt[ze]),A=ie,b=re,y=pe,g=ze),(se.equals(E)===!1||Xe!==L)&&(n.blendColor(se.r,se.g,se.b,Xe),E.copy(se),L=Xe),p=R,C=!1}function Hn(R,$){R.side===dn?Ve(n.CULL_FACE):xe(n.CULL_FACE);let ie=R.side===bn;$&&(ie=!ie),Et(ie),R.blending===_a&&R.transparent===!1?Dt(yr):Dt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);const re=R.stencilWrite;o.setTest(re),re&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Pn(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(R){U!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),U=R)}function jn(R){R!==Up?(xe(n.CULL_FACE),R!==k&&(R===gd?n.cullFace(n.BACK):R===Fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),k=R}function en(R){R!==D&&(X&&n.lineWidth(R),D=R)}function Pn(R,$,ie){R?(xe(n.POLYGON_OFFSET_FILL),(H!==$||q!==ie)&&(H=$,q=ie,a.getReversed()&&($=-$,ie=-ie),n.polygonOffset($,ie))):Ve(n.POLYGON_OFFSET_FILL)}function Gn(R){R?xe(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function Vn(R){R===void 0&&(R=n.TEXTURE0+Q-1),te!==R&&(n.activeTexture(R),te=R)}function I(R,$,ie){ie===void 0&&(te===null?ie=n.TEXTURE0+Q-1:ie=te);let re=Se[ie];re===void 0&&(re={type:void 0,texture:void 0},Se[ie]=re),(re.type!==R||re.texture!==$)&&(te!==ie&&(n.activeTexture(ie),te=ie),n.bindTexture(R,$||Ie[R]),re.type=R,re.texture=$)}function Wn(){const R=Se[te];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(R){at("WebGLState:",R)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(R){at("WebGLState:",R)}}function ce(){try{n.texSubImage2D(...arguments)}catch(R){at("WebGLState:",R)}}function Wt(){try{n.texSubImage3D(...arguments)}catch(R){at("WebGLState:",R)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(R){at("WebGLState:",R)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(R){at("WebGLState:",R)}}function T(){try{n.texStorage2D(...arguments)}catch(R){at("WebGLState:",R)}}function v(){try{n.texStorage3D(...arguments)}catch(R){at("WebGLState:",R)}}function z(){try{n.texImage2D(...arguments)}catch(R){at("WebGLState:",R)}}function ne(){try{n.texImage3D(...arguments)}catch(R){at("WebGLState:",R)}}function j(R){return d[R]!==void 0?d[R]:n.getParameter(R)}function oe(R,$){d[R]!==$&&(n.pixelStorei(R,$),d[R]=$)}function ue(R){J.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function K(R){_e.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),_e.copy(R))}function Z(R,$){let ie=c.get($);ie===void 0&&(ie=new WeakMap,c.set($,ie));let re=ie.get(R);re===void 0&&(re=n.getUniformBlockIndex($,R.name),n.uniformBlockBinding($,re,re),ie.set(R,re))}function le(R,$,ie){const fe=c.get($).get(R);l[fe]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,ie),l[fe]=ie)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,Se={},h={},l={},_=new WeakMap,x=[],f=null,m=!1,p=null,S=null,A=null,b=null,w=null,y=null,g=null,E=new Ke(0,0,0),L=0,C=!1,U=null,k=null,D=null,H=null,q=null,J.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:Ve,bindFramebuffer:Bt,getBoundFramebuffer:Fe,drawBuffers:ct,useProgram:bt,setBlending:Dt,setMaterial:Hn,setFlipSided:Et,setCullFace:jn,setLineWidth:en,setPolygonOffset:Pn,setScissorTest:Gn,activeTexture:Vn,bindTexture:I,unbindTexture:Wn,compressedTexImage2D:Tt,compressedTexImage3D:wt,texImage2D:z,texImage3D:ne,pixelStorei:oe,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:le,texStorage2D:T,texStorage3D:v,texSubImage2D:ce,texSubImage3D:Wt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:He,scissor:ue,viewport:K,reset:Te}}function Qv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,d=new Set;let h;const _=new WeakMap,x=new Set,f=new FinalizationRegistry(T=>x.delete(T));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return m?new OffscreenCanvas(T,v):Aa("canvas")}function S(T,v,z){let ne=1;const j=He(T);if((j.width>z||j.height>z)&&(ne=z/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const oe=Math.floor(ne*j.width),ue=Math.floor(ne*j.height);h===void 0&&(h=p(oe,ue));const K=v?p(oe,ue):h;return K.width=oe,K.height=ue,K.getContext("2d").drawImage(T,0,0,oe,ue),Ge("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+oe+"x"+ue+")."),K}else return"data"in T&&Ge("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function A(T){return T.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(T,v,z,ne,j,oe=!1){if(T!==null){if(n[T]!==void 0)return n[T];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===n.RED&&(z===n.FLOAT&&(K=n.R32F),z===n.HALF_FLOAT&&(K=n.R16F),z===n.UNSIGNED_BYTE&&(K=n.R8),z===n.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),z===n.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),v===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.R8UI),z===n.UNSIGNED_SHORT&&(K=n.R16UI),z===n.UNSIGNED_INT&&(K=n.R32UI),z===n.BYTE&&(K=n.R8I),z===n.SHORT&&(K=n.R16I),z===n.INT&&(K=n.R32I)),v===n.RG&&(z===n.FLOAT&&(K=n.RG32F),z===n.HALF_FLOAT&&(K=n.RG16F),z===n.UNSIGNED_BYTE&&(K=n.RG8),z===n.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),z===n.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RG8UI),z===n.UNSIGNED_SHORT&&(K=n.RG16UI),z===n.UNSIGNED_INT&&(K=n.RG32UI),z===n.BYTE&&(K=n.RG8I),z===n.SHORT&&(K=n.RG16I),z===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),z===n.UNSIGNED_INT&&(K=n.RGB32UI),z===n.BYTE&&(K=n.RGB8I),z===n.SHORT&&(K=n.RGB16I),z===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),z===n.UNSIGNED_INT&&(K=n.RGBA32UI),z===n.BYTE&&(K=n.RGBA8I),z===n.SHORT&&(K=n.RGBA16I),z===n.INT&&(K=n.RGBA32I)),v===n.RGB&&(z===n.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),z===n.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),v===n.RGBA){const Z=oe?Jo:it.getTransfer(j);z===n.FLOAT&&(K=n.RGBA32F),z===n.HALF_FLOAT&&(K=n.RGBA16F),z===n.UNSIGNED_BYTE&&(K=Z===ut?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),z===n.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(T,v){let z;return T?v===null||v===Di||v===Pr?z=n.DEPTH24_STENCIL8:v===Kn?z=n.DEPTH32F_STENCIL8:v===Ta&&(z=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Di||v===Pr?z=n.DEPTH_COMPONENT24:v===Kn?z=n.DEPTH_COMPONENT32F:v===Ta&&(z=n.DEPTH_COMPONENT16),z}function E(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==gt&&T.minFilter!==hn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function L(T){const v=new WeakRef(T);i.get(T).__ref=v,x.add(v),f.register(T,v,v)}function C(T){const v=i.get(T).__ref;v!==void 0&&(x.delete(v),f.unregister(v))}function U(T){D(T.target)}function k(T){H(T.target)}function D(T){T.removeEventListener("dispose",U),C(T),Q(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function H(T){T.removeEventListener("dispose",k),C(T),ee(T)}function q(){for(const T of x){const v=T.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):D(v))}x.clear(),d.clear()}function Q(T){const v=i.get(T);if(v.__webglInit===void 0)return;const z=T.source,ne=_.get(z);if(ne){const j=ne[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&X(T),Object.keys(ne).length===0&&_.delete(z)}i.remove(T)}function X(T){const v=i.get(T);n.deleteTexture(v.__webglTexture);const z=T.source,ne=_.get(z);delete ne[v.__cacheKey],a.memory.textures--}function ee(T){const v=i.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();const z=T.depthTexture;if(z&&z.renderTarget===T&&D(z),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let oe=0;oe<v.__webglFramebuffer[j].length;oe++)n.deleteFramebuffer(v.__webglFramebuffer[j][oe]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const ne=T.textures;for(let j=0,oe=ne.length;j<oe;j++){const ue=i.get(ne[j]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(ne[j])}i.remove(T)}let Y=0;function te(){Y=0}function Se(){return Y}function Ee(T){Y=T}function Qe(){const T=Y;return T>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,T}function J(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function _e(T,v){const z=i.get(T);if(T.isVideoTexture&&Wt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){const ne=T.image;if(ne===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(z,T,v);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+v)}function we(T,v){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Dt(z,T,v);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+v)}function Ie(T,v){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Dt(z,T,v);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+v)}function xe(T,v){const z=i.get(T);if(T.version>0&&z.__version!==T.version){Hn(z,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+v)}const Ve={[Ea]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[Tc]:n.MIRRORED_REPEAT},Bt={[gt]:n.NEAREST,[wl]:n.NEAREST_MIPMAP_NEAREST,[vd]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[sm]:n.LINEAR_MIPMAP_NEAREST,[Cr]:n.LINEAR_MIPMAP_LINEAR},Fe={[lm]:n.NEVER,[nf]:n.ALWAYS,[cm]:n.LESS,[ef]:n.LEQUAL,[um]:n.EQUAL,[tf]:n.GEQUAL,[dm]:n.GREATER,[hm]:n.NOTEQUAL};function ct(T,v){let z=v.magFilter,ne=v.minFilter;if(v.type===Kn&&v.format!==Ji&&v.format!==qi&&e.has("OES_texture_float_linear")===!1&&((z!==gt||ne!==gt&&ne!==wl)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=gt,ne=ne!==gt&&ne!==hn&&v.mipmaps.length>0?wl:gt),n.texParameteri(T,n.TEXTURE_WRAP_S,Ve[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Ve[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Ve[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Bt[z]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Bt[ne]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===gt||v.minFilter!==vd&&v.minFilter!==Cr||v.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function bt(T,v){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",U),L(v));const ne=v.source;let j=_.get(ne);j===void 0&&(j={},_.set(ne,j));const oe=J(v);if(oe!==T.__cacheKey){j[oe]===void 0&&(j[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[oe].usedTimes++;const ue=j[T.__cacheKey];ue!==void 0&&(j[T.__cacheKey].usedTimes--,ue.usedTimes===0&&X(v)),T.__cacheKey=oe,T.__webglTexture=j[oe].texture}return z}function et(T,v,z){return Math.floor(Math.floor(T/z)/v)}function jt(T,v,z,ne){const oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,z,ne,v.data);else{oe.sort((Te,R)=>Te.start-R.start);let ue=0;for(let Te=1;Te<oe.length;Te++){const R=oe[ue],$=oe[Te],ie=R.start+R.count,re=et($.start,v.width,4),fe=et(R.start,v.width,4);$.start<=ie+1&&re===fe&&et($.start+$.count-1,v.width,4)===re?R.count=Math.max(R.count,$.start+$.count-R.start):(++ue,oe[ue]=$)}oe.length=ue+1;const K=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Te=0,R=oe.length;Te<R;Te++){const $=oe[Te],ie=Math.floor($.start/4),re=Math.ceil($.count/4),fe=ie%v.width,pe=Math.floor(ie/v.width),ze=re,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(n.TEXTURE_2D,0,fe,pe,ze,se,z,ne,v.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Dt(T,v,z){let ne=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=n.TEXTURE_3D);const j=bt(T,v),oe=v.source;t.bindTexture(ne,T.__webglTexture,n.TEXTURE0+z);const ue=i.get(oe);if(oe.version!==ue.__version||j===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const se=it.getPrimaries(it.workingColorSpace),Xe=v.colorSpace===Yi?null:it.getPrimaries(v.colorSpace),Pe=v.colorSpace===Yi||se===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=S(v.image,!1,s.maxTextureSize);Z=Oe(v,Z);const le=r.convert(v.format,v.colorSpace),Te=r.convert(v.type);let R=y(v.internalFormat,le,Te,v.normalized,v.colorSpace,v.isVideoTexture);ct(ne,v);let $;const ie=v.mipmaps,re=v.isVideoTexture!==!0,fe=ue.__version===void 0||j===!0,pe=oe.dataReady,ze=E(v,Z);if(v.isDepthTexture)R=g(v.format===qi,v.type),fe&&(re?t.texStorage2D(n.TEXTURE_2D,1,R,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,R,Z.width,Z.height,0,le,Te,null));else if(v.isDataTexture)if(ie.length>0){re&&fe&&t.texStorage2D(n.TEXTURE_2D,ze,R,ie[0].width,ie[0].height);for(let se=0,Xe=ie.length;se<Xe;se++)$=ie[se],re?pe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,$.width,$.height,le,Te,$.data):t.texImage2D(n.TEXTURE_2D,se,R,$.width,$.height,0,le,Te,$.data);v.generateMipmaps=!1}else re?(fe&&t.texStorage2D(n.TEXTURE_2D,ze,R,Z.width,Z.height),pe&&jt(v,Z,le,Te)):t.texImage2D(n.TEXTURE_2D,0,R,Z.width,Z.height,0,le,Te,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,R,ie[0].width,ie[0].height,Z.depth);for(let se=0,Xe=ie.length;se<Xe;se++)if($=ie[se],v.format!==Ei)if(le!==null)if(re){if(pe)if(v.layerUpdates.size>0){const Pe=Zd($.width,$.height,v.format,v.type);for(const me of v.layerUpdates){const qe=$.data.subarray(me*Pe/$.data.BYTES_PER_ELEMENT,(me+1)*Pe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,me,$.width,$.height,1,le,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,Z.depth,le,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,R,$.width,$.height,Z.depth,0,$.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,Z.depth,le,Te,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,R,$.width,$.height,Z.depth,0,le,Te,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&fe&&t.texStorage2D(n.TEXTURE_2D,ze,R,ie[0].width,ie[0].height);for(let se=0,Xe=ie.length;se<Xe;se++)$=ie[se],v.format!==Ei?le!==null?re?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,$.width,$.height,le,$.data):t.compressedTexImage2D(n.TEXTURE_2D,se,R,$.width,$.height,0,$.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?pe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,$.width,$.height,le,Te,$.data):t.texImage2D(n.TEXTURE_2D,se,R,$.width,$.height,0,le,Te,$.data)}else if(v.isDataArrayTexture)if(re){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,R,Z.width,Z.height,Z.depth),pe)if(v.layerUpdates.size>0){const se=Zd(Z.width,Z.height,v.format,v.type);for(const Xe of v.layerUpdates){const Pe=Z.data.subarray(Xe*se/Z.data.BYTES_PER_ELEMENT,(Xe+1)*se/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,Z.width,Z.height,1,le,Te,Pe)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,Te,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,R,Z.width,Z.height,Z.depth,0,le,Te,Z.data);else if(v.isData3DTexture)re?(fe&&t.texStorage3D(n.TEXTURE_3D,ze,R,Z.width,Z.height,Z.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,Te,Z.data)):t.texImage3D(n.TEXTURE_3D,0,R,Z.width,Z.height,Z.depth,0,le,Te,Z.data);else if(v.isFramebufferTexture){if(fe)if(re)t.texStorage2D(n.TEXTURE_2D,ze,R,Z.width,Z.height);else{let se=Z.width,Xe=Z.height;for(let Pe=0;Pe<ze;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,R,se,Xe,0,le,Te,null),se>>=1,Xe>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==se){se.appendChild(Z),d.add(v),se.onpaint=qe=>{const kt=qe.changedElements;for(const ei of d)kt.includes(ei.image)&&(ei.needsUpdate=!0)},se.requestPaint();return}let Xe;try{Xe=se.getElementImageDefaultSize(Z)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;se.requestPaint();return}const Pe=Math.ceil(Xe.width),me=Math.ceil(Xe.height);if(Pe===0||me===0)return;(fe||T.__width!==Pe||T.__height!==me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pe,me,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Pe,T.__height=me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Pe,height:me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(re&&fe){const se=He(ie[0]);t.texStorage2D(n.TEXTURE_2D,ze,R,se.width,se.height)}for(let se=0,Xe=ie.length;se<Xe;se++)$=ie[se],re?pe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,le,Te,$):t.texImage2D(n.TEXTURE_2D,se,R,le,Te,$);v.generateMipmaps=!1}else if(re){if(fe){const se=He(Z);t.texStorage2D(n.TEXTURE_2D,ze,R,se.width,se.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Te,Z)}else t.texImage2D(n.TEXTURE_2D,0,R,le,Te,Z);A(v)&&v.mipmapsAutoUpdate===!0&&b(ne),ue.__version=oe.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Hn(T,v,z){if(v.image.length!==6)return;const ne=bt(T,v),j=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);const oe=i.get(j);if(j.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+z);const ue=it.getPrimaries(it.workingColorSpace),K=v.colorSpace===Yi?null:it.getPrimaries(v.colorSpace),Z=v.colorSpace===Yi||ue===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const le=v.isCompressedTexture||v.image[0].isCompressedTexture,Te=v.image[0]&&v.image[0].isDataTexture,R=[];for(let me=0;me<6;me++)!le&&!Te?R[me]=S(v.image[me],!0,s.maxCubemapSize):R[me]=Te?v.image[me].image:v.image[me],R[me]=Oe(v,R[me]);const $=R[0],ie=r.convert(v.format,v.colorSpace),re=r.convert(v.type);let fe=y(v.internalFormat,ie,re,v.normalized,v.colorSpace);const pe=v.isVideoTexture!==!0,ze=oe.__version===void 0||ne===!0,se=j.dataReady;let Xe=E(v,$);ct(n.TEXTURE_CUBE_MAP,v);let Pe;if(v.isDepthTexture){if(fe=g(v.format===qi,v.type),ze)if(pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,$.width,$.height);else for(let me=0;me<6;me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,$.width,$.height,0,ie,re,null)}else if(le){pe&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,fe,$.width,$.height);for(let me=0;me<6;me++){Pe=R[me].mipmaps;for(let qe=0;qe<Pe.length;qe++){const kt=Pe[qe];v.format!==Ei?ie!==null?pe?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,kt.width,kt.height,ie,kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,fe,kt.width,kt.height,0,kt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,kt.width,kt.height,ie,re,kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,fe,kt.width,kt.height,0,ie,re,kt.data)}}}else{if(Pe=v.mipmaps,pe&&ze){Pe.length>0&&Xe++;const me=He(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,fe,me.width,me.height)}for(let me=0;me<6;me++)if(Te){pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,R[me].width,R[me].height,ie,re,R[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,R[me].width,R[me].height,0,ie,re,R[me].data);for(let qe=0;qe<Pe.length;qe++){const ei=Pe[qe].image[me].image;pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,ei.width,ei.height,ie,re,ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,fe,ei.width,ei.height,0,ie,re,ei.data)}}else{pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ie,re,R[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,ie,re,R[me]);for(let qe=0;qe<Pe.length;qe++){const kt=Pe[qe];pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,ie,re,kt.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,fe,ie,re,kt.image[me])}}}A(v)&&v.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),oe.__version=j.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Et(T,v,z,ne,j,oe){const ue=r.convert(z.format,z.colorSpace),K=r.convert(z.type),Z=y(z.internalFormat,ue,K,z.normalized,z.colorSpace),le=i.get(v),Te=i.get(z);if(Te.__renderTarget=v,!le.__hasExternalTextures){const R=Math.max(1,v.width>>oe),$=Math.max(1,v.height>>oe);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,oe,Z,R,$,v.depth,0,ue,K,null):t.texImage2D(j,oe,Z,R,$,0,ue,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ce(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,j,Te.__webglTexture,0,wt(v)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,j,Te.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function jn(T,v,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){const ne=v.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,oe=g(v.stencilBuffer,j),ue=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(v),oe,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(v),oe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,oe,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,T)}else{const ne=v.textures;for(let j=0;j<ne.length;j++){const oe=ne[j],ue=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),Z=y(oe.internalFormat,ue,K,oe.normalized,oe.colorSpace);ce(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(v),Z,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(v),Z,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Z,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function en(T,v,z){const ne=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(v.depthTexture);j.__renderTarget=v;const oe=ne?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||oe.width!==v.width||oe.height!==v.height)&&(oe.width=v.width,oe.height=v.height,v.depthTexture.needsUpdate=!0),ne?xe(v.depthTexture,0):_e(v.depthTexture,0);const ue=j.__webglTexture,K=wt(v),Z=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,le=v.depthTexture.format===qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ji)ce(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Z,ue,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,Z,ue,0);else if(v.depthTexture.format===qi)ce(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Z,ue,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,Z,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(T){const v=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const ne=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=ne}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let ne=0;ne<6;ne++)en(v.__webglFramebuffer[ne],T,ne);else T.texture.mipmaps.length>0?en(v.__webglFramebuffer[0],T,0):en(v.__webglFramebuffer,T,0);else if(z){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=n.createRenderbuffer(),jn(v.__webglDepthbuffer[ne],T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),jn(v.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Gn(T,v,z){const ne=i.get(T);v!==void 0&&Et(ne.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Pn(T)}function Vn(T){const v=T.texture,z=i.get(T),ne=i.get(v);T.addEventListener("dispose",k),L(T);const j=T.textures,oe=T.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=v.version,a.memory.textures++),oe){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let Z=0;Z<v.mipmaps.length;Z++)z.__webglFramebuffer[K][Z]=n.createFramebuffer()}else z.__webglFramebuffer[K]=n.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)z.__webglFramebuffer[K]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ue)for(let K=0,Z=j.length;K<Z;K++){const le=i.get(j[K]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&ce(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){const Z=j[K];z.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[K]);const le=r.convert(Z.format,Z.colorSpace),Te=r.convert(Z.type),R=y(Z.internalFormat,le,Te,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),$=wt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,R,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,z.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),jn(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),ct(n.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Et(z.__webglFramebuffer[K][Z],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Et(z.__webglFramebuffer[K],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(v)?b(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let K=0,Z=j.length;K<Z;K++){const le=j[K],Te=i.get(le);let R=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,Te.__webglTexture),ct(R,le),Et(z.__webglFramebuffer,T,le,n.COLOR_ATTACHMENT0+K,R,0),A(le)&&b(R)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ne.__webglTexture),ct(K,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Et(z.__webglFramebuffer[Z],T,v,n.COLOR_ATTACHMENT0,K,Z);else Et(z.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,K,0);A(v)?b(K):v.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Pn(T)}function I(T){const v=T.textures;for(let z=0,ne=v.length;z<ne;z++){const j=v[z];if(A(j)&&j.mipmapsAutoUpdate===!0){const oe=w(T),ue=i.get(j).__webglTexture;t.bindTexture(oe,ue),b(oe),t.unbindTexture()}}}const Wn=[];function Tt(T){if(T.samples>0){if(ce(T)===!1){const v=T.textures,z=T.width,ne=T.height;let j=n.COLOR_BUFFER_BIT;const oe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(T),K=v.length>1;if(K)for(let le=0;le<v.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<v.length;le++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);const Te=i.get(v[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,z,ne,0,0,z,ne,j,n.NEAREST),l===!0&&(Wn.length=0,Wn.push(n.COLOR_ATTACHMENT0+le),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Wn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let le=0;le<v.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);const Te=i.get(v[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function wt(T){return Math.min(s.maxSamples,T.samples)}function ce(T){const v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Wt(T){const v=a.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function Oe(T,v){const z=T.colorSpace,ne=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Zo&&z!==Yi&&(it.getTransfer(z)===ut?(ne!==Ei||j!==On)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",z)),v}function He(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=te,this.getTextureUnits=Se,this.setTextureUnits=Ee,this.setTexture2D=_e,this.setTexture2DArray=we,this.setTexture3D=Ie,this.setTextureCube=xe,this.rebindTextures=Gn,this.setupRenderTarget=Vn,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ce,this.dispose=q}function jv(n,e){function t(i,s=Yi){let r;const a=it.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Au)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return n.BYTE;if(i===$h)return n.SHORT;if(i===Ta)return n.UNSIGNED_SHORT;if(i===wu)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===Jh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===Ei)return n.RGBA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===jh)return n.RED;if(i===Cu)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===Pu)return n.RG_INTEGER;if(i===Lu)return n.RGBA_INTEGER;if(i===Fo||i===Oo||i===zo||i===Bo)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Ac||i===Rc||i===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Lc||i===Dc||i===Ic||i===Nc||i===Yo||i===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pc||i===Lc)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ic)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yo)return r.COMPRESSED_RG11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===Oc||i===zc||i===Bc||i===kc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===$c||i===Kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$c)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Jc||i===Qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zc)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===eu||i===$o||i===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`;class n1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new df(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new qs({vertexShader:e1,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new Yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i1 extends ys{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,_=null,x=null;const f=typeof XRWebGLBinding<"u",m=new n1,p={},S=t.getContextAttributes();let A=null,b=null;const w=[],y=[],g=new Ne;let E=null,L=null;const C=new oi;C.viewport=new Pt;const U=new oi;U.viewport=new Pt;const k=[C,U],D=new c0;let H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _e=w[J];return _e===void 0&&(_e=new Fl,w[J]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(J){let _e=w[J];return _e===void 0&&(_e=new Fl,w[J]=_e),_e.getGripSpace()},this.getHand=function(J){let _e=w[J];return _e===void 0&&(_e=new Fl,w[J]=_e),_e.getHandSpace()};function Q(J){const _e=y.indexOf(J.inputSource);if(_e===-1)return;const we=w[_e];we!==void 0&&(we.update(J.inputSource,J.frame,c||a),we.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ee);for(let J=0;J<w.length;J++){const _e=y[J];_e!==null&&(y[J]=null,w[J].disconnect(_e))}H=null,q=null,m.reset();for(const J in p)delete p[J];if(e.setRenderTarget(A),_=null,h=null,d=null,s=null,b=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),L!==null){const J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return d===null&&f&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ie=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=S.stencil?qi:Ji,Ie=S.stencil?Pr:Di);const Ve={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ve),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Ri(h.textureWidth,h.textureHeight,{format:Ei,type:On,depthTexture:new Lr(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const we={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),b=new Ri(_.framebufferWidth,_.framebufferHeight,{format:Ei,type:On,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(J){for(let _e=0;_e<J.removed.length;_e++){const we=J.removed[_e],Ie=y.indexOf(we);Ie>=0&&(y[Ie]=null,w[Ie].disconnect(we))}for(let _e=0;_e<J.added.length;_e++){const we=J.added[_e];let Ie=y.indexOf(we);if(Ie===-1){for(let Ve=0;Ve<w.length;Ve++)if(Ve>=y.length){y.push(we),Ie=Ve;break}else if(y[Ve]===null){y[Ve]=we,Ie=Ve;break}if(Ie===-1)break}const xe=w[Ie];xe&&xe.connect(we)}}function Y(J,_e){_e===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_e.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let _e=J.near,we=J.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(we=m.depthFar)),D.near=U.near=C.near=_e,D.far=U.far=C.far=we,(H!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,q=D.far),D.layers.mask=J.layers.mask|6,C.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const Ie=J.parent,xe=D.cameras;Y(D,Ie);for(let Ve=0;Ve<xe.length;Ve++)Y(xe[Ve],Ie);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),te(J,D,Ie)};function te(J,_e,we){we===null?J.matrix.copy(_e.matrixWorld):(J.matrix.copy(we.matrixWorld),J.matrix.invert(),J.matrix.multiply(_e.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_e.projectionMatrix),J.projectionMatrixInverse.copy(_e.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=nu*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let Se=null;function Ee(J,_e){if(u=_e.getViewerPose(c||a),x=_e,u!==null){const we=u.views;_!==null&&(e.setRenderTargetFramebuffer(b,_.framebuffer),e.setRenderTarget(b));let Ie=!1;we.length!==D.cameras.length&&(D.cameras.length=0,Ie=!0);for(let Fe=0;Fe<we.length;Fe++){const ct=we[Fe];let bt=null;if(_!==null)bt=_.getViewport(ct);else{const jt=d.getViewSubImage(h,ct);bt=jt.viewport,Fe===0&&(e.setRenderTargetTextures(b,jt.colorTexture,jt.depthStencilTexture),e.setRenderTarget(b))}let et=k[Fe];et===void 0&&(et=new oi,et.layers.enable(Fe),et.viewport=new Pt,k[Fe]=et),et.matrix.fromArray(ct.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ct.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(bt.x,bt.y,bt.width,bt.height),Fe===0&&(D.matrix.copy(et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ie===!0&&D.cameras.push(et)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){d=i.getBinding();const Fe=d.getDepthInformation(we[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(xe&&xe.includes("camera-access")&&f){e.state.unbindTexture(),d=i.getBinding();for(let Fe=0;Fe<we.length;Fe++){const ct=we[Fe].camera;if(ct){let bt=p[ct];bt||(bt=new df,p[ct]=bt);const et=d.getCameraImage(ct);bt.sourceTexture=et}}}}for(let we=0;we<w.length;we++){const Ie=y[we],xe=w[we];Ie!==null&&xe!==void 0&&xe.update(Ie,_e,c||a)}Se&&Se(J,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),x=null}const Qe=new mf;Qe.setAnimationLoop(Ee),this.setAnimationLoop=function(J){Se=J},this.dispose=function(){}}}const s1=new yt,wf=new We;wf.set(-1,0,0,0,1,0,0,0,1);function r1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,hf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,A,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&_(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),f(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),A=S.envMap,b=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function _(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function f(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function a1(n,e,t,i){let s={},r={};function a(S,A){const b=A.program;i.uniformBlockBinding(S,b,s[S.id])}function o(S,A){let b=s[S.id];b===void 0&&(x(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",m));const w=A.program;i.updateUBOMapping(S,w);const y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){const A=n.createBuffer(),b=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){const A=s[S.id],b=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,g=b.length;y<g;y++){const E=b[y];if(Array.isArray(E))for(let L=0,C=E.length;L<C;L++)u(E[L],y,L,w);else u(E,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,A,b,w){if(h(S,A,b,w)===!0){const y=S.__offset,g=S.value;if(Array.isArray(g)){let E=0;for(let L=0;L<g.length;L++){const C=g[L],U=f(C,!0);d(C,S.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,S.__data)}}function d(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function h(S,A,b,w){const y=S.value,g=A+"_"+b;if(Array.isArray(y)){w[g]===void 0&&(w[g]=[]);const E=w[g];let L=!1;for(let C=0;C<y.length;C++)_(y[C],E,C)===!0&&(L=!0);return L}return _(y,w,g)}function _(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{const w=A[b];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function x(S){const A=S.uniforms;let b=0;const w=16;for(let g=0,E=A.length;g<E;g++){const L=Array.isArray(A[g])?A[g]:[A[g]];for(let C=0,U=L.length;C<U;C++){const k=L[C],D=Array.isArray(k.value)?k.value:[k.value],H=Array.isArray(A[g])||Array.isArray(k.value);let q=b;for(let X=0,ee=D.length;X<ee;X++){const Y=D[X],te=f(Y,H),Se=b%w,Ee=Se%te.boundary,Qe=Se+Ee;b+=Ee,Qe!==0&&w-Qe<te.storage&&(b+=w-Qe),X===0&&(q=b),b+=te.storage}const Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((b-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}const y=b%w;return y>0&&(b+=w-y),S.__size=b,S.__cache={},this}function f(S,A){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){const A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}const o1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _i=null;function l1(){return _i===null&&(_i=new Wm(o1,16,16,Xs,Ii),_i.name="DFG_LUT",_i.minFilter=hn,_i.magFilter=hn,_i.wrapS=li,_i.wrapT=li,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}class c1{constructor(e={}){const{canvas:t=mm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:_=On}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const f=_,m=new Set([Lu,Pu,Cu]),p=new Set([On,Di,Ta,Pr,Au,Ru]),S=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,y=null;const g=[],E=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,k=null,D=null,H=null,q=null;this._outputColorSpace=An;let Q=0,X=0,ee=null,Y=-1,te=null;const Se=new Pt,Ee=new Pt;let Qe=null;const J=new Ke(0);let _e=0,we=t.width,Ie=t.height,xe=1,Ve=null,Bt=null;const Fe=new Pt(0,0,we,Ie),ct=new Pt(0,0,we,Ie);let bt=!1;const et=new Ra,jt=new zu;let Dt=!1,Hn=!1;const Et=new yt,jn=new N,en=new Pt,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gn=!1;function Vn(){return ee===null?xe:1}let I=i;function Wn(M,P){return t.getContext(M,P)}let Tt,wt,ce,Wt,Oe,He,T,v,z,ne,j,oe,ue,K,Z,le,Te,R,$,ie,re,fe,pe;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bu}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",me,!1),I===null){const P="webgl2";if(I=Wn(P,M),I===null)throw Wn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(M){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),at("WebGLRenderer: "+M.message),M}function ze(){Tt=new hx(I),Tt.init(),re=new jv(I,Tt),wt=new tx(I,Tt,e,re),ce=new Jv(I,Tt),wt.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),D=I.createFramebuffer(),H=I.createFramebuffer(),q=I.createFramebuffer(),Wt=new mx(I),Oe=new Ov,He=new Qv(I,Tt,ce,Oe,wt,re,Wt),T=new dx(C),v=new f0(I),fe=new j_(I,v),z=new fx(I,v,Wt,fe),ne=new _x(I,z,v,fe,Wt),R=new gx(I,wt,He),Z=new nx(Oe),j=new Fv(C,T,Tt,wt,fe,Z),oe=new r1(C,Oe),ue=new Bv,K=new Xv(Tt),Te=new Q_(C,T,ce,ne,x,l),le=new Zv(C,ne,wt),pe=new a1(I,Wt,wt,ce),$=new ex(I,Tt,Wt),ie=new px(I,Tt,Wt),Wt.programs=j.programs,C.capabilities=wt,C.extensions=Tt,C.properties=Oe,C.renderLists=ue,C.shadowMap=le,C.state=ce,C.info=Wt}f!==On&&(L=new vx(f,t.width,t.height,o,s,r));const se=new i1(C,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=Tt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Tt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(M){M===void 0||M===xe||(xe=M,this.setSize(we,Ie,!1))},this.getSize=function(M){return M.set(we,Ie)},this.setSize=function(M,P,V=!0){if(se.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}we=M,Ie=P,t.width=Math.floor(M*xe),t.height=Math.floor(P*xe),V===!0&&(t.style.width=M+"px",t.style.height=P+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(we*xe,Ie*xe).floor()},this.setDrawingBufferSize=function(M,P,V){we=M,Ie=P,xe=V,t.width=Math.floor(M*V),t.height=Math.floor(P*V),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(f===On){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Se)},this.getViewport=function(M){return M.copy(Fe)},this.setViewport=function(M,P,V,B){M.isVector4?Fe.set(M.x,M.y,M.z,M.w):Fe.set(M,P,V,B),ce.viewport(Se.copy(Fe).multiplyScalar(Vn()).round())},this.getScissor=function(M){return M.copy(ct)},this.setScissor=function(M,P,V,B){M.isVector4?ct.set(M.x,M.y,M.z,M.w):ct.set(M,P,V,B),ce.scissor(Ee.copy(ct).multiplyScalar(Vn()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(M){ce.setScissorTest(bt=M)},this.setOpaqueSort=function(M){Ve=M},this.setTransparentSort=function(M){Bt=M},this.getClearColor=function(M){return M.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,V=!0){let B=0;if(M){let G=!1;if(ee!==null){const de=ee.texture.format;G=m.has(de)}if(G){const de=ee.texture.type,Ae=p.has(de),he=Te.getClearColor(),Me=Te.getClearAlpha(),De=he.r,Be=he.g,tt=he.b;Ae?(S[0]=De,S[1]=Be,S[2]=tt,S[3]=Me,I.clearBufferuiv(I.COLOR,0,S)):(A[0]=De,A[1]=Be,A[2]=tt,A[3]=Me,I.clearBufferiv(I.COLOR,0,A))}else B|=I.COLOR_BUFFER_BIT}P&&(B|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L!==null&&L.dispose(),Te.dispose(),ue.dispose(),K.dispose(),He.dispose(),Oe.dispose(),T.dispose(),ne.dispose(),z.dispose(),fe.dispose(),pe.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",ad),se.removeEventListener("sessionend",od),Es.stop()};function Xe(M){M.preventDefault(),yd("WebGLRenderer: Context Lost."),U=!0}function Pe(){yd("WebGLRenderer: Context Restored."),U=!1;const M=Wt.autoReset,P=le.enabled,V=le.autoUpdate,B=le.needsUpdate,G=le.type;ze(),Wt.autoReset=M,le.enabled=P,le.autoUpdate=V,le.needsUpdate=B,le.type=G}function me(M){at("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function qe(M){const P=M.target;P.removeEventListener("dispose",qe),kt(P)}function kt(M){ei(M),Oe.remove(M)}function ei(M){const P=Oe.get(M).programs;P!==void 0&&(P.forEach(function(V){j.releaseProgram(V)}),(M.isShaderMaterial||M.isNodeMaterial)&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,V,B,G,de){P===null&&(P=Pn);const Ae=G.isMesh&&G.matrixWorld.determinantAffine()<0,he=xp(M,P,V,B,G);ce.setMaterial(B,Ae);let Me=V.index,De=1;if(B.wireframe===!0){if(Me=z.getWireframeAttribute(V),Me===void 0)return;De=2}const Be=V.drawRange,tt=V.attributes.position;let Ce=Be.start*De,Ze=(Be.start+Be.count)*De;de!==null&&(Ce=Math.max(Ce,de.start*De),Ze=Math.min(Ze,(de.start+de.count)*De)),Me!==null?(Ce=Math.max(Ce,0),Ze=Math.min(Ze,Me.count)):tt!=null&&(Ce=Math.max(Ce,0),Ze=Math.min(Ze,tt.count));const It=Ze-Ce;if(It<0||It===1/0)return;fe.setup(G,B,he,V,Me);let mt,ht=$;if(Me!==null&&(mt=v.get(Me),ht=ie,ht.setIndex(mt)),G.isMesh)B.wireframe===!0?(ce.setLineWidth(B.wireframeLinewidth*Vn()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(G.isLine){let on=B.linewidth;on===void 0&&(on=1),ce.setLineWidth(on*Vn()),G.isLineSegments?ht.setMode(I.LINES):G.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else G.isPoints?ht.setMode(I.POINTS):G.isSprite&&ht.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const on=G._multiDrawStarts,Re=G._multiDrawCounts,gn=G._multiDrawCount,ot=Me?v.get(Me).bytesPerElement:1,Ts=Oe.get(B).currentProgram.getUniforms();for(let ln=0;ln<gn;ln++)Ts.setValue(I,"_gl_DrawID",ln),ht.render(on[ln]/ot,Re[ln])}else if(G.isInstancedMesh)ht.renderInstances(Ce,It,G.count);else if(V.isInstancedBufferGeometry){const on=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Re=Math.min(V.instanceCount,on);ht.renderInstances(Ce,It,Re)}else ht.render(Ce,It)};function rd(M,P,V,B){k!==null&&M.isNodeMaterial&&k.setObject(B,M),Dt===!0&&Z.setState(M,V,!1),M.transparent===!0&&M.side===dn&&M.forceSinglePass===!1?(M.side=bn,M.needsUpdate=!0,Jr(M,P,B),M.side=Vs,M.needsUpdate=!0,Jr(M,P,B),M.side=dn):Jr(M,P,B)}this.compile=function(M,P,V=null){V===null&&(V=M),k!==null&&k.renderStart(M,P,V),y=K.get(V),y.init(P),E.push(y),V.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),M!==V&&M.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights(),k!==null&&k.updateLights(y.state.lightsArray),Hn=this.localClippingEnabled,Dt=Z.init(this.clippingPlanes,Hn),Dt===!0&&Z.setGlobalState(this.clippingPlanes,P),k!==null&&le.render(y.state.shadowsArray,V,P);const B=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const de=G.material;if(de)if(Array.isArray(de))for(let Ae=0;Ae<de.length;Ae++){const he=de[Ae];rd(he,V,P,G),B.add(he)}else rd(de,V,P,G),B.add(de)}),y=E.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(M,P,V=null){const B=this.compile(M,P,V);return new Promise(G=>{function de(){if(B.forEach(function(Ae){const Me=Oe.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&B.delete(Ae)}),B.size===0){G(M);return}setTimeout(de,10)}Tt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let El=null;function gp(M){El&&El(M)}function ad(){Es.stop()}function od(){Es.start()}const Es=new mf;Es.setAnimationLoop(gp),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(M){El=M,se.setAnimationLoop(M),M===null?Es.stop():Es.start()},se.addEventListener("sessionstart",ad),se.addEventListener("sessionend",od),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(M,P);const V=se.enabled===!0&&se.isPresenting===!0,B=L!==null&&(ee===null||V)&&L.begin(C,ee);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(P),P=se.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,P,ee),y=K.get(M,E.length),y.init(P),y.state.textureUnits=He.getTextureUnits(),E.push(y),Et.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?jt.setFromArrayCamera(P):et.setFromProjectionMatrix(Et,ci,P.reversedDepth),Hn=this.localClippingEnabled,Dt=Z.init(this.clippingPlanes,Hn),w=ue.get(M,g.length),w.init(),g.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&Tl(Ae,P,-1/0,C.sortObjects)}Tl(M,P,0,C.sortObjects),w.finish(),k!==null&&k.updateLights(y.state.lightsArray),C.sortObjects===!0&&w.sort(Ve,Bt),Gn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Gn&&Te.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&Z.beginShadows();const G=y.state.shadowsArray;if(le.render(G,M,P),Dt===!0&&Z.endShadows(),(B&&L.hasRenderPass())===!1){const Ae=w.opaque,he=w.transmissive;if(y.setupLights(),P.isArrayCamera){const Me=P.cameras;if(he.length>0)for(let De=0,Be=Me.length;De<Be;De++){const tt=Me[De];cd(Ae,he,M,tt)}Gn&&Te.render(M);for(let De=0,Be=Me.length;De<Be;De++){const tt=Me[De];ld(w,M,tt,tt.viewport)}}else he.length>0&&cd(Ae,he,M,P),Gn&&Te.render(M),ld(w,M,P)}ee!==null&&X===0&&(He.updateMultisampleRenderTarget(ee),He.updateRenderTargetMipmap(ee)),B&&L.end(C),M.isScene===!0&&M.onAfterRender(C,M,P),fe.resetDefaultState(),Y=-1,te=null,E.pop(),E.length>0?(y=E[E.length-1],He.setTextureUnits(y.state.textureUnits),Dt===!0&&Z.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,k!==null&&k.renderEnd()};function Tl(M,P,V,B){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)y.pushLight(M),M.castShadow&&y.pushShadow(M);else if(M.isSprite){const Ae=P.isArrayCamera?jt:et;if(!M.frustumCulled||M.intersectsFrustum(Ae)){B&&en.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Et);const he=ne.update(M),Me=M.material;Me.visible&&w.push(M,he,Me,V,en.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){const Ae=P.isArrayCamera?jt:et;if(!M.frustumCulled||M.intersectsFrustum(Ae)){const he=ne.update(M),Me=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),en.copy(M.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),en.copy(he.boundingSphere.center)),en.applyMatrix4(M.matrixWorld).applyMatrix4(Et)),Array.isArray(Me)){const De=he.groups;for(let Be=0,tt=De.length;Be<tt;Be++){const Ce=De[Be],Ze=Me[Ce.materialIndex];Ze&&Ze.visible&&w.push(M,he,Ze,V,en.z,Ce,P)}}else Me.visible&&w.push(M,he,Me,V,en.z,null,P)}}}const de=M.children;for(let Ae=0,he=de.length;Ae<he;Ae++)Tl(de[Ae],P,V,B)}function ld(M,P,V,B){const{opaque:G,transmissive:de,transparent:Ae}=M;y.setupLightsView(V),Dt===!0&&Z.setGlobalState(C.clippingPlanes,V),B&&ce.viewport(Se.copy(B)),G.length>0&&Ka(G,P,V),de.length>0&&Ka(de,P,V),Ae.length>0&&Ka(Ae,P,V),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function cd(M,P,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[B.id]===void 0){const Ce=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[B.id]=new Ri(1,1,{generateMipmaps:!0,type:Ce?Ii:On,minFilter:Cr,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const de=y.state.transmissionRenderTarget[B.id],Ae=B.viewport||Se;de.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);const he=C.getRenderTarget(),Me=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(de),C.getClearColor(J),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),Gn&&Te.render(V);const Be=C.toneMapping;C.toneMapping=Ki;const tt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),y.setupLightsView(B),Dt===!0&&Z.setGlobalState(C.clippingPlanes,B),Ka(M,V,B),He.updateMultisampleRenderTarget(de),He.updateRenderTargetMipmap(de),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Ze=0,It=P.length;Ze<It;Ze++){const mt=P[Ze],{object:ht,geometry:on,material:Re,group:gn}=mt;if(Re.side===dn&&ht.layers.test(B.layers)){const ot=Re.side;Re.side=bn,Re.needsUpdate=!0,ud(ht,V,B,on,Re,gn),Re.side=ot,Re.needsUpdate=!0,Ce=!0}}Ce===!0&&(He.updateMultisampleRenderTarget(de),He.updateRenderTargetMipmap(de))}C.setRenderTarget(he,Me,De),C.setClearColor(J,_e),tt!==void 0&&(B.viewport=tt),C.toneMapping=Be}function Ka(M,P,V){const B=P.isScene===!0?P.overrideMaterial:null;for(let G=0,de=M.length;G<de;G++){const Ae=M[G],{object:he,geometry:Me,group:De}=Ae;let Be=Ae.material;Be.allowOverride===!0&&B!==null&&(Be=B),he.layers.test(V.layers)&&ud(he,P,V,Me,Be,De)}}function ud(M,P,V,B,G,de){k!==null&&G.isNodeMaterial&&k.setObject(M,G),M.onBeforeRender(C,P,V,B,G,de),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(C,P,V,B,M,de),G.transparent===!0&&G.side===dn&&G.forceSinglePass===!1?(G.side=bn,G.needsUpdate=!0,C.renderBufferDirect(V,P,B,G,M,de),G.side=Vs,G.needsUpdate=!0,C.renderBufferDirect(V,P,B,G,M,de),G.side=dn):C.renderBufferDirect(V,P,B,G,M,de),M.onAfterRender(C,P,V,B,G,de)}function dd(M){let P=0;for(const V of M)V.texture!==null&&P++;return P}function Jr(M,P,V){P.isScene!==!0&&(P=Pn);const B=Oe.get(M),G=y.state.lights,de=y.state.shadowsArray,Ae=G.state.version,he=j.getParameters(M,G.state,de,P,V,y.state.lightProbeGridArray),Me=j.getProgramCacheKey(he);let De=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;const Be=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=T.get(M.envMap||B.environment,Be),B.envMapRotation=B.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",qe),De=new Map,B.programs=De,B.programVariants=new Map);let tt=De.get(Me);if(tt!==void 0){if(B.currentProgram===tt&&B.lightsStateVersion===Ae)return fd(M,he),tt}else he.uniforms=j.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,V,he),M.onBeforeCompile(he,C),tt=j.acquireProgram(he,Me),De.set(Me,tt),B.uniforms=he.uniforms;const Ce=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ce.clippingPlanes=Z.uniform),fd(M,he),B.needsLights=Mp(M),B.lightsStateVersion=Ae,B.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.sunLights.value=G.state.sun,Ce.sunLightShadows.value=G.state.sunShadow,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.sunShadowMatrix.value=G.state.sunShadowMatrix,Ce.sunShadowCascade.value=G.state.sunShadowCascade,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=dd(y.state.lightProbeGridArray),B.currentProgram=tt,B.uniformsList=null,tt}function _p(M,P,V,B,G){const de=Oe.get(M),Ae=de.currentProgram.id+","+B+","+G;let he=de.programVariants.get(Ae);return he===void 0?(he=Jr(M,P,V),de.programVariants.set(Ae,he)):(de.currentProgram=he,de.uniformsList=null,de.outputColorSpace=B,de.toneMapping=G),he}function hd(M){if(M.uniformsList===null){const P=M.currentProgram.getUniforms();M.uniformsList=Ho.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function fd(M,P){const V=Oe.get(M);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function xp(M,P,V,B,G){P.isScene!==!0&&(P=Pn),He.resetTextureUnits();const de=P.fog,Ae=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,he=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:it.workingColorSpace,Me=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,De=T.get(B.envMap||Ae,Me),Be=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,tt=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!V.morphAttributes.position,Ze=!!V.morphAttributes.normal,It=!!V.morphAttributes.color;let mt=Ki;B.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(mt=C.toneMapping);const ht=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,on=ht!==void 0?ht.length:0,Re=Oe.get(B),gn=y.state.lights;if(Dt===!0&&(Hn===!0||M!==te)){const vt=M===te&&B.id===Y;Z.setState(B,M,vt)}let ot=!1,Ts=!1;B.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==gn.state.version||G.isBatchedMesh&&Re.batching===!1||!G.isBatchedMesh&&Re.batching===!0||G.isBatchedMesh&&Re.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Re.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Re.instancing===!1||!G.isInstancedMesh&&Re.instancing===!0||G.isSkinnedMesh&&Re.skinning===!1||!G.isSkinnedMesh&&Re.skinning===!0||G.isInstancedMesh&&Re.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Re.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Re.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Re.instancingMorph===!1&&G.morphTexture!==null||Re.envMap!==De||B.fog===!0&&Re.fog!==de||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Z.numPlanes||Re.numIntersection!==Z.numIntersection)||Re.vertexAlphas!==Be||Re.vertexTangents!==tt||Re.morphTargets!==Ce||Re.morphNormals!==Ze||Re.morphColors!==It||Re.morphTargetsCount!==on||Re.numLightProbeGrids!==dd(y.state.lightProbeGridArray)?ot=!0:(Re.outputColorSpace!==he||Re.toneMapping!==mt)&&(Ts=!0):(ot=!0,Re.__version=B.version);let ln=Re.currentProgram;(ot===!0||Ts===!0)&&(ln=Ts===!0?_p(B,P,G,he,mt):Jr(B,P,G),k&&B.isNodeMaterial&&k.onUpdateProgram(B,ln,Re));let Za=!1,ss=!1,ws=!1;const st=ln.getUniforms(),Zt=Re.uniforms;if(ce.useProgram(ln.program)&&(Za=!0,ss=!0,ws=!0),B.id!==Y&&(Y=B.id,ss=!0),Za||te!==M){ce.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),st.setValue(I,"projectionMatrix",M.projectionMatrix),st.setValue(I,"viewMatrix",M.matrixWorldInverse);const Xt=st.map.cameraPosition;Xt!==void 0&&Xt.setValue(I,jn.setFromMatrixPosition(M.matrixWorld)),wt.logarithmicDepthBuffer&&st.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&st.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),te!==M&&(te=M,ss=!0,ws=!0)}if(Re.needsLights&&(gn.state.sunShadowMap.length>0&&st.setValue(I,"sunShadowMap",gn.state.sunShadowMap,He),gn.state.directionalShadowMap.length>0&&st.setValue(I,"directionalShadowMap",gn.state.directionalShadowMap,He),gn.state.spotShadowMap.length>0&&st.setValue(I,"spotShadowMap",gn.state.spotShadowMap,He),gn.state.pointShadowMap.length>0&&st.setValue(I,"pointShadowMap",gn.state.pointShadowMap,He)),G.isSkinnedMesh){st.setOptional(I,G,"bindMatrix"),st.setOptional(I,G,"bindMatrixInverse");const vt=G.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),st.setValue(I,"boneTexture",vt.boneTexture,He))}G.isBatchedMesh&&(st.setOptional(I,G,"batchingTexture"),st.setValue(I,"batchingTexture",G._matricesTexture,He),st.setOptional(I,G,"batchingIdTexture"),st.setValue(I,"batchingIdTexture",G._indirectTexture,He),st.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&st.setValue(I,"batchingColorTexture",G._colorsTexture,He));const ti=V.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&R.update(G,V,ln),(ss||Re.receiveShadow!==G.receiveShadow)&&(Re.receiveShadow=G.receiveShadow,st.setValue(I,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(Zt.envMapIntensity.value=P.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=l1()),ss){if(st.setValue(I,"toneMappingExposure",C.toneMappingExposure),Re.needsLights&&vp(Zt,ws),de&&B.fog===!0&&oe.refreshFogUniforms(Zt,de),oe.refreshMaterialUniforms(Zt,B,xe,Ie,y.state.transmissionRenderTarget[M.id]),Re.needsLights&&Re.numLightProbeGrids>0){const vt=b;let Xt=0;for(const pi of y.state.lightProbeGridArray)pi.texture!==null&&(vt.textures[Xt]=pi.texture,vt.min[Xt]=pi.boundingBox.min,vt.max[Xt]=pi.boundingBox.max,vt.resolution[Xt]=pi.resolution,vt.intensity[Xt]=pi.intensity,Xt++);for(const pi in vt)vt[pi].length=Xt;Zt.probesSH.value=vt.textures,Zt.probesMin.value=vt.min,Zt.probesMax.value=vt.max,Zt.probesResolution.value=vt.resolution,Zt.probesIntensity.value=vt.intensity}Ho.upload(I,hd(Re),Zt,He)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ho.upload(I,hd(Re),Zt,He),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&st.setValue(I,"center",G.center),st.setValue(I,"modelViewMatrix",G.modelViewMatrix),st.setValue(I,"normalMatrix",G.normalMatrix),st.setValue(I,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){const vt=B.uniformsGroups;for(let Xt=0,pi=vt.length;Xt<pi;Xt++){const md=vt[Xt];pe.update(md,ln),pe.bind(md,ln)}}return ln}function vp(M,P){M.ambientLightColor.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Mp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(M,P,V){const B=Oe.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Oe.get(M.texture).__webglTexture=P,Oe.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){const V=Oe.get(M);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,V=0){ee=M,Q=P,X=V;let B=null,G=!1,de=!1;if(M){const he=Oe.get(M);if(he.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(I.FRAMEBUFFER,he.__webglFramebuffer),Se.copy(M.viewport),Ee.copy(M.scissor),Qe=M.scissorTest,ce.viewport(Se),ce.scissor(Ee),ce.setScissorTest(Qe),Y=-1;return}else if(he.__webglFramebuffer===void 0)He.setupRenderTarget(M);else if(he.__hasExternalTextures)He.rebindTextures(M,Oe.get(M.texture).__webglTexture,Oe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Be=M.depthTexture;if(he.__boundDepthTexture!==Be){if(Be!==null&&Oe.has(Be)&&(M.width!==Be.image.width||M.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(M)}}const Me=M.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(de=!0);const De=Oe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[P])?B=De[P][V]:B=De[P],G=!0):M.samples>0&&He.useMultisampledRTT(M)===!1?B=Oe.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?B=De[V]:B=De,Se.copy(M.viewport),Ee.copy(M.scissor),Qe=M.scissorTest}else Se.copy(Fe).multiplyScalar(xe).round(),Ee.copy(ct).multiplyScalar(xe).round(),Qe=bt;if(V!==0&&(B=D),ce.bindFramebuffer(I.FRAMEBUFFER,B)&&ce.drawBuffers(M,B),ce.viewport(Se),ce.scissor(Ee),ce.setScissorTest(Qe),G){const he=Oe.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,he.__webglTexture,V)}else if(de){const he=P;for(let Me=0;Me<M.textures.length;Me++){const De=Oe.get(M.textures[Me]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Me,De.__webglTexture,V,he)}}else if(M!==null&&V!==0){const he=Oe.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,he.__webglTexture,V)}Y=-1};function pd(M){const P=Oe.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=wt.textureFormatReadable(M.format),P.__typeReadable=wt.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,V,B,G,de,Ae,he=0){if(!(M&&M.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me){const De=ce.getBoundFramebuffer(I.READ_FRAMEBUFFER);ce.bindFramebuffer(I.READ_FRAMEBUFFER,Me);try{const Be=M.textures[he],tt=Be.format,Ce=Be.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+he);const Ze=pd(Be);if(Ze.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-B&&V>=0&&V<=M.height-G&&I.readPixels(P,V,B,G,re.convert(tt),re.convert(Ce),de)}finally{ce.bindFramebuffer(I.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,P,V,B,G,de,Ae,he=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me)if(P>=0&&P<=M.width-B&&V>=0&&V<=M.height-G){const De=ce.getBoundFramebuffer(I.READ_FRAMEBUFFER);ce.bindFramebuffer(I.READ_FRAMEBUFFER,Me);const Be=M.textures[he],tt=Be.format,Ce=Be.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+he);const Ze=pd(Be);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,de.byteLength,I.STREAM_READ),I.readPixels(P,V,B,G,re.convert(tt),re.convert(Ce),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(I.READ_FRAMEBUFFER,De);const mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await gm(I,mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,de),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(It),I.deleteSync(mt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,V=0){const B=Math.pow(2,-V),G=Math.floor(M.image.width*B),de=Math.floor(M.image.height*B),Ae=P!==null?P.x:0,he=P!==null?P.y:0;He.setTexture2D(M,0),ce.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,Ae,he,G,de),ce.unbindTexture()},this.copyTextureToTexture=function(M,P,V=null,B=null,G=0,de=0){let Ae,he,Me,De,Be,tt,Ce,Ze,It;const mt=M.isCompressedTexture?M.mipmaps[de]:M.image;if(V!==null)Ae=V.max.x-V.min.x,he=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,De=V.min.x,Be=V.min.y,tt=V.isBox3?V.min.z:0;else{const st=Math.pow(2,-G);Ae=Math.floor(M.width*st),he=Math.floor(M.height*st),M.isDataArrayTexture?Me=mt.depth:M.isData3DTexture?Me=Math.floor(mt.depth*st):Me=1,De=0,Be=0,tt=0}B!==null?(Ce=B.x,Ze=B.y,It=B.z):(Ce=0,Ze=0,It=0);const ht=re.convert(P.format),on=re.convert(P.type);let Re;P.isData3DTexture?(He.setTexture3D(P,0),Re=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(He.setTexture2DArray(P,0),Re=I.TEXTURE_2D_ARRAY):(He.setTexture2D(P,0),Re=I.TEXTURE_2D),ce.activeTexture(I.TEXTURE0),ce.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),ce.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ce.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);const gn=ce.getParameter(I.UNPACK_ROW_LENGTH),ot=ce.getParameter(I.UNPACK_IMAGE_HEIGHT),Ts=ce.getParameter(I.UNPACK_SKIP_PIXELS),ln=ce.getParameter(I.UNPACK_SKIP_ROWS),Za=ce.getParameter(I.UNPACK_SKIP_IMAGES);ce.pixelStorei(I.UNPACK_ROW_LENGTH,mt.width),ce.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt.height),ce.pixelStorei(I.UNPACK_SKIP_PIXELS,De),ce.pixelStorei(I.UNPACK_SKIP_ROWS,Be),ce.pixelStorei(I.UNPACK_SKIP_IMAGES,tt);const ss=M.isDataArrayTexture||M.isData3DTexture,ws=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){const st=Oe.get(M),Zt=Oe.get(P),ti=Oe.get(st.__renderTarget),vt=Oe.get(Zt.__renderTarget);ce.bindFramebuffer(I.READ_FRAMEBUFFER,ti.__webglFramebuffer),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Xt=0;Xt<Me;Xt++)ss&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.get(M).__webglTexture,G,tt+Xt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.get(P).__webglTexture,de,It+Xt)),I.blitFramebuffer(De,Be,De+Ae,Be+he,Ce,Ze,Ce+Ae,Ze+he,I.DEPTH_BUFFER_BIT,I.NEAREST);ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Oe.has(M)){const st=Oe.get(M),Zt=Oe.get(P);ce.bindFramebuffer(I.READ_FRAMEBUFFER,H),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,q);for(let ti=0;ti<Me;ti++)ss?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,st.__webglTexture,G,tt+ti):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,st.__webglTexture,G),ws?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Zt.__webglTexture,de,It+ti):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Zt.__webglTexture,de),G!==0?I.blitFramebuffer(De,Be,De+Ae,Be+he,Ce,Ze,Ce+Ae,Ze+he,I.COLOR_BUFFER_BIT,I.NEAREST):ws?I.copyTexSubImage3D(Re,de,Ce,Ze,It+ti,De,Be,Ae,he):I.copyTexSubImage2D(Re,de,Ce,Ze,De,Be,Ae,he);ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ws?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Re,de,Ce,Ze,It,Ae,he,Me,ht,on,mt.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(Re,de,Ce,Ze,It,mt.width,mt.height,Me,ht,mt.data):I.texSubImage3D(Re,de,Ce,Ze,It,Ae,he,Me,ht,on,mt):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,de,Ce,Ze,Ae,he,ht,on,mt.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,de,Ce,Ze,mt.width,mt.height,ht,mt.data):I.texSubImage2D(I.TEXTURE_2D,de,Ce,Ze,Ae,he,ht,on,mt);ce.pixelStorei(I.UNPACK_ROW_LENGTH,gn),ce.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ot),ce.pixelStorei(I.UNPACK_SKIP_PIXELS,Ts),ce.pixelStorei(I.UNPACK_SKIP_ROWS,ln),ce.pixelStorei(I.UNPACK_SKIP_IMAGES,Za),de===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&I.generateMipmap(Re),ce.unbindTexture()},this.initRenderTarget=function(M){Oe.get(M).__webglFramebuffer===void 0&&He.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?He.setTextureCube(M,0):M.isData3DTexture?He.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?He.setTexture2DArray(M,0):He.setTexture2D(M,0),ce.unbindTexture()},this.resetState=function(){Q=0,X=0,ee=null,ce.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const xh={type:"change"},Wu={type:"start"},Af={type:"end"},bo=new Ou,vh=new Vi,u1=Math.cos(70*Sm.DEG2RAD),qt=new N,Tn=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tc=1e-6;class d1 extends d0{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Sr.ROTATE,MIDDLE:Sr.DOLLY,RIGHT:Sr.PAN},this.touches={ONE:gr.ROTATE,TWO:gr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new _s,this._lastTargetPosition=new N,this._quat=new _s().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kd,this._sphericalDelta=new Kd,this._scale=1,this._panOffset=new N,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new N,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f1.bind(this),this._onPointerDown=h1.bind(this),this._onPointerUp=p1.bind(this),this._onContextMenu=S1.bind(this),this._onMouseWheel=_1.bind(this),this._onKeyDown=x1.bind(this),this._onTouchStart=v1.bind(this),this._onTouchMove=M1.bind(this),this._onMouseDown=m1.bind(this),this._onMouseMove=g1.bind(this),this._interceptControlDown=y1.bind(this),this._interceptControlUp=b1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(xh),this.update(),this.state=lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;qt.copy(t).sub(this.target),qt.applyQuaternion(this._quat),this._spherical.setFromVector3(qt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(qt.setFromSpherical(this._spherical),qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=qt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(bo.origin.copy(this.object.position),bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bo.direction))<u1?this.object.lookAt(this.target):(vh.setFromNormalAndCoplanarPoint(this.object.up,this.target),bo.intersectPlane(vh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>tc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tc||this._lastTargetPosition.distanceToSquared(this.target)>tc?(this.dispatchEvent(xh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qt.setFromMatrixColumn(t,0),qt.multiplyScalar(-e),this._panOffset.add(qt)}_panUp(e,t){this.screenSpacePanning===!0?qt.setFromMatrixColumn(t,1):(qt.setFromMatrixColumn(t,0),qt.crossVectors(this.object.up,qt)),qt.multiplyScalar(e),this._panOffset.add(qt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;qt.copy(s).sub(this.target);let r=qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function h1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function f1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function p1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Af),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function m1(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Sr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=lt.DOLLY;break;case Sr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}break;case Sr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Wu)}function g1(n){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _1(n){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(n.preventDefault(),this.dispatchEvent(Wu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Af))}function x1(n){this.enabled!==!1&&this._handleKeyDown(n)}function v1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case gr.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(n),this.state=lt.TOUCH_ROTATE;break;case gr.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(n),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case gr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=lt.TOUCH_DOLLY_PAN;break;case gr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Wu)}function M1(n){switch(this._trackPointer(n),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=lt.NONE}}function S1(n){this.enabled!==!1&&n.preventDefault()}function y1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function b1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function E1(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Zn;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0,_=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in d.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,u),c+=x}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const _=n[h].index;for(let x=0;x<_.count;++x)d.push(_.getX(x)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Mh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const _=[];for(let f=0;f<a[u].length;++f)_.push(a[u][f][h]);const x=Mh(_);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}}return l}function Mh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?Kn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Ci(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,_=u.count;h<_;h++)for(let x=0;x<t;x++){const f=u.getComponent(h,x);o.setComponent(h+d,x,f)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const T1=new Float64Array(1);new Int32Array(T1.buffer);function Rn(n,e,t=1337){let i=n*374761393+e*668265263+t*1442695041|0;return i=(i^i>>>13)*1274126177,((i^i>>>16)>>>0)/4294967295}function rn(n,e=1,t=1,i=!0,s=!1){const r=new qm(n);return r.magFilter=s?hn:gt,r.minFilter=s?hn:gt,r.generateMipmaps=!1,r.wrapS=e===1&&t===1&&s?li:Ea,r.wrapT=e===1&&t===1&&s?li:Ea,r.repeat.set(e,t),r.colorSpace=i?An:Yi,r.needsUpdate=!0,r}function an(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return i.imageSmoothingEnabled=!1,[t,i]}function w1(n){return[n>>16&255,n>>8&255,n&255]}function Lt(n){return Math.max(0,Math.min(255,Math.round(n)))}function A1(n=3,e=3){const[i,s]=an(64,64),[r,a]=an(64,64),[o,l]=an(64,64),c=s.createImageData(64,64),u=a.createImageData(64,64),d=l.createImageData(64,64);for(let h=0;h<64;h+=1)for(let _=0;_<64;_+=1){const x=(h*64+_)*4,f=_%32,m=h%32,p=f===0||m===0,S=f===1||m===1,A=Rn(_,h,11),b=Rn(Math.floor(_/4),Math.floor(h/4),29),w=Rn(Math.floor(_/8),Math.floor(h/8),47);let y=54+b*14+(A-.5)*10,g=62+b*14+(A-.5)*10,E=74+b*15+(A-.5)*10,L=135+(A-.5)*28,C=212+(A-.5)*24;w>.72?(y*=.82,g*=.85,E*=.89,C=105+A*20):w<.16&&b>.5&&(y+=10,g+=4,E-=4),_>36&&_<58&&h===Math.floor(42+(_-36)*.45+(b>.5?1:0))&&(y-=16,g-=16,E-=16,L=45),p?(y-=26,g-=28,E-=30,L=24,C=245):S&&(y+=9,g+=10,E+=11,L=190),c.data[x]=Lt(y),c.data[x+1]=Lt(g),c.data[x+2]=Lt(E),c.data[x+3]=255,u.data[x]=u.data[x+1]=u.data[x+2]=Lt(L),u.data[x+3]=255,d.data[x]=d.data[x+1]=d.data[x+2]=Lt(C),d.data[x+3]=255}return s.putImageData(c,0,0),a.putImageData(u,0,0),l.putImageData(d,0,0),{map:rn(i,n,e,!0),bumpMap:rn(r,n,e,!1),roughnessMap:rn(o,n,e,!1)}}function R1(n=2,e=1){const[s,r]=an(64,64),[a,o]=an(64,64),l=r.createImageData(64,64),c=o.createImageData(64,64);for(let u=0;u<64;u+=1)for(let d=0;d<64;d+=1){const h=(u*64+d)*4,_=Rn(d,u,71),x=Rn(Math.floor(d/4),Math.floor(u/4),83),f=Rn(Math.floor(d/2),3,97),m=d%32===0||u%21===0,p=(d%32===4||d%32===28)&&(u%21===4||u%21===17);let S=82+x*14+(_-.5)*10,A=88+x*13+(_-.5)*10,b=92+x*12+(_-.5)*10,w=135+(_-.5)*24;if(u<9){const y=.72+u/9*.28;S*=y,A*=y,b*=y}if(f>.78&&u<38*f){const y=1-u/(38*f);S+=18*y,A-=10*y,b-=20*y}if(u>49){const y=(u-49)/15;S=S*(1-y*.35)+46*(y*.35),A=A*(1-y*.42)+38*(y*.42),b=b*(1-y*.45)+32*(y*.45)}m?(S-=24,A-=26,b-=26,w=40):(d%32===1||u%21===1)&&(S+=8,A+=8,b+=8,w=178),p&&(S=56,A=58,b=62,w=225),l.data[h]=Lt(S),l.data[h+1]=Lt(A),l.data[h+2]=Lt(b),l.data[h+3]=255,c.data[h]=c.data[h+1]=c.data[h+2]=Lt(w),c.data[h+3]=255}return r.putImageData(l,0,0),o.putImageData(c,0,0),{map:rn(s,n,e,!0),bumpMap:rn(a,n,e,!1)}}function C1(){const[e,t]=an(64,64),[i,s]=an(64,64),r=t.createImageData(64,64),a=s.createImageData(64,64);for(let o=0;o<64;o+=1)for(let l=0;l<64;l+=1){const c=(o*64+l)*4,u=l%4===0?16:l%4===2?-18:0,d=Rn(l,o,211),h=l>=26&&l<=52&&o>=34&&o<=54,_=l<3||l>60||o<3||o>60,x=Rn(Math.floor(l/3),Math.floor(o/5),227)>.72||o>50;let f=92+u+(d-.5)*12,m=98+u+(d-.5)*12,p=104+u+(d-.5)*12,S=128+u*4;h?(f=104+(d-.5)*12,m=86+(d-.5)*10,p=72+(d-.5)*10,S=215,(l===26||l===52||o===34||o===54)&&(f-=32,m-=32,p-=32,S=60)):x&&(f+=24,m-=4,p-=16),o>=16&&o<=20&&l>=10&&l<=54&&(f=198+(d-.5)*18,m=136+(d-.5)*14,p=34+(d-.5)*8),_&&(f=52,m=56,p=62,S=230),r.data[c]=Lt(f),r.data[c+1]=Lt(m),r.data[c+2]=Lt(p),r.data[c+3]=255,a.data[c]=a.data[c+1]=a.data[c+2]=Lt(S),a.data[c+3]=255}return t.putImageData(r,0,0),s.putImageData(a,0,0),{map:rn(e,1,1,!0),bumpMap:rn(i,1,1,!1)}}function Xa(n=3883597,e=.24,t=!0){const[s,r]=an(64,64),[a,o]=an(64,64),[l,c,u]=w1(n),d=r.createImageData(64,64),h=o.createImageData(64,64);for(let _=0;_<64;_+=1)for(let x=0;x<64;x+=1){const f=(_*64+x)*4,m=Rn(x,_,307),p=Rn(Math.floor(x/6),Math.floor(_/3),313);let S=l+(m-.5)*16,A=c+(m-.5)*16,b=u+(m-.5)*16,w=128+(m-.5)*28;p>1-e&&(S+=34,A+=6,b-=12,w+=18),(_===0||_===63||x===0||x===63)&&(S-=14,A-=14,b-=14,w=70),d.data[f]=Lt(S),d.data[f+1]=Lt(A),d.data[f+2]=Lt(b),d.data[f+3]=255,h.data[f]=h.data[f+1]=h.data[f+2]=Lt(w),h.data[f+3]=255}return r.putImageData(d,0,0),t&&o.putImageData(h,0,0),{map:rn(s,1,1,!0),bumpMap:t?rn(a,1,1,!1):void 0}}function P1(n=2,e=3,t=!0){const[s,r]=an(32,32),[a,o]=an(32,32),l=r.createImageData(32,32),c=o.createImageData(32,32);for(let u=0;u<32;u+=1)for(let d=0;d<32;d+=1){const h=(u*32+d)*4,_=d%4===0||u%4===0||d===31||u===31,x=d<2||u<2||d>29||u>29,f=Rn(d,u,401);if(x||_){const m=f>.78?16:0;l.data[h]=Lt(72+m+(f-.5)*14),l.data[h+1]=Lt(78+(f-.5)*14),l.data[h+2]=Lt(88+(f-.5)*14),c.data[h]=c.data[h+1]=c.data[h+2]=225}else l.data[h]=10,l.data[h+1]=14,l.data[h+2]=20,c.data[h]=c.data[h+1]=c.data[h+2]=20;l.data[h+3]=255,c.data[h+3]=255}return r.putImageData(l,0,0),t&&o.putImageData(c,0,0),{map:rn(s,n,e,!0),bumpMap:t?rn(a,n,e,!1):void 0}}function L1(){const[n,e]=an(64,16);e.fillStyle="#eab308",e.fillRect(0,0,64,16),e.fillStyle="#18181b";for(let t=-16;t<80;t+=16)e.beginPath(),e.moveTo(t,0),e.lineTo(t+8,0),e.lineTo(t,16),e.lineTo(t-8,16),e.closePath(),e.fill();for(let t=0;t<16;t+=1)for(let i=0;i<64;i+=1)Rn(i,t,509)>.84&&(e.fillStyle="rgba(20, 18, 16, 0.35)",e.fillRect(i,t,1,1));return rn(n,2,1,!0)}function D1(){const[n,e]=an(32,32);for(let t=0;t<32;t+=1)for(let i=0;i<32;i+=1){const s=(i+t)%2===0?6:-6,r=t%11===0?-12:0,a=(Rn(i,t,601)-.5)*10;e.fillStyle=`rgb(${Lt(88+s+r+a)}, ${Lt(98+s+r+a)}, ${Lt(72+s+r+a)})`,e.fillRect(i,t,1,1)}return rn(n,2,2,!0)}function I1(){const[n,e]=an(32,40);e.fillStyle="#c8be9d",e.fillRect(0,0,32,40),e.fillStyle="rgba(215, 200, 150, 0.75)",e.fillRect(10,0,12,4),e.fillStyle="#332e26",e.fillRect(4,7,24,3);for(let t=13;t<34;t+=4)e.fillStyle=t===21?"#8b2f24":"#4a4338",e.fillRect(5,t,10+Math.floor(Rn(t,1,709)*13),2);return rn(n,1,1,!0)}function N1(){const[e,t]=an(64,64),i=t.createRadialGradient(64/2,64/2,4,64/2,64/2,64/2);return i.addColorStop(0,"rgba(0, 0, 0, 0.58)"),i.addColorStop(.65,"rgba(0, 0, 0, 0.25)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),rn(e,1,1,!1,!0)}function U1(){const[e,t]=an(64,64),i=t.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);return i.addColorStop(0,"rgba(255, 255, 255, 0.92)"),i.addColorStop(.38,"rgba(255, 255, 255, 0.44)"),i.addColorStop(.72,"rgba(255, 255, 255, 0.12)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),rn(e,1,1,!0,!0)}function F1(){const[n,e]=an(32,24);e.fillStyle="#131820",e.fillRect(0,0,32,24);for(let t=2;t<22;t+=4)e.fillStyle="#3b424d",e.fillRect(2,t,28,2),e.fillStyle="#556070",e.fillRect(2,t,28,1);return e.strokeStyle="#475569",e.lineWidth=2,e.strokeRect(1,1,30,22),rn(n,1,1,!0)}const Jt=.42,Wr=[{id:"bunk",title:"UNIT 0 · BUNKHOUSE",x0:-2.4,x1:2.4,z0:-2.7,z1:2.7},{id:"granny",title:"GRANNY TANG'S SOUP ROOM",x0:2.82,x1:9.2,z0:-2.7,z1:2.7},{id:"util",title:"UTILITY STASH CLOSET",x0:2.82,x1:4.88,z0:-6.5,z1:-3.12},{id:"pipe",title:"PIPE SEAM CORRIDOR",x0:5.3,x1:9.2,z0:-6.5,z1:-3.12},{id:"filter",title:"WEST FILTER BANK",x0:-2.4,x1:9.2,z0:3.12,z1:7.2},{id:"tenement",title:"TENEMENT ROW",x0:9.62,x1:15.6,z0:-6.5,z1:-3.12},{id:"buck",title:"BUCK'S CORNER",x0:9.62,x1:15.6,z0:-2.7,z1:2.7},{id:"cistern",title:"TOXIC CISTERN",x0:9.62,x1:15.6,z0:3.12,z1:7.2},{id:"sec_hall",title:"SECURITY CHECKPOINT",x0:16.02,x1:22.02,z0:-6.5,z1:-3.12},{id:"caisson",title:"CAISSON STAGING",x0:16.02,x1:22.02,z0:-2.7,z1:2.7},{id:"culvert",title:"DRY CULVERT",x0:16.02,x1:22.02,z0:3.12,z1:7.2},{id:"lift",title:"LIFT F14 · WASTE SHAFT",x0:22.44,x1:28.4,z0:-6.5,z1:-3.12},{id:"pump_bay",title:"PUMP BAY · 0-E",x0:22.44,x1:28.4,z0:-2.7,z1:2.7},{id:"medbay",title:"MED-BAY DRAIN",x0:22.44,x1:28.4,z0:3.12,z1:7.2},{id:"control",title:"CONTROL CHAMBER",x0:28.82,x1:33.8,z0:-2.7,z1:2.7},{id:"valves",title:"VALVE FLOOR",x0:28.82,x1:33.8,z0:3.12,z1:7.2}],O1=Object.fromEntries(Wr.map(n=>[n.id,n]));function ki(n,e,t,i,s,r,a,o){const l=Math.max(.45,s*.5-.14);return{id:n,label:e,axis:"x",x:t,z:i,width:s,initialState:r,rooms:a,lockHint:o,passBox:{x0:t-l,x1:t+l,z0:i-.62,z1:i+.62},approaches:[{x:t,z:i-.98},{x:t,z:i+.98}]}}function In(n,e,t,i,s,r,a,o){const l=Math.max(.45,s*.5-.14);return{id:n,label:e,axis:"z",x:t,z:i,width:s,initialState:r,rooms:a,lockHint:o,passBox:{x0:t-.62,x1:t+.62,z0:i-l,z1:i+l},approaches:[{x:t-.96,z:i},{x:t+.96,z:i}]}}const xs=[In("d_bunk_granny","Bunkhouse Door",2.61,0,1.44,"closed",["bunk","granny"]),ki("d_granny_pipe","Pipe Seam Hatch",7.3,-2.91,1.42,"closed",["pipe","granny"]),In("d_pipe_util","Utility Stash Door",5.09,-4.65,1.32,"locked",["util","pipe"],"chalk_code"),ki("d_granny_filter","Filter Archway",4.55,2.91,1.62,"open",["granny","filter"]),In("d_pipe_tenement","Maintenance Duct Hatch",9.41,-4.85,1.36,"locked",["pipe","tenement"],"chalk_code"),In("d_granny_buck","Spine Corridor Door",9.41,.2,1.44,"closed",["granny","buck"]),In("d_filter_cistern","Cistern Airlock",9.41,5.15,1.42,"closed",["filter","cistern"]),ki("d_tenement_buck","Buck's Back Door",10.6,-2.91,1.42,"closed",["tenement","buck"]),ki("d_buck_cistern","Cistern North Archway",12.6,2.91,1.62,"open",["buck","cistern"]),In("d_tenement_sec","Security Duct Door",15.81,-4.8,1.38,"closed",["tenement","sec_hall"]),In("d_buck_caisson","East Walkway Door",15.81,.2,1.46,"closed",["buck","caisson"]),In("d_cistern_culvert","Culvert Drop Hatch",15.81,5.15,1.42,"closed",["cistern","culvert"]),ki("d_sec_caisson","Staging Archway",19,-2.91,1.56,"open",["sec_hall","caisson"]),ki("d_caisson_culvert","Culvert Archway",19,2.91,1.62,"open",["caisson","culvert"]),In("d_sec_lift","Pump Back-Stair Hatch",22.23,-4.8,1.38,"locked",["sec_hall","lift"],"sec_override"),In("d_caisson_pump","Pump Room Blast Door",22.23,.2,1.48,"closed",["caisson","pump_bay"]),In("d_culvert_medbay","Med-Bay Drain Door",22.23,5.15,1.42,"closed",["culvert","medbay"]),ki("d_lift_pump","Lift Service Hatch",25.4,-2.91,1.4,"locked",["lift","pump_bay"],"act1_done"),ki("d_pump_medbay","Med-Bay North Door",25.4,2.91,1.42,"closed",["pump_bay","medbay"]),In("d_pump_control","Control Chamber Door",28.61,0,1.46,"closed",["pump_bay","control"]),In("d_medbay_valves","Valve Floor Door",28.61,5.15,1.42,"closed",["medbay","valves"]),ki("d_control_valves","Control Flank Hatch",31.3,2.91,1.38,"locked",["control","valves"],"builder_code")],z1=[{x0:-2.35,x1:0,z0:-2.65,z1:-1.42},{x0:0,x1:.78,z0:-2.65,z1:-1.9},{x0:-2.28,x1:-1.32,z0:-.82,z1:.34},{x0:-2.14,x1:-1.42,z0:1.1,z1:2.02},{x0:1.3,x1:1.85,z0:-2.32,z1:-1.72},{x0:3.3,x1:6.25,z0:-2.65,z1:-1.3},{x0:5.45,x1:7,z0:.35,z1:1.65},{x0:6.5,x1:8.65,z0:-6.45,z1:-5.65},{x0:3.15,x1:4.18,z0:-6.28,z1:-5.45},{x0:-2.32,x1:-1.15,z0:3.4,z1:6.85},{x0:.9,x1:2.25,z0:3.25,z1:4.25},{x0:10.05,x1:12.1,z0:-6.4,z1:-5.35},{x0:13.35,x1:15.2,z0:-6.4,z1:-5.35},{x0:11.4,x1:14.3,z0:-2.6,z1:-1.25},{x0:10,x1:11.05,z0:1.35,z1:2.3},{x0:11.35,x1:14.1,z0:4.55,z1:6.3},{x0:9.85,x1:10.75,z0:3.4,z1:4.2},{x0:17.8,x1:19.6,z0:-6.4,z1:-5.55},{x0:20.4,x1:21.65,z0:-6.4,z1:-5.55},{x0:17.4,x1:18.6,z0:-1.5,z1:-.75},{x0:20.1,x1:21.3,z0:.75,z1:1.5},{x0:17.5,x1:20.2,z0:6.1,z1:7.05},{x0:23.6,x1:27.1,z0:-6.42,z1:-5.68},{x0:23.5,x1:24.9,z0:-2.55,z1:-1.35},{x0:26.2,x1:27.4,z0:-.6,z1:.7},{x0:23.4,x1:24.8,z0:4.1,z1:5.55},{x0:26.8,x1:28.1,z0:3.35,z1:4.25},{x0:32,x1:33.55,z0:-2.35,z1:1.2},{x0:29.8,x1:31.4,z0:4.4,z1:5.75},{x0:32.3,x1:33.5,z0:5.65,z1:6.8}];function au(n,e){for(const t of Wr)if(n>=t.x0-.16&&n<=t.x1+.16&&e>=t.z0-.16&&e<=t.z1+.16)return t;return null}const Ir=.42,Xu=-2.4,qu=-6.5,ai=Math.ceil((33.8-Xu)/Ir)+1,Go=Math.ceil((7.2-qu)/Ir)+1;function Sh(n,e){return[Math.max(0,Math.min(ai-1,Math.round((n-Xu)/Ir))),Math.max(0,Math.min(Go-1,Math.round((e-qu)/Ir)))]}function Eo(n,e){return{x:Xu+n*Ir,z:qu+e*Ir}}function yh(n,e,t){return n>=t.x0&&n<=t.x1&&e>=t.z0&&e<=t.z1}function To(n,e,t){let i=!1;for(const s of xs)if(s.passBox&&t[s.id]==="open"&&yh(n,e,s.passBox)){i=!0;break}if(!i){for(const s of Wr)if(n>=s.x0+.28&&n<=s.x1-.28&&e>=s.z0+.28&&e<=s.z1-.28){i=!0;break}}if(!i)return!1;for(const s of z1)if(yh(n,e,s))return!1;return!0}function B1(n,e,t){const[i,s]=Sh(n.x,n.z);let[r,a]=Sh(e.x,e.z);const o=s*ai+i,l=Eo(r,a);if(!To(l.x,l.z,t)){let p=!1;for(let S=1;S<=3&&!p;S+=1)for(let A=-S;A<=S&&!p;A+=1)for(let b=-S;b<=S&&!p;b+=1){const w=r+b,y=a+A;if(w<0||y<0||w>=ai||y>=Go)continue;const g=Eo(w,y);To(g.x,g.z,t)&&(r=w,a=y,p=!0)}if(!p)return[]}const c=a*ai+r;if(c===o)return[];const u=[o],d=new Int32Array(ai*Go);d.fill(-1),d[o]=o;const h=[[1,0],[-1,0],[0,1],[0,-1]];let _=0,x=!1;for(;_<u.length;){const p=u[_++];if(p===c){x=!0;break}const S=p%ai,A=(p-S)/ai;for(const[b,w]of h){const y=S+b,g=A+w;if(y<0||g<0||y>=ai||g>=Go)continue;const E=g*ai+y;if(d[E]!==-1)continue;const L=Eo(y,g);To(L.x,L.z,t)&&(d[E]=p,u.push(E))}}if(!x)return[];const f=[];let m=c;for(;m!==o;){const p=m%ai,S=(m-p)/ai;f.push(Eo(p,S)),m=d[m]}return f.reverse(),To(e.x,e.z,t)&&f.length>0&&(f[f.length-1]={x:e.x,z:e.z}),f}const k1={bunk:{color:16498468,intensity:6.4,x:.25,y:2.35,z:-.35,dist:9.2},granny:{color:16096779,intensity:6.8,x:5.5,y:2.3,z:-.2,dist:10.5},pipe:{color:9741240,intensity:4.8,x:7.3,y:2.4,z:-4.9,dist:9},util:{color:16498468,intensity:4.4,x:3.85,y:2.2,z:-4.8,dist:7},filter:{color:2282478,intensity:5.2,x:.3,y:2.3,z:5.2,dist:10.5},tenement:{color:16096779,intensity:5.4,x:12.6,y:2.3,z:-4.8,dist:9.5},buck:{color:16498468,intensity:6.6,x:12.6,y:2.35,z:0,dist:10.5},cistern:{color:1096065,intensity:6,x:12.6,y:2.2,z:5.2,dist:10},sec_hall:{color:16347926,intensity:5.6,x:19,y:2.35,z:-4.8,dist:9.5},caisson:{color:16096779,intensity:5.8,x:19,y:2.35,z:0,dist:10.5},culvert:{color:3718648,intensity:4.8,x:19,y:2.3,z:5.2,dist:10},lift:{color:16638023,intensity:6.8,x:25.4,y:2.5,z:-4.8,dist:10.5},pump_bay:{color:16347926,intensity:6.2,x:25.4,y:2.4,z:0,dist:10.5},medbay:{color:16478597,intensity:5.4,x:25.4,y:2.3,z:5.2,dist:10},control:{color:16007006,intensity:6.4,x:31.3,y:2.4,z:0,dist:10},valves:{color:15381256,intensity:5.4,x:31.3,y:2.3,z:5.2,dist:9.5}},Gt=Math.PI/2;function O(n,e,t,i,s,r,a,o,l){return{room:n,x:e,y:t,z:i,w:s,h:r,d:a,mat:o,...l}}function ye(n,e,t,i,s,r,a,o,l){return{room:n,x:e,y:t,z:i,w:s,h:r,d:a,mat:o,shape:"cyl",...l}}function us(n,e,t,i,s,r,a,o){return{room:n,x:e,y:t,z:i,w:s,h:r,d:.02,mat:a,shape:"plane",...o}}function dt(n,e,t,i,s,r){return O(n,e,.014,t,i,.022,s,r)}function qn(n,e,t,i,s,r=.2,a="pipe"){const o=t-e,l=(e+t)/2,c=[ye(n,l,i,s,r,o,r,a,{rotZ:Gt})],u=Math.max(1.4,o/3);for(let d=e+.55;d<t-.3;d+=u)c.push(ye(n,d,i,s,r+.1,.09,r+.1,"steel",{rotZ:Gt})),c.push(O(n,d,i,s-r*.55,.1,r+.12,.22,"steel"));return c}function Hi(n,e,t,i=.2,s=3.05,r="pipe"){return[ye(n,e,s/2,t,i,s,i,r),ye(n,e,.12,t,i+.12,.24,i+.14,"steel"),ye(n,e,1.35,t,i+.1,.09,i+.1,"steel"),ye(n,e,2.55,t,i+.1,.09,i+.1,"steel")]}function Nn(n,e,t,i,s=.82,r=.48,a=0){return[O(n,e,t,i,a?.08:s+.14,r+.12,a?s+.14:.08,"steel"),us(n,e+(a?a>0?.05:-.05:0),t,i+(a?0:.05),s,r,"vent",{rotY:a})]}function At(n,e,t,i,s="glowAmber",r=0){const a=r===0?0:r>0?.1:-.1,o=r===0?.1:0;return[O(n,e,t,i,r?.06:.16,.28,r?.16:.06,"steel"),O(n,e+a*.6,t+.1,i+o*.6,.16,.06,.16,"dark"),ye(n,e+a,t-.04,i+o,.13,.18,.13,s),ye(n,e+a,t-.14,i+o,.15,.04,.15,"steel")]}function ia(n,e,t,i,s="glowAmber"){const r=Math.abs(t-i),a=(t+i)/2;return[O(n,e,2.66,i+(t>i?.05:-.05),.2,.34,.08,"steel"),O(n,e,2.72,a,.08,.08,r,"steel"),ye(n,e,2.52,t,.03,.36,.03,"steel"),ye(n,e,2.34,t,.14,.1,.28,"steel"),ye(n,e,2.22,t,.14,.16,.14,s)]}function xi(n,e,t,i="rust",s=.86,r=.48,a){return[ye(n,e,s/2,t,r,s,r,i,{castShadow:!0,inspect:a}),ye(n,e,s*.28,t,r+.04,.06,r+.04,"steel"),ye(n,e,s*.72,t,r+.04,.06,r+.04,"steel"),ye(n,e,s+.02,t,r-.04,.04,r-.04,"dark")]}function _n(n,e,t,i,s,r,a,o="wood",l){const c=t+r/2;return[O(n,e,c,i,s,r,a,o,{castShadow:t===0,inspect:l}),O(n,e,c,i,s+.04,r+.02,.07,"steel"),O(n,e,c,i,.07,r+.02,a+.04,"steel")]}function sa(n,e,t,i="wood"){return[ye(n,e,.44,t,.34,.07,.34,i),O(n,e-.09,.21,t-.09,.045,.42,.045,"steel"),O(n,e+.09,.21,t-.09,.045,.42,.045,"steel"),O(n,e-.09,.21,t+.09,.045,.42,.045,"steel"),O(n,e+.09,.21,t+.09,.045,.42,.045,"steel")]}function wo(n,e,t,i,s=.4,r="wood"){const a=i*.38;return[O(n,e,.42,t,i,.075,s,r,{castShadow:!0}),O(n,e-a,.2,t,.07,.4,s*.85,"steel"),O(n,e+a,.2,t,.07,.4,s*.85,"steel"),O(n,e,.14,t,i*.72,.05,.06,"steel")]}function H1(n,e,t,i){const s=[O(n,e,.04,t,.68,.08,.44,"steel",{inspect:i}),O(n,e,.34,t+.04,.46,.34,.2,"glowOrange")];for(let r=0;r<6;r+=1)s.push(O(n,e-.25+r*.1,.38,t,.055,.62,.32,"red"));return s}function ra(n,e,t,i,s,r="copper"){return[{room:n,x:e,y:t,z:i,w:s,h:s*.18,d:s,mat:r,shape:"torus"},O(n,e,t,i,s-.06,.045,.045,r),O(n,e,t,i,.045,s-.06,.045,r),ye(n,e,t,i-.12,.08,.24,.08,"steel",{rotX:Gt})]}function bh(n,e,t,i,s,r){const a=[];for(const l of[-i*.48,i*.48])for(const c of[-.43,.43])a.push(O(n,e+l,.98,t+c,.075,1.96,.075,"steel",{castShadow:!0}));for(const l of[.34,1.32])a.push(O(n,e,l,t,i,.085,.9,"steel",{castShadow:!0,inspect:l<.5?r:void 0})),a.push(O(n,e,l+.11,t,i-.08,.15,.82,"blanket")),a.push(O(n,e+s*(i*.34),l+.22,t,.36,.1,.58,"cloth")),a.push(O(n,e-s*(i*.3),l+.21,t,.56,.06,.8,"rust"));const o=e-s*(i*.24);a.push(O(n,o-.18,.72,t+.49,.04,1.36,.04,"steel")),a.push(O(n,o+.18,.72,t+.49,.04,1.36,.04,"steel"));for(const l of[.34,.64,.94,1.24])a.push(O(n,o,l,t+.49,.36,.035,.035,"steel"));return a}const G1=[...qn("util",2.85,4.88,2.38,-6.28,.18,"pipe"),O("util",4.35,1.72,-6.34,.85,.06,.28,"steel"),ye("util",4.18,1.88,-6.34,.18,.26,.18,"amber"),O("util",4.55,1.85,-6.34,.26,.2,.2,"olive"),...At("util",4.2,1.98,-6.48,"glowAmber"),...xi("util",3.18,-3.5,"rust",.68,.4,"Spare gasket grease drum."),dt("util",4.25,-4.65,.88,1.15,"dark"),...qn("filter",5.2,9,2.45,3.24,.2,"pipe"),...Nn("filter",7.1,2.02,3.16,.84,.46),...At("filter",8.75,1.95,3.16,"glowCyan"),...wo("filter",7,3.65,1.7,.42,"wood"),..._n("filter",8.38,0,3.62,.68,.56,.58,"crate","Replacement carbon filter cartridges."),...sa("filter",-.92,5.75,"wood"),dt("filter",8.6,5.15,.92,1.25,"dark"),us("filter",.65,.015,5.45,1.15,.95,"teal",{rotX:-Gt}),...bh("tenement",11.05,-5.88,1.86,-1,"Cramped iron bunk bolted straight to the exhaust wall."),...bh("tenement",14.25,-5.88,1.74,1),...H1("tenement",12.62,-5.98,"Patchy kerosene heater warming two families."),...qn("tenement",9.7,15.5,2.58,-6.28,.2,"pipe"),...Hi("tenement",9.82,-6.26,.18),...Nn("tenement",11.2,2.15,-6.48,.84,.48),...At("tenement",10.05,1.95,-6.48,"glowAmber"),...At("tenement",15.25,1.95,-6.48,"glowAmber"),...ia("tenement",12.62,-4.95,-6.48,"glowAmber"),ye("tenement",12.62,2.44,-5.58,.025,5.3,.025,"steel",{rotZ:Gt}),O("tenement",11.65,2.2,-5.58,.44,.46,.025,"cloth"),O("tenement",12.22,2.18,-5.58,.36,.5,.025,"amber"),O("tenement",12.82,2.22,-5.58,.46,.42,.025,"teal"),O("tenement",13.45,2.2,-5.58,.4,.46,.025,"olive"),dt("tenement",11.05,-5.12,1.75,.62,"rust"),dt("tenement",14.25,-5.12,1.65,.62,"rust"),dt("tenement",12.62,-5.32,.82,.56,"dark"),ye("tenement",12.56,.16,-5.28,.34,.32,.24,"pipe",{inspect:"Warm soapy basin for mending overalls."}),O("tenement",12.62,1.66,-6.34,.82,.06,.26,"wood"),ye("tenement",12.42,1.82,-6.34,.16,.24,.16,"cloth"),O("tenement",12.78,1.79,-6.34,.24,.18,.18,"amber"),O("tenement",15.05,.25,-3.72,.76,.5,.66,"crate",{castShadow:!0,crateLoot:{id:"p3d_ten_crate",money:45,itemId:"med_stim",label:"Tenement Footlocker"}}),O("tenement",15.05,.25,-3.37,.78,.08,.04,"hazard"),ye("tenement",15.1,.22,-4.22,.22,.28,.2,"copper"),...sa("tenement",13.95,-4.95,"wood"),dt("tenement",10.6,-3.38,1.15,.62,"dark"),O("buck",12.85,.5,-1.92,2.72,1,1.12,"wood",{castShadow:!0}),O("buck",12.85,.22,-1.34,2.66,.08,.06,"steel"),O("buck",12.85,.76,-1.34,2.66,.08,.06,"steel"),O("buck",12.85,1.04,-1.92,2.84,.09,1.22,"steel"),O("buck",11.58,1.3,-2.35,.09,2.6,.09,"steel"),O("buck",14.12,1.3,-2.35,.09,2.6,.09,"steel"),O("buck",12.85,2.62,-1.84,3.04,.1,1.5,"awning",{rotX:.14,castShadow:!0}),O("buck",12.85,2.5,-1.14,3.06,.12,.06,"amber"),ye("buck",11.62,2.4,-1.24,.03,.28,.03,"steel"),ye("buck",11.62,2.2,-1.24,.2,.28,.18,"glowOrange"),ye("buck",14.08,2.4,-1.24,.03,.28,.03,"steel"),ye("buck",14.08,2.2,-1.24,.2,.28,.18,"glowOrange"),O("buck",12.05,1.28,-1.92,.52,.4,.42,"dark",{inspect:"Cracked CRT tracking Sump IOU rates."}),O("buck",12.05,1.29,-1.7,.4,.28,.03,"glowCyan"),O("buck",12.05,1.11,-1.52,.44,.04,.16,"slate",{rotX:.2}),O("buck",12.95,1.2,-1.82,.66,.18,.36,"olive"),O("buck",12.95,1.2,-1.63,.58,.06,.03,"hazard"),ye("buck",13.72,1.22,-1.9,.26,.26,.26,"copper"),ye("buck",13.45,1.18,-1.58,.16,.18,.16,"brass"),O("buck",12.85,1.62,-2.62,2.46,.78,.08,"dark"),O("buck",12.85,2.02,-2.48,2.52,.06,.26,"steel"),O("buck",12.85,1.48,-2.55,2.1,.05,.06,"steel"),O("buck",12.15,1.68,-2.52,.62,.12,.1,"rust"),O("buck",13.38,1.68,-2.52,.72,.1,.1,"brass"),O("buck",12.22,2.18,-2.48,.34,.26,.22,"crate"),O("buck",12.78,2.15,-2.48,.3,.2,.2,"red"),O("buck",13.38,2.17,-2.48,.34,.24,.22,"olive"),...qn("buck",9.7,15.5,2.66,-2.48,.2,"pipe"),...Hi("buck",15.32,-2.42,.2),...Nn("buck",14.95,2.05,-2.65,.76,.46),...At("buck",10,1.98,-2.65,"glowAmber"),...At("buck",15.57,1.98,-1.2,"glowAmber",-Gt),...xi("buck",10.22,1.66,"red",.9,.48,"Salvaged copper valves & coil drums."),...xi("buck",10.74,1.88,"copper",.76,.44),{room:"buck",x:10.42,y:.14,z:2.08,w:.42,h:.12,d:.42,mat:"brass",shape:"torus",rotX:Gt},...wo("buck",14.52,2.18,1.65,.4,"wood"),..._n("buck",15.05,0,-2.18,.68,.54,.6,"crate","Unopened rivets & salvaged scrap."),..._n("buck",15.05,.54,-2.18,.5,.38,.46,"olive"),...sa("buck",13.78,-.68,"wood"),dt("buck",10.12,.2,.92,1.25,"dark"),dt("buck",15.08,.2,.92,1.25,"dark"),dt("buck",12.85,-.9,2.6,.86,"rust"),O("cistern",12.72,.08,5.42,2.68,.16,1.65,"toxic",{inspect:"Caustic green runoff pool. Keep your boots dry."}),O("cistern",12.72,.16,4.54,2.88,.24,.18,"hazard"),O("cistern",12.72,.16,6.3,2.88,.24,.18,"hazard"),O("cistern",11.32,.16,5.42,.18,.24,1.94,"hazard"),O("cistern",14.12,.16,5.42,.18,.24,1.94,"hazard"),ye("cistern",11.32,.46,4.54,.13,.6,.13,"amber"),ye("cistern",14.12,.46,4.54,.13,.6,.13,"amber"),ye("cistern",11.32,.46,6.3,.13,.6,.13,"amber"),ye("cistern",14.12,.46,6.3,.13,.6,.13,"amber"),ye("cistern",11.32,.82,4.54,.16,.16,.16,"glowGreen"),ye("cistern",14.12,.82,4.54,.16,.16,.16,"glowGreen"),ye("cistern",12.72,.62,6.3,.03,2.8,.03,"steel",{rotZ:Gt}),us("cistern",12.72,.18,5.42,1.45,.88,"glowGreen",{rotX:-Gt}),...xi("cistern",10.12,3.74,"copper",.92,.48,"Corroded retention chemical drum."),ye("cistern",10.56,.24,3.86,.42,.72,.42,"red",{rotZ:1.48}),us("cistern",10.82,.025,4.25,.78,.72,"toxic",{rotX:-Gt}),...qn("cistern",9.7,15.5,2.48,3.3,.22,"pipe"),...Hi("cistern",11.45,3.34,.22),...Hi("cistern",14.95,3.34,.2),...Nn("cistern",14,2.02,3.16,.84,.48),...At("cistern",10.2,1.92,3.16,"glowGreen"),...At("cistern",15.25,1.92,3.16,"glowGreen"),..._n("cistern",10.25,0,6.62,.76,.52,.62,"olive","Emergency filter-mask tin — cracked seal."),..._n("cistern",10.25,.52,6.62,.5,.34,.42,"amber"),O("cistern",14.9,.25,6.55,.72,.5,.64,"crate",{castShadow:!0,crateLoot:{id:"p3d_cis_crate",money:50,itemId:"med_stim",label:"Cistern Salvage Crate"}}),O("cistern",14.9,.25,6.22,.74,.08,.04,"hazard"),dt("cistern",10.12,5.15,.9,1.28,"hazard"),dt("cistern",15.1,5.15,.9,1.28,"dark"),O("sec_hall",18.02,.48,-5.95,.24,.96,.74,"dark",{castShadow:!0}),O("sec_hall",19.38,.48,-5.95,.24,.96,.74,"dark",{castShadow:!0}),O("sec_hall",18.7,.52,-6.22,1.48,.88,.16,"slate"),O("sec_hall",18.7,.99,-5.95,1.72,.08,.82,"steel"),O("sec_hall",18.7,1.32,-6.14,1.02,.54,.16,"dark",{pickupId:"sec_terminal"}),O("sec_hall",18.44,1.32,-6.04,.4,.34,.03,"glowAmber"),O("sec_hall",18.96,1.32,-6.04,.4,.34,.03,"glowCyan"),O("sec_hall",18.7,1.07,-5.72,.74,.06,.26,"slate",{rotX:.25}),ye("sec_hall",19.32,1.1,-5.78,.09,.14,.09,"cloth"),...sa("sec_hall",18.7,-5.22,"dark"),O("sec_hall",21.02,.08,-5.95,1.18,.16,.76,"dark"),O("sec_hall",21.02,.9,-5.95,1.14,1.56,.72,"slate",{castShadow:!0,inspect:"Bureau patrol lockers — stripped bare."}),O("sec_hall",21.02,1.74,-5.95,1.18,.14,.74,"steel",{rotX:.16}),...Nn("sec_hall",20.68,1.32,-5.58,.22,.16),...Nn("sec_hall",21.02,1.32,-5.58,.22,.16),...Nn("sec_hall",21.36,1.32,-5.58,.22,.16),O("sec_hall",20.68,.86,-5.57,.04,.22,.04,"brass"),O("sec_hall",21.02,.86,-5.57,.04,.22,.04,"brass"),O("sec_hall",21.36,.86,-5.57,.04,.22,.04,"brass"),O("sec_hall",16.52,.98,-5.95,.24,1.96,.4,"dark",{castShadow:!0,inspect:"Scanner arch offline; red standby lamp blinking."}),O("sec_hall",17.28,.98,-5.95,.24,1.96,.4,"dark",{castShadow:!0}),O("sec_hall",16.9,2.02,-5.95,1,.22,.42,"red"),O("sec_hall",16.9,2.18,-5.85,.22,.1,.12,"glowRed"),dt("sec_hall",16.9,-5.5,.92,.92,"hazard"),...qn("sec_hall",16.1,21.9,2.55,-6.3,.18,"pipe"),...ia("sec_hall",19,-4.85,-6.48,"glowOrange"),...At("sec_hall",17.75,1.95,-6.48,"glowAmber"),...At("sec_hall",20.1,1.95,-6.48,"glowRed"),..._n("sec_hall",16.65,0,-3.52,.72,.54,.56,"olive","Confiscated ration tins & dead batteries."),..._n("sec_hall",21.45,0,-3.52,.68,.48,.54,"dark","Empty ammunition transit box."),dt("sec_hall",19,-4.4,2.2,1.05,"dark"),O("caisson",18,.44,-1.12,1.18,.88,.5,"steel",{castShadow:!0,inspect:"Heavy Bureau barricade shielding the East gate."}),O("caisson",18,.72,-.85,1.1,.24,.06,"hazard"),O("caisson",18,.14,-1.42,1.06,.28,.34,"cloth"),O("caisson",17.52,.07,-1.12,.22,.14,.82,"dark"),O("caisson",18.48,.07,-1.12,.22,.14,.82,"dark"),O("caisson",20.7,.44,1.12,1.18,.88,.5,"steel",{castShadow:!0,inspect:"Dented riot barrier scored by rivet holes."}),O("caisson",20.7,.72,1.39,1.1,.24,.06,"hazard"),O("caisson",20.7,.14,.82,1.06,.28,.34,"cloth"),O("caisson",20.22,.07,1.12,.22,.14,.82,"dark"),O("caisson",21.18,.07,1.12,.22,.14,.82,"dark"),O("caisson",16.65,.34,-2.15,.52,.68,.52,"hazard",{inspect:"Beacon warning of Bureau overflow staging."}),ye("caisson",16.65,1.04,-2.15,.1,.78,.1,"steel"),ye("caisson",16.65,1.5,-2.15,.26,.22,.24,"glowAmber"),..._n("caisson",17.45,0,-2.2,.72,.52,.62,"crate","Staging flares & seal tape."),..._n("caisson",21.35,0,-2.18,.76,.56,.62,"wood"),{room:"caisson",x:21.35,y:.72,z:-2.18,w:.44,h:.14,d:.44,mat:"copper",shape:"torus",rotX:Gt},...xi("caisson",21.48,-1.42,"rust",.84,.46),...wo("caisson",20.95,2.22,1.65,.4,"wood"),...qn("caisson",16.1,21.9,2.6,-2.48,.22,"pipe"),...Nn("caisson",17.25,2.1,-2.65,.78,.48),...Nn("caisson",20.75,2.1,-2.65,.78,.48),...At("caisson",16.5,1.98,-2.65,"glowAmber"),...At("caisson",21.6,1.98,-2.65,"glowOrange"),...ia("caisson",19,-.1,-2.65,"glowAmber"),dt("caisson",19,.2,5.2,.32,"hazard"),dt("caisson",16.55,.2,.9,1.25,"dark"),dt("caisson",21.55,.2,.9,1.25,"dark"),O("culvert",18.85,.14,6.56,2.95,.28,1.06,"dark"),O("culvert",18.85,.92,6.56,2.55,1.56,.82,"slate",{castShadow:!0,pickupId:"carved_wall"}),O("culvert",18.85,1.78,6.56,2.74,.16,.94,"rust"),O("culvert",17.85,1.15,6.13,.12,1.08,.08,"copper"),O("culvert",19.85,1.15,6.13,.12,1.08,.08,"copper"),O("culvert",18.85,1.22,6.13,1.68,.06,.03,"glowAmber"),O("culvert",18.85,.98,6.13,1.26,.05,.03,"glowAmber"),O("culvert",18.55,.78,6.13,.72,.04,.03,"glowAmber"),O("culvert",17.28,.12,6.32,.42,.24,.42,"slate"),ye("culvert",17.28,.4,6.32,.2,.34,.2,"glowAmber"),ye("culvert",17.28,.6,6.32,.26,.08,.26,"copper"),O("culvert",20.42,.12,6.32,.42,.24,.42,"slate"),ye("culvert",20.42,.4,6.32,.2,.34,.2,"glowAmber"),ye("culvert",20.42,.6,6.32,.26,.08,.26,"copper"),O("culvert",16.58,.24,6.58,.56,.48,.48,"slate"),O("culvert",16.82,.12,6.26,.32,.24,.28,"rust"),ye("culvert",17.65,.16,3.65,.34,.32,.26,"pipe",{inspect:"Catch bucket ringing steadily with cold seepage."}),...Hi("culvert",17.55,3.32,.18),O("culvert",21.35,.28,6.42,.82,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_optic_cache",money:55,itemId:"pulse_pistol",label:"Optic Cache"}}),O("culvert",21.35,.34,6.06,.28,.16,.05,"glowCyan"),..._n("culvert",16.62,0,3.68,.72,.5,.62,"wood"),...xi("culvert",21.52,3.68,"teal",.82,.46),...qn("culvert",16.1,21.9,2.52,3.3,.22,"pipe"),...At("culvert",16.65,1.92,3.16,"glowCyan"),...At("culvert",21.35,1.92,3.16,"glowAmber"),us("culvert",18.85,.015,5.42,2.3,.95,"teal",{rotX:-Gt}),dt("culvert",16.55,5.15,.9,1.25,"dark"),dt("culvert",21.5,5.15,.9,1.25,"dark"),O("lift",25.35,1.42,-6.12,3.44,2.84,.64,"brass",{castShadow:!0,pickupId:"lift_f14"}),O("lift",25.35,1.16,-5.76,1.62,2.22,.14,"dark"),O("lift",25.35,1.16,-5.68,.06,2.2,.06,"amber"),O("lift",24.44,1.4,-5.74,.2,2.74,.24,"steel"),O("lift",26.26,1.4,-5.74,.2,2.74,.24,"steel"),O("lift",25.35,2.52,-5.7,1.32,.28,.1,"dark"),O("lift",25.35,2.52,-5.64,.96,.11,.04,"glowAmber"),O("lift",24.08,1.18,-5.72,.24,.4,.14,"dark"),O("lift",24.08,1.26,-5.64,.1,.1,.04,"glowGreen"),O("lift",24.08,1.08,-5.64,.1,.1,.04,"glowAmber"),ye("lift",24.68,1.45,-5.7,.05,2.8,.05,"pipe"),ye("lift",26.02,1.45,-5.7,.05,2.8,.05,"pipe"),O("lift",25.35,2.88,-5.7,3.6,.22,.34,"steel"),O("lift",23.08,.62,-5.72,.44,1.24,.44,"hazard",{inspect:"Waste-Lift pass scanner. Floor 14 uplink active."}),ye("lift",23.08,1.34,-5.72,.24,.22,.22,"glowAmber"),O("lift",27.62,.58,-5.72,.44,1.16,.44,"steel",{inspect:"Heavy brass gate turnstile."}),ye("lift",27.32,.88,-5.72,.06,.78,.06,"brass",{rotZ:Gt}),ye("lift",27.32,.62,-5.72,.06,.78,.06,"brass",{rotZ:Gt}),...wo("lift",23.3,-3.55,1.35,.4,"wood"),..._n("lift",27.62,0,-3.62,.68,.52,.58,"crate","Stamped F14 transit crate."),..._n("lift",27.62,.52,-3.62,.48,.34,.42,"rust"),...At("lift",23.2,2.02,-6.48,"glowAmber"),...At("lift",27.5,2.02,-6.48,"glowAmber"),...ia("lift",25.35,-4.75,-6.48,"glowAmber"),dt("lift",25.35,-5.08,2.65,1.15,"hazard"),dt("lift",25.35,-4.25,2.2,.72,"dark"),ye("pump_bay",23.95,1.24,-1.95,.74,2.48,.74,"cyan",{castShadow:!0,inspect:"Industrial pressure column 0-E."}),ye("pump_bay",23.95,2.5,-1.95,.86,.2,.86,"steel"),ye("pump_bay",23.95,.14,-1.95,.86,.28,.86,"steel"),ye("pump_bay",23.95,1.25,-1.95,.82,.1,.82,"steel"),ye("pump_bay",24.72,1.24,-1.95,.62,2.48,.62,"copper",{castShadow:!0}),ye("pump_bay",24.72,2.5,-1.95,.72,.2,.72,"steel"),ye("pump_bay",24.72,.14,-1.95,.72,.28,.72,"steel"),ye("pump_bay",24.34,1.72,-1.95,.16,.9,.16,"pipe",{rotZ:Gt}),...ra("pump_bay",24.72,1.38,-1.52,.4,"copper"),...qn("pump_bay",22.5,28.3,2.58,-2.42,.24,"pipe"),...Hi("pump_bay",27.98,-2.4,.22),...Nn("pump_bay",26.8,2.08,-2.65,.84,.48),...At("pump_bay",22.85,1.98,-2.65,"glowOrange"),...At("pump_bay",28.37,1.98,-1.1,"glowAmber",-Gt),O("pump_bay",26.8,.62,.05,1.12,1.24,1.16,"crate",{castShadow:!0,inspect:"Bolted Bureau ballast crates — full cover!"}),O("pump_bay",26.8,.62,.05,1.18,1.28,.12,"steel"),O("pump_bay",26.8,.62,.05,.12,1.28,1.22,"steel"),O("pump_bay",26.8,1.28,.05,1.18,.08,1.22,"hazard"),ye("pump_bay",26.8,1.46,-.3,.16,.28,.16,"glowAmber"),...xi("pump_bay",27.82,2.15,"rust",.86,.48),...xi("pump_bay",27.28,2.22,"red",.72,.42),..._n("pump_bay",23.15,0,2.2,.72,.46,.56,"wood","Spare steel pump impellers."),us("pump_bay",25,.015,-.5,1.15,.72,"dark",{rotX:-Gt}),dt("pump_bay",22.9,.2,.9,1.25,"hazard"),dt("pump_bay",28.05,0,.9,1.25,"dark"),O("medbay",24.1,.44,4.82,1.24,.12,1.38,"steel",{castShadow:!0,inspect:"Stained exam cot beside the floor drain."}),O("medbay",24.1,.56,4.82,1.14,.14,1.28,"cloth"),O("medbay",24.1,.68,4.34,.7,.1,.34,"slate"),O("medbay",24.1,.62,5.18,1.1,.06,.46,"teal"),O("medbay",23.56,.2,4.24,.08,.4,.08,"steel"),O("medbay",24.64,.2,4.24,.08,.4,.08,"steel"),O("medbay",23.56,.2,5.4,.08,.4,.08,"steel"),O("medbay",24.64,.2,5.4,.08,.4,.08,"steel"),ye("medbay",24.94,.88,4.24,.05,1.76,.05,"steel"),ye("medbay",24.94,.04,4.24,.38,.08,.38,"dark"),O("medbay",24.94,1.68,4.34,.04,.04,.22,"steel"),O("medbay",24.94,1.54,4.42,.16,.28,.1,"glowCyan"),O("medbay",25.9,.86,6.28,.06,1.72,.9,"cloth"),O("medbay",25.9,1.72,6.28,.08,.06,.94,"steel"),O("medbay",25.9,.06,6.28,.08,.12,.94,"steel"),O("medbay",27.45,.08,3.8,1.24,.16,.78,"dark"),O("medbay",27.45,.88,3.8,1.16,1.56,.72,"cloth",{castShadow:!0,pickupId:"bureau_medkit"}),O("medbay",27.45,1.7,3.8,1.22,.12,.78,"steel"),O("medbay",27.45,1.28,4.18,.46,.14,.04,"glowRed"),O("medbay",27.45,1.28,4.18,.14,.46,.04,"glowRed"),O("medbay",27.45,.48,4.17,1.04,.06,.04,"steel"),O("medbay",26.95,.56,6.55,.68,.06,.48,"steel",{castShadow:!0}),O("medbay",26.95,.16,6.55,.62,.06,.42,"steel"),ye("medbay",26.82,.7,6.55,.12,.22,.12,"glowCyan"),ye("medbay",27.08,.68,6.55,.1,.18,.1,"amber"),ye("medbay",27.68,.24,6.55,.3,.48,.24,"pipe"),O("medbay",23.15,.28,6.42,.8,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_med_crate",money:50,itemId:"boiler_vest",label:"Bureau Supply Crate"}}),...qn("medbay",22.5,28.3,2.5,3.28,.18,"pipe"),...Nn("medbay",23.6,2.02,3.16,.8,.46),...At("medbay",26.25,1.92,3.16,"glowRed"),...At("medbay",22.8,1.92,3.16,"glowCyan"),dt("medbay",24.1,4.82,1.95,1.95,"dark"),dt("medbay",28.1,5.15,.88,1.25,"dark"),O("control",32.78,.08,-.58,1.85,.16,3.65,"steel"),O("control",31.86,.09,-.58,.14,.18,3.65,"hazard"),O("control",32.78,.72,-.58,1.38,1.24,3.15,"dark",{castShadow:!0}),O("control",32.08,1.12,-.58,.12,.1,3.04,"hazard"),O("control",32.5,1.54,-.58,.44,.58,2.38,"red",{pickupId:"pressure_console"}),O("control",32.27,1.58,-1.24,.05,.36,.64,"glowAmber"),O("control",32.27,1.58,-.58,.05,.36,.54,"glowRed"),O("control",32.27,1.58,.08,.05,.36,.64,"glowCyan"),O("control",32.52,1.94,-.58,.24,.26,1.68,"brass"),ye("control",32.52,2.2,-.58,.22,.24,.22,"glowRed"),...Hi("control",33.42,-1.85,.34,3.05,"copper"),...Hi("control",33.42,.68,.34,3.05,"copper"),...ra("control",33.42,1.6,-1.56,.44,"brass"),...sa("control",31.35,-1.65,"dark"),O("control",29.42,.92,-2.18,.72,1.84,.66,"dark",{castShadow:!0,inspect:"Encrypted Floor 14 dispatch server rack."}),O("control",29.42,1.55,-1.84,.52,.08,.03,"glowCyan"),O("control",29.42,1.32,-1.84,.52,.08,.03,"glowGreen"),O("control",29.42,1.09,-1.84,.52,.08,.03,"glowAmber"),O("control",31.3,2.52,-2.52,2.1,.14,.12,"glowRed"),...qn("control",28.9,33.7,2.66,-2.48,.22,"pipe"),...Nn("control",31.25,1.98,-2.65,.88,.48),...At("control",30.2,1.95,-2.65,"glowRed"),...At("control",32.35,1.95,-2.65,"glowAmber"),dt("control",29.2,0,.9,1.25,"hazard"),dt("control",30.8,0,2,2.1,"dark"),O("valves",30.6,.09,5.08,1.82,.18,1.52,"steel"),O("valves",30.6,.58,5.08,1.48,.96,1.18,"copper",{castShadow:!0,pickupId:"valve_2"}),ye("valves",30.1,1.62,5.08,.28,1.25,.28,"pipe"),ye("valves",30.6,1.72,5.08,.32,1.45,.32,"copper"),ye("valves",31.1,1.62,5.08,.28,1.25,.28,"pipe"),ye("valves",30.6,2.18,5.08,.2,1.48,.2,"steel",{rotZ:Gt}),...ra("valves",30.1,1.46,5.38,.44,"copper"),...ra("valves",30.6,1.76,5.4,.52,"red"),...ra("valves",31.1,1.46,5.38,.44,"copper"),ye("valves",30.6,.68,5.7,.24,.06,.24,"brass",{rotX:Gt}),us("valves",30.6,.68,5.74,.18,.18,"cloth"),...xi("valves",32.68,6.08,"pipe",.96,.52,"Overflow riser pipes humming steadily."),...xi("valves",33.18,6.38,"steel",.96,.52),ye("valves",32.92,1.14,6.22,.18,.24,.18,"glowAmber"),us("valves",32.3,.015,5.55,.95,.65,"dark",{rotX:-Gt}),..._n("valves",29.42,0,3.65,.68,.48,.56,"wood","Heavy brass pipe wrenches & spare bolts."),..._n("valves",33.22,0,3.65,.64,.44,.52,"crate"),...qn("valves",28.9,33.7,2.52,3.3,.24,"pipe"),...Hi("valves",33.48,3.36,.22),...Nn("valves",30.15,2.02,3.16,.82,.46),...At("valves",32.4,1.94,3.16,"glowAmber"),...At("valves",29.2,1.94,3.16,"glowAmber"),...ia("valves",30.6,4.95,3.16,"glowAmber"),dt("valves",29.15,5.15,.88,1.25,"dark"),dt("valves",31.3,3.55,1.15,.66,"hazard")],V1=[{room:"tenement",logId:"log_rent_warning",x:12.6,y:1.32,z:-6.48,wall:"n"},{room:"tenement",logId:"log_clinic_flyer",x:15,y:1.28,z:-6.48,wall:"n"},{room:"buck",logId:"log_buck_ious",x:14.8,y:1.28,z:-2.68,wall:"n"},{room:"cistern",logId:"log_cistern_seal",x:11.2,y:1.28,z:3.14,wall:"n"},{room:"sec_hall",logId:"log_staging_order",x:17.1,y:1.3,z:-6.48,wall:"n"},{room:"control",logId:"log_dispatch_14f0",x:30.3,y:1.32,z:-2.68,wall:"n"}];function W1(n){const e=[],t=Number(n.flags.act1_valves_found??0),i=!!n.flags.act1_valves_sold,s=n.flags.act1_claire,r=!!n.flags.act1_console_done;return(n.flags.act1_stage??"morning")==="complete"?e.push({id:"obj_main",title:"Floor 0 Complete · Lift F14",detail:"Cleared the Sump and ascended past Rust Bottom.",done:!0}):r?e.push({id:"obj_main",title:"Ride Lift F14 Upward",detail:"Head north from Pump Bay to Lift F14 & speak with Checker",done:!1}):s==="persuaded"||s==="defeated"?e.push({id:"obj_main",title:"Main Pressure Console",detail:"Use the Pressure Console in Control Chamber (east wing)",done:!1}):e.push({id:"obj_main",title:"Reach Control Chamber",detail:"Push east past Buck’s, Caisson, & Pump Bay to confront Inspector Claire",done:!1}),e.push({id:"obj_valves",title:`Salvage Copper Valves (${Math.min(2,t)}/2)`,detail:i?"Sold valves to Buck (+70¤)":t>=2?"Sell both copper valves to Buck in Buck’s Corner":"Find valves in Pipe Seam & Valve Floor (or Cistern)",done:i}),e.push({id:"obj_granny",title:"Granny Tang's Soup Stall",detail:n.flags.act1_has_noodle_bowl?"Bought hot noodles from Granny Tang":"Open Bunkhouse door east & speak with Granny Tang",done:!!n.flags.act1_has_noodle_bowl}),e.push({id:"obj_dignity",title:"Three Credits of Dignity",detail:n.flags.q_dignity==="paid"?"Paid off the F14 Scrapper levy (-20¤)":n.flags.q_dignity==="fought"?"Drove the F14 Scrapper out of Granny’s":"Confront or pay off the F14 Scrapper in Granny’s room",done:!!n.flags.q_dignity}),e.push({id:"obj_stash",title:"Locked Utility Stash",detail:n.lootedIds.includes("p3d_util_crate")?"Looted +65¤ & Salvaged Rivet Gun":n.flags.act1_cutter_hint?"Use chalk code 4-1-9 on the Utility Stash door":"Ask Old Valve-Cutter in Pipe Seam for the chalk code",done:n.lootedIds.includes("p3d_util_crate")}),e.push({id:"obj_sec",title:"Security Override",detail:n.flags.p3d_sec_hacked?"Weakened Pump Bay trooper & unlocked Lift back-stair":"Hack the Security Terminal north of Caisson Staging",done:!!n.flags.p3d_sec_hacked}),e.push({id:"obj_builder",title:"Dry Culvert Inscription",detail:n.readLogs?.includes("log_builder_scratches")?"Decoded carved bolt override for Control Flank Hatch":"Inspect the carved foundation wall south of Caisson",done:!!n.readLogs?.includes("log_builder_scratches")}),e}function xa(n,e){const t=n.perks.includes("scavenger")?1.3:1,i=Math.round(e*t);return n.money=Math.max(0,n.money+i),Vt(n),i}function Yu(n,e){return n.money<e?!1:(n.money-=e,Vt(n),!0)}function Pi(n,e){n.xp+=Math.max(0,Math.round(e));let t=!1;for(;n.xp>=fc(n.level);)n.xp-=fc(n.level),n.level+=1,t=!0;const i=ui(n);n.player.maxHp=i.maxHp,t?n.player.hp=i.maxHp:n.player.hp=Math.min(n.player.hp,i.maxHp),Vt(n);const s=Object.keys(Us).filter(a=>!n.perks.includes(a)),r=n.perks.length<n.level-1&&s.length>0;return{leveledUp:t,pendingPerk:r}}function Vo(n,e){return e==="med_stim"?(n.stims+=1,Vt(n),!0):ll[e]?(n.ownedItems.includes(e)||n.ownedItems.push(e),n.inventory.includes(e)||n.inventory.push(e),Vt(n),!0):!1}function X1(n,e){const t=ll[e];if(!t||!n.ownedItems.includes(e))return!1;if(t.slot==="weapon")n.equippedWeapon=e;else if(t.slot==="armor")n.equippedArmor=e;else return!1;const i=ui(n);return n.player.maxHp=i.maxHp,n.player.hp=Math.min(n.player.hp,i.maxHp),Vt(n),!0}function Rf(n,e){const t=ui(n);n.player.maxHp=t.maxHp;const i=Math.min(t.maxHp,n.player.hp);return n.player.hp=Math.min(t.maxHp,i+e),Vt(n),n.player.hp-i}function Cf(n){if(n.stims<=0)return null;const e=ui(n);return n.player.hp>=e.maxHp?0:(n.stims-=1,Rf(n,25))}function q1(n,e){if(n.perks.includes(e))return!1;n.perks.push(e);const t=ui(n);return n.player.maxHp=t.maxHp,e==="street_tough"&&(n.player.hp=Math.min(t.maxHp,n.player.hp+15)),Vt(n),!0}function Y1(n,e){const t=Sp[e];return t?(n.readLogs||(n.readLogs=[]),n.readLogs.includes(e)||(n.readLogs.push(e),Vt(n)),t):null}function $1(n){return Array.from(n).sort().join(",")}function Pf(n){const e=n.flags.p3d_visited;if(typeof e!="string"||!e.trim())return["bunk"];const t=e.split(",").map(i=>i.trim()).filter(Boolean);return t.includes("bunk")?t:["bunk",...t]}function Lf(n){const e=n.flags.p3d_doors;if(typeof e!="string"||!e.trim())return{};const t={};for(const i of e.split(",")){const[s,r]=i.split(":");s&&(r==="open"||r==="closed"||r==="locked")&&(t[s]=r)}return t}function K1(n){return Object.entries(n).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>`${e}:${t}`).join(",")}const Ca=6,Pa=5,el=1.06,tl={act1_extorter:{id:"act1_extorter",label:"F14 SCRAPPER",archetype:"scrapper",spritePath:"./art/sprites/act1_extorter.webp",room:"granny",originX:3.36,originZ:-2.12,enemyCell:{x:4,y:1},heroDefaultCell:{x:1,y:2},camFocus:{x:5.8,z:-.2,zoom:1.1},cover:[[0,0,"cover_full"],[1,0,"cover_full"],[2,0,"cover_full"],[2,3,"cover_half"],[3,3,"cover_half"]],defeatedFlag:"q_dignity",defeatedValue:"fought"},cis_drone:{id:"cis_drone",label:"SEC-DRONE",archetype:"drone",spritePath:"./art/drone.png",room:"cistern",originX:9.96,originZ:3.48,enemyCell:{x:4,y:1},heroDefaultCell:{x:0,y:2},camFocus:{x:12.6,z:5.1,zoom:1.08},cover:[[2,2,"cover_half"],[3,2,"cover_half"],[2,3,"cover_half"]],defeatedFlag:"p3d_cis_drone",defeatedValue:"defeated"},tun_striker:{id:"tun_striker",label:"BUREAU SCOUT",archetype:"striker",spritePath:"./art/sprites/enemy_striker.webp",room:"culvert",originX:16.36,originZ:3.48,enemyCell:{x:4,y:2},heroDefaultCell:{x:1,y:1},camFocus:{x:19,z:5.1,zoom:1.08},cover:[[2,3,"cover_half"],[3,3,"cover_half"],[1,2,"cover_half"]],defeatedFlag:"p3d_tun_striker",defeatedValue:"defeated"},dep_enforcer:{id:"dep_enforcer",label:"BUREAU TROOPER",archetype:"enforcer",spritePath:"./art/sprites/enemy_enforcer.webp",room:"pump_bay",originX:22.8,originZ:-2.12,enemyCell:{x:4,y:2},heroDefaultCell:{x:0,y:2},camFocus:{x:25.4,z:0,zoom:1.06},cover:[[1,0,"cover_full"],[3,2,"cover_full"],[2,1,"cover_half"]],defeatedFlag:"p3d_dep_enforcer",defeatedValue:"defeated",hpPenaltyFlag:"p3d_sec_hacked",hpPenalty:14},act1_claire:{id:"act1_claire",label:"INSPECTOR CLAIRE",archetype:"claire",spritePath:"./art/sprites/act1_claire.webp",room:"control",originX:28.96,originZ:-2.12,enemyCell:{x:3,y:1},heroDefaultCell:{x:0,y:2},camFocus:{x:31.3,z:0,zoom:1.1},cover:[[4,0,"cover_full"],[4,1,"cover_full"],[4,2,"cover_full"],[1,2,"cover_half"]],defeatedFlag:"act1_claire",defeatedValue:"defeated"}};function Ys(n,e,t){if(e<0||t<0||e>=Ca||t>=Pa)return"wall";for(const[i,s,r]of n.cover)if(i===e&&s===t)return r;return"floor"}function Bn(n,e,t){return{x:n.originX+e*el,z:n.originZ+t*el}}function Z1(n,e,t){const i=Math.max(0,Math.min(Ca-1,Math.round((e-n.originX)/el))),s=Math.max(0,Math.min(Pa-1,Math.round((t-n.originZ)/el)));if(Ys(n,i,s)==="floor")return{x:i,y:s};let r=n.heroDefaultCell,a=1/0;for(let o=0;o<Pa;o+=1)for(let l=0;l<Ca;l+=1){if(Ys(n,l,o)!=="floor")continue;const c=Bn(n,l,o),u=Math.hypot(c.x-e,c.z-t);u<a&&(a=u,r={x:l,y:o})}return r}function J1(n,e,t,i){const s=tl[e]??tl.act1_extorter,r=ui(n),a=Z1(s,t,i),o=Bn(s,a.x,a.y),l=yp(n,o.x,o.z);l.x=a.x,l.y=a.y,l.facing={x:1,y:0};const c=Bn(s,s.enemyCell.x,s.enemyCell.y),u=bp({id:s.id,archetype:s.archetype,group:s.room,x:s.enemyCell.x,y:s.enemyCell.y},c.x,c.z);s.hpPenaltyFlag&&n.flags[s.hpPenaltyFlag]&&s.hpPenalty&&(u.hp=Math.max(12,u.hp-s.hpPenalty)),u.facing={x:-1,y:0};const d={active:!0,encounter:s,turn:"player",hero:l,enemy:u,selectedSkill:"fire",reachable:new Map,preview:null,round:1,flankMult:r.flankMultiplier,enemyBusy:!1};return ji(d),d}function ji(n){const e=(i,s)=>Ys(n.encounter,i,s),t=(i,s)=>e(i,s)!=="floor"?!0:i===n.enemy.x&&s===n.enemy.y&&n.enemy.hp>0;n.reachable=n.turn==="player"&&n.hero.ap>0?Ep({x:n.hero.x,y:n.hero.y},n.hero.moveRange,(i,s)=>i===n.hero.x&&s===n.hero.y?!1:t(i,s)):new Map,n.preview=Q1(n)}function Q1(n){if(n.enemy.hp<=0)return null;const e=(t,i)=>Ys(n.encounter,t,i);if(n.selectedSkill==="emp"){const t=da(n.hero,n.enemy,e,n.flankMult,!0);return{...t,damage:Math.max(8,Math.round(t.damage*.9))}}if(n.selectedSkill==="overcharge"){const t=da(n.hero,n.enemy,e,n.flankMult,!1);return{...t,damage:Math.max(1,Math.round(t.damage*1.45))}}if(n.selectedSkill==="disruptor"){const t=da(n.hero,n.enemy,e,n.flankMult,!1);return{...t,damage:Math.max(1,Math.round(t.damage*.75))}}return n.selectedSkill==="stim"?null:da(n.hero,n.enemy,e,n.flankMult,!1)}function j1(n){for(const e of Object.keys(n.cooldowns)){const t=e,i=(n.cooldowns[t]??0)-1;i<=0?delete n.cooldowns[t]:n.cooldowns[t]=i}}function eM(n){const e=(i,s)=>Ys(n.encounter,i,s),t=(i,s)=>e(i,s)!=="floor"?!0:i===n.hero.x&&s===n.hero.y&&n.hero.hp>0;return Tp(n.enemy,[n.hero],t,e)}function tM(n){const e=(t,i)=>Ys(n.encounter,t,i);return da(n.enemy,n.hero,e,1.25,!1)}const hl=document.getElementById("scene-canvas"),Eh=document.getElementById("fps-readout"),$u=document.getElementById("room-title"),nM=document.getElementById("hud-vitals"),Th=document.getElementById("hp-fill"),iM=document.getElementById("hp-text"),sM=document.getElementById("money-text"),rM=document.getElementById("lvl-text"),ou=document.getElementById("btn-sfx"),aM=document.getElementById("btn-menu"),oM=document.getElementById("menu-dot"),Df=document.getElementById("float-layer"),nc=document.getElementById("fx-flash"),ic=document.getElementById("toast"),If=document.getElementById("dlg-card"),$n=document.getElementById("dlg-port"),lM=document.getElementById("dlg-speaker"),cM=document.getElementById("dlg-line"),wh=document.getElementById("dlg-actions"),Ah=document.getElementById("combat-bar"),Rh=document.getElementById("combat-turn"),Ch=document.getElementById("combat-ap"),cs=document.getElementById("combat-preview"),lu=document.getElementById("btn-c-fire"),Wo=document.getElementById("btn-c-emp"),cu=document.getElementById("btn-c-ow"),uu=document.getElementById("btn-c-stim"),Nf=document.getElementById("btn-c-end"),nl=document.getElementById("sheet-backdrop"),Yn=document.getElementById("sheet-body"),uM=document.getElementById("btn-sheet-close"),Uf=Array.from(document.querySelectorAll(".tab-btn[data-tab]"));let sc=null;function ke(n){ic.textContent=n,ic.classList.add("show"),sc!==null&&window.clearTimeout(sc),sc=window.setTimeout(()=>ic.classList.remove("show"),2600)}let Xo=0;function vs(n,e,t,i){const s=Xo+=1,r=`./art/portraits/${e}.webp`;$n.style.visibility="hidden",$n.onload=()=>{s===Xo&&($n.style.visibility="visible")},$n.onerror=()=>{s===Xo&&($n.style.visibility="hidden")},$n.removeAttribute("src"),$n.src=r,$n.complete&&$n.naturalWidth>0&&($n.style.visibility="visible"),lM.textContent=n,cM.textContent=t,wh.innerHTML="";for(const a of i){const o=document.createElement("button");o.className=`dlg-btn${a.accent?` ${a.accent}`:""}`,o.textContent=a.label,o.addEventListener("click",l=>{l.stopPropagation(),hi(),Mt(),a.onClick()}),wh.appendChild(o)}If.classList.add("open")}function je(){Xo+=1,$n.removeAttribute("src"),$n.style.visibility="hidden",If.classList.remove("open")}const va=(()=>{const n=Math.min(window.devicePixelRatio||1,1.5),e=[n];return n>1.25&&e.push(1.25),e[e.length-1]>1&&e.push(1),e})();let _r=0;const Ft=new c1({canvas:hl,antialias:!1,powerPreference:"high-performance"});Ft.setPixelRatio(va[_r]);Ft.setSize(window.innerWidth,window.innerHeight);Ft.shadowMap.enabled=!0;Ft.shadowMap.type=ga;Ft.shadowMap.autoUpdate=!1;Ft.toneMapping=Tu;Ft.toneMappingExposure=1.48;let Gi=!0,du=0;const ts=new Um;ts.background=new Ke(988964);const dM=new Uu(988964,.015);ts.fog=dM;const Ph=9.2,ft=new Hu(-5,5,5,-5,.5,110),hM=new N(-8.4,9.2,10.6),Ku={iso:{offset:new N(-8.4,9.2,10.6)}},$s=new N(.05,0,-.05);ft.position.copy($s).add(hM);const Ot=new d1(ft,hl);Ot.target.set($s.x+1,.95,$s.z);Ot.enableDamping=!0;Ot.dampingFactor=.09;Ot.enablePan=!0;Ot.maxPolarAngle=Math.PI*.46;Ot.minPolarAngle=Math.PI*.14;Ot.minZoom=.5;Ot.maxZoom=2.1;Ot.update();let ds=null,Zu=0;Ot.addEventListener("start",()=>{ds=null,Zu=performance.now()+500});Ot.addEventListener("change",()=>{Zu=performance.now()+450});function Ff(){const n=window.innerWidth/Math.max(1,window.innerHeight),e=n<.7?Ph/Math.max(.58,n*1.18):Ph;ft.left=-e*n/2,ft.right=e*n/2,ft.top=e/2,ft.bottom=-e/2,ft.updateProjectionMatrix()}Ff();const rc=A1(1,1),Lh=R1(1,1),il=C1(),fM=Xa(4608350,.28,!1),pM=Xa(5397608,.34,!1),mM=Xa(9319206,.35,!1),Of=Xa(10116146,.28,!1),Mi=Xa(6581880,.18,!1),gM=P1(1,1,!1),_M=L1(),xM=D1(),vM=I1(),MM=F1(),SM=N1(),zf=U1(),yM=new cl({map:rc.map,bumpMap:rc.bumpMap,bumpScale:.035,roughnessMap:rc.roughnessMap,roughness:.9,metalness:.08,vertexColors:!0}),bM=new cl({map:Lh.map,bumpMap:Lh.bumpMap,bumpScale:.045,roughness:.89,metalness:.08,vertexColors:!0}),EM=new cl({map:il.map,bumpMap:il.bumpMap,bumpScale:.065,roughness:.66,metalness:.54}),TM=new cl({map:il.map,bumpMap:il.bumpMap,bumpScale:.065,color:10259322,roughness:.68,metalness:.62}),wM=new Nt({vertexColors:!0}),Ue=new Nt({map:fM.map,color:13687010}),ns=new Nt({map:pM.map,color:14081251}),Nr=new Nt({map:Of.map,color:15716276}),AM=new Nt({map:gM.map}),La=new Nt({map:_M}),Bf=new Nt({map:xM}),Xr=new Nt({map:Mi.map,color:9532247}),kf=new Nt({map:Mi.map,color:7823942}),Ju=new Nt({map:Mi.map,color:15250741}),Hf=new Nt({map:mM.map}),Qu=new Nt({map:MM}),ju=new Nt({map:vM}),Gf=new Nt({color:2282478,emissive:947344,emissiveIntensity:.72,transparent:!0,opacity:.74}),RM=new rt({vertexColors:!0}),Cn=new rt({visible:!1}),Vf=new rt({map:SM,transparent:!0,depthWrite:!1,opacity:.8}),CM=new rt({color:4906624}),PM=new rt({color:16498468}),LM=new rt({color:16478597}),Wf=n=>n==="open"?CM:n==="locked"?LM:PM;function ed(n,e,t){const i=n.getAttribute("uv");if(!i)return n;for(let s=0;s<i.count;s+=1)i.setXY(s,i.getX(s)*e,i.getY(s)*t);return i.needsUpdate=!0,n}function qa(n,e){const t=n.getAttribute("position"),i=new Ke(e),s=new Float32Array(t.count*3);for(let r=0;r<t.count;r+=1)s[r*3]=i.r,s[r*3+1]=i.g,s[r*3+2]=i.b;return n.setAttribute("color",new Ci(s,3)),n}function be(n,e,t,i,s,r,a,o=!1,l=!0){const c=new ve(new xt(n,e,t),i);return c.position.set(s,r,a),c.castShadow=o,c.receiveShadow=l,c}function hr(n,e,t,i,s,r,a,o,l,c){const u=new xt(n,e,t);ed(u,l,c),qa(u,i);const d=new ve(u,bM);return d.position.set(s,r,a),d.castShadow=o,d.receiveShadow=!0,d}function Ur(n){n.updateMatrixWorld(!0);const e=n.matrixWorld.clone().invert(),t=new Map,i=new yt,s=r=>{if(r!==n&&r.userData.noMerge)return;if(r instanceof ve&&!Array.isArray(r.material)&&r.material!==Cn){const o=r.material,l=`${o.uuid}|${r.castShadow?1:0}|${r.receiveShadow?1:0}`;let c=t.get(l);c||(c={mat:o,cast:r.castShadow,recv:r.receiveShadow,geoms:[],sources:[]},t.set(l,c));const u=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();i.multiplyMatrices(e,r.matrixWorld),u.applyMatrix4(i),u.getAttribute("normal")||u.computeVertexNormals();const d=u.getAttribute("position").count;u.getAttribute("uv")||u.setAttribute("uv",new Ci(new Float32Array(d*2),2));const h="vertexColors"in o&&!!o.vertexColors;h&&!u.getAttribute("color")?qa(u,16777215):!h&&u.getAttribute("color")&&u.deleteAttribute("color");for(const _ of Object.keys(u.attributes))_!=="position"&&_!=="normal"&&_!=="uv"&&!(h&&_==="color")&&u.deleteAttribute(_);c.geoms.push(u),c.sources.push(r);return}const a=[...r.children];for(const o of a)s(o)};s(n);for(const r of t.values()){if(r.sources.length<=1){for(const l of r.geoms)l.dispose();continue}const a=E1(r.geoms,!1);for(const l of r.geoms)l.dispose();if(!a)continue;const o=new ve(a,r.mat);o.castShadow=r.cast,o.receiveShadow=r.recv,n.add(o);for(const l of r.sources)l.parent?.remove(l),l.geometry.dispose()}}const xr=3.15,vi=.46,zs=.58,Ct=2.34,Ut=[],zn=new _t;ts.add(zn);const $e=Object.fromEntries(Wr.map(n=>[n.id,new _t]));for(const n of Object.values($e))n.userData.noMerge=!0,zn.add(n);const Qt=new Set(["bunk"]),di={};for(const n of xs)di[n.id]=n.initialState;let F=wp();for(const n of Pf(F))n in $e&&Qt.add(n);const DM=Lf(F);for(const n of xs){if(n.sealedPreview)continue;const e=DM[n.id];(e==="open"||e==="closed"||e==="locked")&&(di[n.id]=e)}let Er=!!F.flags.act1_cutter_hint,Tr=F.lootedIds.includes("p3d_bunk_crate"),wr=F.lootedIds.includes("p3d_util_crate"),Ar="gear",W=null,Ao=0;function Xf(){const n=Object.keys(Us).filter(e=>!F.perks.includes(e));return F.perks.length<F.level-1&&n.length>0}function fn(){const n=ui(F);F.player.maxHp=n.maxHp,F.player.hp=Math.min(n.maxHp,F.player.hp);const e=W?W.hero.hp:F.player.hp,t=Math.max(0,Math.min(100,e/Math.max(1,n.maxHp)*100));Th.style.width=`${t}%`,Th.style.background=t<=30?"#f43f5e":t<=60?"#f59e0b":"#22c55e",iM.textContent=`${e}/${n.maxHp}`,sM.textContent=`${F.money}¤`,rM.textContent=`LV${F.level}`,oM.classList.toggle("show",Xf())}function qf(){const n=Oh();ou.textContent=n?"MUTE":"SFX",ou.classList.toggle("muted",n)}qf();fn();function td(){F.flags.p3d_visited=$1(Qt),F.flags.p3d_doors=K1(di),Vt(F)}function IM(n){let e=n;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}const fl=[];function Yf(n,e,t=!0){qa(n,e);const i=new ve(n,wM);return i.receiveShadow=t,i}function Ms(n,e,t,i,s,r,a,o=!0){const l=Yf(new xt(n,e,t),i,o);return l.position.set(s,r,a),l}function Ks(n,e){return qa(n,e),new ve(n,RM)}function Ro(n,e,t,i,s){return Ms(n,.1,e,2503492,t,i,s,!0)}function nt(n){const{axis:e,pos:t,min:i,max:s,tintHex:r,rooms:a,cutouts:o=[],shouldCut:l,decorateUpper:c}=n,u=new _t;u.userData.noMerge=!0;const d=new _t;d.userData.noMerge=!0;const h=[...o].sort((b,w)=>b.center-w.center),_=[];let x=i;for(const b of h)b.center-b.width/2>x&&_.push([x,b.center-b.width/2]),x=b.center+b.width/2;s>x&&_.push([x,s]);const f=xr-vi,m=.42;for(const[b,w]of _){const y=w-b,g=(b+w)/2,E=Math.max(.4,y*m);e==="x"?(u.add(hr(y,vi,Jt,r,g,vi/2,t,!1,E,.24)),u.add(Ro(y+.02,Jt+.04,g,vi+.05,t)),d.add(hr(y,f,Jt,r,g,vi+f/2,t,!0,E,1.38))):(u.add(hr(Jt,vi,y,r,t,vi/2,g,!1,E,.24)),u.add(Ro(Jt+.04,y+.02,t,vi+.05,g)),d.add(hr(Jt,f,y,r,t,vi+f/2,g,!0,E,1.38)))}const p=xr-Ct;for(const b of h){const w=Math.max(.4,b.width*m);e==="x"?(d.add(hr(b.width,p,Jt,r,b.center,Ct+p/2,t,!0,w,.42)),d.add(be(.11,Ct+.06,Jt+.08,Ue,b.center-b.width/2,Ct/2,t,!1,!0)),d.add(be(.11,Ct+.06,Jt+.08,Ue,b.center+b.width/2,Ct/2,t,!1,!0)),d.add(be(b.width+.22,.13,Jt+.1,Ue,b.center,Ct+.04,t,!1,!0)),u.add(be(b.width,.018,Jt+.12,La,b.center,.009,t,!1,!0))):(d.add(hr(Jt,p,b.width,r,t,Ct+p/2,b.center,!0,w,.42)),d.add(be(Jt+.08,Ct+.06,.11,Ue,t,Ct/2,b.center-b.width/2,!1,!0)),d.add(be(Jt+.08,Ct+.06,.11,Ue,t,Ct/2,b.center+b.width/2,!1,!0)),d.add(be(Jt+.1,.13,b.width+.22,Ue,t,Ct+.04,b.center,!1,!0)),u.add(be(Jt+.12,.018,b.width,La,t,.009,b.center,!1,!0)))}const S=s-i+.04,A=(i+s)/2;return e==="x"?d.add(Ro(S,Jt+.06,A,xr+.05,t)):d.add(Ro(Jt+.06,S,t,xr+.05,A)),c&&c(d),zn.add(u),zn.add(d),fl.push({rooms:a,curb:u,upper:d,allowed:!0,shouldCut:l,curCut:0}),d}function pn(n,e,t,i,s,r,a,o,l=0){const c=t-e,u=s-i,d=(e+t)/2,h=(i+s)/2,_=$e[n],x=new Yt(c,u).toNonIndexed();x.rotateX(-Math.PI/2),x.translate(d,l,h),ed(x,a,o),qa(x,r);const f=new ve(x,yM);f.receiveShadow=!0,f.userData={kind:"floor",noMerge:!0},_.add(f),Ut.push(f),_.add(Ms(c,zs,u,1844272,d,-zs/2+l-.002,h,!0))}pn("bunk",-2.82,2.61,-3.12,3.12,15921387,3,3,0);pn("granny",2.61,9.62,-3.12,3.12,15262424,4,3,0);pn("util",2.4,5.09,-6.92,-2.7,13226198,2,2,-.002);pn("pipe",5.09,9.62,-6.92,-2.7,13226198,3,2,-.002);pn("filter",-2.82,9.62,2.7,7.62,14213094,7,3,-.002);function is(n,e,t,i,s,r,a,o){const l=new xt(e,.02,t);ed(l,a,o);const c=new ve(l,AM);c.position.set(i,s,r),c.receiveShadow=!0,$e[n].add(c)}is("granny",5.6,.96,6,.01,-.05,4,2);is("filter",10.6,.92,3.4,.01,5.15,8,1);$e.bunk.add(Ms(.95,.02,1.32,2503492,1.88,.012,0,!0));$e.bunk.add(Ms(1.9,.022,.95,4140580,-.95,.013,-1.08,!0));const NM=[["filter",-2.55,7.35],["filter",9.35,7.35],["filter",3.4,7.35],["bunk",-2.55,-2.9],["pipe",9.35,-6.65]];for(const[n,e,t]of NM){const i=$e[n];i.add(Ms(.76,13,.76,1844272,e,-zs-6.5,t,!1)),i.add(be(.92,.28,.92,Ue,e,-zs-.14,t,!1,!1)),i.add(be(.88,.2,.88,Ue,e,-zs-2.9,t,!1,!1))}const Jn=(n,e)=>t=>n*-t.x+e*-t.z>.22,fi=(n,e=.22)=>(t,i,s)=>s>=n&&-t.z<-e||s<n&&-t.z>e,Qn=(n,e=.22)=>(t,i)=>i<n&&-t.x>e||i>=n&&-t.x<-e,UM=nt({axis:"x",pos:-2.91,min:-2.82,max:2.82,tintHex:16777215,rooms:["bunk","util"],shouldCut:fi(-2.91),decorateUpper:n=>{const e=new ve(new Yt(.78,.48),Qu);e.position.set(.85,2.15,-2.62),n.add(be(.92,.62,.09,Ue,.85,2.15,-2.67),e);const t=new ve(new Yt(.32,.4),ju);t.position.set(.34,1.56,-2.685),n.add(t);const i=new ve(new xt(.68,.72,.36),Cn);i.position.set(.34,1.56,-2.64),i.userData={kind:"log",logId:"log_tally",noMerge:!0},n.add(i),Ut.push(i),n.add(be(1.15,.05,.24,Ue,-1.25,2.16,-2.58));const s=new ve(new pt(.125,.125,4.8,10),ns);s.rotation.z=Math.PI/2,s.position.set(0,2.74,-2.48),n.add(s);for(const r of[-1.7,-.35,1.56]){const a=new ve(new pt(.175,.175,.08,10),Ue);a.rotation.z=Math.PI/2,a.position.set(r,2.74,-2.48),n.add(a),n.add(be(.09,.26,.22,Ue,r,2.74,-2.59))}}}),Zs=new _t;Zs.userData.noMerge=!0;Zs.add(be(.24,.4,.08,Ue,1.15,2.58,-2.66,!1,!1));Zs.add(be(.09,.09,1.24,Ue,1.15,2.64,-2.06,!1,!1));const $f=be(.06,.06,.8,Ue,1.15,2.41,-2.35,!1,!1);$f.rotation.x=-.58;Zs.add($f);const es=new _t;es.userData.noMerge=!0;es.position.set(1.15,2.6,-1.5);es.add(be(.028,.44,.028,Ue,0,-.22,0,!1,!1));es.add(new ve(new pt(.08,.16,.1,8),Ue).translateY(-.44));es.add(Ks(new Wa(.075,8,8),16707722).translateY(-.56));Zs.add(es);UM.add(Zs);nt({axis:"z",pos:-2.61,min:-2.7,max:2.7,tintHex:16777215,rooms:["bunk"],shouldCut:Jn(-1,0)});const Dh=nt({axis:"z",pos:2.61,min:-2.7,max:2.7,tintHex:16777215,rooms:["bunk","granny"],cutouts:[{center:0,width:1.44}],shouldCut:(n,e,t)=>t<2.91?Qn(2.61)(n,e):-n.x>.22,decorateUpper:n=>{n.add(be(.08,.09,3.2,Ue,2.33,Ct+.12,.72,!1,!1));const e=new ve(new pt(.11,.11,xr+.4,10),ns);e.position.set(2.2,xr/2,-2.44),n.add(e)}}),FM=nt({axis:"x",pos:-2.91,min:2.82,max:9.62,tintHex:16777215,rooms:["granny","pipe"],cutouts:[{center:7.3,width:1.42}],shouldCut:fi(-2.91),decorateUpper:n=>{n.add(be(3.1,.09,.08,Ue,8,Ct+.12,-2.63,!1,!1))}});nt({axis:"x",pos:-6.71,min:2.4,max:5.09,tintHex:12761262,rooms:["util"],shouldCut:Jn(0,-1),decorateUpper:n=>{const e=new ve(new pt(.16,.16,2.2,10),ns);e.rotation.z=Math.PI/2,e.position.set(4,2.42,-6.28),n.add(e)}});nt({axis:"x",pos:-6.71,min:5.09,max:9.62,tintHex:12761262,rooms:["pipe"],shouldCut:Jn(0,-1),decorateUpper:n=>{const e=new ve(new pt(.16,.16,4,10),ns);e.rotation.z=Math.PI/2,e.position.set(7.1,2.42,-6.28),n.add(e);for(const s of[6.8,8.3]){const r=new ve(new pt(.06,.06,.42,8),Nr);r.position.set(s,1.5,-6.18),n.add(r);const a=new ve(new Hr(.24,.045,6,12),Nr);a.position.set(s,1.5,-5.94),n.add(a)}const t=new ve(new Yt(.36,.44),ju);t.position.set(5.9,1.62,-6.48),n.add(t);const i=new ve(new xt(.72,.78,.36),Cn);i.position.set(5.9,1.62,-6.42),i.userData={kind:"log",logId:"log_flush_schedule",noMerge:!0},n.add(i),Ut.push(i)}});nt({axis:"z",pos:2.61,min:-6.5,max:-3.12,tintHex:12761262,rooms:["util"],shouldCut:Jn(-1,0)});const OM=nt({axis:"z",pos:9.41,min:-6.5,max:-3.12,tintHex:12761262,rooms:["pipe","tenement"],cutouts:[{center:-4.85,width:1.36}],shouldCut:(n,e,t)=>t<-2.91&&Qn(9.41)(n,e)}),zM=nt({axis:"z",pos:5.09,min:-6.5,max:-3.12,tintHex:12761262,rooms:["pipe","util"],cutouts:[{center:-4.65,width:1.32}],shouldCut:(n,e,t)=>t<-2.91&&(e<5.09&&-n.x>.22||e>=5.09&&-n.x<-.22&&di.d_pipe_util==="open")}),BM=nt({axis:"z",pos:9.41,min:-2.7,max:2.7,tintHex:16777215,rooms:["granny","buck"],cutouts:[{center:.2,width:1.44}],shouldCut:Qn(9.41),decorateUpper:n=>{const e=new ve(new Yt(.84,.52),Qu);e.rotation.y=-Math.PI/2,e.position.set(9.18,2.05,-1.65),n.add(e)}});nt({axis:"x",pos:2.91,min:-2.82,max:2.61,tintHex:16777215,rooms:["bunk","filter"],shouldCut:fi(2.91)});nt({axis:"x",pos:2.91,min:2.61,max:9.62,tintHex:16777215,rooms:["granny","filter"],cutouts:[{center:4.55,width:1.62}],shouldCut:fi(2.91)});nt({axis:"z",pos:-2.61,min:2.7,max:7.62,tintHex:16777215,rooms:["filter"],shouldCut:Jn(-1,0)});const kM=nt({axis:"z",pos:9.41,min:2.7,max:7.62,tintHex:16777215,rooms:["filter","cistern"],cutouts:[{center:5.15,width:1.42}],shouldCut:Qn(9.41)});for(const n of[-2.4,-.4,1.6,3.6,5.6,7.6,9.2])$e.filter.add(be(.06,.96,.06,Ue,n,.48,7.36,!1,!1));$e.filter.add(be(11.8,.06,.06,Ue,3.4,.96,7.36,!1,!1));$e.filter.add(be(11.8,.04,.04,Ue,3.4,.48,7.36,!1,!1));for(const n of[-2.8,9.85]){const e=new ve(new pt(.28,.28,17,10),ns);e.position.set(n,-8.85,6.2),$e.filter.add(e);const t=new ve(new pt(.36,.36,.22,10),Ue);t.position.set(n,-.32,6.2),$e.filter.add(t);const i=be(n<0?.48:.62,.24,.24,Ue,n<0?n+.2:n-.28,-.32,6.2,!1,!1);$e.filter.add(i);for(let s=-14.5;s<=-2.5;s+=2.6){const r=new ve(new pt(.36,.36,.12,10),Ue);r.position.set(n,s,6.2),$e.filter.add(r)}}pn("tenement",9.41,15.81,-6.92,-2.91,13945794,4,2,-.002);pn("sec_hall",15.81,22.23,-6.92,-2.91,13291736,4,2,-.002);pn("lift",22.23,28.82,-6.92,-2.91,15261648,4,2,-.002);pn("buck",9.41,15.81,-2.91,2.91,15130064,4,3,0);pn("caisson",15.81,22.23,-2.91,2.91,13883615,4,3,0);pn("pump_bay",22.23,28.61,-2.91,2.91,14274500,4,3,0);pn("control",28.61,34.22,-2.91,2.91,14341592,3,3,0);pn("cistern",9.41,15.81,2.91,7.62,12504520,4,3,-.002);pn("culvert",15.81,22.23,2.91,7.62,12897492,4,3,-.002);pn("medbay",22.23,28.61,2.91,7.62,14472664,4,3,-.002);pn("valves",28.61,34.22,2.91,7.62,13946818,3,3,-.002);is("buck",5.2,.86,12.6,.01,.2,4,1);is("caisson",5.4,.9,19,.01,.2,4,1);is("pump_bay",5.2,.92,25.4,.01,0,4,1);is("cistern",5.2,.78,12.6,.01,3.85,4,1);is("culvert",5.2,.78,19,.01,5.15,4,1);is("medbay",5,.78,25.4,.01,5.15,4,1);is("valves",4.4,.78,31.3,.01,5.15,4,1);for(const[n,e,t]of[["cistern",15.8,7.35],["culvert",22.2,7.35],["medbay",28.6,7.35],["valves",33.9,7.35],["lift",28.5,-6.65],["control",33.9,-2.9]]){const i=$e[n];i.add(Ms(.74,13,.74,1844272,e,-zs-6.5,t,!1)),i.add(be(.9,.26,.9,Ue,e,-zs-.13,t,!1,!1))}for(const[n,e,t]of[["cistern",9.6,15.8],["culvert",15.8,22.2],["medbay",22.2,28.6],["valves",28.6,33.9]]){const i=$e[n],s=t-e,r=(e+t)/2;for(let a=e+.4;a<t;a+=1.9)i.add(be(.06,.96,.06,Ue,a,.48,7.36,!1,!1));i.add(be(s,.06,.06,Ue,r,.96,7.36,!1,!1)),i.add(be(s,.04,.04,Ue,r,.48,7.36,!1,!1))}nt({axis:"x",pos:-6.71,min:9.41,max:15.81,tintHex:12761262,rooms:["tenement"],shouldCut:Jn(0,-1)});nt({axis:"x",pos:-6.71,min:15.81,max:22.23,tintHex:12042444,rooms:["sec_hall"],shouldCut:Jn(0,-1)});nt({axis:"x",pos:-6.71,min:22.23,max:28.82,tintHex:14207144,rooms:["lift"],shouldCut:Jn(0,-1)});nt({axis:"z",pos:28.61,min:-6.92,max:-2.91,tintHex:14207144,rooms:["lift"],shouldCut:Jn(1,0)});nt({axis:"x",pos:-2.91,min:28.61,max:34.22,tintHex:13022392,rooms:["control"],shouldCut:Jn(0,-1)});nt({axis:"z",pos:34.01,min:-2.91,max:2.91,tintHex:13022392,rooms:["control"],shouldCut:Jn(1,0)});nt({axis:"z",pos:34.01,min:2.91,max:7.62,tintHex:12893352,rooms:["valves"],shouldCut:Jn(1,0)});const HM=nt({axis:"x",pos:-2.91,min:9.62,max:15.81,tintHex:14340290,rooms:["tenement","buck"],cutouts:[{center:10.6,width:1.42}],shouldCut:fi(-2.91)}),GM=nt({axis:"x",pos:-2.91,min:15.81,max:22.23,tintHex:13160408,rooms:["sec_hall","caisson"],cutouts:[{center:19,width:1.56}],shouldCut:fi(-2.91)}),VM=nt({axis:"x",pos:-2.91,min:22.23,max:28.61,tintHex:14470064,rooms:["lift","pump_bay"],cutouts:[{center:25.4,width:1.4}],shouldCut:fi(-2.91)}),WM=nt({axis:"x",pos:2.91,min:9.62,max:15.81,tintHex:13160393,rooms:["buck","cistern"],cutouts:[{center:12.6,width:1.62}],shouldCut:fi(2.91)}),XM=nt({axis:"x",pos:2.91,min:15.81,max:22.23,tintHex:12897492,rooms:["caisson","culvert"],cutouts:[{center:19,width:1.62}],shouldCut:fi(2.91)}),qM=nt({axis:"x",pos:2.91,min:22.23,max:28.61,tintHex:13616328,rooms:["pump_bay","medbay"],cutouts:[{center:25.4,width:1.42}],shouldCut:fi(2.91)}),YM=nt({axis:"x",pos:2.91,min:28.61,max:34.01,tintHex:13285556,rooms:["control","valves"],cutouts:[{center:31.3,width:1.38}],shouldCut:fi(2.91)}),$M=nt({axis:"z",pos:15.81,min:-6.5,max:-3.12,tintHex:12765394,rooms:["tenement","sec_hall"],cutouts:[{center:-4.8,width:1.38}],shouldCut:Qn(15.81)}),KM=nt({axis:"z",pos:15.81,min:-2.7,max:2.7,tintHex:14209220,rooms:["buck","caisson"],cutouts:[{center:.2,width:1.46}],shouldCut:Qn(15.81)}),ZM=nt({axis:"z",pos:15.81,min:3.12,max:7.62,tintHex:12372164,rooms:["cistern","culvert"],cutouts:[{center:5.15,width:1.42}],shouldCut:Qn(15.81)}),JM=nt({axis:"z",pos:22.23,min:-6.5,max:-3.12,tintHex:13682360,rooms:["sec_hall","lift"],cutouts:[{center:-4.8,width:1.38}],shouldCut:Qn(22.23)}),QM=nt({axis:"z",pos:22.23,min:-2.7,max:2.7,tintHex:13682878,rooms:["caisson","pump_bay"],cutouts:[{center:.2,width:1.48}],shouldCut:Qn(22.23)}),jM=nt({axis:"z",pos:22.23,min:3.12,max:7.62,tintHex:13157578,rooms:["culvert","medbay"],cutouts:[{center:5.15,width:1.42}],shouldCut:Qn(22.23)}),eS=nt({axis:"z",pos:28.61,min:-2.7,max:2.7,tintHex:13285560,rooms:["pump_bay","control"],cutouts:[{center:0,width:1.46}],shouldCut:Qn(28.61)}),tS=nt({axis:"z",pos:28.61,min:3.12,max:7.62,tintHex:13353656,rooms:["medbay","valves"],cutouts:[{center:5.15,width:1.42}],shouldCut:Qn(28.61)}),nS={steel:Ue,copper:Nr,pipe:ns,wood:Xr,awning:kf,crate:Ju,dark:new Nt({map:Mi.map,color:3885145}),hazard:La,toxic:new rt({color:1096065,transparent:!0,opacity:.78}),cyan:Gf,red:Hf,amber:new Nt({map:Mi.map,color:14257707}),brass:new Nt({map:Of.map,color:15122024}),rust:new Nt({map:Mi.map,color:9065022}),olive:new Nt({map:Mi.map,color:6056792}),teal:new Nt({map:Mi.map,color:3894901}),slate:new Nt({map:Mi.map,color:6451844}),blanket:Bf,cloth:new Nt({map:Mi.map,color:13617594}),vent:Qu,glowAmber:new rt({color:16638023}),glowOrange:new rt({color:16347926}),glowCyan:new rt({color:3718648}),glowRed:new rt({color:16478597}),glowGreen:new rt({color:4906624})},Da=new Map,pl=new Map;for(const n of G1){const e=$e[n.room],t=nS[n.mat]??Ue;let i;if(n.shape==="cyl"){const s=new pt(n.w*.5,n.d*.5,n.h,10);i=new ve(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!!n.castShadow,i.receiveShadow=!0}else if(n.shape==="torus"){const s=new Hr(n.w*.5,n.h*.5,6,12);i=new ve(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!!n.castShadow,i.receiveShadow=!0}else if(n.shape==="plane"){const s=new Yt(n.w,n.h);i=new ve(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!1,i.receiveShadow=!0}else i=be(n.w,n.h,n.d,t,n.x,n.y,n.z,!!n.castShadow,!0);if(n.rotX&&(i.rotation.x=n.rotX),n.rotY&&(i.rotation.y=n.rotY),n.rotZ&&(i.rotation.z=n.rotZ),n.inspect&&(i.userData={kind:"inspect",text:n.inspect,noMerge:!0},Ut.push(i)),n.pickupId){i.userData={kind:"pickup",pickupId:n.pickupId,noMerge:!0},Ut.push(i);const s=new ve(new xt(Math.max(.95,n.w+.3),Math.max(1.2,n.h+.3),Math.max(.95,n.d+.3)),Cn);s.position.set(n.x,n.y,n.z),s.userData={kind:"pickup",pickupId:n.pickupId,noMerge:!0},e.add(s),Ut.push(s),pl.set(n.pickupId,i)}if(n.crateLoot){i.userData={kind:"extra_crate",crate:n.crateLoot,noMerge:!0},Ut.push(i);const s=be(n.w+.04,.08,n.d+.04,Ue,n.x,n.y+n.h/2+.04,n.z,!1,!0);s.userData.noMerge=!0,e.add(s),Da.set(n.crateLoot.id,{lid:s,baseRotX:0,open:F.lootedIds.includes(n.crateLoot.id),bump:0});const r=new ve(new xt(1.1,1.05,1.1),Cn);r.position.set(n.x,n.y+.15,n.z),r.userData={kind:"extra_crate",crate:n.crateLoot,noMerge:!0},e.add(r),Ut.push(r)}e.add(i)}const Ya=new ve(new Hr(.26,.06,6,12),Nr);Ya.position.set(6.8,1.05,-5.55);Ya.userData={kind:"pickup",pickupId:"valve_1",noMerge:!0};$e.pipe.add(Ya);Ut.push(Ya);const ml=new ve(new xt(.95,1.2,.95),Cn);ml.position.set(6.8,1.05,-5.55);ml.userData={kind:"pickup",pickupId:"valve_1",noMerge:!0};$e.pipe.add(ml);Ut.push(ml);pl.set("valve_1",Ya);for(const n of V1){const e=new ve(new Yt(.34,.42),ju);e.position.set(n.x,n.y,n.z),e.userData.noMerge=!0,$e[n.room].add(e);const t=new ve(new xt(.76,.84,.42),Cn);t.position.set(n.x,n.y,n.z+.06),t.userData={kind:"log",logId:n.logId,noMerge:!0},$e[n.room].add(t),Ut.push(t)}const qr=new Map,iS={d_bunk_granny:Dh,d_granny_pipe:FM,d_pipe_util:zM,d_granny_filter:Dh,d_pipe_tenement:OM,d_granny_buck:BM,d_filter_cistern:kM,d_tenement_buck:HM,d_buck_cistern:WM,d_tenement_sec:$M,d_buck_caisson:KM,d_cistern_culvert:ZM,d_sec_caisson:GM,d_caisson_culvert:XM,d_sec_lift:JM,d_caisson_pump:QM,d_culvert_medbay:jM,d_lift_pump:VM,d_pump_medbay:qM,d_pump_control:eS,d_medbay_valves:tS,d_control_valves:YM};for(const n of xs){const e=di[n.id],t=Wf(e),i=[],s=iS[n.id],r=[...n.rooms],a=new _t;a.userData.noMerge=!0,zn.add(a);const o=new ve(new xt(n.axis==="x"?n.width+.18:.68,Ct,n.axis==="z"?n.width+.18:.68),Cn);o.position.set(n.x,Ct/2,n.z),o.userData={kind:"door",doorId:n.id,noMerge:!0},a.add(o),Ut.push(o);let l=null;if(s&&n.initialState!=="open"){const u=n.axis==="x"?be(.28,.09,.08,t,n.x,Ct+.04,n.z+.25,!1,!1):be(.08,.09,.28,t,n.x-.25,Ct+.04,n.z,!1,!1);u.userData.noMerge=!0,s.add(u),i.push(u),l=new _t,l.userData.noMerge=!0;const d=n.id==="d_bunk_granny"?EM:TM,h=n.axis==="x"?be(n.width+.04,Ct-.06,.09,d,0,(Ct-.06)/2,0,!0,!0):be(.09,Ct-.06,n.width+.04,d,0,(Ct-.06)/2,0,!0,!0);if(l.add(h),n.initialState==="locked"){const f=n.axis==="x"?be(n.width*.72,.12,.15,Ue,0,1.12,0,!1,!0):be(.15,.12,n.width*.72,Ue,0,1.12,0,!1,!0);l.add(f)}const _=n.axis==="z"?-.22:0,x=n.axis==="x"?.22:0;l.position.set(n.x+_,.02,n.z+x),s.add(l)}const c=n.axis==="x"?be(n.width*.42,.028,.09,t,n.x,.018,n.z,!1,!1):be(.09,.028,n.width*.42,t,n.x,.018,n.z,!1,!1);c.userData.noMerge=!0,a.add(c),i.push(c),qr.set(n.id,{spec:n,rooms:r,metaGroup:a,slideGroup:l,ledMeshes:i,slideProgress:e==="open"?1:0,rattleT:0})}function sl(){for(const[n,e]of Object.entries($e))e.visible=Qt.has(n);for(const n of fl){const e=n.rooms.some(t=>Qt.has(t));n.curb.visible=e,n.allowed=e,n.upper.visible=e&&n.curCut<.96}for(const n of qr.values())n.metaGroup.visible=n.rooms.some(e=>Qt.has(e));Gi=!0}function hu(n,e=!0){return Qt.has(n)?!1:(Qt.add(n),sl(),Ua(),e&&td(),!0)}function Bs(n,e,t=!0){di[n]=e;const i=qr.get(n);if(!i)return;const s=Wf(e);for(const r of i.ledMeshes)r.material=s;if(e==="open")for(const r of i.rooms)hu(r,!1);t&&td(),Gi=!0}const Ti=new _t;Ti.position.set(-1.18,0,-2.06);for(const n of[-1.04,1.04])for(const e of[-.48,.48])Ti.add(be(.075,2.08,.075,Ue,n,1.04,e,!0,!0));for(const n of[.36,1.44])Ti.add(be(2.16,.09,1.04,Ue,0,n,0,!0,!0)),Ti.add(be(2.04,.16,.94,Bf,0,n+.12,0,!0,!0)),Ti.add(Ms(.42,.11,.68,13157040,-.74,n+.24,0,!0)),Ti.add(Ms(.68,.06,.92,4140580,.66,n+.22,0,!0));for(const n of[.46,.88])Ti.add(be(.04,1.56,.04,Ue,n,.82,.55,!1,!0));for(let n=.32;n<=1.46;n+=.28)Ti.add(be(.42,.035,.035,Ue,.67,n,.55,!1,!0));const gl=new ve(new xt(2.26,2.05,1.12),Cn);gl.position.set(0,1.02,0);gl.userData={kind:"inspect",text:"Iron bunk. Thin blanket, smells of rain & oil.",noMerge:!0};Ti.add(gl);Ut.push(gl);$e.bunk.add(Ti);const Js=new _t;Js.position.set(.36,0,-2.26);Js.add(be(.62,.66,.58,Xr,0,.33,0,!0,!0));Js.add(be(.54,.04,.5,Ue,0,.67,0,!1,!0));Js.add(new ve(new pt(.11,.14,.05,10),Ue).translateY(.71));Js.add(be(.04,.36,.04,Ue,0,.91,0,!1,!0));const Kf=Ks(new pt(.11,.2,.22,12),16639626);Kf.position.set(0,1.14,0);Js.add(Kf);$e.bunk.add(Js);const fs=new _t;fs.userData.noMerge=!0;{const n=new _t;n.position.set(-1.8,0,-.25),n.add(be(.78,.46,.96,Ju,0,.23,0,!0,!0));for(const t of[-.36,.36])n.add(be(.81,.48,.08,Ue,0,.24,t,!1,!0));n.add(be(.03,.08,.88,La,.39,.14,0,!1,!1)),n.add(Ks(new xt(.24,.11,.14),3462041).translateY(.45)),fs.position.set(-.39,.46,0),fs.add(be(.8,.09,.98,Ue,.39,.045,0,!0,!0)),n.add(fs);const e=new ve(new xt(1.12,.92,1.24),Cn);e.position.set(0,.46,0),e.userData={kind:"crate",id:"bunk",noMerge:!0},n.add(e),Ut.push(e),$e.bunk.add(n)}const Yr=new _t;Yr.position.set(-1.76,0,1.55);Yr.add(be(.46,.07,.72,Ue,0,.035,0,!1,!0));for(let n=0;n<6;n+=1)Yr.add(be(.32,.62,.055,Hf,0,.38,-.26+n*.104,!1,!0));const Zf=Ks(new xt(.22,.34,.48),16347926);Zf.position.set(.08,.34,0);Yr.add(Zf);const _l=new ve(new xt(.68,.86,.88),Cn);_l.position.set(0,.43,0);_l.userData={kind:"inspect",text:"Rattling oil coil keeps the damp off.",noMerge:!0};Yr.add(_l);Ut.push(_l);$e.bunk.add(Yr);$e.bunk.add(be(.42,.38,.42,Ue,-.35,.19,-1.08,!0,!0));$e.bunk.add(new ve(new pt(.19,.15,.32,10),ns).translateX(1.56).translateY(.16).translateZ(-2.02));const Ia=new ve(new Wa(.032,6,6),new rt({color:9741240}));Ia.position.set(1.56,2.5,-2.02);Ia.userData.noMerge=!0;$e.bunk.add(Ia);const Ni=new _t;Ni.position.set(4.78,0,-2.05);Ni.add(be(2.75,.92,.96,Xr,0,.46,0,!0,!0));Ni.add(be(2.85,.08,1.06,Ue,0,.95,0,!1,!0));for(const n of[-1.28,1.28])Ni.add(be(.08,2.58,.08,Ue,n,1.29,-.32,!1,!0));const Jf=be(3,.09,.96,kf,0,2.62,-.14,!0,!0);Jf.rotation.x=.14;Ni.add(Jf);for(const n of[-1.1,1.1]){const e=Ks(new pt(.13,.12,.3,8),16486972);e.position.set(n,2.34,.28),Ni.add(e)}const Qf=new ve(new pt(.32,.28,.36,10),ns);Qf.position.set(-.75,1.16,.02);Ni.add(Qf);const jf=Ks(new pt(.27,.27,.04,10),14251782);jf.position.set(-.75,1.33,.02);Ni.add(jf);Ni.add(be(.56,.56,.56,Xr,1.05,1.25,-.08,!0,!0));$e.granny.add(Ni);const ks=new _t;ks.position.set(6.22,0,1);ks.add(be(1.38,.08,.96,Xr,0,.74,0,!0,!0));for(const n of[-.58,.58])for(const e of[-.36,.36])ks.add(be(.07,.74,.07,Ue,n,.37,e,!1,!0));for(const n of[-.34,.32])ks.add(Yf(new pt(.11,.07,.08,8),13157040,!0).translateX(n).translateY(.82)),ks.add(new ve(new pt(.18,.18,.06,8),Ue).translateX(n).translateY(.46).translateZ(.66)),ks.add(be(.07,.44,.07,Ue,n,.22,.66,!1,!0));$e.granny.add(ks);const ps=new _t;ps.userData.noMerge=!0;{const n=new _t;n.position.set(3.65,0,-5.85),n.add(be(.82,.5,.72,Ju,0,.25,0,!0,!0)),n.add(be(.76,.08,.03,La,0,.15,.37,!1,!1)),ps.position.set(0,.5,-.36),ps.add(be(.84,.09,.74,Ue,0,.045,.36,!0,!0)),n.add(ps);const e=new ve(new xt(1.24,1.05,1.18),Cn);e.position.set(0,.52,0),e.userData={kind:"crate",id:"util",noMerge:!0},n.add(e),Ut.push(e),$e.util.add(n)}for(const n of[4.1,5.2,6.3]){const e=new _t;e.position.set(-1.74,0,n);const t=new ve(new pt(.42,.46,.36,12),Nr).translateY(.18);t.castShadow=!0,t.receiveShadow=!0,e.add(t);const i=new ve(new pt(.36,.36,1.85,12),Gf).translateY(1.28);e.add(i);const s=new ve(new pt(.42,.4,.34,12),Nr).translateY(2.38);s.castShadow=!0,e.add(s);const r=new ve(new pt(.08,.08,.65,8),ns);r.rotation.z=Math.PI/2,r.position.set(-.56,1.85,0),e.add(r),$e.filter.add(e)}$e.filter.add(be(.68,.44,.54,Xr,1.48,.22,3.68,!0,!0));for(const[n,e]of[[1.25,3.62],[1.52,3.74],[1.68,3.55]])$e.filter.add(Ks(new pt(.06,.06,.03,8),3718648).translateX(n).translateY(.455).translateZ(e));const Fr=new _t,Fs=48,Wi=new N(15.7,2,.2),ep=new ve(new pt(Fs,Fs,58,24,1,!0),new rt({color:923170,side:bn}));ep.position.copy(Wi);Fr.add(ep);const tp=new rt({color:1450032,side:dn});for(const n of[-7.5,-1,5.2,11.4]){const e=new ve(new Hr(Fs-.35,.35,6,24),tp);e.rotation.x=Math.PI/2,e.position.set(Wi.x,n,Wi.z),Fr.add(e)}const sS=new rt({color:11821588,transparent:!0,opacity:.55}),rS=new rt({color:3886696,transparent:!0,opacity:.45});for(let n=0;n<20;n+=1){const e=n/20*Math.PI*2,t=be(1.2,50,1.2,tp,Wi.x+Math.cos(e)*(Fs-.6),2,Wi.z+Math.sin(e)*(Fs-.6),!1,!1);t.rotation.y=-e,Fr.add(t);for(let i=0;i<3;i+=1){if((n+i)%2!==0)continue;const s=-2.2+i*4.8+n%3*.5,r=new ve(new Yt(1.2,.18),(n+i)%4===0?sS:rS);r.position.set(Wi.x+Math.cos(e)*(Fs-1.25),s,Wi.z+Math.sin(e)*(Fs-1.25)),r.lookAt(Wi.x,s,Wi.z),Fr.add(r)}}ts.add(Fr);Ur(Fr);const aS=new s0(9087175,3226183,1.08);ts.add(aS);const qo=new N(-6.5,13,8.5),En=new l0(11191518,1.06);En.position.copy($s).add(qo);En.castShadow=!0;En.shadow.mapSize.set(1024,1024);En.shadow.camera.near=2;En.shadow.camera.far=36;const xl=11.5;En.shadow.camera.left=-xl;En.shadow.camera.right=xl;En.shadow.camera.top=xl;En.shadow.camera.bottom=-xl;En.shadow.bias=-5e-4;En.shadow.normalBias=.03;ts.add(En);ts.add(En.target);let ac=new Ne($s.x,$s.z);const Na=[];for(let n=0;n<4;n+=1){const e=new a0(16759896,n===0?6.4:0,10.8,1.38);e.position.set(.25,2.35,-.35),ts.add(e),Na.push({light:e,assignedRoom:n===0?"bunk":null,targetIntensity:n===0?6.4:0})}function Ua(){const n=ae.position.x,e=ae.position.z,t=Array.from(Qt).map(i=>{const s=O1[i],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;return{id:i,d:Math.hypot(r-n,a-e)}}).sort((i,s)=>i.d-s.d).slice(0,4);for(let i=0;i<Na.length;i+=1){const s=Na[i],r=t[i];if(!r){s.assignedRoom=null,s.targetIntensity=0;continue}const a=k1[r.id];s.assignedRoom!==r.id&&(s.assignedRoom=r.id,s.light.position.set(a.x,a.y,a.z),s.light.color.setHex(a.color),s.light.distance=a.dist,s.light.intensity=0),s.targetIntensity=a.intensity}}const oS=new Yt(1,1);function bs(n,e,t,i,s,r,a,o=!1){const l=new rt({map:zf,color:e,transparent:!0,opacity:t,blending:_c,depthWrite:!1}),c=new ve(oS,l);return c.rotation.x=-Math.PI/2,c.position.set(i,.017,s),c.scale.set(r,a,1),o&&(c.userData.noMerge=!0),$e[n].add(c),c}const lS=bs("bunk",16347926,.34,-1.28,1.55,2.8,2.6,!0);bs("bunk",16498468,.22,.36,-1.85,3,2.6,!0);bs("granny",16096779,.2,4.55,-1.2,3.8,3,!0);bs("filter",2282478,.22,-1.15,5.2,3.4,4.4,!0);bs("buck",16498468,.22,12.8,-1.1,4.2,3.2,!0);bs("cistern",1096065,.3,12.7,5.4,4.6,3.4,!0);bs("lift",16638023,.28,25.35,-5,4.4,3,!0);bs("control",16007006,.24,31.8,-.4,4,4,!0);const np=[],cS=new Yt(.36,.36);function vl(n,e,t,i,s,r,a=14870768){for(let o=0;o<s;o+=1){const l=new rt({map:zf,color:a,transparent:!0,opacity:.26,depthWrite:!1}),c=new ve(cS,l);c.position.set(e,t,i),c.userData.noMerge=!0,$e[n].add(c),np.push({mesh:c,mat:l,room:n,ox:e,oy:t,oz:i,phase:o/s,speed:.45+Math.random()*.22,rise:r})}}vl("granny",4.03,1.42,-2.03,4,.9,16708551);vl("pipe",6.8,1.65,-5.85,5,1.25,14870768);vl("cistern",12.7,.35,5.4,4,1.05,3462041);vl("pump_bay",24.4,1.9,-1.8,4,1.2,14870768);const uS=new i0,rl=new Map;function $r(n,e){const t=rl.get(n);t&&e&&e(t);const i=uS.load(n,s=>{const r=s.image;if(r&&r.width&&r.height){const a=r.width/r.height;rl.set(n,a),e&&e(a)}});return i.magFilter=gt,i.minFilter=gt,i.generateMipmaps=!1,i.colorSpace=An,i}let Ma=.569,ip=.644,sp=.594;const fu=$r("./art/hero.png",n=>{Ma=n}),dS=$r("./art/hero_walk_a.png",n=>{ip=n}),hS=$r("./art/hero_walk_b.png",n=>{sp=n}),rp=new Yt(1,.76),Sa=new rt({map:fu,transparent:!0,alphaTest:.42,side:dn}),Rr=1.66,wn=new ve(new Yt(Rr,Rr),Sa);wn.position.y=Rr/2;wn.scale.set(Ma,1,1);const ae=new _t;ae.userData.noMerge=!0;ae.position.copy($s);ae.add(wn);const Ml=new ve(rp,Vf);Ml.scale.set(1.12,1.16,1);Ml.rotation.x=-Math.PI/2;Ml.position.y=.018;ae.add(Ml);zn.add(ae);const Sl=[],ap=new Map;function mn(n){const e=n.h??1.62,t=$e[n.room],i=n.spritePath??`./art/sprites/${n.sprite}.webp`;let s=null;const r=$r(i,h=>{s&&(s.aspect=h,s.mesh.scale.x=h)}),a=new rt({map:r,transparent:!0,alphaTest:.42,side:dn}),o=rl.get(i)??.54,l=new ve(new Yt(e,e),a);l.scale.x=o,l.position.set(n.x,e/2,n.z),l.userData={kind:"npc",cfg:n,noMerge:!0},t.add(l),Ut.push(l);const c=new ve(new xt(.96,e+.16,.96),Cn);c.position.set(n.x,(e+.16)/2,n.z),c.userData={kind:"npc",cfg:n,noMerge:!0},t.add(c),Ut.push(c);const u=new ve(rp,Vf);u.rotation.x=-Math.PI/2,u.position.set(n.x,.018,n.z),t.add(u);const d={sprite:n.sprite,encounterId:n.encounterId,mesh:l,hitMesh:c,room:n.room,x:n.x,z:n.z,phase:n.x*1.7+n.z,h:e,aspect:o,talkBounce:0};s=d,Sl.push(d),ap.set(n.sprite,d)}function Li(n){fn(),n.leveledUp&&(Rp(),Ai("gold"),Rt(ae.position.x,ae.position.z,16498468,.35,2.2,.62),St(ae.position.x,1,ae.position.z,16638023,16,2.6,4.2,.72),Mn(ae.position.x,2.1,ae.position.z,`LEVEL ${F.level}!`,"#fde047"),ke(`LEVEL UP! Reached LV ${F.level} — HP restored.`)),n.pendingPerk&&window.setTimeout(()=>op(),280)}function op(){const n=Object.keys(Us).filter(e=>!F.perks.includes(e));n.length===0||F.perks.length>=F.level-1||vs(`LEVEL ${F.level} PERK`,"hero_determined","Choose one permanent upgrade for your run (saved in save_v1):",n.slice(0,4).map(e=>({label:`${Us[e].name.toUpperCase()} (${Us[e].desc})`,accent:"amber",onClick:()=>{q1(F,e),yn(),je(),fn(),ke(`Perk unlocked: ${Us[e].name}!`)}})))}function al(n){const e=Y1(F,n);e&&vs(`${e.title.toUpperCase()} · ${e.tag}`,e.portrait??"obj_slab",`${e.location}

${e.body}`,[{label:"CLOSE",accent:"accent",onClick:je}])}mn({room:"granny",sprite:"npc_mina",x:4.55,z:-.92,speaker:"GRANNY TANG",portrait:"granny_warm",line:()=>F.flags.q_dignity==="fought"?"Still shaking, kid. That scrapper won't sniff around this kettle again. Take a bowl on the house anytime you're bruised.":"Eat while it's hot. Those Floor-14 rats are circling again — watch the Pipe Seam hatch if you slip out back.",buttons:()=>{const n=[],e=F.flags.q_dignity==="fought";return n.push({label:e?"HOT NOODLES (FREE · +15 HP)":"HOT NOODLES (-10¤ · +15 HP)",accent:"amber",onClick:()=>{if(!e&&!Yu(F,10)){ke("Need 10¤ for a hot bowl.");return}const t=Rf(F,15);F.flags.act1_has_noodle_bowl=!0,Vt(F),yn(),fn(),je(),ke(t>0?`Warm ginger broth! +${t} HP.`:"Warm broth settled your stomach.")}}),n.push({label:"RATION LEDGER",accent:"accent",onClick:()=>al("log_granny_ledger")}),n.push({label:"CLOSE",onClick:je}),n}});mn({room:"granny",sprite:"npc_tessa",x:6.22,z:.15,speaker:"RESIDENT",portrait:"local_sister",line:"Ration cut again. At least Granny's broth still tastes like ginger instead of iron."});mn({room:"granny",sprite:"act1_extorter",encounterId:"act1_extorter",x:7.75,z:-.95,speaker:"F14 SCRAPPER",portrait:"scrapper_threat",line:()=>F.flags.q_dignity==="paid"?"Coin's square for this cycle, sump-rat. Keep your head down.":"Keep walking, sump-rat. Levy goes up tomorrow — tell the old woman to have double ready.",buttons:()=>F.flags.q_dignity==="paid"?[{label:"LEAVE",onClick:je}]:[{label:"PAY LEVY (-20¤ · +25 XP)",accent:"amber",onClick:()=>{if(!Yu(F,20)){ke("Need 20¤ to pay the levy.");return}F.flags.q_dignity="paid",F.flags.p3d_tone_empathy=Number(F.flags.p3d_tone_empathy??0)+1;const n=Pi(F,25);je(),ke("Paid Granny’s levy (-20¤ · +25 XP)."),Li(n)}},{label:"STAND FIRM [2AP FIGHT]",accent:"danger",onClick:()=>{je(),Zr("act1_extorter")}},{label:"NOT NOW",onClick:je}]});mn({room:"pipe",sprite:"npc_jin",x:7.55,z:-5.25,speaker:"OLD VALVE-CUTTER",portrait:"local_cutter",line:()=>Er?"Chalk code is 4-1-9. Grab whatever is left inside the Utility Stash closet.":"Hear that hiss? Pressure's climbing. Take the chalk code for the locked closet west of here — 4-1-9.",onTalk:()=>{const n=!Er;Er=!0,F.flags.act1_cutter_hint=!0,n?(yn(),ke("Learned Utility Stash chalk code (4-1-9 · +15 XP)."),Li(Pi(F,15))):Vt(F)}});mn({room:"filter",sprite:"act1_shen",x:-.35,z:5.1,speaker:"OLD SHEN",portrait:"shen_calm",line:"All three filters are holding, barely. If the Bureau flushes unscheduled tonight, none of us drink clean.",onTalk:()=>{F.flags.p3d_checked_filters||(F.flags.p3d_checked_filters=!0,ke("Checked West Filter Bank (+20 XP)."),Li(Pi(F,20)))}});mn({room:"filter",sprite:"act1_pea",x:1.55,z:4.45,h:1.24,speaker:"PEA",portrait:"pea_hopeful",line:"I washed the blue caps again. Is the sky really the same color above Floor 100?"});mn({room:"tenement",sprite:"npc_mina",x:11.4,z:-4.15,speaker:"WASHERWOMAN",portrait:"local_washer",line:"Air-exchange deduction went up again. Read the posted notice on the north wall if you want to see how they drain us."});mn({room:"tenement",sprite:"npc_tessa",x:13.85,z:-4.15,speaker:"SICK TENANT'S SISTER",portrait:"local_sister",line:"My brother’s coughing iron dust. The clinic flyer says allocation is deferred eleven cycles… check the East Med-Bay if you get past Caisson."});function pu(){const n=Ip(F),e=Number(F.flags.act1_valves_found??0),t=[];e>=2&&!F.flags.act1_valves_sold&&t.push({label:"SELL 2 COPPER VALVES (+70¤ · +30 XP)",accent:"amber",onClick:()=>{F.flags.act1_valves_sold=!0;const i=xa(F,70),s=Pi(F,30);yn(),fn(),ke(`Sold 2 copper valves (+${i}¤ · +30 XP).`),Li(s),pu()}});for(const i of n.slice(0,6))i.slot!=="consumable"&&F.ownedItems.includes(i.id)||t.push({label:`${i.name} (${i.cost}¤)`,accent:i.slot==="weapon"?"accent":void 0,onClick:()=>{if(!Yu(F,i.cost)){ke(`Need ${i.cost}¤ for ${i.name}.`);return}Vo(F,i.id),yn(),fn(),ke(`Bought ${i.name}!`),pu()}});t.push({label:"CLOSE",onClick:je}),vs("BUCK'S CORNER · SHOP","buck_shrewd",`Credits: ${F.money}¤. Fair prices don't patch a leaking bulkhead—keep the rivet gun oiled.`,t)}mn({room:"buck",sprite:"npc_dex",x:12.85,z:-.95,speaker:"BUCK",portrait:"buck_shrewd",line:"Bring me clean copper valves and I pay fair coin. Need iron, vests, or stims before Pump Bay?",buttons:()=>[{label:"OPEN SHOP",accent:"amber",onClick:pu},{label:"CLOSE",onClick:je}]});mn({room:"cistern",sprite:"cis_drone",spritePath:"./art/drone.png",encounterId:"cis_drone",x:13.7,z:4.15,h:1.32,speaker:"SEC-DRONE",portrait:"obj_relay",line:"BZZT — RESTRICTED RETENTION WELL. CLEARANCE REVOKED.",buttons:()=>[{label:"ENGAGE DRONE [2AP FIGHT]",accent:"danger",onClick:()=>{je(),Zr("cis_drone")}},{label:"BACK OFF",onClick:je}]});mn({room:"caisson",sprite:"act1_guard_young",x:19.3,z:-.85,speaker:"TOBY (YOUNG GUARD)",portrait:"toby_nervous",line:()=>F.flags.p3d_toby_done?"Keep low past Pump Bay. The trooper inside rotates toward the ballast crates.":"I'm only on gate shift till morning… you don't want trouble with Pump Bay. Just leave me out of it, okay?",buttons:()=>F.flags.p3d_toby_done?[{label:"NOD",onClick:je}]:[{label:"CALM HIM DOWN (+20 XP)",accent:"accent",onClick:()=>{F.flags.p3d_toby_done=!0,F.flags.p3d_tone_empathy=Number(F.flags.p3d_tone_empathy??0)+1,je(),ke("Toby lowered his baton (+20 XP)."),Li(Pi(F,20))}},{label:"LEAVE",onClick:je}]});mn({room:"caisson",sprite:"npc_riko",x:16.95,z:1.55,speaker:"COURIER",portrait:"local_courier",line:"Control Chamber sits east past Pump Bay. Hack the Security Terminal north of here first if you want an easier breach."});mn({room:"culvert",sprite:"enemy_striker",encounterId:"tun_striker",x:20.6,z:4.95,speaker:"BUREAU SCOUT",portrait:"scrapper_threat",line:"No Sump-rats past the culvert line. Draw down and step back!",buttons:()=>[{label:"FIGHT SCOUT [2AP]",accent:"danger",onClick:()=>{je(),Zr("tun_striker")}},{label:"RETREAT",onClick:je}]});mn({room:"pump_bay",sprite:"enemy_enforcer",encounterId:"dep_enforcer",x:26.85,z:-1.15,speaker:"BUREAU TROOPER",portrait:"claire_cold",line:()=>F.flags.p3d_sec_hacked?"Suit servos glitching—! Hold the Pump Bay line!":"Authorized Bureau personnel only. Clear the bay immediately.",buttons:()=>[{label:"BREACH [2AP FIGHT]",accent:"danger",onClick:()=>{je(),Zr("dep_enforcer")}},{label:"FALL BACK",onClick:je}]});mn({room:"control",sprite:"act1_claire",encounterId:"act1_claire",x:31.45,z:-.7,speaker:"INSPECTOR CLAIRE",portrait:"claire_cold",line:()=>F.flags.act1_claire==="persuaded"?"Use the Main Pressure Console behind me. I never signed off on flooding those families.":!!F.readLogs?.includes("log_flush_schedule")&&!!F.readLogs?.includes("log_staging_order")?"You pulled both the Flush Schedule and Staging Order? My quota review was tied to this… put the console down, or prove it.":"Pump Bay is locked under Floor 14 overflow protocol. Step away from the pressure console.",buttons:()=>{if(F.flags.act1_claire==="persuaded")return[{label:"APPROACH CONSOLE",onClick:je}];const n=[];return!!F.readLogs?.includes("log_flush_schedule")&&!!F.readLogs?.includes("log_staging_order")&&n.push({label:"PRESENT EVIDENCE (+80 XP)",accent:"accent",onClick:()=>{F.flags.act1_claire="persuaded",F.flags.p3d_tone_empathy=Number(F.flags.p3d_tone_empathy??0)+2,je(),ke("Inspector Claire stood down! (+80 XP)"),Li(Pi(F,80))}}),n.push({label:"FIGHT CLAIRE [2AP BOSS]",accent:"danger",onClick:()=>{je(),Zr("act1_claire")}}),n.push({label:"STEP BACK",onClick:je}),n}});function lp(){F.flags.act1_stage="complete",Vt(F);const n=F.readLogs?.length??0,e=F.flags.act1_claire==="persuaded"?"Persuaded Claire":"Defeated Claire";vs("ACT I COMPLETE · LIFT F14","obj_lift",`The brass Waste-Lift grinds upward past Rust Bottom.

LV ${F.level} · ${F.money}¤ · Logs ${n}/10
Control Chamber: ${e}
Rooms Explored: ${Qt.size}/${Wr.length}

Export your GS1: code from ≡ SAVE to keep your run forever.`,[{label:"OPEN SAVE / EXPORT GS1:",accent:"accent",onClick:()=>{je(),bl("save")}},{label:"KEEP EXPLORING",onClick:je}])}mn({room:"lift",sprite:"npc_hale",x:25.35,z:-4.55,speaker:"CHECKER (LIFT F14)",portrait:"local_checker",line:()=>F.flags.act1_console_done?"Console green across Sub-Level 0. Lift F14 is cleared—ready to ride up?":"No passage past Sub-Level 0 until the Main Pressure Console in Control Chamber is resolved.",buttons:()=>F.flags.act1_console_done?[{label:"RIDE LIFT F14 (FINISH ACT I)",accent:"amber",onClick:lp},{label:"WAIT",onClick:je}]:[{label:"UNDERSTOOD",onClick:je}]});function mu(){for(const n of Sl){if(!n.encounterId)continue;const e=tl[n.encounterId],t=e&&F.flags[e.defeatedFlag]===e.defeatedValue,i=W&&W.encounter.id===n.encounterId,s=!!t||!!i;n.mesh.visible=!s,n.hitMesh.visible=!s}}const Ss=new _t;Ss.userData.noMerge=!0;Ss.visible=!1;zn.add(Ss);const cp=new Map,fS=new Yt(.94,.94),nd=new rt({color:3718648,transparent:!0,opacity:.28,depthWrite:!1}),pS=new rt({color:16498468,transparent:!0,opacity:.34,depthWrite:!1}),up=new rt({color:16007006,transparent:!0,opacity:.42,depthWrite:!1}),mS=new rt({color:6583435,transparent:!0,opacity:.24,depthWrite:!1});for(let n=0;n<Pa;n+=1)for(let e=0;e<Ca;e+=1){const t=Bn(tl.act1_extorter,e,n),i=new ve(fS,nd);i.rotation.x=-Math.PI/2,i.position.set(t.x,.032,t.z),i.userData={kind:"combat_tile",gx:e,gy:n,noMerge:!0},Ss.add(i),cp.set(`${e},${n}`,i),Ut.push(i)}let Fa=.596;const Or=new rt({map:$r("./art/sprites/act1_extorter.webp",n=>{Fa=n}),transparent:!0,alphaTest:.42,side:dn}),Fn=new ve(new Yt(1.62,1.62),Or);Fn.userData={kind:"combat_enemy",noMerge:!0};Ss.add(Fn);Ut.push(Fn);const Oa=new ve(new xt(.98,1.78,.98),Cn);Oa.userData={kind:"combat_enemy",noMerge:!0};Ss.add(Oa);Ut.push(Oa);const vn=document.createElement("div");vn.className="unit-tag";vn.style.display="none";vn.innerHTML='<div class="unit-tag-name" id="e-name">F14 SCRAPPER</div><div class="unit-tag-hp"><i id="e-hp-fill" style="width:100%"></i></div><div class="unit-tag-sub" id="e-sub"></div>';Df.appendChild(vn);const gS=vn.querySelector("#e-name"),_S=vn.querySelector("#e-hp-fill"),xS=vn.querySelector("#e-sub"),aa=new N;function dp(n,e,t){return aa.set(n,e,t).project(ft),{x:(aa.x*.5+.5)*window.innerWidth,y:(-aa.y*.5+.5)*window.innerHeight,ok:aa.z>=-1&&aa.z<=1}}function Mn(n,e,t,i,s="#fef08a"){const r=dp(n,e,t),a=document.createElement("div");a.className="float-pop",a.textContent=i,a.style.left=`${r.x+(Math.random()-.5)*20}px`,a.style.top=`${r.y}px`,a.style.color=s,Df.appendChild(a),window.setTimeout(()=>a.remove(),960)}const Kr=new _t;Kr.userData.noMerge=!0;zn.add(Kr);const vS=new xt(.085,.085,.085),za=[];for(let n=0;n<32;n+=1){const e=new rt({color:16777215,transparent:!0,opacity:1,depthWrite:!1}),t=new ve(vS,e);t.visible=!1,Kr.add(t),za.push({mesh:t,mat:e,vx:0,vy:0,vz:0,gravity:6,life:0,maxLife:.5})}let oc=0;function St(n,e,t,i,s=10,r=2,a=5.5,o=.5){for(let l=0;l<s;l+=1){const c=za[oc];oc=(oc+1)%za.length;const u=Math.random()*Math.PI*2,d=(.35+Math.random()*.75)*r;c.vx=Math.cos(u)*d,c.vz=Math.sin(u)*d,c.vy=(.45+Math.random()*.85)*r*.78,c.gravity=a,c.life=o*(.7+Math.random()*.45),c.maxLife=c.life,c.mat.color.setHex(i),c.mat.opacity=1,c.mesh.position.set(n,e,t),c.mesh.scale.setScalar(.75+Math.random()*.65),c.mesh.visible=!0}}const MS=new Va(.32,.44,24),Ba=[];for(let n=0;n<8;n+=1){const e=new rt({color:3718648,transparent:!0,opacity:0,side:dn,depthWrite:!1}),t=new ve(MS,e);t.rotation.x=-Math.PI/2,t.visible=!1,Kr.add(t),Ba.push({mesh:t,mat:e,life:0,maxLife:.4,startScale:.4,endScale:2.2})}let lc=0;function Rt(n,e,t,i=.4,s=2,r=.42){const a=Ba[lc];lc=(lc+1)%Ba.length,a.mat.color.setHex(t),a.mat.opacity=.92,a.startScale=i,a.endScale=s,a.life=r,a.maxLife=r,a.mesh.position.set(n,.036,e),a.mesh.scale.setScalar(i),a.mesh.visible=!0}const SS=new xt(.055,.055,1),yS=new Wa(.16,8,8),ka=[];for(let n=0;n<4;n+=1){const e=new rt({color:16638023,transparent:!0,opacity:0,depthWrite:!1}),t=new ve(SS,e);t.visible=!1;const i=new rt({color:16707722,transparent:!0,opacity:0,depthWrite:!1}),s=new ve(yS,i);s.visible=!1,Kr.add(t,s),ka.push({mesh:t,mat:e,flash:s,flashMat:i,life:0,maxLife:.2})}let cc=0;const Le=new N,Co=new N;function bS(n,e,t,i,s,r,a,o=1){const l=ka[cc];cc=(cc+1)%ka.length,Le.set(n,e,t),Co.set(i,s,r);const c=Math.max(.25,Le.distanceTo(Co));l.mesh.position.lerpVectors(Le,Co,.5),l.mesh.lookAt(Co),l.mesh.scale.set(o,o,c),l.mat.color.setHex(a),l.mat.opacity=.96,l.mesh.visible=!0,l.flash.position.copy(Le),l.flash.scale.setScalar(o*1.15),l.flashMat.color.setHex(a),l.flashMat.opacity=.95,l.flash.visible=!0,l.life=o>1.4?.28:.18,l.maxLife=l.life}const wi=new ve(new Va(.42,.54,28),new rt({color:3718648,transparent:!0,opacity:0,side:dn,depthWrite:!1}));wi.rotation.x=-Math.PI/2;wi.position.y=.032;wi.visible=!1;Kr.add(wi);function Ai(n){nc.className="",nc.offsetWidth,nc.className=n}let bi=0,Sn=0,ms=0,id=16777215,zr=0,Br=0,Xi=null,pa=0,yl=!1,tn={x:7.6,z:-1.06},yi=null,ma=0,Os=0,hp=16777215,Hs=0,Gs=0,Un=0,gu=-1,Is=0,Ns=0;function ES(){if(bi>.002||Sn>.002||ms>0||Os>0||Math.hypot(zr,Br)>.002||Math.hypot(Hs,Gs)>.002||Xi||yi||Un>0||yl||Is>.002||Ns>.002||za.some(n=>n.life>0)||Ba.some(n=>n.life>0)||ka.some(n=>n.life>0)||Sl.some(n=>n.talkBounce>0))return!0;for(const n of qr.values())if(n.rattleT>0)return!0;return!1}function fp(){ms=0,zr=0,Br=0,Xi=null,pa=0,yl=!1,Sa.color.setHex(16777215),wn.rotation.z=0,Os=0,Hs=0,Gs=0,yi=null,ma=0,Un=0,Or.color.setHex(16777215),Fn.rotation.z=0,Fn.scale.set(1,1,1)}function nn(n=!1){if(!W){Ss.visible=!1,wi.visible=!1,vn.style.display="none",Ah.classList.remove("open"),fp(),mu();return}Ss.visible=!0,Ah.classList.add("open"),mu();for(let a=0;a<Pa;a+=1)for(let o=0;o<Ca;o+=1){const l=cp.get(`${o},${a}`);if(!l)continue;const c=Bn(W.encounter,o,a);l.position.set(c.x,.032,c.z);const u=Ys(W.encounter,o,a);o===W.enemy.x&&a===W.enemy.y&&W.enemy.hp>0?(l.material=up,l.visible=!0):o===W.hero.x&&a===W.hero.y?(l.material=pS,l.visible=!0):u!=="floor"?(l.material=mS,l.visible=!0):W.reachable.has(`${o},${a}`)&&W.turn==="player"&&W.hero.ap>0?(l.material=nd,l.visible=!0):l.visible=!1}const e=Bn(W.encounter,W.enemy.x,W.enemy.y);n?(tn={x:e.x,z:e.z},yi=null,Fn.position.set(e.x,.81,e.z)):Math.hypot(e.x-tn.x,e.z-tn.z)>.04&&(yi={x:e.x,z:e.z}),Oa.position.set(e.x,.89,e.z),Fn.visible=W.enemy.hp>0||Un>0,Oa.visible=W.enemy.hp>0,wi.visible=W.hero.overwatch&&W.hero.hp>0,gS.textContent=W.encounter.label,Rh.textContent=W.turn==="player"?`TURN ${W.round}`:"ENEMY TURN",Rh.style.color=W.turn==="player"?"#fde68a":"#fda4af",Ch.innerHTML="";for(let a=0;a<W.hero.apMax;a+=1){const o=document.createElement("span");o.className=`ap-pip${a<W.hero.ap?" filled":""}`,Ch.appendChild(o)}const t=W.preview;if(W.turn!=="player")cs.textContent="RESOLVING…",cs.className="preview-chip warn";else if(t&&t.inRange&&t.hasLos){const a=[`-${t.damage}`];t.flanked?a.push(`FLANK ${W.flankMult}×`):t.coverReduction>0&&a.push(`${Math.round(t.coverReduction*100)}% CVR`),W.selectedSkill==="emp"&&a.push("IGN CVR"),cs.textContent=a.join(" · "),cs.className="preview-chip"}else t&&!t.hasLos?(cs.textContent="NO LOS",cs.className="preview-chip warn"):(cs.textContent="OUT OF RANGE",cs.className="preview-chip warn");const i=W.hero.cooldowns.emp??0,s=W.turn==="player"&&!W.enemyBusy&&W.hero.ap>0;lu.classList.toggle("active",W.selectedSkill==="fire"),Wo.classList.toggle("active",W.selectedSkill==="emp"),cu.classList.toggle("active",W.hero.overwatch),Wo.textContent=i>0?`EMP ${i}`:"EMP",uu.textContent=`STIM ${F.stims}`,lu.disabled=!s,Wo.disabled=!s||i>0,cu.disabled=!s||W.hero.overwatch,uu.disabled=!s||F.stims<=0||W.hero.hp>=W.hero.maxHp,Nf.disabled=W.turn!=="player"||W.enemyBusy;const r=Math.max(0,W.enemy.hp/W.enemy.maxHp*100);_S.style.width=`${r}%`,xS.textContent=`${W.enemy.hp}/${W.enemy.maxHp}`,fn()}function Zr(n="act1_extorter"){Mr=[],ya=null,fp(),W=J1(F,n,ae.position.x,ae.position.z);const e=W.encounter;Fa=rl.get(e.spritePath)??.6,Or.map=$r(e.spritePath,r=>{Fa=r}),Or.needsUpdate=!0;const t=Bn(e,W.hero.x,W.hero.y);ae.position.set(t.x,0,t.z);const i=Bn(e,W.enemy.x,W.enemy.y),s=new N(e.camFocus.x,.9,e.camFocus.z);ds={pos:s.clone().add(Ku.iso.offset),target:s,zoom:e.camFocus.zoom},Rt(t.x,t.z,16498468,.4,1.8,.46),Rt(i.x,i.z,16007006,.4,2,.5),Mt(),ke(`2AP Combat vs ${e.label}! Tap blue tile or FIRE/enemy.`),nn(!0)}function pp(){if(!W)return;const n=W.encounter,e=xa(F,W.enemy.rewardMoney??35),t=W.enemy.rewardXp??40,i=Pi(F,t);F.player.hp=Math.max(1,W.hero.hp),F.flags[n.defeatedFlag]=n.defeatedValue,Vt(F),W=null,nn(),yn(),Ai("gold"),Rt(ae.position.x,ae.position.z,16498468,.4,2,.5),ke(`${n.label} routed! +${e}¤ · +${t} XP`),Li(i)}function TS(){const n=W?.encounter.id??"act1_extorter";W=null,nn(),vs("DOWNED","hero_neutral","You were knocked flat on the grate. Catch your breath and try a different flank.",[{label:"RETRY FIGHT",accent:"amber",onClick:()=>{const e=ui(F);F.player.hp=e.maxHp,Vt(F),je(),Zr(n)}},{label:"RETREAT TO BUNKHOUSE",onClick:()=>{const e=ui(F);F.player.hp=e.maxHp,Vt(F),ae.position.set(.05,0,-.05),Ot.target.set(1.05,.95,-.05),ft.position.copy(Ot.target).add(Ku.iso.offset),ol="bunk",$u.textContent="UNIT 0 · BUNKHOUSE",je(),fn()}}])}function _u(n,e,t,i,s,r,a){const o=t-n,l=i-e,c=Math.max(.01,Math.hypot(o,l)),u=o/c,d=l/c,h=r?3718648:s?a?16498468:16638023:16478597;bS(n+u*.35,1.02,e+d*.35,t,.96,i,h,r?1.8:1),s?(zr=-u*.16,Br=-d*.16,Hs=u*.24,Gs=d*.24,Os=.2,hp=r?3718648:a?16498468:16777215,St(t,.98,i,r?3718648:a?16498468:16478597,r?14:9,r?2.5:2,5.2,r?.54:.42),r?(Rt(t,i,3718648,.35,2.35,.45),Ai("emp")):a&&Rt(t,i,16498468,.3,1.5,.3),bi=Math.max(bi,r?.16:a?.14:.09)):(Hs=-u*.16,Gs=-d*.16,zr=u*.22,Br=d*.22,ms=.24,id=16007006,St(t,.98,i,16007006,10,2,5.5,.42),Ai("hit"),bi=Math.max(bi,.15))}function sd(){if(!W||W.turn!=="player"||W.enemyBusy||W.hero.ap<=0)return;const n=W.preview;if(!n||!n.inRange||!n.hasLos){ke(n&&!n.hasLos?"Line of sight blocked — move to flank!":"Out of range — move closer!");return}const e=Bn(W.encounter,W.enemy.x,W.enemy.y),t=W.selectedSkill==="emp";t?(pc(),W.hero.cooldowns.emp=Np.emp.cooldown,W.selectedSkill="fire"):(mc(),gc(n.flanked)),_u(ae.position.x,ae.position.z,e.x,e.z,!0,t,n.flanked),W.hero.ap-=1,W.enemy.hp=Math.max(0,W.enemy.hp-n.damage),Mn(e.x,1.85,e.z,t?`-${n.damage} EMP`:n.flanked?`-${n.damage} FLANK!`:`-${n.damage}`,t?"#38bdf8":n.flanked?"#fbbf24":"#fb7185");const i=W;if(W.enemy.hp<=0){Un=.001,St(e.x,.85,e.z,16498468,16,2.6,5.2,.65),nn(),window.setTimeout(()=>{W===i&&pp()},640);return}ji(W),nn(),W.hero.ap===0&&window.setTimeout(()=>{W===i&&$a()},520)}function $a(){if(!W||W.enemyBusy)return;const n=W;W.turn="enemy",W.enemyBusy=!0,W.enemy.ap=W.enemy.apMax,nn(),window.setTimeout(()=>{if(W!==n)return;const e=eM(n);let t=280;if(e.moveTo){const i=Bn(n.encounter,n.enemy.x,n.enemy.y),s=Bn(n.encounter,e.moveTo.x,e.moveTo.y);if(gu=s.x>=i.x?1:-1,n.enemy.facing={x:Math.sign(e.moveTo.x-n.enemy.x)||n.enemy.facing.x,y:Math.sign(e.moveTo.y-n.enemy.y)||n.enemy.facing.y},n.enemy.x=e.moveTo.x,n.enemy.y=e.moveTo.y,yu(),St(i.x,.12,i.z,9741240,5,1,2.2,.34),t=480,n.hero.overwatch){n.hero.overwatch=!1,ji(n);const r=n.preview;if(r&&r.inRange&&r.hasLos&&(mc(),gc(!1),_u(ae.position.x,ae.position.z,s.x,s.z,!0,!1,!1),n.enemy.hp=Math.max(0,n.enemy.hp-r.damage),Mn(s.x,1.85,s.z,`-${r.damage} OW!`,"#38bdf8"),n.enemy.hp<=0)){Un=.001,St(s.x,.85,s.z,3718648,15,2.5,5.2,.65),n.enemyBusy=!1,nn(),window.setTimeout(()=>{W===n&&pp()},640);return}}nn()}window.setTimeout(()=>{if(W!==n)return;const i=Bn(n.encounter,n.enemy.x,n.enemy.y);if(e.target){const s=tM(n),r=s.damage;if(mc(),gc(s.flanked),_u(i.x,i.z,ae.position.x,ae.position.z,!1,!1,s.flanked),n.hero.hp=Math.max(0,n.hero.hp-r),F.player.hp=Math.max(1,n.hero.hp),Vt(F),Mn(ae.position.x,1.85,ae.position.z,s.coverReduction>0?`-${r} CVR`:s.flanked?`-${r} FLANK`:`-${r}`,"#f43f5e"),n.hero.hp<=0){yl=!0,n.enemyBusy=!1,nn(),window.setTimeout(()=>{W===n&&TS()},560);return}}else Mn(i.x,1.85,i.z,"HOLDING","#94a3b8");j1(n.hero),n.round+=1,n.turn="player",n.enemyBusy=!1,n.hero.ap=n.hero.apMax,n.hero.overwatch=!1,ji(n),nn()},t)},300)}lu.addEventListener("click",()=>{hi(),!(!W||W.turn!=="player"||W.enemyBusy)&&(W.selectedSkill==="fire"?sd():(W.selectedSkill="fire",ji(W),nn()))});Wo.addEventListener("click",()=>{hi(),!(!W||W.turn!=="player"||W.enemyBusy)&&((W.hero.cooldowns.emp??0)>0||(W.selectedSkill==="emp"?sd():(W.selectedSkill="emp",ji(W),nn(),ke("EMP ready — tap EMP again or tap Scrapper (ignores cover)."))))});cu.addEventListener("click",()=>{if(hi(),!W||W.turn!=="player"||W.enemyBusy||W.hero.ap<=0||W.hero.overwatch)return;const n=W;n.hero.overwatch=!0,n.hero.ap-=1,Mt(),Sn=.22,Rt(ae.position.x,ae.position.z,3718648,.35,1.6,.42),St(ae.position.x,.9,ae.position.z,3718648,7,1.3,1.8,.38),Mn(ae.position.x,1.9,ae.position.z,"OVERWATCH","#38bdf8"),ji(n),nn(),n.hero.ap===0&&window.setTimeout(()=>{W===n&&$a()},460)});uu.addEventListener("click",()=>{if(hi(),!W||W.turn!=="player"||W.enemyBusy||W.hero.ap<=0)return;const n=W,e=Cf(F);e&&(n.hero.hp=Math.min(n.hero.maxHp,n.hero.hp+e),n.hero.ap-=1,yn(),ms=.28,id=4906624,Ai("heal"),Rt(ae.position.x,ae.position.z,4906624,.3,1.7,.48),St(ae.position.x,.5,ae.position.z,4906624,12,1.6,-2.5,.58),Mn(ae.position.x,1.9,ae.position.z,`+${e} HP`,"#4ade80"),ji(n),nn(),n.hero.ap===0&&window.setTimeout(()=>{W===n&&$a()},460))});Nf.addEventListener("click",()=>{hi(),!(!W||W.turn!=="player"||W.enemyBusy)&&(Mt(),$a())});function bl(n=Ar){Ar=n;for(const e of Uf)e.classList.toggle("active",e.dataset.tab===n);nl.classList.add("open"),xu()}function vr(){nl.classList.remove("open")}for(const n of Uf)n.addEventListener("click",()=>{hi(),Mt(),bl(n.dataset.tab)});uM.addEventListener("click",()=>{Mt(),vr()});nl.addEventListener("click",n=>{n.target===nl&&vr()});aM.addEventListener("click",()=>{hi(),Mt(),bl(Ar)});nM.addEventListener("click",()=>{hi(),Mt(),bl("quests")});ou.addEventListener("click",()=>{hi(),Ap(),qf(),Oh()||Mt()});let Po=!1;function xu(){Yn.innerHTML="";const n=ui(F);if(Ar==="gear"){const o=document.createElement("div");o.className="stat-grid",o.innerHTML=`
      <div class="stat-box"><span>HP</span><strong>${F.player.hp}/${n.maxHp}</strong></div>
      <div class="stat-box"><span>DMG</span><strong>${n.baseDamage}</strong></div>
      <div class="stat-box"><span>RNG</span><strong>${n.range}</strong></div>
      <div class="stat-box"><span>MOV</span><strong>${n.moveRange}</strong></div>
    `,Yn.appendChild(o);const l=document.createElement("div");if(l.className="muted-note",l.textContent=`LV ${F.level} (${F.xp}/${fc(F.level)} XP) · ${F.money}¤${n.soloBonusActive?" · SOLO +20% HP":""}`,Yn.appendChild(l),Xf()){const d=document.createElement("button");d.className="dlg-btn amber",d.textContent="★ PICK UNLOCKED LEVEL PERK",d.onclick=()=>{vr(),op()},Yn.appendChild(d)}const c=document.createElement("div");c.className="item-row",c.innerHTML=`<img class="item-icon" src="./art/icons/med_stim.webp" alt="" /><div class="item-info"><div class="item-name">Med-Stim ×${F.stims}</div><div class="item-desc">Restores +25 HP anytime</div></div>`;const u=document.createElement("button");u.className="dlg-btn accent",u.textContent="USE",u.disabled=F.stims<=0||F.player.hp>=n.maxHp,u.onclick=()=>{const d=Cf(F);d&&(yn(),ke(`Used Med-Stim (+${d} HP).`),fn(),xu())},c.appendChild(u),Yn.appendChild(c);for(const d of F.ownedItems){const h=ll[d];if(!h||h.slot==="consumable")continue;const _=F.equippedWeapon===d||F.equippedArmor===d,x=document.createElement("div");x.className=`item-row${_?" equipped":""}`,x.innerHTML=`<img class="item-icon" src="./art/icons/${d}.webp" alt="" /><div class="item-info"><div class="item-name">${h.name}</div><div class="item-desc">${h.desc}</div></div>`;const f=document.createElement("button");f.className=`dlg-btn${_?" amber":""}`,f.textContent=_?"ON":"EQUIP",f.disabled=_,f.onclick=()=>{X1(F,d),Mt(),fn(),xu()},x.appendChild(f),Yn.appendChild(x)}if(F.perks.length>0){const d=document.createElement("div");d.className="muted-note",d.textContent=`Perks: ${F.perks.map(h=>Us[h].name).join(", ")}`,Yn.appendChild(d)}return}if(Ar==="quests"){for(const o of W1(F)){const l=document.createElement("div");l.className=`quest-row${o.done?" done":""}`,l.innerHTML=`<div class="quest-title">${o.done?"✓ ":""}${o.title}</div><div class="quest-detail">${o.detail}</div>`,Yn.appendChild(l)}return}if(Ar==="logs"){for(const o of Cp){const l=o.id,c=!!F.readLogs?.includes(l),u=document.createElement("div");u.className=`quest-row${c?"":" done"}`,u.innerHTML=`<div class="quest-title">${c?o.title:"UNDISCOVERED LOG"}</div><div class="quest-detail">${c?`${o.location} · Tap to read`:"Inspect notes inside the Sump to unlock"}</div>`,c&&(u.style.cursor="pointer",u.onclick=()=>{vr(),al(l)}),Yn.appendChild(u)}return}const e=document.createElement("div");e.className="muted-note",e.textContent=`Auto-saving locally as save_v1 (GS1: compatible with the main game). Rooms discovered: ${Qt.size}/${Wr.length}.`,Yn.appendChild(e);const t=document.createElement("textarea");t.className="save-area",t.placeholder="Tap EXPORT to generate a GS1: code, or paste one here to IMPORT.",Yn.appendChild(t);const i=document.createElement("div");i.className="dlg-actions";const s=document.createElement("button");s.className="dlg-btn accent",s.textContent="EXPORT GS1:",s.onclick=()=>{td(),t.value=Pp(F),t.select(),navigator.clipboard?.writeText(t.value).catch(()=>{}),ke("Exported GS1: save code.")};const r=document.createElement("button");r.className="dlg-btn amber",r.textContent="IMPORT GS1:",s.disabled=!1,r.onclick=()=>{const o=Lp(t.value);if(!o){ke("Invalid GS1: code.");return}F=o,Vt(F),Qt.clear();for(const c of Pf(F))c in $e&&Qt.add(c);const l=Lf(F);for(const c of xs)c.sealedPreview||Bs(c.id,l[c.id]||c.initialState,!1);Er=!!F.flags.act1_cutter_hint,Tr=F.lootedIds.includes("p3d_bunk_crate"),wr=F.lootedIds.includes("p3d_util_crate");for(const[c,u]of Da.entries())u.open=F.lootedIds.includes(c);W=null,sl(),Ua(),nn(),fn(),ke("Imported save_v1 successfully!"),vr()};const a=document.createElement("button");a.className="dlg-btn danger",a.textContent=Po?"CONFIRM RESET":"RESET RUN",a.onclick=()=>{if(!Po){Po=!0,a.textContent="CONFIRM RESET";return}Po=!1,F=Dp(),Qt.clear(),Qt.add("bunk");for(const o of xs)Bs(o.id,o.initialState,!1);Er=!1,Tr=!1,wr=!1;for(const o of Da.values())o.open=!1;W=null,ae.position.set(.05,0,-.05),Ot.target.set(1.05,.95,-.05),ft.position.copy(Ot.target).add(Ku.iso.offset),ol="bunk",$u.textContent="UNIT 0 · BUNKHOUSE",sl(),Ua(),nn(),fn(),vr(),ke("Run reset to Unit 0 · Bunkhouse.")},i.append(s,r,a),Yn.appendChild(i)}const Qs=new ve(new Va(.22,.3,20),new rt({color:3718648,transparent:!0,opacity:0,side:dn,depthWrite:!1}));Qs.rotation.x=-Math.PI/2;Qs.position.y=.026;Qs.userData.noMerge=!0;zn.add(Qs);let Ds=0;Ur(es);Ur(Zs);for(const n of fl)Ur(n.curb),Ur(n.upper);for(const n of Object.values($e))Ur(n);sl();Ua();mu();if(F.lootedIds.includes("p3d_valve_1")){const n=pl.get("valve_1");n&&(n.visible=!1)}let Mr=[],ya=null,pr=1,oa=0,la=0,ol="bunk";function wS(n){let e=n.approaches[0],t=1/0;for(const i of n.approaches){const s=Math.hypot(i.x-ae.position.x,i.z-ae.position.z);s<t&&(t=s,e=i)}return e}function Ih(n){const e=di[n.id],t=qr.get(n.id);if(n.sealedPreview){t&&(t.rattleT=.34),Sn=.14,St(n.x,1,n.z,16007006,6,1.2,4,.34),Mt(),ke(`${n.label} sealed.`);return}if(e==="closed"){Bs(n.id,"open"),Sn=.16,Rt(n.x,n.z,3718648,.3,1.45,.4),St(n.x,.9,n.z,9741240,7,1.3,3,.38),Mt(),ke(`${n.label} slid open.`);return}if(e==="locked"){t&&(t.rattleT=.34),St(n.x,1.1,n.z,16498468,6,1.2,4.2,.34);const i=a=>{Bs(n.id,"open"),yn(),Ai("emp"),Rt(n.x,n.z,3718648,.35,1.85,.48),St(n.x,1.05,n.z,3718648,12,2,4.5,.5),Mn(n.x,1.85,n.z,"UNLOCKED!","#38bdf8"),je(),ke(a)},s=[];let r="Heavy padlock bars this door.";n.lockHint==="sec_override"?(r="Bureau magnetic lock. Hack the Security Terminal in Security Checkpoint to release it.",F.flags.p3d_sec_hacked&&s.push({label:"USE SECURITY OVERRIDE",accent:"accent",onClick:()=>i(`${n.label} overridden!`)})):n.lockHint==="builder_code"?(r="Old flank hatch bolted from the inside. Check the carved foundation slab in Dry Culvert for the release bolt.",F.readLogs?.includes("log_builder_scratches")&&s.push({label:"TRIP BUILDER BOLT",accent:"accent",onClick:()=>i(`${n.label} unbolted!`)})):n.lockHint==="act1_done"?(r="Waste-Lift service lock engages until the Main Pressure Console in Control Chamber is resolved.",F.flags.act1_console_done&&s.push({label:"RELEASE SERVICE HATCH",accent:"accent",onClick:()=>i(`${n.label} unlocked!`)})):(r="Heavy iron padlock bars this hatch. Talk to Old Valve-Cutter in Pipe Seam for the chalk code (4-1-9).",Er&&s.push({label:"USE CHALK CODE (4-1-9)",accent:"accent",onClick:()=>i(`${n.label} unlocked via chalk code!`)})),s.push({label:"LEAVE LOCKED",onClick:je}),vs(n.label.toUpperCase(),"obj_lift",r,s)}}function ca(n,e){const t={x:ae.position.x,z:ae.position.z},i=B1(t,n,di);if(i.length===0)return Math.hypot(n.x-t.x,n.z-t.z)<.72?(e&&e(),!0):!1;Mr=i,ya=e??null;const s=i[i.length-1];return Qs.position.set(s.x,.026,s.z),Ds=.9,Rt(s.x,s.z,3718648,.24,1.05,.32),!0}const Nh=new u0,uc=new Ne;let vu={x:0,y:0};hl.addEventListener("pointerdown",n=>{hi(),vu={x:n.clientX,y:n.clientY}});hl.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-vu.x,n.clientY-vu.y)>9)return;uc.x=n.clientX/window.innerWidth*2-1,uc.y=-(n.clientY/window.innerHeight)*2+1,Nh.setFromCamera(uc,ft);const e=Nh.intersectObjects(Ut,!1).filter(s=>IM(s.object));if(e.length===0)return;if(W){if(W.turn!=="player"||W.enemyBusy)return;if(e.find(a=>a.object.userData.kind==="combat_enemy")){sd();return}const r=e.find(a=>a.object.userData.kind==="combat_tile");if(r&&W.hero.ap>0){const a=r.object.userData.gx,o=r.object.userData.gy;if(W.reachable.has(`${a},${o}`)&&!(a===W.hero.x&&o===W.hero.y)){const l=Bn(W.encounter,a,o);pr=l.x>=ae.position.x?1:-1,W.hero.facing={x:Math.sign(a-W.hero.x)||W.hero.facing.x,y:Math.sign(o-W.hero.y)||W.hero.facing.y},W.hero.x=a,W.hero.y=o,W.hero.ap-=1,St(ae.position.x,.12,ae.position.z,9741240,5,1,2.2,.34),Rt(l.x,l.z,3718648,.28,1.1,.34),Xi={x:l.x,z:l.z},yu();const c=W;ji(c),nn(),c.hero.ap===0&&window.setTimeout(()=>{W===c&&$a()},520)}}return}const t=e.find(s=>s.object.userData.kind&&s.object.userData.kind!=="floor")??e[0],i=t.object.userData;if(i.kind==="log"){Mt();const s=t.point;Rt(s.x,s.z,3718648,.25,1.25,.4),St(s.x,Math.max(.6,s.y),s.z,3718648,8,1.4,2,.42),Mn(s.x,Math.max(1.2,s.y+.4),s.z,"LOG SAVED","#38bdf8"),al(i.logId);return}if(i.kind==="door"){const s=xs.find(o=>o.id===i.doorId);if(di[s.id]==="open"){const o=ae.position.x,l=ae.position.z,c=[...s.approaches].sort((u,d)=>Math.hypot(d.x-o,d.z-l)-Math.hypot(u.x-o,u.z-l))[0];ca(c);return}const a=wS(s);if(!ca(a,()=>Ih(s))){const o=s.approaches.find(l=>l!==a);(!o||!ca(o,()=>Ih(s)))&&ke(`Open the door between here and ${s.label} first.`)}return}if(i.kind==="npc"){const s=i.cfg;je();const r=()=>{Mt();const l=ap.get(s.sprite);l&&(l.talkBounce=1),Sn=.14,Rt(s.x,s.z,16498468,.32,1.25,.42),s.onTalk&&s.onTalk();const c=s.buttons?s.buttons():[{label:"CLOSE",onClick:je}];vs(s.speaker,s.portrait,typeof s.line=="function"?s.line():s.line,c)},a=au(ae.position.x,ae.position.z),o=au(s.x,s.z);a&&o&&a.id===o.id&&Math.hypot(ae.position.x-s.x,ae.position.z-s.z)<=2.4?r():ca({x:s.x,z:s.z+.95},r)||ke(`Open the door to reach ${s.speaker}.`);return}if(i.kind==="crate"){if(t.object.getWorldPosition(Le),Sn=.16,i.id==="bunk"){const s=!F.lootedIds.includes("p3d_bunk_crate");if(Tr=s?!0:!Tr,Is=.35,s){F.lootedIds.push("p3d_bunk_crate");const r=xa(F,30);Vo(F,"med_stim"),yn(),Rt(Le.x,Le.z,16498468,.3,1.65,.48),St(Le.x,.65,Le.z,16638023,14,2.2,4.6,.62),Mn(Le.x,1.35,Le.z,`+${r}¤ · +1 STIM`,"#fde047"),fn(),ke(`Bunkhouse stash looted! (+${r}¤ · +1 Med-Stim)`)}else Mt(),St(Le.x,.55,Le.z,9741240,5,1,3,.3),ke(Tr?"Bunkhouse stash is empty.":"Bunkhouse stash closed.")}else{const s=!F.lootedIds.includes("p3d_util_crate");if(wr=s?!0:!wr,Ns=.35,s){F.lootedIds.push("p3d_util_crate");const r=xa(F,65);Vo(F,"rivet_gun"),yn(),Rt(Le.x,Le.z,16498468,.3,1.75,.5),St(Le.x,.7,Le.z,16638023,16,2.4,4.5,.66),Mn(Le.x,1.4,Le.z,`+${r}¤ · RIVET GUN`,"#fde047"),fn(),ke(`Utility Stash! (+${r}¤ · Salvaged Rivet Gun — check GEAR)`)}else Mt(),St(Le.x,.6,Le.z,9741240,5,1,3,.3),ke(wr?"Utility Stash is empty.":"Utility Stash closed.")}return}if(i.kind==="extra_crate"){const s=i.crate;t.object.getWorldPosition(Le),Sn=.16;const r=Da.get(s.id),a=!F.lootedIds.includes(s.id);if(r&&(r.open=a?!0:!r.open,r.bump=.35),a){F.lootedIds.push(s.id);const o=xa(F,s.money);let l="";s.itemId&&(Vo(F,s.itemId),l=` · ${s.itemId==="med_stim"?"+1 Med-Stim":ll[s.itemId]?.name??s.itemId}`),yn(),Rt(Le.x,Le.z,16498468,.3,1.65,.48),St(Le.x,.7,Le.z,16638023,14,2.2,4.6,.62),Mn(Le.x,1.4,Le.z,`+${o}¤${l}`,"#fde047"),fn(),ke(`${s.label}! (+${o}¤${l})`)}else Mt(),ke(`${s.label} is empty.`);return}if(i.kind==="pickup"){const s=i.pickupId;if(t.object.getWorldPosition(Le),Sn=.15,s==="valve_1"||s==="valve_2"){const r=`p3d_${s}`;if(F.lootedIds.includes(r)){Mt(),ke("Valve flange already salvaged.");return}F.lootedIds.push(r),F.flags.act1_valves_found=Number(F.flags.act1_valves_found??0)+1,Vt(F);const a=pl.get(s);a&&s==="valve_1"&&(a.visible=!1),yn(),Rt(Le.x,Le.z,16096779,.3,1.5,.45),St(Le.x,.9,Le.z,16498468,12,2,4.5,.52),Mn(Le.x,1.45,Le.z,`VALVE ${F.flags.act1_valves_found}/2`,"#fde047"),ke(`Salvaged Copper Valve (${F.flags.act1_valves_found}/2) — sell to Buck!`);return}if(s==="sec_terminal"){if(F.flags.p3d_sec_hacked){Mt(),ke("Security override already active.");return}F.flags.p3d_sec_hacked=!0,Bs("d_sec_lift","open"),pc(),Ai("emp"),Rt(Le.x,Le.z,3718648,.35,1.9,.5),St(Le.x,1.2,Le.z,3718648,14,2.2,4,.52),Mn(Le.x,1.7,Le.z,"OVERRIDDEN!","#38bdf8"),ke("Pump Bay Trooper weakened (-14 HP) & Lift Back-Stair unlocked (+35 XP)!"),Li(Pi(F,35));return}if(s==="carved_wall"){Mt(),Rt(Le.x,Le.z,16498468,.3,1.6,.46),al("log_builder_scratches"),ke("Control Flank Hatch release bolt noted!");return}if(s==="bureau_medkit"){if(!F.lootedIds.includes("p3d_bureau_medkit")){F.lootedIds.push("p3d_bureau_medkit"),F.stims+=2;const a=ui(F);F.player.hp=a.maxHp,Vt(F),yn(),Ai("heal"),Rt(Le.x,Le.z,4906624,.3,1.6,.46),St(Le.x,.9,Le.z,4906624,14,1.8,-2,.55),Mn(Le.x,1.6,Le.z,"+2 STIMS · FULL HP","#4ade80"),fn(),ke("Bureau Medkit! Restored full HP & +2 Med-Stims.")}else Mt(),ke("Med cabinet is already emptied.");return}if(s==="pressure_console"){if(!(F.flags.act1_claire==="persuaded"||F.flags.act1_claire==="defeated")){Mt(),ke("Confront Inspector Claire first!");return}if(F.flags.act1_console_done){Mt(),ke("Sub-Level 0 stabilized — ride Lift F14 north of Pump Bay!");return}vs("MAIN PRESSURE CONSOLE","obj_console","The master brass bypass pin sits live in the console. Reroute overflow pressure safely back down the drainage shaft, or blow the manifold to buy Floor 0 time?",[{label:"STABILIZE & UNLOCK LIFT F14 (+90 XP)",accent:"accent",onClick:()=>{F.flags.act1_console_done=!0,F.flags.act1_choice="stabilize",Bs("d_lift_pump","open"),yn(),Ai("gold"),Rt(Le.x,Le.z,16498468,.4,2.2,.58),St(Le.x,1.4,Le.z,16638023,16,2.4,4,.65),je(),ke("Console green! Lift Service Hatch unlocked (+90 XP)."),Li(Pi(F,90))}},{label:"BACKPRESSURE SURGE (+90 XP)",accent:"danger",onClick:()=>{F.flags.act1_console_done=!0,F.flags.act1_choice="backpressure",Bs("d_lift_pump","open"),pc(),Ai("hit"),Rt(Le.x,Le.z,16007006,.4,2.3,.58),je(),ke("Manifold slammed back! Lift F14 open (+90 XP)."),Li(Pi(F,90))}},{label:"NOT YET",onClick:je}]);return}if(s==="lift_f14"){F.flags.act1_console_done?lp():(Mt(),ke("Lift F14 locked — resolve the Main Pressure Console east of Pump Bay."));return}}if(i.kind==="inspect"){Mt(),Rt(t.point.x,t.point.z,16498468,.22,.9,.3),ke(i.text);return}if(i.kind==="floor"){je();const s=t.point;ca({x:s.x,z:s.z})||ke("Path blocked — tap a closed door directly to open it.")}});window.addEventListener("resize",()=>{Ft.setSize(window.innerWidth,window.innerHeight),Ff()});const AS=new N(0,1,0),Lo=new N,dc=new N,RS=lS.material,CS=Qs.material;let Mu=performance.now(),mr=0,ua=0,Do=0,Uh=0,Io=0,hc=0,Fh=0,Su=document.hidden;document.addEventListener("visibilitychange",()=>{Su=document.hidden,Su||(Mu=performance.now(),mr=0)});Object.defineProperty(window,"__GS_PERF__",{configurable:!0,get:()=>({calls:Ft.info.render.calls,triangles:Ft.info.render.triangles,geometries:Ft.info.memory.geometries,textures:Ft.info.memory.textures,programs:Ft.info.programs?.length??0,dpr:va[_r],shadowUpdates:du})});function mp(n){if(requestAnimationFrame(mp),Su)return;const e=(n-Mu)/1e3,t=Math.min(.05,Math.max(.001,e));Mu=n;let i=!1;if(ds){i=!0;const f=1-Math.exp(-t*7);ft.position.lerp(ds.pos,f),Ot.target.lerp(ds.target,f),ft.zoom+=(ds.zoom-ft.zoom)*f,ft.updateProjectionMatrix(),ft.position.distanceTo(ds.pos)<.05&&(ds=null)}if(Mr.length>0){i=!0;const f=Mr[0],m=f.x-ae.position.x,p=f.z-ae.position.z,S=Math.hypot(m,p),A=2.95;if(S<=A*t+.04){const w=f.x-ae.position.x,y=f.z-ae.position.z;if(ae.position.x=f.x,ae.position.z=f.z,Ot.target.x+=w,Ot.target.z+=y,ft.position.x+=w,ft.position.z+=y,Mr.shift(),Mr.length===0&&ya){const g=ya;ya=null,g()}}else{const w=m/S*A*t,y=p/S*A*t;ae.position.x+=w,ae.position.z+=y,Ot.target.x+=w,Ot.target.z+=y,ft.position.x+=w,ft.position.z+=y,oa+=t,Ao-=t,Ao<=0&&(yu(),Ao=.28),ft.getWorldDirection(Lo),dc.crossVectors(Lo,AS).normalize();const g=m*dc.x+p*dc.z;Math.abs(g)>.02&&(pr=g>=0?1:-1)}const b=au(ae.position.x,ae.position.z);b&&(hu(b.id),b.id!==ol&&(ol=b.id,$u.textContent=b.title,Ua()));for(const w of xs)if(di[w.id]==="open"&&w.rooms.some(y=>Qt.has(y))&&Math.hypot(ae.position.x-w.x,ae.position.z-w.z)<1.15)for(const y of w.rooms)hu(y)}else oa=0,Ao=0;if(Ot.update(),Xi){const f=Xi.x-ae.position.x,m=Xi.z-ae.position.z,p=Math.hypot(f,m),S=4.6;p<=S*t+.03?(ae.position.x=Xi.x,ae.position.z=Xi.z,St(ae.position.x,.1,ae.position.z,9741240,4,.85,2,.28),Xi=null,pa=0):(ae.position.x+=f/p*S*t,ae.position.z+=m/p*S*t,pa+=t),i=!0}if(yi){const f=yi.x-tn.x,m=yi.z-tn.z,p=Math.hypot(f,m),S=4.4;p<=S*t+.03?(tn.x=yi.x,tn.z=yi.z,St(tn.x,.1,tn.z,9741240,4,.85,2,.28),yi=null,ma=0):(tn.x+=f/p*S*t,tn.z+=m/p*S*t,ma+=t),i=!0}ft.getWorldDirection(Lo);for(const f of fl){const m=f.shouldCut(Lo,ae.position.x,ae.position.z)?1:0,p=f.curCut,S=f.upper.visible;f.curCut+=(m-f.curCut)*(1-Math.exp(-t*11)),f.upper.scale.y=Math.max(.001,1-f.curCut),f.upper.position.y=f.curCut*vi,f.upper.visible=f.allowed&&f.curCut<.96,f.allowed&&(Math.abs(f.curCut-p)>.008||f.upper.visible!==S)&&(i=!0,Gi=!0)}for(const f of qr.values()){const m=di[f.spec.id]==="open"?1:0,p=f.slideProgress;f.slideProgress+=(m-f.slideProgress)*(1-Math.exp(-t*7.5)),Math.abs(f.slideProgress-p)>.004&&(i=!0,Gi=!0);let S=0;f.rattleT>0&&(f.rattleT=Math.max(0,f.rattleT-t),S=Math.sin(f.rattleT*52)*.065*(f.rattleT/.34),i=!0),f.slideGroup&&(f.spec.id==="d_pipe_util"?f.slideGroup.position.z=f.spec.z-f.slideProgress*1.19+S:f.spec.axis==="z"?f.slideGroup.position.z=f.spec.z+f.slideProgress*(f.spec.width+.08)+S:f.slideGroup.position.x=f.spec.x+f.slideProgress*(f.spec.width+.08)+S)}const s=fs.rotation.z,r=ps.rotation.x;Is=Math.max(0,Is-t),Ns=Math.max(0,Ns-t);const a=Is>0?Math.sin(Is/.35*Math.PI)*.22:0,o=Ns>0?Math.sin(Ns/.35*Math.PI)*.22:0;fs.rotation.z+=((Tr?Math.PI*.56+a:a*.4)-fs.rotation.z)*(1-Math.exp(-t*9)),ps.rotation.x+=((wr?-Math.PI*.56-o:-o*.4)-ps.rotation.x)*(1-Math.exp(-t*9)),(Math.abs(fs.rotation.z-s)>.008||Math.abs(ps.rotation.x-r)>.008||Is>0||Ns>0)&&(i=!0,Gi=!0);for(const f of Da.values()){f.bump=Math.max(0,f.bump-t);const m=f.bump>0?Math.sin(f.bump/.35*Math.PI)*.25:0,p=f.open?-.95-m:-m*.35,S=f.lid.rotation.x;f.lid.rotation.x+=(p-f.lid.rotation.x)*(1-Math.exp(-t*9)),f.lid.position.y=f.lid.userData.baseY??f.lid.position.y,(Math.abs(f.lid.rotation.x-S)>.008||f.bump>0)&&(i=!0)}Math.hypot(ae.position.x-ac.x,ae.position.z-ac.y)>1.8&&(ac.set(ae.position.x,ae.position.z),En.target.position.set(ae.position.x,0,ae.position.z),En.position.set(ae.position.x+qo.x,qo.y,ae.position.z+qo.z),Gi=!0);const l=1-Math.exp(-t*5.5);for(const f of Na)Math.abs(f.light.intensity-f.targetIntensity)>.08&&(i=!0);if(!(i||Ds>0||n<Zu||Gi||ES())&&mr>0&&n-mr<32)return;const u=mr>0?n-mr:e*1e3;mr=n,bi>.002?(bi*=Math.exp(-t*18),zn.position.set((Math.random()-.5)*bi*2,0,(Math.random()-.5)*bi*2)):(zn.position.x!==0||zn.position.z!==0)&&(bi=0,zn.position.set(0,0,0)),Sn>0&&(Sn=Math.max(0,Sn-t));const d=Sn>0?Math.sin(Sn/.22*Math.PI)*.16:0;zr*=Math.exp(-t*14),Br*=Math.exp(-t*14),Hs*=Math.exp(-t*14),Gs*=Math.exp(-t*14),ms>0&&(ms=Math.max(0,ms-t),Sa.color.setHex(ms>0?id:16777215)),Os>0&&(Os=Math.max(0,Os-t),Or.color.setHex(Os>0?hp:16777215)),wn.quaternion.copy(ft.quaternion),wn.position.x=zr,wn.position.z=Br;const h=oa>0||pa>0,_=oa>0?oa:pa;if(yl)wn.scale.set(pr*Ma,.72,1),wn.rotation.z+=pr*Math.PI*.36,wn.position.y=Rr*.25;else if(h){const f=Math.floor(_*7.5)%4;Sa.map=f===0?dS:f===2?hS:fu;const m=f===0?ip:f===2?sp:Ma;wn.scale.set(pr*m,1,1),wn.position.y=Rr/2+Math.abs(Math.sin(_*11))*.08+d}else{Sa.map=fu;const f=Sn>0?.08*Math.sin(Sn/.22*Math.PI):0;wn.scale.set(pr*Ma*(1-f*.4),1+f,1),wn.position.y=Rr/2+Math.sin(n*.0028)*.022+d}for(const f of Sl){if(!Qt.has(f.room))continue;f.mesh.quaternion.copy(ft.quaternion);let m=0,p=0;if(f.talkBounce>0){f.talkBounce=Math.max(0,f.talkBounce-t*2.4);const S=Math.sin(f.talkBounce*Math.PI);m=S*.14,p=S*.09}f.mesh.scale.set(f.aspect*(1-p*.55),1+p,1),f.mesh.position.y=f.h/2+Math.sin(n*.0024+f.phase)*.018+m}if(W){if(nd.opacity=.2+Math.sin(n*.0055)*.08,up.opacity=.34+Math.sin(n*.007)*.1,wi.visible){wi.position.set(ae.position.x,.032,ae.position.z);const f=.96+Math.sin(n*.0075)*.11;wi.scale.setScalar(f),wi.material.opacity=.58+Math.sin(n*.0075)*.24}if(W.enemy.hp>0||Un>0){Fn.quaternion.copy(ft.quaternion);let f=Math.sin(n*.0029+1.2)*.018;if(ma>0&&(f+=Math.abs(Math.sin(ma*12))*.09),Un>0){Un=Math.min(1,Un+t*2.1),Fn.position.set(tn.x+Hs,.81*(1-Un*.55),tn.z+Gs),Fn.rotation.z+=Un*Math.PI*.42;const m=Math.max(.15,1-Un*.35);Fn.scale.set(gu*Fa*m,m,1),Or.color.setHex(Un<.22?16777215:16007006)}else Fn.position.set(tn.x+Hs,.81+f,tn.z+Gs),Fn.scale.set(gu*Fa,1,1);if(W.enemy.hp>0){const m=dp(tn.x,1.85,tn.z);m.ok?(vn.style.display="block",vn.style.left=`${m.x}px`,vn.style.top=`${m.y}px`):vn.style.display="none"}else vn.style.display="none"}}else vn.style.display!=="none"&&(vn.style.display="none");for(const f of za)if(!(f.life<=0)){if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1;continue}f.vy-=f.gravity*t,f.mesh.position.x+=f.vx*t,f.mesh.position.y+=f.vy*t,f.mesh.position.z+=f.vz*t,f.mesh.position.y<.05&&f.vy<0&&(f.mesh.position.y=.05,f.vy*=-.35,f.vx*=.7,f.vz*=.7),f.mesh.rotation.x+=t*7,f.mesh.rotation.y+=t*9,f.mat.opacity=f.life/f.maxLife}for(const f of Ba){if(f.life<=0)continue;if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1;continue}const m=1-f.life/f.maxLife,p=1-(1-m)*(1-m);f.mesh.scale.setScalar(f.startScale+(f.endScale-f.startScale)*p),f.mat.opacity=(1-m)*.85}for(const f of ka){if(f.life<=0)continue;if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1,f.flash.visible=!1;continue}const m=f.life/f.maxLife;f.mat.opacity=m,f.flashMat.opacity=m,f.flash.scale.setScalar(.6+m*.8)}for(const f of np){if(!Qt.has(f.room))continue;const m=(n*.001*f.speed+f.phase)%1;f.mesh.position.set(f.ox+Math.sin(n*.0018+f.phase*6)*.14,f.oy+m*f.rise,f.oz+Math.cos(n*.0015+f.phase*5)*.1),f.mesh.quaternion.copy(ft.quaternion);const p=.65+m*1.45;f.mesh.scale.set(p,p,1),f.mat.opacity=Math.sin(m*Math.PI)*.28}la=(la+t*.42)%1,Ia.position.y=2.58-la*la*2.34,Ia.visible=la<.96;const x=Math.sin(n*.011)*.04+Math.sin(n*.027)*.025;RS.opacity=.34+x;for(const f of Na){const m=f.assignedRoom==="bunk"||f.assignedRoom==="granny"?Math.sin(n*.0036)*.22:0;f.light.intensity+=(f.targetIntensity+m-f.light.intensity)*l}if(es.rotation.z=Math.sin(n*.0014)*.045,es.rotation.x=Math.cos(n*.0011)*.025,Ds>0){Ds=Math.max(0,Ds-t*1.4),CS.opacity=Ds;const f=1+(1-Ds)*.65;Qs.scale.set(f,f,1)}if(Gi&&(Ft.shadowMap.needsUpdate=!0,du+=1,Gi=!1),Ft.render(ts,ft),ua+=Math.min(.5,u/1e3),Do+=1,ua>=.5){const f=Do/ua;Eh.textContent=`${Math.round(f)} FPS`,Eh.dataset.perf=JSON.stringify({calls:Ft.info.render.calls,triangles:Ft.info.render.triangles,geometries:Ft.info.memory.geometries,textures:Ft.info.memory.textures,programs:Ft.info.programs?.length??0,dpr:va[_r],shadowUpdates:du,visited:Qt.size,avgMs:Math.round(ua/Do*1e3)}),ua=0,Do=0}Uh+=1,Uh>15&&u<250&&_r<va.length-1&&(Io+=u,hc+=1,Io>=2e3&&n-Fh>2500&&(Io/hc>36&&(_r+=1,Ft.setPixelRatio(va[_r]),Fh=n),Io=0,hc=0))}requestAnimationFrame(mp);
