import{p as Xt,I as ul,x as gc,c as pi,P as Os,L as Lp,m as Dp,a as Ip,g as Np,e as ua,b as Up,l as Fp,u as gi,d as Tt,t as Op,i as Gh,f as wn,h as _c,j as zp,k as Tu,n as Bp,o as kp,q as Hp,r as Gp,s as Vp,T as Wp,v as xc,w as vc}from"./loreLogs-C6LegIcw.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Au="188",yr={ROTATE:0,DOLLY:1,PAN:2},xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xp=0,Sd=1,Yp=2,ma=1,qp=2,da=3,Vs=0,Tn=1,on=2,br=0,ga=1,Mc=2,yd=3,bd=4,$p=5,mr=100,Kp=101,Zp=102,Jp=103,Qp=104,jp=200,em=201,tm=202,nm=203,Vh=204,Wh=205,im=206,sm=207,rm=208,am=209,om=210,lm=211,cm=212,um=213,dm=214,Sc=0,yc=1,bc=2,ya=3,Ec=4,wc=5,Tc=6,Ac=7,Ru=0,hm=1,fm=2,ji=0,Xh=1,Yh=2,qh=3,Cu=4,$h=5,Kh=6,Zh=7,Jh=300,xs=301,Ws=302,No=303,Uo=304,ba=1e3,hi=1001,Rc=1002,Et=1003,Rl=1004,Ed=1005,mn=1006,pm=1007,Pr=1008,Vn=1009,Qh=1010,jh=1011,Ea=1012,Pu=1013,Oi=1014,jn=1015,zi=1016,Lu=1017,Du=1018,Lr=1020,ef=35902,tf=35899,nf=1021,sf=1022,Ci=1023,ts=1026,Zi=1027,rf=1028,Iu=1029,Xs=1030,Nu=1031,Uu=1033,Fo=33776,Oo=33777,zo=33778,Bo=33779,Cc=35840,Pc=35841,Lc=35842,Dc=35843,Ic=36196,Nc=37492,Uc=37496,Fc=37488,Oc=37489,$o=37490,zc=37491,Bc=37808,kc=37809,Hc=37810,Gc=37811,Vc=37812,Wc=37813,Xc=37814,Yc=37815,qc=37816,$c=37817,Kc=37818,Zc=37819,Jc=37820,Qc=37821,jc=36492,eu=36494,tu=36495,nu=36283,iu=36284,Ko=36285,su=36286,mm=3200,Zo=0,gm=1,Ji="",Ln="srgb",Jo="srgb-linear",Qo="linear",gt="srgb",Cl=7680,_m=519,xm=512,vm=513,Mm=514,af=515,Sm=516,ym=517,of=518,lf=519,bm=35044,wd="300 es",fi=2e3,wa=2001;function Em(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wm(){const n=Ta("canvas");return n.style.display="block",n}const Td={};function Ad(...n){const e="THREE."+n.shift();console.log(e,...n)}function cf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=cf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=cf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qi(...n){const e=n.join(" ");e in Td||(Td[e]=!0,Ve(...n))}function Tm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Am={[Sc]:Sc,[bc]:Tc,[Ec]:Ec,[ya]:wc,[yc]:yc,[Tc]:bc,[Ac]:Ac,[wc]:ya};class ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ko=Math.PI/180,ru=180/Math.PI;function ka(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Rm(n,e){return(n%e+e)%e}function Pl(n,e,t){return(1-t)*n+t*e}function au(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Fu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Lm={DEG2RAD:ko};class Oe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],_=r[a+1],x=r[a+2],f=r[a+3];if(d!==f||l!==h||c!==_||u!==x){let m=l*h+c*_+u*x+d*f;m<0&&(h=-h,_=-_,x=-x,f=-f,m=-m);let p=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A,l=l*p+h*o,c=c*p+_*o,u=u*p+x*o,d=d*p+f*o}else{l=l*p+h*o,c=c*p+_*o,u=u*p+x*o,d=d*p+f*o;const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],_=r[a+2],x=r[a+3];return e[t]=o*x+u*d+l*_-c*h,e[t+1]=l*x+u*h+c*d-o*_,e[t+2]=c*x+u*_+o*h-l*d,e[t+3]=u*x-o*d-l*h-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),_=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*_*x,this._y=c*_*d-h*u*x,this._z=c*u*x+h*_*d,this._w=c*u*d-h*_*x;break;case"YXZ":this._x=h*u*d+c*_*x,this._y=c*_*d-h*u*x,this._z=c*u*x-h*_*d,this._w=c*u*d+h*_*x;break;case"ZXY":this._x=h*u*d-c*_*x,this._y=c*_*d+h*u*x,this._z=c*u*x+h*_*d,this._w=c*u*d-h*_*x;break;case"ZYX":this._x=h*u*d-c*_*x,this._y=c*_*d+h*u*x,this._z=c*u*x-h*_*d,this._w=c*u*d+h*_*x;break;case"YZX":this._x=h*u*d+c*_*x,this._y=c*_*d+h*u*x,this._z=c*u*x-h*_*d,this._w=c*u*d-h*_*x;break;case"XZY":this._x=h*u*d-c*_*x,this._y=c*_*d-h*u*x,this._z=c*u*x+h*_*d,this._w=c*u*d+h*_*x;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(i>o&&i>d){const _=2*Math.sqrt(1+i-o-d);this._w=(u-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>d){const _=2*Math.sqrt(1+o-i-d);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+u)/_}else{const _=2*Math.sqrt(1+d-i-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ll=new B,Rd=new vs;class Ye{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],_=i[5],x=i[8],f=s[0],m=s[3],p=s[6],S=s[1],A=s[4],E=s[7],T=s[2],y=s[5],g=s[8];return r[0]=a*f+o*S+l*T,r[3]=a*m+o*A+l*y,r[6]=a*p+o*E+l*g,r[1]=c*f+u*S+d*T,r[4]=c*m+u*A+d*y,r[7]=c*p+u*E+d*g,r[2]=h*f+_*S+x*T,r[5]=h*m+_*A+x*y,r[8]=h*p+_*E+x*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,_=c*r-a*l,x=t*d+i*h+s*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const f=1/x;return e[0]=d*f,e[1]=(s*c-u*i)*f,e[2]=(o*i-s*a)*f,e[3]=h*f,e[4]=(u*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=_*f,e[7]=(i*l-c*t)*f,e[8]=(a*t-i*r)*f,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Dl=new Ye,Cd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){const n={enabled:!0,workingColorSpace:Jo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jo]:{primaries:e,whitePoint:i,transfer:Qo,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}const rt=Dm();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let tr;class Im{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{tr===void 0&&(tr=Ta("canvas")),tr.width=e.width,tr.height=e.height;const s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ta("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nm=0;class Ou{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ka(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Im.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let Um=0;const Nl=new B;class cn extends ys{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=hi,s=hi,r=mn,a=Pr,o=Ci,l=Vn,c=cn.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ka(),this.name="",this.source=new Ou(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Jh;cn.DEFAULT_ANISOTROPY=1;class Ut{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=tt(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],_=l[5],x=l[9],f=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-f)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+f)<.1&&Math.abs(x+m)<.1&&Math.abs(c+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,E=(_+1)/2,T=(p+1)/2,y=(u+h)/4,g=(d+f)/4,b=(x+m)/4;return A>E&&A>T?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=y/i,r=g/i):E>T?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=y/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=g/r,s=b/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(d-f)*(d-f)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(d-f)/S,this.z=(h-u)/S,this.w=Math.acos((c+_+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fm extends ys{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ou(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends Fm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class uf extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Om extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Rt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,d,h,_,x,f,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,_,x,f,m)}set(e,t,i,s,r,a,o,l,c,u,d,h,_,x,f,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=_,p[7]=x,p[11]=f,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,_=a*d,x=o*u,f=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=_+x*c,t[5]=h-f*c,t[9]=-o*l,t[2]=f-h*c,t[6]=x+_*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,_=l*d,x=c*u,f=c*d;t[0]=h+f*o,t[4]=x*o-_,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=_*o-x,t[6]=f+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,_=l*d,x=c*u,f=c*d;t[0]=h-f*o,t[4]=-a*d,t[8]=x+_*o,t[1]=_+x*o,t[5]=a*u,t[9]=f-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,_=a*d,x=o*u,f=o*d;t[0]=l*u,t[4]=x*c-_,t[8]=h*c+f,t[1]=l*d,t[5]=f*c+h,t[9]=_*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,_=a*c,x=o*l,f=o*c;t[0]=l*u,t[4]=f-h*d,t[8]=x*d+_,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=_*d+x,t[10]=h-f*d}else if(e.order==="XZY"){const h=a*l,_=a*c,x=o*l,f=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+f,t[5]=a*u,t[9]=_*d-x,t[2]=x*d-_,t[6]=o*u,t[10]=f*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,Bm)}lookAt(e,t,i){const s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),os.crossVectors(i,Fn),os.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),os.crossVectors(i,Fn)),os.normalize(),Ja.crossVectors(Fn,os),s[0]=os.x,s[4]=Ja.x,s[8]=Fn.x,s[1]=os.y,s[5]=Ja.y,s[9]=Fn.y,s[2]=os.z,s[6]=Ja.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],_=i[13],x=i[2],f=i[6],m=i[10],p=i[14],S=i[3],A=i[7],E=i[11],T=i[15],y=s[0],g=s[4],b=s[8],U=s[12],P=s[1],I=s[5],H=s[9],D=s[13],G=s[2],K=s[6],R=s[10],L=s[14],F=s[3],V=s[7],W=s[11],te=s[15];return r[0]=a*y+o*P+l*G+c*F,r[4]=a*g+o*I+l*K+c*V,r[8]=a*b+o*H+l*R+c*W,r[12]=a*U+o*D+l*L+c*te,r[1]=u*y+d*P+h*G+_*F,r[5]=u*g+d*I+h*K+_*V,r[9]=u*b+d*H+h*R+_*W,r[13]=u*U+d*D+h*L+_*te,r[2]=x*y+f*P+m*G+p*F,r[6]=x*g+f*I+m*K+p*V,r[10]=x*b+f*H+m*R+p*W,r[14]=x*U+f*D+m*L+p*te,r[3]=S*y+A*P+E*G+T*F,r[7]=S*g+A*I+E*K+T*V,r[11]=S*b+A*H+E*R+T*W,r[15]=S*U+A*D+E*L+T*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],_=e[14],x=e[3],f=e[7],m=e[11],p=e[15],S=l*_-c*h,A=o*_-c*d,E=o*h-l*d,T=a*_-c*u,y=a*h-l*u,g=a*d-o*u;return t*(f*S-m*A+p*E)-i*(x*S-m*T+p*y)+s*(x*A-f*T+p*g)-r*(x*E-f*y+m*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],_=e[11],x=e[12],f=e[13],m=e[14],p=e[15],S=t*o-i*a,A=t*l-s*a,E=t*c-r*a,T=i*l-s*o,y=i*c-r*o,g=s*c-r*l,b=u*f-d*x,U=u*m-h*x,P=u*p-_*x,I=d*m-h*f,H=d*p-_*f,D=h*p-_*m,G=S*D-A*H+E*I+T*P-y*U+g*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/G;return e[0]=(o*D-l*H+c*I)*K,e[1]=(s*H-i*D-r*I)*K,e[2]=(f*g-m*y+p*T)*K,e[3]=(h*y-d*g-_*T)*K,e[4]=(l*P-a*D-c*U)*K,e[5]=(t*D-s*P+r*U)*K,e[6]=(m*E-x*g-p*A)*K,e[7]=(u*g-h*E+_*A)*K,e[8]=(a*H-o*P+c*b)*K,e[9]=(i*P-t*H-r*b)*K,e[10]=(x*y-f*E+p*S)*K,e[11]=(d*E-u*y-_*S)*K,e[12]=(o*U-a*I-l*b)*K,e[13]=(t*I-i*U+s*b)*K,e[14]=(f*A-x*T-m*S)*K,e[15]=(u*T-d*A+h*S)*K,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,_=r*u,x=r*d,f=a*u,m=a*d,p=o*d,S=l*c,A=l*u,E=l*d,T=i.x,y=i.y,g=i.z;return s[0]=(1-(f+p))*T,s[1]=(_+E)*T,s[2]=(x-A)*T,s[3]=0,s[4]=(_-E)*y,s[5]=(1-(h+p))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(x+A)*g,s[9]=(m-S)*g,s[10]=(1-(h+f))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=nr.set(s[0],s[1],s[2]).length();const o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);const c=1/a,u=1/o,d=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=fi,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),_=(i+s)/(i-s);let x,f;if(l)x=r/(a-r),f=a*r/(a-r);else if(o===fi)x=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===wa)x=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=fi,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),_=-(i+s)/(i-s);let x,f;if(l)x=1/(a-r),f=a/(a-r);else if(o===fi)x=-2/(a-r),f=-(a+r)/(a-r);else if(o===wa)x=-1/(a-r),f=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const nr=new B,ri=new Rt,zm=new B(0,0,0),Bm=new B(1,1,1),os=new B,Ja=new B,Fn=new B,Ld=new Rt,Dd=new vs;class ns{constructor(e=0,t=0,i=0,s=ns.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ns.DEFAULT_ORDER="XYZ";class zu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let km=0;const Id=new B,ir=new vs,Hi=new Rt,Qa=new B,Jr=new B,Hm=new B,Gm=new vs,Nd=new B(1,0,0),Ud=new B(0,1,0),Fd=new B(0,0,1),Od={type:"added"},Vm={type:"removed"},sr={type:"childadded",child:null},Ul={type:"childremoved",child:null};let Fl=!0,Ol=!0;class Xn extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xn.DEFAULT_UP.clone();const e=new B,t=new ns,i=new vs,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Ye}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Fl,this.matrixWorldAutoUpdate=Ol,this.matrixWorldNeedsUpdate=!1,this.layers=new zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Id.copy(e).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qa.copy(e):Qa.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Jr,Qa,this.up):Hi.lookAt(Qa,Jr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Hi),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),sr.child=e,this.dispatchEvent(sr),sr.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vm),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),_=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),_.length>0&&(i.animations=_),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol=e}}Xn.DEFAULT_UP=new B(0,1,0);class yt extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wm={type:"move"};class zl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const f of e.hand.values()){const m=t.getJointPose(f,i),p=this._getHandJoint(c,f);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),_=.02,x=.005;c.inputState.pinching&&h>_+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=_-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Bl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Rm(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Bl(a,r,e+1/3),this.g=Bl(a,r,e),this.b=Bl(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){const i=df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return rt.workingToColorSpace(fn.copy(this),e),Math.round(tt(fn.r*255,0,255))*65536+Math.round(tt(fn.g*255,0,255))*256+Math.round(tt(fn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(fn.copy(this),t);const i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Ln){rt.workingToColorSpace(fn.copy(this),e);const t=fn.r,i=fn.g,s=fn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Rs),ai.s===0&&(ai.h=Rs.h),Rs.s===0&&(Rs.h=ai.h);const i=Pl(ai.h,Rs.h,t),s=Pl(ai.s,Rs.s,t),r=Pl(ai.l,Rs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new je;je.NAMES=df;class Bu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new Bu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xm extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const oi=new B,Gi=new B,kl=new B,Vi=new B,rr=new B,ar=new B,zd=new B,Hl=new B,Gl=new B,Vl=new B,Wl=new Ut,Xl=new Ut,Yl=new Ut;class ps{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),Gi.subVectors(i,t),kl.subVectors(e,t);const a=oi.dot(oi),o=oi.dot(Gi),l=oi.dot(kl),c=Gi.dot(Gi),u=Gi.dot(kl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,_=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-_-x,x,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Wl.setScalar(0),Xl.setScalar(0),Yl.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,i),Yl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector(Yl,r.z),a}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),Gi.subVectors(e,t),oi.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),oi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ps.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ps.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ps.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ps.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ps.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;rr.subVectors(s,i),ar.subVectors(r,i),Hl.subVectors(e,i);const l=rr.dot(Hl),c=ar.dot(Hl);if(l<=0&&c<=0)return t.copy(i);Gl.subVectors(e,s);const u=rr.dot(Gl),d=ar.dot(Gl);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(rr,a);Vl.subVectors(e,r);const _=rr.dot(Vl),x=ar.dot(Vl);if(x>=0&&_<=x)return t.copy(r);const f=_*c-l*x;if(f<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(ar,o);const m=u*x-_*d;if(m<=0&&d-u>=0&&_-x>=0)return zd.subVectors(r,s),o=(d-u)/(d-u+(_-x)),t.copy(s).addScaledVector(zd,o);const p=1/(m+f+h);return a=f*p,o=h*p,t.copy(i).addScaledVector(rr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ha{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qr),eo.subVectors(this.max,Qr),or.subVectors(e.a,Qr),lr.subVectors(e.b,Qr),cr.subVectors(e.c,Qr),!ql(Ym,or,lr,cr,eo)))return!1;ls.subVectors(lr,or),cs.subVectors(cr,lr),Cs.subVectors(or,cr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Cs.z,Cs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Cs.z,0,-Cs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Cs.y,Cs.x,0];return ql(t,or,lr,cr,eo)?(to.crossVectors(ls,cs),t=[to.x,to.y,to.z],ql(t,or,lr,cr,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Wi=[new B,new B,new B,new B,new B,new B,new B,new B],li=new B,ja=new Ha,or=new B,lr=new B,cr=new B,ls=new B,cs=new B,Cs=new B,Qr=new B,eo=new B,to=new B,Ps=new B,Ym=[1,0,0,0,1,0,0,0,1];function ql(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ps.fromArray(n,r);const o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),u=i.dot(Ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Wt=new B,no=new Oe;let qm=0;class Ni extends ys{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bm,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?Fu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pm(e,this.array)}}class hf extends Ni{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ff extends Ni{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Gt extends Ni{constructor(e,t,i){super(new Float32Array(e),t,i)}}const $m=new Ha,jr=new B,$l=new B;class ku{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):$m.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);const t=jr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(jr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add($l)),this.expandByPoint(jr.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Km=0;const Zn=new Rt,Kl=new Xn,ur=new B,On=new Ha,ea=new Ha,vi=new B,io=new B,so=new B;class ei extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Em(e)?ff:hf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,i){return Zn.makeTranslation(e,t,i),this.applyMatrix4(Zn),this}scale(e,t,i){return Zn.makeScale(e,t,i),this.applyMatrix4(Zn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ha);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,On.min),so.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ku);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(io.addVectors(On.min,ea.min),so.addVectors(On.max,ea.max),On.expandByPoint(io),On.expandByPoint(so)):(On.expandByPoint(ea.min),On.expandByPoint(ea.max))}On.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vi.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(e,c),vi.add(ur)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new B,l[U]=new B;const u=new B,d=new B,h=new B,_=new Oe,x=new Oe,f=new Oe,m=new B,p=new B;function S(U,P,I){c[U]=c[P]=c[I]=1,u.fromBufferAttribute(i,U),d.fromBufferAttribute(i,P),h.fromBufferAttribute(i,I),_.fromBufferAttribute(r,U),x.fromBufferAttribute(r,P),f.fromBufferAttribute(r,I),d.sub(u),h.sub(u),x.sub(_),f.sub(_);const H=1/(x.x*f.y-f.x*x.y);isFinite(H)&&(m.copy(d).multiplyScalar(f.y).addScaledVector(h,-x.y).multiplyScalar(H),p.copy(h).multiplyScalar(x.x).addScaledVector(d,-f.x).multiplyScalar(H),o[U].add(m),o[P].add(m),o[I].add(m),l[U].add(p),l[P].add(p),l[I].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let U=0,P=A.length;U<P;++U){const I=A[U],H=I.start,D=I.count;for(let G=H,K=Math.min(e.count,H+D);G<K;G+=3)S(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const E=new B,T=new B,y=new B,g=new B;function b(U){y.fromBufferAttribute(s,U),g.copy(y);const P=o[U];E.copy(P),E.sub(y.multiplyScalar(y.dot(P))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),T.crossVectors(g,P);const H=T.dot(l[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,H)}for(let U=0,P=i.count;U<P;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ni(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,_=i.count;h<_;h++)i.setXYZ(h,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,d=new B;if(e)for(let h=0,_=e.count;h<_;h+=3){const x=e.getX(h+0),f=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,f),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(f,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,_=t.count;h<_;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let _=0,x=0;for(let f=0,m=l.length;f<m;f++){o.isInterleavedBufferAttribute?_=l[f]*o.data.stride+o.offset:_=l[f]*u;for(let p=0;p<u;p++)h[x++]=c[_++]}return new Ni(h,u,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ei,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],_=e(h,i);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const _=c[d];u.push(_.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,_=d.length;h<_;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zl=new B,Zm=new B,Jm=new Ye;class $i{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Zl.subVectors(i,t).cross(Zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Jm.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Qm=0;class kr extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ka(),this.name="",this.type="Material",this.blending=ga,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Wh,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Xi=new B,Jl=new B,ro=new B,ao=new B;class Hu{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jl.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(Jl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),l=-ao.dot(ro),c=ao.lengthSq(),u=Math.abs(1-a*a);let d,h,_,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){const f=1/u;d*=f,h*=f,_=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),_=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),_=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),_=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),_=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),_=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),_=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jl).addScaledVector(ro,h),_}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);const i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,_=e.z-a.z,x=t.x-a.x,f=t.y-a.y,m=t.z-a.z,p=i.x-a.x,S=i.y-a.y,A=i.z-a.z,E=Math.abs(l),T=Math.abs(c),y=Math.abs(u);let g,b,U,P,I,H,D,G,K,R,L,F;if(E>=T&&E>=y?(U=l,H=d,K=x,F=p,l>=0?(g=c,b=u,P=h,I=_,D=f,G=m,R=S,L=A):(g=u,b=c,P=_,I=h,D=m,G=f,R=A,L=S)):T>=y?(U=c,H=h,K=f,F=S,c>=0?(g=u,b=l,P=_,I=d,D=m,G=x,R=A,L=p):(g=l,b=u,P=d,I=_,D=x,G=m,R=p,L=A)):(U=u,H=_,K=m,F=A,u>=0?(g=l,b=c,P=d,I=h,D=x,G=f,R=p,L=S):(g=c,b=l,P=h,I=d,D=f,G=x,R=S,L=p)),U===0)return null;const V=g/U,W=b/U,te=1/U,oe=P-V*H,he=I-W*H,z=D-V*K,ie=G-W*K,le=R-V*F,ve=L-W*F,de=le*ie-ve*z,Ae=oe*ve-he*le,Xe=z*he-ie*oe;if(s){if(de<0||Ae<0||Xe<0)return null}else if((de<0||Ae<0||Xe<0)&&(de>0||Ae>0||Xe>0))return null;const Pe=de+Ae+Xe;if(Pe===0)return null;const Je=te*(de*H+Ae*K+Xe*F);return(Pe>0?Je<0:Je>0)?null:this.at(Je/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bd=new Rt,Ls=new Hu,oo=new ku,kd=new B,lo=new B,co=new B,uo=new B,Hd=new B,Gd=new B,Vd=new B,ho=new Oe,fo=new Oe,po=new Oe,Ql=new Ut,mo=new Ut,Wd=new B,go=new B;class we extends Xn{constructor(e=new ei,t=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){mo.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(Ql.fromBufferAttribute(a[c],t),o?mo.addScaledVector(Ql,d):mo.addScaledVector(Ql.sub(i),d))}i.add(mo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oo.copy(i.boundingSphere),oo.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(oo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(oo,kd)===null||Ls.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Bd.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Bd),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,f=h.length;x<f;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,_.start),A=Math.min(o.count,Math.min(m.start+m.count,_.start+_.count));for(let E=S,T=A;E<T;E+=3){const y=o.getX(E),g=o.getX(E+1),b=o.getX(E+2);s=_o(this,p,e,i,c,u,d,y,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,_.start),f=Math.min(o.count,_.start+_.count);for(let m=x,p=f;m<p;m+=3){const S=o.getX(m),A=o.getX(m+1),E=o.getX(m+2);s=_o(this,a,e,i,c,u,d,S,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,f=h.length;x<f;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,_.start),A=Math.min(l.count,Math.min(m.start+m.count,_.start+_.count));for(let E=S,T=A;E<T;E+=3){const y=E,g=E+1,b=E+2;s=_o(this,p,e,i,c,u,d,y,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,_.start),f=Math.min(l.count,_.start+_.count);for(let m=x,p=f;m<p;m+=3){const S=m,A=m+1,E=m+2;s=_o(this,a,e,i,c,u,d,S,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function jm(n,e,t,i,s,r,a,o){let l;if(e.side===Tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Vs,o),l===null)return null;go.copy(o),go.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(go);return c<t.near||c>t.far?null:{distance:c,point:go.clone(),object:n}}function _o(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,lo),n.getVertexAttribute("position",l,co),n.getVertexAttribute("position",c,uo);const u=jm(n,e,t,i,lo,co,uo,Wd);if(u){const d=new B;ps.getBarycoord(Wd,lo,co,uo,d),s&&(n.getVertexAttribute("uv",o,ho),n.getVertexAttribute("uv",l,fo),n.getVertexAttribute("uv",c,po),u.uv=new Oe().addScaledVector(ho,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),r&&(n.getVertexAttribute("uv1",o,ho),n.getVertexAttribute("uv1",l,fo),n.getVertexAttribute("uv1",c,po),u.uv1=new Oe().addScaledVector(ho,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),a&&(n.getVertexAttribute("normal",o,Hd),n.getVertexAttribute("normal",l,Gd),n.getVertexAttribute("normal",c,Vd),u.normal=new B().addScaledVector(Hd,d.x).addScaledVector(Gd,d.y).addScaledVector(Vd,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new B,materialIndex:0};ps.getNormal(lo,co,uo,h.normal),u.face=h,u.barycoord=d}return u}class e0 extends cn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Et,u=Et,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ds=new ku,t0=new Oe(.5,.5),xo=new B;class Aa{constructor(e=new $i,t=new $i,i=new $i,s=new $i,r=new $i,a=new $i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],_=r[7],x=r[8],f=r[9],m=r[10],p=r[11],S=r[12],A=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,_-u,p-x,T-S).normalize(),s[1].setComponents(c+a,_+u,p+x,T+S).normalize(),s[2].setComponents(c+o,_+d,p+f,T+A).normalize(),s[3].setComponents(c-o,_-d,p-f,T-A).normalize(),i)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,_-h,p-m,T-E).normalize();else if(s[4].setComponents(c-l,_-h,p-m,T-E).normalize(),t===fi)s[5].setComponents(c+l,_+h,p+m,T+E).normalize();else if(t===wa)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);const t=t0.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xd=new Rt;class Gu{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Aa),i[s].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Aa),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Gu().copy(this)}}class pf extends cn{constructor(e=[],t=xs,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class n0 extends cn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dr extends cn{constructor(e,t,i=Oi,s,r,a,o=Et,l=Et,c,u=ts,d=1){if(u!==ts&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ou(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class mf extends Dr{constructor(e,t=Oi,i=xs,s,r,a=Et,o=Et,l,c=ts){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gf extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vt extends ei{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,_=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(d,2));function x(f,m,p,S,A,E,T,y,g,b,U){const P=E/g,I=T/b,H=E/2,D=T/2,G=y/2,K=g+1,R=b+1;let L=0,F=0;const V=new B;for(let W=0;W<R;W++){const te=W*I-D;for(let oe=0;oe<K;oe++){const he=oe*P-H;V[f]=he*S,V[m]=te*A,V[p]=G,c.push(V.x,V.y,V.z),V[f]=0,V[m]=0,V[p]=y>0?1:-1,u.push(V.x,V.y,V.z),d.push(oe/g),d.push(1-W/b),L+=1}}for(let W=0;W<b;W++)for(let te=0;te<g;te++){const oe=h+te+K*W,he=h+te+K*(W+1),z=h+(te+1)+K*(W+1),ie=h+(te+1)+K*W;l.push(oe,he,ie),l.push(he,z,ie),F+=6}o.addGroup(_,F,U),_+=F,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ot extends ei{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],_=[];let x=0;const f=[],m=i/2;let p=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(_,2));function S(){const E=new B,T=new B;let y=0;const g=(t-e)/i;for(let b=0;b<=r;b++){const U=[],P=b/r,I=P*(t-e)+e;for(let H=0;H<=s;H++){const D=H/s,G=D*l+o,K=Math.sin(G),R=Math.cos(G);T.x=I*K,T.y=-P*i+m,T.z=I*R,d.push(T.x,T.y,T.z),E.set(K,g,R).normalize(),h.push(E.x,E.y,E.z),_.push(D,1-P),U.push(x++)}f.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){const P=f[U][b],I=f[U+1][b],H=f[U+1][b+1],D=f[U][b+1];(e>0||U!==0)&&(u.push(P,I,D),y+=3),(t>0||U!==r-1)&&(u.push(I,H,D),y+=3)}c.addGroup(p,y,0),p+=y}function A(E){const T=x,y=new Oe,g=new B;let b=0;const U=E===!0?e:t,P=E===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*P,0),h.push(0,P,0),_.push(.5,.5),x++;const I=x;for(let H=0;H<=s;H++){const G=H/s*l+o,K=Math.cos(G),R=Math.sin(G);g.x=U*R,g.y=m*P,g.z=U*K,d.push(g.x,g.y,g.z),h.push(0,P,0),y.x=K*.5+.5,y.y=R*.5*P+.5,_.push(y.x,y.y),x++}for(let H=0;H<s;H++){const D=T+H,G=I+H;E===!0?u.push(G,G+1,D):u.push(G+1,G,D),b+=3}c.addGroup(p,b,E===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jt extends ei{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,_=[],x=[],f=[],m=[];for(let p=0;p<u;p++){const S=p*h-a;for(let A=0;A<c;A++){const E=A*d-r;x.push(E,-S,0),f.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const A=S+c*p,E=S+c*(p+1),T=S+1+c*(p+1),y=S+1+c*p;_.push(A,E,y),_.push(E,T,y)}this.setIndex(_),this.setAttribute("position",new Gt(x,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ga extends ei{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/s,_=new B,x=new Oe;for(let f=0;f<=s;f++){for(let m=0;m<=i;m++){const p=r+m/i*a;_.x=d*Math.cos(p),_.y=d*Math.sin(p),l.push(_.x,_.y,_.z),c.push(0,0,1),x.x=(_.x/t+1)/2,x.y=(_.y/t+1)/2,u.push(x.x,x.y)}d+=h}for(let f=0;f<s;f++){const m=f*(i+1);for(let p=0;p<i;p++){const S=p+m,A=S,E=S+i+1,T=S+i+2,y=S+1;o.push(A,E,y),o.push(E,T,y)}}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Va extends ei{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new B,h=new B,_=[],x=[],f=[],m=[];for(let p=0;p<=i;p++){const S=[],A=p/i,E=a+A*o,T=e*Math.cos(E),y=Math.sqrt(e*e-T*T);let g=0;p===0&&a===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){const U=b/t,P=s+U*r;d.x=-y*Math.cos(P),d.y=T,d.z=y*Math.sin(P),x.push(d.x,d.y,d.z),h.copy(d).normalize(),f.push(h.x,h.y,h.z),m.push(U+g,1-A),S.push(c++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){const A=u[p][S+1],E=u[p][S],T=u[p+1][S],y=u[p+1][S+1];(p!==0||a>0)&&_.push(A,E,y),(p!==i-1||l<Math.PI)&&_.push(E,T,y)}this.setIndex(_),this.setAttribute("position",new Gt(x,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wa extends ei{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],d=[],h=new B,_=new B,x=new B;for(let f=0;f<=i;f++){const m=a+f/i*o;for(let p=0;p<=s;p++){const S=p/s*r;_.x=(e+t*Math.cos(m))*Math.cos(S),_.y=(e+t*Math.cos(m))*Math.sin(S),_.z=t*Math.sin(m),c.push(_.x,_.y,_.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),x.subVectors(_,h).normalize(),u.push(x.x,x.y,x.z),d.push(p/s),d.push(f/i)}}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){const p=(s+1)*f+m-1,S=(s+1)*(f-1)+m-1,A=(s+1)*(f-1)+m,E=(s+1)*f+m;l.push(p,S,E),l.push(S,A,E)}this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ir(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Yd(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Yd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Sn(n){const e={};for(let t=0;t<n.length;t++){const i=Ir(n[t]);for(const s in i)e[s]=i[s]}return e}function Yd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function i0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _f(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const s0={clone:Ir,merge:Sn};var r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ys extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=i0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(s.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class o0 extends Ys{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dl extends kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bt extends kr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Ru,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class l0 extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class c0 extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(qd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!qd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function qd(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class u0{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const _=c[d],x=c[d+1];if(_.global&&(_.lastIndex=0),_.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const d0=new u0;class Vu{constructor(e){this.manager=e!==void 0?e:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Vu.DEFAULT_MATERIAL_NAME="__DEFAULT";const dr=new WeakMap;class h0 extends Vu{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=jl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=dr.get(a);d===void 0&&(d=[],dr.set(a,d)),d.push({onLoad:t,onError:s})}return a}const o=Ta("img");function l(){u(),t&&t(this);const d=dr.get(this)||[];for(let h=0;h<d.length;h++){const _=d[h];_.onLoad&&_.onLoad(this)}dr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),jl.remove(`image:${e}`);const h=dr.get(this)||[];for(let _=0;_<h.length;_++){const x=h[_];x.onError&&x.onError(d)}dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),jl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class f0 extends Vu{constructor(e){super(e)}load(e,t,i,s){const r=new cn,a=new h0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Wu extends Xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class p0 extends Wu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ec=new Rt,$d=new B,Kd=new B;class xf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===wa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vo=new B,Mo=new vs,Mi=new B;class vf extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,Mo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(vo,Mo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const us=new B,Zd=new Oe,Jd=new Oe;class di extends vf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ru*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ru*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Zd,Jd),t.subVectors(Jd,Zd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ko*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class m0 extends xf{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0}}class g0 extends Wu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new m0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Xu extends vf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _0 extends xf{constructor(){super(new Xu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class x0 extends Wu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new _0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const hr=-90,fr=1;class Yu extends Xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new di(hr,fr,e,t);s.layers=this.layers,this.add(s);const r=new di(hr,fr,e,t);r.layers=this.layers,this.add(r);const a=new di(hr,fr,e,t);a.layers=this.layers,this.add(a);const o=new di(hr,fr,e,t);o.layers=this.layers,this.add(o);const l=new di(hr,fr,e,t);l.layers=this.layers,this.add(l);const c=new di(hr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,_),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class v0 extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Qd=new Rt;class M0{constructor(e,t,i=0,s=1/0){this.ray=new Hu(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(e,t=!0,i=[]){return ou(e,this,i,t),i.sort(jd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ou(e[s],this,i,t);return i.sort(jd),i}}function jd(n,e){return n.distance-e.distance}function ou(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)ou(r[a],e,t,!0)}}class eh{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class S0 extends ys{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function th(n,e,t,i){const s=y0(i);switch(t){case nf:return n*e;case rf:return n*e/s.components*s.byteLength;case Iu:return n*e/s.components*s.byteLength;case Xs:return n*e*2/s.components*s.byteLength;case Nu:return n*e*2/s.components*s.byteLength;case sf:return n*e*3/s.components*s.byteLength;case Ci:return n*e*4/s.components*s.byteLength;case Uu:return n*e*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Dc:return Math.max(n,16)*Math.max(e,8)/4;case Cc:case Lc:return Math.max(n,8)*Math.max(e,8)/2;case Ic:case Nc:case Fc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uc:case $o:case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jc:case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ko:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(n){switch(n){case Vn:case Qh:return{byteLength:1,components:1};case Ea:case jh:case zi:return{byteLength:2,components:1};case Lu:case Du:return{byteLength:2,components:4};case Oi:case Pu:case jn:return{byteLength:4,components:1};case ef:case tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Au}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Au);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function b0(n){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,h=u.byteLength,_=n.createBuffer();n.bindBuffer(c,_),n.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let _=0;for(let x=1;x<h.length;x++){const f=h[_],m=h[x];m.start<=f.start+f.count+1?f.count=Math.max(f.count,m.start+m.count-f.start):(++_,h[_]=m)}h.length=_+1;for(let x=0,f=h.length;x<f;x++){const m=h[x];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ANISOTROPY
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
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
#endif`,Sg=`uniform sampler2D dfgLUT;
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
}`,yg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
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
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,f_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,__=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const b_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform float backgroundBlurriness;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,L_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,z_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,k_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,Y_=`#define PHONG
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
}`,q_=`#define STANDARD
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
}`,$_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,Z_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:E0,alphahash_pars_fragment:w0,alphamap_fragment:T0,alphamap_pars_fragment:A0,alphatest_fragment:R0,alphatest_pars_fragment:C0,aomap_fragment:P0,aomap_pars_fragment:L0,batching_pars_vertex:D0,batching_vertex:I0,begin_vertex:N0,beginnormal_vertex:U0,bsdfs:F0,iridescence_fragment:O0,bumpmap_pars_fragment:z0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:G0,color_fragment:V0,color_pars_fragment:W0,color_pars_vertex:X0,color_vertex:Y0,common:q0,defaultnormal_vertex:$0,displacementmap_pars_vertex:K0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:Q0,colorspace_fragment:j0,colorspace_pars_fragment:eg,envmap_fragment:tg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:ag,fog_pars_vertex:og,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:fg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:_g,lights_phong_fragment:xg,lights_phong_pars_fragment:vg,lights_physical_fragment:Mg,lights_physical_pars_fragment:Sg,lights_fragment_begin:yg,lights_fragment_maps:bg,lights_fragment_end:Eg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Cg,map_fragment:Pg,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:zg,morphtarget_pars_vertex:Bg,morphtarget_vertex:kg,normal_fragment_begin:Hg,normal_fragment_maps:Gg,normal_pars_fragment:Vg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Qg,premultiplied_alpha_fragment:jg,project_vertex:e_,dithering_fragment:t_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:a_,shadowmap_vertex:o_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:u_,skinning_vertex:d_,skinnormal_vertex:h_,specularmap_fragment:f_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:__,transmission_pars_fragment:x_,uv_pars_fragment:v_,uv_pars_vertex:M_,uv_vertex:S_,worldpos_vertex:y_,background_vert:b_,background_frag:E_,backgroundCube_vert:w_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:R_,depth_vert:C_,depth_frag:P_,distance_vert:L_,distance_frag:D_,equirect_vert:I_,equirect_frag:N_,linedashed_vert:U_,linedashed_frag:F_,meshbasic_vert:O_,meshbasic_frag:z_,meshlambert_vert:B_,meshlambert_frag:k_,meshmatcap_vert:H_,meshmatcap_frag:G_,meshnormal_vert:V_,meshnormal_frag:W_,meshphong_vert:X_,meshphong_frag:Y_,meshphysical_vert:q_,meshphysical_frag:$_,meshtoon_vert:K_,meshtoon_frag:Z_,points_vert:J_,points_frag:Q_,shadow_vert:j_,shadow_frag:ex,sprite_vert:tx,sprite_frag:nx};class qu extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new pf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vt(5,5,5),r=new Ys({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:br});r.uniforms.tEquirect.value=t;const a=new we(s,r),o=t.minFilter;return t.minFilter===Pr&&(t.minFilter=mn),new Yu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Sf{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yu(1,10,null),this._boxMesh=new we(new vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===xs||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function jo(n,e,t){return new qu(n,{minFilter:Pr,generateMipmaps:e,type:zi,colorSpace:Jo,depthBuffer:t})}function Hr(n,e,t){return new Ys({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Tn,blending:br,depthTest:!1,depthWrite:!1})}function nh(n){return Hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ih(n){return Hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ix=256,sh=256,sx=512;class rx{constructor(e){this._cubeMapGenerator=new Sf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(au(6/r),16),ix),o=Math.min(2*a,sh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=jo(a,!1,!1),i.texture.minFilter=mn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ax());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===xs||e.mapping===Ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(au(s),sh),sx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function ax(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const be={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},wi={basic:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Sn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Sn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Sn([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Sn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Sn([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Sn([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Sn([be.common,be.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Sn([be.lights,be.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};wi.physical={uniforms:Sn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const So={r:0,b:0,g:0},ox=new Rt,yf=new Ye;yf.set(-1,0,0,0,1,0,0,0,1);function lx(n,e,t,i,s,r){const a=new je(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null,_=new WeakMap,x=null;function f(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){const g=y.mapping;(g===xs||g===Ws||g===No||g===Uo)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(T):y=e.get(y)}return y}function m(T){const y=T.background;let g=_.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},_.set(T,g));const b=T.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==b){const U=y.image;if(!(U&&(y.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;x===null&&(x=new rx(n)),g.renderTarget=x.fromTexture(y,b,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function p(T){let y=!1;const g=f(T);g===null?A(a,o):g&&g.isColor&&(A(g,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(T,y){const g=f(y);g&&g.isCubeTexture?(c===void 0&&(c=new we(new vt(1,1,1),new Ys({name:"BackgroundCubeMaterial",uniforms:Ir(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yf),c.material.toneMapped=rt.getTransfer(g.colorSpace)!==gt,(u!==g||d!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new we(new Jt(2,2),new Ys({name:"BackgroundMaterial",uniforms:Ir(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=rt.getTransfer(g.colorSpace)!==gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,y){T.getRGB(So,_f(n)),t.buffers.color.setClear(So.r,So.g,So.b,y,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:p,addToRenderList:S,dispose:E}}function cx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(I,H,D,G,K){let R=!1;const L=d(I,G,D,H);r!==L&&(r=L,c(r.object)),R=_(I,G,D,K),R&&x(I,G,D,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,E(I,H,D,G),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function d(I,H,D,G){const K=G.wireframe===!0;let R=i[H.id];R===void 0&&(R={},i[H.id]=R);const L=I.isInstancedMesh===!0?I.id:0;let F=R[L];F===void 0&&(F={},R[L]=F);let V=F[D.id];V===void 0&&(V={},F[D.id]=V);let W=V[K];return W===void 0&&(W=h(l()),V[K]=W),W}function h(I){const H=[],D=[],G=[];for(let K=0;K<t;K++)H[K]=0,D[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:G,object:I,attributes:{},index:null}}function _(I,H,D,G){const K=r.attributes,R=H.attributes;let L=0;const F=D.getAttributes();for(const V in F)if(F[V].location>=0){const te=K[V];let oe=R[V];if(oe===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor)),te===void 0||te.attribute!==oe||oe&&te.data!==oe.data)return!0;L++}return r.attributesNum!==L||r.index!==G}function x(I,H,D,G){const K={},R=H.attributes;let L=0;const F=D.getAttributes();for(const V in F)if(F[V].location>=0){let te=R[V];te===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));const oe={};oe.attribute=te,te&&te.data&&(oe.data=te.data),K[V]=oe,L++}r.attributes=K,r.attributesNum=L,r.index=G}function f(){const I=r.newAttributes;for(let H=0,D=I.length;H<D;H++)I[H]=0}function m(I){p(I,0)}function p(I,H){const D=r.newAttributes,G=r.enabledAttributes,K=r.attributeDivisors;D[I]=1,G[I]===0&&(n.enableVertexAttribArray(I),G[I]=1),K[I]!==H&&(n.vertexAttribDivisor(I,H),K[I]=H)}function S(){const I=r.newAttributes,H=r.enabledAttributes;for(let D=0,G=H.length;D<G;D++)H[D]!==I[D]&&(n.disableVertexAttribArray(D),H[D]=0)}function A(I,H,D,G,K,R,L){L===!0?n.vertexAttribIPointer(I,H,D,K,R):n.vertexAttribPointer(I,H,D,G,K,R)}function E(I,H,D,G){f();const K=G.attributes,R=D.getAttributes(),L=H.defaultAttributeValues;for(const F in R){const V=R[F];if(V.location>=0){let W=K[F];if(W===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){const te=W.normalized,oe=W.itemSize,he=e.get(W);if(he===void 0)continue;const z=he.buffer,ie=he.type,le=he.bytesPerElement,ve=ie===n.INT||ie===n.UNSIGNED_INT||W.gpuType===Pu;if(W.isInterleavedBufferAttribute){const de=W.data,Ae=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Xe=W.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Pe=0;Pe<V.locationSize;Pe++)p(V.location+Pe,de.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)m(V.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Pe=0;Pe<V.locationSize;Pe++)A(V.location+Pe,oe/V.locationSize,ie,te,Ae*le,(Xe+oe/V.locationSize*Pe)*le,ve)}else{if(W.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)p(V.location+de,W.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let de=0;de<V.locationSize;de++)m(V.location+de);n.bindBuffer(n.ARRAY_BUFFER,z);for(let de=0;de<V.locationSize;de++)A(V.location+de,oe/V.locationSize,ie,te,oe*le,oe/V.locationSize*de*le,ve)}}else if(L!==void 0){const te=L[F];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(V.location,te);break;case 3:n.vertexAttrib3fv(V.location,te);break;case 4:n.vertexAttrib4fv(V.location,te);break;default:n.vertexAttrib1fv(V.location,te)}}}}S()}function T(){U();for(const I in i){const H=i[I];for(const D in H){const G=H[D];for(const K in G){const R=G[K];for(const L in R)u(R[L].object),delete R[L];delete G[K]}}delete i[I]}}function y(I){if(i[I.id]===void 0)return;const H=i[I.id];for(const D in H){const G=H[D];for(const K in G){const R=G[K];for(const L in R)u(R[L].object),delete R[L];delete G[K]}}delete i[I.id]}function g(I){for(const H in i){const D=i[H];for(const G in D){const K=D[G];if(K[I.id]===void 0)continue;const R=K[I.id];for(const L in R)u(R[L].object),delete R[L];delete K[I.id]}}}function b(I){for(const H in i){const D=i[H],G=I.isInstancedMesh===!0?I.id:0,K=D[G];if(K!==void 0){for(const R in K){const L=K[R];for(const F in L)u(L[F].object),delete L[F];delete K[R]}delete D[G],Object.keys(D).length===0&&delete i[H]}}}function U(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:f,enableAttribute:m,disableUnusedAttributes:S}}function ux(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let _=0;_<u;_++)h+=c[_];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Ci&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const b=g===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Vn&&g!==jn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:x,maxTextureSize:f,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:E,maxSamples:T,samples:y}}function hx(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new $i,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const _=d.length!==0||h||i!==0||s;return s=h,i=d.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,_){const x=d.clippingPlanes,f=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{const S=r?0:i,A=S*4;let E=p.clippingState||null;l.value=E,E=u(x,h,A,_);for(let T=0;T!==A;++T)E[T]=t[T];p.clippingState=E,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,_,x){const f=d!==null?d.length:0;let m=null;if(f!==0){if(m=l.value,x!==!0||m===null){const p=_+f*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,E=_;A!==f;++A,E+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,m}}const rh=256,fx=3,px=20,bf=256,Ef=16,mx=3,gx=new B,_x=new je;class el{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=gx}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,_=l.autoClearDepth,x=l.autoClearStencil,f=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(e.background=l.getClearColor(_x));const m=new Yu(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=_,l.autoClearStencil=x,e.background=f,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rh,au(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===Ws?this._setSize(e.image.length===0?rh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=jo(e,!1,!1),i=Math.log2(e)-fx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xx(),this._integrationMaterial=vx());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ef);for(let a=0;a<=i;a++){const o=el.lodToRoughness(a,i);if(a>i-mx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mx());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function xx(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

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
	`)}function vx(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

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
	`)}function Mx(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${px}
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
	`)}function Sx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,_=!1){return h==null?null:_?a(h):r(h)}function r(h){if(h&&h.isTexture){const _=h.mapping;if(_===No||_===Uo)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const f=new qu(x.height);return f.fromEquirectangularTexture(n,h),e.set(h,f),h.addEventListener("dispose",c),o(f.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const _=h.mapping,x=_===No||_===Uo,f=_===xs||_===Ws;if(x||f){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new el(n)),m=x?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const S=h.image;return x&&S&&S.height>0||f&&S&&l(S)?(i===null&&(i=new el(n)),m=x?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,_){return _===No?h.mapping=xs:_===Uo&&(h.mapping=Ws),h}function l(h){let _=0;const x=6;for(let f=0;f<x;f++)h[f]!==void 0&&_++;return _===x}function c(h){const _=h.target;_.removeEventListener("dispose",c);const x=e.get(_);x!==void 0&&(e.delete(_),x.dispose())}function u(h){const _=h.target;_.removeEventListener("dispose",u);const x=t.get(_);x!==void 0&&(t.delete(_),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function yx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Qi("WebGLRenderer: "+i+" extension not supported."),s}}}function bx(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);const f=r.get(x);f&&(e.remove(f),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,f){return s[f.id]!==void 0||(f.addEventListener("dispose",o),s[f.id]=new WeakRef(f),a.register(f,f.id,f),t.memory.geometries++),f}function u(x){const f=x.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function d(x){const f=x.index,m=x.attributes.position;let p=0;if(m===void 0)return;const S=f!==null?f.count:m.count-1,A=m.count>=65535?ff:hf,E=new A(Math.ceil(S/3)*6,1),T=E.array;if(f!==null){const g=f.array;p=f.version;for(let b=0,U=0;b<S;b+=3){const P=g[b+0],I=g[b+1],H=g[b+2];T[U++]=P,T[U++]=I,T[U++]=I,T[U++]=H,T[U++]=H,T[U++]=P}}else{p=m.version;for(let g=0,b=0;g<S;g+=3){const U=g+0,P=g+1,I=g+2;T[b++]=U,T[b++]=P,T[b++]=P,T[b++]=I,T[b++]=I,T[b++]=U}}E.version=p;const y=r.get(x);y&&e.remove(y),r.set(x,E)}function h(x){const f=r.get(x);if(f){const m=x.index;m!==null&&f.version<m.version&&d(x)}else d(x);return r.get(x)}function _(){for(const x in s){const f=s[x].deref();f!==void 0&&l(f)}}return{get:c,update:u,getWireframeAttribute:h,dispose:_}}function Ex(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,_){_!==0&&(n.drawElementsInstanced(i,h,r,d*a,_),t.update(h,i,_))}function u(d,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,_);let f=0;for(let m=0;m<_;m++)f+=h[m];t.update(f,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function wx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Tx(n,e,t){const i=new WeakMap,s=new Ut;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let U=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;_===!0&&(A=1),x===!0&&(A=2),f===!0&&(A=3);let E=o.attributes.position.count*A,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*T*4*d),g=new uf(y,E,T,d);g.type=jn,g.needsUpdate=!0;const b=A*4;for(let P=0;P<d;P++){const I=m[P],H=p[P],D=S[P],G=E*T*4*P;for(let K=0;K<I.count;K++){const R=K*b;_===!0&&(s.fromBufferAttribute(I,K),y[G+R+0]=s.x,y[G+R+1]=s.y,y[G+R+2]=s.z,y[G+R+3]=0),x===!0&&(s.fromBufferAttribute(H,K),y[G+R+4]=s.x,y[G+R+5]=s.y,y[G+R+6]=s.z,y[G+R+7]=0),f===!0&&(s.fromBufferAttribute(D,K),y[G+R+8]=s.x,y[G+R+9]=s.y,y[G+R+10]=s.z,y[G+R+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new Oe(E,T)},i.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let f=0;f<c.length;f++)_+=c[f];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Ax(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const _=c.skeleton;r.get(_)!==u&&(_.update(),r.set(_,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Rx={[Xh]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[Cu]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function Cx(n,e,t,i,s,r){const a=new Ii(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new ei;u.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Gt([0,2,0,0,2,0],2));const d=new o0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new we(u,d),_=new Xu(-1,1,1,-1,0,1);let x=null,f=null,m=!1,p,S=null,A=[],E=!1,T=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let b=0;b<A.length;b++){const U=A[b];U.setSize&&U.setSize(y,g)}},this.setEffects=function(y){A=y,E=A.length>0&&A[0].isRenderPass===!0;const g=a.width,b=a.height;A.length>0&&o===null&&(o=new Ii(g,b,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new Ii(g,b,{type:zi,depthBuffer:!1,stencilBuffer:!1}));const U=s===!0&&A.some(P=>P.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Dr(g,b),r===!0&&(c.format=Zi,c.type=Lr)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let P=0;P<A.length;P++){const I=A[P];I.setSize&&I.setSize(g,b),U&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===ji&&A.length===0)return!1;if(S=g,g!==null){const b=g.width,U=g.height;(a.width!==b||a.height!==U)&&this.setSize(b,U)}return E===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=ji,!0},this.hasRenderPass=function(){return E},this.end=function(y){y.toneMapping=p,m=!0;const g=performance.now(),b=(g-T)/1e3;T=g;let U=a,P=o;for(let I=0;I<A.length;I++){const H=A[I];H.enabled!==!1&&(H.render(y,P,U,b),H.needsSwap!==!1&&(U=P,P=P===o?l:o))}if(x!==y.outputColorSpace||f!==y.toneMapping){x=y.outputColorSpace,f=y.toneMapping,d.defines={},rt.getTransfer(x)===gt&&(d.defines.SRGB_TRANSFER="");const I=Rx[f];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,y.setRenderTarget(S),y.render(h,_),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const wf=new cn,Tf=new Dr(1,1),Af=new mf(1),Rf=new uf,Cf=new Om,Pf=new pf,ah=[],oh=[],lh=new Float32Array(16),ch=new Float32Array(9),uh=new Float32Array(4);function Gr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hl(n,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Px(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function Dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function Ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function Nx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;uh.set(i),n.uniformMatrix2fv(this.addr,!1,uh),jt(t,i)}}function Ux(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;ch.set(i),n.uniformMatrix3fv(this.addr,!1,ch),jt(t,i)}}function Fx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;lh.set(i),n.uniformMatrix4fv(this.addr,!1,lh),jt(t,i)}}function Ox(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function Hx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Vx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function Wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function fl(n){return n.version===0&&(n.compareFunction=lf,n.needsUpdate=!0),n}function Xx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fl(Tf):r=wf,t.setTexture2D(e||r,s)}function Yx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cf,s)}function qx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fl(Af):r=Pf,t.setTextureCube(e||r,s)}function $x(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rf,s)}function Kx(n){switch(n){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Ix;case 35674:return Nx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return zx;case 35668:case 35672:return Bx;case 35669:case 35673:return kx;case 5125:return Hx;case 36294:return Gx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return $x}}function Zx(n,e){n.uniform1fv(this.addr,e)}function Jx(n,e){const t=Gr(e,this.size,2);n.uniform2fv(this.addr,t)}function Qx(n,e){const t=Gr(e,this.size,3);n.uniform3fv(this.addr,t)}function jx(n,e){const t=Gr(e,this.size,4);n.uniform4fv(this.addr,t)}function ev(n,e){const t=Gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tv(n,e){const t=Gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nv(n,e){const t=Gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function iv(n,e){n.uniform1iv(this.addr,e)}function sv(n,e){n.uniform2iv(this.addr,e)}function rv(n,e){n.uniform3iv(this.addr,e)}function av(n,e){n.uniform4iv(this.addr,e)}function ov(n,e){n.uniform1uiv(this.addr,e)}function lv(n,e){n.uniform2uiv(this.addr,e)}function cv(n,e){n.uniform3uiv(this.addr,e)}function uv(n,e){n.uniform4uiv(this.addr,e)}function dv(n,e,t){const i=this.cache,s=e.length,r=hl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=fl(Tf):a=wf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hv(n,e,t){const i=this.cache,s=e.length,r=hl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cf,r[a])}function fv(n,e,t){const i=this.cache,s=e.length,r=hl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=fl(Af):a=Pf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function pv(n,e,t){const i=this.cache,s=e.length,r=hl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rf,r[a])}function mv(n){switch(n){case 5126:return Zx;case 35664:return Jx;case 35665:return Qx;case 35666:return jx;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return av;case 5125:return ov;case 36294:return lv;case 36295:return cv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}class gv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kx(t.type)}}class _v{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mv(t.type)}}class xv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const tc=/(\w+)(\])?(\[|\.)?/g;function dh(n,e){n.seq.push(e),n.map[e.id]=e}function vv(n,e,t){const i=n.name,s=i.length;for(tc.lastIndex=0;;){const r=tc.exec(i),a=tc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dh(t,c===void 0?new gv(o,n,e):new _v(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new xv(o),dh(t,d)),t=d}}}class Ho{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vv(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function hh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Mv=37297;let Sv=0;function yv(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const fh=new Ye;function bv(n){rt._getMatrix(fh,rt.workingColorSpace,n);const e=`mat3( ${fh.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case Qo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ph(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+yv(n.getShaderSource(e),o)}else return r}function Ev(n,e){const t=bv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const wv={[Xh]:"Linear",[Yh]:"Reinhard",[qh]:"Cineon",[Cu]:"ACESFilmic",[Kh]:"AgX",[Zh]:"Neutral",[$h]:"Custom"};function Tv(n,e){const t=wv[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yo=new B;function Av(){rt.getLuminanceCoefficients(yo);const n=yo.x.toFixed(4),e=yo.y.toFixed(4),t=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Cv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Pv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ha(n){return n!==""}function mh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(n){return n.replace(Lv,Dv)}function Dv(n,e){const t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lu(t)}const Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(n){return n.replace(Iv,Nv)}function Nv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Uv={[ma]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function Fv(n){return Uv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ov={[Ws]:"ENVMAP_MODE_REFRACTION"};function zv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ov[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Bv={[Ru]:"ENVMAP_BLENDING_MULTIPLY",[hm]:"ENVMAP_BLENDING_MIX",[fm]:"ENVMAP_BLENDING_ADD"};function kv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[n.combine]||"ENVMAP_BLENDING_NONE"}function Hv(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Fv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zv(t),d=kv(t),h=Rv(t),_=Cv(r),x=s.createProgram();let f,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(f=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ji?Tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ev("linearToOutputTexel",t.outputColorSpace),Av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=lu(a),a=mh(a,t),a=gh(a,t),o=lu(o),o=mh(o,t),o=gh(o,t),a=_h(a),o=_h(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,f=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=p+f+a,A=p+m+o,E=hh(s,s.VERTEX_SHADER,S),T=hh(s,s.FRAGMENT_SHADER,A);s.attachShader(x,E),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(P){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(T)||"",G=I.trim(),K=H.trim(),R=D.trim();let L=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,T);else{const V=ph(s,E,"vertex"),W=ph(s,T,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+V+`
`+W)}else G!==""?Ve("WebGLProgram: Program Info Log:",G):(K===""||R==="")&&(F=!1);F&&(P.diagnostics={runnable:L,programLog:G,vertexShader:{log:K,prefix:f},fragmentShader:{log:R,prefix:m}})}s.deleteShader(E),s.deleteShader(T),g=new Ho(s,x),b=Pv(s,x)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(x,Mv)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}let Gv=0;class Vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Wv(e),t.set(e,i)),i}}class Wv{constructor(e){this.id=Gv++,this.code=e,this.usedTimes=0}}function Xv(n){return n===Xs||n===$o||n===Ko}function Yv(n,e,t,i,s,r){const a=new zu,o=new Vv,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,U,P,I,H){const D=P.fog,G=I.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,R=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,L=e.get(g.envMap||K,R),F=h[g.type];let V=i.precision;g.precision!==null&&(V=i.getMaxPrecision(g.precision),V!==g.precision&&Ve("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));const W=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,te=W!==void 0?W.length:0;let oe=0;G.morphAttributes.position!==void 0&&(oe=1),G.morphAttributes.normal!==void 0&&(oe=2),G.morphAttributes.color!==void 0&&(oe=3);let he,z,ie,le;if(F){const ye=wi[F];he=ye.vertexShader,z=ye.fragmentShader}else{he=g.vertexShader,z=g.fragmentShader;const ye=o.getVertexShaderStage(g),Ke=o.getFragmentShaderStage(g);o.update(g,ye,Ke),ie=ye.id,le=Ke.id}const ve=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Ae=I.isInstancedMesh===!0,Xe=I.isBatchedMesh===!0,Pe=!!g.map,Je=!!g.matcap,at=!!L,Qe=at&&L.isPMREMTexture===!0,It=!!g.aoMap,Mt=!!g.lightMap,vn=!!g.bumpMap&&g.wireframe===!1,Ct=!!g.normalMap,ni=!!g.displacementMap,sn=!!g.emissiveMap,Un=!!g.metalnessMap,qn=!!g.roughnessMap,$n=g.anisotropy>0,O=g.clearcoat>0,Kn=g.diffuseRoughness>0,Pt=g.dispersion>0,Lt=g.retroreflectivity>0,me=g.iridescence>0,Yt=g.sheen>0,ze=g.transmission>0,Ge=$n&&!!g.anisotropyMap,w=O&&!!g.clearcoatMap,v=O&&!!g.clearcoatNormalMap,X=O&&!!g.clearcoatRoughnessMap,se=Kn&&!!g.diffuseRoughnessMap,ne=me&&!!g.iridescenceMap,fe=me&&!!g.iridescenceThicknessMap,ge=Yt&&!!g.sheenColorMap,j=Yt&&!!g.sheenRoughnessMap,ee=!!g.specularMap,pe=!!g.specularColorMap,Te=!!g.specularIntensityMap,C=ze&&!!g.transmissionMap,Q=ze&&!!g.thicknessMap,re=!!g.gradientMap,ue=!!g.alphaMap,Me=g.alphaTest>0,Se=!!g.alphaHash,Be=!!g.extensions;let ae=ji;g.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(ae=n.toneMapping);const qe=Qe?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,De={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:he,fragmentShader:z,defines:g.defines,customVertexShaderID:ie,customFragmentShaderID:le,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:Xe,batchingColor:Xe&&I._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&I.instanceColor!==null,instancingMorph:Ae&&I.morphTexture!==null,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:Je,envMap:at,envMapMode:at&&L.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?qe.length-1:null,envMapSize:Qe?qe[0].width:null,aoMap:It,lightMap:Mt,bumpMap:vn,normalMap:Ct,displacementMap:ni,emissiveMap:sn,normalMapObjectSpace:Ct&&g.normalMapType===gm,normalMapTangentSpace:Ct&&g.normalMapType===Zo,packedNormalMap:Ct&&g.normalMapType===Zo&&Xv(g.normalMap.format),metalnessMap:Un,roughnessMap:qn,anisotropy:$n,anisotropyMap:Ge,clearcoat:O,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:X,diffuseRoughness:Kn,diffuseRoughnessMap:se,dispersion:Pt,retroreflection:Lt,iridescence:me,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:Yt,sheenColorMap:ge,sheenRoughnessMap:j,specularMap:ee,specularColorMap:pe,specularIntensityMap:Te,transmission:ze,transmissionMap:C,thicknessMap:Q,gradientMap:re,opaque:g.transparent===!1&&g.blending===ga&&g.alphaToCoverage===!1,alphaMap:ue,alphaTest:Me,alphaHash:Se,combine:g.combine,mapUv:Pe&&_(g.map.channel),aoMapUv:It&&_(g.aoMap.channel),lightMapUv:Mt&&_(g.lightMap.channel),bumpMapUv:vn&&_(g.bumpMap.channel),normalMapUv:Ct&&_(g.normalMap.channel),displacementMapUv:ni&&_(g.displacementMap.channel),emissiveMapUv:sn&&_(g.emissiveMap.channel),metalnessMapUv:Un&&_(g.metalnessMap.channel),roughnessMapUv:qn&&_(g.roughnessMap.channel),anisotropyMapUv:Ge&&_(g.anisotropyMap.channel),clearcoatMapUv:w&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&_(g.sheenRoughnessMap.channel),specularMapUv:ee&&_(g.specularMap.channel),specularColorMapUv:pe&&_(g.specularColorMap.channel),specularIntensityMapUv:Te&&_(g.specularIntensityMap.channel),transmissionMapUv:C&&_(g.transmissionMap.channel),thicknessMapUv:Q&&_(g.thicknessMap.channel),alphaMapUv:ue&&_(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ct||$n),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(Pe||ue),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&Ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&rt.getTransfer(g.map.colorSpace)===gt,decodeVideoTextureEmissive:sn&&g.emissiveMap.isVideoTexture===!0&&rt.getTransfer(g.emissiveMap.colorSpace)===gt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===on,flipSided:g.side===Tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Be&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&g.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function f(g){const b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(const U in g.defines)b.push(U),b.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){const b=h[g.type];let U;if(b){const P=wi[b];U=s0.clone(P.uniforms)}else U=g.uniforms;return U}function A(g,b){let U=u.get(b);return U!==void 0?++U.usedTimes:(U=new Hv(n,b,g,s),c.push(U),u.set(b,U)),U}function E(g){if(--g.usedTimes===0){const b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:S,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:y}}function qv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $v(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function o(h,_,x,f,m,p){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:_,material:x,materialVariant:a(h),groupOrder:f,renderOrder:h.renderOrder,z:m,group:p},n[e]=S):(S.id=h.id,S.object=h,S.geometry=_,S.material=x,S.materialVariant=a(h),S.groupOrder=f,S.renderOrder=h.renderOrder,S.z=m,S.group=p),e++,S}function l(h,_,x,f,m,p,S){S.reversedDepth===!0&&(m=-m);const A=o(h,_,x,f,m,p);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):t.push(A)}function c(h,_,x,f,m,p){const S=o(h,_,x,f,m,p);x.transmission>0?i.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function u(h,_){t.length>1&&t.sort(h||$v),i.length>1&&i.sort(_||vh),s.length>1&&s.sort(_||vh)}function d(){for(let h=e,_=n.length;h<_;h++){const x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Kv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Mh,n.set(i,[a])):s>=r.length?(a=new Mh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Zv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new je};break;case"SpotLight":t={position:new B,direction:new B,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Jv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Qv=0;function jv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function e1(n){const e=new Zv,t=Jv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Rt,a=new Rt;function o(c){let u=0,d=0,h=0,_=0,x=0,f=0,m=0,p=0,S=0,A=0,E=0,T=0,y=0,g=0,b=0,U=0;c.sort(jv);for(let I=0,H=c.length;I<H;I++){const D=c[I],G=D.color,K=D.intensity,R=D.distance;let L=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xs?L=D.shadow.map.texture:L=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*K,d+=G.g*K,h+=G.b*K;else if(D.isSunLight){const F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,W=t.get(D);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[x]=W,i.sunShadowMap[x]=L;const te=V.getViewportCount();for(let oe=0;oe<te;oe++)i.sunShadowMatrix[f+oe]=V.getMatrix(oe),i.sunShadowCascade[f+oe]=V._cascadeData[oe];f+=te,x++}i.sun[_]=F,_++}else if(D.isDirectionalLight){const F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,W=t.get(D);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=L,i.directionalShadowMatrix[m]=D.shadow.matrix,T++}i.directional[m]=F,m++}else if(D.isSpotLight){const F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(G).multiplyScalar(K),F.distance=R,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[S]=F;const V=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,V.updateMatrices(D),D.castShadow&&U++),i.spotLightMatrix[S]=V.matrix,D.castShadow){const W=t.get(D);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.spotShadow[S]=W,i.spotShadowMap[S]=L,g++}S++}else if(D.isRectAreaLight){const F=e.get(D);F.color.copy(G).multiplyScalar(K),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=F,A++}else if(D.isPointLight){const F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){const V=D.shadow,W=t.get(D);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=D.shadow.matrix,y++}i.point[p]=F,p++}else if(D.isHemisphereLight){const F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(K),F.groundColor.copy(D.groundColor).multiplyScalar(K),i.hemi[E]=F,E++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const P=i.hash;(P.sunLength!==_||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==S||P.rectAreaLength!==A||P.hemiLength!==E||P.numSunShadows!==x||P.numDirectionalShadows!==T||P.numPointShadows!==y||P.numSpotShadows!==g||P.numSpotMaps!==b)&&(i.sun.length=_,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=p,i.hemi.length=E,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=f,i.sunShadowCascade.length=f,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-U,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=U,P.sunLength=_,P.directionalLength=m,P.pointLength=p,P.spotLength=S,P.rectAreaLength=A,P.hemiLength=E,P.numSunShadows=x,P.numDirectionalShadows=T,P.numPointShadows=y,P.numSpotShadows=g,P.numSpotMaps=b,i.version=Qv++)}function l(c,u){let d=0,h=0,_=0,x=0,f=0,m=0;const p=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const E=c[S];if(E.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),d++}else if(E.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(E.isSpotLight){const T=i.spot[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),x++}else if(E.isRectAreaLight){const T=i.rectArea[f];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),f++}else if(E.isPointLight){const T=i.point[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),_++}else if(E.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Sh(n){const e=new e1(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function t1(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Sh(n),e.set(s,[o])):r>=a.length?(o=new Sh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
}`,s1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],r1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],yh=new Rt,ta=new B,nc=new B;function a1(n,e,t){let i=new Aa;const s=new Oe,r=new Oe,a=new Ut,o=new l0,l=new c0,c={},u=t.maxTextureSize,d={[Vs]:Tn,[Tn]:Vs,[on]:on},h=new Ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),_=h.clone();_.defines.HORIZONTAL_PASS=1;const x=new ei;x.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const f=new we(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let p=this.type;this.render=function(y,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===qp&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);const U=n.getRenderTarget(),P=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),H=n.state;H.setBlending(br),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const D=p!==this.type;D&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(K=>K.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,K=y.length;G<K;G++){const R=y[G],L=R.shadow;if(L===void 0){Ve("WebGLShadowMap:",R,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const F=L.getFrameExtents();s.multiply(F),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,L.mapSize.y=r.y));const V=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=V,L.map===null||D===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===da){if(R.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ii(s.x,s.y,{format:Xs,type:zi,minFilter:mn,magFilter:mn,generateMipmaps:!1}),L.map.texture.name=R.name+".shadowMap",L.map.depthTexture=new Dr(s.x,s.y,jn),L.map.depthTexture.name=R.name+".shadowMapDepth",L.map.depthTexture.format=ts,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Et,L.map.depthTexture.magFilter=Et}else R.isPointLight?(L.map=new qu(s.x),L.map.depthTexture=new mf(s.x,Oi)):(L.map=new Ii(s.x,s.y),L.map.depthTexture=new Dr(s.x,s.y,Oi)),L.map.depthTexture.name=R.name+".shadowMap",L.map.depthTexture.format=ts,this.type===ma?(L.map.depthTexture.compareFunction=V?of:af,L.map.depthTexture.minFilter=mn,L.map.depthTexture.magFilter=mn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Et,L.map.depthTexture.magFilter=Et);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);const W=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();R.isPointLight!==!0&&L.updateMatrices(R,b);const te=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:b.layers;for(let oe=0;oe<W;oe++){const he=L.getCamera(oe);if(R.isPointLight){const z=L.camera,ie=L.matrix,le=R.distance||z.far;le!==z.far&&(z.far=le,z.updateProjectionMatrix()),ta.setFromMatrixPosition(R.matrixWorld),z.position.copy(ta),nc.copy(z.position),nc.add(s1[oe]),z.up.copy(r1[oe]),z.lookAt(nc),z.updateMatrixWorld(),ie.makeTranslation(-ta.x,-ta.y,-ta.z),yh.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),L._frustum.setFromProjectionMatrix(yh,z.coordinateSystem,z.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,oe),n.clear();else{oe===0&&(n.setRenderTarget(L.map),n.clear());const z=L.getViewport(oe);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),H.viewport(a)}i=L.getFrustum(oe),E(g,b,he,R,te,this.type)}L.isPointLightShadow!==!0&&this.type===da&&S(L,b),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(U,P,I)};function S(y,g){const b=e.update(f);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,_.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ii(s.x,s.y,{format:Xs,type:zi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,b,h,f,null),_.uniforms.shadow_pass.value=y.mapPass.texture,_.uniforms.resolution.value.set(y.map.width,y.map.height),_.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,b,_,f,null)}function A(y,g,b,U){let P=null;const I=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)P=I;else if(P=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const H=P.uuid,D=g.uuid;let G=c[H];G===void 0&&(G={},c[H]=G);let K=G[D];K===void 0&&(K=P.clone(),G[D]=K,g.addEventListener("dispose",T)),P=K}if(P.visible=g.visible,P.wireframe=g.wireframe,U===da?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:d[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const H=n.properties.get(P);H.light=b}return P}function E(y,g,b,U,P,I){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===da)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const G=e.update(y),K=y.material;if(Array.isArray(K)){const R=G.groups;for(let L=0,F=R.length;L<F;L++){const V=R[L],W=K[V.materialIndex];if(W&&W.visible){const te=A(y,W,U,I);y.onBeforeShadow(n,y,g,b,G,te,V),n.renderBufferDirect(b,null,G,te,y,V),y.onAfterShadow(n,y,g,b,G,te,V)}}}else if(K.visible){const R=A(y,K,U,I);y.onBeforeShadow(n,y,g,b,G,R,null),n.renderBufferDirect(b,null,G,R,y,null),y.onAfterShadow(n,y,g,b,G,R,null)}}const D=y.children;for(let G=0,K=D.length;G<K;G++)E(D[G],g,b,U,P,I)}function T(y){y.target.removeEventListener("dispose",T);for(const b in c){const U=c[b],P=y.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function o1(n,e){function t(){let C=!1;const Q=new Ut;let re=null;const ue=new Ut(0,0,0,0);return{setMask:function(Me){re!==Me&&!C&&(n.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){C=Me},setClear:function(Me,Se,Be,ae,qe){qe===!0&&(Me*=ae,Se*=ae,Be*=ae),Q.set(Me,Se,Be,ae),ue.equals(Q)===!1&&(n.clearColor(Me,Se,Be,ae),ue.copy(Q))},reset:function(){C=!1,re=null,ue.set(-1,0,0,0)}}}function i(){let C=!1,Q=!1,re=null,ue=null,Me=null;return{setReversed:function(Se){if(Q!==Se){const Be=e.get("EXT_clip_control");Se?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Q=Se;const ae=Me;Me=null,this.setClear(ae)}},getReversed:function(){return Q},setTest:function(Se){Se?de(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(Se){re!==Se&&!C&&(n.depthMask(Se),re=Se)},setFunc:function(Se){if(Q&&(Se=Am[Se]),ue!==Se){switch(Se){case Sc:n.depthFunc(n.NEVER);break;case yc:n.depthFunc(n.ALWAYS);break;case bc:n.depthFunc(n.LESS);break;case ya:n.depthFunc(n.LEQUAL);break;case Ec:n.depthFunc(n.EQUAL);break;case wc:n.depthFunc(n.GEQUAL);break;case Tc:n.depthFunc(n.GREATER);break;case Ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Se}},setLocked:function(Se){C=Se},setClear:function(Se){Me!==Se&&(Me=Se,Q&&(Se=1-Se),n.clearDepth(Se))},reset:function(){C=!1,re=null,ue=null,Me=null,Q=!1}}}function s(){let C=!1,Q=null,re=null,ue=null,Me=null,Se=null,Be=null,ae=null,qe=null;return{setTest:function(De){C||(De?de(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(De){Q!==De&&!C&&(n.stencilMask(De),Q=De)},setFunc:function(De,ye,Ke){(re!==De||ue!==ye||Me!==Ke)&&(n.stencilFunc(De,ye,Ke),re=De,ue=ye,Me=Ke)},setOp:function(De,ye,Ke){(Se!==De||Be!==ye||ae!==Ke)&&(n.stencilOp(De,ye,Ke),Se=De,Be=ye,ae=Ke)},setLocked:function(De){C=De},setClear:function(De){qe!==De&&(n.clearStencil(De),qe=De)},reset:function(){C=!1,Q=null,re=null,ue=null,Me=null,Se=null,Be=null,ae=null,qe=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},_=new WeakMap,x=[],f=null,m=!1,p=null,S=null,A=null,E=null,T=null,y=null,g=null,b=new je(0,0,0),U=0,P=!1,I=null,H=null,D=null,G=null,K=null;const R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,F=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(V)[1]),L=F>=1):V.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),L=F>=2);let W=null,te={};const oe=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),z=new Ut().fromArray(oe),ie=new Ut().fromArray(he);function le(C,Q,re,ue){const Me=new Uint8Array(4),Se=n.createTexture();n.bindTexture(C,Se),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<re;Be++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Q+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Se}const ve={};ve[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(ya),Ct(!1),ni(Sd),de(n.CULL_FACE),Mt(br);function de(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function Ae(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function Xe(C,Q){return C===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Q&&h[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),h[n.DRAW_FRAMEBUFFER]=Q,h[n.READ_FRAMEBUFFER]=Q,!0):h[C]===Q?!1:(n.bindFramebuffer(C,Q),h[C]=Q,!0)}function Pe(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),h[C]||null}function Je(C,Q){let re=x,ue=!1;if(C){re=_.get(Q),re===void 0&&(re=[],_.set(Q,re));const Me=C.textures;if(re.length!==Me.length||re[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Be=Me.length;Se<Be;Se++)re[Se]=n.COLOR_ATTACHMENT0+Se;re.length=Me.length,ue=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,ue=!0);ue&&n.drawBuffers(re)}function at(C){return f!==C?(n.useProgram(C),f=C,!0):!1}const Qe={[mr]:n.FUNC_ADD,[Kp]:n.FUNC_SUBTRACT,[Zp]:n.FUNC_REVERSE_SUBTRACT};Qe[Jp]=n.MIN,Qe[Qp]=n.MAX;const It={[jp]:n.ZERO,[em]:n.ONE,[tm]:n.SRC_COLOR,[Vh]:n.SRC_ALPHA,[om]:n.SRC_ALPHA_SATURATE,[rm]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[Wh]:n.ONE_MINUS_SRC_ALPHA,[am]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[lm]:n.CONSTANT_COLOR,[cm]:n.ONE_MINUS_CONSTANT_COLOR,[um]:n.CONSTANT_ALPHA,[dm]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(C,Q,re,ue,Me,Se,Be,ae,qe,De){if(C===br){m===!0&&(Ae(n.BLEND),m=!1);return}if(m===!1&&(de(n.BLEND),m=!0),C!==$p){if(C!==p||De!==P){if((S!==mr||T!==mr)&&(n.blendEquation(n.FUNC_ADD),S=mr,T=mr),De)switch(C){case ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFunc(n.ONE,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",C);break}else switch(C){case ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yd:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",C);break}A=null,E=null,y=null,g=null,b.set(0,0,0),U=0,p=C,P=De}return}Me=Me||Q,Se=Se||re,Be=Be||ue,(Q!==S||Me!==T)&&(n.blendEquationSeparate(Qe[Q],Qe[Me]),S=Q,T=Me),(re!==A||ue!==E||Se!==y||Be!==g)&&(n.blendFuncSeparate(It[re],It[ue],It[Se],It[Be]),A=re,E=ue,y=Se,g=Be),(ae.equals(b)===!1||qe!==U)&&(n.blendColor(ae.r,ae.g,ae.b,qe),b.copy(ae),U=qe),p=C,P=!1}function vn(C,Q){C.side===on?Ae(n.CULL_FACE):de(n.CULL_FACE);let re=C.side===Tn;Q&&(re=!re),Ct(re),C.blending===ga&&C.transparent===!1?Mt(br):Mt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const ue=C.stencilWrite;o.setTest(ue),ue&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Un(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(C){I!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),I=C)}function ni(C){C!==Xp?(de(n.CULL_FACE),C!==H&&(C===Sd?n.cullFace(n.BACK):C===Yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),H=C}function sn(C){C!==D&&(L&&n.lineWidth(C),D=C)}function Un(C,Q,re){C?(de(n.POLYGON_OFFSET_FILL),(G!==Q||K!==re)&&(G=Q,K=re,a.getReversed()&&(Q=-Q,re=-re),n.polygonOffset(Q,re))):Ae(n.POLYGON_OFFSET_FILL)}function qn(C){C?de(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function $n(C){C===void 0&&(C=n.TEXTURE0+R-1),W!==C&&(n.activeTexture(C),W=C)}function O(C,Q,re){re===void 0&&(W===null?re=n.TEXTURE0+R-1:re=W);let ue=te[re];ue===void 0&&(ue={type:void 0,texture:void 0},te[re]=ue),(ue.type!==C||ue.texture!==Q)&&(W!==re&&(n.activeTexture(re),W=re),n.bindTexture(C,Q||ve[C]),ue.type=C,ue.texture=Q)}function Kn(){const C=te[W];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function me(){try{n.texSubImage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function Yt(){try{n.texSubImage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function w(){try{n.texStorage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function v(){try{n.texStorage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function X(){try{n.texImage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function se(){try{n.texImage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function ne(C){return d[C]!==void 0?d[C]:n.getParameter(C)}function fe(C,Q){d[C]!==Q&&(n.pixelStorei(C,Q),d[C]=Q)}function ge(C){z.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),z.copy(C))}function j(C){ie.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ie.copy(C))}function ee(C,Q){let re=c.get(Q);re===void 0&&(re=new WeakMap,c.set(Q,re));let ue=re.get(C);ue===void 0&&(ue=n.getUniformBlockIndex(Q,C.name),n.uniformBlockBinding(Q,ue,ue),re.set(C,ue))}function pe(C,Q,re){const Me=c.get(Q).get(C);l[Me]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,re),l[Me]=re)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},W=null,te={},h={},l={},_=new WeakMap,x=[],f=null,m=!1,p=null,S=null,A=null,E=null,T=null,y=null,g=null,b=new je(0,0,0),U=0,P=!1,I=null,H=null,D=null,G=null,K=null,z.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ae,bindFramebuffer:Xe,getBoundFramebuffer:Pe,drawBuffers:Je,useProgram:at,setBlending:Mt,setMaterial:vn,setFlipSided:Ct,setCullFace:ni,setLineWidth:sn,setPolygonOffset:Un,setScissorTest:qn,activeTexture:$n,bindTexture:O,unbindTexture:Kn,compressedTexImage2D:Pt,compressedTexImage3D:Lt,texImage2D:X,texImage3D:se,pixelStorei:fe,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:pe,texStorage2D:w,texStorage3D:v,texSubImage2D:me,texSubImage3D:Yt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ge,scissor:ge,viewport:j,reset:Te}}function l1(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,d=new Set;let h;const _=new WeakMap,x=new Set,f=new FinalizationRegistry(w=>x.delete(w));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return m?new OffscreenCanvas(w,v):Ta("canvas")}function S(w,v,X){let se=1;const ne=Ge(w);if((ne.width>X||ne.height>X)&&(se=X/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const fe=Math.floor(se*ne.width),ge=Math.floor(se*ne.height);h===void 0&&(h=p(fe,ge));const j=v?p(fe,ge):h;return j.width=fe,j.height=ge,j.getContext("2d").drawImage(w,0,0,fe,ge),Ve("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+ge+")."),j}else return"data"in w&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function A(w){return w.type===jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function E(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,v,X,se,ne,fe=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ge;se&&(ge=e.get("EXT_texture_norm16"),ge||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===n.RED&&(X===n.FLOAT&&(j=n.R32F),X===n.HALF_FLOAT&&(j=n.R16F),X===n.UNSIGNED_BYTE&&(j=n.R8),X===n.UNSIGNED_SHORT&&ge&&(j=ge.R16_EXT),X===n.SHORT&&ge&&(j=ge.R16_SNORM_EXT)),v===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.R8UI),X===n.UNSIGNED_SHORT&&(j=n.R16UI),X===n.UNSIGNED_INT&&(j=n.R32UI),X===n.BYTE&&(j=n.R8I),X===n.SHORT&&(j=n.R16I),X===n.INT&&(j=n.R32I)),v===n.RG&&(X===n.FLOAT&&(j=n.RG32F),X===n.HALF_FLOAT&&(j=n.RG16F),X===n.UNSIGNED_BYTE&&(j=n.RG8),X===n.UNSIGNED_SHORT&&ge&&(j=ge.RG16_EXT),X===n.SHORT&&ge&&(j=ge.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RG8UI),X===n.UNSIGNED_SHORT&&(j=n.RG16UI),X===n.UNSIGNED_INT&&(j=n.RG32UI),X===n.BYTE&&(j=n.RG8I),X===n.SHORT&&(j=n.RG16I),X===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGB8UI),X===n.UNSIGNED_SHORT&&(j=n.RGB16UI),X===n.UNSIGNED_INT&&(j=n.RGB32UI),X===n.BYTE&&(j=n.RGB8I),X===n.SHORT&&(j=n.RGB16I),X===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),X===n.UNSIGNED_INT&&(j=n.RGBA32UI),X===n.BYTE&&(j=n.RGBA8I),X===n.SHORT&&(j=n.RGBA16I),X===n.INT&&(j=n.RGBA32I)),v===n.RGB&&(X===n.UNSIGNED_SHORT&&ge&&(j=ge.RGB16_EXT),X===n.SHORT&&ge&&(j=ge.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),v===n.RGBA){const ee=fe?Qo:rt.getTransfer(ne);X===n.FLOAT&&(j=n.RGBA32F),X===n.HALF_FLOAT&&(j=n.RGBA16F),X===n.UNSIGNED_BYTE&&(j=ee===gt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ge&&(j=ge.RGBA16_EXT),X===n.SHORT&&ge&&(j=ge.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(w,v){let X;return w?v===null||v===Oi||v===Lr?X=n.DEPTH24_STENCIL8:v===jn?X=n.DEPTH32F_STENCIL8:v===Ea&&(X=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Oi||v===Lr?X=n.DEPTH_COMPONENT24:v===jn?X=n.DEPTH_COMPONENT32F:v===Ea&&(X=n.DEPTH_COMPONENT16),X}function b(w,v){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Et&&w.minFilter!==mn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function U(w){const v=new WeakRef(w);i.get(w).__ref=v,x.add(v),f.register(w,v,v)}function P(w){const v=i.get(w).__ref;v!==void 0&&(x.delete(v),f.unregister(v))}function I(w){D(w.target)}function H(w){G(w.target)}function D(w){w.removeEventListener("dispose",I),P(w),R(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function G(w){w.removeEventListener("dispose",H),P(w),F(w)}function K(){for(const w of x){const v=w.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):D(v))}x.clear(),d.clear()}function R(w){const v=i.get(w);if(v.__webglInit===void 0)return;const X=w.source,se=_.get(X);if(se){const ne=se[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&L(w),Object.keys(se).length===0&&_.delete(X)}i.remove(w)}function L(w){const v=i.get(w);n.deleteTexture(v.__webglTexture);const X=w.source,se=_.get(X);delete se[v.__cacheKey],a.memory.textures--}function F(w){const v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();const X=w.depthTexture;if(X&&X.renderTarget===w&&D(X),w.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let fe=0;fe<v.__webglFramebuffer[ne].length;fe++)n.deleteFramebuffer(v.__webglFramebuffer[ne][fe]);else n.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[ne]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const se=w.textures;for(let ne=0,fe=se.length;ne<fe;ne++){const ge=i.get(se[ne]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(se[ne])}i.remove(w)}let V=0;function W(){V=0}function te(){return V}function oe(w){V=w}function he(){const w=V;return w>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function z(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ie(w,v){const X=i.get(w);if(w.isVideoTexture&&Yt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){const se=w.image;if(se===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(X,w,v);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+v)}function le(w,v){const X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Mt(X,w,v);return}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+v)}function ve(w,v){const X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Mt(X,w,v);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+v)}function de(w,v){const X=i.get(w);if(w.version>0&&X.__version!==w.version){vn(X,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+v)}const Ae={[ba]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[Rc]:n.MIRRORED_REPEAT},Xe={[Et]:n.NEAREST,[Rl]:n.NEAREST_MIPMAP_NEAREST,[Ed]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[pm]:n.LINEAR_MIPMAP_NEAREST,[Pr]:n.LINEAR_MIPMAP_LINEAR},Pe={[xm]:n.NEVER,[lf]:n.ALWAYS,[vm]:n.LESS,[af]:n.LEQUAL,[Mm]:n.EQUAL,[of]:n.GEQUAL,[Sm]:n.GREATER,[ym]:n.NOTEQUAL};function Je(w,v){let X=v.magFilter,se=v.minFilter;if(v.type===jn&&v.format!==ts&&v.format!==Zi&&e.has("OES_texture_float_linear")===!1&&((X!==Et||se!==Et&&se!==Rl)&&Qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Et,se=se!==Et&&se!==mn&&v.mipmaps.length>0?Rl:Et),n.texParameteri(w,n.TEXTURE_WRAP_S,Ae[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Ae[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Ae[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Xe[X]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Xe[se]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Et||v.minFilter!==Ed&&v.minFilter!==Pr||v.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function at(w,v){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",I),U(v));const se=v.source;let ne=_.get(se);ne===void 0&&(ne={},_.set(se,ne));const fe=z(v);if(fe!==w.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[fe].usedTimes++;const ge=ne[w.__cacheKey];ge!==void 0&&(ne[w.__cacheKey].usedTimes--,ge.usedTimes===0&&L(v)),w.__cacheKey=fe,w.__webglTexture=ne[fe].texture}return X}function Qe(w,v,X){return Math.floor(Math.floor(w/X)/v)}function It(w,v,X,se){const fe=w.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,X,se,v.data);else{fe.sort((Te,C)=>Te.start-C.start);let ge=0;for(let Te=1;Te<fe.length;Te++){const C=fe[ge],Q=fe[Te],re=C.start+C.count,ue=Qe(Q.start,v.width,4),Me=Qe(C.start,v.width,4);Q.start<=re+1&&ue===Me&&Qe(Q.start+Q.count-1,v.width,4)===ue?C.count=Math.max(C.count,Q.start+Q.count-C.start):(++ge,fe[ge]=Q)}fe.length=ge+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Te=0,C=fe.length;Te<C;Te++){const Q=fe[Te],re=Math.floor(Q.start/4),ue=Math.ceil(Q.count/4),Me=re%v.width,Se=Math.floor(re/v.width),Be=ue,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,Me,Se,Be,ae,X,se,v.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Mt(w,v,X){let se=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=n.TEXTURE_3D);const ne=at(w,v),fe=v.source;t.bindTexture(se,w.__webglTexture,n.TEXTURE0+X);const ge=i.get(fe);if(fe.version!==ge.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const ae=rt.getPrimaries(rt.workingColorSpace),qe=v.colorSpace===Ji?null:rt.getPrimaries(v.colorSpace),De=v.colorSpace===Ji||ae===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=S(v.image,!1,s.maxTextureSize);ee=ze(v,ee);const pe=r.convert(v.format,v.colorSpace),Te=r.convert(v.type);let C=y(v.internalFormat,pe,Te,v.normalized,v.colorSpace,v.isVideoTexture);Je(se,v);let Q;const re=v.mipmaps,ue=v.isVideoTexture!==!0,Me=ge.__version===void 0||ne===!0,Se=fe.dataReady,Be=b(v,ee);if(v.isDepthTexture)C=g(v.format===Zi,v.type),Me&&(ue?t.texStorage2D(n.TEXTURE_2D,1,C,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,C,ee.width,ee.height,0,pe,Te,null));else if(v.isDataTexture)if(re.length>0){ue&&Me&&t.texStorage2D(n.TEXTURE_2D,Be,C,re[0].width,re[0].height);for(let ae=0,qe=re.length;ae<qe;ae++)Q=re[ae],ue?Se&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Q.width,Q.height,pe,Te,Q.data):t.texImage2D(n.TEXTURE_2D,ae,C,Q.width,Q.height,0,pe,Te,Q.data);v.generateMipmaps=!1}else ue?(Me&&t.texStorage2D(n.TEXTURE_2D,Be,C,ee.width,ee.height),Se&&It(v,ee,pe,Te)):t.texImage2D(n.TEXTURE_2D,0,C,ee.width,ee.height,0,pe,Te,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ue&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,C,re[0].width,re[0].height,ee.depth);for(let ae=0,qe=re.length;ae<qe;ae++)if(Q=re[ae],v.format!==Ci)if(pe!==null)if(ue){if(Se)if(v.layerUpdates.size>0){const De=th(Q.width,Q.height,v.format,v.type);for(const ye of v.layerUpdates){const Ke=Q.data.subarray(ye*De/Q.data.BYTES_PER_ELEMENT,(ye+1)*De/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ye,Q.width,Q.height,1,pe,Ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ee.depth,pe,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,C,Q.width,Q.height,ee.depth,0,Q.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ee.depth,pe,Te,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,C,Q.width,Q.height,ee.depth,0,pe,Te,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ue&&Me&&t.texStorage2D(n.TEXTURE_2D,Be,C,re[0].width,re[0].height);for(let ae=0,qe=re.length;ae<qe;ae++)Q=re[ae],v.format!==Ci?pe!==null?ue?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Q.width,Q.height,pe,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,C,Q.width,Q.height,0,Q.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Se&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Q.width,Q.height,pe,Te,Q.data):t.texImage2D(n.TEXTURE_2D,ae,C,Q.width,Q.height,0,pe,Te,Q.data)}else if(v.isDataArrayTexture)if(ue){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,C,ee.width,ee.height,ee.depth),Se)if(v.layerUpdates.size>0){const ae=th(ee.width,ee.height,v.format,v.type);for(const qe of v.layerUpdates){const De=ee.data.subarray(qe*ae/ee.data.BYTES_PER_ELEMENT,(qe+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qe,ee.width,ee.height,1,pe,Te,De)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Te,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,ee.width,ee.height,ee.depth,0,pe,Te,ee.data);else if(v.isData3DTexture)ue?(Me&&t.texStorage3D(n.TEXTURE_3D,Be,C,ee.width,ee.height,ee.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Te,ee.data)):t.texImage3D(n.TEXTURE_3D,0,C,ee.width,ee.height,ee.depth,0,pe,Te,ee.data);else if(v.isFramebufferTexture){if(Me)if(ue)t.texStorage2D(n.TEXTURE_2D,Be,C,ee.width,ee.height);else{let ae=ee.width,qe=ee.height;for(let De=0;De<Be;De++)t.texImage2D(n.TEXTURE_2D,De,C,ae,qe,0,pe,Te,null),ae>>=1,qe>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ae){ae.appendChild(ee),d.add(v),ae.onpaint=Ke=>{const Vt=Ke.changedElements;for(const ii of d)Vt.includes(ii.image)&&(ii.needsUpdate=!0)},ae.requestPaint();return}let qe;try{qe=ae.getElementImageDefaultSize(ee)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;ae.requestPaint();return}const De=Math.ceil(qe.width),ye=Math.ceil(qe.height);if(De===0||ye===0)return;(Me||w.__width!==De||w.__height!==ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,ye,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=De,w.__height=ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:De,height:ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(ue&&Me){const ae=Ge(re[0]);t.texStorage2D(n.TEXTURE_2D,Be,C,ae.width,ae.height)}for(let ae=0,qe=re.length;ae<qe;ae++)Q=re[ae],ue?Se&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,pe,Te,Q):t.texImage2D(n.TEXTURE_2D,ae,C,pe,Te,Q);v.generateMipmaps=!1}else if(ue){if(Me){const ae=Ge(ee);t.texStorage2D(n.TEXTURE_2D,Be,C,ae.width,ae.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Te,ee)}else t.texImage2D(n.TEXTURE_2D,0,C,pe,Te,ee);A(v)&&v.mipmapsAutoUpdate===!0&&E(se),ge.__version=fe.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function vn(w,v,X){if(v.image.length!==6)return;const se=at(w,v),ne=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+X);const fe=i.get(ne);if(ne.version!==fe.__version||se===!0){t.activeTexture(n.TEXTURE0+X);const ge=rt.getPrimaries(rt.workingColorSpace),j=v.colorSpace===Ji?null:rt.getPrimaries(v.colorSpace),ee=v.colorSpace===Ji||ge===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const pe=v.isCompressedTexture||v.image[0].isCompressedTexture,Te=v.image[0]&&v.image[0].isDataTexture,C=[];for(let ye=0;ye<6;ye++)!pe&&!Te?C[ye]=S(v.image[ye],!0,s.maxCubemapSize):C[ye]=Te?v.image[ye].image:v.image[ye],C[ye]=ze(v,C[ye]);const Q=C[0],re=r.convert(v.format,v.colorSpace),ue=r.convert(v.type);let Me=y(v.internalFormat,re,ue,v.normalized,v.colorSpace);const Se=v.isVideoTexture!==!0,Be=fe.__version===void 0||se===!0,ae=ne.dataReady;let qe=b(v,Q);Je(n.TEXTURE_CUBE_MAP,v);let De;if(v.isDepthTexture){if(Me=g(v.format===Zi,v.type),Be)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,Q.width,Q.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Me,Q.width,Q.height,0,re,ue,null)}else if(pe){Se&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Me,Q.width,Q.height);for(let ye=0;ye<6;ye++){De=C[ye].mipmaps;for(let Ke=0;Ke<De.length;Ke++){const Vt=De[Ke];v.format!==Ci?re!==null?Se?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,Vt.width,Vt.height,re,Vt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,Me,Vt.width,Vt.height,0,Vt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,Vt.width,Vt.height,re,ue,Vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,Me,Vt.width,Vt.height,0,re,ue,Vt.data)}}}else{if(De=v.mipmaps,Se&&Be){De.length>0&&qe++;const ye=Ge(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Me,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Te){Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,C[ye].width,C[ye].height,re,ue,C[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Me,C[ye].width,C[ye].height,0,re,ue,C[ye].data);for(let Ke=0;Ke<De.length;Ke++){const ii=De[Ke].image[ye].image;Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,ii.width,ii.height,re,ue,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,Me,ii.width,ii.height,0,re,ue,ii.data)}}else{Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,re,ue,C[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Me,re,ue,C[ye]);for(let Ke=0;Ke<De.length;Ke++){const Vt=De[Ke];Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,re,ue,Vt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,Me,re,ue,Vt.image[ye])}}}A(v)&&v.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),fe.__version=ne.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ct(w,v,X,se,ne,fe){const ge=r.convert(X.format,X.colorSpace),j=r.convert(X.type),ee=y(X.internalFormat,ge,j,X.normalized,X.colorSpace),pe=i.get(v),Te=i.get(X);if(Te.__renderTarget=v,!pe.__hasExternalTextures){const C=Math.max(1,v.width>>fe),Q=Math.max(1,v.height>>fe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,ee,C,Q,v.depth,0,ge,j,null):t.texImage2D(ne,fe,ee,C,Q,0,ge,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),me(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ne,Te.__webglTexture,0,Lt(v)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ne,Te.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ni(w,v,X){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){const se=v.depthTexture,ne=se&&se.isDepthTexture?se.type:null,fe=g(v.stencilBuffer,ne),ge=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(v),fe,v.width,v.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(v),fe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,fe,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,w)}else{const se=v.textures;for(let ne=0;ne<se.length;ne++){const fe=se[ne],ge=r.convert(fe.format,fe.colorSpace),j=r.convert(fe.type),ee=y(fe.internalFormat,ge,j,fe.normalized,fe.colorSpace);me(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(v),ee,v.width,v.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(v),ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ee,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function sn(w,v,X){const se=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(v.depthTexture);ne.__renderTarget=v;const fe=se?v.depthTexture.image[0]:v.depthTexture.image;(!ne.__webglTexture||fe.width!==v.width||fe.height!==v.height)&&(fe.width=v.width,fe.height=v.height,v.depthTexture.needsUpdate=!0),se?de(v.depthTexture,0):ie(v.depthTexture,0);const ge=ne.__webglTexture,j=Lt(v),ee=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pe=v.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ts)me(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ee,ge,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ee,ge,0);else if(v.depthTexture.format===Zi)me(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ee,ge,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(w){const v=i.get(w),X=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const se=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){const ne=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),v.__depthDisposeCallback=ne}v.__boundDepthTexture=se}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let se=0;se<6;se++)sn(v.__webglFramebuffer[se],w,se);else w.texture.mipmaps.length>0?sn(v.__webglFramebuffer[0],w,0):sn(v.__webglFramebuffer,w,0);else if(X){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=n.createRenderbuffer(),ni(v.__webglDepthbuffer[se],w,!1);else{const ne=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=v.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ni(v.__webglDepthbuffer,w,!1);else{const ne=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qn(w,v,X){const se=i.get(w);v!==void 0&&Ct(se.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Un(w)}function $n(w){const v=w.texture,X=i.get(w),se=i.get(v);w.addEventListener("dispose",H),U(w);const ne=w.textures,fe=w.isWebGLCubeRenderTarget===!0,ge=ne.length>1;if(ge||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=v.version,a.memory.textures++),fe){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let ee=0;ee<v.mipmaps.length;ee++)X.__webglFramebuffer[j][ee]=n.createFramebuffer()}else X.__webglFramebuffer[j]=n.createFramebuffer()}else{if(v.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)X.__webglFramebuffer[j]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ge)for(let j=0,ee=ne.length;j<ee;j++){const pe=i.get(ne[j]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&me(w)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){const ee=ne[j];X.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[j]);const pe=r.convert(ee.format,ee.colorSpace),Te=r.convert(ee.type),C=y(ee.internalFormat,pe,Te,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),Q=Lt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,C,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,X.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ni(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Je(n.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Ct(X.__webglFramebuffer[j][ee],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else Ct(X.__webglFramebuffer[j],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(v)?E(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let j=0,ee=ne.length;j<ee;j++){const pe=ne[j],Te=i.get(pe);let C=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,Te.__webglTexture),Je(C,pe),Ct(X.__webglFramebuffer,w,pe,n.COLOR_ATTACHMENT0+j,C,0),A(pe)&&E(C)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,se.__webglTexture),Je(j,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Ct(X.__webglFramebuffer[ee],w,v,n.COLOR_ATTACHMENT0,j,ee);else Ct(X.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,j,0);A(v)?E(j):v.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Un(w)}function O(w){const v=w.textures;for(let X=0,se=v.length;X<se;X++){const ne=v[X];if(A(ne)&&ne.mipmapsAutoUpdate===!0){const fe=T(w),ge=i.get(ne).__webglTexture;t.bindTexture(fe,ge),E(fe),t.unbindTexture()}}}const Kn=[];function Pt(w){if(w.samples>0){if(me(w)===!1){const v=w.textures,X=w.width,se=w.height;let ne=n.COLOR_BUFFER_BIT;const fe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(w),j=v.length>1;if(j)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);const Te=i.get(v[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,X,se,0,0,X,se,ne,n.NEAREST),l===!0&&(Kn.length=0,Kn.push(n.COLOR_ATTACHMENT0+pe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Kn.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);const Te=i.get(v[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Lt(w){return Math.min(s.maxSamples,w.samples)}function me(w){const v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Yt(w){const v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function ze(w,v){const X=w.colorSpace,se=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==Jo&&X!==Ji&&(rt.getTransfer(X)===gt?(se!==Ci||ne!==Vn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",X)),v}function Ge(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=W,this.getTextureUnits=te,this.setTextureUnits=oe,this.setTexture2D=ie,this.setTexture2DArray=le,this.setTexture3D=ve,this.setTextureCube=de,this.rebindTextures=qn,this.setupRenderTarget=$n,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=me,this.dispose=K}function c1(n,e){function t(i,s=Ji){let r;const a=rt.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Lu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Du)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qh)return n.BYTE;if(i===jh)return n.SHORT;if(i===Ea)return n.UNSIGNED_SHORT;if(i===Pu)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===zi)return n.HALF_FLOAT;if(i===nf)return n.ALPHA;if(i===sf)return n.RGB;if(i===Ci)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===rf)return n.RED;if(i===Iu)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===Nu)return n.RG_INTEGER;if(i===Uu)return n.RGBA_INTEGER;if(i===Fo||i===Oo||i===zo||i===Bo)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cc||i===Pc||i===Lc||i===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Nc||i===Uc||i===Fc||i===Oc||i===$o||i===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ic||i===Nc)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fc)return r.COMPRESSED_R11_EAC;if(i===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$o)return r.COMPRESSED_RG11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bc||i===kc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===Yc||i===qc||i===$c||i===Kc||i===Zc||i===Jc||i===Qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$c)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jc||i===eu||i===tu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===jc)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nu||i===iu||i===Ko||i===su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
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

}`;class h1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new gf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ys({vertexShader:u1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f1 extends ys{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,_=null,x=null;const f=typeof XRWebGLBinding<"u",m=new h1,p={},S=t.getContextAttributes();let A=null,E=null;const T=[],y=[],g=new Oe;let b=null,U=null;const P=new di;P.viewport=new Ut;const I=new di;I.viewport=new Ut;const H=[P,I],D=new v0;let G=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ie=T[z];return ie===void 0&&(ie=new zl,T[z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(z){let ie=T[z];return ie===void 0&&(ie=new zl,T[z]=ie),ie.getGripSpace()},this.getHand=function(z){let ie=T[z];return ie===void 0&&(ie=new zl,T[z]=ie),ie.getHandSpace()};function R(z){const ie=y.indexOf(z.inputSource);if(ie===-1)return;const le=T[ie];le!==void 0&&(le.update(z.inputSource,z.frame,c||a),le.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",F);for(let z=0;z<T.length;z++){const ie=y[z];ie!==null&&(y[z]=null,T[z].disconnect(ie))}G=null,K=null,m.reset();for(const z in p)delete p[z];if(e.setRenderTarget(A),_=null,h=null,d=null,s=null,E=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),U!==null){const z=U.camera;z.fov=U.fov,z.zoom=U.zoom,z.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return d===null&&f&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",L),s.addEventListener("inputsourceschange",F),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ve=null,de=null;S.depth&&(de=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=S.stencil?Zi:ts,ve=S.stencil?Lr:Oi);const Ae={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ae),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Ii(h.textureWidth,h.textureHeight,{format:Ci,type:Vn,depthTexture:new Dr(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new Ii(_.framebufferWidth,_.framebufferHeight,{format:Ci,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(z){for(let ie=0;ie<z.removed.length;ie++){const le=z.removed[ie],ve=y.indexOf(le);ve>=0&&(y[ve]=null,T[ve].disconnect(le))}for(let ie=0;ie<z.added.length;ie++){const le=z.added[ie];let ve=y.indexOf(le);if(ve===-1){for(let Ae=0;Ae<T.length;Ae++)if(Ae>=y.length){y.push(le),ve=Ae;break}else if(y[Ae]===null){y[Ae]=le,ve=Ae;break}if(ve===-1)break}const de=T[ve];de&&de.connect(le)}}function V(z,ie){ie===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ie.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let ie=z.near,le=z.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(le=m.depthFar)),D.near=I.near=P.near=ie,D.far=I.far=P.far=le,(G!==D.near||K!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,K=D.far),D.layers.mask=z.layers.mask|6,P.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;const ve=z.parent,de=D.cameras;V(D,ve);for(let Ae=0;Ae<de.length;Ae++)V(de[Ae],ve);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&z.isPerspectiveCamera&&(U={camera:z,fov:z.fov,zoom:z.zoom}),W(z,D,ve)};function W(z,ie,le){le===null?z.matrix.copy(ie.matrixWorld):(z.matrix.copy(le.matrixWorld),z.matrix.invert(),z.matrix.multiply(ie.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ie.projectionMatrix),z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ru*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(z){return p[z]};let te=null;function oe(z,ie){if(u=ie.getViewerPose(c||a),x=ie,u!==null){const le=u.views;_!==null&&(e.setRenderTargetFramebuffer(E,_.framebuffer),e.setRenderTarget(E));let ve=!1;le.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let Pe=0;Pe<le.length;Pe++){const Je=le[Pe];let at=null;if(_!==null)at=_.getViewport(Je);else{const It=d.getViewSubImage(h,Je);at=It.viewport,Pe===0&&(e.setRenderTargetTextures(E,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(E))}let Qe=H[Pe];Qe===void 0&&(Qe=new di,Qe.layers.enable(Pe),Qe.viewport=new Ut,H[Pe]=Qe),Qe.matrix.fromArray(Je.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Je.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(at.x,at.y,at.width,at.height),Pe===0&&(D.matrix.copy(Qe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(Qe)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){d=i.getBinding();const Pe=d.getDepthInformation(le[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(de&&de.includes("camera-access")&&f){e.state.unbindTexture(),d=i.getBinding();for(let Pe=0;Pe<le.length;Pe++){const Je=le[Pe].camera;if(Je){let at=p[Je];at||(at=new gf,p[Je]=at);const Qe=d.getCameraImage(Je);at.sourceTexture=Qe}}}}for(let le=0;le<T.length;le++){const ve=y[le],de=T[le];ve!==null&&de!==void 0&&de.update(ve,ie,c||a)}te&&te(z,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),x=null}const he=new Mf;he.setAnimationLoop(oe),this.setAnimationLoop=function(z){te=z},this.dispose=function(){}}}const p1=new Rt,Lf=new Ye;Lf.set(-1,0,0,0,1,0,0,0,1);function m1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,_f(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,A,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&_(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),f(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),A=S.envMap,E=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function _(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function f(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function g1(n,e,t,i){let s={},r={};function a(S,A){const E=A.program;i.uniformBlockBinding(S,E,s[S.id])}function o(S,A){let E=s[S.id];E===void 0&&(x(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",m));const T=A.program;i.updateUBOMapping(S,T);const y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){const A=n.createBuffer(),E=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){const A=s[S.id],E=S.uniforms,T=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,g=E.length;y<g;y++){const b=E[y];if(Array.isArray(b))for(let U=0,P=b.length;U<P;U++)u(b[U],y,U,T);else u(b,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,A,E,T){if(h(S,A,E,T)===!0){const y=S.__offset,g=S.value;if(Array.isArray(g)){let b=0;for(let U=0;U<g.length;U++){const P=g[U],I=f(P,!0);d(P,S.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,S.__data)}}function d(S,A,E){typeof S=="number"||typeof S=="boolean"?A[E]=S:S.isMatrix3?(A[E]=S.elements[0],A[E+1]=S.elements[1],A[E+2]=S.elements[2],A[E+3]=0,A[E+4]=S.elements[3],A[E+5]=S.elements[4],A[E+6]=S.elements[5],A[E+7]=0,A[E+8]=S.elements[6],A[E+9]=S.elements[7],A[E+10]=S.elements[8],A[E+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-E),E):S.toArray(A,E)}function h(S,A,E,T){const y=S.value,g=A+"_"+E;if(Array.isArray(y)){T[g]===void 0&&(T[g]=[]);const b=T[g];let U=!1;for(let P=0;P<y.length;P++)_(y[P],b,P)===!0&&(U=!0);return U}return _(y,T,g)}function _(S,A,E){if(A[E]===void 0)return typeof S=="number"||typeof S=="boolean"?A[E]=S:ArrayBuffer.isView(S)?A[E]=S.slice():A[E]=S.clone(),!0;{const T=A[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return A[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function x(S){const A=S.uniforms;let E=0;const T=16;for(let g=0,b=A.length;g<b;g++){const U=Array.isArray(A[g])?A[g]:[A[g]];for(let P=0,I=U.length;P<I;P++){const H=U[P],D=Array.isArray(H.value)?H.value:[H.value],G=Array.isArray(A[g])||Array.isArray(H.value);let K=E;for(let L=0,F=D.length;L<F;L++){const V=D[L],W=f(V,G),te=E%T,oe=te%W.boundary,he=te+oe;E+=oe,he!==0&&T-he<W.storage&&(E+=T-he),L===0&&(K=E),E+=W.storage}const R=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new R((E-K)/Float32Array.BYTES_PER_ELEMENT),H.__offset=K}}const y=E%T;return y>0&&(E+=T-y),S.__size=E,S.__cache={},this}function f(S,A){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(S){const A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}const _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Si=null;function x1(){return Si===null&&(Si=new e0(_1,16,16,Xs,zi),Si.name="DFG_LUT",Si.minFilter=mn,Si.magFilter=mn,Si.wrapS=hi,Si.wrapT=hi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}class v1{constructor(e={}){const{canvas:t=wm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:_=Vn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const f=_,m=new Set([Uu,Nu,Iu]),p=new Set([Vn,Oi,Ea,Lr,Lu,Du]),S=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,y=null;const g=[],b=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let I=!1,H=null,D=null,G=null,K=null;this._outputColorSpace=Ln;let R=0,L=0,F=null,V=-1,W=null;const te=new Ut,oe=new Ut;let he=null;const z=new je(0);let ie=0,le=t.width,ve=t.height,de=1,Ae=null,Xe=null;const Pe=new Ut(0,0,le,ve),Je=new Ut(0,0,le,ve);let at=!1;const Qe=new Aa,It=new Gu;let Mt=!1,vn=!1;const Ct=new Rt,ni=new B,sn=new Ut,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qn=!1;function $n(){return F===null?de:1}let O=i;function Kn(M,N){return t.getContext(M,N)}let Pt,Lt,me,Yt,ze,Ge,w,v,X,se,ne,fe,ge,j,ee,pe,Te,C,Q,re,ue,Me,Se;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Au}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){const N="webgl2";if(O=Kn(N,M),O===null)throw Kn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(M){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),dt("WebGLRenderer: "+M.message),M}function Be(){Pt=new yx(O),Pt.init(),ue=new c1(O,Pt),Lt=new dx(O,Pt,e,ue),me=new o1(O,Pt),Lt.reversedDepthBuffer&&h&&me.buffers.depth.setReversed(!0),D=O.createFramebuffer(),G=O.createFramebuffer(),K=O.createFramebuffer(),Yt=new wx(O),ze=new qv,Ge=new l1(O,Pt,me,ze,Lt,ue,Yt),w=new Sx(P),v=new b0(O),Me=new cx(O,v),X=new bx(O,v,Yt,Me),se=new Ax(O,X,v,Me,Yt),C=new Tx(O,Lt,Ge),ee=new hx(ze),ne=new Yv(P,w,Pt,Lt,Me,ee),fe=new m1(P,ze),ge=new Kv,j=new t1(Pt),Te=new lx(P,w,me,se,x,l),pe=new a1(P,se,Lt),Se=new g1(O,Yt,Lt,me),Q=new ux(O,Pt,Yt),re=new Ex(O,Pt,Yt),Yt.programs=ne.programs,P.capabilities=Lt,P.extensions=Pt,P.properties=ze,P.renderLists=ge,P.shadowMap=pe,P.state=me,P.info=Yt}f!==Vn&&(U=new Cx(f,t.width,t.height,o,s,r));const ae=new f1(P,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const M=Pt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Pt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(M){M===void 0||M===de||(de=M,this.setSize(le,ve,!1))},this.getSize=function(M){return M.set(le,ve)},this.setSize=function(M,N,Z=!0){if(ae.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}le=M,ve=N,t.width=Math.floor(M*de),t.height=Math.floor(N*de),Z===!0&&(t.style.width=M+"px",t.style.height=N+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(le*de,ve*de).floor()},this.setDrawingBufferSize=function(M,N,Z){le=M,ve=N,de=Z,t.width=Math.floor(M*Z),t.height=Math.floor(N*Z),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(f===Vn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(te)},this.getViewport=function(M){return M.copy(Pe)},this.setViewport=function(M,N,Z,Y){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,N,Z,Y),me.viewport(te.copy(Pe).multiplyScalar($n()).round())},this.getScissor=function(M){return M.copy(Je)},this.setScissor=function(M,N,Z,Y){M.isVector4?Je.set(M.x,M.y,M.z,M.w):Je.set(M,N,Z,Y),me.scissor(oe.copy(Je).multiplyScalar($n()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(M){me.setScissorTest(at=M)},this.setOpaqueSort=function(M){Ae=M},this.setTransparentSort=function(M){Xe=M},this.getClearColor=function(M){return M.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,Z=!0){let Y=0;if(M){let q=!1;if(F!==null){const _e=F.texture.format;q=m.has(_e)}if(q){const _e=F.texture.type,Re=p.has(_e),xe=Te.getClearColor(),Ee=Te.getClearAlpha(),Fe=xe.r,ke=xe.g,st=xe.b;Re?(S[0]=Fe,S[1]=ke,S[2]=st,S[3]=Ee,O.clearBufferuiv(O.COLOR,0,S)):(A[0]=Fe,A[1]=ke,A[2]=st,A[3]=Ee,O.clearBufferiv(O.COLOR,0,A))}else Y|=O.COLOR_BUFFER_BIT}N&&(Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),H=M},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),U!==null&&U.dispose(),Te.dispose(),ge.dispose(),j.dispose(),Ge.dispose(),ze.dispose(),w.dispose(),se.dispose(),X.dispose(),Me.dispose(),Se.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",dd),ae.removeEventListener("sessionend",hd),ws.stop()};function qe(M){M.preventDefault(),Ad("WebGLRenderer: Context Lost."),I=!0}function De(){Ad("WebGLRenderer: Context Restored."),I=!1;const M=Yt.autoReset,N=pe.enabled,Z=pe.autoUpdate,Y=pe.needsUpdate,q=pe.type;Be(),Yt.autoReset=M,pe.enabled=N,pe.autoUpdate=Z,pe.needsUpdate=Y,pe.type=q}function ye(M){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ke(M){const N=M.target;N.removeEventListener("dispose",Ke),Vt(N)}function Vt(M){ii(M),ze.remove(M)}function ii(M){const N=ze.get(M).programs;N!==void 0&&(N.forEach(function(Z){ne.releaseProgram(Z)}),(M.isShaderMaterial||M.isNodeMaterial)&&ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,Z,Y,q,_e){N===null&&(N=Un);const Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,xe=Rp(M,N,Z,Y,q);me.setMaterial(Y,Re);let Ee=Z.index,Fe=1;if(Y.wireframe===!0){if(Ee=X.getWireframeAttribute(Z),Ee===void 0)return;Fe=2}const ke=Z.drawRange,st=Z.attributes.position;let Le=ke.start*Fe,et=(ke.start+ke.count)*Fe;_e!==null&&(Le=Math.max(Le,_e.start*Fe),et=Math.min(et,(_e.start+_e.count)*Fe)),Ee!==null?(Le=Math.max(Le,0),et=Math.min(et,Ee.count)):st!=null&&(Le=Math.max(Le,0),et=Math.min(et,st.count));const zt=et-Le;if(zt<0||zt===1/0)return;Me.setup(q,Y,xe,Z,Ee);let bt,St=Q;if(Ee!==null&&(bt=v.get(Ee),St=re,St.setIndex(bt)),q.isMesh)Y.wireframe===!0?(me.setLineWidth(Y.wireframeLinewidth*$n()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(q.isLine){let un=Y.linewidth;un===void 0&&(un=1),me.setLineWidth(un*$n()),q.isLineSegments?St.setMode(O.LINES):q.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else q.isPoints?St.setMode(O.POINTS):q.isSprite&&St.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))St.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const un=q._multiDrawStarts,Ce=q._multiDrawCounts,Mn=q._multiDrawCount,ft=Ee?v.get(Ee).bytesPerElement:1,Ts=ze.get(Y).currentProgram.getUniforms();for(let dn=0;dn<Mn;dn++)Ts.setValue(O,"_gl_DrawID",dn),St.render(un[dn]/ft,Ce[dn])}else if(q.isInstancedMesh)St.renderInstances(Le,zt,q.count);else if(Z.isInstancedBufferGeometry){const un=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ce=Math.min(Z.instanceCount,un);St.renderInstances(Le,zt,Ce)}else St.render(Le,zt)};function ud(M,N,Z,Y){H!==null&&M.isNodeMaterial&&H.setObject(Y,M),Mt===!0&&ee.setState(M,Z,!1),M.transparent===!0&&M.side===on&&M.forceSinglePass===!1?(M.side=Tn,M.needsUpdate=!0,Zr(M,N,Y),M.side=Vs,M.needsUpdate=!0,Zr(M,N,Y),M.side=on):Zr(M,N,Y)}this.compile=function(M,N,Z=null){Z===null&&(Z=M),H!==null&&H.renderStart(M,N,Z),y=j.get(Z),y.init(N),b.push(y),Z.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),M!==Z&&M.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),H!==null&&H.updateLights(y.state.lightsArray),vn=this.localClippingEnabled,Mt=ee.init(this.clippingPlanes,vn),Mt===!0&&ee.setGlobalState(this.clippingPlanes,N),H!==null&&pe.render(y.state.shadowsArray,Z,N);const Y=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const _e=q.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){const xe=_e[Re];ud(xe,Z,N,q),Y.add(xe)}else ud(_e,Z,N,q),Y.add(_e)}),y=b.pop(),H!==null&&H.renderEnd(),Y},this.compileAsync=function(M,N,Z=null){const Y=this.compile(M,N,Z);return new Promise(q=>{function _e(){if(Y.forEach(function(Re){const Ee=ze.get(Re).currentProgram;(Ee===void 0||Ee.isReady())&&Y.delete(Re)}),Y.size===0){q(M);return}setTimeout(_e,10)}Pt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Tl=null;function Tp(M){Tl&&Tl(M)}function dd(){ws.stop()}function hd(){ws.start()}const ws=new Mf;ws.setAnimationLoop(Tp),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(M){Tl=M,ae.setAnimationLoop(M),M===null?ws.stop():ws.start()},ae.addEventListener("sessionstart",dd),ae.addEventListener("sessionend",hd),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;H!==null&&H.renderStart(M,N);const Z=ae.enabled===!0&&ae.isPresenting===!0,Y=U!==null&&(F===null||Z)&&U.begin(P,F);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,N,F),y=j.get(M,b.length),y.init(N),y.state.textureUnits=Ge.getTextureUnits(),b.push(y),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?It.setFromArrayCamera(N):Qe.setFromProjectionMatrix(Ct,fi,N.reversedDepth),vn=this.localClippingEnabled,Mt=ee.init(this.clippingPlanes,vn),T=ge.get(M,g.length),T.init(),g.push(T),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Re=P.xr.getDepthSensingMesh();Re!==null&&Al(Re,N,-1/0,P.sortObjects)}Al(M,N,0,P.sortObjects),T.finish(),H!==null&&H.updateLights(y.state.lightsArray),P.sortObjects===!0&&T.sort(Ae,Xe),qn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,qn&&Te.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&ee.beginShadows();const q=y.state.shadowsArray;if(pe.render(q,M,N),Mt===!0&&ee.endShadows(),(Y&&U.hasRenderPass())===!1){const Re=T.opaque,xe=T.transmissive;if(y.setupLights(),N.isArrayCamera){const Ee=N.cameras;if(xe.length>0)for(let Fe=0,ke=Ee.length;Fe<ke;Fe++){const st=Ee[Fe];pd(Re,xe,M,st)}qn&&Te.render(M);for(let Fe=0,ke=Ee.length;Fe<ke;Fe++){const st=Ee[Fe];fd(T,M,st,st.viewport)}}else xe.length>0&&pd(Re,xe,M,N),qn&&Te.render(M),fd(T,M,N)}F!==null&&L===0&&(Ge.updateMultisampleRenderTarget(F),Ge.updateRenderTargetMipmap(F)),Y&&U.end(P),M.isScene===!0&&M.onAfterRender(P,M,N),Me.resetDefaultState(),V=-1,W=null,b.pop(),b.length>0?(y=b[b.length-1],Ge.setTextureUnits(y.state.textureUnits),Mt===!0&&ee.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,H!==null&&H.renderEnd()};function Al(M,N,Z,Y){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)y.pushLight(M),M.castShadow&&y.pushShadow(M);else if(M.isSprite){const Re=N.isArrayCamera?It:Qe;if(!M.frustumCulled||M.intersectsFrustum(Re)){Y&&sn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);const xe=se.update(M),Ee=M.material;Ee.visible&&T.push(M,xe,Ee,Z,sn.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){const Re=N.isArrayCamera?It:Qe;if(!M.frustumCulled||M.intersectsFrustum(Re)){const xe=se.update(M),Ee=M.material;if(Y&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),sn.copy(M.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),sn.copy(xe.boundingSphere.center)),sn.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ee)){const Fe=xe.groups;for(let ke=0,st=Fe.length;ke<st;ke++){const Le=Fe[ke],et=Ee[Le.materialIndex];et&&et.visible&&T.push(M,xe,et,Z,sn.z,Le,N)}}else Ee.visible&&T.push(M,xe,Ee,Z,sn.z,null,N)}}}const _e=M.children;for(let Re=0,xe=_e.length;Re<xe;Re++)Al(_e[Re],N,Z,Y)}function fd(M,N,Z,Y){const{opaque:q,transmissive:_e,transparent:Re}=M;y.setupLightsView(Z),Mt===!0&&ee.setGlobalState(P.clippingPlanes,Z),Y&&me.viewport(te.copy(Y)),q.length>0&&Ka(q,N,Z),_e.length>0&&Ka(_e,N,Z),Re.length>0&&Ka(Re,N,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function pd(M,N,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){const Le=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new Ii(1,1,{generateMipmaps:!0,type:Le?zi:Vn,minFilter:Pr,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const _e=y.state.transmissionRenderTarget[Y.id],Re=Y.viewport||te;_e.setSize(Re.z*P.transmissionResolutionScale,Re.w*P.transmissionResolutionScale);const xe=P.getRenderTarget(),Ee=P.getActiveCubeFace(),Fe=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(z),ie=P.getClearAlpha(),ie<1&&P.setClearColor(16777215,.5),P.clear(),qn&&Te.render(Z);const ke=P.toneMapping;P.toneMapping=ji;const st=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),Mt===!0&&ee.setGlobalState(P.clippingPlanes,Y),Ka(M,Z,Y),Ge.updateMultisampleRenderTarget(_e),Ge.updateRenderTargetMipmap(_e),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let et=0,zt=N.length;et<zt;et++){const bt=N[et],{object:St,geometry:un,material:Ce,group:Mn}=bt;if(Ce.side===on&&St.layers.test(Y.layers)){const ft=Ce.side;Ce.side=Tn,Ce.needsUpdate=!0,md(St,Z,Y,un,Ce,Mn),Ce.side=ft,Ce.needsUpdate=!0,Le=!0}}Le===!0&&(Ge.updateMultisampleRenderTarget(_e),Ge.updateRenderTargetMipmap(_e))}P.setRenderTarget(xe,Ee,Fe),P.setClearColor(z,ie),st!==void 0&&(Y.viewport=st),P.toneMapping=ke}function Ka(M,N,Z){const Y=N.isScene===!0?N.overrideMaterial:null;for(let q=0,_e=M.length;q<_e;q++){const Re=M[q],{object:xe,geometry:Ee,group:Fe}=Re;let ke=Re.material;ke.allowOverride===!0&&Y!==null&&(ke=Y),xe.layers.test(Z.layers)&&md(xe,N,Z,Ee,ke,Fe)}}function md(M,N,Z,Y,q,_e){H!==null&&q.isNodeMaterial&&H.setObject(M,q),M.onBeforeRender(P,N,Z,Y,q,_e),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(P,N,Z,Y,M,_e),q.transparent===!0&&q.side===on&&q.forceSinglePass===!1?(q.side=Tn,q.needsUpdate=!0,P.renderBufferDirect(Z,N,Y,q,M,_e),q.side=Vs,q.needsUpdate=!0,P.renderBufferDirect(Z,N,Y,q,M,_e),q.side=on):P.renderBufferDirect(Z,N,Y,q,M,_e),M.onAfterRender(P,N,Z,Y,q,_e)}function gd(M){let N=0;for(const Z of M)Z.texture!==null&&N++;return N}function Zr(M,N,Z){N.isScene!==!0&&(N=Un);const Y=ze.get(M),q=y.state.lights,_e=y.state.shadowsArray,Re=q.state.version,xe=ne.getParameters(M,q.state,_e,N,Z,y.state.lightProbeGridArray),Ee=ne.getProgramCacheKey(xe);let Fe=Y.programs;Y.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,Y.fog=N.fog;const ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Y.envMap=w.get(M.envMap||Y.environment,ke),Y.envMapRotation=Y.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Fe===void 0&&(M.addEventListener("dispose",Ke),Fe=new Map,Y.programs=Fe,Y.programVariants=new Map);let st=Fe.get(Ee);if(st!==void 0){if(Y.currentProgram===st&&Y.lightsStateVersion===Re)return xd(M,xe),st}else xe.uniforms=ne.getUniforms(M),H!==null&&M.isNodeMaterial&&H.build(M,Z,xe),M.onBeforeCompile(xe,P),st=ne.acquireProgram(xe,Ee),Fe.set(Ee,st),Y.uniforms=xe.uniforms;const Le=Y.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Le.clippingPlanes=ee.uniform),xd(M,xe),Y.needsLights=Pp(M),Y.lightsStateVersion=Re,Y.needsLights&&(Le.ambientLightColor.value=q.state.ambient,Le.sunLights.value=q.state.sun,Le.sunLightShadows.value=q.state.sunShadow,Le.directionalLights.value=q.state.directional,Le.directionalLightShadows.value=q.state.directionalShadow,Le.spotLights.value=q.state.spot,Le.spotLightShadows.value=q.state.spotShadow,Le.rectAreaLights.value=q.state.rectArea,Le.ltc_1.value=q.state.rectAreaLTC1,Le.ltc_2.value=q.state.rectAreaLTC2,Le.pointLights.value=q.state.point,Le.pointLightShadows.value=q.state.pointShadow,Le.hemisphereLights.value=q.state.hemi,Le.sunShadowMatrix.value=q.state.sunShadowMatrix,Le.sunShadowCascade.value=q.state.sunShadowCascade,Le.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Le.spotLightMatrix.value=q.state.spotLightMatrix,Le.spotLightMap.value=q.state.spotLightMap,Le.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=gd(y.state.lightProbeGridArray),Y.currentProgram=st,Y.uniformsList=null,st}function Ap(M,N,Z,Y,q){const _e=ze.get(M),Re=_e.currentProgram.id+","+Y+","+q;let xe=_e.programVariants.get(Re);return xe===void 0?(xe=Zr(M,N,Z),_e.programVariants.set(Re,xe)):(_e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=Y,_e.toneMapping=q),xe}function _d(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=Ho.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function xd(M,N){const Z=ze.get(M);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function Rp(M,N,Z,Y,q){N.isScene!==!0&&(N=Un),Ge.resetTextureUnits();const _e=N.fog,Re=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?N.environment:null,xe=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:rt.workingColorSpace,Ee=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Fe=w.get(Y.envMap||Re,Ee),ke=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,st=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Le=!!Z.morphAttributes.position,et=!!Z.morphAttributes.normal,zt=!!Z.morphAttributes.color;let bt=ji;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(bt=P.toneMapping);const St=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,un=St!==void 0?St.length:0,Ce=ze.get(Y),Mn=y.state.lights;if(Mt===!0&&(vn===!0||M!==W)){const wt=M===W&&Y.id===V;ee.setState(Y,M,wt)}let ft=!1,Ts=!1;Y.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Mn.state.version||q.isBatchedMesh&&Ce.batching===!1||!q.isBatchedMesh&&Ce.batching===!0||q.isBatchedMesh&&Ce.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ce.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ce.instancing===!1||!q.isInstancedMesh&&Ce.instancing===!0||q.isSkinnedMesh&&Ce.skinning===!1||!q.isSkinnedMesh&&Ce.skinning===!0||q.isInstancedMesh&&Ce.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ce.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ce.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ce.instancingMorph===!1&&q.morphTexture!==null||Ce.envMap!==Fe||Y.fog===!0&&Ce.fog!==_e||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ee.numPlanes||Ce.numIntersection!==ee.numIntersection)||Ce.vertexAlphas!==ke||Ce.vertexTangents!==st||Ce.morphTargets!==Le||Ce.morphNormals!==et||Ce.morphColors!==zt||Ce.morphTargetsCount!==un||Ce.numLightProbeGrids!==gd(y.state.lightProbeGridArray)?ft=!0:(Ce.outputColorSpace!==xe||Ce.toneMapping!==bt)&&(Ts=!0):(ft=!0,Ce.__version=Y.version);let dn=Ce.currentProgram;(ft===!0||Ts===!0)&&(dn=Ts===!0?Ap(Y,N,q,xe,bt):Zr(Y,N,q),H&&Y.isNodeMaterial&&H.onUpdateProgram(Y,dn,Ce));let Za=!1,as=!1,As=!1;const lt=dn.getUniforms(),en=Ce.uniforms;if(me.useProgram(dn.program)&&(Za=!0,as=!0,As=!0),Y.id!==V&&(V=Y.id,as=!0),Za||W!==M){me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),lt.setValue(O,"projectionMatrix",M.projectionMatrix),lt.setValue(O,"viewMatrix",M.matrixWorldInverse);const qt=lt.map.cameraPosition;qt!==void 0&&qt.setValue(O,ni.setFromMatrixPosition(M.matrixWorld)),Lt.logarithmicDepthBuffer&&lt.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&lt.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),W!==M&&(W=M,as=!0,As=!0)}if(Ce.needsLights&&(Mn.state.sunShadowMap.length>0&&lt.setValue(O,"sunShadowMap",Mn.state.sunShadowMap,Ge),Mn.state.directionalShadowMap.length>0&&lt.setValue(O,"directionalShadowMap",Mn.state.directionalShadowMap,Ge),Mn.state.spotShadowMap.length>0&&lt.setValue(O,"spotShadowMap",Mn.state.spotShadowMap,Ge),Mn.state.pointShadowMap.length>0&&lt.setValue(O,"pointShadowMap",Mn.state.pointShadowMap,Ge)),q.isSkinnedMesh){lt.setOptional(O,q,"bindMatrix"),lt.setOptional(O,q,"bindMatrixInverse");const wt=q.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),lt.setValue(O,"boneTexture",wt.boneTexture,Ge))}q.isBatchedMesh&&(lt.setOptional(O,q,"batchingTexture"),lt.setValue(O,"batchingTexture",q._matricesTexture,Ge),lt.setOptional(O,q,"batchingIdTexture"),lt.setValue(O,"batchingIdTexture",q._indirectTexture,Ge),lt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&lt.setValue(O,"batchingColorTexture",q._colorsTexture,Ge));const si=Z.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&C.update(q,Z,dn),(as||Ce.receiveShadow!==q.receiveShadow)&&(Ce.receiveShadow=q.receiveShadow,lt.setValue(O,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&N.environment!==null&&(en.envMapIntensity.value=N.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=x1()),as){if(lt.setValue(O,"toneMappingExposure",P.toneMappingExposure),Ce.needsLights&&Cp(en,As),_e&&Y.fog===!0&&fe.refreshFogUniforms(en,_e),fe.refreshMaterialUniforms(en,Y,de,ve,y.state.transmissionRenderTarget[M.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const wt=E;let qt=0;for(const xi of y.state.lightProbeGridArray)xi.texture!==null&&(wt.textures[qt]=xi.texture,wt.min[qt]=xi.boundingBox.min,wt.max[qt]=xi.boundingBox.max,wt.resolution[qt]=xi.resolution,wt.intensity[qt]=xi.intensity,qt++);for(const xi in wt)wt[xi].length=qt;en.probesSH.value=wt.textures,en.probesMin.value=wt.min,en.probesMax.value=wt.max,en.probesResolution.value=wt.resolution,en.probesIntensity.value=wt.intensity}Ho.upload(O,_d(Ce),en,Ge)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ho.upload(O,_d(Ce),en,Ge),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&lt.setValue(O,"center",q.center),lt.setValue(O,"modelViewMatrix",q.modelViewMatrix),lt.setValue(O,"normalMatrix",q.normalMatrix),lt.setValue(O,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){const wt=Y.uniformsGroups;for(let qt=0,xi=wt.length;qt<xi;qt++){const Md=wt[qt];Se.update(Md,dn),Se.bind(Md,dn)}}return dn}function Cp(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Pp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,N,Z){const Y=ze.get(M);Y.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ze.get(M.texture).__webglTexture=N,ze.get(M.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Z,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){const Z=ze.get(M);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,Z=0){F=M,R=N,L=Z;let Y=null,q=!1,_e=!1;if(M){const xe=ze.get(M);if(xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),te.copy(M.viewport),oe.copy(M.scissor),he=M.scissorTest,me.viewport(te),me.scissor(oe),me.setScissorTest(he),V=-1;return}else if(xe.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(xe.__hasExternalTextures)Ge.rebindTextures(M,ze.get(M.texture).__webglTexture,ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ke=M.depthTexture;if(xe.__boundDepthTexture!==ke){if(ke!==null&&ze.has(ke)&&(M.width!==ke.image.width||M.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}const Ee=M.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);const Fe=ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Fe[N])?Y=Fe[N][Z]:Y=Fe[N],q=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?Y=ze.get(M).__webglMultisampledFramebuffer:Array.isArray(Fe)?Y=Fe[Z]:Y=Fe,te.copy(M.viewport),oe.copy(M.scissor),he=M.scissorTest}else te.copy(Pe).multiplyScalar(de).round(),oe.copy(Je).multiplyScalar(de).round(),he=at;if(Z!==0&&(Y=D),me.bindFramebuffer(O.FRAMEBUFFER,Y)&&me.drawBuffers(M,Y),me.viewport(te),me.scissor(oe),me.setScissorTest(he),q){const xe=ze.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,Z)}else if(_e){const xe=N;for(let Ee=0;Ee<M.textures.length;Ee++){const Fe=ze.get(M.textures[Ee]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ee,Fe.__webglTexture,Z,xe)}}else if(M!==null&&Z!==0){const xe=ze.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Z)}V=-1};function vd(M){const N=ze.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Lt.textureFormatReadable(M.format),N.__typeReadable=Lt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,Z,Y,q,_e,Re,xe=0){if(!(M&&M.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){const Fe=me.getBoundFramebuffer(O.READ_FRAMEBUFFER);me.bindFramebuffer(O.READ_FRAMEBUFFER,Ee);try{const ke=M.textures[xe],st=ke.format,Le=ke.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);const et=vd(ke);if(et.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-Y&&Z>=0&&Z<=M.height-q&&O.readPixels(N,Z,Y,q,ue.convert(st),ue.convert(Le),_e)}finally{me.bindFramebuffer(O.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(M,N,Z,Y,q,_e,Re,xe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(N>=0&&N<=M.width-Y&&Z>=0&&Z<=M.height-q){const Fe=me.getBoundFramebuffer(O.READ_FRAMEBUFFER);me.bindFramebuffer(O.READ_FRAMEBUFFER,Ee);const ke=M.textures[xe],st=ke.format,Le=ke.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);const et=vd(ke);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const zt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,zt),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(N,Z,Y,q,ue.convert(st),ue.convert(Le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(O.READ_FRAMEBUFFER,Fe);const bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Tm(O,bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,zt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(zt),O.deleteSync(bt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,Z=0){const Y=Math.pow(2,-Z),q=Math.floor(M.image.width*Y),_e=Math.floor(M.image.height*Y),Re=N!==null?N.x:0,xe=N!==null?N.y:0;Ge.setTexture2D(M,0),me.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Re,xe,q,_e),me.unbindTexture()},this.copyTextureToTexture=function(M,N,Z=null,Y=null,q=0,_e=0){let Re,xe,Ee,Fe,ke,st,Le,et,zt;const bt=M.isCompressedTexture?M.mipmaps[_e]:M.image;if(Z!==null)Re=Z.max.x-Z.min.x,xe=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,Fe=Z.min.x,ke=Z.min.y,st=Z.isBox3?Z.min.z:0;else{const lt=Math.pow(2,-q);Re=Math.floor(M.width*lt),xe=Math.floor(M.height*lt),M.isDataArrayTexture?Ee=bt.depth:M.isData3DTexture?Ee=Math.floor(bt.depth*lt):Ee=1,Fe=0,ke=0,st=0}Y!==null?(Le=Y.x,et=Y.y,zt=Y.z):(Le=0,et=0,zt=0);const St=ue.convert(N.format),un=ue.convert(N.type);let Ce;N.isData3DTexture?(Ge.setTexture3D(N,0),Ce=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),Ce=O.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),Ce=O.TEXTURE_2D),me.activeTexture(O.TEXTURE0),me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),me.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Mn=me.getParameter(O.UNPACK_ROW_LENGTH),ft=me.getParameter(O.UNPACK_IMAGE_HEIGHT),Ts=me.getParameter(O.UNPACK_SKIP_PIXELS),dn=me.getParameter(O.UNPACK_SKIP_ROWS),Za=me.getParameter(O.UNPACK_SKIP_IMAGES);me.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),me.pixelStorei(O.UNPACK_SKIP_ROWS,ke),me.pixelStorei(O.UNPACK_SKIP_IMAGES,st);const as=M.isDataArrayTexture||M.isData3DTexture,As=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const lt=ze.get(M),en=ze.get(N),si=ze.get(lt.__renderTarget),wt=ze.get(en.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,si.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let qt=0;qt<Ee;qt++)as&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(M).__webglTexture,q,st+qt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(N).__webglTexture,_e,zt+qt)),O.blitFramebuffer(Fe,ke,Fe+Re,ke+xe,Le,et,Le+Re,et+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||ze.has(M)){const lt=ze.get(M),en=ze.get(N);me.bindFramebuffer(O.READ_FRAMEBUFFER,G),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,K);for(let si=0;si<Ee;si++)as?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.__webglTexture,q,st+si):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lt.__webglTexture,q),As?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,en.__webglTexture,_e,zt+si):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,en.__webglTexture,_e),q!==0?O.blitFramebuffer(Fe,ke,Fe+Re,ke+xe,Le,et,Le+Re,et+xe,O.COLOR_BUFFER_BIT,O.NEAREST):As?O.copyTexSubImage3D(Ce,_e,Le,et,zt+si,Fe,ke,Re,xe):O.copyTexSubImage2D(Ce,_e,Le,et,Fe,ke,Re,xe);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else As?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(Ce,_e,Le,et,zt,Re,xe,Ee,St,un,bt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,_e,Le,et,zt,bt.width,bt.height,Ee,St,bt.data):O.texSubImage3D(Ce,_e,Le,et,zt,Re,xe,Ee,St,un,bt):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Le,et,Re,xe,St,un,bt.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Le,et,bt.width,bt.height,St,bt.data):O.texSubImage2D(O.TEXTURE_2D,_e,Le,et,Re,xe,St,un,bt);me.pixelStorei(O.UNPACK_ROW_LENGTH,Mn),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Ts),me.pixelStorei(O.UNPACK_SKIP_ROWS,dn),me.pixelStorei(O.UNPACK_SKIP_IMAGES,Za),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),me.unbindTexture()},this.initRenderTarget=function(M){ze.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),me.unbindTexture()},this.resetState=function(){R=0,L=0,F=null,me.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}const bh={type:"change"},$u={type:"start"},Df={type:"end"},bo=new Hu,Eh=new $i,M1=Math.cos(70*Lm.DEG2RAD),$t=new B,Rn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ic=1e-6;class S1 extends S0{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yr.ROTATE,MIDDLE:yr.DOLLY,RIGHT:yr.PAN},this.touches={ONE:xr.ROTATE,TWO:xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new vs,this._lastTargetPosition=new B,this._quat=new vs().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new eh,this._sphericalDelta=new eh,this._scale=1,this._panOffset=new B,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new B,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b1.bind(this),this._onPointerDown=y1.bind(this),this._onPointerUp=E1.bind(this),this._onContextMenu=L1.bind(this),this._onMouseWheel=A1.bind(this),this._onKeyDown=R1.bind(this),this._onTouchStart=C1.bind(this),this._onTouchMove=P1.bind(this),this._onMouseDown=w1.bind(this),this._onMouseMove=T1.bind(this),this._interceptControlDown=D1.bind(this),this._interceptControlUp=I1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(bh),this.update(),this.state=pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;$t.copy(t).sub(this.target),$t.applyQuaternion(this._quat),this._spherical.setFromVector3($t),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if($t.setFromSpherical(this._spherical),$t.applyQuaternion(this._quatInverse),t.copy(this.target).add($t),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=$t.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=$t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(bo.origin.copy(this.object.position),bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bo.direction))<M1?this.object.lookAt(this.target):(Eh.setFromNormalAndCoplanarPoint(this.object.up,this.target),bo.intersectPlane(Eh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ic||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ic||this._lastTargetPosition.distanceToSquared(this.target)>ic?(this.dispatchEvent(bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Rn/60*this.autoRotateSpeed*e:Rn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){$t.setFromMatrixColumn(t,0),$t.multiplyScalar(-e),this._panOffset.add($t)}_panUp(e,t){this.screenSpacePanning===!0?$t.setFromMatrixColumn(t,1):($t.setFromMatrixColumn(t,0),$t.crossVectors(this.object.up,$t)),$t.multiplyScalar(e),this._panOffset.add($t)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;$t.copy(s).sub(this.target);let r=$t.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function y1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function b1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function E1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Df),this.state=pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function w1(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case yr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pt.DOLLY;break;case yr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}break;case yr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent($u)}function T1(n){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function A1(n){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(n.preventDefault(),this.dispatchEvent($u),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Df))}function R1(n){this.enabled!==!1&&this._handleKeyDown(n)}function C1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xr.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(n),this.state=pt.TOUCH_ROTATE;break;case xr.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(n),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pt.TOUCH_DOLLY_PAN;break;case xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent($u)}function P1(n){switch(this._trackPointer(n),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pt.NONE}}function L1(n){this.enabled!==!1&&n.preventDefault()}function D1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function I1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function N1(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ei;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0,_=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in d.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,u),c+=x}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const _=n[h].index;for(let x=0;x<_.count;++x)d.push(_.getX(x)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=wh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const _=[];for(let f=0;f<a[u].length;++f)_.push(a[u][f][h]);const x=wh(_);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}}return l}function wh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?jn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Ni(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,_=u.count;h<_;h++)for(let x=0;x<t;x++){const f=u.getComponent(h,x);o.setComponent(h+d,x,f)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const U1=new Float64Array(1);new Int32Array(U1.buffer);function In(n,e,t=1337){let i=n*374761393+e*668265263+t*1442695041|0;return i=(i^i>>>13)*1274126177,((i^i>>>16)>>>0)/4294967295}function Kt(n,e=1,t=1,i=!0,s=!1){const r=new n0(n);return r.magFilter=s?mn:Et,r.minFilter=s?mn:Et,r.generateMipmaps=!1,r.wrapS=e===1&&t===1&&s?hi:ba,r.wrapT=e===1&&t===1&&s?hi:ba,r.repeat.set(e,t),r.colorSpace=i?Ln:Ji,r.needsUpdate=!0,r}function Zt(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return i.imageSmoothingEnabled=!1,[t,i]}function F1(n){return[n>>16&255,n>>8&255,n&255]}function Ft(n){return Math.max(0,Math.min(255,Math.round(n)))}function O1(n=3,e=3){const[i,s]=Zt(64,64),[r,a]=Zt(64,64),[o,l]=Zt(64,64),c=s.createImageData(64,64),u=a.createImageData(64,64),d=l.createImageData(64,64);for(let h=0;h<64;h+=1)for(let _=0;_<64;_+=1){const x=(h*64+_)*4,f=_%32,m=h%32,p=f===0||m===0,S=f===1||m===1,A=In(_,h,11),E=In(Math.floor(_/4),Math.floor(h/4),29),T=In(Math.floor(_/8),Math.floor(h/8),47);let y=54+E*14+(A-.5)*10,g=62+E*14+(A-.5)*10,b=74+E*15+(A-.5)*10,U=135+(A-.5)*28,P=212+(A-.5)*24;T>.72?(y*=.82,g*=.85,b*=.89,P=105+A*20):T<.16&&E>.5&&(y+=10,g+=4,b-=4),_>36&&_<58&&h===Math.floor(42+(_-36)*.45+(E>.5?1:0))&&(y-=16,g-=16,b-=16,U=45),p?(y-=26,g-=28,b-=30,U=24,P=245):S&&(y+=9,g+=10,b+=11,U=190),c.data[x]=Ft(y),c.data[x+1]=Ft(g),c.data[x+2]=Ft(b),c.data[x+3]=255,u.data[x]=u.data[x+1]=u.data[x+2]=Ft(U),u.data[x+3]=255,d.data[x]=d.data[x+1]=d.data[x+2]=Ft(P),d.data[x+3]=255}return s.putImageData(c,0,0),a.putImageData(u,0,0),l.putImageData(d,0,0),{map:Kt(i,n,e,!0),bumpMap:Kt(r,n,e,!1),roughnessMap:Kt(o,n,e,!1)}}function z1(n=2,e=1){const[s,r]=Zt(64,64),[a,o]=Zt(64,64),l=r.createImageData(64,64),c=o.createImageData(64,64);for(let u=0;u<64;u+=1)for(let d=0;d<64;d+=1){const h=(u*64+d)*4,_=In(d,u,71),x=In(Math.floor(d/4),Math.floor(u/4),83),f=In(Math.floor(d/2),3,97),m=d%32===0||u%21===0,p=(d%32===4||d%32===28)&&(u%21===4||u%21===17);let S=82+x*14+(_-.5)*10,A=88+x*13+(_-.5)*10,E=92+x*12+(_-.5)*10,T=135+(_-.5)*24;if(u<9){const y=.72+u/9*.28;S*=y,A*=y,E*=y}if(f>.78&&u<38*f){const y=1-u/(38*f);S+=18*y,A-=10*y,E-=20*y}if(u>49){const y=(u-49)/15;S=S*(1-y*.35)+46*(y*.35),A=A*(1-y*.42)+38*(y*.42),E=E*(1-y*.45)+32*(y*.45)}m?(S-=24,A-=26,E-=26,T=40):(d%32===1||u%21===1)&&(S+=8,A+=8,E+=8,T=178),p&&(S=56,A=58,E=62,T=225),l.data[h]=Ft(S),l.data[h+1]=Ft(A),l.data[h+2]=Ft(E),l.data[h+3]=255,c.data[h]=c.data[h+1]=c.data[h+2]=Ft(T),c.data[h+3]=255}return r.putImageData(l,0,0),o.putImageData(c,0,0),{map:Kt(s,n,e,!0),bumpMap:Kt(a,n,e,!1)}}function B1(){const[e,t]=Zt(64,64),[i,s]=Zt(64,64),r=t.createImageData(64,64),a=s.createImageData(64,64);for(let o=0;o<64;o+=1)for(let l=0;l<64;l+=1){const c=(o*64+l)*4,u=l%4===0?16:l%4===2?-18:0,d=In(l,o,211),h=l>=26&&l<=52&&o>=34&&o<=54,_=l<3||l>60||o<3||o>60,x=In(Math.floor(l/3),Math.floor(o/5),227)>.72||o>50;let f=92+u+(d-.5)*12,m=98+u+(d-.5)*12,p=104+u+(d-.5)*12,S=128+u*4;h?(f=104+(d-.5)*12,m=86+(d-.5)*10,p=72+(d-.5)*10,S=215,(l===26||l===52||o===34||o===54)&&(f-=32,m-=32,p-=32,S=60)):x&&(f+=24,m-=4,p-=16),o>=16&&o<=20&&l>=10&&l<=54&&(f=198+(d-.5)*18,m=136+(d-.5)*14,p=34+(d-.5)*8),_&&(f=52,m=56,p=62,S=230),r.data[c]=Ft(f),r.data[c+1]=Ft(m),r.data[c+2]=Ft(p),r.data[c+3]=255,a.data[c]=a.data[c+1]=a.data[c+2]=Ft(S),a.data[c+3]=255}return t.putImageData(r,0,0),s.putImageData(a,0,0),{map:Kt(e,1,1,!0),bumpMap:Kt(i,1,1,!1)}}function Xa(n=3883597,e=.24,t=!0){const[s,r]=Zt(64,64),[a,o]=Zt(64,64),[l,c,u]=F1(n),d=r.createImageData(64,64),h=o.createImageData(64,64);for(let _=0;_<64;_+=1)for(let x=0;x<64;x+=1){const f=(_*64+x)*4,m=In(x,_,307),p=In(Math.floor(x/6),Math.floor(_/3),313);let S=l+(m-.5)*16,A=c+(m-.5)*16,E=u+(m-.5)*16,T=128+(m-.5)*28;p>1-e&&(S+=34,A+=6,E-=12,T+=18),(_===0||_===63||x===0||x===63)&&(S-=14,A-=14,E-=14,T=70),d.data[f]=Ft(S),d.data[f+1]=Ft(A),d.data[f+2]=Ft(E),d.data[f+3]=255,h.data[f]=h.data[f+1]=h.data[f+2]=Ft(T),h.data[f+3]=255}return r.putImageData(d,0,0),t&&o.putImageData(h,0,0),{map:Kt(s,1,1,!0),bumpMap:t?Kt(a,1,1,!1):void 0}}function k1(n=2,e=3,t=!0){const[s,r]=Zt(32,32),[a,o]=Zt(32,32),l=r.createImageData(32,32),c=o.createImageData(32,32);for(let u=0;u<32;u+=1)for(let d=0;d<32;d+=1){const h=(u*32+d)*4,_=d%4===0||u%4===0||d===31||u===31,x=d<2||u<2||d>29||u>29,f=In(d,u,401);if(x||_){const m=f>.78?16:0;l.data[h]=Ft(72+m+(f-.5)*14),l.data[h+1]=Ft(78+(f-.5)*14),l.data[h+2]=Ft(88+(f-.5)*14),c.data[h]=c.data[h+1]=c.data[h+2]=225}else l.data[h]=10,l.data[h+1]=14,l.data[h+2]=20,c.data[h]=c.data[h+1]=c.data[h+2]=20;l.data[h+3]=255,c.data[h+3]=255}return r.putImageData(l,0,0),t&&o.putImageData(c,0,0),{map:Kt(s,n,e,!0),bumpMap:t?Kt(a,n,e,!1):void 0}}function H1(){const[n,e]=Zt(64,16);e.fillStyle="#eab308",e.fillRect(0,0,64,16),e.fillStyle="#18181b";for(let t=-16;t<80;t+=16)e.beginPath(),e.moveTo(t,0),e.lineTo(t+8,0),e.lineTo(t,16),e.lineTo(t-8,16),e.closePath(),e.fill();for(let t=0;t<16;t+=1)for(let i=0;i<64;i+=1)In(i,t,509)>.84&&(e.fillStyle="rgba(20, 18, 16, 0.35)",e.fillRect(i,t,1,1));return Kt(n,2,1,!0)}function G1(){const[n,e]=Zt(32,32);for(let t=0;t<32;t+=1)for(let i=0;i<32;i+=1){const s=(i+t)%2===0?6:-6,r=t%11===0?-12:0,a=(In(i,t,601)-.5)*10;e.fillStyle=`rgb(${Ft(88+s+r+a)}, ${Ft(98+s+r+a)}, ${Ft(72+s+r+a)})`,e.fillRect(i,t,1,1)}return Kt(n,2,2,!0)}function V1(){const[n,e]=Zt(32,40);e.fillStyle="#c8be9d",e.fillRect(0,0,32,40),e.fillStyle="rgba(215, 200, 150, 0.75)",e.fillRect(10,0,12,4),e.fillStyle="#332e26",e.fillRect(4,7,24,3);for(let t=13;t<34;t+=4)e.fillStyle=t===21?"#8b2f24":"#4a4338",e.fillRect(5,t,10+Math.floor(In(t,1,709)*13),2);return Kt(n,1,1,!0)}function W1(){const[e,t]=Zt(64,64),i=t.createRadialGradient(64/2,64/2,4,64/2,64/2,64/2);return i.addColorStop(0,"rgba(0, 0, 0, 0.58)"),i.addColorStop(.65,"rgba(0, 0, 0, 0.25)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),Kt(e,1,1,!1,!0)}function X1(){const[e,t]=Zt(64,64),i=t.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);return i.addColorStop(0,"rgba(255, 255, 255, 0.92)"),i.addColorStop(.38,"rgba(255, 255, 255, 0.44)"),i.addColorStop(.72,"rgba(255, 255, 255, 0.12)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),Kt(e,1,1,!0,!0)}function Y1(){const[n,e]=Zt(32,24);e.fillStyle="#131820",e.fillRect(0,0,32,24);for(let t=2;t<22;t+=4)e.fillStyle="#3b424d",e.fillRect(2,t,28,2),e.fillStyle="#556070",e.fillRect(2,t,28,1);return e.strokeStyle="#475569",e.lineWidth=2,e.strokeRect(1,1,30,22),Kt(n,1,1,!0)}function q1(n,e,t,i){const[a,o]=Zt(128,44);o.fillStyle=e,o.fillRect(0,0,128,44),o.fillStyle="#0c1118",o.fillRect(0,0,128,4),o.fillRect(0,40,128,4),o.fillStyle=i,o.fillRect(4,6,8,32),o.fillRect(116,6,8,32),o.fillStyle="rgba(0,0,0,0.22)",o.fillRect(0,14,128,2),o.fillRect(0,30,128,2),o.fillStyle=t,o.font="bold 20px monospace",o.textAlign="center",o.textBaseline="middle",o.fillText(n,128/2,44/2+1),o.fillStyle="#64748b";for(const l of[16,110])for(const c of[9,33])o.fillRect(l,c,2,2);return Kt(a,1,1,!0)}function $1(n){const[e,t]=Zt(24,42);t.clearRect(0,0,24,42);const i=n===0?"#111824":n===1?"#171d29":"#141720",s=n===0?"#4a5d75":n===1?"#7c5333":"#3a5c66",r=n===1?10:9;return t.fillStyle=i,t.fillRect(r,n===2?9:4,6,7),t.fillStyle=s,t.fillRect(r,n===2?9:4,6,2),n===2?(t.fillStyle=i,t.fillRect(6,16,11,13),t.fillRect(5,29,5,11),t.fillRect(12,29,5,11),t.fillStyle=s,t.fillRect(6,16,11,2),t.fillRect(5,18,2,8)):(t.fillStyle=i,t.fillRect(6,12,12,15),n===1?(t.fillRect(4,14,3,9),t.fillRect(17,14,4,7),t.fillStyle="#c88d42",t.fillRect(19,17,3,3)):(t.fillRect(4,13,3,12),t.fillRect(17,13,3,12)),t.fillStyle=s,t.fillRect(6,12,12,2),t.fillRect(6,12,2,14),t.fillStyle=i,t.fillRect(7,27,4,14),t.fillRect(13,27,4,14)),Kt(e,1,1,!0)}const tn=.42,Vr=[{id:"bunk",title:"UNIT 0 · SLEEP CUBBY",x0:-2.2,x1:1.6,z0:-2.4,z1:2.8,floorY:0},{id:"granny",title:"SOUP PLAZA · GRANNY TANG'S",x0:2.02,x1:9.6,z0:-3.2,z1:2.8,floorY:0},{id:"buck",title:"LOWER MARKET · BUCK'S STALL",x0:10.02,x1:19.2,z0:-3.8,z1:3.4,floorY:0},{id:"caisson",title:"CAISSON STAGING YARD",x0:19.62,x1:27.6,z0:-3,z1:3,floorY:0},{id:"pump_bay",title:"TURBINE HALL · 0-E",x0:28.02,x1:34.8,z0:-3.6,z1:3,floorY:0},{id:"control",title:"CONTROL OVERLOOK",x0:35.22,x1:40.6,z0:-2.4,z1:2.6,floorY:.45},{id:"util",title:"UTILITY STASH NOOK",x0:2.02,x1:4.4,z0:-6.8,z1:-3.62,floorY:0},{id:"pipe",title:"PIPE SEAM CATWALK",x0:4.82,x1:9.6,z0:-6.8,z1:-3.62,floorY:.35},{id:"tenement",title:"COFFIN-BUNK ALLEY",x0:10.02,x1:19.2,z0:-8.6,z1:-4.22,floorY:.4},{id:"sec_hall",title:"SECURITY CATWALK",x0:19.62,x1:27.6,z0:-7.2,z1:-3.42,floorY:.3},{id:"lift",title:"LIFT F14 · HOIST TOWER",x0:28.02,x1:34.8,z0:-9.4,z1:-4.02,floorY:.55},{id:"filter",title:"WEST RIM WATERWORKS",x0:-2.2,x1:9.6,z0:3.22,z1:7.6,floorY:-.3},{id:"cistern",title:"TOXIC CISTERN BASIN",x0:10.02,x1:19.2,z0:3.82,z1:9.6,floorY:-.4},{id:"culvert",title:"DEEP DRAINAGE CULVERT",x0:19.62,x1:27.6,z0:3.42,z1:8,floorY:-.35},{id:"medbay",title:"MED-BAY DRAIN",x0:28.02,x1:34.8,z0:3.42,z1:7.6,floorY:-.15},{id:"valves",title:"VALVE PIT · SUB-DECK",x0:35.22,x1:40.6,z0:3.02,z1:7.2,floorY:-.25}],xt=Object.fromEntries(Vr.map(n=>[n.id,n]));function Yi(n,e,t,i,s,r,a,o){const l=Math.max(.45,s*.5-.14);return{id:n,label:e,axis:"x",x:t,z:i,width:s,initialState:r,rooms:a,lockHint:o,passBox:{x0:t-l,x1:t+l,z0:i-.64,z1:i+.64},approaches:[{x:t,z:i-1.02},{x:t,z:i+1.02}]}}function zn(n,e,t,i,s,r,a,o){const l=Math.max(.45,s*.5-.14);return{id:n,label:e,axis:"z",x:t,z:i,width:s,initialState:r,rooms:a,lockHint:o,passBox:{x0:t-.64,x1:t+.64,z0:i-l,z1:i+l},approaches:[{x:t-1,z:i},{x:t+1,z:i}]}}const Bi=[zn("d_bunk_granny","Cubby Hatch",1.81,0,1.44,"closed",["bunk","granny"]),Yi("d_granny_pipe","Catwalk Ladder Hatch",7.2,-3.41,1.46,"closed",["pipe","granny"]),zn("d_pipe_util","Utility Stash Door",4.61,-5.2,1.28,"locked",["util","pipe"],"chalk_code"),Yi("d_granny_filter","Waterworks Steps",5.6,3.01,2,"open",["granny","filter"]),zn("d_pipe_tenement","Alley Duct Hatch",9.81,-5.5,1.4,"locked",["pipe","tenement"],"chalk_code"),zn("d_granny_buck","Market Shutter Arch",9.81,-.2,2.6,"open",["granny","buck"]),zn("d_filter_cistern","Cistern Airlock",9.81,5.7,1.5,"closed",["filter","cistern"]),Yi("d_tenement_buck","Alley Stair Hatch",12.4,-4.01,1.56,"closed",["tenement","buck"]),Yi("d_buck_cistern","Basin Overlook Steps",14.6,3.61,2.1,"open",["buck","cistern"]),zn("d_tenement_sec","Security Duct Door",19.41,-5.7,1.42,"closed",["tenement","sec_hall"]),zn("d_buck_caisson","Yard Blast Arch",19.41,0,2.2,"closed",["buck","caisson"]),zn("d_cistern_culvert","Culvert Drop Hatch",19.41,5.8,1.5,"closed",["cistern","culvert"]),Yi("d_sec_caisson","Staging Steps",23.6,-3.21,1.8,"open",["sec_hall","caisson"]),Yi("d_caisson_culvert","Culvert Steps",23.6,3.21,1.9,"open",["caisson","culvert"]),zn("d_sec_lift","Hoist Back-Stair Hatch",27.81,-5.6,1.44,"locked",["sec_hall","lift"],"sec_override"),zn("d_caisson_pump","Turbine Blast Door",27.81,0,1.8,"closed",["caisson","pump_bay"]),zn("d_culvert_medbay","Med-Bay Drain Door",27.81,5.5,1.48,"closed",["culvert","medbay"]),Yi("d_lift_pump","Lift Service Hatch",31.4,-3.81,1.5,"locked",["lift","pump_bay"],"act1_done"),Yi("d_pump_medbay","Med-Bay North Door",31.4,3.21,1.5,"closed",["pump_bay","medbay"]),zn("d_pump_control","Control Bunker Door",35.01,.1,1.54,"closed",["pump_bay","control"]),zn("d_medbay_valves","Valve Pit Door",35.01,5.1,1.46,"closed",["medbay","valves"]),Yi("d_control_valves","Control Flank Hatch",37.6,2.81,1.44,"locked",["control","valves"],"builder_code")],K1=[{x0:-2.15,x1:-.05,z0:-2.35,z1:-1.18},{x0:-.05,x1:.72,z0:-2.35,z1:-1.65},{x0:-2.1,x1:-1.2,z0:-.45,z1:.65},{x0:-2.02,x1:-1.32,z0:1.4,z1:2.25},{x0:.78,x1:1.32,z0:-2.1,z1:-1.52},{x0:2.75,x1:5.85,z0:-3.05,z1:-1.65},{x0:5.55,x1:7.25,z0:.6,z1:1.95},{x0:8.55,x1:9.35,z0:-2.75,z1:-1.95},{x0:2.32,x1:3.35,z0:-6.58,z1:-5.7},{x0:6.2,x1:8.6,z0:-6.72,z1:-5.85},{x0:-2.1,x1:-.9,z0:3.6,z1:7.1},{x0:.9,x1:2.3,z0:3.45,z1:4.45},{x0:3.85,x1:4.65,z0:3.35,z1:4.15},{x0:10.6,x1:13.5,z0:-8.5,z1:-7.15},{x0:14.3,x1:17.6,z0:-8.5,z1:-7.15},{x0:17.85,x1:18.95,z0:-8.45,z1:-7.35},{x0:13.3,x1:16.45,z0:-3.65,z1:-2.15},{x0:10.55,x1:11.7,z0:1.85,z1:2.95},{x0:17.4,x1:18.65,z0:1.75,z1:2.9},{x0:10.35,x1:11.15,z0:-3.55,z1:-2.75},{x0:12.1,x1:17.15,z0:5.5,z1:7.95},{x0:10.35,x1:11.35,z0:4.15,z1:5.05},{x0:21.8,x1:23.8,z0:-7.08,z1:-6.12},{x0:25.1,x1:26.6,z0:-7.08,z1:-6.15},{x0:21.2,x1:22.7,z0:-1.65,z1:-.75},{x0:24.8,x1:26.3,z0:.75,z1:1.65},{x0:26.1,x1:27.25,z0:-2.6,z1:-1.55},{x0:21.8,x1:25.2,z0:6.75,z1:7.82},{x0:29.4,x1:33.4,z0:-9.3,z1:-8.3},{x0:29.2,x1:30.8,z0:-3.25,z1:-1.9},{x0:32.1,x1:33.5,z0:-.65,z1:.85},{x0:29,x1:30.5,z0:4.5,z1:6.05},{x0:32.8,x1:34.3,z0:3.65,z1:4.6},{x0:38.65,x1:40.35,z0:-2.05,z1:1.35},{x0:36.2,x1:38,z0:4.75,z1:6.2},{x0:38.85,x1:40.25,z0:5.85,z1:7.05}];function tl(n,e){for(const t of Vr)if(n>=t.x0-.16&&n<=t.x1+.16&&e>=t.z0-.16&&e<=t.z1+.16)return t;return null}function Go(n,e){for(const i of Bi){if(i.rooms.length!==2||!i.passBox)continue;const s=i.passBox;if(n>=s.x0&&n<=s.x1&&e>=s.z0&&e<=s.z1){const r=xt[i.rooms[0]].floorY,a=xt[i.rooms[1]].floorY;if(Math.abs(r-a)<.005)return r;const o=xt[i.rooms[0]],l=xt[i.rooms[1]];if(i.axis==="x"){const h=o.z0<l.z0?o:l,_=o.z0<l.z0?l:o,x=Math.max(0,Math.min(1,(e-s.z0)/Math.max(.01,s.z1-s.z0)));return h.floorY+(_.floorY-h.floorY)*x}const c=o.x0<l.x0?o:l,u=o.x0<l.x0?l:o,d=Math.max(0,Math.min(1,(n-s.x0)/Math.max(.01,s.x1-s.x0)));return c.floorY+(u.floorY-c.floorY)*d}}const t=tl(n,e);return t?t.floorY:0}const Nr=.42,Ku=-2.2,Zu=-9.4,ui=Math.ceil((40.6-Ku)/Nr)+1,Vo=Math.ceil((9.6-Zu)/Nr)+1;function Th(n,e){return[Math.max(0,Math.min(ui-1,Math.round((n-Ku)/Nr))),Math.max(0,Math.min(Vo-1,Math.round((e-Zu)/Nr)))]}function Eo(n,e){return{x:Ku+n*Nr,z:Zu+e*Nr}}function Ah(n,e,t){return n>=t.x0&&n<=t.x1&&e>=t.z0&&e<=t.z1}function wo(n,e,t){let i=!1;for(const s of Bi)if(s.passBox&&t[s.id]==="open"&&Ah(n,e,s.passBox)){i=!0;break}if(!i){for(const s of Vr)if(n>=s.x0+.28&&n<=s.x1-.28&&e>=s.z0+.28&&e<=s.z1-.28){i=!0;break}}if(!i)return!1;for(const s of K1)if(Ah(n,e,s))return!1;return!0}function Z1(n,e,t){const[i,s]=Th(n.x,n.z);let[r,a]=Th(e.x,e.z);const o=s*ui+i,l=Eo(r,a);if(!wo(l.x,l.z,t)){let p=!1;for(let S=1;S<=3&&!p;S+=1)for(let A=-S;A<=S&&!p;A+=1)for(let E=-S;E<=S&&!p;E+=1){const T=r+E,y=a+A;if(T<0||y<0||T>=ui||y>=Vo)continue;const g=Eo(T,y);wo(g.x,g.z,t)&&(r=T,a=y,p=!0)}if(!p)return[]}const c=a*ui+r;if(c===o)return[];const u=[o],d=new Int32Array(ui*Vo);d.fill(-1),d[o]=o;const h=[[1,0],[-1,0],[0,1],[0,-1]];let _=0,x=!1;for(;_<u.length;){const p=u[_++];if(p===c){x=!0;break}const S=p%ui,A=(p-S)/ui;for(const[E,T]of h){const y=S+E,g=A+T;if(y<0||g<0||y>=ui||g>=Vo)continue;const b=g*ui+y;if(d[b]!==-1)continue;const U=Eo(y,g);wo(U.x,U.z,t)&&(d[b]=p,u.push(b))}}if(!x)return[];const f=[];let m=c;for(;m!==o;){const p=m%ui,S=(m-p)/ui;f.push(Eo(p,S)),m=d[m]}return f.reverse(),wo(e.x,e.z,t)&&f.length>0&&(f[f.length-1]={x:e.x,z:e.z}),f}const J1={bunk:{color:16498468,intensity:6.4,x:-.25,y:2.35,z:-.1,dist:8.5},granny:{color:16096779,intensity:7.4,x:5.5,y:2.6,z:-.4,dist:12},util:{color:16498468,intensity:4.6,x:3.2,y:2.2,z:-5.2,dist:7},pipe:{color:9741240,intensity:5.4,x:7.2,y:2.75,z:-5.2,dist:10},filter:{color:2282478,intensity:6.2,x:2.6,y:2.1,z:5.3,dist:13},tenement:{color:16347926,intensity:6.6,x:14.5,y:2.8,z:-6.2,dist:12.5},buck:{color:16498468,intensity:7.6,x:14.6,y:2.65,z:-.2,dist:13.5},cistern:{color:1096065,intensity:7.2,x:14.6,y:2,z:6.5,dist:13},sec_hall:{color:16347926,intensity:6.2,x:23.6,y:2.7,z:-5.3,dist:11.5},caisson:{color:16096779,intensity:6.8,x:23.6,y:2.55,z:0,dist:12.5},culvert:{color:3718648,intensity:5.6,x:23.6,y:2.05,z:5.7,dist:11.5},lift:{color:16638023,intensity:7.8,x:31.4,y:3.05,z:-6.5,dist:13},pump_bay:{color:16347926,intensity:6.8,x:31.4,y:2.6,z:-.3,dist:12},medbay:{color:16478597,intensity:5.8,x:31.4,y:2.25,z:5.4,dist:11},control:{color:16007006,intensity:6.8,x:37.8,y:2.85,z:.1,dist:11},valves:{color:15381256,intensity:5.8,x:37.8,y:2.15,z:5.1,dist:10.5}},rn=Math.PI/2,Ti=n=>xt[n].floorY;function J(n,e,t,i,s,r,a,o,l){return{room:n,x:e,y:Ti(n)+t,z:i,w:s,h:r,d:a,mat:o,...l}}function Ie(n,e,t,i,s,r,a,o,l){return{room:n,x:e,y:Ti(n)+t,z:i,w:s,h:r,d:a,mat:o,shape:"cyl",...l}}function hs(n,e,t,i,s,r,a,o){return{room:n,x:e,y:Ti(n)+t,z:i,w:s,h:r,d:.02,mat:a,shape:"plane",...o}}function ct(n,e,t,i,s,r){return J(n,e,.014,t,i,.022,s,r)}function sc(n,e,t,i=.72,s=3.4){return[J(n,e,s/2,t,i,s,i,"pipe",{castShadow:!0,inspect:"Load-bearing Spire mega-column carrying forty tiers overhead."}),J(n,e,.16,t,i+.14,.32,i+.14,"steel"),J(n,e,.65,t,i+.08,.22,i+.08,"hazard"),J(n,e,1.85,t,i+.1,.12,i+.1,"copper"),J(n,e,s-.1,t,i+.16,.2,i+.16,"steel"),Ie(n,e+i*.52,s*.5,t,.12,s,.12,"copper")]}function Rh(n,e,t,i,s=1,r){const a=[J(n,e,1.38,t,i,2.76,1.18,"dark",{castShadow:!0,inspect:r})],o=Math.max(2,Math.round(i/1.15)),l=(i-.12)/o,c=["glowAmber","glowOrange","glowCyan"];for(let d=0;d<3;d+=1){const h=.18+d*.86;a.push(J(n,e,h-.05,t+.04,i+.04,.08,1.24,"steel"));for(let _=0;_<o;_+=1){const x=e-i/2+.06+(_+.5)*l,f=(s+d*5+_*3)%3!==0;a.push(J(n,x,h+.34,t+.6,l-.1,.68,.05,(d+_)%2===0?"rust":"slate")),a.push(J(n,x-l*.12,h+.34,t+.63,l*.42,.24,.03,f?c[(s+d+_)%3]:"dark")),d===0&&a.push(J(n,x,h+.12,t+.61,l-.16,.14,.04,"blanket"))}}const u=e+i*.36;a.push(J(n,u-.14,1.25,t+.68,.04,2.48,.04,"steel")),a.push(J(n,u+.14,1.25,t+.68,.04,2.48,.04,"steel"));for(let d=0;d<6;d+=1)a.push(J(n,u,.35+d*.4,t+.68,.28,.035,.035,"steel"));return a}function pn(n,e,t,i,s,r=.2,a="pipe"){const o=t-e,l=(e+t)/2,c=[Ie(n,l,i,s,r,o,r,a,{rotZ:rn})],u=Math.max(1.6,o/4);for(let d=e+.55;d<t-.3;d+=u)c.push(Ie(n,d,i,s,r+.1,.09,r+.1,"steel",{rotZ:rn})),c.push(J(n,d,i,s-r*.55,.1,r+.12,.22,"steel"));return c}function yi(n,e,t,i=.2,s=3.1,r="pipe"){return[Ie(n,e,s/2,t,i,s,i,r),Ie(n,e,.12,t,i+.12,.24,i+.14,"steel"),Ie(n,e,1.4,t,i+.1,.09,i+.1,"steel"),Ie(n,e,2.6,t,i+.1,.09,i+.1,"steel")]}function Cn(n,e,t,i,s=.82,r=.48,a=0){return[J(n,e,t,i,a?.08:s+.14,r+.12,a?s+.14:.08,"steel"),hs(n,e+(a?a>0?.05:-.05:0),t,i+(a?0:.05),s,r,"vent",{rotY:a})]}function mt(n,e,t,i,s="glowAmber",r=0){const a=r===0?0:r>0?.1:-.1,o=r===0?.1:0;return[J(n,e,t,i,r?.06:.16,.28,r?.16:.06,"steel"),J(n,e+a*.6,t+.1,i+o*.6,.16,.06,.16,"dark"),Ie(n,e+a,t-.04,i+o,.13,.18,.13,s),Ie(n,e+a,t-.14,i+o,.15,.04,.15,"steel")]}function na(n,e,t,i,s="glowAmber"){const r=Math.abs(t-i),a=(t+i)/2;return[J(n,e,2.66,i+(t>i?.05:-.05),.2,.34,.08,"steel"),J(n,e,2.72,a,.08,.08,r,"steel"),Ie(n,e,2.52,t,.03,.36,.03,"steel"),Ie(n,e,2.34,t,.14,.1,.28,"steel"),Ie(n,e,2.22,t,.14,.16,.14,s)]}function ci(n,e,t,i="rust",s=.86,r=.48,a){return[Ie(n,e,s/2,t,r,s,r,i,{castShadow:!0,inspect:a}),Ie(n,e,s*.28,t,r+.04,.06,r+.04,"steel"),Ie(n,e,s*.72,t,r+.04,.06,r+.04,"steel"),Ie(n,e,s+.02,t,r-.04,.04,r-.04,"dark")]}function Bn(n,e,t,i,s,r,a,o="wood",l){const c=t+r/2;return[J(n,e,c,i,s,r,a,o,{castShadow:t===0,inspect:l}),J(n,e,c,i,s+.04,r+.02,.07,"steel"),J(n,e,c,i,.07,r+.02,a+.04,"steel")]}function ia(n,e,t,i="wood"){return[Ie(n,e,.44,t,.34,.07,.34,i),J(n,e-.09,.21,t-.09,.045,.42,.045,"steel"),J(n,e+.09,.21,t-.09,.045,.42,.045,"steel"),J(n,e-.09,.21,t+.09,.045,.42,.045,"steel"),J(n,e+.09,.21,t+.09,.045,.42,.045,"steel")]}function To(n,e,t,i,s=.4,r="wood"){const a=i*.38;return[J(n,e,.42,t,i,.075,s,r,{castShadow:!0}),J(n,e-a,.2,t,.07,.4,s*.85,"steel"),J(n,e+a,.2,t,.07,.4,s*.85,"steel"),J(n,e,.14,t,i*.72,.05,.06,"steel")]}function Q1(n,e,t,i){const s=[J(n,e,.04,t,.68,.08,.44,"steel",{inspect:i}),J(n,e,.34,t+.04,.46,.34,.2,"glowOrange")];for(let r=0;r<6;r+=1)s.push(J(n,e-.25+r*.1,.38,t,.055,.62,.32,"red"));return s}function Is(n,e,t,i,s,r="copper"){return[{room:n,x:e,y:Ti(n)+t,z:i,w:s,h:s*.18,d:s,mat:r,shape:"torus"},J(n,e,t,i,s-.06,.045,.045,r),J(n,e,t,i,.045,s-.06,.045,r),Ie(n,e,t,i-.12,.08,.24,.08,"steel",{rotX:rn})]}const j1=[...pn("util",2.1,4.35,2.38,-6.58,.18,"pipe"),J("util",3.75,1.72,-6.64,.85,.06,.28,"steel"),Ie("util",3.58,1.88,-6.64,.18,.26,.18,"amber"),J("util",3.95,1.85,-6.64,.26,.2,.2,"olive"),...mt("util",3.5,2,-6.78,"glowAmber"),...ci("util",2.48,-4.05,"rust",.68,.4,"Spare gasket grease drum."),ct("util",3.85,-5.2,.92,1.2,"dark"),...pn("pipe",4.9,9.5,2.38,-6.55,.24,"pipe"),...pn("pipe",4.9,9.5,1.72,-6.48,.2,"copper"),...pn("pipe",4.9,9.5,.95,-6.36,.26,"pipe"),...yi("pipe",5.2,-6.5,.22),...yi("pipe",9.2,-6.5,.22),...Is("pipe",6.4,.95,-6.08,.42,"copper"),...Is("pipe",8,1.72,-6.2,.36,"red"),...mt("pipe",7.2,2.05,-6.76,"glowAmber"),...Cn("pipe",6,2.02,-6.76,.78,.44),ct("pipe",7.2,-4.05,1.4,.68,"hazard"),ct("pipe",9.15,-5.5,.88,1.25,"dark"),...sc("granny",8.95,-2.35,.76,4.4),...pn("granny",2.1,9.5,2.7,-2.98,.22,"pipe"),...mt("granny",2.55,2.05,-3.16,"glowAmber"),...mt("granny",6.35,2.05,-3.16,"glowOrange"),...To("granny",8,2.3,1.45,.38,"wood"),...Bn("granny",2.52,0,2.28,.68,.48,.56,"crate","Chili crates & spare ration tins."),...ci("granny",9.05,2.22,"rust",.82,.46,"Used cooking oil drum."),ct("granny",2.48,0,.9,1.35,"dark"),ct("granny",9.3,-.2,.9,2.5,"hazard"),ct("granny",5.6,2.38,1.8,.78,"dark"),...sc("filter",4.25,3.75,.72,3.4),...pn("filter",-1.8,9.5,2.55,3.44,.22,"pipe"),...Cn("filter",2.8,2.06,3.26,.86,.48),...Cn("filter",7.6,2.06,3.26,.86,.48),...mt("filter",.4,1.98,3.26,"glowCyan"),...mt("filter",9.1,1.98,3.26,"glowCyan"),...To("filter",7.2,3.88,1.8,.42,"wood"),...Bn("filter",8.85,0,3.85,.68,.56,.58,"crate","Replacement carbon filter cartridges."),...ia("filter",-.45,6.05,"wood"),ct("filter",9.05,5.7,.9,1.35,"dark"),hs("filter",1.45,.015,5.9,1.45,.98,"teal",{rotX:-rn}),...Rh("tenement",12.05,-7.85,2.85,1,"Three-tier coffin bunks — rent paid in shifts of eight hours."),...Rh("tenement",15.95,-7.85,3.25,7,"Dozens of workers crammed behind sheet-metal curtains."),...Q1("tenement",18.4,-7.9,"Patchy kerosene heater warming an entire stack."),...pn("tenement",10.1,19.1,2.68,-8.38,.22,"pipe"),...yi("tenement",10.28,-8.35,.2),...mt("tenement",10.45,2.02,-8.56,"glowAmber"),...mt("tenement",14,2.02,-8.56,"glowOrange"),...mt("tenement",18.6,2.02,-8.56,"glowAmber"),...na("tenement",14.1,-6.2,-8.56,"glowAmber"),ct("tenement",12.05,-6.65,2.5,.62,"rust"),ct("tenement",15.95,-6.65,2.9,.62,"rust"),Ie("tenement",13.9,.16,-6.65,.34,.32,.24,"pipe",{inspect:"Warm soapy basin shared by twelve bunks."}),J("tenement",18.55,.25,-4.85,.78,.5,.66,"crate",{castShadow:!0,crateLoot:{id:"p3d_ten_crate",money:45,itemId:"med_stim",label:"Alley Footlocker"}}),J("tenement",18.55,.25,-4.5,.8,.08,.04,"hazard"),...ia("tenement",17.55,-6.35,"wood"),ct("tenement",12.4,-4.65,1.45,.68,"dark"),...sc("buck",10.75,-3.15,.72,3.4),J("buck",14.88,.5,-2.92,3.05,1,1.18,"wood",{castShadow:!0}),J("buck",14.88,.22,-2.31,2.98,.08,.06,"steel"),J("buck",14.88,.76,-2.31,2.98,.08,.06,"steel"),J("buck",14.88,1.04,-2.92,3.16,.09,1.28,"steel"),J("buck",13.45,1.32,-3.38,.09,2.64,.09,"steel"),J("buck",16.3,1.32,-3.38,.09,2.64,.09,"steel"),J("buck",14.88,2.66,-2.8,3.36,.1,1.56,"awning",{rotX:.14,castShadow:!0}),J("buck",14.88,2.54,-2.08,3.38,.12,.06,"amber"),Ie("buck",13.5,2.42,-2.18,.03,.28,.03,"steel"),Ie("buck",13.5,2.22,-2.18,.22,.28,.2,"glowOrange"),Ie("buck",16.26,2.42,-2.18,.03,.28,.03,"steel"),Ie("buck",16.26,2.22,-2.18,.22,.28,.2,"glowOrange"),J("buck",13.95,1.28,-2.92,.52,.4,.42,"dark",{inspect:"Cracked CRT tracking Sump IOU rates."}),J("buck",13.95,1.29,-2.7,.4,.28,.03,"glowCyan"),J("buck",14.9,1.2,-2.82,.68,.18,.36,"olive"),J("buck",14.9,1.2,-2.63,.6,.06,.03,"hazard"),Ie("buck",15.82,1.22,-2.9,.26,.26,.26,"copper"),J("buck",14.88,1.66,-3.72,2.75,.82,.08,"dark"),J("buck",14.88,2.08,-3.56,2.82,.06,.28,"steel"),J("buck",14.15,1.68,-3.6,.66,.12,.1,"rust"),J("buck",15.45,1.68,-3.6,.74,.1,.1,"brass"),...Bn("buck",18.02,0,2.32,.92,.56,.78,"crate","Unclaimed off-world salvage bundles."),...Bn("buck",18.02,.56,2.32,.66,.42,.56,"olive"),J("buck",17.52,1.25,2.82,.07,2.5,.07,"steel"),J("buck",18.54,1.25,2.82,.07,2.5,.07,"steel"),J("buck",18.02,2.48,2.35,1.48,.08,1.22,"rust",{rotX:-.14}),...ci("buck",10.92,2.22,"red",.9,.48,"Salvaged copper valves & coil drums."),...ci("buck",11.42,2.46,"copper",.76,.44),{room:"buck",x:11.08,y:.14,z:2.75,w:.42,h:.12,d:.42,mat:"brass",shape:"torus",rotX:rn},...pn("buck",10.1,19.1,2.78,-3.56,.22,"pipe"),...yi("buck",18.92,-3.52,.22),...Cn("buck",17.6,2.15,-3.76,.84,.48),...mt("buck",10.45,2.08,-3.76,"glowAmber"),...mt("buck",19.16,2.08,-1.65,"glowAmber",-rn),...ia("buck",16.05,-1.65,"wood"),ct("buck",10.35,-.2,.95,2.45,"hazard"),ct("buck",18.95,0,.95,2.05,"hazard"),ct("buck",14.88,-1.85,2.9,.86,"rust"),ct("buck",14.6,3.05,1.95,.78,"dark"),J("cistern",14.62,.08,6.72,4.78,.16,2.28,"toxic",{inspect:"Caustic green runoff basin — catwalk edges only!"}),J("cistern",14.62,.18,5.52,5.05,.26,.2,"hazard"),J("cistern",14.62,.18,7.92,5.05,.26,.2,"hazard"),J("cistern",12.16,.18,6.72,.2,.26,2.6,"hazard"),J("cistern",17.08,.18,6.72,.2,.26,2.6,"hazard"),Ie("cistern",12.16,.5,5.52,.14,.64,.14,"amber"),Ie("cistern",17.08,.5,5.52,.14,.64,.14,"amber"),Ie("cistern",12.16,.5,7.92,.14,.64,.14,"amber"),Ie("cistern",17.08,.5,7.92,.14,.64,.14,"amber"),Ie("cistern",12.16,.88,5.52,.18,.18,.18,"glowGreen"),Ie("cistern",17.08,.88,5.52,.18,.18,.18,"glowGreen"),Ie("cistern",14.62,.66,7.92,.035,4.9,.035,"steel",{rotZ:rn}),hs("cistern",14.62,.19,6.72,3.2,1.45,"glowGreen",{rotX:-rn}),...ci("cistern",10.68,4.48,"copper",.92,.48,"Corroded retention chemical drum."),Ie("cistern",11.12,.24,4.62,.42,.72,.42,"red",{rotZ:1.48}),hs("cistern",11.45,.025,5.05,.88,.76,"toxic",{rotX:-rn}),...pn("cistern",10.1,19.1,2.55,4.02,.24,"pipe"),...yi("cistern",12.2,4.05,.22),...yi("cistern",18.6,4.05,.22),...Cn("cistern",16.5,2.04,3.86,.88,.48),...mt("cistern",10.6,1.96,3.86,"glowGreen"),...mt("cistern",18.75,1.96,3.86,"glowGreen"),...Bn("cistern",10.65,0,8.95,.76,.52,.62,"olive","Emergency filter-mask tin — cracked seal."),J("cistern",18.4,.25,8.9,.74,.5,.64,"crate",{castShadow:!0,crateLoot:{id:"p3d_cis_crate",money:50,itemId:"med_stim",label:"Cistern Salvage Crate"}}),J("cistern",18.4,.25,8.56,.76,.08,.04,"hazard"),ct("cistern",10.42,5.7,.9,1.35,"hazard"),ct("cistern",18.95,5.8,.9,1.35,"dark"),J("sec_hall",22.05,.48,-6.58,.24,.96,.74,"dark",{castShadow:!0}),J("sec_hall",23.55,.48,-6.58,.24,.96,.74,"dark",{castShadow:!0}),J("sec_hall",22.8,.52,-6.85,1.68,.88,.16,"slate"),J("sec_hall",22.8,.99,-6.58,1.92,.08,.84,"steel"),J("sec_hall",22.8,1.32,-6.77,1.12,.54,.16,"dark",{pickupId:"sec_terminal"}),J("sec_hall",22.5,1.32,-6.67,.42,.34,.03,"glowAmber"),J("sec_hall",23.1,1.32,-6.67,.42,.34,.03,"glowCyan"),...ia("sec_hall",22.8,-5.78,"dark"),J("sec_hall",25.85,.08,-6.62,1.44,.16,.78,"dark"),J("sec_hall",25.85,.9,-6.62,1.38,1.56,.74,"slate",{castShadow:!0,inspect:"Bureau patrol lockers — stripped bare."}),J("sec_hall",25.85,1.74,-6.62,1.42,.14,.76,"steel",{rotX:.16}),...Cn("sec_hall",25.45,1.32,-6.24,.24,.16),...Cn("sec_hall",25.85,1.32,-6.24,.24,.16),...Cn("sec_hall",26.25,1.32,-6.24,.24,.16),J("sec_hall",20.15,.98,-6.62,.24,1.96,.4,"dark",{castShadow:!0,inspect:"Scanner arch offline; red standby lamp blinking."}),J("sec_hall",20.95,.98,-6.62,.24,1.96,.4,"dark",{castShadow:!0}),J("sec_hall",20.55,2.02,-6.62,1.04,.22,.42,"red"),J("sec_hall",20.55,2.18,-6.52,.24,.1,.12,"glowRed"),ct("sec_hall",20.55,-6.15,.98,.92,"hazard"),...pn("sec_hall",19.7,27.5,2.6,-6.96,.2,"pipe"),...na("sec_hall",23.6,-5.25,-7.16,"glowOrange"),...mt("sec_hall",21.4,2,-7.16,"glowAmber"),...mt("sec_hall",24.4,2,-7.16,"glowRed"),...Bn("sec_hall",20.3,0,-3.9,.72,.54,.56,"olive"),...Bn("sec_hall",27,0,-3.9,.68,.48,.54,"dark"),ct("sec_hall",23.6,-4.65,2.3,1.15,"dark"),J("caisson",21.95,.44,-1.2,1.42,.88,.52,"steel",{castShadow:!0,inspect:"Heavy Bureau barricade shielding the East gate."}),J("caisson",21.95,.72,-.92,1.32,.24,.06,"hazard"),J("caisson",21.95,.14,-1.52,1.24,.28,.34,"cloth"),J("caisson",25.55,.44,1.2,1.42,.88,.52,"steel",{castShadow:!0,inspect:"Dented riot barrier scored by rivet holes."}),J("caisson",25.55,.72,1.48,1.32,.24,.06,"hazard"),J("caisson",25.55,.14,.88,1.24,.28,.34,"cloth"),J("caisson",26.68,.78,-2.08,1.12,1.56,.96,"rust",{castShadow:!0,inspect:"Cargo container winched straight up from lower tiers."}),J("caisson",26.68,1.62,-2.08,1.18,.12,1.02,"steel"),J("caisson",26.68,1.98,-2.08,.96,.6,.82,"teal"),J("caisson",20.32,.34,-2.4,.52,.68,.52,"hazard"),Ie("caisson",20.32,1.04,-2.4,.1,.78,.1,"steel"),Ie("caisson",20.32,1.5,-2.4,.26,.22,.24,"glowAmber"),...ci("caisson",20.32,2.38,"rust",.84,.46),...To("caisson",25.6,2.45,1.65,.4,"wood"),...pn("caisson",19.7,27.5,2.7,-2.76,.24,"pipe"),...Cn("caisson",21.4,2.1,-2.96,.82,.48),...Cn("caisson",25.2,2.1,-2.96,.82,.48),...mt("caisson",20.1,2,-2.96,"glowAmber"),...mt("caisson",27.15,2,-2.96,"glowOrange"),...na("caisson",23.6,-.2,-2.96,"glowAmber"),ct("caisson",23.6,0,6.8,.36,"hazard"),ct("caisson",20.15,0,.95,2,"dark"),ct("caisson",27.15,0,.95,1.75,"dark"),J("culvert",23.5,.14,7.28,3.3,.28,1.06,"dark"),J("culvert",23.5,.92,7.28,2.9,1.56,.82,"slate",{castShadow:!0,pickupId:"carved_wall"}),J("culvert",23.5,1.78,7.28,3.1,.16,.94,"rust"),J("culvert",22.3,1.15,6.85,.12,1.08,.08,"copper"),J("culvert",24.7,1.15,6.85,.12,1.08,.08,"copper"),J("culvert",23.5,1.22,6.85,1.9,.06,.03,"glowAmber"),J("culvert",23.5,.98,6.85,1.4,.05,.03,"glowAmber"),J("culvert",21.72,.12,7.05,.42,.24,.42,"slate"),Ie("culvert",21.72,.4,7.05,.2,.34,.2,"glowAmber"),J("culvert",25.28,.12,7.05,.42,.24,.42,"slate"),Ie("culvert",25.28,.4,7.05,.2,.34,.2,"glowAmber"),J("culvert",26.85,.28,7.12,.84,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_optic_cache",money:55,itemId:"pulse_pistol",label:"Optic Cache"}}),J("culvert",26.85,.34,6.76,.28,.16,.05,"glowCyan"),...Bn("culvert",20.3,0,4.05,.72,.5,.62,"wood"),...ci("culvert",26.95,4.05,"teal",.82,.46),...pn("culvert",19.7,27.5,2.58,3.64,.22,"pipe"),...mt("culvert",20.4,1.98,3.46,"glowCyan"),...mt("culvert",26.8,1.98,3.46,"glowAmber"),hs("culvert",23.5,.015,5.75,2.9,1.15,"teal",{rotX:-rn}),ct("culvert",20.1,5.8,.9,1.35,"dark"),ct("culvert",27.15,5.5,.9,1.35,"dark"),J("lift",31.4,1.52,-8.82,3.85,3.04,.72,"brass",{castShadow:!0,pickupId:"lift_f14"}),J("lift",31.4,1.24,-8.42,1.82,2.38,.14,"dark"),J("lift",31.4,1.24,-8.34,.07,2.34,.06,"amber"),J("lift",30.38,1.48,-8.4,.22,2.9,.26,"steel"),J("lift",32.42,1.48,-8.4,.22,2.9,.26,"steel"),J("lift",31.4,2.68,-8.36,1.44,.3,.1,"dark"),J("lift",31.4,2.68,-8.3,1.04,.12,.04,"glowAmber"),Ie("lift",30.68,1.55,-8.36,.06,3,.06,"pipe"),Ie("lift",32.12,1.55,-8.36,.06,3,.06,"pipe"),J("lift",31.4,3.06,-8.36,4,.24,.36,"steel"),J("lift",29.02,.62,-8.4,.44,1.24,.44,"hazard",{inspect:"Waste-Lift pass scanner. Floor 14 uplink active."}),Ie("lift",29.02,1.34,-8.4,.24,.22,.22,"glowAmber"),J("lift",33.8,.58,-8.4,.44,1.16,.44,"steel",{inspect:"Heavy brass gate turnstile."}),Ie("lift",33.48,.88,-8.4,.06,.78,.06,"brass",{rotZ:rn}),...To("lift",29.1,-4.55,1.45,.4,"wood"),...Bn("lift",33.95,0,-4.6,.68,.52,.58,"crate","Stamped F14 transit crate."),...Bn("lift",33.95,.52,-4.6,.48,.34,.42,"rust"),...mt("lift",28.8,2.08,-9.36,"glowAmber"),...mt("lift",34,2.08,-9.36,"glowAmber"),...na("lift",31.4,-7.2,-9.36,"glowAmber"),ct("lift",31.4,-7.55,3,1.3,"hazard"),ct("lift",31.4,-6.45,2.4,.8,"dark"),Ie("pump_bay",29.65,1.32,-2.58,.82,2.64,.82,"cyan",{castShadow:!0,inspect:"Industrial pressure column 0-E."}),Ie("pump_bay",29.65,2.66,-2.58,.94,.22,.94,"steel"),Ie("pump_bay",29.65,.14,-2.58,.94,.28,.94,"steel"),Ie("pump_bay",30.48,1.32,-2.58,.68,2.64,.68,"copper",{castShadow:!0}),Ie("pump_bay",30.48,2.66,-2.58,.78,.22,.78,"steel"),Ie("pump_bay",30.06,1.78,-2.58,.18,.95,.18,"pipe",{rotZ:rn}),...Is("pump_bay",30.48,1.44,-2.14,.42,"copper"),J("pump_bay",32.8,.64,.1,1.24,1.28,1.28,"crate",{castShadow:!0,inspect:"Bolted Bureau ballast crates — full cover!"}),J("pump_bay",32.8,.64,.1,1.3,1.32,.12,"steel"),J("pump_bay",32.8,.64,.1,.12,1.32,1.34,"steel"),J("pump_bay",32.8,1.32,.1,1.3,.08,1.34,"hazard"),Ie("pump_bay",32.8,1.5,-.25,.16,.28,.16,"glowAmber"),...pn("pump_bay",28.1,34.7,2.7,-3.32,.26,"pipe"),...yi("pump_bay",34.35,-3.3,.24),...Cn("pump_bay",33,2.15,-3.56,.88,.5),...mt("pump_bay",28.45,2.04,-3.56,"glowOrange"),...mt("pump_bay",34.76,2.04,-1.65,"glowAmber",-rn),...ci("pump_bay",34.18,2.38,"rust",.86,.48),...ci("pump_bay",33.62,2.45,"red",.72,.42),...Bn("pump_bay",28.75,0,2.42,.72,.46,.56,"wood","Spare steel pump impellers."),hs("pump_bay",30.8,.015,-.6,1.25,.78,"dark",{rotX:-rn}),ct("pump_bay",28.48,0,.9,1.65,"hazard"),ct("pump_bay",34.4,.1,.9,1.35,"dark"),J("medbay",29.75,.44,5.25,1.32,.12,1.42,"steel",{castShadow:!0,inspect:"Stained exam cot beside the floor drain."}),J("medbay",29.75,.56,5.25,1.22,.14,1.32,"cloth"),J("medbay",29.75,.68,4.75,.72,.1,.34,"slate"),J("medbay",29.75,.62,5.62,1.16,.06,.46,"teal"),Ie("medbay",30.68,.88,4.65,.05,1.76,.05,"steel"),Ie("medbay",30.68,.04,4.65,.38,.08,.38,"dark"),J("medbay",30.68,1.54,4.82,.16,.28,.1,"glowCyan"),J("medbay",31.8,.86,6.65,.06,1.72,.92,"cloth"),J("medbay",31.8,1.72,6.65,.08,.06,.96,"steel"),J("medbay",33.55,.08,4.12,1.36,.16,.82,"dark"),J("medbay",33.55,.88,4.12,1.28,1.56,.76,"cloth",{castShadow:!0,pickupId:"bureau_medkit"}),J("medbay",33.55,1.7,4.12,1.34,.12,.82,"steel"),J("medbay",33.55,1.28,4.52,.46,.14,.04,"glowRed"),J("medbay",33.55,1.28,4.52,.14,.46,.04,"glowRed"),J("medbay",32.95,.56,6.9,.68,.06,.48,"steel",{castShadow:!0}),Ie("medbay",32.82,.7,6.9,.12,.22,.12,"glowCyan"),J("medbay",28.75,.28,6.82,.82,.56,.68,"crate",{castShadow:!0,crateLoot:{id:"p3d_med_crate",money:50,itemId:"boiler_vest",label:"Bureau Supply Crate"}}),...pn("medbay",28.1,34.7,2.55,3.62,.2,"pipe"),...Cn("medbay",29.4,2.04,3.46,.82,.46),...mt("medbay",32.15,1.98,3.46,"glowRed"),...mt("medbay",28.45,1.98,3.46,"glowCyan"),ct("medbay",29.75,5.25,2,2,"dark"),ct("medbay",34.4,5.1,.88,1.3,"dark"),J("control",39.5,.08,-.35,1.92,.16,3.55,"steel"),J("control",38.52,.09,-.35,.14,.18,3.55,"hazard"),J("control",39.5,.72,-.35,1.44,1.24,3.1,"dark",{castShadow:!0}),J("control",38.78,1.12,-.35,.12,.1,3,"hazard"),J("control",39.2,1.54,-.35,.46,.58,2.38,"red",{pickupId:"pressure_console"}),J("control",38.96,1.58,-1,.05,.36,.64,"glowAmber"),J("control",38.96,1.58,-.35,.05,.36,.54,"glowRed"),J("control",38.96,1.58,.3,.05,.36,.64,"glowCyan"),J("control",39.22,1.94,-.35,.24,.26,1.68,"brass"),Ie("control",39.22,2.2,-.35,.22,.24,.22,"glowRed"),...yi("control",40.18,-1.65,.34,3.1,"copper"),...yi("control",40.18,.92,.34,3.1,"copper"),...Is("control",40.18,1.62,-1.36,.44,"brass"),...ia("control",37.95,-1.45,"dark"),J("control",35.85,.92,-1.9,.72,1.84,.66,"dark",{castShadow:!0,inspect:"Encrypted Floor 14 dispatch server rack."}),J("control",35.85,1.55,-1.56,.52,.08,.03,"glowCyan"),J("control",35.85,1.32,-1.56,.52,.08,.03,"glowGreen"),J("control",35.85,1.09,-1.56,.52,.08,.03,"glowAmber"),J("control",37.8,2.55,-2.28,2.1,.14,.12,"glowRed"),...pn("control",35.3,40.5,2.66,-2.22,.22,"pipe"),...Cn("control",37.65,2.02,-2.36,.88,.48),...mt("control",36.6,1.98,-2.36,"glowRed"),...mt("control",38.8,1.98,-2.36,"glowAmber"),ct("control",35.65,.1,.95,1.35,"hazard"),ct("control",37.35,.1,2.05,2,"dark"),J("valves",37.1,.09,5.48,1.82,.18,1.48,"steel"),J("valves",37.1,.58,5.48,1.48,.96,1.18,"copper",{castShadow:!0,pickupId:"valve_2"}),Ie("valves",36.6,1.62,5.48,.28,1.25,.28,"pipe"),Ie("valves",37.1,1.72,5.48,.32,1.45,.32,"copper"),Ie("valves",37.6,1.62,5.48,.28,1.25,.28,"pipe"),Ie("valves",37.1,2.18,5.48,.2,1.48,.2,"steel",{rotZ:rn}),...Is("valves",36.6,1.46,5.78,.44,"copper"),...Is("valves",37.1,1.76,5.8,.52,"red"),...Is("valves",37.6,1.46,5.78,.44,"copper"),Ie("valves",37.1,.68,6.1,.24,.06,.24,"brass",{rotX:rn}),hs("valves",37.1,.68,6.14,.18,.18,"cloth"),...ci("valves",39.25,6.32,"pipe",.96,.52,"Overflow riser pipes humming steadily."),...ci("valves",39.8,6.62,"steel",.96,.52),Ie("valves",39.5,1.14,6.46,.18,.24,.18,"glowAmber"),hs("valves",38.75,.015,5.65,.95,.65,"dark",{rotX:-rn}),...Bn("valves",35.85,0,3.6,.68,.48,.56,"wood","Heavy brass pipe wrenches & spare bolts."),...Bn("valves",39.85,0,3.6,.64,.44,.52,"crate"),...pn("valves",35.3,40.5,2.55,3.24,.24,"pipe"),...yi("valves",40.18,3.28,.22),...Cn("valves",36.6,2.02,3.06,.82,.46),...mt("valves",38.9,1.96,3.06,"glowAmber"),...mt("valves",35.65,1.96,3.06,"glowAmber"),...na("valves",37.1,5.2,3.06,"glowAmber"),ct("valves",35.6,5.1,.88,1.3,"dark"),ct("valves",37.6,3.52,1.25,.66,"hazard")],eM=[{room:"tenement",logId:"log_rent_warning",x:14,y:Ti("tenement")+1.32,z:-8.56,wall:"n"},{room:"tenement",logId:"log_clinic_flyer",x:18,y:Ti("tenement")+1.28,z:-8.56,wall:"n"},{room:"buck",logId:"log_buck_ious",x:18.3,y:Ti("buck")+1.3,z:-3.76,wall:"n"},{room:"cistern",logId:"log_cistern_seal",x:11.4,y:Ti("cistern")+1.28,z:3.86,wall:"n"},{room:"sec_hall",logId:"log_staging_order",x:21,y:Ti("sec_hall")+1.3,z:-7.16,wall:"n"},{room:"control",logId:"log_dispatch_14f0",x:36.8,y:Ti("control")+1.32,z:-2.36,wall:"n"}];function ut(n){const e=Math.sin(n*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function ot(n,e,t,i,s,r,a,o=!1){const l=new we(new vt(n,e,t),i);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function sa(n,e,t,i,s,r,a,o=8){const l=new we(new Ot(n,e,t,o),i);return l.position.set(s,r,a),l}function Ch(n,e,t,i,s,r=.022,a=6,o,l=1){const c=new B(0,1,0);let u=e.clone();for(let d=1;d<=a;d+=1){const h=d/a,_=e.clone().lerp(t,h);_.y-=4*i*h*(1-h);const x=_.clone().sub(u),f=x.length();if(f>.01){const m=new we(new Ot(r,r,f,4),s);if(m.position.copy(u).addScaledVector(x,.5),m.quaternion.setFromUnitVectors(c,x.normalize()),n.add(m),o&&o.length>0&&d<a&&ut(l+d*7.3)>.25){const p=o[Math.floor(ut(l+d*13.1)*o.length)],S=.34+ut(l+d*3.7)*.24,A=.38+ut(l+d*5.9)*.28,E=ot(S,A,.025,p,_.x,_.y-A*.52,_.z);E.rotation.y=Math.atan2(t.z-e.z,t.x-e.x)*-1,n.add(E)}}u=_}}function tM(n){const{worldGroup:e,roomGroups:t,interiorNorthUppers:i,mats:s,mergeStatic:r}=n,a=[],o=[],l=[],c=[0,1,2].map(R=>new $e({map:$1(R),transparent:!0,alphaTest:.3,side:on})),u=new Map,d=(R,L,F,V)=>{const W=`${R}|${L}|${F}|${V}`;let te=u.get(W);return te||(te=new $e({map:q1(R,L,F,V)}),u.set(W,te)),te};function h(R,L,F,V,W=1,te=1,oe=0,he=!1){const z=Math.floor(ut(te*3.17)*3),ie=1.48*W,le=ie*(24/42),ve=new we(new Jt(le,ie),c[z]);ve.position.set(L,F+ie*.5,V),ve.rotation.y=oe,R.add(ve),he&&(ve.userData.noMerge=!0,a.push({mesh:ve,baseY:ve.position.y,baseRotZ:0,phase:ut(te*9.13)*Math.PI*2,speed:.9+ut(te*5.71)*.9}))}for(const R of Bi){if(R.rooms.length!==2||!R.passBox)continue;const L=xt[R.rooms[0]],F=xt[R.rooms[1]],V=Math.abs(L.floorY-F.floorY);if(V<.02)continue;const W=R.passBox,te=new yt,oe=R.axis==="x"?W.x1-W.x0:W.z1-W.z0,he=R.axis==="x"?W.z1-W.z0:W.x1-W.x0,z=Math.hypot(he,V),ie=(W.x0+W.x1)/2,le=(W.z0+W.z1)/2,ve=(L.floorY+F.floorY)/2,de=ot(R.axis==="x"?oe+.14:z+.06,.08,R.axis==="x"?z+.06:oe+.14,s.grate,ie,ve-.02,le),Ae=R.axis==="x"?L.z0<F.z0:L.x0<F.x0,Xe=Ae?L.floorY:F.floorY,Pe=Ae?F.floorY:L.floorY,Je=Math.atan2(Pe-Xe,he);R.axis==="x"?de.rotation.x=-Je:de.rotation.z=Je,te.add(de);const at=R.axis==="x"?.07:z,Qe=R.axis==="x"?z:.07;for(const It of[-1,1]){const Mt=ot(at,.16,Qe,s.steel,R.axis==="x"?ie+It*(oe*.5+.02):ie,ve+.04,R.axis==="x"?le:le+It*(oe*.5+.02));R.axis==="x"?Mt.rotation.x=-Je:Mt.rotation.z=Je,te.add(Mt)}te.add(ot(W.x1-W.x0,Math.max(.18,V+.3),W.z1-W.z0,s.dark,ie,Math.min(Xe,Pe)-.16,le)),t[L.id].add(te)}const _=[{room:"bunk",x0:-2.4,x1:1.81,zWall:-2.61,floors:4,baseY:3.15,sign:{label:"BLK-0",bg:"#2c1e16",fg:"#fde047",acc:"#f97316",tier:1,xFrac:.52},seed:11},{room:"util",x0:1.81,x1:4.61,zWall:-7.01,floors:4,baseY:3.15,seed:23},{room:"pipe",x0:4.61,x1:9.81,zWall:-7.01,floors:4,baseY:3.5,sign:{label:"STEAM-0",bg:"#18242e",fg:"#7dd3fc",acc:"#0284c7",tier:0,xFrac:.5},seed:31},{room:"tenement",x0:9.81,x1:19.41,zWall:-8.81,floors:5,baseY:3.55,sign:{label:"STACK-4",bg:"#301d15",fg:"#fdba74",acc:"#ea580c",tier:1,xFrac:.42},seed:47},{room:"sec_hall",x0:19.41,x1:27.81,zWall:-7.41,floors:4,baseY:3.45,sign:{label:"SEC-00",bg:"#2a161a",fg:"#fda4af",acc:"#e11d48",tier:0,xFrac:.48},seed:59},{room:"lift",x0:27.81,x1:35.01,zWall:-9.61,floors:5,baseY:3.7,sign:{label:"F14 ▲",bg:"#29220e",fg:"#fde047",acc:"#eab308",tier:1,xFrac:.5},seed:71},{room:"control",x0:35.01,x1:40.82,zWall:-2.61,floors:4,baseY:3.6,sign:{label:"MAIN",bg:"#291519",fg:"#fb7185",acc:"#be123c",tier:0,xFrac:.5},seed:83}],x=[s.glowAmber,s.glowOrange,s.glowCyan,s.glowDim,s.glowDim,s.glowAmber],f=[s.cloth,s.rust,s.teal,s.amber,s.olive],m=[s.slate,s.rust,s.dark,s.olive,s.teal];for(const R of _){const L=t[R.room],F=R.x1-R.x0,V=(R.x0+R.x1)/2,W=2.95,te=R.floors*W+1.2;L.add(ot(F+.3,te,1.8,s.wallDark,V,R.baseY+te*.5,R.zWall-1.1));const oe=Math.max(2,Math.round(F/3.2));for(let he=0;he<=oe;he+=1){const z=R.x0+F*he/oe;L.add(ot(.32,te+.4,.52,s.steel,z,R.baseY+te*.5,R.zWall-.14)),he%2===1&&ut(R.seed+he)>.3&&L.add(sa(.18,.18,te,he%3===0?s.copper:s.pipe,z+.34,R.baseY+te*.5,R.zWall+.08,8))}for(let he=0;he<R.floors;he+=1){const z=R.baseY+he*W,ie=Math.max(2,Math.floor(F/1.9)),le=F/ie,ve=.72+he%2*.22,de=R.zWall+ve*.5;L.add(ot(F+.1,.14,ve,s.dark,V,z,de)),L.add(ot(F+.1,.06,.06,s.steel,V,z+.92,R.zWall+ve-.04)),L.add(ot(F+.1,.04,.04,s.steel,V,z+.48,R.zWall+ve-.04));for(let Ae=0;Ae<=ie;Ae+=1){const Xe=R.x0+Ae*le;L.add(ot(.06,.96,.06,s.steel,Xe,z+.48,R.zWall+ve-.04))}if(he===0||he===2){const Ae=ot(F+.25,.08,.92,s.awning,V,z+W-.18,R.zWall+.34);Ae.rotation.x=.16,L.add(Ae)}for(let Ae=0;Ae<ie;Ae+=1){const Xe=R.seed*17+he*31+Ae*13,Pe=R.x0+(Ae+.5)*le,Je=m[Math.floor(ut(Xe)*m.length)],at=ut(Xe+1)*.28;L.add(ot(le-.12,W-.26,.42+at,Je,Pe,z+W*.5,R.zWall-.15+at*.3));const It=ut(Xe+2)>.35?x[Math.floor(ut(Xe+3)*x.length)]:s.glowDim;ut(Xe+4)>.52&&(L.add(ot(.58,1.68,.06,s.dark,Pe-le*.18,z+.92,R.zWall+at*.4+.09)),L.add(ot(.36,.62,.04,It,Pe-le*.18,z+1.38,R.zWall+at*.4+.13)));const vn=Math.min(le*.5,.92);L.add(ot(vn,.62,.05,s.dark,Pe+le*.16,z+1.56,R.zWall+at*.4+.09)),L.add(ot(vn-.12,.42,.04,It,Pe+le*.16,z+1.56,R.zWall+at*.4+.13)),ut(Xe+5)>.48&&L.add(ot(.46,.32,.32,s.slate,Pe+le*.26,z+.72,R.zWall+at*.4+.22)),he<3&&ut(Xe+6)>.38&&h(L,Pe+(ut(Xe+7)-.5)*le*.55,z+.07,R.zWall+ve-.24,.92+ut(Xe+8)*.14,Xe)}if(he<=2&&Ch(L,new B(R.x0+.3,z+2.15,R.zWall+ve-.12),new B(R.x1-.3,z+2.02,R.zWall+ve-.12),.32,s.steel,.015,6,f,R.seed+he*9),he===R.floors-1){const Ae=R.room==="sec_hall"||R.room==="control"?s.glowRed:s.glowAmber,Xe=sa(.11,.11,.24,Ae,R.x1-.45,z+1.35,R.zWall+ve-.1,6);Xe.userData.noMerge=!0,L.add(Xe),o.push(Xe)}}if(R.sign){const he=R.sign,z=R.x0+F*he.xFrac,ie=R.baseY+he.tier*W+1.5,le=new we(new vt(2.35,.82,.14),d(he.label,he.bg,he.fg,he.acc));le.position.set(z,ie,R.zWall+1.05),le.userData.noMerge=!0,L.add(le),L.add(ot(.08,.08,.9,s.steel,z-.9,ie+.32,R.zWall+.52)),L.add(ot(.08,.08,.9,s.steel,z+.9,ie+.32,R.zWall+.52))}}const p=[{room:"granny",x0:2.02,x1:9.6,zWall:-3.2,sign:{label:"SOUP·0",bg:"#301d0e",fg:"#fde047",acc:"#f59e0b"},seed:101},{room:"buck",x0:10.02,x1:19.2,zWall:-3.8,sign:{label:"MKT·04",bg:"#261e14",fg:"#fdba74",acc:"#f97316"},seed:113},{room:"caisson",x0:19.62,x1:27.6,zWall:-3,sign:{label:"YRD·02",bg:"#1e242c",fg:"#fde047",acc:"#eab308"},seed:127},{room:"pump_bay",x0:28.02,x1:34.8,zWall:-3.6,sign:{label:"PUMP-E",bg:"#18242b",fg:"#7dd3fc",acc:"#06b6d4"},seed:139}];for(const R of p){const L=i[R.room];if(!L)continue;const F=R.x1-R.x0,V=(R.x0+R.x1)/2,W=xt[R.room].floorY+3.2;L.add(ot(F-.1,.16,.72,s.dark,V,W,R.zWall+.18)),L.add(ot(F-.1,.06,.06,s.steel,V,W+.9,R.zWall+.48)),L.add(ot(F-.1,.04,.04,s.steel,V,W+.46,R.zWall+.48));const te=Math.max(3,Math.round(F/1.8));for(let z=0;z<=te;z+=1){const ie=R.x0+.15+(F-.3)*z/te;L.add(ot(.06,.92,.06,s.steel,ie,W+.46,R.zWall+.48))}const oe=Math.max(2,Math.floor(F/2.6));for(let z=0;z<oe;z+=1){const ie=R.x0+(z+.5)*(F/oe),le=Math.min(2.1,F/oe-.25),ve=m[(R.seed+z)%m.length];L.add(ot(le,1.55,.46,ve,ie,W+.85,R.zWall-.1));const de=ut(R.seed+z*5)>.3?x[(R.seed+z)%x.length]:s.glowDim;L.add(ot(le*.46,.42,.04,de,ie,W+1.05,R.zWall+.16)),ut(R.seed+z*11)>.32&&h(L,ie+(z%2===0?.38:-.38),W+.08,R.zWall+.32,.9,R.seed+z)}const he=new we(new vt(2.15,.72,.12),d(R.sign.label,R.sign.bg,R.sign.fg,R.sign.acc));he.position.set(V+F*.14,W+1.18,R.zWall+.72),he.userData.noMerge=!0,L.add(he),L.add(ot(.06,.06,.55,s.steel,he.position.x-.8,he.position.y+.24,R.zWall+.42)),L.add(ot(.06,.06,.55,s.steel,he.position.x+.8,he.position.y+.24,R.zWall+.42))}const S=[{room:"granny",cables:4,laundry:!0,bulbGlow:s.glowAmber},{room:"buck",cables:5,laundry:!0,bulbGlow:s.glowOrange},{room:"tenement",cables:4,laundry:!0,bulbGlow:s.glowAmber},{room:"caisson",cables:4,laundry:!1,bulbGlow:s.glowAmber},{room:"pump_bay",cables:3,laundry:!1,bulbGlow:s.glowOrange},{room:"filter",cables:3,laundry:!0,bulbGlow:s.glowCyan},{room:"cistern",cables:3,laundry:!1,bulbGlow:s.glowGreen},{room:"lift",cables:4,laundry:!1,bulbGlow:s.glowAmber}];for(let R=0;R<S.length;R+=1){const L=S[R],F=xt[L.room],V=t[L.room];for(let W=0;W<L.cables;W+=1){const te=R*53+W*17,oe=F.z0+.4+ut(te)*Math.min(2.2,(F.z1-F.z0)*.45),he=F.z0+.35+ut(te+1)*Math.min(2.6,(F.z1-F.z0)*.55),z=F.floorY+3.7+W*.34+ut(te+2)*.22,ie=F.floorY+3.65+W*.3+ut(te+3)*.25;if(Ch(V,new B(F.x0+.08,z,oe),new B(F.x1-.08,ie,he),.2+ut(te+4)*.16,W===0?s.pipe:s.dark,W===0?.028:.018,6,L.laundry&&W===1?f:void 0,te),L.bulbGlow&&W===2)for(let ve=0;ve<3;ve+=1){const de=(ve+1)/4,Ae=F.x0+(F.x1-F.x0)*de,Xe=oe+(he-oe)*de,Pe=.2+ut(te+4)*.16,Je=z+(ie-z)*de-4*Pe*de*(1-de);V.add(sa(.018,.018,.16,s.dark,Ae,Je-.08,Xe,4)),V.add(sa(.09,.07,.13,L.bulbGlow,Ae,Je-.2,Xe,6))}}}const A=["filter","cistern","culvert","medbay","valves"];for(let R=0;R<A.length;R+=1){const L=A[R],F=xt[L],V=t[L],W=F.x1-F.x0,te=(F.x0+F.x1)/2;for(const oe of[F.floorY-3.6,F.floorY-7.4]){V.add(ot(W+.4,.26,1.4,s.dark,te,oe,F.z1+.35)),V.add(ot(W+.4,.08,.08,s.steel,te,oe+.85,F.z1+.98));for(const z of[F.x0+.35,F.x1-.35])V.add(ot(.32,4.2,.32,s.steel,z,oe-2.1,F.z1+.45));const he=Math.max(2,Math.floor(W/2.2));for(let z=0;z<he;z+=1){const ie=F.x0+(z+.5)*(W/he),le=ut(R*31+z*7+oe)>.42?s.glowAmber:s.glowCyan;V.add(ot(.9,.34,.08,le,ie,oe+1.3,F.z1+.08))}V.add(sa(.22,.22,12,s.pipe,te+(R%2===0?-1.4:1.4),F.floorY-6.4,F.z1+.32,8))}}const E=[{room:"granny",x:2.48,z:-2.65,seed:201},{room:"granny",x:6.25,z:-2.75,seed:202},{room:"granny",x:7.05,z:-2.85,seed:203},{room:"granny",x:9.15,z:2.45,seed:204},{room:"buck",x:11.45,z:-3.28,seed:211},{room:"buck",x:12.35,z:-3.32,seed:212},{room:"buck",x:17.65,z:-3.28,seed:213},{room:"buck",x:18.45,z:-3.18,seed:214},{room:"buck",x:18,z:2.25,seed:215},{room:"buck",x:11.1,z:2.35,seed:216},{room:"tenement",x:11.1,z:-6.92,scale:.94,seed:221},{room:"tenement",x:16.6,z:-6.92,scale:.94,seed:222},{room:"filter",x:2.75,z:7.22,seed:231},{room:"filter",x:7.55,z:7.24,seed:232},{room:"cistern",x:12.6,z:9.24,seed:241},{room:"culvert",x:26.85,z:7.56,seed:242}];for(const R of E){const L=xt[R.room];h(t[R.room],R.x,L.floorY,R.z,R.scale??.96,R.seed,0,!0)}const T=new yt,y=44,g=new B(19.2,4,.2),b=new we(new Ot(y,y,82,28,1,!0),new $e({color:923172,side:Tn}));b.position.copy(g),T.add(b);const U=new $e({color:1713722,side:on});for(const R of[-12,-6.5,-1,4.5,10,15.5,21,26.5]){const L=new we(new Wa(y-.35,.5,6,28),U);L.rotation.x=Math.PI/2,L.position.set(g.x,R,g.z),T.add(L)}const P=new $e({color:16096779,transparent:!0,opacity:.72}),I=new $e({color:15357964,transparent:!0,opacity:.62}),H=new $e({color:3718648,transparent:!0,opacity:.56}),D=new $e({color:3359061,transparent:!0,opacity:.52}),G=new $e({color:1450291}),K=new $e({color:2241098});for(let R=0;R<32;R+=1){const L=R/32*Math.PI*2,F=g.x+Math.cos(L)*(y-.8),V=g.z+Math.sin(L)*(y-.8),W=ot(2.2,78,2.2,U,F,6,V);W.rotation.y=-L,T.add(W);for(let te=0;te<12;te+=1){const oe=R*29+te*17,he=-11+te*3.1+(ut(oe+1)-.5)*.4;if(ut(oe+5)>.34){const ve=ot(6.4,2.65,1.8,te%2===0?G:K,g.x+Math.cos(L)*(y-1.8),he,g.z+Math.sin(L)*(y-1.8));ve.rotation.y=-L+Math.PI/2,T.add(ve)}if(ut(oe)<.14)continue;const z=ut(oe+2),ie=z>.6?P:z>.35?I:z>.16?H:D,le=new we(new Jt(2.6+ut(oe+3)*2.4,.42+ut(oe+4)*.32),ie);le.position.set(g.x+Math.cos(L)*(y-2.8),he,g.z+Math.sin(L)*(y-2.8)),le.lookAt(g.x,he,g.z),T.add(le)}if(R===5||R===13||R===22){const te=ot(1.2,1.8,.9,s.glowAmber,g.x+Math.cos(L)*(y-3.2),2,g.z+Math.sin(L)*(y-3.2));te.rotation.y=-L,te.userData.noMerge=!0,T.add(te),l.push({mesh:te,minY:-10,maxY:22,speed:1.6+R%3*.6,phase:R*1.3})}}return e.parent?.add(T),r(T),{crowdItems:a,pulseBeacons:o,liftCars:l,update(R){for(let L=0;L<a.length;L+=1){const F=a[L];F.mesh.position.y=F.baseY+Math.sin(R*F.speed+F.phase)*.024,F.mesh.rotation.z=F.baseRotZ+Math.sin(R*F.speed*.7+F.phase)*.028}for(let L=0;L<o.length;L+=1){const F=o[L],V=Math.sin(R*2.8+L*1.9)>-.2;F.scale.setScalar(V?1:.72)}for(let L=0;L<l.length;L+=1){const F=l[L],V=(Math.sin(R*F.speed*.08+F.phase)+1)*.5;F.mesh.position.y=F.minY+(F.maxY-F.minY)*V}}}}function nM(n){const e=[],t=Number(n.flags.act1_valves_found??0),i=!!n.flags.act1_valves_sold,s=n.flags.act1_claire,r=!!n.flags.act1_console_done;return(n.flags.act1_stage??"morning")==="complete"?e.push({id:"obj_main",title:"Floor 0 Complete · Lift F14",detail:"Cleared the Sump and ascended past Rust Bottom.",done:!0}):r?e.push({id:"obj_main",title:"Ride Lift F14 Upward",detail:"Head north from Pump Bay to Lift F14 & speak with Checker",done:!1}):s==="persuaded"||s==="defeated"?e.push({id:"obj_main",title:"Main Pressure Console",detail:"Use the Pressure Console in Control Chamber (east wing)",done:!1}):e.push({id:"obj_main",title:"Reach Control Chamber",detail:"Push east past Buck’s, Caisson, & Pump Bay to confront Inspector Claire",done:!1}),e.push({id:"obj_valves",title:`Salvage Copper Valves (${Math.min(2,t)}/2)`,detail:i?"Sold valves to Buck (+70¤)":t>=2?"Sell both copper valves to Buck in Buck’s Corner":"Find valves in Pipe Seam & Valve Floor (or Cistern)",done:i}),e.push({id:"obj_granny",title:"Granny Tang's Soup Stall",detail:n.flags.act1_has_noodle_bowl?"Bought hot noodles from Granny Tang":"Open Bunkhouse door east & speak with Granny Tang",done:!!n.flags.act1_has_noodle_bowl}),e.push({id:"obj_dignity",title:"Three Credits of Dignity",detail:n.flags.q_dignity==="paid"?"Paid off the F14 Scrapper levy (-20¤)":n.flags.q_dignity==="fought"?"Drove the F14 Scrapper out of Granny’s":"Confront or pay off the F14 Scrapper in Granny’s room",done:!!n.flags.q_dignity}),e.push({id:"obj_stash",title:"Locked Utility Stash",detail:n.lootedIds.includes("p3d_util_crate")?"Looted +65¤ & Salvaged Rivet Gun":n.flags.act1_cutter_hint?"Use chalk code 4-1-9 on the Utility Stash door":"Ask Old Valve-Cutter in Pipe Seam for the chalk code",done:n.lootedIds.includes("p3d_util_crate")}),e.push({id:"obj_sec",title:"Security Override",detail:n.flags.p3d_sec_hacked?"Weakened Pump Bay trooper & unlocked Lift back-stair":"Hack the Security Terminal north of Caisson Staging",done:!!n.flags.p3d_sec_hacked}),e.push({id:"obj_builder",title:"Dry Culvert Inscription",detail:n.readLogs?.includes("log_builder_scratches")?"Decoded carved bolt override for Control Flank Hatch":"Inspect the carved foundation wall south of Caisson",done:!!n.readLogs?.includes("log_builder_scratches")}),e}function _a(n,e){const t=n.perks.includes("scavenger")?1.3:1,i=Math.round(e*t);return n.money=Math.max(0,n.money+i),Xt(n),i}function Ju(n,e){return n.money<e?!1:(n.money-=e,Xt(n),!0)}function Ui(n,e){n.xp+=Math.max(0,Math.round(e));let t=!1;for(;n.xp>=gc(n.level);)n.xp-=gc(n.level),n.level+=1,t=!0;const i=pi(n);n.player.maxHp=i.maxHp,t?n.player.hp=i.maxHp:n.player.hp=Math.min(n.player.hp,i.maxHp),Xt(n);const s=Object.keys(Os).filter(a=>!n.perks.includes(a)),r=n.perks.length<n.level-1&&s.length>0;return{leveledUp:t,pendingPerk:r}}function Wo(n,e){return e==="med_stim"?(n.stims+=1,Xt(n),!0):ul[e]?(n.ownedItems.includes(e)||n.ownedItems.push(e),n.inventory.includes(e)||n.inventory.push(e),Xt(n),!0):!1}function iM(n,e){const t=ul[e];if(!t||!n.ownedItems.includes(e))return!1;if(t.slot==="weapon")n.equippedWeapon=e;else if(t.slot==="armor")n.equippedArmor=e;else return!1;const i=pi(n);return n.player.maxHp=i.maxHp,n.player.hp=Math.min(n.player.hp,i.maxHp),Xt(n),!0}function If(n,e){const t=pi(n);n.player.maxHp=t.maxHp;const i=Math.min(t.maxHp,n.player.hp);return n.player.hp=Math.min(t.maxHp,i+e),Xt(n),n.player.hp-i}function Nf(n){if(n.stims<=0)return null;const e=pi(n);return n.player.hp>=e.maxHp?0:(n.stims-=1,If(n,25))}function sM(n,e){if(n.perks.includes(e))return!1;n.perks.push(e);const t=pi(n);return n.player.maxHp=t.maxHp,e==="street_tough"&&(n.player.hp=Math.min(t.maxHp,n.player.hp+15)),Xt(n),!0}function rM(n,e){const t=Lp[e];return t?(n.readLogs||(n.readLogs=[]),n.readLogs.includes(e)||(n.readLogs.push(e),Xt(n)),t):null}function aM(n){return Array.from(n).sort().join(",")}function Uf(n){const e=n.flags.p3d_visited;if(typeof e!="string"||!e.trim())return["bunk"];const t=e.split(",").map(i=>i.trim()).filter(Boolean);return t.includes("bunk")?t:["bunk",...t]}function Ff(n){const e=n.flags.p3d_doors;if(typeof e!="string"||!e.trim())return{};const t={};for(const i of e.split(",")){const[s,r]=i.split(":");s&&(r==="open"||r==="closed"||r==="locked")&&(t[s]=r)}return t}function oM(n){return Object.entries(n).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>`${e}:${t}`).join(",")}const Ra=6,Ca=5,nl=1.06,il={act1_extorter:{id:"act1_extorter",label:"F14 SCRAPPER",archetype:"scrapper",spritePath:"./art/sprites/act1_extorter.webp",room:"granny",originX:3.1,originZ:-1.5,enemyCell:{x:4,y:1},heroDefaultCell:{x:1,y:2},camFocus:{x:5.8,z:-.2,zoom:1.06},cover:[[0,0,"cover_full"],[1,0,"cover_full"],[2,0,"cover_full"],[2,3,"cover_half"],[3,3,"cover_half"]],defeatedFlag:"q_dignity",defeatedValue:"fought"},cis_drone:{id:"cis_drone",label:"SEC-DRONE",archetype:"drone",spritePath:"./art/drone.png",room:"cistern",originX:11.4,originZ:4,enemyCell:{x:4,y:1},heroDefaultCell:{x:0,y:1},camFocus:{x:14.6,z:5.4,zoom:1.05},cover:[[2,2,"cover_half"],[3,2,"cover_half"],[2,3,"cover_half"]],defeatedFlag:"p3d_cis_drone",defeatedValue:"defeated"},tun_striker:{id:"tun_striker",label:"BUREAU SCOUT",archetype:"striker",spritePath:"./art/sprites/enemy_striker.webp",room:"culvert",originX:20.6,originZ:3.9,enemyCell:{x:4,y:2},heroDefaultCell:{x:1,y:1},camFocus:{x:23.6,z:5.4,zoom:1.06},cover:[[2,3,"cover_half"],[3,3,"cover_half"],[1,2,"cover_half"]],defeatedFlag:"p3d_tun_striker",defeatedValue:"defeated"},dep_enforcer:{id:"dep_enforcer",label:"BUREAU TROOPER",archetype:"enforcer",spritePath:"./art/sprites/enemy_enforcer.webp",room:"pump_bay",originX:28.8,originZ:-1.8,enemyCell:{x:4,y:2},heroDefaultCell:{x:0,y:2},camFocus:{x:31.4,z:-.2,zoom:1.04},cover:[[1,0,"cover_full"],[3,2,"cover_full"],[2,1,"cover_half"]],defeatedFlag:"p3d_dep_enforcer",defeatedValue:"defeated",hpPenaltyFlag:"p3d_sec_hacked",hpPenalty:14},act1_claire:{id:"act1_claire",label:"INSPECTOR CLAIRE",archetype:"claire",spritePath:"./art/sprites/act1_claire.webp",room:"control",originX:35.7,originZ:-1.6,enemyCell:{x:3,y:1},heroDefaultCell:{x:0,y:2},camFocus:{x:37.9,z:.1,zoom:1.08},cover:[[4,0,"cover_full"],[4,1,"cover_full"],[4,2,"cover_full"],[1,2,"cover_half"]],defeatedFlag:"act1_claire",defeatedValue:"defeated"}};function qs(n,e,t){if(e<0||t<0||e>=Ra||t>=Ca)return"wall";for(const[i,s,r]of n.cover)if(i===e&&s===t)return r;return"floor"}function Wn(n,e,t){return{x:n.originX+e*nl,z:n.originZ+t*nl}}function lM(n,e,t){const i=Math.max(0,Math.min(Ra-1,Math.round((e-n.originX)/nl))),s=Math.max(0,Math.min(Ca-1,Math.round((t-n.originZ)/nl)));if(qs(n,i,s)==="floor")return{x:i,y:s};let r=n.heroDefaultCell,a=1/0;for(let o=0;o<Ca;o+=1)for(let l=0;l<Ra;l+=1){if(qs(n,l,o)!=="floor")continue;const c=Wn(n,l,o),u=Math.hypot(c.x-e,c.z-t);u<a&&(a=u,r={x:l,y:o})}return r}function cM(n,e,t,i){const s=il[e]??il.act1_extorter,r=pi(n),a=lM(s,t,i),o=Wn(s,a.x,a.y),l=Dp(n,o.x,o.z);l.x=a.x,l.y=a.y,l.facing={x:1,y:0};const c=Wn(s,s.enemyCell.x,s.enemyCell.y),u=Ip({id:s.id,archetype:s.archetype,group:s.room,x:s.enemyCell.x,y:s.enemyCell.y},c.x,c.z);s.hpPenaltyFlag&&n.flags[s.hpPenaltyFlag]&&s.hpPenalty&&(u.hp=Math.max(12,u.hp-s.hpPenalty)),u.facing={x:-1,y:0};const d={active:!0,encounter:s,turn:"player",hero:l,enemy:u,selectedSkill:"fire",reachable:new Map,preview:null,round:1,flankMult:r.flankMultiplier,enemyBusy:!1};return is(d),d}function is(n){const e=(i,s)=>qs(n.encounter,i,s),t=(i,s)=>e(i,s)!=="floor"?!0:i===n.enemy.x&&s===n.enemy.y&&n.enemy.hp>0;n.reachable=n.turn==="player"&&n.hero.ap>0?Np({x:n.hero.x,y:n.hero.y},n.hero.moveRange,(i,s)=>i===n.hero.x&&s===n.hero.y?!1:t(i,s)):new Map,n.preview=uM(n)}function uM(n){if(n.enemy.hp<=0)return null;const e=(t,i)=>qs(n.encounter,t,i);if(n.selectedSkill==="emp"){const t=ua(n.hero,n.enemy,e,n.flankMult,!0);return{...t,damage:Math.max(8,Math.round(t.damage*.9))}}if(n.selectedSkill==="overcharge"){const t=ua(n.hero,n.enemy,e,n.flankMult,!1);return{...t,damage:Math.max(1,Math.round(t.damage*1.45))}}if(n.selectedSkill==="disruptor"){const t=ua(n.hero,n.enemy,e,n.flankMult,!1);return{...t,damage:Math.max(1,Math.round(t.damage*.75))}}return n.selectedSkill==="stim"?null:ua(n.hero,n.enemy,e,n.flankMult,!1)}function dM(n){for(const e of Object.keys(n.cooldowns)){const t=e,i=(n.cooldowns[t]??0)-1;i<=0?delete n.cooldowns[t]:n.cooldowns[t]=i}}function hM(n){const e=(i,s)=>qs(n.encounter,i,s),t=(i,s)=>e(i,s)!=="floor"?!0:i===n.hero.x&&s===n.hero.y&&n.hero.hp>0;return Up(n.enemy,[n.hero],t,e)}function fM(n){const e=(t,i)=>qs(n.encounter,t,i);return ua(n.enemy,n.hero,e,1.25,!1)}const pl=document.getElementById("scene-canvas"),Ph=document.getElementById("fps-readout"),Qu=document.getElementById("room-title"),pM=document.getElementById("hud-vitals"),Lh=document.getElementById("hp-fill"),mM=document.getElementById("hp-text"),gM=document.getElementById("money-text"),_M=document.getElementById("lvl-text"),cu=document.getElementById("btn-sfx"),xM=document.getElementById("btn-menu"),vM=document.getElementById("menu-dot"),Of=document.getElementById("float-layer"),rc=document.getElementById("fx-flash"),ac=document.getElementById("toast"),zf=document.getElementById("dlg-card"),Qn=document.getElementById("dlg-port"),MM=document.getElementById("dlg-speaker"),SM=document.getElementById("dlg-line"),Dh=document.getElementById("dlg-actions"),Ih=document.getElementById("combat-bar"),Nh=document.getElementById("combat-turn"),Uh=document.getElementById("combat-ap"),ds=document.getElementById("combat-preview"),uu=document.getElementById("btn-c-fire"),Xo=document.getElementById("btn-c-emp"),du=document.getElementById("btn-c-ow"),hu=document.getElementById("btn-c-stim"),Bf=document.getElementById("btn-c-end"),sl=document.getElementById("sheet-backdrop"),Jn=document.getElementById("sheet-body"),yM=document.getElementById("btn-sheet-close"),kf=Array.from(document.querySelectorAll(".tab-btn[data-tab]"));let oc=null;function He(n){ac.textContent=n,ac.classList.add("show"),oc!==null&&window.clearTimeout(oc),oc=window.setTimeout(()=>ac.classList.remove("show"),2600)}let Yo=0;function Ms(n,e,t,i){const s=Yo+=1,r=`./art/portraits/${e}.webp`;Qn.style.visibility="hidden",Qn.onload=()=>{s===Yo&&(Qn.style.visibility="visible")},Qn.onerror=()=>{s===Yo&&(Qn.style.visibility="hidden")},Qn.removeAttribute("src"),Qn.src=r,Qn.complete&&Qn.naturalWidth>0&&(Qn.style.visibility="visible"),MM.textContent=n,SM.textContent=t,Dh.innerHTML="";for(const a of i){const o=document.createElement("button");o.className=`dlg-btn${a.accent?` ${a.accent}`:""}`,o.textContent=a.label,o.addEventListener("click",l=>{l.stopPropagation(),gi(),Tt(),a.onClick()}),Dh.appendChild(o)}zf.classList.add("open")}function nt(){Yo+=1,Qn.removeAttribute("src"),Qn.style.visibility="hidden",zf.classList.remove("open")}const xa=(()=>{const n=Math.min(window.devicePixelRatio||1,1.5),e=[n];return n>1.25&&e.push(1.25),e[e.length-1]>1&&e.push(1),e})();let vr=0;const Ht=new v1({canvas:pl,antialias:!1,powerPreference:"high-performance"});Ht.setPixelRatio(xa[vr]);Ht.setSize(window.innerWidth,window.innerHeight);Ht.shadowMap.enabled=!0;Ht.shadowMap.type=ma;Ht.shadowMap.autoUpdate=!1;Ht.toneMapping=Cu;Ht.toneMappingExposure=1.48;let qi=!0,fu=0;const bs=new Xm;bs.background=new je(988964);const bM=new Bu(988964,.015);bs.fog=bM;const Fh=9.2,_t=new Xu(-5,5,5,-5,.5,120),EM=new B(-8.4,9.2,10.6),ju={iso:{offset:new B(-8.4,9.2,10.6)}},$s=new B(-.1,0,.05);_t.position.copy($s).add(EM);const Nt=new S1(_t,pl);Nt.target.set($s.x+.85,1.2,$s.z-.35);Nt.enableDamping=!0;Nt.dampingFactor=.09;Nt.enablePan=!0;Nt.maxPolarAngle=Math.PI*.46;Nt.minPolarAngle=Math.PI*.14;Nt.minZoom=.5;Nt.maxZoom=2.1;Nt.update();let fs=null,ed=0;Nt.addEventListener("start",()=>{fs=null,ed=performance.now()+500});Nt.addEventListener("change",()=>{ed=performance.now()+450});function Hf(){const n=window.innerWidth/Math.max(1,window.innerHeight),e=n<.7?Fh/Math.max(.58,n*1.18):Fh;_t.left=-e*n/2,_t.right=e*n/2,_t.top=e/2,_t.bottom=-e/2,_t.updateProjectionMatrix()}Hf();const lc=O1(1,1),Oh=z1(1,1),rl=B1(),wM=Xa(4608350,.28,!1),TM=Xa(5397608,.34,!1),AM=Xa(9319206,.35,!1),Gf=Xa(10116146,.28,!1),Ei=Xa(6581880,.18,!1),RM=k1(1,1,!1),CM=H1(),PM=G1(),LM=V1(),DM=Y1(),IM=W1(),Vf=X1(),NM=new dl({map:lc.map,bumpMap:lc.bumpMap,bumpScale:.035,roughnessMap:lc.roughnessMap,roughness:.9,metalness:.08,vertexColors:!0}),UM=new dl({map:Oh.map,bumpMap:Oh.bumpMap,bumpScale:.045,roughness:.89,metalness:.08,vertexColors:!0}),FM=new dl({map:rl.map,bumpMap:rl.bumpMap,bumpScale:.065,roughness:.66,metalness:.54}),OM=new dl({map:rl.map,bumpMap:rl.bumpMap,bumpScale:.065,color:10259322,roughness:.68,metalness:.62}),zM=new Bt({vertexColors:!0}),We=new Bt({map:wM.map,color:13687010}),Zs=new Bt({map:TM.map,color:14081251}),Pa=new Bt({map:Gf.map,color:15716276}),Wf=new Bt({map:RM.map}),Ur=new Bt({map:CM}),Xf=new Bt({map:PM}),Wr=new Bt({map:Ei.map,color:9532247}),td=new Bt({map:Ei.map,color:7823942}),nd=new Bt({map:Ei.map,color:15250741}),Yf=new Bt({map:AM.map}),qf=new Bt({map:DM}),id=new Bt({map:LM}),$f=new Bt({color:2282478,emissive:947344,emissiveIntensity:.72,transparent:!0,opacity:.74}),BM=new $e({vertexColors:!0}),Nn=new $e({visible:!1}),Kf=new $e({map:IM,transparent:!0,depthWrite:!1,opacity:.8}),kM=new $e({color:4906624}),HM=new $e({color:16498468}),GM=new $e({color:16478597}),Zf=n=>n==="open"?kM:n==="locked"?GM:HM;function sd(n,e,t){const i=n.getAttribute("uv");if(!i)return n;for(let s=0;s<i.count;s+=1)i.setXY(s,i.getX(s)*e,i.getY(s)*t);return i.needsUpdate=!0,n}function Ya(n,e){const t=n.getAttribute("position"),i=new je(e),s=new Float32Array(t.count*3);for(let r=0;r<t.count;r+=1)s[r*3]=i.r,s[r*3+1]=i.g,s[r*3+2]=i.b;return n.setAttribute("color",new Ni(s,3)),n}function Ne(n,e,t,i,s,r,a,o=!1,l=!0){const c=new we(new vt(n,e,t),i);return c.position.set(s,r,a),c.castShadow=o,c.receiveShadow=l,c}function pr(n,e,t,i,s,r,a,o,l,c){const u=new vt(n,e,t);sd(u,l,c),Ya(u,i);const d=new we(u,UM);return d.position.set(s,r,a),d.castShadow=o,d.receiveShadow=!0,d}function Fr(n){n.updateMatrixWorld(!0);const e=n.matrixWorld.clone().invert(),t=new Map,i=new Rt,s=r=>{if(r!==n&&r.userData.noMerge)return;if(r instanceof we&&!Array.isArray(r.material)&&r.material!==Nn){const o=r.material,l=`${o.uuid}|${r.castShadow?1:0}|${r.receiveShadow?1:0}`;let c=t.get(l);c||(c={mat:o,cast:r.castShadow,recv:r.receiveShadow,geoms:[],sources:[]},t.set(l,c));const u=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();i.multiplyMatrices(e,r.matrixWorld),u.applyMatrix4(i),u.getAttribute("normal")||u.computeVertexNormals();const d=u.getAttribute("position").count;u.getAttribute("uv")||u.setAttribute("uv",new Ni(new Float32Array(d*2),2));const h="vertexColors"in o&&!!o.vertexColors;h&&!u.getAttribute("color")?Ya(u,16777215):!h&&u.getAttribute("color")&&u.deleteAttribute("color");for(const _ of Object.keys(u.attributes))_!=="position"&&_!=="normal"&&_!=="uv"&&!(h&&_==="color")&&u.deleteAttribute(_);c.geoms.push(u),c.sources.push(r);return}const a=[...r.children];for(const o of a)s(o)};s(n);for(const r of t.values()){if(r.sources.length<=1){for(const l of r.geoms)l.dispose();continue}const a=N1(r.geoms,!1);for(const l of r.geoms)l.dispose();if(!a)continue;const o=new we(a,r.mat);o.castShadow=r.cast,o.receiveShadow=r.recv,n.add(o);for(const l of r.sources)l.parent?.remove(l),l.geometry.dispose()}}const pu=3.15,Jf=.46,mu=.58,bi=2.34,kt=[],Dn=new yt;bs.add(Dn);const ht=Object.fromEntries(Vr.map(n=>[n.id,new yt]));for(const n of Object.values(ht))n.userData.noMerge=!0,Dn.add(n);const nn=new Set(["bunk"]),mi={};for(const n of Bi)mi[n.id]=n.initialState;let k=Fp();for(const n of Uf(k))n in ht&&nn.add(n);const VM=Ff(k);for(const n of Bi){if(n.sealedPreview)continue;const e=VM[n.id];(e==="open"||e==="closed"||e==="locked")&&(mi[n.id]=e)}let wr=!!k.flags.act1_cutter_hint,Tr=k.lootedIds.includes("p3d_bunk_crate"),Ar=k.lootedIds.includes("p3d_util_crate"),Rr="gear",$=null,Ao=0;function Qf(){const n=Object.keys(Os).filter(e=>!k.perks.includes(e));return k.perks.length<k.level-1&&n.length>0}function gn(){const n=pi(k);k.player.maxHp=n.maxHp,k.player.hp=Math.min(n.maxHp,k.player.hp);const e=$?$.hero.hp:k.player.hp,t=Math.max(0,Math.min(100,e/Math.max(1,n.maxHp)*100));Lh.style.width=`${t}%`,Lh.style.background=t<=30?"#f43f5e":t<=60?"#f59e0b":"#22c55e",mM.textContent=`${e}/${n.maxHp}`,gM.textContent=`${k.money}¤`,_M.textContent=`LV${k.level}`,vM.classList.toggle("show",Qf())}function jf(){const n=Gh();cu.textContent=n?"MUTE":"SFX",cu.classList.toggle("muted",n)}jf();gn();function rd(){k.flags.p3d_visited=aM(nn),k.flags.p3d_doors=oM(mi),Xt(k)}function WM(n){let e=n;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}const ml=[];function ep(n,e,t=!0){Ya(n,e);const i=new we(n,zM);return i.receiveShadow=t,i}function Ks(n,e,t,i,s,r,a,o=!0){const l=ep(new vt(n,e,t),i,o);return l.position.set(s,r,a),l}function Js(n,e){return Ya(n,e),new we(n,BM)}function Ro(n,e,t,i,s){return Ks(n,.1,e,2503492,t,i,s,!0)}function it(n){const{axis:e,pos:t,min:i,max:s,tintHex:r,rooms:a,cutouts:o=[],shouldCut:l,decorateUpper:c}=n,u=a.map(I=>xt[I].floorY),d=Math.min(...u),h=Math.max(...u),_=h+pu,x=h+Jf,f=h+bi,m=x-d,p=_-x,S=_-f,A=new yt;A.userData.noMerge=!0;const E=new yt;E.userData.noMerge=!0;const T=[...o].sort((I,H)=>I.center-H.center),y=[];let g=i;for(const I of T)I.center-I.width/2>g&&y.push([g,I.center-I.width/2]),g=I.center+I.width/2;s>g&&y.push([g,s]);const b=.42;for(const[I,H]of y){const D=H-I,G=(I+H)/2,K=Math.max(.4,D*b);e==="x"?(A.add(pr(D,m,tn,r,G,d+m/2,t,!1,K,.24)),A.add(Ro(D+.02,tn+.04,G,x+.05,t)),E.add(pr(D,p,tn,r,G,x+p/2,t,!0,K,1.38))):(A.add(pr(tn,m,D,r,t,d+m/2,G,!1,K,.24)),A.add(Ro(tn+.04,D+.02,t,x+.05,G)),E.add(pr(tn,p,D,r,t,x+p/2,G,!0,K,1.38)))}for(const I of T){const H=Math.max(.4,I.width*b),D=f-d+.06;e==="x"?(E.add(pr(I.width,S,tn,r,I.center,f+S/2,t,!0,H,.42)),E.add(Ne(.12,D,tn+.08,We,I.center-I.width/2,d+D/2-.03,t,!1,!0)),E.add(Ne(.12,D,tn+.08,We,I.center+I.width/2,d+D/2-.03,t,!1,!0)),E.add(Ne(I.width+.24,.14,tn+.12,We,I.center,f+.04,t,!1,!0)),A.add(Ne(I.width,.02,tn+.12,Ur,I.center,h+.01,t,!1,!0))):(E.add(pr(tn,S,I.width,r,t,f+S/2,I.center,!0,H,.42)),E.add(Ne(tn+.08,D,.12,We,t,d+D/2-.03,I.center-I.width/2,!1,!0)),E.add(Ne(tn+.08,D,.12,We,t,d+D/2-.03,I.center+I.width/2,!1,!0)),E.add(Ne(tn+.12,.14,I.width+.24,We,t,f+.04,I.center,!1,!0)),A.add(Ne(tn+.12,.02,I.width,Ur,t,h+.01,I.center,!1,!0)))}const U=s-i+.04,P=(i+s)/2;return e==="x"?E.add(Ro(U,tn+.06,P,_+.05,t)):E.add(Ro(tn+.06,U,t,_+.05,P)),c&&c(E),Dn.add(A),Dn.add(E),ml.push({rooms:a,curb:A,upper:E,allowed:!0,shouldCut:l,curCut:0}),E}function _n(n,e,t=.21,i=.21,s=.21,r=.21){const a=xt[n],o=a.x0-t,l=a.x1+i,c=a.z0-s,u=a.z1+r,d=l-o,h=u-c,_=(o+l)/2,x=(c+u)/2,f=a.floorY,m=Math.max(2,Math.round(d*.65)),p=Math.max(2,Math.round(h*.65)),S=ht[n],A=new Jt(d,h).toNonIndexed();A.rotateX(-Math.PI/2),A.translate(_,f,x),sd(A,m,p),Ya(A,e);const E=new we(A,NM);E.receiveShadow=!0,E.userData={kind:"floor",noMerge:!0},S.add(E),kt.push(E);const T=Math.min(-mu-.5,f-mu-.2),y=f-T;S.add(Ks(d,y,h,1844272,_,T+y/2-.002,x,!0))}_n("bunk",15921387,.42,.21,.42,.21);_n("granny",15262424,.21,.21,.42,.21);_n("util",13226198,.42,.21,.42,.21);_n("pipe",13226198,.21,.21,.42,.21);_n("filter",14213094,.42,.21,.21,.42);_n("tenement",13945794,.21,.21,.42,.21);_n("buck",15130064,.21,.21,.21,.21);_n("cistern",12504520,.21,.21,.21,.42);_n("sec_hall",13291736,.21,.21,.42,.21);_n("caisson",13883615,.21,.21,.21,.21);_n("culvert",12897492,.21,.21,.21,.42);_n("lift",15261648,.21,.42,.42,.21);_n("pump_bay",14274500,.21,.21,.21,.21);_n("medbay",14472664,.21,.21,.21,.42);_n("control",14341592,.21,.42,.42,.21);_n("valves",13946818,.21,.42,.21,.42);function rs(n,e,t,i,s,r,a,o){const l=new vt(e,.02,t);sd(l,a,o);const c=new we(l,Wf);c.position.set(i,xt[n].floorY+s,r),c.receiveShadow=!0,ht[n].add(c)}rs("granny",7.1,1.05,5.8,.01,-.2,5,1);rs("buck",8.6,1.15,14.6,.01,-.2,6,1);rs("caisson",7.2,1,23.6,.01,0,5,1);rs("pump_bay",6.2,.96,31.4,.01,0,4,1);rs("filter",11,.96,3.6,.01,5.5,8,1);rs("cistern",8.5,.85,14.6,.01,4.7,6,1);rs("culvert",7.2,.85,23.6,.01,5.6,5,1);rs("medbay",6,.82,31.4,.01,5.2,4,1);rs("valves",4.6,.8,37.8,.01,4.9,3,1);ht.bunk.add(Ks(.95,.02,1.32,2503492,1.1,.012,0,!0));ht.bunk.add(Ks(1.8,.022,.95,4140580,-1,.013,-.78,!0));const XM=[["filter",-2.35,7.65],["filter",4.25,7.65],["filter",9.45,7.65],["cistern",10.2,9.65],["cistern",19,9.65],["culvert",27.4,8.05],["medbay",34.6,7.65],["valves",40.4,7.25],["bunk",-2.35,-2.55],["pipe",9.45,-6.95],["tenement",19,-8.75],["lift",34.6,-9.55],["control",40.4,-2.55]];for(const[n,e,t]of XM){const i=ht[n],s=xt[n].floorY-mu;i.add(Ks(.92,16,.92,1712687,e,s-8,t,!1)),i.add(Ne(1.12,.34,1.12,We,e,s-.17,t,!1,!1)),i.add(Ne(1.06,.24,1.06,We,e,s-3.6,t,!1,!1)),i.add(Ne(1.06,.24,1.06,We,e,s-7.4,t,!1,!1))}const Yn=(n,e)=>t=>n*-t.x+e*-t.z>.22,_i=(n,e=.22)=>(t,i,s)=>s>=n&&-t.z<-e||s<n&&-t.z>e,ti=(n,e=.22)=>(t,i)=>i<n&&-t.x>e||i>=n&&-t.x<-e,YM=it({axis:"x",pos:-2.61,min:-2.62,max:1.81,tintHex:16777215,rooms:["bunk"],shouldCut:Yn(0,-1),decorateUpper:n=>{const e=new we(new Jt(.78,.48),qf);e.position.set(.32,2.15,-2.33),n.add(Ne(.92,.62,.09,We,.32,2.15,-2.38),e);const t=new we(new Jt(.32,.4),id);t.position.set(-.22,1.56,-2.385),n.add(t);const i=new we(new vt(.68,.72,.36),Nn);i.position.set(-.22,1.56,-2.34),i.userData={kind:"log",logId:"log_tally",noMerge:!0},n.add(i),kt.push(i),n.add(Ne(1.15,.05,.24,We,-1.25,2.16,-2.28));const s=new we(new Ot(.125,.125,3.8,10),Zs);s.rotation.z=Math.PI/2,s.position.set(-.3,2.74,-2.18),n.add(s);for(const r of[-1.6,-.35,1]){const a=new we(new Ot(.175,.175,.08,10),We);a.rotation.z=Math.PI/2,a.position.set(r,2.74,-2.18),n.add(a),n.add(Ne(.09,.26,.22,We,r,2.74,-2.29))}}}),Qs=new yt;Qs.userData.noMerge=!0;Qs.add(Ne(.24,.4,.08,We,.85,2.58,-2.36,!1,!1));Qs.add(Ne(.09,.09,1.18,We,.85,2.64,-1.78,!1,!1));const tp=Ne(.06,.06,.78,We,.85,2.41,-2.06,!1,!1);tp.rotation.x=-.58;Qs.add(tp);const ss=new yt;ss.userData.noMerge=!0;ss.position.set(.85,2.6,-1.24);ss.add(Ne(.028,.44,.028,We,0,-.22,0,!1,!1));ss.add(new we(new Ot(.08,.16,.1,8),We).translateY(-.44));ss.add(Js(new Va(.075,8,8),16707722).translateY(-.56));Qs.add(ss);YM.add(Qs);it({axis:"z",pos:-2.41,min:-2.61,max:3.01,tintHex:16777215,rooms:["bunk"],shouldCut:Yn(-1,0)});it({axis:"z",pos:-2.41,min:3.01,max:7.81,tintHex:16777215,rooms:["filter"],shouldCut:Yn(-1,0)});it({axis:"z",pos:1.81,min:-7.01,max:-3.41,tintHex:12761262,rooms:["util"],shouldCut:Yn(-1,0)});const qM=it({axis:"z",pos:1.81,min:-3.41,max:3.01,tintHex:16777215,rooms:["bunk","granny"],cutouts:[{center:0,width:1.44}],shouldCut:(n,e,t)=>t<3.01?ti(1.81)(n,e):-n.x>.22,decorateUpper:n=>{n.add(Ne(.08,.09,3,We,1.53,bi+.12,.72,!1,!1));const e=new we(new Ot(.11,.11,pu+.4,10),Zs);e.position.set(1.42,pu/2,-2.14),n.add(e)}});it({axis:"x",pos:-7.01,min:1.6,max:4.61,tintHex:12761262,rooms:["util"],shouldCut:Yn(0,-1)});it({axis:"x",pos:-7.01,min:4.61,max:10.02,tintHex:12761262,rooms:["pipe"],shouldCut:Yn(0,-1),decorateUpper:n=>{const e=xt.pipe.floorY,t=new we(new Jt(.36,.44),id);t.position.set(5.65,e+1.62,-6.78),n.add(t);const i=new we(new vt(.72,.78,.36),Nn);i.position.set(5.65,e+1.62,-6.72),i.userData={kind:"log",logId:"log_flush_schedule",noMerge:!0},n.add(i),kt.push(i)}});const $M=it({axis:"z",pos:4.61,min:-7.01,max:-3.41,tintHex:12761262,rooms:["pipe","util"],cutouts:[{center:-5.2,width:1.28}],shouldCut:(n,e,t)=>t<-3.41&&(e<4.61&&-n.x>.22||e>=4.61&&-n.x<-.22&&mi.d_pipe_util==="open")});it({axis:"x",pos:-3.41,min:1.81,max:4.61,tintHex:12761262,rooms:["util","granny"],shouldCut:_i(-3.41)});const np=it({axis:"x",pos:-3.41,min:4.61,max:9.81,tintHex:15130064,rooms:["granny","pipe"],cutouts:[{center:7.2,width:1.46}],shouldCut:_i(-3.41)});it({axis:"x",pos:-8.81,min:9.6,max:19.62,tintHex:12761262,rooms:["tenement"],shouldCut:Yn(0,-1)});it({axis:"x",pos:-7.41,min:19.2,max:28.02,tintHex:12042444,rooms:["sec_hall"],shouldCut:Yn(0,-1)});it({axis:"x",pos:-9.61,min:27.6,max:35.22,tintHex:14207144,rooms:["lift"],shouldCut:Yn(0,-1)});it({axis:"x",pos:-2.61,min:34.8,max:41.02,tintHex:13022392,rooms:["control"],shouldCut:Yn(0,-1)});it({axis:"z",pos:35.01,min:-9.61,max:-3.81,tintHex:14207144,rooms:["lift"],shouldCut:Yn(1,0)});it({axis:"z",pos:40.81,min:-2.61,max:2.81,tintHex:13022392,rooms:["control"],shouldCut:Yn(1,0)});it({axis:"z",pos:40.81,min:2.81,max:7.41,tintHex:12893352,rooms:["valves"],shouldCut:Yn(1,0)});it({axis:"x",pos:3.01,min:-2.41,max:1.81,tintHex:16777215,rooms:["bunk","filter"],shouldCut:_i(3.01)});const KM=it({axis:"x",pos:3.01,min:1.81,max:9.81,tintHex:15262424,rooms:["granny","filter"],cutouts:[{center:5.6,width:2}],shouldCut:_i(3.01)}),ip=it({axis:"x",pos:-4.01,min:9.81,max:19.41,tintHex:14340290,rooms:["tenement","buck"],cutouts:[{center:12.4,width:1.56}],shouldCut:_i(-4.01)}),sp=it({axis:"x",pos:-3.21,min:19.41,max:27.81,tintHex:13160408,rooms:["sec_hall","caisson"],cutouts:[{center:23.6,width:1.8}],shouldCut:_i(-3.21)}),rp=it({axis:"x",pos:-3.81,min:27.81,max:35.01,tintHex:14470064,rooms:["lift","pump_bay"],cutouts:[{center:31.4,width:1.5}],shouldCut:_i(-3.81)}),ZM=it({axis:"x",pos:3.61,min:9.81,max:19.41,tintHex:13160393,rooms:["buck","cistern"],cutouts:[{center:14.6,width:2.1}],shouldCut:_i(3.61)}),JM=it({axis:"x",pos:3.21,min:19.41,max:27.81,tintHex:12897492,rooms:["caisson","culvert"],cutouts:[{center:23.6,width:1.9}],shouldCut:_i(3.21)}),QM=it({axis:"x",pos:3.21,min:27.81,max:35.01,tintHex:13616328,rooms:["pump_bay","medbay"],cutouts:[{center:31.4,width:1.5}],shouldCut:_i(3.21)}),jM=it({axis:"x",pos:2.81,min:35.01,max:40.81,tintHex:13285556,rooms:["control","valves"],cutouts:[{center:37.6,width:1.44}],shouldCut:_i(2.81)}),eS=it({axis:"z",pos:9.81,min:-8.81,max:-3.41,tintHex:12761262,rooms:["pipe","tenement"],cutouts:[{center:-5.5,width:1.4}],shouldCut:ti(9.81)}),tS=it({axis:"z",pos:9.81,min:-4.01,max:3.61,tintHex:15130064,rooms:["granny","buck"],cutouts:[{center:-.2,width:2.6}],shouldCut:ti(9.81)}),nS=it({axis:"z",pos:9.81,min:3.61,max:9.81,tintHex:13160393,rooms:["filter","cistern"],cutouts:[{center:5.7,width:1.5}],shouldCut:ti(9.81)}),iS=it({axis:"z",pos:19.41,min:-8.81,max:-3.21,tintHex:12765394,rooms:["tenement","sec_hall"],cutouts:[{center:-5.7,width:1.42}],shouldCut:ti(19.41)}),sS=it({axis:"z",pos:19.41,min:-3.81,max:3.61,tintHex:14209220,rooms:["buck","caisson"],cutouts:[{center:0,width:2.2}],shouldCut:ti(19.41)}),rS=it({axis:"z",pos:19.41,min:3.61,max:9.81,tintHex:12372164,rooms:["cistern","culvert"],cutouts:[{center:5.8,width:1.5}],shouldCut:ti(19.41)}),aS=it({axis:"z",pos:27.81,min:-9.61,max:-3.21,tintHex:13682360,rooms:["sec_hall","lift"],cutouts:[{center:-5.6,width:1.44}],shouldCut:ti(27.81)}),oS=it({axis:"z",pos:27.81,min:-3.81,max:3.21,tintHex:13682878,rooms:["caisson","pump_bay"],cutouts:[{center:0,width:1.8}],shouldCut:ti(27.81)}),lS=it({axis:"z",pos:27.81,min:3.21,max:8.21,tintHex:13157578,rooms:["culvert","medbay"],cutouts:[{center:5.5,width:1.48}],shouldCut:ti(27.81)}),cS=it({axis:"z",pos:35.01,min:-3.81,max:3.21,tintHex:13285560,rooms:["pump_bay","control"],cutouts:[{center:.1,width:1.54}],shouldCut:ti(35.01)}),uS=it({axis:"z",pos:35.01,min:3.21,max:7.81,tintHex:13353656,rooms:["medbay","valves"],cutouts:[{center:5.1,width:1.46}],shouldCut:ti(35.01)});for(const n of["filter","cistern","culvert","medbay","valves"]){const e=xt[n],t=ht[n],i=e.x1-e.x0+.3,s=(e.x0+e.x1)/2,r=e.z1+.16,a=e.floorY;for(let o=e.x0;o<=e.x1+.05;o+=1.95)t.add(Ne(.06,.98,.06,We,o,a+.49,r,!1,!1));t.add(Ne(i,.065,.065,We,s,a+.96,r,!1,!1)),t.add(Ne(i,.045,.045,We,s,a+.48,r,!1,!1))}const kn={steel:We,copper:Pa,pipe:Zs,wood:Wr,awning:td,crate:nd,dark:new Bt({map:Ei.map,color:3885145}),hazard:Ur,toxic:new $e({color:1096065,transparent:!0,opacity:.78}),cyan:$f,red:Yf,amber:new Bt({map:Ei.map,color:14257707}),brass:new Bt({map:Gf.map,color:15122024}),rust:new Bt({map:Ei.map,color:9065022}),olive:new Bt({map:Ei.map,color:6056792}),teal:new Bt({map:Ei.map,color:3894901}),slate:new Bt({map:Ei.map,color:6451844}),blanket:Xf,cloth:new Bt({map:Ei.map,color:13617594}),vent:qf,glowAmber:new $e({color:16638023}),glowOrange:new $e({color:16347926}),glowCyan:new $e({color:3718648}),glowRed:new $e({color:16478597}),glowGreen:new $e({color:4906624})},La=new Map,gl=new Map;for(const n of j1){const e=ht[n.room],t=kn[n.mat]??We;let i;if(n.shape==="cyl"){const s=new Ot(n.w*.5,n.d*.5,n.h,10);i=new we(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!!n.castShadow,i.receiveShadow=!0}else if(n.shape==="torus"){const s=new Wa(n.w*.5,n.h*.5,6,12);i=new we(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!!n.castShadow,i.receiveShadow=!0}else if(n.shape==="plane"){const s=new Jt(n.w,n.h);i=new we(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!1,i.receiveShadow=!0}else i=Ne(n.w,n.h,n.d,t,n.x,n.y,n.z,!!n.castShadow,!0);if(n.rotX&&(i.rotation.x=n.rotX),n.rotY&&(i.rotation.y=n.rotY),n.rotZ&&(i.rotation.z=n.rotZ),n.inspect&&(i.userData={kind:"inspect",text:n.inspect,noMerge:!0},kt.push(i)),n.pickupId){i.userData={kind:"pickup",pickupId:n.pickupId,noMerge:!0},kt.push(i);const s=new we(new vt(Math.max(.95,n.w+.3),Math.max(1.2,n.h+.3),Math.max(.95,n.d+.3)),Nn);s.position.set(n.x,n.y,n.z),s.userData={kind:"pickup",pickupId:n.pickupId,noMerge:!0},e.add(s),kt.push(s),gl.set(n.pickupId,i)}if(n.crateLoot){i.userData={kind:"extra_crate",crate:n.crateLoot,noMerge:!0},kt.push(i);const s=Ne(n.w+.04,.08,n.d+.04,We,n.x,n.y+n.h/2+.04,n.z,!1,!0);s.userData.noMerge=!0,e.add(s),La.set(n.crateLoot.id,{lid:s,baseRotX:0,open:k.lootedIds.includes(n.crateLoot.id),bump:0});const r=new we(new vt(1.1,1.05,1.1),Nn);r.position.set(n.x,n.y+.15,n.z),r.userData={kind:"extra_crate",crate:n.crateLoot,noMerge:!0},e.add(r),kt.push(r)}e.add(i)}const ap=xt.pipe.floorY+1.05,qa=new we(new Wa(.26,.06,6,12),Pa);qa.position.set(7.2,ap,-6.05);qa.userData={kind:"pickup",pickupId:"valve_1",noMerge:!0};ht.pipe.add(qa);kt.push(qa);const _l=new we(new vt(.95,1.2,.95),Nn);_l.position.set(7.2,ap,-6.05);_l.userData={kind:"pickup",pickupId:"valve_1",noMerge:!0};ht.pipe.add(_l);kt.push(_l);gl.set("valve_1",qa);for(const n of eM){const e=new we(new Jt(.34,.42),id);e.position.set(n.x,n.y,n.z),e.userData.noMerge=!0,ht[n.room].add(e);const t=new we(new vt(.76,.84,.42),Nn);t.position.set(n.x,n.y,n.z+.06),t.userData={kind:"log",logId:n.logId,noMerge:!0},ht[n.room].add(t),kt.push(t)}const Xr=new Map,dS={d_bunk_granny:qM,d_granny_pipe:np,d_pipe_util:$M,d_granny_filter:KM,d_pipe_tenement:eS,d_granny_buck:tS,d_filter_cistern:nS,d_tenement_buck:ip,d_buck_cistern:ZM,d_tenement_sec:iS,d_buck_caisson:sS,d_cistern_culvert:rS,d_sec_caisson:sp,d_caisson_culvert:JM,d_sec_lift:aS,d_caisson_pump:oS,d_culvert_medbay:lS,d_lift_pump:rp,d_pump_medbay:QM,d_pump_control:cS,d_medbay_valves:uS,d_control_valves:jM};for(const n of Bi){const e=mi[n.id],t=Zf(e),i=[],s=dS[n.id],r=[...n.rooms],a=Math.max(...r.map(d=>xt[d].floorY)),o=new yt;o.userData.noMerge=!0,Dn.add(o);const l=new we(new vt(n.axis==="x"?n.width+.18:.68,bi,n.axis==="z"?n.width+.18:.68),Nn);l.position.set(n.x,a+bi/2,n.z),l.userData={kind:"door",doorId:n.id,noMerge:!0},o.add(l),kt.push(l);let c=null;if(s&&n.initialState!=="open"){const d=n.axis==="x"?Ne(.28,.09,.08,t,n.x,a+bi+.04,n.z+.25,!1,!1):Ne(.08,.09,.28,t,n.x-.25,a+bi+.04,n.z,!1,!1);d.userData.noMerge=!0,s.add(d),i.push(d),c=new yt,c.userData.noMerge=!0;const h=n.id==="d_bunk_granny"?FM:OM,_=n.axis==="x"?Ne(n.width+.04,bi-.06,.09,h,0,(bi-.06)/2,0,!0,!0):Ne(.09,bi-.06,n.width+.04,h,0,(bi-.06)/2,0,!0,!0);if(c.add(_),n.initialState==="locked"){const m=n.axis==="x"?Ne(n.width*.72,.12,.15,We,0,1.12,0,!1,!0):Ne(.15,.12,n.width*.72,We,0,1.12,0,!1,!0);c.add(m)}const x=n.axis==="z"?-.22:0,f=n.axis==="x"?.22:0;c.position.set(n.x+x,a+.02,n.z+f),s.add(c)}const u=n.axis==="x"?Ne(n.width*.42,.028,.09,t,n.x,a+.024,n.z,!1,!1):Ne(.09,.028,n.width*.42,t,n.x,a+.024,n.z,!1,!1);u.userData.noMerge=!0,o.add(u),i.push(u),Xr.set(n.id,{spec:n,rooms:r,metaGroup:o,slideGroup:c,ledMeshes:i,slideProgress:e==="open"?1:0,rattleT:0})}function al(){for(const[n,e]of Object.entries(ht))e.visible=nn.has(n);for(const n of ml){const e=n.rooms.some(t=>nn.has(t));n.curb.visible=e,n.allowed=e,n.upper.visible=e&&n.curCut<.96}for(const n of Xr.values())n.metaGroup.visible=n.rooms.some(e=>nn.has(e));qi=!0}function gu(n,e=!0){return nn.has(n)?!1:(nn.add(n),al(),Na(),e&&rd(),!0)}function Bs(n,e,t=!0){mi[n]=e;const i=Xr.get(n);if(!i)return;const s=Zf(e);for(const r of i.ledMeshes)r.material=s;if(e==="open")for(const r of i.rooms)gu(r,!1);t&&rd(),qi=!0}const Pi=new yt;Pi.position.set(-1.1,0,-1.78);for(const n of[-.98,.98])for(const e of[-.46,.46])Pi.add(Ne(.075,2.08,.075,We,n,1.04,e,!0,!0));for(const n of[.36,1.44])Pi.add(Ne(2.04,.09,1,We,0,n,0,!0,!0)),Pi.add(Ne(1.94,.16,.9,Xf,0,n+.12,0,!0,!0)),Pi.add(Ks(.4,.11,.66,13157040,-.7,n+.24,0,!0)),Pi.add(Ks(.64,.06,.88,4140580,.62,n+.22,0,!0));for(const n of[.42,.84])Pi.add(Ne(.04,1.56,.04,We,n,.82,.53,!1,!0));for(let n=.32;n<=1.46;n+=.28)Pi.add(Ne(.42,.035,.035,We,.63,n,.53,!1,!0));const xl=new we(new vt(2.14,2.05,1.1),Nn);xl.position.set(0,1.02,0);xl.userData={kind:"inspect",text:"Iron bunk bolted into Unit 0. Thin blanket, smells of rain & oil.",noMerge:!0};Pi.add(xl);kt.push(xl);ht.bunk.add(Pi);const js=new yt;js.position.set(.32,0,-2);js.add(Ne(.62,.66,.56,Wr,0,.33,0,!0,!0));js.add(Ne(.54,.04,.48,We,0,.67,0,!1,!0));js.add(new we(new Ot(.11,.14,.05,10),We).translateY(.71));js.add(Ne(.04,.36,.04,We,0,.91,0,!1,!0));const op=Js(new Ot(.11,.2,.22,12),16639626);op.position.set(0,1.14,0);js.add(op);ht.bunk.add(js);const ms=new yt;ms.userData.noMerge=!0;{const n=new yt;n.position.set(-1.65,0,.1),n.add(Ne(.76,.46,.92,nd,0,.23,0,!0,!0));for(const t of[-.34,.34])n.add(Ne(.79,.48,.08,We,0,.24,t,!1,!0));n.add(Ne(.03,.08,.84,Ur,.38,.14,0,!1,!1)),n.add(Js(new vt(.24,.11,.14),3462041).translateY(.45)),ms.position.set(-.38,.46,0),ms.add(Ne(.78,.09,.94,We,.38,.045,0,!0,!0)),n.add(ms);const e=new we(new vt(1.12,.92,1.24),Nn);e.position.set(0,.46,0),e.userData={kind:"crate",id:"bunk",noMerge:!0},n.add(e),kt.push(e),ht.bunk.add(n)}const Yr=new yt;Yr.position.set(-1.66,0,1.82);Yr.add(Ne(.46,.07,.72,We,0,.035,0,!1,!0));for(let n=0;n<6;n+=1)Yr.add(Ne(.32,.62,.055,Yf,0,.38,-.26+n*.104,!1,!0));const lp=Js(new vt(.22,.34,.48),16347926);lp.position.set(.08,.34,0);Yr.add(lp);const vl=new we(new vt(.68,.86,.88),Nn);vl.position.set(0,.43,0);vl.userData={kind:"inspect",text:"Rattling oil coil keeps the Sump damp off.",noMerge:!0};Yr.add(vl);kt.push(vl);ht.bunk.add(Yr);ht.bunk.add(new we(new Ot(.19,.15,.32,10),Zs).translateX(1.05).translateY(.16).translateZ(-1.8));const Da=new we(new Va(.032,6,6),new $e({color:9741240}));Da.position.set(1.05,2.5,-1.8);Da.userData.noMerge=!0;ht.bunk.add(Da);const ki=new yt;ki.position.set(4.3,0,-2.35);ki.add(Ne(2.95,.92,.98,Wr,0,.46,0,!0,!0));ki.add(Ne(3.05,.08,1.08,We,0,.95,0,!1,!0));for(const n of[-1.36,1.36])ki.add(Ne(.08,2.58,.08,We,n,1.29,-.32,!1,!0));const cp=Ne(3.2,.09,1.02,td,0,2.62,-.12,!0,!0);cp.rotation.x=.14;ki.add(cp);for(const n of[-1.18,1.18]){const e=Js(new Ot(.13,.12,.3,8),16486972);e.position.set(n,2.34,.3),ki.add(e)}const up=new we(new Ot(.32,.28,.36,10),Zs);up.position.set(-.78,1.16,.02);ki.add(up);const dp=Js(new Ot(.27,.27,.04,10),14251782);dp.position.set(-.78,1.33,.02);ki.add(dp);ki.add(Ne(.56,.56,.56,Wr,1.08,1.25,-.08,!0,!0));ht.granny.add(ki);const ks=new yt;ks.position.set(6.4,0,1.28);ks.add(Ne(1.52,.08,1.02,Wr,0,.74,0,!0,!0));for(const n of[-.64,.64])for(const e of[-.38,.38])ks.add(Ne(.07,.74,.07,We,n,.37,e,!1,!0));for(const n of[-.38,.36])ks.add(ep(new Ot(.11,.07,.08,8),13157040,!0).translateX(n).translateY(.82)),ks.add(new we(new Ot(.18,.18,.06,8),We).translateX(n).translateY(.46).translateZ(.68)),ks.add(Ne(.07,.44,.07,We,n,.22,.68,!1,!0));ht.granny.add(ks);const gs=new yt;gs.userData.noMerge=!0;{const n=new yt;n.position.set(2.84,xt.util.floorY,-6.12),n.add(Ne(.82,.5,.72,nd,0,.25,0,!0,!0)),n.add(Ne(.76,.08,.03,Ur,0,.15,.37,!1,!1)),gs.position.set(0,.5,-.36),gs.add(Ne(.84,.09,.74,We,0,.045,.36,!0,!0)),n.add(gs);const e=new we(new vt(1.24,1.05,1.18),Nn);e.position.set(0,.52,0),e.userData={kind:"crate",id:"util",noMerge:!0},n.add(e),kt.push(e),ht.util.add(n)}const ad=xt.filter.floorY;for(const n of[4.25,5.4,6.55]){const e=new yt;e.position.set(-1.5,ad,n);const t=new we(new Ot(.42,.46,.36,12),Pa).translateY(.18);t.castShadow=!0,t.receiveShadow=!0,e.add(t);const i=new we(new Ot(.36,.36,1.95,12),$f).translateY(1.33);e.add(i);const s=new we(new Ot(.42,.4,.34,12),Pa).translateY(2.48);s.castShadow=!0,e.add(s);const r=new we(new Ot(.08,.08,.72,8),Zs);r.rotation.z=Math.PI/2,r.position.set(-.56,1.9,0),e.add(r),ht.filter.add(e)}ht.filter.add(Ne(.68,.44,.54,Wr,1.6,ad+.22,3.92,!0,!0));for(const[n,e]of[[1.38,3.86],[1.64,3.98],[1.8,3.8]])ht.filter.add(Js(new Ot(.06,.06,.03,8),3718648).translateX(n).translateY(ad+.455).translateZ(e));const hS=tM({worldGroup:Dn,roomGroups:ht,interiorNorthUppers:{granny:np,buck:ip,caisson:sp,pump_bay:rp},mats:{steel:We,pipe:Zs,copper:Pa,dark:kn.dark,slate:kn.slate,rust:kn.rust,olive:kn.olive,teal:kn.teal,amber:kn.amber,awning:td,cloth:kn.cloth,hazard:Ur,grate:Wf,glowAmber:kn.glowAmber,glowOrange:kn.glowOrange,glowCyan:kn.glowCyan,glowRed:kn.glowRed,glowGreen:kn.glowGreen,glowDim:new $e({color:3228508}),wallDark:new $e({color:1581876})},mergeStatic:Fr}),fS=new p0(9087175,3226183,1.08);bs.add(fS);const qo=new B(-6.5,13,8.5),An=new x0(11191518,1.06);An.position.copy($s).add(qo);An.castShadow=!0;An.shadow.mapSize.set(1024,1024);An.shadow.camera.near=2;An.shadow.camera.far=36;const Ml=11.5;An.shadow.camera.left=-Ml;An.shadow.camera.right=Ml;An.shadow.camera.top=Ml;An.shadow.camera.bottom=-Ml;An.shadow.bias=-5e-4;An.shadow.normalBias=.03;bs.add(An);bs.add(An.target);let cc=new Oe($s.x,$s.z);const Ia=[];for(let n=0;n<4;n+=1){const e=new g0(16759896,n===0?6.4:0,10.8,1.38);e.position.set(.25,2.35,-.35),bs.add(e),Ia.push({light:e,assignedRoom:n===0?"bunk":null,targetIntensity:n===0?6.4:0})}function Na(){const n=ce.position.x,e=ce.position.z,t=Array.from(nn).map(i=>{const s=xt[i],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;return{id:i,d:Math.hypot(r-n,a-e)}}).sort((i,s)=>i.d-s.d).slice(0,4);for(let i=0;i<Ia.length;i+=1){const s=Ia[i],r=t[i];if(!r){s.assignedRoom=null,s.targetIntensity=0;continue}const a=J1[r.id];s.assignedRoom!==r.id&&(s.assignedRoom=r.id,s.light.position.set(a.x,a.y,a.z),s.light.color.setHex(a.color),s.light.distance=a.dist,s.light.intensity=0),s.targetIntensity=a.intensity}}const pS=new Jt(1,1);function Es(n,e,t,i,s,r,a,o=!1){const l=new $e({map:Vf,color:e,transparent:!0,opacity:t,blending:Mc,depthWrite:!1}),c=new we(pS,l);return c.rotation.x=-Math.PI/2,c.position.set(i,.017,s),c.scale.set(r,a,1),o&&(c.userData.noMerge=!0),ht[n].add(c),c}const mS=Es("bunk",16347926,.34,-1.28,1.55,2.8,2.6,!0);Es("bunk",16498468,.22,.36,-1.85,3,2.6,!0);Es("granny",16096779,.2,4.55,-1.2,3.8,3,!0);Es("filter",2282478,.22,-1.15,5.2,3.4,4.4,!0);Es("buck",16498468,.22,12.8,-1.1,4.2,3.2,!0);Es("cistern",1096065,.3,12.7,5.4,4.6,3.4,!0);Es("lift",16638023,.28,25.35,-5,4.4,3,!0);Es("control",16007006,.24,31.8,-.4,4,4,!0);const hp=[],gS=new Jt(.36,.36);function Sl(n,e,t,i,s,r,a=14870768){for(let o=0;o<s;o+=1){const l=new $e({map:Vf,color:a,transparent:!0,opacity:.26,depthWrite:!1}),c=new we(gS,l);c.position.set(e,t,i),c.userData.noMerge=!0,ht[n].add(c),hp.push({mesh:c,mat:l,room:n,ox:e,oy:t,oz:i,phase:o/s,speed:.45+Math.random()*.22,rise:r})}}Sl("granny",3.52,1.42,-2.33,4,.9,16708551);Sl("pipe",7.2,xt.pipe.floorY+1.65,-6.28,5,1.25,14870768);Sl("cistern",14.62,xt.cistern.floorY+.35,6.72,6,1.2,3462041);Sl("pump_bay",30.06,1.9,-2.4,5,1.3,14870768);const _S=new f0,ol=new Map;function qr(n,e){const t=ol.get(n);t&&e&&e(t);const i=_S.load(n,s=>{const r=s.image;if(r&&r.width&&r.height){const a=r.width/r.height;ol.set(n,a),e&&e(a)}});return i.magFilter=Et,i.minFilter=Et,i.generateMipmaps=!1,i.colorSpace=Ln,i}let va=.569,fp=.644,pp=.594;const _u=qr("./art/hero.png",n=>{va=n}),xS=qr("./art/hero_walk_a.png",n=>{fp=n}),vS=qr("./art/hero_walk_b.png",n=>{pp=n}),mp=new Jt(1,.76),Ma=new $e({map:_u,transparent:!0,alphaTest:.42,side:on}),Cr=1.66,Pn=new we(new Jt(Cr,Cr),Ma);Pn.position.y=Cr/2;Pn.scale.set(va,1,1);const ce=new yt;ce.userData.noMerge=!0;ce.position.copy($s);ce.add(Pn);const yl=new we(mp,Kf);yl.scale.set(1.12,1.16,1);yl.rotation.x=-Math.PI/2;yl.position.y=.018;ce.add(yl);Dn.add(ce);const bl=[],gp=new Map;function xn(n){const e=n.h??1.62,t=ht[n.room],i=n.spritePath??`./art/sprites/${n.sprite}.webp`;let s=null;const r=qr(i,_=>{s&&(s.aspect=_,s.mesh.scale.x=_)}),a=new $e({map:r,transparent:!0,alphaTest:.42,side:on}),o=ol.get(i)??.54,l=xt[n.room].floorY,c=new we(new Jt(e,e),a);c.scale.x=o,c.position.set(n.x,l+e/2,n.z),c.userData={kind:"npc",cfg:n,noMerge:!0},t.add(c),kt.push(c);const u=new we(new vt(.96,e+.16,.96),Nn);u.position.set(n.x,l+(e+.16)/2,n.z),u.userData={kind:"npc",cfg:n,noMerge:!0},t.add(u),kt.push(u);const d=new we(mp,Kf);d.rotation.x=-Math.PI/2,d.position.set(n.x,l+.018,n.z),t.add(d);const h={sprite:n.sprite,encounterId:n.encounterId,mesh:c,hitMesh:u,room:n.room,x:n.x,z:n.z,phase:n.x*1.7+n.z,h:e,aspect:o,talkBounce:0};s=h,bl.push(h),gp.set(n.sprite,h)}function Fi(n){gn(),n.leveledUp&&(zp(),Di("gold"),Dt(ce.position.x,ce.position.z,16498468,.35,2.2,.62),At(ce.position.x,1,ce.position.z,16638023,16,2.6,4.2,.72),bn(ce.position.x,2.1,ce.position.z,`LEVEL ${k.level}!`,"#fde047"),He(`LEVEL UP! Reached LV ${k.level} — HP restored.`)),n.pendingPerk&&window.setTimeout(()=>_p(),280)}function _p(){const n=Object.keys(Os).filter(e=>!k.perks.includes(e));n.length===0||k.perks.length>=k.level-1||Ms(`LEVEL ${k.level} PERK`,"hero_determined","Choose one permanent upgrade for your run (saved in save_v1):",n.slice(0,4).map(e=>({label:`${Os[e].name.toUpperCase()} (${Os[e].desc})`,accent:"amber",onClick:()=>{sM(k,e),wn(),nt(),gn(),He(`Perk unlocked: ${Os[e].name}!`)}})))}function ll(n){const e=rM(k,n);e&&Ms(`${e.title.toUpperCase()} · ${e.tag}`,e.portrait??"obj_slab",`${e.location}

${e.body}`,[{label:"CLOSE",accent:"accent",onClick:nt}])}xn({room:"granny",sprite:"npc_mina",x:4.3,z:-1.25,speaker:"GRANNY TANG",portrait:"granny_warm",line:()=>k.flags.q_dignity==="fought"?"Still shaking, kid. That scrapper won't sniff around this kettle again. Take a bowl on the house anytime you're bruised.":"Eat while it's hot. Those Floor-14 rats are circling again — watch the Pipe Seam hatch if you slip out back.",buttons:()=>{const n=[],e=k.flags.q_dignity==="fought";return n.push({label:e?"HOT NOODLES (FREE · +15 HP)":"HOT NOODLES (-10¤ · +15 HP)",accent:"amber",onClick:()=>{if(!e&&!Ju(k,10)){He("Need 10¤ for a hot bowl.");return}const t=If(k,15);k.flags.act1_has_noodle_bowl=!0,Xt(k),wn(),gn(),nt(),He(t>0?`Warm ginger broth! +${t} HP.`:"Warm broth settled your stomach.")}}),n.push({label:"RATION LEDGER",accent:"accent",onClick:()=>ll("log_granny_ledger")}),n.push({label:"CLOSE",onClick:nt}),n}});xn({room:"granny",sprite:"npc_tessa",x:6.4,z:.35,speaker:"RESIDENT",portrait:"local_sister",line:"Ration cut again. At least Granny's broth still tastes like ginger instead of iron."});xn({room:"granny",sprite:"act1_extorter",encounterId:"act1_extorter",x:7.8,z:-.5,speaker:"F14 SCRAPPER",portrait:"scrapper_threat",line:()=>k.flags.q_dignity==="paid"?"Coin's square for this cycle, sump-rat. Keep your head down.":"Keep walking, sump-rat. Levy goes up tomorrow — tell the old woman to have double ready.",buttons:()=>k.flags.q_dignity==="paid"?[{label:"LEAVE",onClick:nt}]:[{label:"PAY LEVY (-20¤ · +25 XP)",accent:"amber",onClick:()=>{if(!Ju(k,20)){He("Need 20¤ to pay the levy.");return}k.flags.q_dignity="paid",k.flags.p3d_tone_empathy=Number(k.flags.p3d_tone_empathy??0)+1;const n=Ui(k,25);nt(),He("Paid Granny’s levy (-20¤ · +25 XP)."),Fi(n)}},{label:"STAND FIRM [2AP FIGHT]",accent:"danger",onClick:()=>{nt(),Kr("act1_extorter")}},{label:"NOT NOW",onClick:nt}]});xn({room:"pipe",sprite:"npc_jin",x:7.5,z:-5.2,speaker:"OLD VALVE-CUTTER",portrait:"local_cutter",line:()=>wr?"Chalk code is 4-1-9. Grab whatever is left inside the Utility Stash closet.":"Hear that hiss? Pressure's climbing. Take the chalk code for the locked closet west of here — 4-1-9.",onTalk:()=>{const n=!wr;wr=!0,k.flags.act1_cutter_hint=!0,n?(wn(),He("Learned Utility Stash chalk code (4-1-9 · +15 XP)."),Fi(Ui(k,15))):Xt(k)}});xn({room:"filter",sprite:"act1_shen",x:-.2,z:5.4,speaker:"OLD SHEN",portrait:"shen_calm",line:"All three filters are holding, barely. If the Bureau flushes unscheduled tonight, none of us drink clean.",onTalk:()=>{k.flags.p3d_checked_filters||(k.flags.p3d_checked_filters=!0,He("Checked West Filter Bank (+20 XP)."),Fi(Ui(k,20)))}});xn({room:"filter",sprite:"act1_pea",x:1.75,z:4.75,h:1.24,speaker:"PEA",portrait:"pea_hopeful",line:"I washed the blue caps again. Is the sky really the same color above Floor 100?"});xn({room:"tenement",sprite:"npc_mina",x:12.2,z:-5.5,speaker:"WASHERWOMAN",portrait:"local_washer",line:"Air-exchange deduction went up again. Read the posted notice on the north wall if you want to see how they drain us."});xn({room:"tenement",sprite:"npc_tessa",x:15.9,z:-5.5,speaker:"SICK TENANT'S SISTER",portrait:"local_sister",line:"My brother’s coughing iron dust. The clinic flyer says allocation is deferred eleven cycles… check the East Med-Bay if you get past Caisson."});function xu(){const n=Vp(k),e=Number(k.flags.act1_valves_found??0),t=[];e>=2&&!k.flags.act1_valves_sold&&t.push({label:"SELL 2 COPPER VALVES (+70¤ · +30 XP)",accent:"amber",onClick:()=>{k.flags.act1_valves_sold=!0;const i=_a(k,70),s=Ui(k,30);wn(),gn(),He(`Sold 2 copper valves (+${i}¤ · +30 XP).`),Fi(s),xu()}});for(const i of n.slice(0,6))i.slot!=="consumable"&&k.ownedItems.includes(i.id)||t.push({label:`${i.name} (${i.cost}¤)`,accent:i.slot==="weapon"?"accent":void 0,onClick:()=>{if(!Ju(k,i.cost)){He(`Need ${i.cost}¤ for ${i.name}.`);return}Wo(k,i.id),wn(),gn(),He(`Bought ${i.name}!`),xu()}});t.push({label:"CLOSE",onClick:nt}),Ms("BUCK'S CORNER · SHOP","buck_shrewd",`Credits: ${k.money}¤. Fair prices don't patch a leaking bulkhead—keep the rivet gun oiled.`,t)}xn({room:"buck",sprite:"npc_dex",x:14.88,z:-1.85,speaker:"BUCK",portrait:"buck_shrewd",line:"Bring me clean copper valves and I pay fair coin. Need iron, vests, or stims before Pump Bay?",buttons:()=>[{label:"OPEN SHOP",accent:"amber",onClick:xu},{label:"CLOSE",onClick:nt}]});xn({room:"cistern",sprite:"cis_drone",spritePath:"./art/drone.png",encounterId:"cis_drone",x:15.2,z:4.6,h:1.32,speaker:"SEC-DRONE",portrait:"obj_relay",line:"BZZT — RESTRICTED RETENTION WELL. CLEARANCE REVOKED.",buttons:()=>[{label:"ENGAGE DRONE [2AP FIGHT]",accent:"danger",onClick:()=>{nt(),Kr("cis_drone")}},{label:"BACK OFF",onClick:nt}]});xn({room:"caisson",sprite:"act1_guard_young",x:23.2,z:-1.1,speaker:"TOBY (YOUNG GUARD)",portrait:"toby_nervous",line:()=>k.flags.p3d_toby_done?"Keep low past Pump Bay. The trooper inside rotates toward the ballast crates.":"I'm only on gate shift till morning… you don't want trouble with Pump Bay. Just leave me out of it, okay?",buttons:()=>k.flags.p3d_toby_done?[{label:"NOD",onClick:nt}]:[{label:"CALM HIM DOWN (+20 XP)",accent:"accent",onClick:()=>{k.flags.p3d_toby_done=!0,k.flags.p3d_tone_empathy=Number(k.flags.p3d_tone_empathy??0)+1,nt(),He("Toby lowered his baton (+20 XP)."),Fi(Ui(k,20))}},{label:"LEAVE",onClick:nt}]});xn({room:"caisson",sprite:"npc_riko",x:21,z:1.85,speaker:"COURIER",portrait:"local_courier",line:"Control Chamber sits east past Pump Bay. Hack the Security Terminal north of here first if you want an easier breach."});xn({room:"culvert",sprite:"enemy_striker",encounterId:"tun_striker",x:25.4,z:5.3,speaker:"BUREAU SCOUT",portrait:"scrapper_threat",line:"No Sump-rats past the culvert line. Draw down and step back!",buttons:()=>[{label:"FIGHT SCOUT [2AP]",accent:"danger",onClick:()=>{nt(),Kr("tun_striker")}},{label:"RETREAT",onClick:nt}]});xn({room:"pump_bay",sprite:"enemy_enforcer",encounterId:"dep_enforcer",x:32.8,z:-1.35,speaker:"BUREAU TROOPER",portrait:"claire_cold",line:()=>k.flags.p3d_sec_hacked?"Suit servos glitching—! Hold the Pump Bay line!":"Authorized Bureau personnel only. Clear the bay immediately.",buttons:()=>[{label:"BREACH [2AP FIGHT]",accent:"danger",onClick:()=>{nt(),Kr("dep_enforcer")}},{label:"FALL BACK",onClick:nt}]});xn({room:"control",sprite:"act1_claire",encounterId:"act1_claire",x:38,z:-.45,speaker:"INSPECTOR CLAIRE",portrait:"claire_cold",line:()=>k.flags.act1_claire==="persuaded"?"Use the Main Pressure Console behind me. I never signed off on flooding those families.":!!k.readLogs?.includes("log_flush_schedule")&&!!k.readLogs?.includes("log_staging_order")?"You pulled both the Flush Schedule and Staging Order? My quota review was tied to this… put the console down, or prove it.":"Pump Bay is locked under Floor 14 overflow protocol. Step away from the pressure console.",buttons:()=>{if(k.flags.act1_claire==="persuaded")return[{label:"APPROACH CONSOLE",onClick:nt}];const n=[];return!!k.readLogs?.includes("log_flush_schedule")&&!!k.readLogs?.includes("log_staging_order")&&n.push({label:"PRESENT EVIDENCE (+80 XP)",accent:"accent",onClick:()=>{k.flags.act1_claire="persuaded",k.flags.p3d_tone_empathy=Number(k.flags.p3d_tone_empathy??0)+2,nt(),He("Inspector Claire stood down! (+80 XP)"),Fi(Ui(k,80))}}),n.push({label:"FIGHT CLAIRE [2AP BOSS]",accent:"danger",onClick:()=>{nt(),Kr("act1_claire")}}),n.push({label:"STEP BACK",onClick:nt}),n}});function xp(){k.flags.act1_stage="complete",Xt(k);const n=k.readLogs?.length??0,e=k.flags.act1_claire==="persuaded"?"Persuaded Claire":"Defeated Claire";Ms("ACT I COMPLETE · LIFT F14","obj_lift",`The brass Waste-Lift grinds upward past Rust Bottom.

LV ${k.level} · ${k.money}¤ · Logs ${n}/10
Control Chamber: ${e}
Rooms Explored: ${nn.size}/${Vr.length}

Export your GS1: code from ≡ SAVE to keep your run forever.`,[{label:"OPEN SAVE / EXPORT GS1:",accent:"accent",onClick:()=>{nt(),wl("save")}},{label:"KEEP EXPLORING",onClick:nt}])}xn({room:"lift",sprite:"npc_hale",x:31.4,z:-6.5,speaker:"CHECKER (LIFT F14)",portrait:"local_checker",line:()=>k.flags.act1_console_done?"Console green across Sub-Level 0. Lift F14 is cleared—ready to ride up?":"No passage past Sub-Level 0 until the Main Pressure Console in Control Chamber is resolved.",buttons:()=>k.flags.act1_console_done?[{label:"RIDE LIFT F14 (FINISH ACT I)",accent:"amber",onClick:xp},{label:"WAIT",onClick:nt}]:[{label:"UNDERSTOOD",onClick:nt}]});function vu(){for(const n of bl){if(!n.encounterId)continue;const e=il[n.encounterId],t=e&&k.flags[e.defeatedFlag]===e.defeatedValue,i=$&&$.encounter.id===n.encounterId,s=!!t||!!i;n.mesh.visible=!s,n.hitMesh.visible=!s}}const Ss=new yt;Ss.userData.noMerge=!0;Ss.visible=!1;Dn.add(Ss);const vp=new Map,MS=new Jt(.94,.94),od=new $e({color:3718648,transparent:!0,opacity:.28,depthWrite:!1}),SS=new $e({color:16498468,transparent:!0,opacity:.34,depthWrite:!1}),Mp=new $e({color:16007006,transparent:!0,opacity:.42,depthWrite:!1}),yS=new $e({color:6583435,transparent:!0,opacity:.24,depthWrite:!1});for(let n=0;n<Ca;n+=1)for(let e=0;e<Ra;e+=1){const t=Wn(il.act1_extorter,e,n),i=new we(MS,od);i.rotation.x=-Math.PI/2,i.position.set(t.x,.032,t.z),i.userData={kind:"combat_tile",gx:e,gy:n,noMerge:!0},Ss.add(i),vp.set(`${e},${n}`,i),kt.push(i)}let Ua=.596;const Or=new $e({map:qr("./art/sprites/act1_extorter.webp",n=>{Ua=n}),transparent:!0,alphaTest:.42,side:on}),Gn=new we(new Jt(1.62,1.62),Or);Gn.userData={kind:"combat_enemy",noMerge:!0};Ss.add(Gn);kt.push(Gn);const Fa=new we(new vt(.98,1.78,.98),Nn);Fa.userData={kind:"combat_enemy",noMerge:!0};Ss.add(Fa);kt.push(Fa);const yn=document.createElement("div");yn.className="unit-tag";yn.style.display="none";yn.innerHTML='<div class="unit-tag-name" id="e-name">F14 SCRAPPER</div><div class="unit-tag-hp"><i id="e-hp-fill" style="width:100%"></i></div><div class="unit-tag-sub" id="e-sub"></div>';Of.appendChild(yn);const bS=yn.querySelector("#e-name"),ES=yn.querySelector("#e-hp-fill"),wS=yn.querySelector("#e-sub"),ra=new B;function Sp(n,e,t){return ra.set(n,e,t).project(_t),{x:(ra.x*.5+.5)*window.innerWidth,y:(-ra.y*.5+.5)*window.innerHeight,ok:ra.z>=-1&&ra.z<=1}}function bn(n,e,t,i,s="#fef08a"){const r=Sp(n,e,t),a=document.createElement("div");a.className="float-pop",a.textContent=i,a.style.left=`${r.x+(Math.random()-.5)*20}px`,a.style.top=`${r.y}px`,a.style.color=s,Of.appendChild(a),window.setTimeout(()=>a.remove(),960)}const $r=new yt;$r.userData.noMerge=!0;Dn.add($r);const TS=new vt(.085,.085,.085),Oa=[];for(let n=0;n<32;n+=1){const e=new $e({color:16777215,transparent:!0,opacity:1,depthWrite:!1}),t=new we(TS,e);t.visible=!1,$r.add(t),Oa.push({mesh:t,mat:e,vx:0,vy:0,vz:0,gravity:6,life:0,maxLife:.5})}let uc=0;function At(n,e,t,i,s=10,r=2,a=5.5,o=.5){for(let l=0;l<s;l+=1){const c=Oa[uc];uc=(uc+1)%Oa.length;const u=Math.random()*Math.PI*2,d=(.35+Math.random()*.75)*r;c.vx=Math.cos(u)*d,c.vz=Math.sin(u)*d,c.vy=(.45+Math.random()*.85)*r*.78,c.gravity=a,c.life=o*(.7+Math.random()*.45),c.maxLife=c.life,c.mat.color.setHex(i),c.mat.opacity=1,c.mesh.position.set(n,e,t),c.mesh.scale.setScalar(.75+Math.random()*.65),c.mesh.visible=!0}}const AS=new Ga(.32,.44,24),za=[];for(let n=0;n<8;n+=1){const e=new $e({color:3718648,transparent:!0,opacity:0,side:on,depthWrite:!1}),t=new we(AS,e);t.rotation.x=-Math.PI/2,t.visible=!1,$r.add(t),za.push({mesh:t,mat:e,life:0,maxLife:.4,startScale:.4,endScale:2.2})}let dc=0;function Dt(n,e,t,i=.4,s=2,r=.42){const a=za[dc];dc=(dc+1)%za.length,a.mat.color.setHex(t),a.mat.opacity=.92,a.startScale=i,a.endScale=s,a.life=r,a.maxLife=r,a.mesh.position.set(n,.036,e),a.mesh.scale.setScalar(i),a.mesh.visible=!0}const RS=new vt(.055,.055,1),CS=new Va(.16,8,8),Ba=[];for(let n=0;n<4;n+=1){const e=new $e({color:16638023,transparent:!0,opacity:0,depthWrite:!1}),t=new we(RS,e);t.visible=!1;const i=new $e({color:16707722,transparent:!0,opacity:0,depthWrite:!1}),s=new we(CS,i);s.visible=!1,$r.add(t,s),Ba.push({mesh:t,mat:e,flash:s,flashMat:i,life:0,maxLife:.2})}let hc=0;const Ue=new B,Co=new B;function PS(n,e,t,i,s,r,a,o=1){const l=Ba[hc];hc=(hc+1)%Ba.length,Ue.set(n,e,t),Co.set(i,s,r);const c=Math.max(.25,Ue.distanceTo(Co));l.mesh.position.lerpVectors(Ue,Co,.5),l.mesh.lookAt(Co),l.mesh.scale.set(o,o,c),l.mat.color.setHex(a),l.mat.opacity=.96,l.mesh.visible=!0,l.flash.position.copy(Ue),l.flash.scale.setScalar(o*1.15),l.flashMat.color.setHex(a),l.flashMat.opacity=.95,l.flash.visible=!0,l.life=o>1.4?.28:.18,l.maxLife=l.life}const Li=new we(new Ga(.42,.54,28),new $e({color:3718648,transparent:!0,opacity:0,side:on,depthWrite:!1}));Li.rotation.x=-Math.PI/2;Li.position.y=.032;Li.visible=!1;$r.add(Li);function Di(n){rc.className="",rc.offsetWidth,rc.className=n}let Ri=0,En=0,_s=0,ld=16777215,zr=0,Br=0,Ki=null,fa=0,El=!1,an={x:7.6,z:-1.06},Ai=null,pa=0,zs=0,yp=16777215,Hs=0,Gs=0,Hn=0,Mu=-1,Us=0,Fs=0;function LS(){if(Ri>.002||En>.002||_s>0||zs>0||Math.hypot(zr,Br)>.002||Math.hypot(Hs,Gs)>.002||Ki||Ai||Hn>0||El||Us>.002||Fs>.002||Oa.some(n=>n.life>0)||za.some(n=>n.life>0)||Ba.some(n=>n.life>0)||bl.some(n=>n.talkBounce>0))return!0;for(const n of Xr.values())if(n.rattleT>0)return!0;return!1}function bp(){_s=0,zr=0,Br=0,Ki=null,fa=0,El=!1,Ma.color.setHex(16777215),Pn.rotation.z=0,zs=0,Hs=0,Gs=0,Ai=null,pa=0,Hn=0,Or.color.setHex(16777215),Gn.rotation.z=0,Gn.scale.set(1,1,1)}function ln(n=!1){if(!$){Ss.visible=!1,Li.visible=!1,yn.style.display="none",Ih.classList.remove("open"),bp(),vu();return}Ss.visible=!0,Ih.classList.add("open"),vu();const e=xt[$.encounter.room].floorY;for(let o=0;o<Ca;o+=1)for(let l=0;l<Ra;l+=1){const c=vp.get(`${l},${o}`);if(!c)continue;const u=Wn($.encounter,l,o);c.position.set(u.x,e+.032,u.z);const d=qs($.encounter,l,o);l===$.enemy.x&&o===$.enemy.y&&$.enemy.hp>0?(c.material=Mp,c.visible=!0):l===$.hero.x&&o===$.hero.y?(c.material=SS,c.visible=!0):d!=="floor"?(c.material=yS,c.visible=!0):$.reachable.has(`${l},${o}`)&&$.turn==="player"&&$.hero.ap>0?(c.material=od,c.visible=!0):c.visible=!1}const t=Wn($.encounter,$.enemy.x,$.enemy.y);n?(an={x:t.x,z:t.z},Ai=null,Gn.position.set(t.x,e+.81,t.z)):Math.hypot(t.x-an.x,t.z-an.z)>.04&&(Ai={x:t.x,z:t.z}),Fa.position.set(t.x,e+.89,t.z),Gn.visible=$.enemy.hp>0||Hn>0,Fa.visible=$.enemy.hp>0,Li.visible=$.hero.overwatch&&$.hero.hp>0,bS.textContent=$.encounter.label,Nh.textContent=$.turn==="player"?`TURN ${$.round}`:"ENEMY TURN",Nh.style.color=$.turn==="player"?"#fde68a":"#fda4af",Uh.innerHTML="";for(let o=0;o<$.hero.apMax;o+=1){const l=document.createElement("span");l.className=`ap-pip${o<$.hero.ap?" filled":""}`,Uh.appendChild(l)}const i=$.preview;if($.turn!=="player")ds.textContent="RESOLVING…",ds.className="preview-chip warn";else if(i&&i.inRange&&i.hasLos){const o=[`-${i.damage}`];i.flanked?o.push(`FLANK ${$.flankMult}×`):i.coverReduction>0&&o.push(`${Math.round(i.coverReduction*100)}% CVR`),$.selectedSkill==="emp"&&o.push("IGN CVR"),ds.textContent=o.join(" · "),ds.className="preview-chip"}else i&&!i.hasLos?(ds.textContent="NO LOS",ds.className="preview-chip warn"):(ds.textContent="OUT OF RANGE",ds.className="preview-chip warn");const s=$.hero.cooldowns.emp??0,r=$.turn==="player"&&!$.enemyBusy&&$.hero.ap>0;uu.classList.toggle("active",$.selectedSkill==="fire"),Xo.classList.toggle("active",$.selectedSkill==="emp"),du.classList.toggle("active",$.hero.overwatch),Xo.textContent=s>0?`EMP ${s}`:"EMP",hu.textContent=`STIM ${k.stims}`,uu.disabled=!r,Xo.disabled=!r||s>0,du.disabled=!r||$.hero.overwatch,hu.disabled=!r||k.stims<=0||$.hero.hp>=$.hero.maxHp,Bf.disabled=$.turn!=="player"||$.enemyBusy;const a=Math.max(0,$.enemy.hp/$.enemy.maxHp*100);ES.style.width=`${a}%`,wS.textContent=`${$.enemy.hp}/${$.enemy.maxHp}`,gn()}function Kr(n="act1_extorter"){Sr=[],Sa=null,bp(),$=cM(k,n,ce.position.x,ce.position.z);const e=$.encounter;Ua=ol.get(e.spritePath)??.6,Or.map=qr(e.spritePath,r=>{Ua=r}),Or.needsUpdate=!0;const t=Wn(e,$.hero.x,$.hero.y);ce.position.set(t.x,xt[$.encounter.room].floorY,t.z);const i=Wn(e,$.enemy.x,$.enemy.y),s=new B(e.camFocus.x,.9,e.camFocus.z);fs={pos:s.clone().add(ju.iso.offset),target:s,zoom:e.camFocus.zoom},Dt(t.x,t.z,16498468,.4,1.8,.46),Dt(i.x,i.z,16007006,.4,2,.5),Tt(),He(`2AP Combat vs ${e.label}! Tap blue tile or FIRE/enemy.`),ln(!0)}function Ep(){if(!$)return;const n=$.encounter,e=_a(k,$.enemy.rewardMoney??35),t=$.enemy.rewardXp??40,i=Ui(k,t);k.player.hp=Math.max(1,$.hero.hp),k.flags[n.defeatedFlag]=n.defeatedValue,Xt(k),$=null,ln(),wn(),Di("gold"),Dt(ce.position.x,ce.position.z,16498468,.4,2,.5),He(`${n.label} routed! +${e}¤ · +${t} XP`),Fi(i)}function DS(){const n=$?.encounter.id??"act1_extorter";$=null,ln(),Ms("DOWNED","hero_neutral","You were knocked flat on the grate. Catch your breath and try a different flank.",[{label:"RETRY FIGHT",accent:"amber",onClick:()=>{const e=pi(k);k.player.hp=e.maxHp,Xt(k),nt(),Kr(n)}},{label:"RETREAT TO BUNKHOUSE",onClick:()=>{const e=pi(k);k.player.hp=e.maxHp,Xt(k),ce.position.set(-.1,0,.05),Nt.target.set(1.05,.95,-.05),_t.position.copy(Nt.target).add(ju.iso.offset),cl="bunk",Qu.textContent="UNIT 0 · BUNKHOUSE",nt(),gn()}}])}function Su(n,e,t,i,s,r,a){const o=t-n,l=i-e,c=Math.max(.01,Math.hypot(o,l)),u=o/c,d=l/c,h=r?3718648:s?a?16498468:16638023:16478597;PS(n+u*.35,1.02,e+d*.35,t,.96,i,h,r?1.8:1),s?(zr=-u*.16,Br=-d*.16,Hs=u*.24,Gs=d*.24,zs=.2,yp=r?3718648:a?16498468:16777215,At(t,.98,i,r?3718648:a?16498468:16478597,r?14:9,r?2.5:2,5.2,r?.54:.42),r?(Dt(t,i,3718648,.35,2.35,.45),Di("emp")):a&&Dt(t,i,16498468,.3,1.5,.3),Ri=Math.max(Ri,r?.16:a?.14:.09)):(Hs=-u*.16,Gs=-d*.16,zr=u*.22,Br=d*.22,_s=.24,ld=16007006,At(t,.98,i,16007006,10,2,5.5,.42),Di("hit"),Ri=Math.max(Ri,.15))}function cd(){if(!$||$.turn!=="player"||$.enemyBusy||$.hero.ap<=0)return;const n=$.preview;if(!n||!n.inRange||!n.hasLos){He(n&&!n.hasLos?"Line of sight blocked — move to flank!":"Out of range — move closer!");return}const e=Wn($.encounter,$.enemy.x,$.enemy.y),t=$.selectedSkill==="emp";t?(_c(),$.hero.cooldowns.emp=Wp.emp.cooldown,$.selectedSkill="fire"):(xc(),vc(n.flanked)),Su(ce.position.x,ce.position.z,e.x,e.z,!0,t,n.flanked),$.hero.ap-=1,$.enemy.hp=Math.max(0,$.enemy.hp-n.damage),bn(e.x,1.85,e.z,t?`-${n.damage} EMP`:n.flanked?`-${n.damage} FLANK!`:`-${n.damage}`,t?"#38bdf8":n.flanked?"#fbbf24":"#fb7185");const i=$;if($.enemy.hp<=0){Hn=.001,At(e.x,.85,e.z,16498468,16,2.6,5.2,.65),ln(),window.setTimeout(()=>{$===i&&Ep()},640);return}is($),ln(),$.hero.ap===0&&window.setTimeout(()=>{$===i&&$a()},520)}function $a(){if(!$||$.enemyBusy)return;const n=$;$.turn="enemy",$.enemyBusy=!0,$.enemy.ap=$.enemy.apMax,ln(),window.setTimeout(()=>{if($!==n)return;const e=hM(n);let t=280;if(e.moveTo){const i=Wn(n.encounter,n.enemy.x,n.enemy.y),s=Wn(n.encounter,e.moveTo.x,e.moveTo.y);if(Mu=s.x>=i.x?1:-1,n.enemy.facing={x:Math.sign(e.moveTo.x-n.enemy.x)||n.enemy.facing.x,y:Math.sign(e.moveTo.y-n.enemy.y)||n.enemy.facing.y},n.enemy.x=e.moveTo.x,n.enemy.y=e.moveTo.y,Tu(),At(i.x,.12,i.z,9741240,5,1,2.2,.34),t=480,n.hero.overwatch){n.hero.overwatch=!1,is(n);const r=n.preview;if(r&&r.inRange&&r.hasLos&&(xc(),vc(!1),Su(ce.position.x,ce.position.z,s.x,s.z,!0,!1,!1),n.enemy.hp=Math.max(0,n.enemy.hp-r.damage),bn(s.x,1.85,s.z,`-${r.damage} OW!`,"#38bdf8"),n.enemy.hp<=0)){Hn=.001,At(s.x,.85,s.z,3718648,15,2.5,5.2,.65),n.enemyBusy=!1,ln(),window.setTimeout(()=>{$===n&&Ep()},640);return}}ln()}window.setTimeout(()=>{if($!==n)return;const i=Wn(n.encounter,n.enemy.x,n.enemy.y);if(e.target){const s=fM(n),r=s.damage;if(xc(),vc(s.flanked),Su(i.x,i.z,ce.position.x,ce.position.z,!1,!1,s.flanked),n.hero.hp=Math.max(0,n.hero.hp-r),k.player.hp=Math.max(1,n.hero.hp),Xt(k),bn(ce.position.x,1.85,ce.position.z,s.coverReduction>0?`-${r} CVR`:s.flanked?`-${r} FLANK`:`-${r}`,"#f43f5e"),n.hero.hp<=0){El=!0,n.enemyBusy=!1,ln(),window.setTimeout(()=>{$===n&&DS()},560);return}}else bn(i.x,1.85,i.z,"HOLDING","#94a3b8");dM(n.hero),n.round+=1,n.turn="player",n.enemyBusy=!1,n.hero.ap=n.hero.apMax,n.hero.overwatch=!1,is(n),ln()},t)},300)}uu.addEventListener("click",()=>{gi(),!(!$||$.turn!=="player"||$.enemyBusy)&&($.selectedSkill==="fire"?cd():($.selectedSkill="fire",is($),ln()))});Xo.addEventListener("click",()=>{gi(),!(!$||$.turn!=="player"||$.enemyBusy)&&(($.hero.cooldowns.emp??0)>0||($.selectedSkill==="emp"?cd():($.selectedSkill="emp",is($),ln(),He("EMP ready — tap EMP again or tap Scrapper (ignores cover)."))))});du.addEventListener("click",()=>{if(gi(),!$||$.turn!=="player"||$.enemyBusy||$.hero.ap<=0||$.hero.overwatch)return;const n=$;n.hero.overwatch=!0,n.hero.ap-=1,Tt(),En=.22,Dt(ce.position.x,ce.position.z,3718648,.35,1.6,.42),At(ce.position.x,.9,ce.position.z,3718648,7,1.3,1.8,.38),bn(ce.position.x,1.9,ce.position.z,"OVERWATCH","#38bdf8"),is(n),ln(),n.hero.ap===0&&window.setTimeout(()=>{$===n&&$a()},460)});hu.addEventListener("click",()=>{if(gi(),!$||$.turn!=="player"||$.enemyBusy||$.hero.ap<=0)return;const n=$,e=Nf(k);e&&(n.hero.hp=Math.min(n.hero.maxHp,n.hero.hp+e),n.hero.ap-=1,wn(),_s=.28,ld=4906624,Di("heal"),Dt(ce.position.x,ce.position.z,4906624,.3,1.7,.48),At(ce.position.x,.5,ce.position.z,4906624,12,1.6,-2.5,.58),bn(ce.position.x,1.9,ce.position.z,`+${e} HP`,"#4ade80"),is(n),ln(),n.hero.ap===0&&window.setTimeout(()=>{$===n&&$a()},460))});Bf.addEventListener("click",()=>{gi(),!(!$||$.turn!=="player"||$.enemyBusy)&&(Tt(),$a())});function wl(n=Rr){Rr=n;for(const e of kf)e.classList.toggle("active",e.dataset.tab===n);sl.classList.add("open"),yu()}function Mr(){sl.classList.remove("open")}for(const n of kf)n.addEventListener("click",()=>{gi(),Tt(),wl(n.dataset.tab)});yM.addEventListener("click",()=>{Tt(),Mr()});sl.addEventListener("click",n=>{n.target===sl&&Mr()});xM.addEventListener("click",()=>{gi(),Tt(),wl(Rr)});pM.addEventListener("click",()=>{gi(),Tt(),wl("quests")});cu.addEventListener("click",()=>{gi(),Op(),jf(),Gh()||Tt()});let Po=!1;function yu(){Jn.innerHTML="";const n=pi(k);if(Rr==="gear"){const o=document.createElement("div");o.className="stat-grid",o.innerHTML=`
      <div class="stat-box"><span>HP</span><strong>${k.player.hp}/${n.maxHp}</strong></div>
      <div class="stat-box"><span>DMG</span><strong>${n.baseDamage}</strong></div>
      <div class="stat-box"><span>RNG</span><strong>${n.range}</strong></div>
      <div class="stat-box"><span>MOV</span><strong>${n.moveRange}</strong></div>
    `,Jn.appendChild(o);const l=document.createElement("div");if(l.className="muted-note",l.textContent=`LV ${k.level} (${k.xp}/${gc(k.level)} XP) · ${k.money}¤${n.soloBonusActive?" · SOLO +20% HP":""}`,Jn.appendChild(l),Qf()){const d=document.createElement("button");d.className="dlg-btn amber",d.textContent="★ PICK UNLOCKED LEVEL PERK",d.onclick=()=>{Mr(),_p()},Jn.appendChild(d)}const c=document.createElement("div");c.className="item-row",c.innerHTML=`<img class="item-icon" src="./art/icons/med_stim.webp" alt="" /><div class="item-info"><div class="item-name">Med-Stim ×${k.stims}</div><div class="item-desc">Restores +25 HP anytime</div></div>`;const u=document.createElement("button");u.className="dlg-btn accent",u.textContent="USE",u.disabled=k.stims<=0||k.player.hp>=n.maxHp,u.onclick=()=>{const d=Nf(k);d&&(wn(),He(`Used Med-Stim (+${d} HP).`),gn(),yu())},c.appendChild(u),Jn.appendChild(c);for(const d of k.ownedItems){const h=ul[d];if(!h||h.slot==="consumable")continue;const _=k.equippedWeapon===d||k.equippedArmor===d,x=document.createElement("div");x.className=`item-row${_?" equipped":""}`,x.innerHTML=`<img class="item-icon" src="./art/icons/${d}.webp" alt="" /><div class="item-info"><div class="item-name">${h.name}</div><div class="item-desc">${h.desc}</div></div>`;const f=document.createElement("button");f.className=`dlg-btn${_?" amber":""}`,f.textContent=_?"ON":"EQUIP",f.disabled=_,f.onclick=()=>{iM(k,d),Tt(),gn(),yu()},x.appendChild(f),Jn.appendChild(x)}if(k.perks.length>0){const d=document.createElement("div");d.className="muted-note",d.textContent=`Perks: ${k.perks.map(h=>Os[h].name).join(", ")}`,Jn.appendChild(d)}return}if(Rr==="quests"){for(const o of nM(k)){const l=document.createElement("div");l.className=`quest-row${o.done?" done":""}`,l.innerHTML=`<div class="quest-title">${o.done?"✓ ":""}${o.title}</div><div class="quest-detail">${o.detail}</div>`,Jn.appendChild(l)}return}if(Rr==="logs"){for(const o of Bp){const l=o.id,c=!!k.readLogs?.includes(l),u=document.createElement("div");u.className=`quest-row${c?"":" done"}`,u.innerHTML=`<div class="quest-title">${c?o.title:"UNDISCOVERED LOG"}</div><div class="quest-detail">${c?`${o.location} · Tap to read`:"Inspect notes inside the Sump to unlock"}</div>`,c&&(u.style.cursor="pointer",u.onclick=()=>{Mr(),ll(l)}),Jn.appendChild(u)}return}const e=document.createElement("div");e.className="muted-note",e.textContent=`Auto-saving locally as save_v1 (GS1: compatible with the main game). Rooms discovered: ${nn.size}/${Vr.length}.`,Jn.appendChild(e);const t=document.createElement("textarea");t.className="save-area",t.placeholder="Tap EXPORT to generate a GS1: code, or paste one here to IMPORT.",Jn.appendChild(t);const i=document.createElement("div");i.className="dlg-actions";const s=document.createElement("button");s.className="dlg-btn accent",s.textContent="EXPORT GS1:",s.onclick=()=>{rd(),t.value=kp(k),t.select(),navigator.clipboard?.writeText(t.value).catch(()=>{}),He("Exported GS1: save code.")};const r=document.createElement("button");r.className="dlg-btn amber",r.textContent="IMPORT GS1:",s.disabled=!1,r.onclick=()=>{const o=Hp(t.value);if(!o){He("Invalid GS1: code.");return}k=o,Xt(k),nn.clear();for(const c of Uf(k))c in ht&&nn.add(c);const l=Ff(k);for(const c of Bi)c.sealedPreview||Bs(c.id,l[c.id]||c.initialState,!1);wr=!!k.flags.act1_cutter_hint,Tr=k.lootedIds.includes("p3d_bunk_crate"),Ar=k.lootedIds.includes("p3d_util_crate");for(const[c,u]of La.entries())u.open=k.lootedIds.includes(c);$=null,al(),Na(),ln(),gn(),He("Imported save_v1 successfully!"),Mr()};const a=document.createElement("button");a.className="dlg-btn danger",a.textContent=Po?"CONFIRM RESET":"RESET RUN",a.onclick=()=>{if(!Po){Po=!0,a.textContent="CONFIRM RESET";return}Po=!1,k=Gp(),nn.clear(),nn.add("bunk");for(const o of Bi)Bs(o.id,o.initialState,!1);wr=!1,Tr=!1,Ar=!1;for(const o of La.values())o.open=!1;$=null,ce.position.set(-.1,0,.05),Nt.target.set(1.05,.95,-.05),_t.position.copy(Nt.target).add(ju.iso.offset),cl="bunk",Qu.textContent="UNIT 0 · BUNKHOUSE",al(),Na(),ln(),gn(),Mr(),He("Run reset to Unit 0 · Bunkhouse.")},i.append(s,r,a),Jn.appendChild(i)}const er=new we(new Ga(.22,.3,20),new $e({color:3718648,transparent:!0,opacity:0,side:on,depthWrite:!1}));er.rotation.x=-Math.PI/2;er.position.y=.026;er.userData.noMerge=!0;Dn.add(er);let Ns=0;Fr(ss);Fr(Qs);for(const n of ml)Fr(n.curb),Fr(n.upper);for(const n of Object.values(ht))Fr(n);al();Na();vu();if(k.lootedIds.includes("p3d_valve_1")){const n=gl.get("valve_1");n&&(n.visible=!1)}let Sr=[],Sa=null,gr=1,aa=0,oa=0,cl="bunk";function IS(n){let e=n.approaches[0],t=1/0;for(const i of n.approaches){const s=Math.hypot(i.x-ce.position.x,i.z-ce.position.z);s<t&&(t=s,e=i)}return e}function zh(n){const e=mi[n.id],t=Xr.get(n.id);if(n.sealedPreview){t&&(t.rattleT=.34),En=.14,At(n.x,1,n.z,16007006,6,1.2,4,.34),Tt(),He(`${n.label} sealed.`);return}if(e==="closed"){Bs(n.id,"open"),En=.16,Dt(n.x,n.z,3718648,.3,1.45,.4),At(n.x,.9,n.z,9741240,7,1.3,3,.38),Tt(),He(`${n.label} slid open.`);return}if(e==="locked"){t&&(t.rattleT=.34),At(n.x,1.1,n.z,16498468,6,1.2,4.2,.34);const i=a=>{Bs(n.id,"open"),wn(),Di("emp"),Dt(n.x,n.z,3718648,.35,1.85,.48),At(n.x,1.05,n.z,3718648,12,2,4.5,.5),bn(n.x,1.85,n.z,"UNLOCKED!","#38bdf8"),nt(),He(a)},s=[];let r="Heavy padlock bars this door.";n.lockHint==="sec_override"?(r="Bureau magnetic lock. Hack the Security Terminal in Security Checkpoint to release it.",k.flags.p3d_sec_hacked&&s.push({label:"USE SECURITY OVERRIDE",accent:"accent",onClick:()=>i(`${n.label} overridden!`)})):n.lockHint==="builder_code"?(r="Old flank hatch bolted from the inside. Check the carved foundation slab in Dry Culvert for the release bolt.",k.readLogs?.includes("log_builder_scratches")&&s.push({label:"TRIP BUILDER BOLT",accent:"accent",onClick:()=>i(`${n.label} unbolted!`)})):n.lockHint==="act1_done"?(r="Waste-Lift service lock engages until the Main Pressure Console in Control Chamber is resolved.",k.flags.act1_console_done&&s.push({label:"RELEASE SERVICE HATCH",accent:"accent",onClick:()=>i(`${n.label} unlocked!`)})):(r="Heavy iron padlock bars this hatch. Talk to Old Valve-Cutter in Pipe Seam for the chalk code (4-1-9).",wr&&s.push({label:"USE CHALK CODE (4-1-9)",accent:"accent",onClick:()=>i(`${n.label} unlocked via chalk code!`)})),s.push({label:"LEAVE LOCKED",onClick:nt}),Ms(n.label.toUpperCase(),"obj_lift",r,s)}}function la(n,e){const t={x:ce.position.x,z:ce.position.z},i=Z1(t,n,mi);if(i.length===0)return Math.hypot(n.x-t.x,n.z-t.z)<.72?(e&&e(),!0):!1;Sr=i,Sa=e??null;const s=i[i.length-1];return er.position.set(s.x,Go(s.x,s.z)+.028,s.z),Ns=.9,Dt(s.x,s.z,3718648,.24,1.05,.32),!0}const Bh=new M0,fc=new Oe;let bu={x:0,y:0};pl.addEventListener("pointerdown",n=>{gi(),bu={x:n.clientX,y:n.clientY}});pl.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-bu.x,n.clientY-bu.y)>9)return;fc.x=n.clientX/window.innerWidth*2-1,fc.y=-(n.clientY/window.innerHeight)*2+1,Bh.setFromCamera(fc,_t);const e=Bh.intersectObjects(kt,!1).filter(s=>WM(s.object));if(e.length===0)return;if($){if($.turn!=="player"||$.enemyBusy)return;if(e.find(a=>a.object.userData.kind==="combat_enemy")){cd();return}const r=e.find(a=>a.object.userData.kind==="combat_tile");if(r&&$.hero.ap>0){const a=r.object.userData.gx,o=r.object.userData.gy;if($.reachable.has(`${a},${o}`)&&!(a===$.hero.x&&o===$.hero.y)){const l=Wn($.encounter,a,o);gr=l.x>=ce.position.x?1:-1,$.hero.facing={x:Math.sign(a-$.hero.x)||$.hero.facing.x,y:Math.sign(o-$.hero.y)||$.hero.facing.y},$.hero.x=a,$.hero.y=o,$.hero.ap-=1,At(ce.position.x,.12,ce.position.z,9741240,5,1,2.2,.34),Dt(l.x,l.z,3718648,.28,1.1,.34),Ki={x:l.x,z:l.z},Tu();const c=$;is(c),ln(),c.hero.ap===0&&window.setTimeout(()=>{$===c&&$a()},520)}}return}const t=e.find(s=>s.object.userData.kind&&s.object.userData.kind!=="floor")??e[0],i=t.object.userData;if(i.kind==="log"){Tt();const s=t.point;Dt(s.x,s.z,3718648,.25,1.25,.4),At(s.x,Math.max(.6,s.y),s.z,3718648,8,1.4,2,.42),bn(s.x,Math.max(1.2,s.y+.4),s.z,"LOG SAVED","#38bdf8"),ll(i.logId);return}if(i.kind==="door"){const s=Bi.find(o=>o.id===i.doorId);if(mi[s.id]==="open"){const o=ce.position.x,l=ce.position.z,c=[...s.approaches].sort((u,d)=>Math.hypot(d.x-o,d.z-l)-Math.hypot(u.x-o,u.z-l))[0];la(c);return}const a=IS(s);if(!la(a,()=>zh(s))){const o=s.approaches.find(l=>l!==a);(!o||!la(o,()=>zh(s)))&&He(`Open the door between here and ${s.label} first.`)}return}if(i.kind==="npc"){const s=i.cfg;nt();const r=()=>{Tt();const l=gp.get(s.sprite);l&&(l.talkBounce=1),En=.14,Dt(s.x,s.z,16498468,.32,1.25,.42),s.onTalk&&s.onTalk();const c=s.buttons?s.buttons():[{label:"CLOSE",onClick:nt}];Ms(s.speaker,s.portrait,typeof s.line=="function"?s.line():s.line,c)},a=tl(ce.position.x,ce.position.z),o=tl(s.x,s.z);a&&o&&a.id===o.id&&Math.hypot(ce.position.x-s.x,ce.position.z-s.z)<=2.4?r():la({x:s.x,z:s.z+.95},r)||He(`Open the door to reach ${s.speaker}.`);return}if(i.kind==="crate"){if(t.object.getWorldPosition(Ue),En=.16,i.id==="bunk"){const s=!k.lootedIds.includes("p3d_bunk_crate");if(Tr=s?!0:!Tr,Us=.35,s){k.lootedIds.push("p3d_bunk_crate");const r=_a(k,30);Wo(k,"med_stim"),wn(),Dt(Ue.x,Ue.z,16498468,.3,1.65,.48),At(Ue.x,.65,Ue.z,16638023,14,2.2,4.6,.62),bn(Ue.x,1.35,Ue.z,`+${r}¤ · +1 STIM`,"#fde047"),gn(),He(`Bunkhouse stash looted! (+${r}¤ · +1 Med-Stim)`)}else Tt(),At(Ue.x,.55,Ue.z,9741240,5,1,3,.3),He(Tr?"Bunkhouse stash is empty.":"Bunkhouse stash closed.")}else{const s=!k.lootedIds.includes("p3d_util_crate");if(Ar=s?!0:!Ar,Fs=.35,s){k.lootedIds.push("p3d_util_crate");const r=_a(k,65);Wo(k,"rivet_gun"),wn(),Dt(Ue.x,Ue.z,16498468,.3,1.75,.5),At(Ue.x,.7,Ue.z,16638023,16,2.4,4.5,.66),bn(Ue.x,1.4,Ue.z,`+${r}¤ · RIVET GUN`,"#fde047"),gn(),He(`Utility Stash! (+${r}¤ · Salvaged Rivet Gun — check GEAR)`)}else Tt(),At(Ue.x,.6,Ue.z,9741240,5,1,3,.3),He(Ar?"Utility Stash is empty.":"Utility Stash closed.")}return}if(i.kind==="extra_crate"){const s=i.crate;t.object.getWorldPosition(Ue),En=.16;const r=La.get(s.id),a=!k.lootedIds.includes(s.id);if(r&&(r.open=a?!0:!r.open,r.bump=.35),a){k.lootedIds.push(s.id);const o=_a(k,s.money);let l="";s.itemId&&(Wo(k,s.itemId),l=` · ${s.itemId==="med_stim"?"+1 Med-Stim":ul[s.itemId]?.name??s.itemId}`),wn(),Dt(Ue.x,Ue.z,16498468,.3,1.65,.48),At(Ue.x,.7,Ue.z,16638023,14,2.2,4.6,.62),bn(Ue.x,1.4,Ue.z,`+${o}¤${l}`,"#fde047"),gn(),He(`${s.label}! (+${o}¤${l})`)}else Tt(),He(`${s.label} is empty.`);return}if(i.kind==="pickup"){const s=i.pickupId;if(t.object.getWorldPosition(Ue),En=.15,s==="valve_1"||s==="valve_2"){const r=`p3d_${s}`;if(k.lootedIds.includes(r)){Tt(),He("Valve flange already salvaged.");return}k.lootedIds.push(r),k.flags.act1_valves_found=Number(k.flags.act1_valves_found??0)+1,Xt(k);const a=gl.get(s);a&&s==="valve_1"&&(a.visible=!1),wn(),Dt(Ue.x,Ue.z,16096779,.3,1.5,.45),At(Ue.x,.9,Ue.z,16498468,12,2,4.5,.52),bn(Ue.x,1.45,Ue.z,`VALVE ${k.flags.act1_valves_found}/2`,"#fde047"),He(`Salvaged Copper Valve (${k.flags.act1_valves_found}/2) — sell to Buck!`);return}if(s==="sec_terminal"){if(k.flags.p3d_sec_hacked){Tt(),He("Security override already active.");return}k.flags.p3d_sec_hacked=!0,Bs("d_sec_lift","open"),_c(),Di("emp"),Dt(Ue.x,Ue.z,3718648,.35,1.9,.5),At(Ue.x,1.2,Ue.z,3718648,14,2.2,4,.52),bn(Ue.x,1.7,Ue.z,"OVERRIDDEN!","#38bdf8"),He("Pump Bay Trooper weakened (-14 HP) & Lift Back-Stair unlocked (+35 XP)!"),Fi(Ui(k,35));return}if(s==="carved_wall"){Tt(),Dt(Ue.x,Ue.z,16498468,.3,1.6,.46),ll("log_builder_scratches"),He("Control Flank Hatch release bolt noted!");return}if(s==="bureau_medkit"){if(!k.lootedIds.includes("p3d_bureau_medkit")){k.lootedIds.push("p3d_bureau_medkit"),k.stims+=2;const a=pi(k);k.player.hp=a.maxHp,Xt(k),wn(),Di("heal"),Dt(Ue.x,Ue.z,4906624,.3,1.6,.46),At(Ue.x,.9,Ue.z,4906624,14,1.8,-2,.55),bn(Ue.x,1.6,Ue.z,"+2 STIMS · FULL HP","#4ade80"),gn(),He("Bureau Medkit! Restored full HP & +2 Med-Stims.")}else Tt(),He("Med cabinet is already emptied.");return}if(s==="pressure_console"){if(!(k.flags.act1_claire==="persuaded"||k.flags.act1_claire==="defeated")){Tt(),He("Confront Inspector Claire first!");return}if(k.flags.act1_console_done){Tt(),He("Sub-Level 0 stabilized — ride Lift F14 north of Pump Bay!");return}Ms("MAIN PRESSURE CONSOLE","obj_console","The master brass bypass pin sits live in the console. Reroute overflow pressure safely back down the drainage shaft, or blow the manifold to buy Floor 0 time?",[{label:"STABILIZE & UNLOCK LIFT F14 (+90 XP)",accent:"accent",onClick:()=>{k.flags.act1_console_done=!0,k.flags.act1_choice="stabilize",Bs("d_lift_pump","open"),wn(),Di("gold"),Dt(Ue.x,Ue.z,16498468,.4,2.2,.58),At(Ue.x,1.4,Ue.z,16638023,16,2.4,4,.65),nt(),He("Console green! Lift Service Hatch unlocked (+90 XP)."),Fi(Ui(k,90))}},{label:"BACKPRESSURE SURGE (+90 XP)",accent:"danger",onClick:()=>{k.flags.act1_console_done=!0,k.flags.act1_choice="backpressure",Bs("d_lift_pump","open"),_c(),Di("hit"),Dt(Ue.x,Ue.z,16007006,.4,2.3,.58),nt(),He("Manifold slammed back! Lift F14 open (+90 XP)."),Fi(Ui(k,90))}},{label:"NOT YET",onClick:nt}]);return}if(s==="lift_f14"){k.flags.act1_console_done?xp():(Tt(),He("Lift F14 locked — resolve the Main Pressure Console east of Pump Bay."));return}}if(i.kind==="inspect"){Tt(),Dt(t.point.x,t.point.z,16498468,.22,.9,.3),He(i.text);return}if(i.kind==="floor"){nt();const s=t.point;la({x:s.x,z:s.z})||He("Path blocked — tap a closed door directly to open it.")}});window.addEventListener("resize",()=>{Ht.setSize(window.innerWidth,window.innerHeight),Hf()});const NS=new B(0,1,0),Lo=new B,pc=new B,US=mS.material,FS=er.material;let Eu=performance.now(),_r=0,ca=0,Do=0,kh=0,Io=0,mc=0,Hh=0,wu=document.hidden;document.addEventListener("visibilitychange",()=>{wu=document.hidden,wu||(Eu=performance.now(),_r=0)});Object.defineProperty(window,"__GS_PERF__",{configurable:!0,get:()=>({calls:Ht.info.render.calls,triangles:Ht.info.render.triangles,geometries:Ht.info.memory.geometries,textures:Ht.info.memory.textures,programs:Ht.info.programs?.length??0,dpr:xa[vr],shadowUpdates:fu})});function wp(n){if(requestAnimationFrame(wp),wu)return;const e=(n-Eu)/1e3,t=Math.min(.05,Math.max(.001,e));Eu=n;let i=!1;if(fs){i=!0;const f=1-Math.exp(-t*7);_t.position.lerp(fs.pos,f),Nt.target.lerp(fs.target,f),_t.zoom+=(fs.zoom-_t.zoom)*f,_t.updateProjectionMatrix(),_t.position.distanceTo(fs.pos)<.05&&(fs=null)}if(Sr.length>0){i=!0;const f=Sr[0],m=f.x-ce.position.x,p=f.z-ce.position.z,S=Math.hypot(m,p),A=2.95;if(S<=A*t+.04){const T=f.x-ce.position.x,y=f.z-ce.position.z,g=Go(f.x,f.z),b=g-ce.position.y;if(ce.position.set(f.x,g,f.z),Nt.target.x+=T,Nt.target.y+=b,Nt.target.z+=y,_t.position.x+=T,_t.position.y+=b,_t.position.z+=y,Sr.shift(),Sr.length===0&&Sa){const U=Sa;Sa=null,U()}}else{const T=m/S*A*t,y=p/S*A*t;ce.position.x+=T,ce.position.z+=y;const g=Go(ce.position.x,ce.position.z),b=g-ce.position.y;ce.position.y=g,Nt.target.x+=T,Nt.target.y+=b,Nt.target.z+=y,_t.position.x+=T,_t.position.y+=b,_t.position.z+=y,aa+=t,Ao-=t,Ao<=0&&(Tu(),Ao=.28),_t.getWorldDirection(Lo),pc.crossVectors(Lo,NS).normalize();const U=m*pc.x+p*pc.z;Math.abs(U)>.02&&(gr=U>=0?1:-1)}const E=tl(ce.position.x,ce.position.z);E&&(gu(E.id),E.id!==cl&&(cl=E.id,Qu.textContent=E.title,Na()));for(const T of Bi)if(mi[T.id]==="open"&&T.rooms.some(y=>nn.has(y))&&Math.hypot(ce.position.x-T.x,ce.position.z-T.z)<1.15)for(const y of T.rooms)gu(y)}else aa=0,Ao=0;if(Nt.update(),Ki){const f=Ki.x-ce.position.x,m=Ki.z-ce.position.z,p=Math.hypot(f,m),S=4.6;p<=S*t+.03?(ce.position.x=Ki.x,ce.position.z=Ki.z,At(ce.position.x,.1,ce.position.z,9741240,4,.85,2,.28),Ki=null,fa=0):(ce.position.x+=f/p*S*t,ce.position.z+=m/p*S*t,ce.position.y=Go(ce.position.x,ce.position.z),fa+=t),i=!0}if(Ai){const f=Ai.x-an.x,m=Ai.z-an.z,p=Math.hypot(f,m),S=4.4;p<=S*t+.03?(an.x=Ai.x,an.z=Ai.z,At(an.x,.1,an.z,9741240,4,.85,2,.28),Ai=null,pa=0):(an.x+=f/p*S*t,an.z+=m/p*S*t,pa+=t),i=!0}_t.getWorldDirection(Lo);for(const f of ml){const m=f.shouldCut(Lo,ce.position.x,ce.position.z)?1:0,p=f.curCut,S=f.upper.visible;f.curCut+=(m-f.curCut)*(1-Math.exp(-t*11)),f.upper.scale.y=Math.max(.001,1-f.curCut),f.upper.position.y=f.curCut*Jf,f.upper.visible=f.allowed&&f.curCut<.96,f.allowed&&(Math.abs(f.curCut-p)>.008||f.upper.visible!==S)&&(i=!0,qi=!0)}for(const f of Xr.values()){const m=mi[f.spec.id]==="open"?1:0,p=f.slideProgress;f.slideProgress+=(m-f.slideProgress)*(1-Math.exp(-t*7.5)),Math.abs(f.slideProgress-p)>.004&&(i=!0,qi=!0);let S=0;f.rattleT>0&&(f.rattleT=Math.max(0,f.rattleT-t),S=Math.sin(f.rattleT*52)*.065*(f.rattleT/.34),i=!0),f.slideGroup&&(f.spec.id==="d_pipe_util"?f.slideGroup.position.z=f.spec.z-f.slideProgress*1.19+S:f.spec.axis==="z"?f.slideGroup.position.z=f.spec.z+f.slideProgress*(f.spec.width+.08)+S:f.slideGroup.position.x=f.spec.x+f.slideProgress*(f.spec.width+.08)+S)}const s=ms.rotation.z,r=gs.rotation.x;Us=Math.max(0,Us-t),Fs=Math.max(0,Fs-t);const a=Us>0?Math.sin(Us/.35*Math.PI)*.22:0,o=Fs>0?Math.sin(Fs/.35*Math.PI)*.22:0;ms.rotation.z+=((Tr?Math.PI*.56+a:a*.4)-ms.rotation.z)*(1-Math.exp(-t*9)),gs.rotation.x+=((Ar?-Math.PI*.56-o:-o*.4)-gs.rotation.x)*(1-Math.exp(-t*9)),(Math.abs(ms.rotation.z-s)>.008||Math.abs(gs.rotation.x-r)>.008||Us>0||Fs>0)&&(i=!0,qi=!0);for(const f of La.values()){f.bump=Math.max(0,f.bump-t);const m=f.bump>0?Math.sin(f.bump/.35*Math.PI)*.25:0,p=f.open?-.95-m:-m*.35,S=f.lid.rotation.x;f.lid.rotation.x+=(p-f.lid.rotation.x)*(1-Math.exp(-t*9)),f.lid.position.y=f.lid.userData.baseY??f.lid.position.y,(Math.abs(f.lid.rotation.x-S)>.008||f.bump>0)&&(i=!0)}Math.hypot(ce.position.x-cc.x,ce.position.z-cc.y)>1.8&&(cc.set(ce.position.x,ce.position.z),An.target.position.set(ce.position.x,0,ce.position.z),An.position.set(ce.position.x+qo.x,qo.y,ce.position.z+qo.z),qi=!0);const l=1-Math.exp(-t*5.5);for(const f of Ia)Math.abs(f.light.intensity-f.targetIntensity)>.08&&(i=!0);if(!(i||Ns>0||n<ed||qi||LS())&&_r>0&&n-_r<32)return;const u=_r>0?n-_r:e*1e3;_r=n,Ri>.002?(Ri*=Math.exp(-t*18),Dn.position.set((Math.random()-.5)*Ri*2,0,(Math.random()-.5)*Ri*2)):(Dn.position.x!==0||Dn.position.z!==0)&&(Ri=0,Dn.position.set(0,0,0)),En>0&&(En=Math.max(0,En-t));const d=En>0?Math.sin(En/.22*Math.PI)*.16:0;zr*=Math.exp(-t*14),Br*=Math.exp(-t*14),Hs*=Math.exp(-t*14),Gs*=Math.exp(-t*14),_s>0&&(_s=Math.max(0,_s-t),Ma.color.setHex(_s>0?ld:16777215)),zs>0&&(zs=Math.max(0,zs-t),Or.color.setHex(zs>0?yp:16777215)),Pn.quaternion.copy(_t.quaternion),Pn.position.x=zr,Pn.position.z=Br;const h=aa>0||fa>0,_=aa>0?aa:fa;if(El)Pn.scale.set(gr*va,.72,1),Pn.rotation.z+=gr*Math.PI*.36,Pn.position.y=Cr*.25;else if(h){const f=Math.floor(_*7.5)%4;Ma.map=f===0?xS:f===2?vS:_u;const m=f===0?fp:f===2?pp:va;Pn.scale.set(gr*m,1,1),Pn.position.y=Cr/2+Math.abs(Math.sin(_*11))*.08+d}else{Ma.map=_u;const f=En>0?.08*Math.sin(En/.22*Math.PI):0;Pn.scale.set(gr*va*(1-f*.4),1+f,1),Pn.position.y=Cr/2+Math.sin(n*.0028)*.022+d}for(const f of bl){if(!nn.has(f.room))continue;f.mesh.quaternion.copy(_t.quaternion);let m=0,p=0;if(f.talkBounce>0){f.talkBounce=Math.max(0,f.talkBounce-t*2.4);const S=Math.sin(f.talkBounce*Math.PI);m=S*.14,p=S*.09}f.mesh.scale.set(f.aspect*(1-p*.55),1+p,1),f.mesh.position.y=xt[f.room].floorY+f.h/2+Math.sin(n*.0024+f.phase)*.018+m}if($){const f=xt[$.encounter.room].floorY;if(od.opacity=.2+Math.sin(n*.0055)*.08,Mp.opacity=.34+Math.sin(n*.007)*.1,Li.visible){Li.position.set(ce.position.x,f+.032,ce.position.z);const m=.96+Math.sin(n*.0075)*.11;Li.scale.setScalar(m),Li.material.opacity=.58+Math.sin(n*.0075)*.24}if($.enemy.hp>0||Hn>0){Gn.quaternion.copy(_t.quaternion);let m=Math.sin(n*.0029+1.2)*.018;if(pa>0&&(m+=Math.abs(Math.sin(pa*12))*.09),Hn>0){Hn=Math.min(1,Hn+t*2.1),Gn.position.set(an.x+Hs,f+.81*(1-Hn*.55),an.z+Gs),Gn.rotation.z+=Hn*Math.PI*.42;const p=Math.max(.15,1-Hn*.35);Gn.scale.set(Mu*Ua*p,p,1),Or.color.setHex(Hn<.22?16777215:16007006)}else Gn.position.set(an.x+Hs,f+.81+m,an.z+Gs),Gn.scale.set(Mu*Ua,1,1);if($.enemy.hp>0){const p=Sp(an.x,f+1.85,an.z);p.ok?(yn.style.display="block",yn.style.left=`${p.x}px`,yn.style.top=`${p.y}px`):yn.style.display="none"}else yn.style.display="none"}}else yn.style.display!=="none"&&(yn.style.display="none");for(const f of Oa)if(!(f.life<=0)){if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1;continue}f.vy-=f.gravity*t,f.mesh.position.x+=f.vx*t,f.mesh.position.y+=f.vy*t,f.mesh.position.z+=f.vz*t,f.mesh.position.y<.05&&f.vy<0&&(f.mesh.position.y=.05,f.vy*=-.35,f.vx*=.7,f.vz*=.7),f.mesh.rotation.x+=t*7,f.mesh.rotation.y+=t*9,f.mat.opacity=f.life/f.maxLife}for(const f of za){if(f.life<=0)continue;if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1;continue}const m=1-f.life/f.maxLife,p=1-(1-m)*(1-m);f.mesh.scale.setScalar(f.startScale+(f.endScale-f.startScale)*p),f.mat.opacity=(1-m)*.85}for(const f of Ba){if(f.life<=0)continue;if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1,f.flash.visible=!1;continue}const m=f.life/f.maxLife;f.mat.opacity=m,f.flashMat.opacity=m,f.flash.scale.setScalar(.6+m*.8)}for(const f of hp){if(!nn.has(f.room))continue;const m=(n*.001*f.speed+f.phase)%1;f.mesh.position.set(f.ox+Math.sin(n*.0018+f.phase*6)*.14,f.oy+m*f.rise,f.oz+Math.cos(n*.0015+f.phase*5)*.1),f.mesh.quaternion.copy(_t.quaternion);const p=.65+m*1.45;f.mesh.scale.set(p,p,1),f.mat.opacity=Math.sin(m*Math.PI)*.28}oa=(oa+t*.42)%1,Da.position.y=2.58-oa*oa*2.34,Da.visible=oa<.96;const x=Math.sin(n*.011)*.04+Math.sin(n*.027)*.025;US.opacity=.34+x;for(const f of Ia){const m=f.assignedRoom==="bunk"||f.assignedRoom==="granny"?Math.sin(n*.0036)*.22:0;f.light.intensity+=(f.targetIntensity+m-f.light.intensity)*l}if(ss.rotation.z=Math.sin(n*.0014)*.045,ss.rotation.x=Math.cos(n*.0011)*.025,hS.update(n*.001),Ns>0){Ns=Math.max(0,Ns-t*1.4),FS.opacity=Ns;const f=1+(1-Ns)*.65;er.scale.set(f,f,1)}if(qi&&(Ht.shadowMap.needsUpdate=!0,fu+=1,qi=!1),Ht.render(bs,_t),ca+=Math.min(.5,u/1e3),Do+=1,ca>=.5){const f=Do/ca;Ph.textContent=`${Math.round(f)} FPS`,Ph.dataset.perf=JSON.stringify({calls:Ht.info.render.calls,triangles:Ht.info.render.triangles,geometries:Ht.info.memory.geometries,textures:Ht.info.memory.textures,programs:Ht.info.programs?.length??0,dpr:xa[vr],shadowUpdates:fu,visited:nn.size,avgMs:Math.round(ca/Do*1e3)}),ca=0,Do=0}kh+=1,kh>15&&u<250&&vr<xa.length-1&&(Io+=u,mc+=1,Io>=2e3&&n-Hh>2500&&(Io/mc>36&&(vr+=1,Ht.setPixelRatio(xa[vr]),Hh=n),Io=0,mc=0))}requestAnimationFrame(wp);
