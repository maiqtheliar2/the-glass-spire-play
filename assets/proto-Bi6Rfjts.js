import{p as Ot,I as Yo,x as Ql,c as ii,P as bs,L as rp,m as ap,a as op,g as lp,e as Jr,b as cp,l as dp,u as ri,d as _t,t as up,i as Sh,f as gn,h as jl,j as hp,k as od,n as fp,o as pp,q as mp,r as gp,s as _p,T as xp,v as ec,w as tc}from"./loreLogs-C6LegIcw.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ld="188",dr={ROTATE:0,DOLLY:1,PAN:2},rr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vp=0,tu=1,Mp=2,na=1,Sp=2,Qr=3,Ds=0,_n=1,an=2,ur=0,ia=1,nc=2,nu=3,iu=4,yp=5,nr=100,Ep=101,bp=102,wp=103,Tp=104,Ap=200,Rp=201,Cp=202,Pp=203,yh=204,Eh=205,Lp=206,Dp=207,Ip=208,Np=209,Up=210,Fp=211,Op=212,zp=213,Bp=214,ic=0,sc=1,rc=2,ca=3,ac=4,oc=5,lc=6,cc=7,cd=0,kp=1,Hp=2,Bi=0,bh=1,wh=2,Th=3,dd=4,Ah=5,Rh=6,Ch=7,Ph=300,rs=301,Is=302,vo=303,Mo=304,da=1e3,ti=1001,dc=1002,ft=1003,ul=1004,su=1005,on=1006,Gp=1007,xr=1008,Pn=1009,Lh=1010,Dh=1011,ua=1012,ud=1013,Ei=1014,Hn=1015,bi=1016,hd=1017,fd=1018,vr=1020,Ih=35902,Nh=35899,Uh=1021,Fh=1022,mi=1023,Hi=1026,Fi=1027,Oh=1028,pd=1029,Ns=1030,md=1031,gd=1033,So=33776,yo=33777,Eo=33778,bo=33779,uc=35840,hc=35841,fc=35842,pc=35843,mc=36196,gc=37492,_c=37496,xc=37488,vc=37489,Do=37490,Mc=37491,Sc=37808,yc=37809,Ec=37810,bc=37811,wc=37812,Tc=37813,Ac=37814,Rc=37815,Cc=37816,Pc=37817,Lc=37818,Dc=37819,Ic=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,zc=36283,Bc=36284,Io=36285,kc=36286,Vp=3200,No=0,Wp=1,Oi="",Sn="srgb",Uo="srgb-linear",Fo="linear",lt="srgb",hl=7680,Xp=519,qp=512,Yp=513,$p=514,zh=515,Kp=516,Zp=517,Bh=518,kh=519,Jp=35044,ru="300 es",ni=2e3,ha=2001;function Qp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jp(){const n=fa("canvas");return n.style.display="block",n}const au={};function ou(...n){const e="THREE."+n.shift();console.log(e,...n)}function Hh(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=Hh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Hh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zi(...n){const e=n.join(" ");e in au||(au[e]=!0,ke(...n))}function em(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const tm={[ic]:ic,[rc]:lc,[ac]:ac,[ca]:oc,[sc]:sc,[lc]:rc,[cc]:cc,[oc]:ca};class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wo=Math.PI/180,Hc=180/Math.PI;function Aa(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function nm(n,e){return(n%e+e)%e}function fl(n,e,t){return(1-t)*n+t*e}function Gc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function _d(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function im(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=_d(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function sm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=_d(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const rm={DEG2RAD:wo};class De{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class as{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3],h=r[a+0],_=r[a+1],x=r[a+2],f=r[a+3];if(u!==f||l!==h||c!==_||d!==x){let m=l*h+c*_+d*x+u*f;m<0&&(h=-h,_=-_,x=-x,f=-f,m=-m);let p=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A,l=l*p+h*o,c=c*p+_*o,d=d*p+x*o,u=u*p+f*o}else{l=l*p+h*o,c=c*p+_*o,d=d*p+x*o,u=u*p+f*o;const S=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=S,c*=S,d*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=r[a],h=r[a+1],_=r[a+2],x=r[a+3];return e[t]=o*x+d*u+l*_-c*h,e[t+1]=l*x+d*h+c*u-o*_,e[t+2]=c*x+d*_+o*h-l*u,e[t+3]=d*x-o*u-l*h-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),u=o(r/2),h=l(i/2),_=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*_*x,this._y=c*_*u-h*d*x,this._z=c*d*x+h*_*u,this._w=c*d*u-h*_*x;break;case"YXZ":this._x=h*d*u+c*_*x,this._y=c*_*u-h*d*x,this._z=c*d*x-h*_*u,this._w=c*d*u+h*_*x;break;case"ZXY":this._x=h*d*u-c*_*x,this._y=c*_*u+h*d*x,this._z=c*d*x+h*_*u,this._w=c*d*u-h*_*x;break;case"ZYX":this._x=h*d*u-c*_*x,this._y=c*_*u+h*d*x,this._z=c*d*x-h*_*u,this._w=c*d*u+h*_*x;break;case"YZX":this._x=h*d*u+c*_*x,this._y=c*_*u+h*d*x,this._z=c*d*x-h*_*u,this._w=c*d*u-h*_*x;break;case"XZY":this._x=h*d*u-c*_*x,this._y=c*_*u-h*d*x,this._z=c*d*x+h*_*u,this._w=c*d*u+h*_*x;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(d-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(i>o&&i>u){const _=2*Math.sqrt(1+i-o-u);this._w=(d-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>u){const _=2*Math.sqrt(1+o-i-u);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+d)/_}else{const _=2*Math.sqrt(1+u-i-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+d)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pl=new N,lu=new as;class Ge{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],_=i[5],x=i[8],f=s[0],m=s[3],p=s[6],S=s[1],A=s[4],E=s[7],T=s[2],y=s[5],g=s[8];return r[0]=a*f+o*S+l*T,r[3]=a*m+o*A+l*y,r[6]=a*p+o*E+l*g,r[1]=c*f+d*S+u*T,r[4]=c*m+d*A+u*y,r[7]=c*p+d*E+u*g,r[2]=h*f+_*S+x*T,r[5]=h*m+_*A+x*y,r[8]=h*p+_*E+x*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,_=c*r-a*l,x=t*u+i*h+s*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const f=1/x;return e[0]=u*f,e[1]=(s*c-d*i)*f,e[2]=(o*i-s*a)*f,e[3]=h*f,e[4]=(d*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=_*f,e[7]=(i*l-c*t)*f,e[8]=(a*t-i*r)*f,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ml.makeScale(e,t)),this}rotate(e){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ml=new Ge,cu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){const n={enabled:!0,workingColorSpace:Uo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Uo]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:cu,fromXYZ:du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:cu,fromXYZ:du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}const tt=am();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gs;class om{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=fa("canvas")),Gs.width=e.width,Gs.height=e.height;const s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lm=0;class xd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gl(s[a].image)):r.push(gl(s[a]))}else r=gl(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?om.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let cm=0;const _l=new N;class Qt extends us{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,i=ti,s=ti,r=on,a=xr,o=mi,l=Pn,c=Qt.DEFAULT_ANISOTROPY,d=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Aa(),this.name="",this.source=new xd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case da:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case da:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Ph;Qt.DEFAULT_ANISOTROPY=1;class Tt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ke(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],_=l[5],x=l[9],f=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-f)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+f)<.1&&Math.abs(x+m)<.1&&Math.abs(c+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,E=(_+1)/2,T=(p+1)/2,y=(d+h)/4,g=(u+f)/4,b=(x+m)/4;return A>E&&A>T?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=y/i,r=g/i):E>T?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=y/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=g/r,s=b/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(u-f)*(u-f)+(h-d)*(h-d));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(u-f)/S,this.z=(h-d)/S,this.w=Math.acos((c+_+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dm extends us{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new xd(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends dm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gh extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class um extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class vt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,d,u,h,_,x,f,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,u,h,_,x,f,m)}set(e,t,i,s,r,a,o,l,c,d,u,h,_,x,f,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=_,p[7]=x,p[11]=f,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,_=a*u,x=o*d,f=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=_+x*c,t[5]=h-f*c,t[9]=-o*l,t[2]=f-h*c,t[6]=x+_*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,_=l*u,x=c*d,f=c*u;t[0]=h+f*o,t[4]=x*o-_,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=_*o-x,t[6]=f+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,_=l*u,x=c*d,f=c*u;t[0]=h-f*o,t[4]=-a*u,t[8]=x+_*o,t[1]=_+x*o,t[5]=a*d,t[9]=f-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,_=a*u,x=o*d,f=o*u;t[0]=l*d,t[4]=x*c-_,t[8]=h*c+f,t[1]=l*u,t[5]=f*c+h,t[9]=_*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,_=a*c,x=o*l,f=o*c;t[0]=l*d,t[4]=f-h*u,t[8]=x*u+_,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=_*u+x,t[10]=h-f*u}else if(e.order==="XZY"){const h=a*l,_=a*c,x=o*l,f=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+f,t[5]=a*d,t[9]=_*u-x,t[2]=x*u-_,t[6]=o*d,t[10]=f*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hm,e,fm)}lookAt(e,t,i){const s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ki.crossVectors(i,wn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ki.crossVectors(i,wn)),Ki.normalize(),Oa.crossVectors(wn,Ki),s[0]=Ki.x,s[4]=Oa.x,s[8]=wn.x,s[1]=Ki.y,s[5]=Oa.y,s[9]=wn.y,s[2]=Ki.z,s[6]=Oa.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],_=i[13],x=i[2],f=i[6],m=i[10],p=i[14],S=i[3],A=i[7],E=i[11],T=i[15],y=s[0],g=s[4],b=s[8],L=s[12],C=s[1],U=s[5],B=s[9],D=s[13],k=s[2],X=s[6],J=s[10],W=s[14],j=s[3],q=s[7],ee=s[11],Me=s[15];return r[0]=a*y+o*C+l*k+c*j,r[4]=a*g+o*U+l*X+c*q,r[8]=a*b+o*B+l*J+c*ee,r[12]=a*L+o*D+l*W+c*Me,r[1]=d*y+u*C+h*k+_*j,r[5]=d*g+u*U+h*X+_*q,r[9]=d*b+u*B+h*J+_*ee,r[13]=d*L+u*D+h*W+_*Me,r[2]=x*y+f*C+m*k+p*j,r[6]=x*g+f*U+m*X+p*q,r[10]=x*b+f*B+m*J+p*ee,r[14]=x*L+f*D+m*W+p*Me,r[3]=S*y+A*C+E*k+T*j,r[7]=S*g+A*U+E*X+T*q,r[11]=S*b+A*B+E*J+T*ee,r[15]=S*L+A*D+E*W+T*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],_=e[14],x=e[3],f=e[7],m=e[11],p=e[15],S=l*_-c*h,A=o*_-c*u,E=o*h-l*u,T=a*_-c*d,y=a*h-l*d,g=a*u-o*d;return t*(f*S-m*A+p*E)-i*(x*S-m*T+p*y)+s*(x*A-f*T+p*g)-r*(x*E-f*y+m*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],_=e[11],x=e[12],f=e[13],m=e[14],p=e[15],S=t*o-i*a,A=t*l-s*a,E=t*c-r*a,T=i*l-s*o,y=i*c-r*o,g=s*c-r*l,b=d*f-u*x,L=d*m-h*x,C=d*p-_*x,U=u*m-h*f,B=u*p-_*f,D=h*p-_*m,k=S*D-A*B+E*U+T*C-y*L+g*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/k;return e[0]=(o*D-l*B+c*U)*X,e[1]=(s*B-i*D-r*U)*X,e[2]=(f*g-m*y+p*T)*X,e[3]=(h*y-u*g-_*T)*X,e[4]=(l*C-a*D-c*L)*X,e[5]=(t*D-s*C+r*L)*X,e[6]=(m*E-x*g-p*A)*X,e[7]=(d*g-h*E+_*A)*X,e[8]=(a*B-o*C+c*b)*X,e[9]=(i*C-t*B-r*b)*X,e[10]=(x*y-f*E+p*S)*X,e[11]=(u*E-d*y-_*S)*X,e[12]=(o*L-a*U-l*b)*X,e[13]=(t*U-i*L+s*b)*X,e[14]=(f*A-x*T-m*S)*X,e[15]=(d*T-u*A+h*S)*X,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,_=r*d,x=r*u,f=a*d,m=a*u,p=o*u,S=l*c,A=l*d,E=l*u,T=i.x,y=i.y,g=i.z;return s[0]=(1-(f+p))*T,s[1]=(_+E)*T,s[2]=(x-A)*T,s[3]=0,s[4]=(_-E)*y,s[5]=(1-(h+p))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(x+A)*g,s[9]=(m-S)*g,s[10]=(1-(h+f))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length();const o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);const c=1/a,d=1/o,u=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=d,$n.elements[5]*=d,$n.elements[6]*=d,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ni,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),_=(i+s)/(i-s);let x,f;if(l)x=r/(a-r),f=a*r/(a-r);else if(o===ni)x=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===ha)x=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ni,l=!1){const c=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),_=-(i+s)/(i-s);let x,f;if(l)x=1/(a-r),f=a/(a-r);else if(o===ni)x=-2/(a-r),f=-(a+r)/(a-r);else if(o===ha)x=-1/(a-r),f=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Vs=new N,$n=new vt,hm=new N(0,0,0),fm=new N(1,1,1),Ki=new N,Oa=new N,wn=new N,uu=new vt,hu=new as;class Gi{constructor(e=0,t=0,i=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,_),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hu.setFromEuler(this),this.setFromQuaternion(hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class vd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pm=0;const fu=new N,Ws=new as,Ti=new vt,za=new N,Hr=new N,mm=new N,gm=new as,pu=new N(1,0,0),mu=new N(0,1,0),gu=new N(0,0,1),_u={type:"added"},_m={type:"removed"},Xs={type:"childadded",child:null},xl={type:"childremoved",child:null};let vl=!0,Ml=!0;class In extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new N,t=new Gi,i=new as,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new Ge}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=Ml,this.matrixWorldNeedsUpdate=!1,this.layers=new vd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(pu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return fu.copy(e).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?za.copy(e):za.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Hr,za,this.up):Ti.lookAt(za,Hr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_u),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_u),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),_=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),_.length>0&&(i.animations=_),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml=e}}In.DEFAULT_UP=new N(0,1,0);class pt extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xm={type:"move"};class Sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const f of e.hand.values()){const m=t.getJointPose(f,i),p=this._getHandJoint(c,f);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),_=.02,x=.005;c.inputState.pinching&&h>_+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=_-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},gs={h:0,s:0,l:0};function yl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=nm(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=yl(a,r,e+1/3),this.g=yl(a,r,e),this.b=yl(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){const i=Vh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return tt.workingToColorSpace(rn.copy(this),e),Math.round(Ke(rn.r*255,0,255))*65536+Math.round(Ke(rn.g*255,0,255))*256+Math.round(Ke(rn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(rn.copy(this),t);const i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Sn){tt.workingToColorSpace(rn.copy(this),e);const t=rn.r,i=rn.g,s=rn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(gs),Kn.s===0&&(Kn.h=gs.h),gs.s===0&&(gs.h=Kn.h);const i=fl(Kn.h,gs.h,t),s=fl(Kn.s,gs.s,t),r=fl(Kn.l,gs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Ye;Ye.NAMES=Vh;class Md{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new Md(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vm extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Zn=new N,Ai=new N,El=new N,Ri=new N,qs=new N,Ys=new N,xu=new N,bl=new N,wl=new N,Tl=new N,Al=new Tt,Rl=new Tt,Cl=new Tt;class ts{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zn.subVectors(e,t),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zn.subVectors(s,t),Ai.subVectors(i,t),El.subVectors(e,t);const a=Zn.dot(Zn),o=Zn.dot(Ai),l=Zn.dot(El),c=Ai.dot(Ai),d=Ai.dot(El),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,_=(c*l-o*d)*h,x=(a*d-o*l)*h;return r.set(1-_-x,x,_)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,i),Cl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Rl,r.y),a.addScaledVector(Cl,r.z),a}static isFrontFacing(e,t,i,s){return Zn.subVectors(i,t),Ai.subVectors(e,t),Zn.cross(Ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Zn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ts.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ts.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ts.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ts.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ts.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;qs.subVectors(s,i),Ys.subVectors(r,i),bl.subVectors(e,i);const l=qs.dot(bl),c=Ys.dot(bl);if(l<=0&&c<=0)return t.copy(i);wl.subVectors(e,s);const d=qs.dot(wl),u=Ys.dot(wl);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(qs,a);Tl.subVectors(e,r);const _=qs.dot(Tl),x=Ys.dot(Tl);if(x>=0&&_<=x)return t.copy(r);const f=_*c-l*x;if(f<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Ys,o);const m=d*x-_*u;if(m<=0&&u-d>=0&&_-x>=0)return xu.subVectors(r,s),o=(u-d)/(u-d+(_-x)),t.copy(s).addScaledVector(xu,o);const p=1/(m+f+h);return a=f*p,o=h*p,t.copy(i).addScaledVector(qs,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ra{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Gr),ka.subVectors(this.max,Gr),$s.subVectors(e.a,Gr),Ks.subVectors(e.b,Gr),Zs.subVectors(e.c,Gr),!Pl(Mm,$s,Ks,Zs,ka)))return!1;Zi.subVectors(Ks,$s),Ji.subVectors(Zs,Ks),_s.subVectors($s,Zs);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-_s.z,_s.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,_s.z,0,-_s.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-_s.y,_s.x,0];return Pl(t,$s,Ks,Zs,ka)?(Ha.crossVectors(Zi,Ji),t=[Ha.x,Ha.y,Ha.z],Pl(t,$s,Ks,Zs,ka)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ci=[new N,new N,new N,new N,new N,new N,new N,new N],Jn=new N,Ba=new Ra,$s=new N,Ks=new N,Zs=new N,Zi=new N,Ji=new N,_s=new N,Gr=new N,ka=new N,Ha=new N,xs=new N,Mm=[1,0,0,0,1,0,0,0,1];function Pl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);const o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),d=i.dot(xs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Ft=new N,Ga=new De;let Sm=0;class Mi extends us{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jp,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?_d(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):im(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):sm(e,this.array)}}class Wh extends Mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xh extends Mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class It extends Mi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const ym=new Ra,Vr=new N,Ll=new N;class Sd{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ym.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);const t=Vr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Vr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Ll)),this.expandByPoint(Vr.copy(e.center).sub(Ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Em=0;const zn=new vt,Dl=new In,Js=new N,Tn=new Ra,Wr=new Ra,li=new N,Va=new N,Wa=new N;class Gn extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qp(e)?Xh:Wh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ra);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Va.addVectors(this.boundingBox.min,Tn.min),Wa.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Va.addVectors(Tn.min,Wr.min),Wa.addVectors(Tn.max,Wr.max),Tn.expandByPoint(Va),Tn.expandByPoint(Wa)):(Tn.expandByPoint(Wr.min),Tn.expandByPoint(Wr.max))}Tn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)li.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(li));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)li.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(e,c),li.add(Js)),s=Math.max(s,i.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new N,l[L]=new N;const d=new N,u=new N,h=new N,_=new De,x=new De,f=new De,m=new N,p=new N;function S(L,C,U){c[L]=c[C]=c[U]=1,d.fromBufferAttribute(i,L),u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),_.fromBufferAttribute(r,L),x.fromBufferAttribute(r,C),f.fromBufferAttribute(r,U),u.sub(d),h.sub(d),x.sub(_),f.sub(_);const B=1/(x.x*f.y-f.x*x.y);isFinite(B)&&(m.copy(u).multiplyScalar(f.y).addScaledVector(h,-x.y).multiplyScalar(B),p.copy(h).multiplyScalar(x.x).addScaledVector(u,-f.x).multiplyScalar(B),o[L].add(m),o[C].add(m),o[U].add(m),l[L].add(p),l[C].add(p),l[U].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,C=A.length;L<C;++L){const U=A[L],B=U.start,D=U.count;for(let k=B,X=Math.min(e.count,B+D);k<X;k+=3)S(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const E=new N,T=new N,y=new N,g=new N;function b(L){y.fromBufferAttribute(s,L),g.copy(y);const C=o[L];E.copy(C),E.sub(y.multiplyScalar(y.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),T.crossVectors(g,C);const B=T.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,B)}for(let L=0,C=i.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,_=i.count;h<_;h++)i.setXYZ(h,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,d=new N,u=new N;if(e)for(let h=0,_=e.count;h<_;h+=3){const x=e.getX(h+0),f=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,f),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(f,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,_=t.count;h<_;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let _=0,x=0;for(let f=0,m=l.length;f<m;f++){o.isInterleavedBufferAttribute?_=l[f]*o.data.stride+o.offset:_=l[f]*d;for(let p=0;p<d;p++)h[x++]=c[_++]}return new Mi(h,d,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],_=e(h,i);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const _=c[u];d.push(_.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,_=u.length;h<_;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new N,bm=new N,wm=new Ge;class Ii{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Il.subVectors(i,t).cross(bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||wm.getNormalMatrix(e),s=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Tm=0;class Cr extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Aa(),this.name="",this.type="Material",this.blending=ia,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=Eh,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ii().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Pi=new N,Nl=new N,Xa=new N,qa=new N;class yd{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nl.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),qa.copy(this.origin).sub(Nl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),d=Math.abs(1-a*a);let u,h,_,x;if(d>0)if(u=a*l-o,h=a*o-l,x=r*d,u>=0)if(h>=-x)if(h<=x){const f=1/d;u*=f,h*=f,_=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),_=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),_=-u*u+h*(h+2*l)+c;else h<=-x?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),_=-u*u+h*(h+2*l)+c):h<=x?(u=0,h=Math.min(Math.max(-r,-l),r),_=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),_=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),_=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nl).addScaledVector(Xa,h),_}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);const i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,_=e.z-a.z,x=t.x-a.x,f=t.y-a.y,m=t.z-a.z,p=i.x-a.x,S=i.y-a.y,A=i.z-a.z,E=Math.abs(l),T=Math.abs(c),y=Math.abs(d);let g,b,L,C,U,B,D,k,X,J,W,j;if(E>=T&&E>=y?(L=l,B=u,X=x,j=p,l>=0?(g=c,b=d,C=h,U=_,D=f,k=m,J=S,W=A):(g=d,b=c,C=_,U=h,D=m,k=f,J=A,W=S)):T>=y?(L=c,B=h,X=f,j=S,c>=0?(g=d,b=l,C=_,U=u,D=m,k=x,J=A,W=p):(g=l,b=d,C=u,U=_,D=x,k=m,J=p,W=A)):(L=d,B=_,X=m,j=A,d>=0?(g=l,b=c,C=u,U=h,D=x,k=f,J=p,W=S):(g=c,b=l,C=h,U=u,D=f,k=x,J=S,W=p)),L===0)return null;const q=g/L,ee=b/L,Me=1/L,ye=C-q*B,Ze=U-ee*B,Z=D-q*X,ge=k-ee*X,be=J-q*j,Le=W-ee*j,_e=be*ge-Le*Z,He=ye*Le-Ze*be,Nt=Z*Ze-ge*ye;if(s){if(_e<0||He<0||Nt<0)return null}else if((_e<0||He<0||Nt<0)&&(_e>0||He>0||Nt>0))return null;const Ne=_e+He+Nt;if(Ne===0)return null;const ot=Me*(_e*B+He*X+Nt*j);return(Ne>0?ot<0:ot>0)?null:this.at(ot/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st extends Cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vu=new vt,vs=new yd,Ya=new Sd,Mu=new N,$a=new N,Ka=new N,Za=new N,Su=new N,yu=new N,Eu=new N,Ja=new De,Qa=new De,ja=new De,Ul=new Tt,eo=new Tt,bu=new N,to=new N;class xe extends In{constructor(e=new Gn,t=new st){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){eo.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(Ul.fromBufferAttribute(a[c],t),o?eo.addScaledVector(Ul,u):eo.addScaledVector(Ul.sub(i),u))}i.add(eo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Ya.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ya,Mu)===null||vs.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(vu.copy(r).invert(),vs.copy(e.ray).applyMatrix4(vu),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,f=h.length;x<f;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,_.start),A=Math.min(o.count,Math.min(m.start+m.count,_.start+_.count));for(let E=S,T=A;E<T;E+=3){const y=o.getX(E),g=o.getX(E+1),b=o.getX(E+2);s=no(this,p,e,i,c,d,u,y,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,_.start),f=Math.min(o.count,_.start+_.count);for(let m=x,p=f;m<p;m+=3){const S=o.getX(m),A=o.getX(m+1),E=o.getX(m+2);s=no(this,a,e,i,c,d,u,S,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,f=h.length;x<f;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,_.start),A=Math.min(l.count,Math.min(m.start+m.count,_.start+_.count));for(let E=S,T=A;E<T;E+=3){const y=E,g=E+1,b=E+2;s=no(this,p,e,i,c,d,u,y,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,_.start),f=Math.min(l.count,_.start+_.count);for(let m=x,p=f;m<p;m+=3){const S=m,A=m+1,E=m+2;s=no(this,a,e,i,c,d,u,S,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Am(n,e,t,i,s,r,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ds,o),l===null)return null;to.copy(o),to.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(to);return c<t.near||c>t.far?null:{distance:c,point:to.clone(),object:n}}function no(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,$a),n.getVertexAttribute("position",l,Ka),n.getVertexAttribute("position",c,Za);const d=Am(n,e,t,i,$a,Ka,Za,bu);if(d){const u=new N;ts.getBarycoord(bu,$a,Ka,Za,u),s&&(n.getVertexAttribute("uv",o,Ja),n.getVertexAttribute("uv",l,Qa),n.getVertexAttribute("uv",c,ja),d.uv=new De().addScaledVector(Ja,u.x).addScaledVector(Qa,u.y).addScaledVector(ja,u.z)),r&&(n.getVertexAttribute("uv1",o,Ja),n.getVertexAttribute("uv1",l,Qa),n.getVertexAttribute("uv1",c,ja),d.uv1=new De().addScaledVector(Ja,u.x).addScaledVector(Qa,u.y).addScaledVector(ja,u.z)),a&&(n.getVertexAttribute("normal",o,Su),n.getVertexAttribute("normal",l,yu),n.getVertexAttribute("normal",c,Eu),d.normal=new N().addScaledVector(Su,u.x).addScaledVector(yu,u.y).addScaledVector(Eu,u.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new N,materialIndex:0};ts.getNormal($a,Ka,Za,h.normal),d.face=h,d.barycoord=u}return d}class Rm extends Qt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=ft,d=ft,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ms=new Sd,Cm=new De(.5,.5),io=new N;class pa{constructor(e=new Ii,t=new Ii,i=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ni,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],_=r[7],x=r[8],f=r[9],m=r[10],p=r[11],S=r[12],A=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,_-d,p-x,T-S).normalize(),s[1].setComponents(c+a,_+d,p+x,T+S).normalize(),s[2].setComponents(c+o,_+u,p+f,T+A).normalize(),s[3].setComponents(c-o,_-u,p-f,T-A).normalize(),i)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,_-h,p-m,T-E).normalize();else if(s[4].setComponents(c-l,_-h,p-m,T-E).normalize(),t===ni)s[5].setComponents(c+l,_+h,p+m,T+E).normalize();else if(t===ha)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const t=Cm.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(io.x=s.normal.x>0?e.max.x:e.min.x,io.y=s.normal.y>0?e.max.y:e.min.y,io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wu=new vt;class Ed{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new pa),i[s].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new pa),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Ed().copy(this)}}class qh extends Qt{constructor(e=[],t=rs,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pm extends Qt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mr extends Qt{constructor(e,t,i=Ei,s,r,a,o=ft,l=ft,c,d=Hi,u=1){if(d!==Hi&&d!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Yh extends Mr{constructor(e,t=Ei,i=rs,s,r,a=ft,o=ft,l,c=Hi){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $h extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class mt extends Gn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,_=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(u,2));function x(f,m,p,S,A,E,T,y,g,b,L){const C=E/g,U=T/b,B=E/2,D=T/2,k=y/2,X=g+1,J=b+1;let W=0,j=0;const q=new N;for(let ee=0;ee<J;ee++){const Me=ee*U-D;for(let ye=0;ye<X;ye++){const Ze=ye*C-B;q[f]=Ze*S,q[m]=Me*A,q[p]=k,c.push(q.x,q.y,q.z),q[f]=0,q[m]=0,q[p]=y>0?1:-1,d.push(q.x,q.y,q.z),u.push(ye/g),u.push(1-ee/b),W+=1}}for(let ee=0;ee<b;ee++)for(let Me=0;Me<g;Me++){const ye=h+Me+X*ee,Ze=h+Me+X*(ee+1),Z=h+(Me+1)+X*(ee+1),ge=h+(Me+1)+X*ee;l.push(ye,Ze,ge),l.push(Ze,Z,ge),j+=6}o.addGroup(_,j,L),_+=j,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ut extends Gn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],_=[];let x=0;const f=[],m=i/2;let p=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(_,2));function S(){const E=new N,T=new N;let y=0;const g=(t-e)/i;for(let b=0;b<=r;b++){const L=[],C=b/r,U=C*(t-e)+e;for(let B=0;B<=s;B++){const D=B/s,k=D*l+o,X=Math.sin(k),J=Math.cos(k);T.x=U*X,T.y=-C*i+m,T.z=U*J,u.push(T.x,T.y,T.z),E.set(X,g,J).normalize(),h.push(E.x,E.y,E.z),_.push(D,1-C),L.push(x++)}f.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){const C=f[L][b],U=f[L+1][b],B=f[L+1][b+1],D=f[L][b+1];(e>0||L!==0)&&(d.push(C,U,D),y+=3),(t>0||L!==r-1)&&(d.push(U,B,D),y+=3)}c.addGroup(p,y,0),p+=y}function A(E){const T=x,y=new De,g=new N;let b=0;const L=E===!0?e:t,C=E===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*C,0),h.push(0,C,0),_.push(.5,.5),x++;const U=x;for(let B=0;B<=s;B++){const k=B/s*l+o,X=Math.cos(k),J=Math.sin(k);g.x=L*J,g.y=m*C,g.z=L*X,u.push(g.x,g.y,g.z),h.push(0,C,0),y.x=X*.5+.5,y.y=J*.5*C+.5,_.push(y.x,y.y),x++}for(let B=0;B<s;B++){const D=T+B,k=U+B;E===!0?d.push(k,k+1,D):d.push(k+1,k,D),b+=3}c.addGroup(p,b,E===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ht extends Gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,_=[],x=[],f=[],m=[];for(let p=0;p<d;p++){const S=p*h-a;for(let A=0;A<c;A++){const E=A*u-r;x.push(E,-S,0),f.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const A=S+c*p,E=S+c*(p+1),T=S+1+c*(p+1),y=S+1+c*p;_.push(A,E,y),_.push(E,T,y)}this.setIndex(_),this.setAttribute("position",new It(x,3)),this.setAttribute("normal",new It(f,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ca extends Gn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/s,_=new N,x=new De;for(let f=0;f<=s;f++){for(let m=0;m<=i;m++){const p=r+m/i*a;_.x=u*Math.cos(p),_.y=u*Math.sin(p),l.push(_.x,_.y,_.z),c.push(0,0,1),x.x=(_.x/t+1)/2,x.y=(_.y/t+1)/2,d.push(x.x,x.y)}u+=h}for(let f=0;f<s;f++){const m=f*(i+1);for(let p=0;p<i;p++){const S=p+m,A=S,E=S+i+1,T=S+i+2,y=S+1;o.push(A,E,y),o.push(E,T,y)}}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Pa extends Gn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new N,h=new N,_=[],x=[],f=[],m=[];for(let p=0;p<=i;p++){const S=[],A=p/i,E=a+A*o,T=e*Math.cos(E),y=Math.sqrt(e*e-T*T);let g=0;p===0&&a===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){const L=b/t,C=s+L*r;u.x=-y*Math.cos(C),u.y=T,u.z=y*Math.sin(C),x.push(u.x,u.y,u.z),h.copy(u).normalize(),f.push(h.x,h.y,h.z),m.push(L+g,1-A),S.push(c++)}d.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){const A=d[p][S+1],E=d[p][S],T=d[p+1][S],y=d[p+1][S+1];(p!==0||a>0)&&_.push(A,E,y),(p!==i-1||l<Math.PI)&&_.push(E,T,y)}this.setIndex(_),this.setAttribute("position",new It(x,3)),this.setAttribute("normal",new It(f,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pr extends Gn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],u=[],h=new N,_=new N,x=new N;for(let f=0;f<=i;f++){const m=a+f/i*o;for(let p=0;p<=s;p++){const S=p/s*r;_.x=(e+t*Math.cos(m))*Math.cos(S),_.y=(e+t*Math.cos(m))*Math.sin(S),_.z=t*Math.sin(m),c.push(_.x,_.y,_.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),x.subVectors(_,h).normalize(),d.push(x.x,x.y,x.z),u.push(p/s),u.push(f/i)}}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){const p=(s+1)*f+m-1,S=(s+1)*(f-1)+m-1,A=(s+1)*(f-1)+m,E=(s+1)*f+m;l.push(p,S,E),l.push(S,A,E)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Sr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Tu(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function hn(n){const e={};for(let t=0;t<n.length;t++){const i=Sr(n[t]);for(const s in i)e[s]=i[s]}return e}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Dm={clone:Sr,merge:hn};var Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Us extends Cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new De().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Um extends Us{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $o extends Cr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yt extends Cr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=cd,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fm extends Cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Om extends Cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Fl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Au(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Au(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Au(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class zm{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const _=c[u],x=c[u+1];if(_.global&&(_.lastIndex=0),_.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Bm=new zm;class bd{constructor(e){this.manager=e!==void 0?e:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}bd.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qs=new WeakMap;class km extends bd{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Fl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Qs.get(a);u===void 0&&(u=[],Qs.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=fa("img");function l(){d(),t&&t(this);const u=Qs.get(this)||[];for(let h=0;h<u.length;h++){const _=u[h];_.onLoad&&_.onLoad(this)}Qs.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),Fl.remove(`image:${e}`);const h=Qs.get(this)||[];for(let _=0;_<h.length;_++){const x=h[_];x.onError&&x.onError(u)}Qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Hm extends bd{constructor(e){super(e)}load(e,t,i,s){const r=new Qt,a=new km(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class wd extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Gm extends wd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ol=new vt,Ru=new N,Cu=new N;class Zh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pa,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ru),Cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ol,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ha||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const so=new N,ro=new as,ci=new N;class Jh extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(so,ro,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(so,ro,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Qi=new N,Pu=new De,Lu=new De;class ei extends Jh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hc*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Lu),t.subVectors(Lu,Pu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Vm extends Zh{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}}class Wm extends wd{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Td extends Jh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xm extends Zh{constructor(){super(new Td(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qm extends wd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Xm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const js=-90,er=1;class Ad extends In{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ei(js,er,e,t);s.layers=this.layers,this.add(s);const r=new ei(js,er,e,t);r.layers=this.layers,this.add(r);const a=new ei(js,er,e,t);a.layers=this.layers,this.add(a);const o=new ei(js,er,e,t);o.layers=this.layers,this.add(o);const l=new ei(js,er,e,t);l.layers=this.layers,this.add(l);const c=new ei(js,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,_),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Ym extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Du=new vt;class $m{constructor(e,t,i=0,s=1/0){this.ray=new yd(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new vd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Du.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(e,t=!0,i=[]){return Vc(e,this,i,t),i.sort(Iu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Vc(e[s],this,i,t);return i.sort(Iu),i}}function Iu(n,e){return n.distance-e.distance}function Vc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Vc(r[a],e,t,!0)}}class Nu{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Km extends us{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Uu(n,e,t,i){const s=Zm(i);switch(t){case Uh:return n*e;case Oh:return n*e/s.components*s.byteLength;case pd:return n*e/s.components*s.byteLength;case Ns:return n*e*2/s.components*s.byteLength;case md:return n*e*2/s.components*s.byteLength;case Fh:return n*e*3/s.components*s.byteLength;case mi:return n*e*4/s.components*s.byteLength;case gd:return n*e*4/s.components*s.byteLength;case So:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hc:case pc:return Math.max(n,16)*Math.max(e,8)/4;case uc:case fc:return Math.max(n,8)*Math.max(e,8)/2;case mc:case gc:case xc:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:case Do:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zc:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Io:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zm(n){switch(n){case Pn:case Lh:return{byteLength:1,components:1};case ua:case Dh:case bi:return{byteLength:2,components:1};case hd:case fd:return{byteLength:2,components:4};case Ei:case ud:case Hn:return{byteLength:4,components:1};case Ih:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ld}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ld);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qh(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jm(n){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,_=n.createBuffer();n.bindBuffer(c,_),n.bufferData(c,d,u),l.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=n.HALF_FLOAT;else if(d instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){const u=c.array,h=c.updateRanges;if(n.bindBuffer(d,l),h.length===0)n.bufferSubData(d,0,u);else{h.sort(s);let _=0;for(let x=1;x<h.length;x++){const f=h[_],m=h[x];m.start<=f.start+f.count+1?f.count=Math.max(f.count,m.start+m.count-f.start):(++_,h[_]=m)}h.length=_+1;for(let x=0,f=h.length;x<f;x++){const m=h[x];n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V0=`#ifdef USE_ANISOTROPY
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,Z0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform float backgroundBlurriness;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
}`,r_=`#define DISTANCE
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
}`,a_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define MATCAP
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
}`,g_=`#define MATCAP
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
}`,__=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,v_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,y_=`#define STANDARD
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
}`,E_=`#define TOON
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
}`,b_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,P_=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Qm,alphahash_pars_fragment:jm,alphamap_fragment:e0,alphamap_pars_fragment:t0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:d0,iridescence_fragment:u0,bumpmap_pars_fragment:h0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:_0,color_pars_fragment:x0,color_pars_vertex:v0,color_vertex:M0,common:S0,defaultnormal_vertex:y0,displacementmap_pars_vertex:E0,displacementmap_vertex:b0,emissivemap_fragment:w0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:V0,envmap_vertex:I0,fog_vertex:N0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:B0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:H0,lights_pars_begin:G0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:$0,lights_physical_pars_fragment:K0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:Q0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:ag,map_particle_pars_fragment:og,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:dg,morphcolor_vertex:ug,morphnormal_vertex:hg,morphtarget_pars_vertex:fg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:_g,normal_pars_vertex:xg,normal_vertex:vg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:bg,opaque_fragment:wg,packing:Tg,premultiplied_alpha_fragment:Ag,project_vertex:Rg,dithering_fragment:Cg,dithering_pars_fragment:Pg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Ng,shadowmap_vertex:Ug,shadowmask_pars_fragment:Fg,skinbase_vertex:Og,skinning_pars_vertex:zg,skinning_vertex:Bg,skinnormal_vertex:kg,specularmap_fragment:Hg,specularmap_pars_fragment:Gg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:qg,uv_pars_fragment:Yg,uv_pars_vertex:$g,uv_vertex:Kg,worldpos_vertex:Zg,background_vert:Jg,background_frag:Qg,backgroundCube_vert:jg,backgroundCube_frag:e_,cube_vert:t_,cube_frag:n_,depth_vert:i_,depth_frag:s_,distance_vert:r_,distance_frag:a_,equirect_vert:o_,equirect_frag:l_,linedashed_vert:c_,linedashed_frag:d_,meshbasic_vert:u_,meshbasic_frag:h_,meshlambert_vert:f_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:__,meshnormal_frag:x_,meshphong_vert:v_,meshphong_frag:M_,meshphysical_vert:S_,meshphysical_frag:y_,meshtoon_vert:E_,meshtoon_frag:b_,points_vert:w_,points_frag:T_,shadow_vert:A_,shadow_frag:R_,sprite_vert:C_,sprite_frag:P_};class Rd extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mt(5,5,5),r=new Us({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ur});r.uniforms.tEquirect.value=t;const a=new xe(s,r),o=t.minFilter;return t.minFilter===xr&&(t.minFilter=on),new Ad(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class jh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ad(1,10,null),this._boxMesh=new xe(new mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===rs||e.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Oo(n,e,t){return new Rd(n,{minFilter:xr,generateMipmaps:e,type:bi,colorSpace:Uo,depthBuffer:t})}function Lr(n,e,t){return new Us({name:n,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:_n,blending:ur,depthTest:!1,depthWrite:!1})}function Fu(n){return Lr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ou(n){return Lr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const L_=256,zu=256,D_=512;class I_{constructor(e){this._cubeMapGenerator=new jh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Gc(6/r),16),L_),o=Math.min(2*a,zu),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Oo(a,!1,!1),i.texture.minFilter=on);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=N_());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===rs||e.mapping===Is?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Gc(s),zu),D_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function N_(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const me={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},hi={basic:{uniforms:hn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:hn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:hn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:hn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:hn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:hn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:hn([me.points,me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:hn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:hn([me.common,me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:hn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:hn([me.sprite,me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:hn([me.common,me.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:hn([me.lights,me.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};hi.physical={uniforms:hn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const ao={r:0,b:0,g:0},U_=new vt,ef=new Ge;ef.set(-1,0,0,0,1,0,0,0,1);function F_(n,e,t,i,s,r){const a=new Ye(0);let o=s===!0?0:1,l,c,d=null,u=0,h=null,_=new WeakMap,x=null;function f(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){const g=y.mapping;(g===rs||g===Is||g===vo||g===Mo)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(T):y=e.get(y)}return y}function m(T){const y=T.background;let g=_.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},_.set(T,g));const b=T.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==b){const L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new I_(n)),g.renderTarget=x.fromTexture(y,b,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function p(T){let y=!1;const g=f(T);g===null?A(a,o):g&&g.isColor&&(A(g,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(T,y){const g=f(y);g&&g.isCubeTexture?(c===void 0&&(c=new xe(new mt(1,1,1),new Us({name:"BackgroundCubeMaterial",uniforms:Sr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ef),c.material.toneMapped=tt.getTransfer(g.colorSpace)!==lt,(d!==g||u!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=g,u=g.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new xe(new Ht(2,2),new Us({name:"BackgroundMaterial",uniforms:Sr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=tt.getTransfer(g.colorSpace)!==lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||u!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=g,u=g.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,y){T.getRGB(ao,Kh(n)),t.buffers.color.setClear(ao.r,ao.g,ao.b,y,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:p,addToRenderList:S,dispose:E}}function O_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(U,B,D,k,X){let J=!1;const W=u(U,k,D,B);r!==W&&(r=W,c(r.object)),J=_(U,k,D,X),J&&x(U,k,D,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,E(U,B,D,k),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function d(U){return n.deleteVertexArray(U)}function u(U,B,D,k){const X=k.wireframe===!0;let J=i[B.id];J===void 0&&(J={},i[B.id]=J);const W=U.isInstancedMesh===!0?U.id:0;let j=J[W];j===void 0&&(j={},J[W]=j);let q=j[D.id];q===void 0&&(q={},j[D.id]=q);let ee=q[X];return ee===void 0&&(ee=h(l()),q[X]=ee),ee}function h(U){const B=[],D=[],k=[];for(let X=0;X<t;X++)B[X]=0,D[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:k,object:U,attributes:{},index:null}}function _(U,B,D,k){const X=r.attributes,J=B.attributes;let W=0;const j=D.getAttributes();for(const q in j)if(j[q].location>=0){const Me=X[q];let ye=J[q];if(ye===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(ye=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(ye=U.instanceColor)),Me===void 0||Me.attribute!==ye||ye&&Me.data!==ye.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function x(U,B,D,k){const X={},J=B.attributes;let W=0;const j=D.getAttributes();for(const q in j)if(j[q].location>=0){let Me=J[q];Me===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Me=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Me=U.instanceColor));const ye={};ye.attribute=Me,Me&&Me.data&&(ye.data=Me.data),X[q]=ye,W++}r.attributes=X,r.attributesNum=W,r.index=k}function f(){const U=r.newAttributes;for(let B=0,D=U.length;B<D;B++)U[B]=0}function m(U){p(U,0)}function p(U,B){const D=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;D[U]=1,k[U]===0&&(n.enableVertexAttribArray(U),k[U]=1),X[U]!==B&&(n.vertexAttribDivisor(U,B),X[U]=B)}function S(){const U=r.newAttributes,B=r.enabledAttributes;for(let D=0,k=B.length;D<k;D++)B[D]!==U[D]&&(n.disableVertexAttribArray(D),B[D]=0)}function A(U,B,D,k,X,J,W){W===!0?n.vertexAttribIPointer(U,B,D,X,J):n.vertexAttribPointer(U,B,D,k,X,J)}function E(U,B,D,k){f();const X=k.attributes,J=D.getAttributes(),W=B.defaultAttributeValues;for(const j in J){const q=J[j];if(q.location>=0){let ee=X[j];if(ee===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){const Me=ee.normalized,ye=ee.itemSize,Ze=e.get(ee);if(Ze===void 0)continue;const Z=Ze.buffer,ge=Ze.type,be=Ze.bytesPerElement,Le=ge===n.INT||ge===n.UNSIGNED_INT||ee.gpuType===ud;if(ee.isInterleavedBufferAttribute){const _e=ee.data,He=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Nt=ee.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ne=0;Ne<q.locationSize;Ne++)p(q.location+Ne,_e.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ne=0;Ne<q.locationSize;Ne++)m(q.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ne=0;Ne<q.locationSize;Ne++)A(q.location+Ne,ye/q.locationSize,ge,Me,He*be,(Nt+ye/q.locationSize*Ne)*be,Le)}else{if(ee.isInstancedBufferAttribute){for(let _e=0;_e<q.locationSize;_e++)p(q.location+_e,ee.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<q.locationSize;_e++)m(q.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let _e=0;_e<q.locationSize;_e++)A(q.location+_e,ye/q.locationSize,ge,Me,ye*be,ye/q.locationSize*_e*be,Le)}}else if(W!==void 0){const Me=W[j];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(q.location,Me);break;case 3:n.vertexAttrib3fv(q.location,Me);break;case 4:n.vertexAttrib4fv(q.location,Me);break;default:n.vertexAttrib1fv(q.location,Me)}}}}S()}function T(){L();for(const U in i){const B=i[U];for(const D in B){const k=B[D];for(const X in k){const J=k[X];for(const W in J)d(J[W].object),delete J[W];delete k[X]}}delete i[U]}}function y(U){if(i[U.id]===void 0)return;const B=i[U.id];for(const D in B){const k=B[D];for(const X in k){const J=k[X];for(const W in J)d(J[W].object),delete J[W];delete k[X]}}delete i[U.id]}function g(U){for(const B in i){const D=i[B];for(const k in D){const X=D[k];if(X[U.id]===void 0)continue;const J=X[U.id];for(const W in J)d(J[W].object),delete J[W];delete X[U.id]}}}function b(U){for(const B in i){const D=i[B],k=U.isInstancedMesh===!0?U.id:0,X=D[k];if(X!==void 0){for(const J in X){const W=X[J];for(const j in W)d(W[j].object),delete W[j];delete X[J]}delete D[k],Object.keys(D).length===0&&delete i[B]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:f,enableAttribute:m,disableUnusedAttributes:S}}function z_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let _=0;_<d;_++)h+=c[_];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function B_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==mi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const b=g===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Pn&&g!==Hn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(ke("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:_,maxVertexTextures:x,maxTextureSize:f,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:E,maxSamples:T,samples:y}}function k_(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Ii,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const _=u.length!==0||h||i!==0||s;return s=h,i=u.length,_},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,_){const x=u.clippingPlanes,f=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?d(null):c();else{const S=r?0:i,A=S*4;let E=p.clippingState||null;l.value=E,E=d(x,h,A,_);for(let T=0;T!==A;++T)E[T]=t[T];p.clippingState=E,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,_,x){const f=u!==null?u.length:0;let m=null;if(f!==0){if(m=l.value,x!==!0||m===null){const p=_+f*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,E=_;A!==f;++A,E+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,m}}const Bu=256,H_=3,G_=20,tf=256,nf=16,V_=3,W_=new N,X_=new Ye;class zo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=W_}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,_=l.autoClearDepth,x=l.autoClearStencil,f=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(e.background=l.getClearColor(X_));const m=new Ad(i,s,d);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=_,l.autoClearStencil=x,e.background=f,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bu,Gc(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Is?this._setSize(e.image.length===0?Bu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Oo(e,!1,!1),i=Math.log2(e)-H_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Oo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=q_(),this._integrationMaterial=Y_());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nf);for(let a=0;a<=i;a++){const o=zo.lodToRoughness(a,i);if(a>i-V_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(tf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$_());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function q_(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tf}u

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
	`)}function Y_(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nf}},`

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
	`)}function $_(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G_}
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
	`)}function K_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,_=!1){return h==null?null:_?a(h):r(h)}function r(h){if(h&&h.isTexture){const _=h.mapping;if(_===vo||_===Mo)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const f=new Rd(x.height);return f.fromEquirectangularTexture(n,h),e.set(h,f),h.addEventListener("dispose",c),o(f.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const _=h.mapping,x=_===vo||_===Mo,f=_===rs||_===Is;if(x||f){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new zo(n)),m=x?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const S=h.image;return x&&S&&S.height>0||f&&S&&l(S)?(i===null&&(i=new zo(n)),m=x?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,_){return _===vo?h.mapping=rs:_===Mo&&(h.mapping=Is),h}function l(h){let _=0;const x=6;for(let f=0;f<x;f++)h[f]!==void 0&&_++;return _===x}function c(h){const _=h.target;_.removeEventListener("dispose",c);const x=e.get(_);x!==void 0&&(e.delete(_),x.dispose())}function d(h){const _=h.target;_.removeEventListener("dispose",d);const x=t.get(_);x!==void 0&&(t.delete(_),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Z_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&zi("WebGLRenderer: "+i+" extension not supported."),s}}}function J_(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);const f=r.get(x);f&&(e.remove(f),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,f){return s[f.id]!==void 0||(f.addEventListener("dispose",o),s[f.id]=new WeakRef(f),a.register(f,f.id,f),t.memory.geometries++),f}function d(x){const f=x.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function u(x){const f=x.index,m=x.attributes.position;let p=0;if(m===void 0)return;const S=f!==null?f.count:m.count-1,A=m.count>=65535?Xh:Wh,E=new A(Math.ceil(S/3)*6,1),T=E.array;if(f!==null){const g=f.array;p=f.version;for(let b=0,L=0;b<S;b+=3){const C=g[b+0],U=g[b+1],B=g[b+2];T[L++]=C,T[L++]=U,T[L++]=U,T[L++]=B,T[L++]=B,T[L++]=C}}else{p=m.version;for(let g=0,b=0;g<S;g+=3){const L=g+0,C=g+1,U=g+2;T[b++]=L,T[b++]=C,T[b++]=C,T[b++]=U,T[b++]=U,T[b++]=L}}E.version=p;const y=r.get(x);y&&e.remove(y),r.set(x,E)}function h(x){const f=r.get(x);if(f){const m=x.index;m!==null&&f.version<m.version&&u(x)}else u(x);return r.get(x)}function _(){for(const x in s){const f=s[x].deref();f!==void 0&&l(f)}}return{get:c,update:d,getWireframeAttribute:h,dispose:_}}function Q_(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*a),t.update(h,i,1)}function c(u,h,_){_!==0&&(n.drawElementsInstanced(i,h,r,u*a,_),t.update(h,i,_))}function d(u,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,_);let f=0;for(let m=0;m<_;m++)f+=h[m];t.update(f,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function j_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ex(n,e,t){const i=new WeakMap,s=new Tt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let L=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;_===!0&&(A=1),x===!0&&(A=2),f===!0&&(A=3);let E=o.attributes.position.count*A,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*T*4*u),g=new Gh(y,E,T,u);g.type=Hn,g.needsUpdate=!0;const b=A*4;for(let C=0;C<u;C++){const U=m[C],B=p[C],D=S[C],k=E*T*4*C;for(let X=0;X<U.count;X++){const J=X*b;_===!0&&(s.fromBufferAttribute(U,X),y[k+J+0]=s.x,y[k+J+1]=s.y,y[k+J+2]=s.z,y[k+J+3]=0),x===!0&&(s.fromBufferAttribute(B,X),y[k+J+4]=s.x,y[k+J+5]=s.y,y[k+J+6]=s.z,y[k+J+7]=0),f===!0&&(s.fromBufferAttribute(D,X),y[k+J+8]=s.x,y[k+J+9]=s.y,y[k+J+10]=s.z,y[k+J+11]=D.itemSize===4?s.w:1)}}h={count:u,texture:g,size:new De(E,T)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let f=0;f<c.length;f++)_+=c[f];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function tx(n,e,t,i,s){let r=new WeakMap;function a(c){const d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const _=c.skeleton;r.get(_)!==d&&(_.update(),r.set(_,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const nx={[bh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[dd]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function ix(n,e,t,i,s,r){const a=new vi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new Gn;d.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new It([0,2,0,0,2,0],2));const u=new Um({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new xe(d,u),_=new Td(-1,1,1,-1,0,1);let x=null,f=null,m=!1,p,S=null,A=[],E=!1,T=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let b=0;b<A.length;b++){const L=A[b];L.setSize&&L.setSize(y,g)}},this.setEffects=function(y){A=y,E=A.length>0&&A[0].isRenderPass===!0;const g=a.width,b=a.height;A.length>0&&o===null&&(o=new vi(g,b,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new vi(g,b,{type:bi,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&A.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Mr(g,b),r===!0&&(c.format=Fi,c.type=vr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<A.length;C++){const U=A[C];U.setSize&&U.setSize(g,b),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===Bi&&A.length===0)return!1;if(S=g,g!==null){const b=g.width,L=g.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return E===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=Bi,!0},this.hasRenderPass=function(){return E},this.end=function(y){y.toneMapping=p,m=!0;const g=performance.now(),b=(g-T)/1e3;T=g;let L=a,C=o;for(let U=0;U<A.length;U++){const B=A[U];B.enabled!==!1&&(B.render(y,C,L,b),B.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(x!==y.outputColorSpace||f!==y.toneMapping){x=y.outputColorSpace,f=y.toneMapping,u.defines={},tt.getTransfer(x)===lt&&(u.defines.SRGB_TRANSFER="");const U=nx[f];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(S),y.render(h,_),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const sf=new Qt,rf=new Mr(1,1),af=new Yh(1),of=new Gh,lf=new um,cf=new qh,ku=[],Hu=[],Gu=new Float32Array(16),Vu=new Float32Array(9),Wu=new Float32Array(4);function Dr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ko(n,e){let t=Hu[e];t===void 0&&(t=new Int32Array(e),Hu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function lx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;Wu.set(i),n.uniformMatrix2fv(this.addr,!1,Wu),Vt(t,i)}}function cx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;Vu.set(i),n.uniformMatrix3fv(this.addr,!1,Vu),Vt(t,i)}}function dx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;Gu.set(i),n.uniformMatrix4fv(this.addr,!1,Gu),Vt(t,i)}}function ux(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function fx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function mx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function _x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function Zo(n){return n.version===0&&(n.compareFunction=kh,n.needsUpdate=!0),n}function vx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Zo(rf):r=sf,t.setTexture2D(e||r,s)}function Mx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||lf,s)}function Sx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Zo(af):r=cf,t.setTextureCube(e||r,s)}function yx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||of,s)}function Ex(n){switch(n){case 5126:return sx;case 35664:return rx;case 35665:return ax;case 35666:return ox;case 35674:return lx;case 35675:return cx;case 35676:return dx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return _x;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return yx}}function bx(n,e){n.uniform1fv(this.addr,e)}function wx(n,e){const t=Dr(e,this.size,2);n.uniform2fv(this.addr,t)}function Tx(n,e){const t=Dr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ax(n,e){const t=Dr(e,this.size,4);n.uniform4fv(this.addr,t)}function Rx(n,e){const t=Dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cx(n,e){const t=Dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Px(n,e){const t=Dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lx(n,e){n.uniform1iv(this.addr,e)}function Dx(n,e){n.uniform2iv(this.addr,e)}function Ix(n,e){n.uniform3iv(this.addr,e)}function Nx(n,e){n.uniform4iv(this.addr,e)}function Ux(n,e){n.uniform1uiv(this.addr,e)}function Fx(n,e){n.uniform2uiv(this.addr,e)}function Ox(n,e){n.uniform3uiv(this.addr,e)}function zx(n,e){n.uniform4uiv(this.addr,e)}function Bx(n,e,t){const i=this.cache,s=e.length,r=Ko(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Zo(rf):a=sf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function kx(n,e,t){const i=this.cache,s=e.length,r=Ko(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||lf,r[a])}function Hx(n,e,t){const i=this.cache,s=e.length,r=Ko(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Zo(af):a=cf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Gx(n,e,t){const i=this.cache,s=e.length,r=Ko(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||of,r[a])}function Vx(n){switch(n){case 5126:return bx;case 35664:return wx;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ix;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return Ox;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}class Wx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ex(t.type)}}class Xx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vx(t.type)}}class qx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const zl=/(\w+)(\])?(\[|\.)?/g;function Xu(n,e){n.seq.push(e),n.map[e.id]=e}function Yx(n,e,t){const i=n.name,s=i.length;for(zl.lastIndex=0;;){const r=zl.exec(i),a=zl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xu(t,c===void 0?new Wx(o,n,e):new Xx(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new qx(o),Xu(t,u)),t=u}}}class To{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yx(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function qu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $x=37297;let Kx=0;function Zx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Yu=new Ge;function Jx(n){tt._getMatrix(Yu,tt.workingColorSpace,n);const e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Fo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $u(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zx(n.getShaderSource(e),o)}else return r}function Qx(n,e){const t=Jx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jx={[bh]:"Linear",[wh]:"Reinhard",[Th]:"Cineon",[dd]:"ACESFilmic",[Rh]:"AgX",[Ch]:"Neutral",[Ah]:"Custom"};function ev(n,e){const t=jx[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oo=new N;function tv(){tt.getLuminanceCoefficients(oo);const n=oo.x.toFixed(4),e=oo.y.toFixed(4),t=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function iv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function jr(n){return n!==""}function Ku(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(rv,av)}function av(n,e){const t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wc(t)}const ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(n){return n.replace(ov,lv)}function lv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const cv={[na]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function dv(n){return cv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const uv={[Is]:"ENVMAP_MODE_REFRACTION"};function hv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fv={[cd]:"ENVMAP_BLENDING_MULTIPLY",[kp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function pv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fv[n.combine]||"ENVMAP_BLENDING_NONE"}function mv(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=dv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=hv(t),u=pv(t),h=nv(t),_=iv(r),x=s.createProgram();let f,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jr).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(f=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Bi?ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Qx("linearToOutputTexel",t.outputColorSpace),tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=Wc(a),a=Ku(a,t),a=Zu(a,t),o=Wc(o),o=Ku(o,t),o=Zu(o,t),a=Ju(a),o=Ju(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,f=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=p+f+a,A=p+m+o,E=qu(s,s.VERTEX_SHADER,S),T=qu(s,s.FRAGMENT_SHADER,A);s.attachShader(x,E),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(C){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(T)||"",k=U.trim(),X=B.trim(),J=D.trim();let W=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,T);else{const q=$u(s,E,"vertex"),ee=$u(s,T,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+q+`
`+ee)}else k!==""?ke("WebGLProgram: Program Info Log:",k):(X===""||J==="")&&(j=!1);j&&(C.diagnostics={runnable:W,programLog:k,vertexShader:{log:X,prefix:f},fragmentShader:{log:J,prefix:m}})}s.deleteShader(E),s.deleteShader(T),g=new To(s,x),b=sv(s,x)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,$x)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}let gv=0;class _v{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new xv(e),t.set(e,i)),i}}class xv{constructor(e){this.id=gv++,this.code=e,this.usedTimes=0}}function vv(n){return n===Ns||n===Do||n===Io}function Mv(n,e,t,i,s,r){const a=new vd,o=new _v,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,L,C,U,B){const D=C.fog,k=U.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=e.get(g.envMap||X,J),j=h[g.type];let q=i.precision;g.precision!==null&&(q=i.getMaxPrecision(g.precision),q!==g.precision&&ke("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));const ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Me=ee!==void 0?ee.length:0;let ye=0;k.morphAttributes.position!==void 0&&(ye=1),k.morphAttributes.normal!==void 0&&(ye=2),k.morphAttributes.color!==void 0&&(ye=3);let Ze,Z,ge,be;if(j){const pe=hi[j];Ze=pe.vertexShader,Z=pe.fragmentShader}else{Ze=g.vertexShader,Z=g.fragmentShader;const pe=o.getVertexShaderStage(g),We=o.getFragmentShaderStage(g);o.update(g,pe,We),ge=pe.id,be=We.id}const Le=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),He=U.isInstancedMesh===!0,Nt=U.isBatchedMesh===!0,Ne=!!g.map,ot=!!g.matcap,Mt=!!W,Qe=Mt&&W.isPMREMTexture===!0,$t=!!g.aoMap,Rt=!!g.lightMap,Nn=!!g.bumpMap&&g.wireframe===!1,St=!!g.normalMap,Xn=!!g.displacementMap,Kt=!!g.emissiveMap,bn=!!g.metalnessMap,Un=!!g.roughnessMap,Fn=g.anisotropy>0,I=g.clearcoat>0,On=g.diffuseRoughness>0,yt=g.dispersion>0,Et=g.retroreflectivity>0,le=g.iridescence>0,zt=g.sheen>0,Ue=g.transmission>0,Be=Fn&&!!g.anisotropyMap,w=I&&!!g.clearcoatMap,v=I&&!!g.clearcoatNormalMap,O=I&&!!g.clearcoatRoughnessMap,te=On&&!!g.diffuseRoughnessMap,Q=le&&!!g.iridescenceMap,ae=le&&!!g.iridescenceThicknessMap,ce=zt&&!!g.sheenColorMap,$=zt&&!!g.sheenRoughnessMap,K=!!g.specularMap,oe=!!g.specularColorMap,Ee=!!g.specularIntensityMap,R=Ue&&!!g.transmissionMap,Y=Ue&&!!g.thicknessMap,ne=!!g.gradientMap,se=!!g.alphaMap,he=g.alphaTest>0,fe=!!g.alphaHash,Fe=!!g.extensions;let ie=Bi;g.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Ve=Qe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Re={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:Ze,fragmentShader:Z,defines:g.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Nt,batchingColor:Nt&&U._colorsTexture!==null,instancing:He,instancingColor:He&&U.instanceColor!==null,instancingMorph:He&&U.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ne,matcap:ot,envMap:Mt,envMapMode:Mt&&W.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Ve.length-1:null,envMapSize:Qe?Ve[0].width:null,aoMap:$t,lightMap:Rt,bumpMap:Nn,normalMap:St,displacementMap:Xn,emissiveMap:Kt,normalMapObjectSpace:St&&g.normalMapType===Wp,normalMapTangentSpace:St&&g.normalMapType===No,packedNormalMap:St&&g.normalMapType===No&&vv(g.normalMap.format),metalnessMap:bn,roughnessMap:Un,anisotropy:Fn,anisotropyMap:Be,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:On,diffuseRoughnessMap:te,dispersion:yt,retroreflection:Et,iridescence:le,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:zt,sheenColorMap:ce,sheenRoughnessMap:$,specularMap:K,specularColorMap:oe,specularIntensityMap:Ee,transmission:Ue,transmissionMap:R,thicknessMap:Y,gradientMap:ne,opaque:g.transparent===!1&&g.blending===ia&&g.alphaToCoverage===!1,alphaMap:se,alphaTest:he,alphaHash:fe,combine:g.combine,mapUv:Ne&&_(g.map.channel),aoMapUv:$t&&_(g.aoMap.channel),lightMapUv:Rt&&_(g.lightMap.channel),bumpMapUv:Nn&&_(g.bumpMap.channel),normalMapUv:St&&_(g.normalMap.channel),displacementMapUv:Xn&&_(g.displacementMap.channel),emissiveMapUv:Kt&&_(g.emissiveMap.channel),metalnessMapUv:bn&&_(g.metalnessMap.channel),roughnessMapUv:Un&&_(g.roughnessMap.channel),anisotropyMapUv:Be&&_(g.anisotropyMap.channel),clearcoatMapUv:w&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&_(g.sheenRoughnessMap.channel),specularMapUv:K&&_(g.specularMap.channel),specularColorMapUv:oe&&_(g.specularColorMap.channel),specularIntensityMapUv:Ee&&_(g.specularIntensityMap.channel),transmissionMapUv:R&&_(g.transmissionMap.channel),thicknessMapUv:Y&&_(g.thicknessMap.channel),alphaMapUv:se&&_(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(St||Fn),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Ne||se),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&St===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:ye,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ne&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===lt,decodeVideoTextureEmissive:Kt&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===an,flipSided:g.side===_n,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Fe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&g.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function f(g){const b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)b.push(L),b.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){const b=h[g.type];let L;if(b){const C=hi[b];L=Dm.clone(C.uniforms)}else L=g.uniforms;return L}function A(g,b){let L=d.get(b);return L!==void 0?++L.usedTimes:(L=new mv(n,b,g,s),c.push(L),d.set(b,L)),L}function E(g){if(--g.usedTimes===0){const b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:S,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:y}}function Sv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ju(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function eh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function o(h,_,x,f,m,p){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:_,material:x,materialVariant:a(h),groupOrder:f,renderOrder:h.renderOrder,z:m,group:p},n[e]=S):(S.id=h.id,S.object=h,S.geometry=_,S.material=x,S.materialVariant=a(h),S.groupOrder=f,S.renderOrder=h.renderOrder,S.z=m,S.group=p),e++,S}function l(h,_,x,f,m,p,S){S.reversedDepth===!0&&(m=-m);const A=o(h,_,x,f,m,p);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):t.push(A)}function c(h,_,x,f,m,p){const S=o(h,_,x,f,m,p);x.transmission>0?i.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function d(h,_){t.length>1&&t.sort(h||yv),i.length>1&&i.sort(_||ju),s.length>1&&s.sort(_||ju)}function u(){for(let h=e,_=n.length;h<_;h++){const x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function Ev(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new eh,n.set(i,[a])):s>=r.length?(a=new eh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function bv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ye};break;case"SpotLight":t={position:new N,direction:new N,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function wv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Tv=0;function Av(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rv(n){const e=new bv,t=wv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new vt,a=new vt;function o(c){let d=0,u=0,h=0,_=0,x=0,f=0,m=0,p=0,S=0,A=0,E=0,T=0,y=0,g=0,b=0,L=0;c.sort(Av);for(let U=0,B=c.length;U<B;U++){const D=c[U],k=D.color,X=D.intensity,J=D.distance;let W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ns?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=k.r*X,u+=k.g*X,h+=k.b*X;else if(D.isSunLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=ee,i.sunShadowMap[x]=W;const Me=q.getViewportCount();for(let ye=0;ye<Me;ye++)i.sunShadowMatrix[f+ye]=q.getMatrix(ye),i.sunShadowCascade[f+ye]=q._cascadeData[ye];f+=Me,x++}i.sun[_]=j,_++}else if(D.isDirectionalLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=D.shadow.matrix,T++}i.directional[m]=j,m++}else if(D.isSpotLight){const j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(k).multiplyScalar(X),j.distance=J,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[S]=j;const q=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,q.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[S]=q.matrix,D.castShadow){const ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.spotShadow[S]=ee,i.spotShadowMap[S]=W,g++}S++}else if(D.isRectAreaLight){const j=e.get(D);j.color.copy(k).multiplyScalar(X),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=j,A++}else if(D.isPointLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,i.pointShadow[p]=ee,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=D.shadow.matrix,y++}i.point[p]=j,p++}else if(D.isHemisphereLight){const j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(X),j.groundColor.copy(D.groundColor).multiplyScalar(X),i.hemi[E]=j,E++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const C=i.hash;(C.sunLength!==_||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==S||C.rectAreaLength!==A||C.hemiLength!==E||C.numSunShadows!==x||C.numDirectionalShadows!==T||C.numPointShadows!==y||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(i.sun.length=_,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=p,i.hemi.length=E,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=f,i.sunShadowCascade.length=f,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,C.sunLength=_,C.directionalLength=m,C.pointLength=p,C.spotLength=S,C.rectAreaLength=A,C.hemiLength=E,C.numSunShadows=x,C.numDirectionalShadows=T,C.numPointShadows=y,C.numSpotShadows=g,C.numSpotMaps=b,i.version=Tv++)}function l(c,d){let u=0,h=0,_=0,x=0,f=0,m=0;const p=d.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const E=c[S];if(E.isSunLight){const T=i.sun[u];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),u++}else if(E.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(E.isSpotLight){const T=i.spot[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),x++}else if(E.isRectAreaLight){const T=i.rectArea[f];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),f++}else if(E.isPointLight){const T=i.point[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),_++}else if(E.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function th(n){const e=new Rv(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cv(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new th(n),e.set(s,[o])):r>=a.length?(o=new th(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`,Dv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Iv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],nh=new vt,Xr=new N,Bl=new N;function Nv(n,e,t){let i=new pa;const s=new De,r=new De,a=new Tt,o=new Fm,l=new Om,c={},d=t.maxTextureSize,u={[Ds]:_n,[_n]:Ds,[an]:an},h=new Us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Pv,fragmentShader:Lv}),_=h.clone();_.defines.HORIZONTAL_PASS=1;const x=new Gn;x.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const f=new xe(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let p=this.type;this.render=function(y,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Sp&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);const L=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ur),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const D=p!==this.type;D&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(X=>X.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,X=y.length;k<X;k++){const J=y[k],W=J.shadow;if(W===void 0){ke("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const j=W.getFrameExtents();s.multiply(j),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/j.y),s.y=r.y*j.y,W.mapSize.y=r.y));const q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Qr){if(J.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new vi(s.x,s.y,{format:Ns,type:bi,minFilter:on,magFilter:on,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new Mr(s.x,s.y,Hn),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=Hi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ft,W.map.depthTexture.magFilter=ft}else J.isPointLight?(W.map=new Rd(s.x),W.map.depthTexture=new Yh(s.x,Ei)):(W.map=new vi(s.x,s.y),W.map.depthTexture=new Mr(s.x,s.y,Ei)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=Hi,this.type===na?(W.map.depthTexture.compareFunction=q?Bh:zh,W.map.depthTexture.minFilter=on,W.map.depthTexture.magFilter=on):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ft,W.map.depthTexture.magFilter=ft);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const ee=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,b);const Me=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let ye=0;ye<ee;ye++){const Ze=W.getCamera(ye);if(J.isPointLight){const Z=W.camera,ge=W.matrix,be=J.distance||Z.far;be!==Z.far&&(Z.far=be,Z.updateProjectionMatrix()),Xr.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Xr),Bl.copy(Z.position),Bl.add(Dv[ye]),Z.up.copy(Iv[ye]),Z.lookAt(Bl),Z.updateMatrixWorld(),ge.makeTranslation(-Xr.x,-Xr.y,-Xr.z),nh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(nh,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(W.map),n.clear());const Z=W.getViewport(ye);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}i=W.getFrustum(ye),E(g,b,Ze,J,Me,this.type)}W.isPointLightShadow!==!0&&this.type===Qr&&S(W,b),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,U)};function S(y,g){const b=e.update(f);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,_.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),y.mapPass===null?y.mapPass=new vi(s.x,s.y,{format:Ns,type:bi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,b,h,f,null),_.uniforms.shadow_pass.value=y.mapPass.texture,_.uniforms.resolution.value.set(y.map.width,y.map.height),_.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,b,_,f,null)}function A(y,g,b,L){let C=null;const U=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const B=C.uuid,D=g.uuid;let k=c[B];k===void 0&&(k={},c[B]=k);let X=k[D];X===void 0&&(X=C.clone(),k[D]=X,g.addEventListener("dispose",T)),C=X}if(C.visible=g.visible,C.wireframe=g.wireframe,L===Qr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const B=n.properties.get(C);B.light=b}return C}function E(y,g,b,L,C,U){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===Qr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const k=e.update(y),X=y.material;if(Array.isArray(X)){const J=k.groups;for(let W=0,j=J.length;W<j;W++){const q=J[W],ee=X[q.materialIndex];if(ee&&ee.visible){const Me=A(y,ee,L,U);y.onBeforeShadow(n,y,g,b,k,Me,q),n.renderBufferDirect(b,null,k,Me,y,q),y.onAfterShadow(n,y,g,b,k,Me,q)}}}else if(X.visible){const J=A(y,X,L,U);y.onBeforeShadow(n,y,g,b,k,J,null),n.renderBufferDirect(b,null,k,J,y,null),y.onAfterShadow(n,y,g,b,k,J,null)}}const D=y.children;for(let k=0,X=D.length;k<X;k++)E(D[k],g,b,L,C,U)}function T(y){y.target.removeEventListener("dispose",T);for(const b in c){const L=c[b],C=y.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Uv(n,e){function t(){let R=!1;const Y=new Tt;let ne=null;const se=new Tt(0,0,0,0);return{setMask:function(he){ne!==he&&!R&&(n.colorMask(he,he,he,he),ne=he)},setLocked:function(he){R=he},setClear:function(he,fe,Fe,ie,Ve){Ve===!0&&(he*=ie,fe*=ie,Fe*=ie),Y.set(he,fe,Fe,ie),se.equals(Y)===!1&&(n.clearColor(he,fe,Fe,ie),se.copy(Y))},reset:function(){R=!1,ne=null,se.set(-1,0,0,0)}}}function i(){let R=!1,Y=!1,ne=null,se=null,he=null;return{setReversed:function(fe){if(Y!==fe){const Fe=e.get("EXT_clip_control");fe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Y=fe;const ie=he;he=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(fe){fe?_e(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(fe){ne!==fe&&!R&&(n.depthMask(fe),ne=fe)},setFunc:function(fe){if(Y&&(fe=tm[fe]),se!==fe){switch(fe){case ic:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case ca:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=fe}},setLocked:function(fe){R=fe},setClear:function(fe){he!==fe&&(he=fe,Y&&(fe=1-fe),n.clearDepth(fe))},reset:function(){R=!1,ne=null,se=null,he=null,Y=!1}}}function s(){let R=!1,Y=null,ne=null,se=null,he=null,fe=null,Fe=null,ie=null,Ve=null;return{setTest:function(Re){R||(Re?_e(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Re){Y!==Re&&!R&&(n.stencilMask(Re),Y=Re)},setFunc:function(Re,pe,We){(ne!==Re||se!==pe||he!==We)&&(n.stencilFunc(Re,pe,We),ne=Re,se=pe,he=We)},setOp:function(Re,pe,We){(fe!==Re||Fe!==pe||ie!==We)&&(n.stencilOp(Re,pe,We),fe=Re,Fe=pe,ie=We)},setLocked:function(Re){R=Re},setClear:function(Re){Ve!==Re&&(n.clearStencil(Re),Ve=Re)},reset:function(){R=!1,Y=null,ne=null,se=null,he=null,fe=null,Fe=null,ie=null,Ve=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let d={},u={},h={},_=new WeakMap,x=[],f=null,m=!1,p=null,S=null,A=null,E=null,T=null,y=null,g=null,b=new Ye(0,0,0),L=0,C=!1,U=null,B=null,D=null,k=null,X=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=j>=2);let ee=null,Me={};const ye=n.getParameter(n.SCISSOR_BOX),Ze=n.getParameter(n.VIEWPORT),Z=new Tt().fromArray(ye),ge=new Tt().fromArray(Ze);function be(R,Y,ne,se){const he=new Uint8Array(4),fe=n.createTexture();n.bindTexture(R,fe),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ne;Fe++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(Y+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return fe}const Le={};Le[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(ca),St(!1),Xn(tu),_e(n.CULL_FACE),Rt(ur);function _e(R){d[R]!==!0&&(n.enable(R),d[R]=!0)}function He(R){d[R]!==!1&&(n.disable(R),d[R]=!1)}function Nt(R,Y){return R===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Y&&h[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),h[n.DRAW_FRAMEBUFFER]=Y,h[n.READ_FRAMEBUFFER]=Y,!0):h[R]===Y?!1:(n.bindFramebuffer(R,Y),h[R]=Y,!0)}function Ne(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),h[R]||null}function ot(R,Y){let ne=x,se=!1;if(R){ne=_.get(Y),ne===void 0&&(ne=[],_.set(Y,ne));const he=R.textures;if(ne.length!==he.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Fe=he.length;fe<Fe;fe++)ne[fe]=n.COLOR_ATTACHMENT0+fe;ne.length=he.length,se=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,se=!0);se&&n.drawBuffers(ne)}function Mt(R){return f!==R?(n.useProgram(R),f=R,!0):!1}const Qe={[nr]:n.FUNC_ADD,[Ep]:n.FUNC_SUBTRACT,[bp]:n.FUNC_REVERSE_SUBTRACT};Qe[wp]=n.MIN,Qe[Tp]=n.MAX;const $t={[Ap]:n.ZERO,[Rp]:n.ONE,[Cp]:n.SRC_COLOR,[yh]:n.SRC_ALPHA,[Up]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Lp]:n.DST_ALPHA,[Pp]:n.ONE_MINUS_SRC_COLOR,[Eh]:n.ONE_MINUS_SRC_ALPHA,[Np]:n.ONE_MINUS_DST_COLOR,[Dp]:n.ONE_MINUS_DST_ALPHA,[Fp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Bp]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(R,Y,ne,se,he,fe,Fe,ie,Ve,Re){if(R===ur){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(_e(n.BLEND),m=!0),R!==yp){if(R!==p||Re!==C){if((S!==nr||T!==nr)&&(n.blendEquation(n.FUNC_ADD),S=nr,T=nr),Re)switch(R){case ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nc:n.blendFunc(n.ONE,n.ONE);break;case nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",R);break}else switch(R){case ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nu:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",R);break}A=null,E=null,y=null,g=null,b.set(0,0,0),L=0,p=R,C=Re}return}he=he||Y,fe=fe||ne,Fe=Fe||se,(Y!==S||he!==T)&&(n.blendEquationSeparate(Qe[Y],Qe[he]),S=Y,T=he),(ne!==A||se!==E||fe!==y||Fe!==g)&&(n.blendFuncSeparate($t[ne],$t[se],$t[fe],$t[Fe]),A=ne,E=se,y=fe,g=Fe),(ie.equals(b)===!1||Ve!==L)&&(n.blendColor(ie.r,ie.g,ie.b,Ve),b.copy(ie),L=Ve),p=R,C=!1}function Nn(R,Y){R.side===an?He(n.CULL_FACE):_e(n.CULL_FACE);let ne=R.side===_n;Y&&(ne=!ne),St(ne),R.blending===ia&&R.transparent===!1?Rt(ur):Rt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);const se=R.stencilWrite;o.setTest(se),se&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),bn(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(R){U!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),U=R)}function Xn(R){R!==vp?(_e(n.CULL_FACE),R!==B&&(R===tu?n.cullFace(n.BACK):R===Mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),B=R}function Kt(R){R!==D&&(W&&n.lineWidth(R),D=R)}function bn(R,Y,ne){R?(_e(n.POLYGON_OFFSET_FILL),(k!==Y||X!==ne)&&(k=Y,X=ne,a.getReversed()&&(Y=-Y,ne=-ne),n.polygonOffset(Y,ne))):He(n.POLYGON_OFFSET_FILL)}function Un(R){R?_e(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Fn(R){R===void 0&&(R=n.TEXTURE0+J-1),ee!==R&&(n.activeTexture(R),ee=R)}function I(R,Y,ne){ne===void 0&&(ee===null?ne=n.TEXTURE0+J-1:ne=ee);let se=Me[ne];se===void 0&&(se={type:void 0,texture:void 0},Me[ne]=se),(se.type!==R||se.texture!==Y)&&(ee!==ne&&(n.activeTexture(ne),ee=ne),n.bindTexture(R,Y||Le[R]),se.type=R,se.texture=Y)}function On(){const R=Me[ee];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function le(){try{n.texSubImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function zt(){try{n.texSubImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function w(){try{n.texStorage2D(...arguments)}catch(R){it("WebGLState:",R)}}function v(){try{n.texStorage3D(...arguments)}catch(R){it("WebGLState:",R)}}function O(){try{n.texImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function te(){try{n.texImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function Q(R){return u[R]!==void 0?u[R]:n.getParameter(R)}function ae(R,Y){u[R]!==Y&&(n.pixelStorei(R,Y),u[R]=Y)}function ce(R){Z.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function $(R){ge.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ge.copy(R))}function K(R,Y){let ne=c.get(Y);ne===void 0&&(ne=new WeakMap,c.set(Y,ne));let se=ne.get(R);se===void 0&&(se=n.getUniformBlockIndex(Y,R.name),n.uniformBlockBinding(Y,se,se),ne.set(R,se))}function oe(R,Y,ne){const he=c.get(Y).get(R);l[he]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,ne),l[he]=ne)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},ee=null,Me={},h={},l={},_=new WeakMap,x=[],f=null,m=!1,p=null,S=null,A=null,E=null,T=null,y=null,g=null,b=new Ye(0,0,0),L=0,C=!1,U=null,B=null,D=null,k=null,X=null,Z.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:He,bindFramebuffer:Nt,getBoundFramebuffer:Ne,drawBuffers:ot,useProgram:Mt,setBlending:Rt,setMaterial:Nn,setFlipSided:St,setCullFace:Xn,setLineWidth:Kt,setPolygonOffset:bn,setScissorTest:Un,activeTexture:Fn,bindTexture:I,unbindTexture:On,compressedTexImage2D:yt,compressedTexImage3D:Et,texImage2D:O,texImage3D:te,pixelStorei:ae,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:oe,texStorage2D:w,texStorage3D:v,texSubImage2D:le,texSubImage3D:zt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Be,scissor:ce,viewport:$,reset:Ee}}function Fv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,d=new WeakMap,u=new Set;let h;const _=new WeakMap,x=new Set,f=new FinalizationRegistry(w=>x.delete(w));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return m?new OffscreenCanvas(w,v):fa("canvas")}function S(w,v,O){let te=1;const Q=Be(w);if((Q.width>O||Q.height>O)&&(te=O/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ae=Math.floor(te*Q.width),ce=Math.floor(te*Q.height);h===void 0&&(h=p(ae,ce));const $=v?p(ae,ce):h;return $.width=ae,$.height=ce,$.getContext("2d").drawImage(w,0,0,ae,ce),ke("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+ce+")."),$}else return"data"in w&&ke("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function A(w){return w.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function E(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,v,O,te,Q,ae=!1){if(w!==null){if(n[w]!==void 0)return n[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===n.RED&&(O===n.FLOAT&&($=n.R32F),O===n.HALF_FLOAT&&($=n.R16F),O===n.UNSIGNED_BYTE&&($=n.R8),O===n.UNSIGNED_SHORT&&ce&&($=ce.R16_EXT),O===n.SHORT&&ce&&($=ce.R16_SNORM_EXT)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.R8UI),O===n.UNSIGNED_SHORT&&($=n.R16UI),O===n.UNSIGNED_INT&&($=n.R32UI),O===n.BYTE&&($=n.R8I),O===n.SHORT&&($=n.R16I),O===n.INT&&($=n.R32I)),v===n.RG&&(O===n.FLOAT&&($=n.RG32F),O===n.HALF_FLOAT&&($=n.RG16F),O===n.UNSIGNED_BYTE&&($=n.RG8),O===n.UNSIGNED_SHORT&&ce&&($=ce.RG16_EXT),O===n.SHORT&&ce&&($=ce.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RG8UI),O===n.UNSIGNED_SHORT&&($=n.RG16UI),O===n.UNSIGNED_INT&&($=n.RG32UI),O===n.BYTE&&($=n.RG8I),O===n.SHORT&&($=n.RG16I),O===n.INT&&($=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGB8UI),O===n.UNSIGNED_SHORT&&($=n.RGB16UI),O===n.UNSIGNED_INT&&($=n.RGB32UI),O===n.BYTE&&($=n.RGB8I),O===n.SHORT&&($=n.RGB16I),O===n.INT&&($=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGBA8UI),O===n.UNSIGNED_SHORT&&($=n.RGBA16UI),O===n.UNSIGNED_INT&&($=n.RGBA32UI),O===n.BYTE&&($=n.RGBA8I),O===n.SHORT&&($=n.RGBA16I),O===n.INT&&($=n.RGBA32I)),v===n.RGB&&(O===n.UNSIGNED_SHORT&&ce&&($=ce.RGB16_EXT),O===n.SHORT&&ce&&($=ce.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),v===n.RGBA){const K=ae?Fo:tt.getTransfer(Q);O===n.FLOAT&&($=n.RGBA32F),O===n.HALF_FLOAT&&($=n.RGBA16F),O===n.UNSIGNED_BYTE&&($=K===lt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&ce&&($=ce.RGBA16_EXT),O===n.SHORT&&ce&&($=ce.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(w,v){let O;return w?v===null||v===Ei||v===vr?O=n.DEPTH24_STENCIL8:v===Hn?O=n.DEPTH32F_STENCIL8:v===ua&&(O=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ei||v===vr?O=n.DEPTH_COMPONENT24:v===Hn?O=n.DEPTH_COMPONENT32F:v===ua&&(O=n.DEPTH_COMPONENT16),O}function b(w,v){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==ft&&w.minFilter!==on?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function L(w){const v=new WeakRef(w);i.get(w).__ref=v,x.add(v),f.register(w,v,v)}function C(w){const v=i.get(w).__ref;v!==void 0&&(x.delete(v),f.unregister(v))}function U(w){D(w.target)}function B(w){k(w.target)}function D(w){w.removeEventListener("dispose",U),C(w),J(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&u.delete(w)}function k(w){w.removeEventListener("dispose",B),C(w),j(w)}function X(){for(const w of x){const v=w.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):D(v))}x.clear(),u.clear()}function J(w){const v=i.get(w);if(v.__webglInit===void 0)return;const O=w.source,te=_.get(O);if(te){const Q=te[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&W(w),Object.keys(te).length===0&&_.delete(O)}i.remove(w)}function W(w){const v=i.get(w);n.deleteTexture(v.__webglTexture);const O=w.source,te=_.get(O);delete te[v.__cacheKey],a.memory.textures--}function j(w){const v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();const O=w.depthTexture;if(O&&O.renderTarget===w&&D(O),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let ae=0;ae<v.__webglFramebuffer[Q].length;ae++)n.deleteFramebuffer(v.__webglFramebuffer[Q][ae]);else n.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)n.deleteFramebuffer(v.__webglFramebuffer[Q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const te=w.textures;for(let Q=0,ae=te.length;Q<ae;Q++){const ce=i.get(te[Q]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(w)}let q=0;function ee(){q=0}function Me(){return q}function ye(w){q=w}function Ze(){const w=q;return w>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,w}function Z(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ge(w,v){const O=i.get(w);if(w.isVideoTexture&&zt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){const te=w.image;if(te===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(O,w,v);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function be(w,v){const O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Rt(O,w,v);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function Le(w,v){const O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Rt(O,w,v);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function _e(w,v){const O=i.get(w);if(w.version>0&&O.__version!==w.version){Nn(O,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}const He={[da]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[dc]:n.MIRRORED_REPEAT},Nt={[ft]:n.NEAREST,[ul]:n.NEAREST_MIPMAP_NEAREST,[su]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Gp]:n.LINEAR_MIPMAP_NEAREST,[xr]:n.LINEAR_MIPMAP_LINEAR},Ne={[qp]:n.NEVER,[kh]:n.ALWAYS,[Yp]:n.LESS,[zh]:n.LEQUAL,[$p]:n.EQUAL,[Bh]:n.GEQUAL,[Kp]:n.GREATER,[Zp]:n.NOTEQUAL};function ot(w,v){let O=v.magFilter,te=v.minFilter;if(v.type===Hn&&v.format!==Hi&&v.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((O!==ft||te!==ft&&te!==ul)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ft,te=te!==ft&&te!==on&&v.mipmaps.length>0?ul:ft),n.texParameteri(w,n.TEXTURE_WRAP_S,He[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,He[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,He[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Nt[O]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Nt[te]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ne[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ft||v.minFilter!==su&&v.minFilter!==xr||v.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Mt(w,v){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",U),L(v));const te=v.source;let Q=_.get(te);Q===void 0&&(Q={},_.set(te,Q));const ae=Z(v);if(ae!==w.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[ae].usedTimes++;const ce=Q[w.__cacheKey];ce!==void 0&&(Q[w.__cacheKey].usedTimes--,ce.usedTimes===0&&W(v)),w.__cacheKey=ae,w.__webglTexture=Q[ae].texture}return O}function Qe(w,v,O){return Math.floor(Math.floor(w/O)/v)}function $t(w,v,O,te){const ae=w.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,O,te,v.data);else{ae.sort((Ee,R)=>Ee.start-R.start);let ce=0;for(let Ee=1;Ee<ae.length;Ee++){const R=ae[ce],Y=ae[Ee],ne=R.start+R.count,se=Qe(Y.start,v.width,4),he=Qe(R.start,v.width,4);Y.start<=ne+1&&se===he&&Qe(Y.start+Y.count-1,v.width,4)===se?R.count=Math.max(R.count,Y.start+Y.count-R.start):(++ce,ae[ce]=Y)}ae.length=ce+1;const $=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Ee=0,R=ae.length;Ee<R;Ee++){const Y=ae[Ee],ne=Math.floor(Y.start/4),se=Math.ceil(Y.count/4),he=ne%v.width,fe=Math.floor(ne/v.width),Fe=se,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(n.TEXTURE_2D,0,he,fe,Fe,ie,O,te,v.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function Rt(w,v,O){let te=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=n.TEXTURE_3D);const Q=Mt(w,v),ae=v.source;t.bindTexture(te,w.__webglTexture,n.TEXTURE0+O);const ce=i.get(ae);if(ae.version!==ce.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const ie=tt.getPrimaries(tt.workingColorSpace),Ve=v.colorSpace===Oi?null:tt.getPrimaries(v.colorSpace),Re=v.colorSpace===Oi||ie===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let K=S(v.image,!1,s.maxTextureSize);K=Ue(v,K);const oe=r.convert(v.format,v.colorSpace),Ee=r.convert(v.type);let R=y(v.internalFormat,oe,Ee,v.normalized,v.colorSpace,v.isVideoTexture);ot(te,v);let Y;const ne=v.mipmaps,se=v.isVideoTexture!==!0,he=ce.__version===void 0||Q===!0,fe=ae.dataReady,Fe=b(v,K);if(v.isDepthTexture)R=g(v.format===Fi,v.type),he&&(se?t.texStorage2D(n.TEXTURE_2D,1,R,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,R,K.width,K.height,0,oe,Ee,null));else if(v.isDataTexture)if(ne.length>0){se&&he&&t.texStorage2D(n.TEXTURE_2D,Fe,R,ne[0].width,ne[0].height);for(let ie=0,Ve=ne.length;ie<Ve;ie++)Y=ne[ie],se?fe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Y.width,Y.height,oe,Ee,Y.data):t.texImage2D(n.TEXTURE_2D,ie,R,Y.width,Y.height,0,oe,Ee,Y.data);v.generateMipmaps=!1}else se?(he&&t.texStorage2D(n.TEXTURE_2D,Fe,R,K.width,K.height),fe&&$t(v,K,oe,Ee)):t.texImage2D(n.TEXTURE_2D,0,R,K.width,K.height,0,oe,Ee,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){se&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,R,ne[0].width,ne[0].height,K.depth);for(let ie=0,Ve=ne.length;ie<Ve;ie++)if(Y=ne[ie],v.format!==mi)if(oe!==null)if(se){if(fe)if(v.layerUpdates.size>0){const Re=Uu(Y.width,Y.height,v.format,v.type);for(const pe of v.layerUpdates){const We=Y.data.subarray(pe*Re/Y.data.BYTES_PER_ELEMENT,(pe+1)*Re/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,pe,Y.width,Y.height,1,oe,We)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,oe,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,R,Y.width,Y.height,K.depth,0,Y.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,oe,Ee,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,R,Y.width,Y.height,K.depth,0,oe,Ee,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{se&&he&&t.texStorage2D(n.TEXTURE_2D,Fe,R,ne[0].width,ne[0].height);for(let ie=0,Ve=ne.length;ie<Ve;ie++)Y=ne[ie],v.format!==mi?oe!==null?se?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Y.width,Y.height,oe,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,R,Y.width,Y.height,0,Y.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?fe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Y.width,Y.height,oe,Ee,Y.data):t.texImage2D(n.TEXTURE_2D,ie,R,Y.width,Y.height,0,oe,Ee,Y.data)}else if(v.isDataArrayTexture)if(se){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,R,K.width,K.height,K.depth),fe)if(v.layerUpdates.size>0){const ie=Uu(K.width,K.height,v.format,v.type);for(const Ve of v.layerUpdates){const Re=K.data.subarray(Ve*ie/K.data.BYTES_PER_ELEMENT,(Ve+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ve,K.width,K.height,1,oe,Ee,Re)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,oe,Ee,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,R,K.width,K.height,K.depth,0,oe,Ee,K.data);else if(v.isData3DTexture)se?(he&&t.texStorage3D(n.TEXTURE_3D,Fe,R,K.width,K.height,K.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,oe,Ee,K.data)):t.texImage3D(n.TEXTURE_3D,0,R,K.width,K.height,K.depth,0,oe,Ee,K.data);else if(v.isFramebufferTexture){if(he)if(se)t.texStorage2D(n.TEXTURE_2D,Fe,R,K.width,K.height);else{let ie=K.width,Ve=K.height;for(let Re=0;Re<Fe;Re++)t.texImage2D(n.TEXTURE_2D,Re,R,ie,Ve,0,oe,Ee,null),ie>>=1,Ve>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),u.add(v),ie.onpaint=We=>{const Ut=We.changedElements;for(const qn of u)Ut.includes(qn.image)&&(qn.needsUpdate=!0)},ie.requestPaint();return}let Ve;try{Ve=ie.getElementImageDefaultSize(K)}catch(We){if(We.name!=="InvalidStateError")throw We;ie.requestPaint();return}const Re=Math.ceil(Ve.width),pe=Math.ceil(Ve.height);if(Re===0||pe===0)return;(he||w.__width!==Re||w.__height!==pe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,pe,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=Re,w.__height=pe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Re,height:pe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(se&&he){const ie=Be(ne[0]);t.texStorage2D(n.TEXTURE_2D,Fe,R,ie.width,ie.height)}for(let ie=0,Ve=ne.length;ie<Ve;ie++)Y=ne[ie],se?fe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,oe,Ee,Y):t.texImage2D(n.TEXTURE_2D,ie,R,oe,Ee,Y);v.generateMipmaps=!1}else if(se){if(he){const ie=Be(K);t.texStorage2D(n.TEXTURE_2D,Fe,R,ie.width,ie.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,Ee,K)}else t.texImage2D(n.TEXTURE_2D,0,R,oe,Ee,K);A(v)&&v.mipmapsAutoUpdate===!0&&E(te),ce.__version=ae.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Nn(w,v,O){if(v.image.length!==6)return;const te=Mt(w,v),Q=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);const ae=i.get(Q);if(Q.version!==ae.__version||te===!0){t.activeTexture(n.TEXTURE0+O);const ce=tt.getPrimaries(tt.workingColorSpace),$=v.colorSpace===Oi?null:tt.getPrimaries(v.colorSpace),K=v.colorSpace===Oi||ce===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const oe=v.isCompressedTexture||v.image[0].isCompressedTexture,Ee=v.image[0]&&v.image[0].isDataTexture,R=[];for(let pe=0;pe<6;pe++)!oe&&!Ee?R[pe]=S(v.image[pe],!0,s.maxCubemapSize):R[pe]=Ee?v.image[pe].image:v.image[pe],R[pe]=Ue(v,R[pe]);const Y=R[0],ne=r.convert(v.format,v.colorSpace),se=r.convert(v.type);let he=y(v.internalFormat,ne,se,v.normalized,v.colorSpace);const fe=v.isVideoTexture!==!0,Fe=ae.__version===void 0||te===!0,ie=Q.dataReady;let Ve=b(v,Y);ot(n.TEXTURE_CUBE_MAP,v);let Re;if(v.isDepthTexture){if(he=g(v.format===Fi,v.type),Fe)if(fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,Y.width,Y.height);else for(let pe=0;pe<6;pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,he,Y.width,Y.height,0,ne,se,null)}else if(oe){fe&&Fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,he,Y.width,Y.height);for(let pe=0;pe<6;pe++){Re=R[pe].mipmaps;for(let We=0;We<Re.length;We++){const Ut=Re[We];v.format!==mi?ne!==null?fe?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,0,0,Ut.width,Ut.height,ne,Ut.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,he,Ut.width,Ut.height,0,Ut.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,0,0,Ut.width,Ut.height,ne,se,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,he,Ut.width,Ut.height,0,ne,se,Ut.data)}}}else{if(Re=v.mipmaps,fe&&Fe){Re.length>0&&Ve++;const pe=Be(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,he,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ee){fe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,R[pe].width,R[pe].height,ne,se,R[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,he,R[pe].width,R[pe].height,0,ne,se,R[pe].data);for(let We=0;We<Re.length;We++){const qn=Re[We].image[pe].image;fe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,0,0,qn.width,qn.height,ne,se,qn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,he,qn.width,qn.height,0,ne,se,qn.data)}}else{fe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ne,se,R[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,he,ne,se,R[pe]);for(let We=0;We<Re.length;We++){const Ut=Re[We];fe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,0,0,ne,se,Ut.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,he,ne,se,Ut.image[pe])}}}A(v)&&v.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ae.__version=Q.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function St(w,v,O,te,Q,ae){const ce=r.convert(O.format,O.colorSpace),$=r.convert(O.type),K=y(O.internalFormat,ce,$,O.normalized,O.colorSpace),oe=i.get(v),Ee=i.get(O);if(Ee.__renderTarget=v,!oe.__hasExternalTextures){const R=Math.max(1,v.width>>ae),Y=Math.max(1,v.height>>ae);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,K,R,Y,v.depth,0,ce,$,null):t.texImage2D(Q,ae,K,R,Y,0,ce,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),le(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,Ee.__webglTexture,0,Et(v)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,Ee.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xn(w,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){const te=v.depthTexture,Q=te&&te.isDepthTexture?te.type:null,ae=g(v.stencilBuffer,Q),ce=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(v),ae,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(v),ae,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ae,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,w)}else{const te=v.textures;for(let Q=0;Q<te.length;Q++){const ae=te[Q],ce=r.convert(ae.format,ae.colorSpace),$=r.convert(ae.type),K=y(ae.internalFormat,ce,$,ae.normalized,ae.colorSpace);le(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(v),K,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(v),K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(w,v,O){const te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(v.depthTexture);Q.__renderTarget=v;const ae=te?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||ae.width!==v.width||ae.height!==v.height)&&(ae.width=v.width,ae.height=v.height,v.depthTexture.needsUpdate=!0),te?_e(v.depthTexture,0):ge(v.depthTexture,0);const ce=Q.__webglTexture,$=Et(v),K=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,oe=v.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Hi)le(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,K,ce,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,oe,K,ce,0);else if(v.depthTexture.format===Fi)le(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,K,ce,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,oe,K,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(w){const v=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const te=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=te}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let te=0;te<6;te++)Kt(v.__webglFramebuffer[te],w,te);else w.texture.mipmaps.length>0?Kt(v.__webglFramebuffer[0],w,0):Kt(v.__webglFramebuffer,w,0);else if(O){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=n.createRenderbuffer(),Xn(v.__webglDepthbuffer[te],w,!1);else{const Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Xn(v.__webglDepthbuffer,w,!1);else{const Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(w,v,O){const te=i.get(w);v!==void 0&&St(te.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&bn(w)}function Fn(w){const v=w.texture,O=i.get(w),te=i.get(v);w.addEventListener("dispose",B),L(w);const Q=w.textures,ae=w.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=v.version,a.memory.textures++),ae){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let K=0;K<v.mipmaps.length;K++)O.__webglFramebuffer[$][K]=n.createFramebuffer()}else O.__webglFramebuffer[$]=n.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)O.__webglFramebuffer[$]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ce)for(let $=0,K=Q.length;$<K;$++){const oe=i.get(Q[$]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&le(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){const K=Q[$];O.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[$]);const oe=r.convert(K.format,K.colorSpace),Ee=r.convert(K.type),R=y(K.internalFormat,oe,Ee,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),Y=Et(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,R,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,O.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Xn(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),ot(n.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)St(O.__webglFramebuffer[$][K],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else St(O.__webglFramebuffer[$],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(v)?E(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let $=0,K=Q.length;$<K;$++){const oe=Q[$],Ee=i.get(oe);let R=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,Ee.__webglTexture),ot(R,oe),St(O.__webglFramebuffer,w,oe,n.COLOR_ATTACHMENT0+$,R,0),A(oe)&&E(R)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),ot($,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)St(O.__webglFramebuffer[K],w,v,n.COLOR_ATTACHMENT0,$,K);else St(O.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,$,0);A(v)?E($):v.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&bn(w)}function I(w){const v=w.textures;for(let O=0,te=v.length;O<te;O++){const Q=v[O];if(A(Q)&&Q.mipmapsAutoUpdate===!0){const ae=T(w),ce=i.get(Q).__webglTexture;t.bindTexture(ae,ce),E(ae),t.unbindTexture()}}}const On=[];function yt(w){if(w.samples>0){if(le(w)===!1){const v=w.textures,O=w.width,te=w.height;let Q=n.COLOR_BUFFER_BIT;const ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(w),$=v.length>1;if($)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const Ee=i.get(v[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,O,te,0,0,O,te,Q,n.NEAREST),l===!0&&(On.length=0,On.push(n.COLOR_ATTACHMENT0+oe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&On.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const Ee=i.get(v[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Et(w){return Math.min(s.maxSamples,w.samples)}function le(w){const v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function zt(w){const v=a.render.frame;d.get(w)!==v&&(d.set(w,v),w.update())}function Ue(w,v){const O=w.colorSpace,te=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Uo&&O!==Oi&&(tt.getTransfer(O)===lt?(te!==mi||Q!==Pn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",O)),v}function Be(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=ee,this.getTextureUnits=Me,this.setTextureUnits=ye,this.setTexture2D=ge,this.setTexture2DArray=be,this.setTexture3D=Le,this.setTextureCube=_e,this.rebindTextures=Un,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=St,this.useMultisampledRTT=le,this.dispose=X}function Ov(n,e){function t(i,s=Oi){let r;const a=tt.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===hd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return n.BYTE;if(i===Dh)return n.SHORT;if(i===ua)return n.UNSIGNED_SHORT;if(i===ud)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===Fh)return n.RGB;if(i===mi)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Oh)return n.RED;if(i===pd)return n.RED_INTEGER;if(i===Ns)return n.RG;if(i===md)return n.RG_INTEGER;if(i===gd)return n.RGBA_INTEGER;if(i===So||i===yo||i===Eo||i===bo)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uc||i===hc||i===fc||i===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mc||i===gc||i===_c||i===xc||i===vc||i===Do||i===Mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mc||i===gc)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_c)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xc)return r.COMPRESSED_R11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return r.COMPRESSED_RG11_EAC;if(i===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sc||i===yc||i===Ec||i===bc||i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Lc||i===Dc||i===Ic||i===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ec)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ac)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ic)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uc||i===Fc||i===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Uc)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===Bc||i===Io||i===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new $h(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Us({vertexShader:zv,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new Ht(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends us{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,_=null,x=null;const f=typeof XRWebGLBinding<"u",m=new kv,p={},S=t.getContextAttributes();let A=null,E=null;const T=[],y=[],g=new De;let b=null,L=null;const C=new ei;C.viewport=new Tt;const U=new ei;U.viewport=new Tt;const B=[C,U],D=new Ym;let k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=T[Z];return ge===void 0&&(ge=new Sl,T[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=T[Z];return ge===void 0&&(ge=new Sl,T[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=T[Z];return ge===void 0&&(ge=new Sl,T[Z]=ge),ge.getHandSpace()};function J(Z){const ge=y.indexOf(Z.inputSource);if(ge===-1)return;const be=T[ge];be!==void 0&&(be.update(Z.inputSource,Z.frame,c||a),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<T.length;Z++){const ge=y[Z];ge!==null&&(y[Z]=null,T[Z].disconnect(ge))}k=null,X=null,m.reset();for(const Z in p)delete p[Z];if(e.setRenderTarget(A),_=null,h=null,u=null,s=null,E=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),L!==null){const Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return u===null&&f&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Le=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?Fi:Hi,Le=S.stencil?vr:Ei);const He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new vi(h.textureWidth,h.textureHeight,{format:mi,type:Pn,depthTexture:new Mr(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new vi(_.framebufferWidth,_.framebufferHeight,{format:mi,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let ge=0;ge<Z.removed.length;ge++){const be=Z.removed[ge],Le=y.indexOf(be);Le>=0&&(y[Le]=null,T[Le].disconnect(be))}for(let ge=0;ge<Z.added.length;ge++){const be=Z.added[ge];let Le=y.indexOf(be);if(Le===-1){for(let He=0;He<T.length;He++)if(He>=y.length){y.push(be),Le=He;break}else if(y[He]===null){y[He]=be,Le=He;break}if(Le===-1)break}const _e=T[Le];_e&&_e.connect(be)}}function q(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ge=Z.near,be=Z.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(be=m.depthFar)),D.near=U.near=C.near=ge,D.far=U.far=C.far=be,(k!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,X=D.far),D.layers.mask=Z.layers.mask|6,C.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const Le=Z.parent,_e=D.cameras;q(D,Le);for(let He=0;He<_e.length;He++)q(_e[He],Le);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,D,Le)};function ee(Z,ge,be){be===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Hc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let Me=null;function ye(Z,ge){if(d=ge.getViewerPose(c||a),x=ge,d!==null){const be=d.views;_!==null&&(e.setRenderTargetFramebuffer(E,_.framebuffer),e.setRenderTarget(E));let Le=!1;be.length!==D.cameras.length&&(D.cameras.length=0,Le=!0);for(let Ne=0;Ne<be.length;Ne++){const ot=be[Ne];let Mt=null;if(_!==null)Mt=_.getViewport(ot);else{const $t=u.getViewSubImage(h,ot);Mt=$t.viewport,Ne===0&&(e.setRenderTargetTextures(E,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(E))}let Qe=B[Ne];Qe===void 0&&(Qe=new ei,Qe.layers.enable(Ne),Qe.viewport=new Tt,B[Ne]=Qe),Qe.matrix.fromArray(ot.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ot.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Ne===0&&(D.matrix.copy(Qe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Le===!0&&D.cameras.push(Qe)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){u=i.getBinding();const Ne=u.getDepthInformation(be[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,s.renderState)}if(_e&&_e.includes("camera-access")&&f){e.state.unbindTexture(),u=i.getBinding();for(let Ne=0;Ne<be.length;Ne++){const ot=be[Ne].camera;if(ot){let Mt=p[ot];Mt||(Mt=new $h,p[ot]=Mt);const Qe=u.getCameraImage(ot);Mt.sourceTexture=Qe}}}}for(let be=0;be<T.length;be++){const Le=y[be],_e=T[be];Le!==null&&_e!==void 0&&_e.update(Le,ge,c||a)}Me&&Me(Z,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),x=null}const Ze=new Qh;Ze.setAnimationLoop(ye),this.setAnimationLoop=function(Z){Me=Z},this.dispose=function(){}}}const Gv=new vt,df=new Ge;df.set(-1,0,0,0,1,0,0,0,1);function Vv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Kh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,A,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&_(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),f(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),A=S.envMap,E=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(df),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function _(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function f(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wv(n,e,t,i){let s={},r={};function a(S,A){const E=A.program;i.uniformBlockBinding(S,E,s[S.id])}function o(S,A){let E=s[S.id];E===void 0&&(x(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",m));const T=A.program;i.updateUBOMapping(S,T);const y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){const A=n.createBuffer(),E=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){const A=s[S.id],E=S.uniforms,T=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,g=E.length;y<g;y++){const b=E[y];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)d(b[L],y,L,T);else d(b,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,A,E,T){if(h(S,A,E,T)===!0){const y=S.__offset,g=S.value;if(Array.isArray(g)){let b=0;for(let L=0;L<g.length;L++){const C=g[L],U=f(C,!0);u(C,S.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,S.__data)}}function u(S,A,E){typeof S=="number"||typeof S=="boolean"?A[E]=S:S.isMatrix3?(A[E]=S.elements[0],A[E+1]=S.elements[1],A[E+2]=S.elements[2],A[E+3]=0,A[E+4]=S.elements[3],A[E+5]=S.elements[4],A[E+6]=S.elements[5],A[E+7]=0,A[E+8]=S.elements[6],A[E+9]=S.elements[7],A[E+10]=S.elements[8],A[E+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-E),E):S.toArray(A,E)}function h(S,A,E,T){const y=S.value,g=A+"_"+E;if(Array.isArray(y)){T[g]===void 0&&(T[g]=[]);const b=T[g];let L=!1;for(let C=0;C<y.length;C++)_(y[C],b,C)===!0&&(L=!0);return L}return _(y,T,g)}function _(S,A,E){if(A[E]===void 0)return typeof S=="number"||typeof S=="boolean"?A[E]=S:ArrayBuffer.isView(S)?A[E]=S.slice():A[E]=S.clone(),!0;{const T=A[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return A[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function x(S){const A=S.uniforms;let E=0;const T=16;for(let g=0,b=A.length;g<b;g++){const L=Array.isArray(A[g])?A[g]:[A[g]];for(let C=0,U=L.length;C<U;C++){const B=L[C],D=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(A[g])||Array.isArray(B.value);let X=E;for(let W=0,j=D.length;W<j;W++){const q=D[W],ee=f(q,k),Me=E%T,ye=Me%ee.boundary,Ze=Me+ye;E+=ye,Ze!==0&&T-Ze<ee.storage&&(E+=T-Ze),W===0&&(X=E),E+=ee.storage}const J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((E-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}const y=E%T;return y>0&&(E+=T-y),S.__size=E,S.__cache={},this}function f(S,A){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(S){const A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}const Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let di=null;function qv(){return di===null&&(di=new Rm(Xv,16,16,Ns,bi),di.name="DFG_LUT",di.minFilter=on,di.magFilter=on,di.wrapS=ti,di.wrapT=ti,di.generateMipmaps=!1,di.needsUpdate=!0),di}class Yv{constructor(e={}){const{canvas:t=jp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:_=Pn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const f=_,m=new Set([gd,md,pd]),p=new Set([Pn,Ei,ua,vr,hd,fd]),S=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,y=null;const g=[],b=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,B=null,D=null,k=null,X=null;this._outputColorSpace=Sn;let J=0,W=0,j=null,q=-1,ee=null;const Me=new Tt,ye=new Tt;let Ze=null;const Z=new Ye(0);let ge=0,be=t.width,Le=t.height,_e=1,He=null,Nt=null;const Ne=new Tt(0,0,be,Le),ot=new Tt(0,0,be,Le);let Mt=!1;const Qe=new pa,$t=new Ed;let Rt=!1,Nn=!1;const St=new vt,Xn=new N,Kt=new Tt,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Un=!1;function Fn(){return j===null?_e:1}let I=i;function On(M,P){return t.getContext(M,P)}let yt,Et,le,zt,Ue,Be,w,v,O,te,Q,ae,ce,$,K,oe,Ee,R,Y,ne,se,he,fe;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ld}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",pe,!1),I===null){const P="webgl2";if(I=On(P,M),I===null)throw On(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(M){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),it("WebGLRenderer: "+M.message),M}function Fe(){yt=new Z_(I),yt.init(),se=new Ov(I,yt),Et=new B_(I,yt,e,se),le=new Uv(I,yt),Et.reversedDepthBuffer&&h&&le.buffers.depth.setReversed(!0),D=I.createFramebuffer(),k=I.createFramebuffer(),X=I.createFramebuffer(),zt=new j_(I),Ue=new Sv,Be=new Fv(I,yt,le,Ue,Et,se,zt),w=new K_(C),v=new Jm(I),he=new O_(I,v),O=new J_(I,v,zt,he),te=new tx(I,O,v,he,zt),R=new ex(I,Et,Be),K=new k_(Ue),Q=new Mv(C,w,yt,Et,he,K),ae=new Vv(C,Ue),ce=new Ev,$=new Cv(yt),Ee=new F_(C,w,le,te,x,l),oe=new Nv(C,te,Et),fe=new Wv(I,zt,Et,le),Y=new z_(I,yt,zt),ne=new Q_(I,yt,zt),zt.programs=Q.programs,C.capabilities=Et,C.extensions=yt,C.properties=Ue,C.renderLists=ce,C.shadowMap=oe,C.state=le,C.info=zt}f!==Pn&&(L=new ix(f,t.width,t.height,o,s,r));const ie=new Hv(C,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=yt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=yt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(M){M===void 0||M===_e||(_e=M,this.setSize(be,Le,!1))},this.getSize=function(M){return M.set(be,Le)},this.setSize=function(M,P,G=!0){if(ie.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}be=M,Le=P,t.width=Math.floor(M*_e),t.height=Math.floor(P*_e),G===!0&&(t.style.width=M+"px",t.style.height=P+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(be*_e,Le*_e).floor()},this.setDrawingBufferSize=function(M,P,G){be=M,Le=P,_e=G,t.width=Math.floor(M*G),t.height=Math.floor(P*G),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(f===Pn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Me)},this.getViewport=function(M){return M.copy(Ne)},this.setViewport=function(M,P,G,z){M.isVector4?Ne.set(M.x,M.y,M.z,M.w):Ne.set(M,P,G,z),le.viewport(Me.copy(Ne).multiplyScalar(Fn()).round())},this.getScissor=function(M){return M.copy(ot)},this.setScissor=function(M,P,G,z){M.isVector4?ot.set(M.x,M.y,M.z,M.w):ot.set(M,P,G,z),le.scissor(ye.copy(ot).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(M){le.setScissorTest(Mt=M)},this.setOpaqueSort=function(M){He=M},this.setTransparentSort=function(M){Nt=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,G=!0){let z=0;if(M){let H=!1;if(j!==null){const de=j.texture.format;H=m.has(de)}if(H){const de=j.texture.type,we=p.has(de),ue=Ee.getClearColor(),ve=Ee.getClearAlpha(),Pe=ue.r,Oe=ue.g,je=ue.b;we?(S[0]=Pe,S[1]=Oe,S[2]=je,S[3]=ve,I.clearBufferuiv(I.COLOR,0,S)):(A[0]=Pe,A[1]=Oe,A[2]=je,A[3]=ve,I.clearBufferiv(I.COLOR,0,A))}else z|=I.COLOR_BUFFER_BIT}P&&(z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),L!==null&&L.dispose(),Ee.dispose(),ce.dispose(),$.dispose(),Be.dispose(),Ue.dispose(),w.dispose(),te.dispose(),O.dispose(),he.dispose(),fe.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Xd),ie.removeEventListener("sessionend",qd),fs.stop()};function Ve(M){M.preventDefault(),ou("WebGLRenderer: Context Lost."),U=!0}function Re(){ou("WebGLRenderer: Context Restored."),U=!1;const M=zt.autoReset,P=oe.enabled,G=oe.autoUpdate,z=oe.needsUpdate,H=oe.type;Fe(),zt.autoReset=M,oe.enabled=P,oe.autoUpdate=G,oe.needsUpdate=z,oe.type=H}function pe(M){it("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function We(M){const P=M.target;P.removeEventListener("dispose",We),Ut(P)}function Ut(M){qn(M),Ue.remove(M)}function qn(M){const P=Ue.get(M).programs;P!==void 0&&(P.forEach(function(G){Q.releaseProgram(G)}),(M.isShaderMaterial||M.isNodeMaterial)&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,G,z,H,de){P===null&&(P=bn);const we=H.isMesh&&H.matrixWorld.determinantAffine()<0,ue=np(M,P,G,z,H);le.setMaterial(z,we);let ve=G.index,Pe=1;if(z.wireframe===!0){if(ve=O.getWireframeAttribute(G),ve===void 0)return;Pe=2}const Oe=G.drawRange,je=G.attributes.position;let Ae=Oe.start*Pe,$e=(Oe.start+Oe.count)*Pe;de!==null&&(Ae=Math.max(Ae,de.start*Pe),$e=Math.min($e,(de.start+de.count)*Pe)),ve!==null?(Ae=Math.max(Ae,0),$e=Math.min($e,ve.count)):je!=null&&(Ae=Math.max(Ae,0),$e=Math.min($e,je.count));const Ct=$e-Ae;if(Ct<0||Ct===1/0)return;he.setup(H,z,ue,G,ve);let ht,ct=Y;if(ve!==null&&(ht=v.get(ve),ct=ne,ct.setIndex(ht)),H.isMesh)z.wireframe===!0?(le.setLineWidth(z.wireframeLinewidth*Fn()),ct.setMode(I.LINES)):ct.setMode(I.TRIANGLES);else if(H.isLine){let tn=z.linewidth;tn===void 0&&(tn=1),le.setLineWidth(tn*Fn()),H.isLineSegments?ct.setMode(I.LINES):H.isLineLoop?ct.setMode(I.LINE_LOOP):ct.setMode(I.LINE_STRIP)}else H.isPoints?ct.setMode(I.POINTS):H.isSprite&&ct.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))ct.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const tn=H._multiDrawStarts,Te=H._multiDrawCounts,un=H._multiDrawCount,rt=ve?v.get(ve).bytesPerElement:1,ps=Ue.get(z).currentProgram.getUniforms();for(let nn=0;nn<un;nn++)ps.setValue(I,"_gl_DrawID",nn),ct.render(tn[nn]/rt,Te[nn])}else if(H.isInstancedMesh)ct.renderInstances(Ae,Ct,H.count);else if(G.isInstancedBufferGeometry){const tn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Te=Math.min(G.instanceCount,tn);ct.renderInstances(Ae,Ct,Te)}else ct.render(Ae,Ct)};function Wd(M,P,G,z){B!==null&&M.isNodeMaterial&&B.setObject(z,M),Rt===!0&&K.setState(M,G,!1),M.transparent===!0&&M.side===an&&M.forceSinglePass===!1?(M.side=_n,M.needsUpdate=!0,kr(M,P,z),M.side=Ds,M.needsUpdate=!0,kr(M,P,z),M.side=an):kr(M,P,z)}this.compile=function(M,P,G=null){G===null&&(G=M),B!==null&&B.renderStart(M,P,G),y=$.get(G),y.init(P),b.push(y),G.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),M!==G&&M.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),Nn=this.localClippingEnabled,Rt=K.init(this.clippingPlanes,Nn),Rt===!0&&K.setGlobalState(this.clippingPlanes,P),B!==null&&oe.render(y.state.shadowsArray,G,P);const z=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const de=H.material;if(de)if(Array.isArray(de))for(let we=0;we<de.length;we++){const ue=de[we];Wd(ue,G,P,H),z.add(ue)}else Wd(de,G,P,H),z.add(de)}),y=b.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(M,P,G=null){const z=this.compile(M,P,G);return new Promise(H=>{function de(){if(z.forEach(function(we){const ve=Ue.get(we).currentProgram;(ve===void 0||ve.isReady())&&z.delete(we)}),z.size===0){H(M);return}setTimeout(de,10)}yt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let cl=null;function ep(M){cl&&cl(M)}function Xd(){fs.stop()}function qd(){fs.start()}const fs=new Qh;fs.setAnimationLoop(ep),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(M){cl=M,ie.setAnimationLoop(M),M===null?fs.stop():fs.start()},ie.addEventListener("sessionstart",Xd),ie.addEventListener("sessionend",qd),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(M,P);const G=ie.enabled===!0&&ie.isPresenting===!0,z=L!==null&&(j===null||G)&&L.begin(C,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,P,j),y=$.get(M,b.length),y.init(P),y.state.textureUnits=Be.getTextureUnits(),b.push(y),St.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?$t.setFromArrayCamera(P):Qe.setFromProjectionMatrix(St,ni,P.reversedDepth),Nn=this.localClippingEnabled,Rt=K.init(this.clippingPlanes,Nn),T=ce.get(M,g.length),T.init(),g.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const we=C.xr.getDepthSensingMesh();we!==null&&dl(we,P,-1/0,C.sortObjects)}dl(M,P,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(y.state.lightsArray),C.sortObjects===!0&&T.sort(He,Nt),Un=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Un&&Ee.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&K.beginShadows();const H=y.state.shadowsArray;if(oe.render(H,M,P),Rt===!0&&K.endShadows(),(z&&L.hasRenderPass())===!1){const we=T.opaque,ue=T.transmissive;if(y.setupLights(),P.isArrayCamera){const ve=P.cameras;if(ue.length>0)for(let Pe=0,Oe=ve.length;Pe<Oe;Pe++){const je=ve[Pe];$d(we,ue,M,je)}Un&&Ee.render(M);for(let Pe=0,Oe=ve.length;Pe<Oe;Pe++){const je=ve[Pe];Yd(T,M,je,je.viewport)}}else ue.length>0&&$d(we,ue,M,P),Un&&Ee.render(M),Yd(T,M,P)}j!==null&&W===0&&(Be.updateMultisampleRenderTarget(j),Be.updateRenderTargetMipmap(j)),z&&L.end(C),M.isScene===!0&&M.onAfterRender(C,M,P),he.resetDefaultState(),q=-1,ee=null,b.pop(),b.length>0?(y=b[b.length-1],Be.setTextureUnits(y.state.textureUnits),Rt===!0&&K.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,B!==null&&B.renderEnd()};function dl(M,P,G,z){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)y.pushLight(M),M.castShadow&&y.pushShadow(M);else if(M.isSprite){const we=P.isArrayCamera?$t:Qe;if(!M.frustumCulled||M.intersectsFrustum(we)){z&&Kt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(St);const ue=te.update(M),ve=M.material;ve.visible&&T.push(M,ue,ve,G,Kt.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){const we=P.isArrayCamera?$t:Qe;if(!M.frustumCulled||M.intersectsFrustum(we)){const ue=te.update(M),ve=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Kt.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Kt.copy(ue.boundingSphere.center)),Kt.applyMatrix4(M.matrixWorld).applyMatrix4(St)),Array.isArray(ve)){const Pe=ue.groups;for(let Oe=0,je=Pe.length;Oe<je;Oe++){const Ae=Pe[Oe],$e=ve[Ae.materialIndex];$e&&$e.visible&&T.push(M,ue,$e,G,Kt.z,Ae,P)}}else ve.visible&&T.push(M,ue,ve,G,Kt.z,null,P)}}}const de=M.children;for(let we=0,ue=de.length;we<ue;we++)dl(de[we],P,G,z)}function Yd(M,P,G,z){const{opaque:H,transmissive:de,transparent:we}=M;y.setupLightsView(G),Rt===!0&&K.setGlobalState(C.clippingPlanes,G),z&&le.viewport(Me.copy(z)),H.length>0&&Ua(H,P,G),de.length>0&&Ua(de,P,G),we.length>0&&Ua(we,P,G),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function $d(M,P,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[z.id]===void 0){const Ae=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[z.id]=new vi(1,1,{generateMipmaps:!0,type:Ae?bi:Pn,minFilter:xr,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const de=y.state.transmissionRenderTarget[z.id],we=z.viewport||Me;de.setSize(we.z*C.transmissionResolutionScale,we.w*C.transmissionResolutionScale);const ue=C.getRenderTarget(),ve=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(de),C.getClearColor(Z),ge=C.getClearAlpha(),ge<1&&C.setClearColor(16777215,.5),C.clear(),Un&&Ee.render(G);const Oe=C.toneMapping;C.toneMapping=Bi;const je=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),y.setupLightsView(z),Rt===!0&&K.setGlobalState(C.clippingPlanes,z),Ua(M,G,z),Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let $e=0,Ct=P.length;$e<Ct;$e++){const ht=P[$e],{object:ct,geometry:tn,material:Te,group:un}=ht;if(Te.side===an&&ct.layers.test(z.layers)){const rt=Te.side;Te.side=_n,Te.needsUpdate=!0,Kd(ct,G,z,tn,Te,un),Te.side=rt,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de))}C.setRenderTarget(ue,ve,Pe),C.setClearColor(Z,ge),je!==void 0&&(z.viewport=je),C.toneMapping=Oe}function Ua(M,P,G){const z=P.isScene===!0?P.overrideMaterial:null;for(let H=0,de=M.length;H<de;H++){const we=M[H],{object:ue,geometry:ve,group:Pe}=we;let Oe=we.material;Oe.allowOverride===!0&&z!==null&&(Oe=z),ue.layers.test(G.layers)&&Kd(ue,P,G,ve,Oe,Pe)}}function Kd(M,P,G,z,H,de){B!==null&&H.isNodeMaterial&&B.setObject(M,H),M.onBeforeRender(C,P,G,z,H,de),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(C,P,G,z,M,de),H.transparent===!0&&H.side===an&&H.forceSinglePass===!1?(H.side=_n,H.needsUpdate=!0,C.renderBufferDirect(G,P,z,H,M,de),H.side=Ds,H.needsUpdate=!0,C.renderBufferDirect(G,P,z,H,M,de),H.side=an):C.renderBufferDirect(G,P,z,H,M,de),M.onAfterRender(C,P,G,z,H,de)}function Zd(M){let P=0;for(const G of M)G.texture!==null&&P++;return P}function kr(M,P,G){P.isScene!==!0&&(P=bn);const z=Ue.get(M),H=y.state.lights,de=y.state.shadowsArray,we=H.state.version,ue=Q.getParameters(M,H.state,de,P,G,y.state.lightProbeGridArray),ve=Q.getProgramCacheKey(ue);let Pe=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;const Oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=w.get(M.envMap||z.environment,Oe),z.envMapRotation=z.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Pe===void 0&&(M.addEventListener("dispose",We),Pe=new Map,z.programs=Pe,z.programVariants=new Map);let je=Pe.get(ve);if(je!==void 0){if(z.currentProgram===je&&z.lightsStateVersion===we)return Qd(M,ue),je}else ue.uniforms=Q.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,G,ue),M.onBeforeCompile(ue,C),je=Q.acquireProgram(ue,ve),Pe.set(ve,je),z.uniforms=ue.uniforms;const Ae=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ae.clippingPlanes=K.uniform),Qd(M,ue),z.needsLights=sp(M),z.lightsStateVersion=we,z.needsLights&&(Ae.ambientLightColor.value=H.state.ambient,Ae.sunLights.value=H.state.sun,Ae.sunLightShadows.value=H.state.sunShadow,Ae.directionalLights.value=H.state.directional,Ae.directionalLightShadows.value=H.state.directionalShadow,Ae.spotLights.value=H.state.spot,Ae.spotLightShadows.value=H.state.spotShadow,Ae.rectAreaLights.value=H.state.rectArea,Ae.ltc_1.value=H.state.rectAreaLTC1,Ae.ltc_2.value=H.state.rectAreaLTC2,Ae.pointLights.value=H.state.point,Ae.pointLightShadows.value=H.state.pointShadow,Ae.hemisphereLights.value=H.state.hemi,Ae.sunShadowMatrix.value=H.state.sunShadowMatrix,Ae.sunShadowCascade.value=H.state.sunShadowCascade,Ae.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ae.spotLightMatrix.value=H.state.spotLightMatrix,Ae.spotLightMap.value=H.state.spotLightMap,Ae.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Zd(y.state.lightProbeGridArray),z.currentProgram=je,z.uniformsList=null,je}function tp(M,P,G,z,H){const de=Ue.get(M),we=de.currentProgram.id+","+z+","+H;let ue=de.programVariants.get(we);return ue===void 0?(ue=kr(M,P,G),de.programVariants.set(we,ue)):(de.currentProgram=ue,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=H),ue}function Jd(M){if(M.uniformsList===null){const P=M.currentProgram.getUniforms();M.uniformsList=To.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function Qd(M,P){const G=Ue.get(M);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function np(M,P,G,z,H){P.isScene!==!0&&(P=bn),Be.resetTextureUnits();const de=P.fog,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,ue=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:tt.workingColorSpace,ve=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Pe=w.get(z.envMap||we,ve),Oe=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,je=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ae=!!G.morphAttributes.position,$e=!!G.morphAttributes.normal,Ct=!!G.morphAttributes.color;let ht=Bi;z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ht=C.toneMapping);const ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tn=ct!==void 0?ct.length:0,Te=Ue.get(z),un=y.state.lights;if(Rt===!0&&(Nn===!0||M!==ee)){const gt=M===ee&&z.id===q;K.setState(z,M,gt)}let rt=!1,ps=!1;z.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==un.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Pe||z.fog===!0&&Te.fog!==de||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==Oe||Te.vertexTangents!==je||Te.morphTargets!==Ae||Te.morphNormals!==$e||Te.morphColors!==Ct||Te.morphTargetsCount!==tn||Te.numLightProbeGrids!==Zd(y.state.lightProbeGridArray)?rt=!0:(Te.outputColorSpace!==ue||Te.toneMapping!==ht)&&(ps=!0):(rt=!0,Te.__version=z.version);let nn=Te.currentProgram;(rt===!0||ps===!0)&&(nn=ps===!0?tp(z,P,H,ue,ht):kr(z,P,H),B&&z.isNodeMaterial&&B.onUpdateProgram(z,nn,Te));let Fa=!1,$i=!1,ms=!1;const nt=nn.getUniforms(),Wt=Te.uniforms;if(le.useProgram(nn.program)&&(Fa=!0,$i=!0,ms=!0),z.id!==q&&(q=z.id,$i=!0),Fa||ee!==M){le.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),nt.setValue(I,"projectionMatrix",M.projectionMatrix),nt.setValue(I,"viewMatrix",M.matrixWorldInverse);const Bt=nt.map.cameraPosition;Bt!==void 0&&Bt.setValue(I,Xn.setFromMatrixPosition(M.matrixWorld)),Et.logarithmicDepthBuffer&&nt.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&nt.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),ee!==M&&(ee=M,$i=!0,ms=!0)}if(Te.needsLights&&(un.state.sunShadowMap.length>0&&nt.setValue(I,"sunShadowMap",un.state.sunShadowMap,Be),un.state.directionalShadowMap.length>0&&nt.setValue(I,"directionalShadowMap",un.state.directionalShadowMap,Be),un.state.spotShadowMap.length>0&&nt.setValue(I,"spotShadowMap",un.state.spotShadowMap,Be),un.state.pointShadowMap.length>0&&nt.setValue(I,"pointShadowMap",un.state.pointShadowMap,Be)),H.isSkinnedMesh){nt.setOptional(I,H,"bindMatrix"),nt.setOptional(I,H,"bindMatrixInverse");const gt=H.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),nt.setValue(I,"boneTexture",gt.boneTexture,Be))}H.isBatchedMesh&&(nt.setOptional(I,H,"batchingTexture"),nt.setValue(I,"batchingTexture",H._matricesTexture,Be),nt.setOptional(I,H,"batchingIdTexture"),nt.setValue(I,"batchingIdTexture",H._indirectTexture,Be),nt.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&nt.setValue(I,"batchingColorTexture",H._colorsTexture,Be));const Yn=G.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&R.update(H,G,nn),($i||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,nt.setValue(I,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(Wt.envMapIntensity.value=P.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=qv()),$i){if(nt.setValue(I,"toneMappingExposure",C.toneMappingExposure),Te.needsLights&&ip(Wt,ms),de&&z.fog===!0&&ae.refreshFogUniforms(Wt,de),ae.refreshMaterialUniforms(Wt,z,_e,Le,y.state.transmissionRenderTarget[M.id]),Te.needsLights&&Te.numLightProbeGrids>0){const gt=E;let Bt=0;for(const oi of y.state.lightProbeGridArray)oi.texture!==null&&(gt.textures[Bt]=oi.texture,gt.min[Bt]=oi.boundingBox.min,gt.max[Bt]=oi.boundingBox.max,gt.resolution[Bt]=oi.resolution,gt.intensity[Bt]=oi.intensity,Bt++);for(const oi in gt)gt[oi].length=Bt;Wt.probesSH.value=gt.textures,Wt.probesMin.value=gt.min,Wt.probesMax.value=gt.max,Wt.probesResolution.value=gt.resolution,Wt.probesIntensity.value=gt.intensity}To.upload(I,Jd(Te),Wt,Be)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(To.upload(I,Jd(Te),Wt,Be),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&nt.setValue(I,"center",H.center),nt.setValue(I,"modelViewMatrix",H.modelViewMatrix),nt.setValue(I,"normalMatrix",H.normalMatrix),nt.setValue(I,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){const gt=z.uniformsGroups;for(let Bt=0,oi=gt.length;Bt<oi;Bt++){const eu=gt[Bt];fe.update(eu,nn),fe.bind(eu,nn)}}return nn}function ip(M,P){M.ambientLightColor.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function sp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,P,G){const z=Ue.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ue.get(M.texture).__webglTexture=P,Ue.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:G,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){const G=Ue.get(M);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,G=0){j=M,J=P,W=G;let z=null,H=!1,de=!1;if(M){const ue=Ue.get(M);if(ue.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(I.FRAMEBUFFER,ue.__webglFramebuffer),Me.copy(M.viewport),ye.copy(M.scissor),Ze=M.scissorTest,le.viewport(Me),le.scissor(ye),le.setScissorTest(Ze),q=-1;return}else if(ue.__webglFramebuffer===void 0)Be.setupRenderTarget(M);else if(ue.__hasExternalTextures)Be.rebindTextures(M,Ue.get(M.texture).__webglTexture,Ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Oe=M.depthTexture;if(ue.__boundDepthTexture!==Oe){if(Oe!==null&&Ue.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(M)}}const ve=M.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(de=!0);const Pe=Ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pe[P])?z=Pe[P][G]:z=Pe[P],H=!0):M.samples>0&&Be.useMultisampledRTT(M)===!1?z=Ue.get(M).__webglMultisampledFramebuffer:Array.isArray(Pe)?z=Pe[G]:z=Pe,Me.copy(M.viewport),ye.copy(M.scissor),Ze=M.scissorTest}else Me.copy(Ne).multiplyScalar(_e).round(),ye.copy(ot).multiplyScalar(_e).round(),Ze=Mt;if(G!==0&&(z=D),le.bindFramebuffer(I.FRAMEBUFFER,z)&&le.drawBuffers(M,z),le.viewport(Me),le.scissor(ye),le.setScissorTest(Ze),H){const ue=Ue.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,ue.__webglTexture,G)}else if(de){const ue=P;for(let ve=0;ve<M.textures.length;ve++){const Pe=Ue.get(M.textures[ve]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ve,Pe.__webglTexture,G,ue)}}else if(M!==null&&G!==0){const ue=Ue.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ue.__webglTexture,G)}q=-1};function jd(M){const P=Ue.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=Et.textureFormatReadable(M.format),P.__typeReadable=Et.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,G,z,H,de,we,ue=0){if(!(M&&M.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve){const Pe=le.getBoundFramebuffer(I.READ_FRAMEBUFFER);le.bindFramebuffer(I.READ_FRAMEBUFFER,ve);try{const Oe=M.textures[ue],je=Oe.format,Ae=Oe.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ue);const $e=jd(Oe);if($e.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-z&&G>=0&&G<=M.height-H&&I.readPixels(P,G,z,H,se.convert(je),se.convert(Ae),de)}finally{le.bindFramebuffer(I.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(M,P,G,z,H,de,we,ue=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve)if(P>=0&&P<=M.width-z&&G>=0&&G<=M.height-H){const Pe=le.getBoundFramebuffer(I.READ_FRAMEBUFFER);le.bindFramebuffer(I.READ_FRAMEBUFFER,ve);const Oe=M.textures[ue],je=Oe.format,Ae=Oe.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ue);const $e=jd(Oe);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ct=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.bufferData(I.PIXEL_PACK_BUFFER,de.byteLength,I.STREAM_READ),I.readPixels(P,G,z,H,se.convert(je),se.convert(Ae),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(I.READ_FRAMEBUFFER,Pe);const ht=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await em(I,ht,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,de),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ct),I.deleteSync(ht),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,G=0){const z=Math.pow(2,-G),H=Math.floor(M.image.width*z),de=Math.floor(M.image.height*z),we=P!==null?P.x:0,ue=P!==null?P.y:0;Be.setTexture2D(M,0),le.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,we,ue,H,de),le.unbindTexture()},this.copyTextureToTexture=function(M,P,G=null,z=null,H=0,de=0){let we,ue,ve,Pe,Oe,je,Ae,$e,Ct;const ht=M.isCompressedTexture?M.mipmaps[de]:M.image;if(G!==null)we=G.max.x-G.min.x,ue=G.max.y-G.min.y,ve=G.isBox3?G.max.z-G.min.z:1,Pe=G.min.x,Oe=G.min.y,je=G.isBox3?G.min.z:0;else{const nt=Math.pow(2,-H);we=Math.floor(M.width*nt),ue=Math.floor(M.height*nt),M.isDataArrayTexture?ve=ht.depth:M.isData3DTexture?ve=Math.floor(ht.depth*nt):ve=1,Pe=0,Oe=0,je=0}z!==null?(Ae=z.x,$e=z.y,Ct=z.z):(Ae=0,$e=0,Ct=0);const ct=se.convert(P.format),tn=se.convert(P.type);let Te;P.isData3DTexture?(Be.setTexture3D(P,0),Te=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Be.setTexture2DArray(P,0),Te=I.TEXTURE_2D_ARRAY):(Be.setTexture2D(P,0),Te=I.TEXTURE_2D),le.activeTexture(I.TEXTURE0),le.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),le.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),le.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);const un=le.getParameter(I.UNPACK_ROW_LENGTH),rt=le.getParameter(I.UNPACK_IMAGE_HEIGHT),ps=le.getParameter(I.UNPACK_SKIP_PIXELS),nn=le.getParameter(I.UNPACK_SKIP_ROWS),Fa=le.getParameter(I.UNPACK_SKIP_IMAGES);le.pixelStorei(I.UNPACK_ROW_LENGTH,ht.width),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht.height),le.pixelStorei(I.UNPACK_SKIP_PIXELS,Pe),le.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),le.pixelStorei(I.UNPACK_SKIP_IMAGES,je);const $i=M.isDataArrayTexture||M.isData3DTexture,ms=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){const nt=Ue.get(M),Wt=Ue.get(P),Yn=Ue.get(nt.__renderTarget),gt=Ue.get(Wt.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,Yn.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Bt=0;Bt<ve;Bt++)$i&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.get(M).__webglTexture,H,je+Bt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,de,Ct+Bt)),I.blitFramebuffer(Pe,Oe,Pe+we,Oe+ue,Ae,$e,Ae+we,$e+ue,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Ue.has(M)){const nt=Ue.get(M),Wt=Ue.get(P);le.bindFramebuffer(I.READ_FRAMEBUFFER,k),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,X);for(let Yn=0;Yn<ve;Yn++)$i?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nt.__webglTexture,H,je+Yn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nt.__webglTexture,H),ms?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,de,Ct+Yn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,de),H!==0?I.blitFramebuffer(Pe,Oe,Pe+we,Oe+ue,Ae,$e,Ae+we,$e+ue,I.COLOR_BUFFER_BIT,I.NEAREST):ms?I.copyTexSubImage3D(Te,de,Ae,$e,Ct+Yn,Pe,Oe,we,ue):I.copyTexSubImage2D(Te,de,Ae,$e,Pe,Oe,we,ue);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ms?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Te,de,Ae,$e,Ct,we,ue,ve,ct,tn,ht.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(Te,de,Ae,$e,Ct,ht.width,ht.height,ve,ct,ht.data):I.texSubImage3D(Te,de,Ae,$e,Ct,we,ue,ve,ct,tn,ht):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,de,Ae,$e,we,ue,ct,tn,ht.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,de,Ae,$e,ht.width,ht.height,ct,ht.data):I.texSubImage2D(I.TEXTURE_2D,de,Ae,$e,we,ue,ct,tn,ht);le.pixelStorei(I.UNPACK_ROW_LENGTH,un),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,rt),le.pixelStorei(I.UNPACK_SKIP_PIXELS,ps),le.pixelStorei(I.UNPACK_SKIP_ROWS,nn),le.pixelStorei(I.UNPACK_SKIP_IMAGES,Fa),de===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&I.generateMipmap(Te),le.unbindTexture()},this.initRenderTarget=function(M){Ue.get(M).__webglFramebuffer===void 0&&Be.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Be.setTextureCube(M,0):M.isData3DTexture?Be.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Be.setTexture2DArray(M,0):Be.setTexture2D(M,0),le.unbindTexture()},this.resetState=function(){J=0,W=0,j=null,le.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const ih={type:"change"},Cd={type:"start"},uf={type:"end"},lo=new yd,sh=new Ii,$v=Math.cos(70*rm.DEG2RAD),kt=new N,vn=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kl=1e-6;class Kv extends Km{constructor(e,t=null){super(e,t),this.state=at.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:dr.ROTATE,MIDDLE:dr.DOLLY,RIGHT:dr.PAN},this.touches={ONE:rr.ROTATE,TWO:rr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new as,this._lastTargetPosition=new N,this._quat=new as().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nu,this._sphericalDelta=new Nu,this._scale=1,this._panOffset=new N,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new N,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jv.bind(this),this._onPointerDown=Zv.bind(this),this._onPointerUp=Qv.bind(this),this._onContextMenu=rM.bind(this),this._onMouseWheel=tM.bind(this),this._onKeyDown=nM.bind(this),this._onTouchStart=iM.bind(this),this._onTouchMove=sM.bind(this),this._onMouseDown=jv.bind(this),this._onMouseMove=eM.bind(this),this._interceptControlDown=aM.bind(this),this._interceptControlUp=oM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=at.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ih),this.update(),this.state=at.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=vn:i>Math.PI&&(i-=vn),s<-Math.PI?s+=vn:s>Math.PI&&(s-=vn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=kt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(lo.origin.copy(this.object.position),lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lo.direction))<$v?this.object.lookAt(this.target):(sh.setFromNormalAndCoplanarPoint(this.object.up,this.target),lo.intersectPlane(sh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kl||this._lastTargetPosition.distanceToSquared(this.target)>kl?(this.dispatchEvent(ih),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vn/60*this.autoRotateSpeed*e:vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;kt.copy(s).sub(this.target);let r=kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Zv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Jv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Qv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(uf),this.state=at.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function jv(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case dr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=at.DOLLY;break;case dr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}break;case dr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Cd)}function eM(n){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function tM(n){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(n.preventDefault(),this.dispatchEvent(Cd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(uf))}function nM(n){this.enabled!==!1&&this._handleKeyDown(n)}function iM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case rr.ROTATE:if(this.enableRotate===!1){this.state=at.NONE;break}this._handleTouchStartRotate(n),this.state=at.TOUCH_ROTATE;break;case rr.PAN:if(this.enablePan===!1){this.state=at.NONE;break}this._handleTouchStartPan(n),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case rr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=at.TOUCH_DOLLY_PAN;break;case rr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Cd)}function sM(n){switch(this._trackPointer(n),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=at.NONE}}function rM(n){this.enabled!==!1&&n.preventDefault()}function aM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lM(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Gn;l.morphTargetsRelative=o;let c=0;for(let d=0;d<n.length;++d){const u=n[d];let h=0,_=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in u.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(u.attributes[x]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in u.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(u.morphAttributes[x]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,d),c+=x}}if(t){let d=0;const u=[];for(let h=0;h<n.length;++h){const _=n[h].index;for(let x=0;x<_.count;++x)u.push(_.getX(x)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(const d in r){const u=rh(r[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in a){const u=a[d][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){const _=[];for(let f=0;f<a[d].length;++f)_.push(a[d][f][h]);const x=rh(_);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(x)}}}return l}function rh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=d.isInterleavedBufferAttribute?Hn:d.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new e(r),o=new Mi(a,t,i);let l=0;for(let c=0;c<n.length;++c){const d=n[c];if(d.isInterleavedBufferAttribute){const u=l/t;for(let h=0,_=d.count;h<_;h++)for(let x=0;x<t;x++){const f=d.getComponent(h,x);o.setComponent(h+u,x,f)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}const cM=new Float64Array(1);new Int32Array(cM.buffer);function yn(n,e,t=1337){let i=n*374761393+e*668265263+t*1442695041|0;return i=(i^i>>>13)*1274126177,((i^i>>>16)>>>0)/4294967295}function jt(n,e=1,t=1,i=!0,s=!1){const r=new Pm(n);return r.magFilter=s?on:ft,r.minFilter=s?on:ft,r.generateMipmaps=!1,r.wrapS=e===1&&t===1&&s?ti:da,r.wrapT=e===1&&t===1&&s?ti:da,r.repeat.set(e,t),r.colorSpace=i?Sn:Oi,r.needsUpdate=!0,r}function en(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return i.imageSmoothingEnabled=!1,[t,i]}function dM(n){return[n>>16&255,n>>8&255,n&255]}function At(n){return Math.max(0,Math.min(255,Math.round(n)))}function uM(n=3,e=3){const[i,s]=en(64,64),[r,a]=en(64,64),[o,l]=en(64,64),c=s.createImageData(64,64),d=a.createImageData(64,64),u=l.createImageData(64,64);for(let h=0;h<64;h+=1)for(let _=0;_<64;_+=1){const x=(h*64+_)*4,f=_%32,m=h%32,p=f===0||m===0,S=f===1||m===1,A=yn(_,h,11),E=yn(Math.floor(_/4),Math.floor(h/4),29),T=yn(Math.floor(_/8),Math.floor(h/8),47);let y=54+E*14+(A-.5)*10,g=62+E*14+(A-.5)*10,b=74+E*15+(A-.5)*10,L=135+(A-.5)*28,C=212+(A-.5)*24;T>.72?(y*=.82,g*=.85,b*=.89,C=105+A*20):T<.16&&E>.5&&(y+=10,g+=4,b-=4),_>36&&_<58&&h===Math.floor(42+(_-36)*.45+(E>.5?1:0))&&(y-=16,g-=16,b-=16,L=45),p?(y-=26,g-=28,b-=30,L=24,C=245):S&&(y+=9,g+=10,b+=11,L=190),c.data[x]=At(y),c.data[x+1]=At(g),c.data[x+2]=At(b),c.data[x+3]=255,d.data[x]=d.data[x+1]=d.data[x+2]=At(L),d.data[x+3]=255,u.data[x]=u.data[x+1]=u.data[x+2]=At(C),u.data[x+3]=255}return s.putImageData(c,0,0),a.putImageData(d,0,0),l.putImageData(u,0,0),{map:jt(i,n,e,!0),bumpMap:jt(r,n,e,!1),roughnessMap:jt(o,n,e,!1)}}function hM(n=2,e=1){const[s,r]=en(64,64),[a,o]=en(64,64),l=r.createImageData(64,64),c=o.createImageData(64,64);for(let d=0;d<64;d+=1)for(let u=0;u<64;u+=1){const h=(d*64+u)*4,_=yn(u,d,71),x=yn(Math.floor(u/4),Math.floor(d/4),83),f=yn(Math.floor(u/2),3,97),m=u%32===0||d%21===0,p=(u%32===4||u%32===28)&&(d%21===4||d%21===17);let S=82+x*14+(_-.5)*10,A=88+x*13+(_-.5)*10,E=92+x*12+(_-.5)*10,T=135+(_-.5)*24;if(d<9){const y=.72+d/9*.28;S*=y,A*=y,E*=y}if(f>.78&&d<38*f){const y=1-d/(38*f);S+=18*y,A-=10*y,E-=20*y}if(d>49){const y=(d-49)/15;S=S*(1-y*.35)+46*(y*.35),A=A*(1-y*.42)+38*(y*.42),E=E*(1-y*.45)+32*(y*.45)}m?(S-=24,A-=26,E-=26,T=40):(u%32===1||d%21===1)&&(S+=8,A+=8,E+=8,T=178),p&&(S=56,A=58,E=62,T=225),l.data[h]=At(S),l.data[h+1]=At(A),l.data[h+2]=At(E),l.data[h+3]=255,c.data[h]=c.data[h+1]=c.data[h+2]=At(T),c.data[h+3]=255}return r.putImageData(l,0,0),o.putImageData(c,0,0),{map:jt(s,n,e,!0),bumpMap:jt(a,n,e,!1)}}function fM(){const[e,t]=en(64,64),[i,s]=en(64,64),r=t.createImageData(64,64),a=s.createImageData(64,64);for(let o=0;o<64;o+=1)for(let l=0;l<64;l+=1){const c=(o*64+l)*4,d=l%4===0?16:l%4===2?-18:0,u=yn(l,o,211),h=l>=26&&l<=52&&o>=34&&o<=54,_=l<3||l>60||o<3||o>60,x=yn(Math.floor(l/3),Math.floor(o/5),227)>.72||o>50;let f=92+d+(u-.5)*12,m=98+d+(u-.5)*12,p=104+d+(u-.5)*12,S=128+d*4;h?(f=104+(u-.5)*12,m=86+(u-.5)*10,p=72+(u-.5)*10,S=215,(l===26||l===52||o===34||o===54)&&(f-=32,m-=32,p-=32,S=60)):x&&(f+=24,m-=4,p-=16),o>=16&&o<=20&&l>=10&&l<=54&&(f=198+(u-.5)*18,m=136+(u-.5)*14,p=34+(u-.5)*8),_&&(f=52,m=56,p=62,S=230),r.data[c]=At(f),r.data[c+1]=At(m),r.data[c+2]=At(p),r.data[c+3]=255,a.data[c]=a.data[c+1]=a.data[c+2]=At(S),a.data[c+3]=255}return t.putImageData(r,0,0),s.putImageData(a,0,0),{map:jt(e,1,1,!0),bumpMap:jt(i,1,1,!1)}}function La(n=3883597,e=.24,t=!0){const[s,r]=en(64,64),[a,o]=en(64,64),[l,c,d]=dM(n),u=r.createImageData(64,64),h=o.createImageData(64,64);for(let _=0;_<64;_+=1)for(let x=0;x<64;x+=1){const f=(_*64+x)*4,m=yn(x,_,307),p=yn(Math.floor(x/6),Math.floor(_/3),313);let S=l+(m-.5)*16,A=c+(m-.5)*16,E=d+(m-.5)*16,T=128+(m-.5)*28;p>1-e&&(S+=34,A+=6,E-=12,T+=18),(_===0||_===63||x===0||x===63)&&(S-=14,A-=14,E-=14,T=70),u.data[f]=At(S),u.data[f+1]=At(A),u.data[f+2]=At(E),u.data[f+3]=255,h.data[f]=h.data[f+1]=h.data[f+2]=At(T),h.data[f+3]=255}return r.putImageData(u,0,0),t&&o.putImageData(h,0,0),{map:jt(s,1,1,!0),bumpMap:t?jt(a,1,1,!1):void 0}}function pM(n=2,e=3,t=!0){const[s,r]=en(32,32),[a,o]=en(32,32),l=r.createImageData(32,32),c=o.createImageData(32,32);for(let d=0;d<32;d+=1)for(let u=0;u<32;u+=1){const h=(d*32+u)*4,_=u%4===0||d%4===0||u===31||d===31,x=u<2||d<2||u>29||d>29,f=yn(u,d,401);if(x||_){const m=f>.78?16:0;l.data[h]=At(72+m+(f-.5)*14),l.data[h+1]=At(78+(f-.5)*14),l.data[h+2]=At(88+(f-.5)*14),c.data[h]=c.data[h+1]=c.data[h+2]=225}else l.data[h]=10,l.data[h+1]=14,l.data[h+2]=20,c.data[h]=c.data[h+1]=c.data[h+2]=20;l.data[h+3]=255,c.data[h+3]=255}return r.putImageData(l,0,0),t&&o.putImageData(c,0,0),{map:jt(s,n,e,!0),bumpMap:t?jt(a,n,e,!1):void 0}}function mM(){const[n,e]=en(64,16);e.fillStyle="#eab308",e.fillRect(0,0,64,16),e.fillStyle="#18181b";for(let t=-16;t<80;t+=16)e.beginPath(),e.moveTo(t,0),e.lineTo(t+8,0),e.lineTo(t,16),e.lineTo(t-8,16),e.closePath(),e.fill();for(let t=0;t<16;t+=1)for(let i=0;i<64;i+=1)yn(i,t,509)>.84&&(e.fillStyle="rgba(20, 18, 16, 0.35)",e.fillRect(i,t,1,1));return jt(n,2,1,!0)}function gM(){const[n,e]=en(32,32);for(let t=0;t<32;t+=1)for(let i=0;i<32;i+=1){const s=(i+t)%2===0?6:-6,r=t%11===0?-12:0,a=(yn(i,t,601)-.5)*10;e.fillStyle=`rgb(${At(88+s+r+a)}, ${At(98+s+r+a)}, ${At(72+s+r+a)})`,e.fillRect(i,t,1,1)}return jt(n,2,2,!0)}function _M(){const[n,e]=en(32,40);e.fillStyle="#c8be9d",e.fillRect(0,0,32,40),e.fillStyle="rgba(215, 200, 150, 0.75)",e.fillRect(10,0,12,4),e.fillStyle="#332e26",e.fillRect(4,7,24,3);for(let t=13;t<34;t+=4)e.fillStyle=t===21?"#8b2f24":"#4a4338",e.fillRect(5,t,10+Math.floor(yn(t,1,709)*13),2);return jt(n,1,1,!0)}function xM(){const[e,t]=en(64,64),i=t.createRadialGradient(64/2,64/2,4,64/2,64/2,64/2);return i.addColorStop(0,"rgba(0, 0, 0, 0.58)"),i.addColorStop(.65,"rgba(0, 0, 0, 0.25)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),jt(e,1,1,!1,!0)}function vM(){const[e,t]=en(64,64),i=t.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);return i.addColorStop(0,"rgba(255, 255, 255, 0.92)"),i.addColorStop(.38,"rgba(255, 255, 255, 0.44)"),i.addColorStop(.72,"rgba(255, 255, 255, 0.12)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),jt(e,1,1,!0,!0)}function MM(){const[n,e]=en(32,24);e.fillStyle="#131820",e.fillRect(0,0,32,24);for(let t=2;t<22;t+=4)e.fillStyle="#3b424d",e.fillRect(2,t,28,2),e.fillStyle="#556070",e.fillRect(2,t,28,1);return e.strokeStyle="#475569",e.lineWidth=2,e.strokeRect(1,1,30,22),jt(n,1,1,!0)}const Xt=.42,Ir=[{id:"bunk",title:"UNIT 0 · BUNKHOUSE",x0:-2.4,x1:2.4,z0:-2.7,z1:2.7},{id:"granny",title:"GRANNY TANG'S SOUP ROOM",x0:2.82,x1:9.2,z0:-2.7,z1:2.7},{id:"util",title:"UTILITY STASH CLOSET",x0:2.82,x1:4.88,z0:-6.5,z1:-3.12},{id:"pipe",title:"PIPE SEAM CORRIDOR",x0:5.3,x1:9.2,z0:-6.5,z1:-3.12},{id:"filter",title:"WEST FILTER BANK",x0:-2.4,x1:9.2,z0:3.12,z1:7.2},{id:"tenement",title:"TENEMENT ROW",x0:9.62,x1:15.6,z0:-6.5,z1:-3.12},{id:"buck",title:"BUCK'S CORNER",x0:9.62,x1:15.6,z0:-2.7,z1:2.7},{id:"cistern",title:"TOXIC CISTERN",x0:9.62,x1:15.6,z0:3.12,z1:7.2},{id:"sec_hall",title:"SECURITY CHECKPOINT",x0:16.02,x1:22.02,z0:-6.5,z1:-3.12},{id:"caisson",title:"CAISSON STAGING",x0:16.02,x1:22.02,z0:-2.7,z1:2.7},{id:"culvert",title:"DRY CULVERT",x0:16.02,x1:22.02,z0:3.12,z1:7.2},{id:"lift",title:"LIFT F14 · WASTE SHAFT",x0:22.44,x1:28.4,z0:-6.5,z1:-3.12},{id:"pump_bay",title:"PUMP BAY · 0-E",x0:22.44,x1:28.4,z0:-2.7,z1:2.7},{id:"medbay",title:"MED-BAY DRAIN",x0:22.44,x1:28.4,z0:3.12,z1:7.2},{id:"control",title:"CONTROL CHAMBER",x0:28.82,x1:33.8,z0:-2.7,z1:2.7},{id:"valves",title:"VALVE FLOOR",x0:28.82,x1:33.8,z0:3.12,z1:7.2}],SM=Object.fromEntries(Ir.map(n=>[n.id,n]));function Li(n,e,t,i,s,r,a,o){const l=Math.max(.45,s*.5-.14);return{id:n,label:e,axis:"x",x:t,z:i,width:s,initialState:r,rooms:a,lockHint:o,passBox:{x0:t-l,x1:t+l,z0:i-.62,z1:i+.62},approaches:[{x:t,z:i-.98},{x:t,z:i+.98}]}}function An(n,e,t,i,s,r,a,o){const l=Math.max(.45,s*.5-.14);return{id:n,label:e,axis:"z",x:t,z:i,width:s,initialState:r,rooms:a,lockHint:o,passBox:{x0:t-.62,x1:t+.62,z0:i-l,z1:i+l},approaches:[{x:t-.96,z:i},{x:t+.96,z:i}]}}const os=[An("d_bunk_granny","Bunkhouse Door",2.61,0,1.44,"closed",["bunk","granny"]),Li("d_granny_pipe","Pipe Seam Hatch",7.3,-2.91,1.42,"closed",["pipe","granny"]),An("d_pipe_util","Utility Stash Door",5.09,-4.65,1.32,"locked",["util","pipe"],"chalk_code"),Li("d_granny_filter","Filter Archway",4.55,2.91,1.62,"open",["granny","filter"]),An("d_pipe_tenement","Maintenance Duct Hatch",9.41,-4.85,1.36,"locked",["pipe","tenement"],"chalk_code"),An("d_granny_buck","Spine Corridor Door",9.41,.2,1.44,"closed",["granny","buck"]),An("d_filter_cistern","Cistern Airlock",9.41,5.15,1.42,"closed",["filter","cistern"]),Li("d_tenement_buck","Buck's Back Door",10.6,-2.91,1.42,"closed",["tenement","buck"]),Li("d_buck_cistern","Cistern North Archway",12.6,2.91,1.62,"open",["buck","cistern"]),An("d_tenement_sec","Security Duct Door",15.81,-4.8,1.38,"closed",["tenement","sec_hall"]),An("d_buck_caisson","East Walkway Door",15.81,.2,1.46,"closed",["buck","caisson"]),An("d_cistern_culvert","Culvert Drop Hatch",15.81,5.15,1.42,"closed",["cistern","culvert"]),Li("d_sec_caisson","Staging Archway",19,-2.91,1.56,"open",["sec_hall","caisson"]),Li("d_caisson_culvert","Culvert Archway",19,2.91,1.62,"open",["caisson","culvert"]),An("d_sec_lift","Pump Back-Stair Hatch",22.23,-4.8,1.38,"locked",["sec_hall","lift"],"sec_override"),An("d_caisson_pump","Pump Room Blast Door",22.23,.2,1.48,"closed",["caisson","pump_bay"]),An("d_culvert_medbay","Med-Bay Drain Door",22.23,5.15,1.42,"closed",["culvert","medbay"]),Li("d_lift_pump","Lift Service Hatch",25.4,-2.91,1.4,"locked",["lift","pump_bay"],"act1_done"),Li("d_pump_medbay","Med-Bay North Door",25.4,2.91,1.42,"closed",["pump_bay","medbay"]),An("d_pump_control","Control Chamber Door",28.61,0,1.46,"closed",["pump_bay","control"]),An("d_medbay_valves","Valve Floor Door",28.61,5.15,1.42,"closed",["medbay","valves"]),Li("d_control_valves","Control Flank Hatch",31.3,2.91,1.38,"locked",["control","valves"],"builder_code")],yM=[{x0:-2.35,x1:0,z0:-2.65,z1:-1.42},{x0:0,x1:.78,z0:-2.65,z1:-1.9},{x0:-2.28,x1:-1.32,z0:-.82,z1:.34},{x0:-2.14,x1:-1.42,z0:1.1,z1:2.02},{x0:1.3,x1:1.85,z0:-2.32,z1:-1.72},{x0:3.3,x1:6.25,z0:-2.65,z1:-1.3},{x0:5.45,x1:7,z0:.35,z1:1.65},{x0:6.5,x1:8.65,z0:-6.45,z1:-5.65},{x0:3.15,x1:4.18,z0:-6.28,z1:-5.45},{x0:-2.32,x1:-1.15,z0:3.4,z1:6.85},{x0:.9,x1:2.25,z0:3.25,z1:4.25},{x0:10.05,x1:12.1,z0:-6.4,z1:-5.35},{x0:13.35,x1:15.2,z0:-6.4,z1:-5.35},{x0:11.4,x1:14.3,z0:-2.6,z1:-1.25},{x0:10,x1:11.05,z0:1.35,z1:2.3},{x0:11.35,x1:14.1,z0:4.55,z1:6.3},{x0:9.85,x1:10.75,z0:3.4,z1:4.2},{x0:17.8,x1:19.6,z0:-6.4,z1:-5.55},{x0:20.4,x1:21.65,z0:-6.4,z1:-5.55},{x0:17.4,x1:18.6,z0:-1.5,z1:-.75},{x0:20.1,x1:21.3,z0:.75,z1:1.5},{x0:17.5,x1:20.2,z0:6.1,z1:7.05},{x0:23.6,x1:27.1,z0:-6.42,z1:-5.68},{x0:23.5,x1:24.9,z0:-2.55,z1:-1.35},{x0:26.2,x1:27.4,z0:-.6,z1:.7},{x0:23.4,x1:24.8,z0:4.1,z1:5.55},{x0:26.8,x1:28.1,z0:3.35,z1:4.25},{x0:32,x1:33.55,z0:-2.35,z1:1.2},{x0:29.8,x1:31.4,z0:4.4,z1:5.75},{x0:32.3,x1:33.5,z0:5.65,z1:6.8}];function Xc(n,e){for(const t of Ir)if(n>=t.x0-.16&&n<=t.x1+.16&&e>=t.z0-.16&&e<=t.z1+.16)return t;return null}const yr=.42,Pd=-2.4,Ld=-6.5,jn=Math.ceil((33.8-Pd)/yr)+1,Ao=Math.ceil((7.2-Ld)/yr)+1;function ah(n,e){return[Math.max(0,Math.min(jn-1,Math.round((n-Pd)/yr))),Math.max(0,Math.min(Ao-1,Math.round((e-Ld)/yr)))]}function co(n,e){return{x:Pd+n*yr,z:Ld+e*yr}}function oh(n,e,t){return n>=t.x0&&n<=t.x1&&e>=t.z0&&e<=t.z1}function uo(n,e,t){let i=!1;for(const s of os)if(s.passBox&&t[s.id]==="open"&&oh(n,e,s.passBox)){i=!0;break}if(!i){for(const s of Ir)if(n>=s.x0+.28&&n<=s.x1-.28&&e>=s.z0+.28&&e<=s.z1-.28){i=!0;break}}if(!i)return!1;for(const s of yM)if(oh(n,e,s))return!1;return!0}function EM(n,e,t){const[i,s]=ah(n.x,n.z);let[r,a]=ah(e.x,e.z);const o=s*jn+i,l=co(r,a);if(!uo(l.x,l.z,t)){let p=!1;for(let S=1;S<=3&&!p;S+=1)for(let A=-S;A<=S&&!p;A+=1)for(let E=-S;E<=S&&!p;E+=1){const T=r+E,y=a+A;if(T<0||y<0||T>=jn||y>=Ao)continue;const g=co(T,y);uo(g.x,g.z,t)&&(r=T,a=y,p=!0)}if(!p)return[]}const c=a*jn+r;if(c===o)return[];const d=[o],u=new Int32Array(jn*Ao);u.fill(-1),u[o]=o;const h=[[1,0],[-1,0],[0,1],[0,-1]];let _=0,x=!1;for(;_<d.length;){const p=d[_++];if(p===c){x=!0;break}const S=p%jn,A=(p-S)/jn;for(const[E,T]of h){const y=S+E,g=A+T;if(y<0||g<0||y>=jn||g>=Ao)continue;const b=g*jn+y;if(u[b]!==-1)continue;const L=co(y,g);uo(L.x,L.z,t)&&(u[b]=p,d.push(b))}}if(!x)return[];const f=[];let m=c;for(;m!==o;){const p=m%jn,S=(m-p)/jn;f.push(co(p,S)),m=u[m]}return f.reverse(),uo(e.x,e.z,t)&&f.length>0&&(f[f.length-1]={x:e.x,z:e.z}),f}const bM={bunk:{color:16498468,intensity:6.4,x:.25,y:2.35,z:-.35,dist:9.2},granny:{color:16096779,intensity:6.8,x:5.5,y:2.3,z:-.2,dist:10.5},pipe:{color:9741240,intensity:4.8,x:7.3,y:2.4,z:-4.9,dist:9},util:{color:16498468,intensity:4.4,x:3.85,y:2.2,z:-4.8,dist:7},filter:{color:2282478,intensity:5.2,x:.3,y:2.3,z:5.2,dist:10.5},tenement:{color:16096779,intensity:5.4,x:12.6,y:2.3,z:-4.8,dist:9.5},buck:{color:16498468,intensity:6.6,x:12.6,y:2.35,z:0,dist:10.5},cistern:{color:1096065,intensity:6,x:12.6,y:2.2,z:5.2,dist:10},sec_hall:{color:16347926,intensity:5.6,x:19,y:2.35,z:-4.8,dist:9.5},caisson:{color:16096779,intensity:5.8,x:19,y:2.35,z:0,dist:10.5},culvert:{color:3718648,intensity:4.8,x:19,y:2.3,z:5.2,dist:10},lift:{color:16638023,intensity:6.8,x:25.4,y:2.5,z:-4.8,dist:10.5},pump_bay:{color:16347926,intensity:6.2,x:25.4,y:2.4,z:0,dist:10.5},medbay:{color:16478597,intensity:5.4,x:25.4,y:2.3,z:5.2,dist:10},control:{color:16007006,intensity:6.4,x:31.3,y:2.4,z:0,dist:10},valves:{color:15381256,intensity:5.4,x:31.3,y:2.3,z:5.2,dist:9.5}},Qn=Math.PI/2,wM=[{room:"tenement",x:11.05,y:.34,z:-5.85,w:1.88,h:.09,d:.92,mat:"steel",castShadow:!0,inspect:"Cramped iron bunk bolted straight to the exhaust wall."},{room:"tenement",x:11.05,y:.44,z:-5.85,w:1.78,h:.14,d:.84,mat:"blanket"},{room:"tenement",x:10.42,y:.55,z:-5.85,w:.38,h:.1,d:.58,mat:"cloth"},{room:"tenement",x:11.05,y:1.24,z:-5.85,w:1.88,h:.08,d:.92,mat:"steel",castShadow:!0},{room:"tenement",x:11.05,y:1.34,z:-5.85,w:1.78,h:.14,d:.84,mat:"blanket"},{room:"tenement",x:10.42,y:1.45,z:-5.85,w:.38,h:.1,d:.58,mat:"cloth"},{room:"tenement",x:10.14,y:.92,z:-6.28,w:.07,h:1.84,d:.07,mat:"steel"},{room:"tenement",x:11.96,y:.92,z:-6.28,w:.07,h:1.84,d:.07,mat:"steel"},{room:"tenement",x:10.14,y:.92,z:-5.42,w:.07,h:1.84,d:.07,mat:"steel"},{room:"tenement",x:11.96,y:.92,z:-5.42,w:.07,h:1.84,d:.07,mat:"steel"},{room:"tenement",x:11.72,y:.72,z:-5.36,w:.04,h:1.34,d:.04,mat:"steel"},{room:"tenement",x:11.42,y:.72,z:-5.36,w:.04,h:1.34,d:.04,mat:"steel"},{room:"tenement",x:11.57,y:.65,z:-5.36,w:.3,h:.04,d:.04,mat:"steel"},{room:"tenement",x:11.57,y:1,z:-5.36,w:.3,h:.04,d:.04,mat:"steel"},{room:"tenement",x:14.25,y:.34,z:-5.85,w:1.75,h:.09,d:.92,mat:"steel",castShadow:!0},{room:"tenement",x:14.25,y:.44,z:-5.85,w:1.66,h:.14,d:.84,mat:"blanket"},{room:"tenement",x:14.82,y:.55,z:-5.85,w:.36,h:.1,d:.56,mat:"cloth"},{room:"tenement",x:14.25,y:1.24,z:-5.85,w:1.75,h:.08,d:.92,mat:"steel",castShadow:!0},{room:"tenement",x:14.25,y:1.34,z:-5.85,w:1.66,h:.14,d:.84,mat:"slate"},{room:"tenement",x:13.4,y:.92,z:-6.28,w:.07,h:1.84,d:.07,mat:"steel"},{room:"tenement",x:15.1,y:.92,z:-6.28,w:.07,h:1.84,d:.07,mat:"steel"},{room:"tenement",x:13.4,y:.92,z:-5.42,w:.07,h:1.84,d:.07,mat:"steel"},{room:"tenement",x:15.1,y:.92,z:-5.42,w:.07,h:1.84,d:.07,mat:"steel"},{room:"tenement",x:12.6,y:.42,z:-5.95,w:.48,h:.84,d:.48,mat:"red",shape:"cyl",inspect:"Patchy kerosene heater warming two families."},{room:"tenement",x:12.6,y:.88,z:-5.95,w:.34,h:.08,d:.34,mat:"steel",shape:"cyl"},{room:"tenement",x:12.6,y:.44,z:-5.7,w:.26,h:.28,d:.04,mat:"glowAmber"},{room:"tenement",x:11.4,y:2.18,z:-6.46,w:.82,h:.52,d:.04,mat:"vent",shape:"plane"},{room:"tenement",x:12.6,y:2.48,z:-5.65,w:.03,h:5.5,d:.03,mat:"steel",shape:"cyl",rotZ:Qn},{room:"tenement",x:11.75,y:2.26,z:-5.65,w:.42,h:.46,d:.03,mat:"cloth"},{room:"tenement",x:12.35,y:2.24,z:-5.65,w:.36,h:.5,d:.03,mat:"amber"},{room:"tenement",x:13.05,y:2.28,z:-5.65,w:.46,h:.42,d:.03,mat:"slate"},{room:"tenement",x:12.55,y:.16,z:-5.28,w:.32,h:.32,d:.24,mat:"steel",shape:"cyl",inspect:"Warm soapy basin for mending overalls."},{room:"tenement",x:15.05,y:.25,z:-3.72,w:.76,h:.5,d:.66,mat:"hazard",castShadow:!0,crateLoot:{id:"p3d_ten_crate",money:45,itemId:"med_stim",label:"Tenement Footlocker"}},{room:"tenement",x:15.05,y:.26,z:-4.16,w:.24,h:.2,d:.24,mat:"copper",shape:"cyl"},{room:"buck",x:12.85,y:.52,z:-1.92,w:2.65,h:1.04,d:1.15,mat:"wood",castShadow:!0},{room:"buck",x:12.85,y:.22,z:-1.32,w:2.58,h:.08,d:.08,mat:"steel"},{room:"buck",x:12.85,y:.78,z:-1.32,w:2.58,h:.08,d:.08,mat:"steel"},{room:"buck",x:12.85,y:1.08,z:-1.92,w:2.75,h:.12,d:1.24,mat:"steel"},{room:"buck",x:12.85,y:2.12,z:-1.85,w:2.9,h:.09,d:1.48,mat:"awning",rotX:.12,castShadow:!0},{room:"buck",x:12.85,y:2.02,z:-1.16,w:2.92,h:.14,d:.06,mat:"amber"},{room:"buck",x:11.72,y:1.56,z:-2.35,w:.1,h:1.12,d:.1,mat:"steel"},{room:"buck",x:13.98,y:1.56,z:-2.35,w:.1,h:1.12,d:.1,mat:"steel"},{room:"buck",x:11.62,y:1.86,z:-1.25,w:.14,h:.22,d:.14,mat:"glowAmber",shape:"cyl"},{room:"buck",x:14.08,y:1.86,z:-1.25,w:.14,h:.22,d:.14,mat:"glowAmber",shape:"cyl"},{room:"buck",x:12.1,y:1.33,z:-1.92,w:.5,h:.4,d:.4,mat:"dark",inspect:"Cracked CRT tracking Sump IOU rates."},{room:"buck",x:12.1,y:1.34,z:-1.71,w:.38,h:.28,d:.03,mat:"glowCyan"},{room:"buck",x:12.95,y:1.24,z:-1.82,w:.62,h:.18,d:.36,mat:"hazard"},{room:"buck",x:13.65,y:1.27,z:-1.9,w:.26,h:.26,d:.26,mat:"copper",shape:"cyl"},{room:"buck",x:12.85,y:1.62,z:-2.62,w:2.4,h:.68,d:.08,mat:"dark"},{room:"buck",x:12.85,y:1.98,z:-2.5,w:2.46,h:.06,d:.24,mat:"steel"},{room:"buck",x:12.25,y:2.15,z:-2.5,w:.34,h:.26,d:.2,mat:"amber"},{room:"buck",x:13.35,y:2.13,z:-2.5,w:.28,h:.22,d:.2,mat:"red"},{room:"buck",x:12.85,y:2.66,z:-2.5,w:.16,h:5.4,d:.16,mat:"pipe",shape:"cyl",rotZ:Qn},{room:"buck",x:10.22,y:.45,z:1.66,w:.48,h:.9,d:.48,mat:"red",shape:"cyl",castShadow:!0,inspect:"Salvaged copper valves & coil drums."},{room:"buck",x:10.74,y:.38,z:1.88,w:.44,h:.76,d:.44,mat:"copper",shape:"cyl",castShadow:!0},{room:"buck",x:10.42,y:.16,z:2.08,w:.38,h:.14,d:.38,mat:"copper",shape:"torus",rotX:Qn},{room:"cistern",x:12.72,y:.08,z:5.42,w:2.68,h:.16,d:1.65,mat:"toxic",inspect:"Caustic green runoff pool. Keep your boots dry."},{room:"cistern",x:12.72,y:.16,z:4.54,w:2.86,h:.24,d:.16,mat:"hazard"},{room:"cistern",x:12.72,y:.16,z:6.3,w:2.86,h:.24,d:.16,mat:"hazard"},{room:"cistern",x:11.32,y:.16,z:5.42,w:.16,h:.24,d:1.92,mat:"hazard"},{room:"cistern",x:14.12,y:.16,z:5.42,w:.16,h:.24,d:1.92,mat:"hazard"},{room:"cistern",x:11.32,y:.44,z:4.54,w:.12,h:.56,d:.12,mat:"amber",shape:"cyl"},{room:"cistern",x:14.12,y:.44,z:4.54,w:.12,h:.56,d:.12,mat:"amber",shape:"cyl"},{room:"cistern",x:14.12,y:.78,z:4.54,w:.16,h:.16,d:.16,mat:"glowGreen",shape:"cyl"},{room:"cistern",x:12.72,y:.18,z:5.42,w:1.1,h:.7,d:.04,mat:"glowGreen",shape:"plane",rotX:-Qn},{room:"cistern",x:10.12,y:.46,z:3.74,w:.48,h:.92,d:.48,mat:"copper",shape:"cyl",castShadow:!0},{room:"cistern",x:10.56,y:.24,z:3.86,w:.42,h:.72,d:.42,mat:"red",shape:"cyl",rotZ:1.48},{room:"cistern",x:10.8,y:.03,z:4.22,w:.65,h:.65,d:.04,mat:"toxic",shape:"plane",rotX:-Qn},{room:"cistern",x:11.45,y:1.48,z:3.32,w:.2,h:2.95,d:.2,mat:"pipe",shape:"cyl"},{room:"cistern",x:11.45,y:2.2,z:3.32,w:.3,h:.1,d:.3,mat:"steel",shape:"cyl"},{room:"cistern",x:14.9,y:.25,z:6.55,w:.72,h:.5,d:.64,mat:"hazard",castShadow:!0,crateLoot:{id:"p3d_cis_crate",money:50,itemId:"med_stim",label:"Cistern Salvage Crate"}},{room:"sec_hall",x:18.7,y:.5,z:-5.95,w:1.62,h:1,d:.74,mat:"dark",castShadow:!0},{room:"sec_hall",x:18.7,y:1.02,z:-5.95,w:1.68,h:.06,d:.8,mat:"steel"},{room:"sec_hall",x:18.7,y:1.32,z:-6.14,w:.96,h:.54,d:.16,mat:"dark",pickupId:"sec_terminal"},{room:"sec_hall",x:18.46,y:1.32,z:-6.04,w:.36,h:.32,d:.03,mat:"glowAmber"},{room:"sec_hall",x:18.92,y:1.32,z:-6.04,w:.36,h:.32,d:.03,mat:"glowCyan"},{room:"sec_hall",x:18.7,y:1.08,z:-5.72,w:.72,h:.06,d:.24,mat:"slate",rotX:.28},{room:"sec_hall",x:21.02,y:.85,z:-5.95,w:1.12,h:1.7,d:.72,mat:"steel",castShadow:!0,inspect:"Bureau patrol lockers — stripped bare."},{room:"sec_hall",x:20.68,y:1.35,z:-5.58,w:.24,h:.18,d:.02,mat:"vent",shape:"plane"},{room:"sec_hall",x:21.02,y:1.35,z:-5.58,w:.24,h:.18,d:.02,mat:"vent",shape:"plane"},{room:"sec_hall",x:21.36,y:1.35,z:-5.58,w:.24,h:.18,d:.02,mat:"vent",shape:"plane"},{room:"sec_hall",x:20.68,y:.88,z:-5.57,w:.04,h:.22,d:.04,mat:"amber"},{room:"sec_hall",x:21.02,y:.88,z:-5.57,w:.04,h:.22,d:.04,mat:"amber"},{room:"sec_hall",x:21.36,y:.88,z:-5.57,w:.04,h:.22,d:.04,mat:"amber"},{room:"sec_hall",x:16.55,y:.96,z:-5.95,w:.24,h:1.92,d:.36,mat:"dark",castShadow:!0,inspect:"Scanner arch offline; red standby lamp blinking."},{room:"sec_hall",x:17.25,y:.96,z:-5.95,w:.24,h:1.92,d:.36,mat:"dark",castShadow:!0},{room:"sec_hall",x:16.9,y:1.96,z:-5.95,w:.94,h:.2,d:.38,mat:"red"},{room:"sec_hall",x:16.9,y:2.12,z:-5.85,w:.16,h:.1,d:.12,mat:"glowRed"},{room:"sec_hall",x:19,y:2.55,z:-6.34,w:.14,h:5.5,d:.14,mat:"pipe",shape:"cyl",rotZ:Qn},{room:"caisson",x:18,y:.42,z:-1.12,w:1.18,h:.84,d:.52,mat:"steel",castShadow:!0,inspect:"Heavy Bureau barricade shielding the East gate."},{room:"caisson",x:18,y:.72,z:-.85,w:1.1,h:.22,d:.05,mat:"hazard"},{room:"caisson",x:17.55,y:.07,z:-1.12,w:.22,h:.14,d:.78,mat:"dark"},{room:"caisson",x:18.45,y:.07,z:-1.12,w:.22,h:.14,d:.78,mat:"dark"},{room:"caisson",x:20.7,y:.42,z:1.12,w:1.18,h:.84,d:.52,mat:"steel",castShadow:!0,inspect:"Dented riot barrier scored by rivet holes."},{room:"caisson",x:20.7,y:.72,z:1.39,w:1.1,h:.22,d:.05,mat:"hazard"},{room:"caisson",x:20.25,y:.07,z:1.12,w:.22,h:.14,d:.78,mat:"dark"},{room:"caisson",x:21.15,y:.07,z:1.12,w:.22,h:.14,d:.78,mat:"dark"},{room:"caisson",x:16.65,y:.35,z:-2.15,w:.48,h:.7,d:.48,mat:"hazard",inspect:"Beacon warning of Bureau overflow staging."},{room:"caisson",x:16.65,y:1.05,z:-2.15,w:.09,h:.75,d:.09,mat:"steel",shape:"cyl"},{room:"caisson",x:16.65,y:1.5,z:-2.15,w:.24,h:.2,d:.24,mat:"glowAmber",shape:"cyl"},{room:"caisson",x:20.8,y:2.58,z:-2.5,w:.18,h:4,d:.18,mat:"pipe",shape:"cyl",rotZ:Qn},{room:"caisson",x:17.2,y:2.15,z:-2.58,w:.56,h:.38,d:.04,mat:"vent",shape:"plane"},{room:"caisson",x:21.45,y:.35,z:-2.25,w:.52,h:.7,d:.42,mat:"wood",castShadow:!0},{room:"caisson",x:21.45,y:.85,z:-2.25,w:.36,h:.3,d:.36,mat:"copper",shape:"torus",rotX:Qn},{room:"culvert",x:18.85,y:.86,z:6.56,w:2.55,h:1.72,d:.82,mat:"slate",castShadow:!0,pickupId:"carved_wall"},{room:"culvert",x:18.85,y:1.76,z:6.56,w:2.66,h:.12,d:.9,mat:"dark"},{room:"culvert",x:17.85,y:1.15,z:6.13,w:.12,h:.9,d:.05,mat:"copper"},{room:"culvert",x:19.85,y:1.15,z:6.13,w:.12,h:.9,d:.05,mat:"copper"},{room:"culvert",x:18.85,y:1.18,z:6.13,w:1.68,h:.06,d:.03,mat:"glowAmber"},{room:"culvert",x:18.85,y:.94,z:6.13,w:1.24,h:.05,d:.03,mat:"glowAmber"},{room:"culvert",x:17.32,y:.18,z:6.32,w:.22,h:.34,d:.22,mat:"glowAmber",shape:"cyl"},{room:"culvert",x:17.32,y:.38,z:6.32,w:.28,h:.08,d:.28,mat:"copper",shape:"cyl"},{room:"culvert",x:20.38,y:.18,z:6.32,w:.22,h:.34,d:.22,mat:"glowAmber",shape:"cyl"},{room:"culvert",x:20.38,y:.38,z:6.32,w:.28,h:.08,d:.28,mat:"copper",shape:"cyl"},{room:"culvert",x:16.55,y:.24,z:6.62,w:.52,h:.48,d:.44,mat:"slate"},{room:"culvert",x:21.35,y:.28,z:6.42,w:.82,h:.56,d:.68,mat:"amber",castShadow:!0,crateLoot:{id:"p3d_optic_cache",money:55,itemId:"pulse_pistol",label:"Optic Cache"}},{room:"culvert",x:21.35,y:.34,z:6.06,w:.26,h:.16,d:.04,mat:"glowCyan"},{room:"lift",x:25.35,y:1.38,z:-6.12,w:3.3,h:2.76,d:.62,mat:"amber",castShadow:!0,pickupId:"lift_f14"},{room:"lift",x:25.35,y:1.15,z:-5.76,w:1.56,h:2.18,d:.14,mat:"dark"},{room:"lift",x:25.35,y:1.15,z:-5.68,w:.06,h:2.16,d:.06,mat:"copper"},{room:"lift",x:24.48,y:1.38,z:-5.76,w:.16,h:2.66,d:.22,mat:"steel"},{room:"lift",x:26.22,y:1.38,z:-5.76,w:.16,h:2.66,d:.22,mat:"steel"},{room:"lift",x:25.35,y:2.48,z:-5.72,w:1.18,h:.24,d:.08,mat:"dark"},{room:"lift",x:25.35,y:2.48,z:-5.67,w:.88,h:.1,d:.04,mat:"glowAmber"},{room:"lift",x:24.16,y:1.18,z:-5.72,w:.22,h:.36,d:.12,mat:"dark"},{room:"lift",x:24.16,y:1.24,z:-5.65,w:.1,h:.1,d:.04,mat:"glowGreen"},{room:"lift",x:26.58,y:1.48,z:-5.72,w:.08,h:2.6,d:.08,mat:"pipe",shape:"cyl"},{room:"lift",x:23.08,y:.62,z:-5.72,w:.42,h:1.24,d:.42,mat:"hazard",inspect:"Waste-Lift pass scanner. Floor 14 uplink active."},{room:"lift",x:23.08,y:1.34,z:-5.72,w:.22,h:.2,d:.22,mat:"glowAmber",shape:"cyl"},{room:"lift",x:27.62,y:.58,z:-5.72,w:.44,h:1.16,d:.44,mat:"steel",inspect:"Heavy brass gate turnstile."},{room:"lift",x:27.35,y:.88,z:-5.72,w:.06,h:.72,d:.06,mat:"copper",shape:"cyl",rotZ:Qn},{room:"pump_bay",x:23.95,y:1.2,z:-1.95,w:.72,h:2.4,d:.72,mat:"cyan",shape:"cyl",castShadow:!0,inspect:"Industrial pressure column 0-E."},{room:"pump_bay",x:23.95,y:2.44,z:-1.95,w:.82,h:.2,d:.82,mat:"steel",shape:"cyl"},{room:"pump_bay",x:23.95,y:.14,z:-1.95,w:.84,h:.28,d:.84,mat:"steel",shape:"cyl"},{room:"pump_bay",x:24.7,y:1.2,z:-1.95,w:.58,h:2.4,d:.58,mat:"copper",shape:"cyl",castShadow:!0},{room:"pump_bay",x:24.7,y:2.44,z:-1.95,w:.68,h:.18,d:.68,mat:"steel",shape:"cyl"},{room:"pump_bay",x:24.32,y:1.65,z:-1.95,w:.16,h:.88,d:.16,mat:"pipe",shape:"cyl",rotZ:Qn},{room:"pump_bay",x:24.7,y:1.38,z:-1.58,w:.36,h:.08,d:.36,mat:"copper",shape:"torus"},{room:"pump_bay",x:25.45,y:2.58,z:-2.42,w:.22,h:5.2,d:.22,mat:"pipe",shape:"cyl",rotZ:Qn},{room:"pump_bay",x:26.8,y:.62,z:.05,w:1.12,h:1.24,d:1.16,mat:"hazard",castShadow:!0,inspect:"Bolted Bureau ballast crates — full cover!"},{room:"pump_bay",x:26.8,y:1.27,z:.05,w:1.18,h:.08,d:1.22,mat:"steel"},{room:"pump_bay",x:26.8,y:1.44,z:-.32,w:.16,h:.28,d:.16,mat:"glowAmber",shape:"cyl"},{room:"medbay",x:24.1,y:.42,z:4.82,w:1.22,h:.12,d:1.34,mat:"steel",castShadow:!0,inspect:"Stained exam cot beside the floor drain."},{room:"medbay",x:24.1,y:.54,z:4.82,w:1.12,h:.14,d:1.24,mat:"cloth"},{room:"medbay",x:24.1,y:.66,z:4.34,w:.68,h:.1,d:.34,mat:"slate"},{room:"medbay",x:23.58,y:.2,z:4.26,w:.08,h:.4,d:.08,mat:"steel"},{room:"medbay",x:24.62,y:.2,z:4.26,w:.08,h:.4,d:.08,mat:"steel"},{room:"medbay",x:23.58,y:.2,z:5.38,w:.08,h:.4,d:.08,mat:"steel"},{room:"medbay",x:24.62,y:.2,z:5.38,w:.08,h:.4,d:.08,mat:"steel"},{room:"medbay",x:24.92,y:.85,z:4.26,w:.05,h:1.7,d:.05,mat:"steel",shape:"cyl"},{room:"medbay",x:24.92,y:.04,z:4.26,w:.36,h:.08,d:.36,mat:"dark",shape:"cyl"},{room:"medbay",x:24.92,y:1.56,z:4.38,w:.16,h:.28,d:.1,mat:"glowCyan"},{room:"medbay",x:27.45,y:.85,z:3.8,w:1.16,h:1.7,d:.72,mat:"cloth",castShadow:!0,pickupId:"bureau_medkit"},{room:"medbay",x:27.45,y:1.28,z:4.17,w:.44,h:.14,d:.04,mat:"glowRed"},{room:"medbay",x:27.45,y:1.28,z:4.17,w:.14,h:.44,d:.04,mat:"glowRed"},{room:"medbay",x:27.45,y:.42,z:4.16,w:1.02,h:.08,d:.04,mat:"steel"},{room:"medbay",x:23.15,y:.28,z:6.42,w:.8,h:.56,d:.68,mat:"hazard",castShadow:!0,crateLoot:{id:"p3d_med_crate",money:50,itemId:"boiler_vest",label:"Bureau Supply Crate"}},{room:"control",x:32.78,y:.68,z:-.58,w:1.38,h:1.36,d:3.15,mat:"dark",castShadow:!0},{room:"control",x:32.08,y:1.08,z:-.58,w:.08,h:.08,d:3,mat:"hazard"},{room:"control",x:32.5,y:1.5,z:-.58,w:.42,h:.56,d:2.35,mat:"red",pickupId:"pressure_console"},{room:"control",x:32.28,y:1.56,z:-1.24,w:.04,h:.34,d:.62,mat:"glowAmber"},{room:"control",x:32.28,y:1.56,z:-.58,w:.04,h:.34,d:.52,mat:"glowRed"},{room:"control",x:32.28,y:1.56,z:.08,w:.04,h:.34,d:.62,mat:"glowCyan"},{room:"control",x:32.52,y:1.9,z:-.58,w:.22,h:.26,d:1.65,mat:"amber"},{room:"control",x:32.52,y:2.15,z:-.58,w:.2,h:.22,d:.2,mat:"glowRed",shape:"cyl"},{room:"control",x:33.42,y:1.48,z:-1.85,w:.34,h:2.96,d:.34,mat:"copper",shape:"cyl"},{room:"control",x:33.42,y:1.48,z:.68,w:.34,h:2.96,d:.34,mat:"copper",shape:"cyl"},{room:"control",x:33.42,y:2.1,z:-1.85,w:.44,h:.12,d:.44,mat:"steel",shape:"cyl"},{room:"control",x:33.42,y:2.1,z:.68,w:.44,h:.12,d:.44,mat:"steel",shape:"cyl"},{room:"valves",x:30.6,y:.56,z:5.08,w:1.44,h:1.12,d:1.2,mat:"copper",castShadow:!0,pickupId:"valve_2"},{room:"valves",x:30.15,y:1.56,z:5.08,w:.26,h:.96,d:.26,mat:"pipe",shape:"cyl"},{room:"valves",x:30.6,y:1.66,z:5.08,w:.3,h:1.16,d:.3,mat:"copper",shape:"cyl"},{room:"valves",x:31.05,y:1.56,z:5.08,w:.26,h:.96,d:.26,mat:"pipe",shape:"cyl"},{room:"valves",x:30.15,y:1.45,z:4.46,w:.42,h:.08,d:.42,mat:"copper",shape:"torus"},{room:"valves",x:30.6,y:1.72,z:4.46,w:.48,h:.09,d:.48,mat:"red",shape:"torus"},{room:"valves",x:31.05,y:1.45,z:4.46,w:.42,h:.08,d:.42,mat:"copper",shape:"torus"},{room:"valves",x:30.6,y:1.18,z:4.48,w:.22,h:.22,d:.04,mat:"cloth",shape:"plane"},{room:"valves",x:32.68,y:.48,z:6.08,w:.52,h:.96,d:.52,mat:"pipe",shape:"cyl",castShadow:!0,inspect:"Overflow riser pipes humming steadily."},{room:"valves",x:33.18,y:.48,z:6.38,w:.52,h:.96,d:.52,mat:"steel",shape:"cyl",castShadow:!0},{room:"valves",x:32.92,y:1.16,z:6.22,w:.16,h:.22,d:.16,mat:"glowAmber",shape:"cyl"}],TM=[{room:"tenement",logId:"log_rent_warning",x:12.6,y:1.32,z:-6.48,wall:"n"},{room:"tenement",logId:"log_clinic_flyer",x:15,y:1.28,z:-6.48,wall:"n"},{room:"buck",logId:"log_buck_ious",x:14.8,y:1.28,z:-2.68,wall:"n"},{room:"cistern",logId:"log_cistern_seal",x:11.2,y:1.28,z:3.14,wall:"n"},{room:"sec_hall",logId:"log_staging_order",x:17.1,y:1.3,z:-6.48,wall:"n"},{room:"control",logId:"log_dispatch_14f0",x:30.3,y:1.32,z:-2.68,wall:"n"}];function AM(n){const e=[],t=Number(n.flags.act1_valves_found??0),i=!!n.flags.act1_valves_sold,s=n.flags.act1_claire,r=!!n.flags.act1_console_done;return(n.flags.act1_stage??"morning")==="complete"?e.push({id:"obj_main",title:"Floor 0 Complete · Lift F14",detail:"Cleared the Sump and ascended past Rust Bottom.",done:!0}):r?e.push({id:"obj_main",title:"Ride Lift F14 Upward",detail:"Head north from Pump Bay to Lift F14 & speak with Checker",done:!1}):s==="persuaded"||s==="defeated"?e.push({id:"obj_main",title:"Main Pressure Console",detail:"Use the Pressure Console in Control Chamber (east wing)",done:!1}):e.push({id:"obj_main",title:"Reach Control Chamber",detail:"Push east past Buck’s, Caisson, & Pump Bay to confront Inspector Claire",done:!1}),e.push({id:"obj_valves",title:`Salvage Copper Valves (${Math.min(2,t)}/2)`,detail:i?"Sold valves to Buck (+70¤)":t>=2?"Sell both copper valves to Buck in Buck’s Corner":"Find valves in Pipe Seam & Valve Floor (or Cistern)",done:i}),e.push({id:"obj_granny",title:"Granny Tang's Soup Stall",detail:n.flags.act1_has_noodle_bowl?"Bought hot noodles from Granny Tang":"Open Bunkhouse door east & speak with Granny Tang",done:!!n.flags.act1_has_noodle_bowl}),e.push({id:"obj_dignity",title:"Three Credits of Dignity",detail:n.flags.q_dignity==="paid"?"Paid off the F14 Scrapper levy (-20¤)":n.flags.q_dignity==="fought"?"Drove the F14 Scrapper out of Granny’s":"Confront or pay off the F14 Scrapper in Granny’s room",done:!!n.flags.q_dignity}),e.push({id:"obj_stash",title:"Locked Utility Stash",detail:n.lootedIds.includes("p3d_util_crate")?"Looted +65¤ & Salvaged Rivet Gun":n.flags.act1_cutter_hint?"Use chalk code 4-1-9 on the Utility Stash door":"Ask Old Valve-Cutter in Pipe Seam for the chalk code",done:n.lootedIds.includes("p3d_util_crate")}),e.push({id:"obj_sec",title:"Security Override",detail:n.flags.p3d_sec_hacked?"Weakened Pump Bay trooper & unlocked Lift back-stair":"Hack the Security Terminal north of Caisson Staging",done:!!n.flags.p3d_sec_hacked}),e.push({id:"obj_builder",title:"Dry Culvert Inscription",detail:n.readLogs?.includes("log_builder_scratches")?"Decoded carved bolt override for Control Flank Hatch":"Inspect the carved foundation wall south of Caisson",done:!!n.readLogs?.includes("log_builder_scratches")}),e}function sa(n,e){const t=n.perks.includes("scavenger")?1.3:1,i=Math.round(e*t);return n.money=Math.max(0,n.money+i),Ot(n),i}function Dd(n,e){return n.money<e?!1:(n.money-=e,Ot(n),!0)}function Si(n,e){n.xp+=Math.max(0,Math.round(e));let t=!1;for(;n.xp>=Ql(n.level);)n.xp-=Ql(n.level),n.level+=1,t=!0;const i=ii(n);n.player.maxHp=i.maxHp,t?n.player.hp=i.maxHp:n.player.hp=Math.min(n.player.hp,i.maxHp),Ot(n);const s=Object.keys(bs).filter(a=>!n.perks.includes(a)),r=n.perks.length<n.level-1&&s.length>0;return{leveledUp:t,pendingPerk:r}}function Ro(n,e){return e==="med_stim"?(n.stims+=1,Ot(n),!0):Yo[e]?(n.ownedItems.includes(e)||n.ownedItems.push(e),n.inventory.includes(e)||n.inventory.push(e),Ot(n),!0):!1}function RM(n,e){const t=Yo[e];if(!t||!n.ownedItems.includes(e))return!1;if(t.slot==="weapon")n.equippedWeapon=e;else if(t.slot==="armor")n.equippedArmor=e;else return!1;const i=ii(n);return n.player.maxHp=i.maxHp,n.player.hp=Math.min(n.player.hp,i.maxHp),Ot(n),!0}function hf(n,e){const t=ii(n);n.player.maxHp=t.maxHp;const i=Math.min(t.maxHp,n.player.hp);return n.player.hp=Math.min(t.maxHp,i+e),Ot(n),n.player.hp-i}function ff(n){if(n.stims<=0)return null;const e=ii(n);return n.player.hp>=e.maxHp?0:(n.stims-=1,hf(n,25))}function CM(n,e){if(n.perks.includes(e))return!1;n.perks.push(e);const t=ii(n);return n.player.maxHp=t.maxHp,e==="street_tough"&&(n.player.hp=Math.min(t.maxHp,n.player.hp+15)),Ot(n),!0}function PM(n,e){const t=rp[e];return t?(n.readLogs||(n.readLogs=[]),n.readLogs.includes(e)||(n.readLogs.push(e),Ot(n)),t):null}function LM(n){return Array.from(n).sort().join(",")}function pf(n){const e=n.flags.p3d_visited;if(typeof e!="string"||!e.trim())return["bunk"];const t=e.split(",").map(i=>i.trim()).filter(Boolean);return t.includes("bunk")?t:["bunk",...t]}function mf(n){const e=n.flags.p3d_doors;if(typeof e!="string"||!e.trim())return{};const t={};for(const i of e.split(",")){const[s,r]=i.split(":");s&&(r==="open"||r==="closed"||r==="locked")&&(t[s]=r)}return t}function DM(n){return Object.entries(n).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>`${e}:${t}`).join(",")}const ma=6,ga=5,Bo=1.06,ko={act1_extorter:{id:"act1_extorter",label:"F14 SCRAPPER",archetype:"scrapper",spritePath:"./art/sprites/act1_extorter.webp",room:"granny",originX:3.36,originZ:-2.12,enemyCell:{x:4,y:1},heroDefaultCell:{x:1,y:2},camFocus:{x:5.8,z:-.2,zoom:1.1},cover:[[0,0,"cover_full"],[1,0,"cover_full"],[2,0,"cover_full"],[2,3,"cover_half"],[3,3,"cover_half"]],defeatedFlag:"q_dignity",defeatedValue:"fought"},cis_drone:{id:"cis_drone",label:"SEC-DRONE",archetype:"drone",spritePath:"./art/drone.png",room:"cistern",originX:9.96,originZ:3.48,enemyCell:{x:4,y:1},heroDefaultCell:{x:0,y:2},camFocus:{x:12.6,z:5.1,zoom:1.08},cover:[[2,2,"cover_half"],[3,2,"cover_half"],[2,3,"cover_half"]],defeatedFlag:"p3d_cis_drone",defeatedValue:"defeated"},tun_striker:{id:"tun_striker",label:"BUREAU SCOUT",archetype:"striker",spritePath:"./art/sprites/enemy_striker.webp",room:"culvert",originX:16.36,originZ:3.48,enemyCell:{x:4,y:2},heroDefaultCell:{x:1,y:1},camFocus:{x:19,z:5.1,zoom:1.08},cover:[[2,3,"cover_half"],[3,3,"cover_half"],[1,2,"cover_half"]],defeatedFlag:"p3d_tun_striker",defeatedValue:"defeated"},dep_enforcer:{id:"dep_enforcer",label:"BUREAU TROOPER",archetype:"enforcer",spritePath:"./art/sprites/enemy_enforcer.webp",room:"pump_bay",originX:22.8,originZ:-2.12,enemyCell:{x:4,y:2},heroDefaultCell:{x:0,y:2},camFocus:{x:25.4,z:0,zoom:1.06},cover:[[1,0,"cover_full"],[3,2,"cover_full"],[2,1,"cover_half"]],defeatedFlag:"p3d_dep_enforcer",defeatedValue:"defeated",hpPenaltyFlag:"p3d_sec_hacked",hpPenalty:14},act1_claire:{id:"act1_claire",label:"INSPECTOR CLAIRE",archetype:"claire",spritePath:"./art/sprites/act1_claire.webp",room:"control",originX:28.96,originZ:-2.12,enemyCell:{x:3,y:1},heroDefaultCell:{x:0,y:2},camFocus:{x:31.3,z:0,zoom:1.1},cover:[[4,0,"cover_full"],[4,1,"cover_full"],[4,2,"cover_full"],[1,2,"cover_half"]],defeatedFlag:"act1_claire",defeatedValue:"defeated"}};function Fs(n,e,t){if(e<0||t<0||e>=ma||t>=ga)return"wall";for(const[i,s,r]of n.cover)if(i===e&&s===t)return r;return"floor"}function Dn(n,e,t){return{x:n.originX+e*Bo,z:n.originZ+t*Bo}}function IM(n,e,t){const i=Math.max(0,Math.min(ma-1,Math.round((e-n.originX)/Bo))),s=Math.max(0,Math.min(ga-1,Math.round((t-n.originZ)/Bo)));if(Fs(n,i,s)==="floor")return{x:i,y:s};let r=n.heroDefaultCell,a=1/0;for(let o=0;o<ga;o+=1)for(let l=0;l<ma;l+=1){if(Fs(n,l,o)!=="floor")continue;const c=Dn(n,l,o),d=Math.hypot(c.x-e,c.z-t);d<a&&(a=d,r={x:l,y:o})}return r}function NM(n,e,t,i){const s=ko[e]??ko.act1_extorter,r=ii(n),a=IM(s,t,i),o=Dn(s,a.x,a.y),l=ap(n,o.x,o.z);l.x=a.x,l.y=a.y,l.facing={x:1,y:0};const c=Dn(s,s.enemyCell.x,s.enemyCell.y),d=op({id:s.id,archetype:s.archetype,group:s.room,x:s.enemyCell.x,y:s.enemyCell.y},c.x,c.z);s.hpPenaltyFlag&&n.flags[s.hpPenaltyFlag]&&s.hpPenalty&&(d.hp=Math.max(12,d.hp-s.hpPenalty)),d.facing={x:-1,y:0};const u={active:!0,encounter:s,turn:"player",hero:l,enemy:d,selectedSkill:"fire",reachable:new Map,preview:null,round:1,flankMult:r.flankMultiplier,enemyBusy:!1};return Vi(u),u}function Vi(n){const e=(i,s)=>Fs(n.encounter,i,s),t=(i,s)=>e(i,s)!=="floor"?!0:i===n.enemy.x&&s===n.enemy.y&&n.enemy.hp>0;n.reachable=n.turn==="player"&&n.hero.ap>0?lp({x:n.hero.x,y:n.hero.y},n.hero.moveRange,(i,s)=>i===n.hero.x&&s===n.hero.y?!1:t(i,s)):new Map,n.preview=UM(n)}function UM(n){if(n.enemy.hp<=0)return null;const e=(t,i)=>Fs(n.encounter,t,i);if(n.selectedSkill==="emp"){const t=Jr(n.hero,n.enemy,e,n.flankMult,!0);return{...t,damage:Math.max(8,Math.round(t.damage*.9))}}if(n.selectedSkill==="overcharge"){const t=Jr(n.hero,n.enemy,e,n.flankMult,!1);return{...t,damage:Math.max(1,Math.round(t.damage*1.45))}}if(n.selectedSkill==="disruptor"){const t=Jr(n.hero,n.enemy,e,n.flankMult,!1);return{...t,damage:Math.max(1,Math.round(t.damage*.75))}}return n.selectedSkill==="stim"?null:Jr(n.hero,n.enemy,e,n.flankMult,!1)}function FM(n){for(const e of Object.keys(n.cooldowns)){const t=e,i=(n.cooldowns[t]??0)-1;i<=0?delete n.cooldowns[t]:n.cooldowns[t]=i}}function OM(n){const e=(i,s)=>Fs(n.encounter,i,s),t=(i,s)=>e(i,s)!=="floor"?!0:i===n.hero.x&&s===n.hero.y&&n.hero.hp>0;return cp(n.enemy,[n.hero],t,e)}function zM(n){const e=(t,i)=>Fs(n.encounter,t,i);return Jr(n.enemy,n.hero,e,1.25,!1)}const Jo=document.getElementById("scene-canvas"),lh=document.getElementById("fps-readout"),Id=document.getElementById("room-title"),BM=document.getElementById("hud-vitals"),ch=document.getElementById("hp-fill"),kM=document.getElementById("hp-text"),HM=document.getElementById("money-text"),GM=document.getElementById("lvl-text"),qc=document.getElementById("btn-sfx"),VM=document.getElementById("btn-menu"),WM=document.getElementById("menu-dot"),gf=document.getElementById("float-layer"),Hl=document.getElementById("fx-flash"),Gl=document.getElementById("toast"),_f=document.getElementById("dlg-card"),kn=document.getElementById("dlg-port"),XM=document.getElementById("dlg-speaker"),qM=document.getElementById("dlg-line"),dh=document.getElementById("dlg-actions"),uh=document.getElementById("combat-bar"),hh=document.getElementById("combat-turn"),fh=document.getElementById("combat-ap"),ji=document.getElementById("combat-preview"),Yc=document.getElementById("btn-c-fire"),Co=document.getElementById("btn-c-emp"),$c=document.getElementById("btn-c-ow"),Kc=document.getElementById("btn-c-stim"),xf=document.getElementById("btn-c-end"),Ho=document.getElementById("sheet-backdrop"),Bn=document.getElementById("sheet-body"),YM=document.getElementById("btn-sheet-close"),vf=Array.from(document.querySelectorAll(".tab-btn[data-tab]"));let Vl=null;function ze(n){Gl.textContent=n,Gl.classList.add("show"),Vl!==null&&window.clearTimeout(Vl),Vl=window.setTimeout(()=>Gl.classList.remove("show"),2600)}let Po=0;function ls(n,e,t,i){const s=Po+=1,r=`./art/portraits/${e}.webp`;kn.style.visibility="hidden",kn.onload=()=>{s===Po&&(kn.style.visibility="visible")},kn.onerror=()=>{s===Po&&(kn.style.visibility="hidden")},kn.removeAttribute("src"),kn.src=r,kn.complete&&kn.naturalWidth>0&&(kn.style.visibility="visible"),XM.textContent=n,qM.textContent=t,dh.innerHTML="";for(const a of i){const o=document.createElement("button");o.className=`dlg-btn${a.accent?` ${a.accent}`:""}`,o.textContent=a.label,o.addEventListener("click",l=>{l.stopPropagation(),ri(),_t(),a.onClick()}),dh.appendChild(o)}_f.classList.add("open")}function Je(){Po+=1,kn.removeAttribute("src"),kn.style.visibility="hidden",_f.classList.remove("open")}const ra=(()=>{const n=Math.min(window.devicePixelRatio||1,1.5),e=[n];return n>1.25&&e.push(1.25),e[e.length-1]>1&&e.push(1),e})();let ar=0;const Lt=new Yv({canvas:Jo,antialias:!1,powerPreference:"high-performance"});Lt.setPixelRatio(ra[ar]);Lt.setSize(window.innerWidth,window.innerHeight);Lt.shadowMap.enabled=!0;Lt.shadowMap.type=na;Lt.shadowMap.autoUpdate=!1;Lt.toneMapping=dd;Lt.toneMappingExposure=1.48;let Di=!0,Zc=0;const Xi=new vm;Xi.background=new Ye(988964);const $M=new Md(988964,.015);Xi.fog=$M;const ph=9.2,dt=new Td(-5,5,5,-5,.5,110),KM=new N(-8.4,9.2,10.6),Nd={iso:{offset:new N(-8.4,9.2,10.6)}},Os=new N(.05,0,-.05);dt.position.copy(Os).add(KM);const Dt=new Kv(dt,Jo);Dt.target.set(Os.x+1,.95,Os.z);Dt.enableDamping=!0;Dt.dampingFactor=.09;Dt.enablePan=!0;Dt.maxPolarAngle=Math.PI*.46;Dt.minPolarAngle=Math.PI*.14;Dt.minZoom=.5;Dt.maxZoom=2.1;Dt.update();let es=null,Ud=0;Dt.addEventListener("start",()=>{es=null,Ud=performance.now()+500});Dt.addEventListener("change",()=>{Ud=performance.now()+450});function Mf(){const n=window.innerWidth/Math.max(1,window.innerHeight),e=n<.7?ph/Math.max(.58,n*1.18):ph;dt.left=-e*n/2,dt.right=e*n/2,dt.top=e/2,dt.bottom=-e/2,dt.updateProjectionMatrix()}Mf();const Wl=uM(1,1),mh=hM(1,1),Go=fM(),ZM=La(4608350,.28,!1),JM=La(5397608,.34,!1),QM=La(9319206,.35,!1),jM=La(10116146,.28,!1),Fd=La(6581880,.18,!1),eS=pM(1,1,!1),tS=mM(),nS=gM(),iS=_M(),sS=MM(),rS=xM(),Sf=vM(),aS=new $o({map:Wl.map,bumpMap:Wl.bumpMap,bumpScale:.035,roughnessMap:Wl.roughnessMap,roughness:.9,metalness:.08,vertexColors:!0}),oS=new $o({map:mh.map,bumpMap:mh.bumpMap,bumpScale:.045,roughness:.89,metalness:.08,vertexColors:!0}),lS=new $o({map:Go.map,bumpMap:Go.bumpMap,bumpScale:.065,roughness:.66,metalness:.54}),cS=new $o({map:Go.map,bumpMap:Go.bumpMap,bumpScale:.065,color:10259322,roughness:.68,metalness:.62}),dS=new Yt({vertexColors:!0}),Ie=new Yt({map:ZM.map,color:13687010}),qi=new Yt({map:JM.map,color:14081251}),Er=new Yt({map:jM.map,color:15716276}),uS=new Yt({map:eS.map}),_a=new Yt({map:tS}),yf=new Yt({map:nS}),Nr=new Yt({map:Fd.map,color:9532247}),Ef=new Yt({map:Fd.map,color:7823942}),bf=new Yt({map:Fd.map,color:15250741}),wf=new Yt({map:QM.map}),Od=new Yt({map:sS}),zd=new Yt({map:iS}),Tf=new Yt({color:2282478,emissive:947344,emissiveIntensity:.72,transparent:!0,opacity:.74}),hS=new st({vertexColors:!0}),En=new st({visible:!1}),Af=new st({map:rS,transparent:!0,depthWrite:!1,opacity:.8}),fS=new st({color:4906624}),pS=new st({color:16498468}),mS=new st({color:16478597}),Rf=n=>n==="open"?fS:n==="locked"?mS:pS;function Bd(n,e,t){const i=n.getAttribute("uv");if(!i)return n;for(let s=0;s<i.count;s+=1)i.setXY(s,i.getX(s)*e,i.getY(s)*t);return i.needsUpdate=!0,n}function Da(n,e){const t=n.getAttribute("position"),i=new Ye(e),s=new Float32Array(t.count*3);for(let r=0;r<t.count;r+=1)s[r*3]=i.r,s[r*3+1]=i.g,s[r*3+2]=i.b;return n.setAttribute("color",new Mi(s,3)),n}function Se(n,e,t,i,s,r,a,o=!1,l=!0){const c=new xe(new mt(n,e,t),i);return c.position.set(s,r,a),c.castShadow=o,c.receiveShadow=l,c}function tr(n,e,t,i,s,r,a,o,l,c){const d=new mt(n,e,t);Bd(d,l,c),Da(d,i);const u=new xe(d,oS);return u.position.set(s,r,a),u.castShadow=o,u.receiveShadow=!0,u}function br(n){n.updateMatrixWorld(!0);const e=n.matrixWorld.clone().invert(),t=new Map,i=new vt,s=r=>{if(r!==n&&r.userData.noMerge)return;if(r instanceof xe&&!Array.isArray(r.material)&&r.material!==En){const o=r.material,l=`${o.uuid}|${r.castShadow?1:0}|${r.receiveShadow?1:0}`;let c=t.get(l);c||(c={mat:o,cast:r.castShadow,recv:r.receiveShadow,geoms:[],sources:[]},t.set(l,c));const d=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();i.multiplyMatrices(e,r.matrixWorld),d.applyMatrix4(i),d.getAttribute("normal")||d.computeVertexNormals();const u=d.getAttribute("position").count;d.getAttribute("uv")||d.setAttribute("uv",new Mi(new Float32Array(u*2),2));const h="vertexColors"in o&&!!o.vertexColors;h&&!d.getAttribute("color")?Da(d,16777215):!h&&d.getAttribute("color")&&d.deleteAttribute("color");for(const _ of Object.keys(d.attributes))_!=="position"&&_!=="normal"&&_!=="uv"&&!(h&&_==="color")&&d.deleteAttribute(_);c.geoms.push(d),c.sources.push(r);return}const a=[...r.children];for(const o of a)s(o)};s(n);for(const r of t.values()){if(r.sources.length<=1){for(const l of r.geoms)l.dispose();continue}const a=lM(r.geoms,!1);for(const l of r.geoms)l.dispose();if(!a)continue;const o=new xe(a,r.mat);o.castShadow=r.cast,o.receiveShadow=r.recv,n.add(o);for(const l of r.sources)l.parent?.remove(l),l.geometry.dispose()}}const or=3.15,ui=.46,As=.58,wt=2.34,Pt=[],Ln=new pt;Xi.add(Ln);const qe=Object.fromEntries(Ir.map(n=>[n.id,new pt]));for(const n of Object.values(qe))n.userData.noMerge=!0,Ln.add(n);const qt=new Set(["bunk"]),si={};for(const n of os)si[n.id]=n.initialState;let F=dp();for(const n of pf(F))n in qe&&qt.add(n);const gS=mf(F);for(const n of os){if(n.sealedPreview)continue;const e=gS[n.id];(e==="open"||e==="closed"||e==="locked")&&(si[n.id]=e)}let fr=!!F.flags.act1_cutter_hint,pr=F.lootedIds.includes("p3d_bunk_crate"),mr=F.lootedIds.includes("p3d_util_crate"),gr="gear",V=null,ho=0;function Cf(){const n=Object.keys(bs).filter(e=>!F.perks.includes(e));return F.perks.length<F.level-1&&n.length>0}function ln(){const n=ii(F);F.player.maxHp=n.maxHp,F.player.hp=Math.min(n.maxHp,F.player.hp);const e=V?V.hero.hp:F.player.hp,t=Math.max(0,Math.min(100,e/Math.max(1,n.maxHp)*100));ch.style.width=`${t}%`,ch.style.background=t<=30?"#f43f5e":t<=60?"#f59e0b":"#22c55e",kM.textContent=`${e}/${n.maxHp}`,HM.textContent=`${F.money}¤`,GM.textContent=`LV${F.level}`,WM.classList.toggle("show",Cf())}function Pf(){const n=Sh();qc.textContent=n?"MUTE":"SFX",qc.classList.toggle("muted",n)}Pf();ln();function kd(){F.flags.p3d_visited=LM(qt),F.flags.p3d_doors=DM(si),Ot(F)}function _S(n){let e=n;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}const Qo=[];function Lf(n,e,t=!0){Da(n,e);const i=new xe(n,dS);return i.receiveShadow=t,i}function cs(n,e,t,i,s,r,a,o=!0){const l=Lf(new mt(n,e,t),i,o);return l.position.set(s,r,a),l}function zs(n,e){return Da(n,e),new xe(n,hS)}function fo(n,e,t,i,s){return cs(n,.1,e,2503492,t,i,s,!0)}function et(n){const{axis:e,pos:t,min:i,max:s,tintHex:r,rooms:a,cutouts:o=[],shouldCut:l,decorateUpper:c}=n,d=new pt;d.userData.noMerge=!0;const u=new pt;u.userData.noMerge=!0;const h=[...o].sort((E,T)=>E.center-T.center),_=[];let x=i;for(const E of h)E.center-E.width/2>x&&_.push([x,E.center-E.width/2]),x=E.center+E.width/2;s>x&&_.push([x,s]);const f=or-ui,m=.42;for(const[E,T]of _){const y=T-E,g=(E+T)/2,b=Math.max(.4,y*m);e==="x"?(d.add(tr(y,ui,Xt,r,g,ui/2,t,!1,b,.24)),d.add(fo(y+.02,Xt+.04,g,ui+.05,t)),u.add(tr(y,f,Xt,r,g,ui+f/2,t,!0,b,1.38))):(d.add(tr(Xt,ui,y,r,t,ui/2,g,!1,b,.24)),d.add(fo(Xt+.04,y+.02,t,ui+.05,g)),u.add(tr(Xt,f,y,r,t,ui+f/2,g,!0,b,1.38)))}const p=or-wt;for(const E of h){const T=Math.max(.4,E.width*m);e==="x"?(u.add(tr(E.width,p,Xt,r,E.center,wt+p/2,t,!0,T,.42)),u.add(Se(.11,wt+.06,Xt+.08,Ie,E.center-E.width/2,wt/2,t,!1,!0)),u.add(Se(.11,wt+.06,Xt+.08,Ie,E.center+E.width/2,wt/2,t,!1,!0)),u.add(Se(E.width+.22,.13,Xt+.1,Ie,E.center,wt+.04,t,!1,!0)),d.add(Se(E.width,.018,Xt+.12,_a,E.center,.009,t,!1,!0))):(u.add(tr(Xt,p,E.width,r,t,wt+p/2,E.center,!0,T,.42)),u.add(Se(Xt+.08,wt+.06,.11,Ie,t,wt/2,E.center-E.width/2,!1,!0)),u.add(Se(Xt+.08,wt+.06,.11,Ie,t,wt/2,E.center+E.width/2,!1,!0)),u.add(Se(Xt+.1,.13,E.width+.22,Ie,t,wt+.04,E.center,!1,!0)),d.add(Se(Xt+.12,.018,E.width,_a,t,.009,E.center,!1,!0)))}const S=s-i+.04,A=(i+s)/2;return e==="x"?u.add(fo(S,Xt+.06,A,or+.05,t)):u.add(fo(Xt+.06,S,t,or+.05,A)),c&&c(u),Ln.add(d),Ln.add(u),Qo.push({rooms:a,curb:d,upper:u,allowed:!0,shouldCut:l,curCut:0}),u}function cn(n,e,t,i,s,r,a,o,l=0){const c=t-e,d=s-i,u=(e+t)/2,h=(i+s)/2,_=qe[n],x=new Ht(c,d).toNonIndexed();x.rotateX(-Math.PI/2),x.translate(u,l,h),Bd(x,a,o),Da(x,r);const f=new xe(x,aS);f.receiveShadow=!0,f.userData={kind:"floor",noMerge:!0},_.add(f),Pt.push(f),_.add(cs(c,As,d,1844272,u,-As/2+l-.002,h,!0))}cn("bunk",-2.82,2.61,-3.12,3.12,15921387,3,3,0);cn("granny",2.61,9.62,-3.12,3.12,15262424,4,3,0);cn("util",2.4,5.09,-6.92,-2.7,13226198,2,2,-.002);cn("pipe",5.09,9.62,-6.92,-2.7,13226198,3,2,-.002);cn("filter",-2.82,9.62,2.7,7.62,14213094,7,3,-.002);function Yi(n,e,t,i,s,r,a,o){const l=new mt(e,.02,t);Bd(l,a,o);const c=new xe(l,uS);c.position.set(i,s,r),c.receiveShadow=!0,qe[n].add(c)}Yi("granny",5.6,.96,6,.01,-.05,4,2);Yi("filter",10.6,.92,3.4,.01,5.15,8,1);qe.bunk.add(cs(.95,.02,1.32,2503492,1.88,.012,0,!0));qe.bunk.add(cs(1.9,.022,.95,4140580,-.95,.013,-1.08,!0));const xS=[["filter",-2.55,7.35],["filter",9.35,7.35],["filter",3.4,7.35],["bunk",-2.55,-2.9],["pipe",9.35,-6.65]];for(const[n,e,t]of xS){const i=qe[n];i.add(cs(.76,13,.76,1844272,e,-As-6.5,t,!1)),i.add(Se(.92,.28,.92,Ie,e,-As-.14,t,!1,!1)),i.add(Se(.88,.2,.88,Ie,e,-As-2.9,t,!1,!1))}const Vn=(n,e)=>t=>n*-t.x+e*-t.z>.22,ai=(n,e=.22)=>(t,i,s)=>s>=n&&-t.z<-e||s<n&&-t.z>e,Wn=(n,e=.22)=>(t,i)=>i<n&&-t.x>e||i>=n&&-t.x<-e,vS=et({axis:"x",pos:-2.91,min:-2.82,max:2.82,tintHex:16777215,rooms:["bunk","util"],shouldCut:ai(-2.91),decorateUpper:n=>{const e=new xe(new Ht(.78,.48),Od);e.position.set(.85,2.15,-2.62),n.add(Se(.92,.62,.09,Ie,.85,2.15,-2.67),e);const t=new xe(new Ht(.32,.4),zd);t.position.set(.34,1.56,-2.685),n.add(t);const i=new xe(new mt(.68,.72,.36),En);i.position.set(.34,1.56,-2.64),i.userData={kind:"log",logId:"log_tally",noMerge:!0},n.add(i),Pt.push(i),n.add(Se(1.15,.05,.24,Ie,-1.25,2.16,-2.58));const s=new xe(new ut(.125,.125,4.8,10),qi);s.rotation.z=Math.PI/2,s.position.set(0,2.74,-2.48),n.add(s);for(const r of[-1.7,-.35,1.56]){const a=new xe(new ut(.175,.175,.08,10),Ie);a.rotation.z=Math.PI/2,a.position.set(r,2.74,-2.48),n.add(a),n.add(Se(.09,.26,.22,Ie,r,2.74,-2.59))}}}),Bs=new pt;Bs.userData.noMerge=!0;Bs.add(Se(.24,.4,.08,Ie,1.15,2.58,-2.66,!1,!1));Bs.add(Se(.09,.09,1.24,Ie,1.15,2.64,-2.06,!1,!1));const Df=Se(.06,.06,.8,Ie,1.15,2.41,-2.35,!1,!1);Df.rotation.x=-.58;Bs.add(Df);const Wi=new pt;Wi.userData.noMerge=!0;Wi.position.set(1.15,2.6,-1.5);Wi.add(Se(.028,.44,.028,Ie,0,-.22,0,!1,!1));Wi.add(new xe(new ut(.08,.16,.1,8),Ie).translateY(-.44));Wi.add(zs(new Pa(.075,8,8),16707722).translateY(-.56));Bs.add(Wi);vS.add(Bs);et({axis:"z",pos:-2.61,min:-2.7,max:2.7,tintHex:16777215,rooms:["bunk"],shouldCut:Vn(-1,0)});const gh=et({axis:"z",pos:2.61,min:-2.7,max:2.7,tintHex:16777215,rooms:["bunk","granny"],cutouts:[{center:0,width:1.44}],shouldCut:(n,e,t)=>t<2.91?Wn(2.61)(n,e):-n.x>.22,decorateUpper:n=>{n.add(Se(.08,.09,3.2,Ie,2.33,wt+.12,.72,!1,!1));const e=new xe(new ut(.11,.11,or+.4,10),qi);e.position.set(2.2,or/2,-2.44),n.add(e)}}),MS=et({axis:"x",pos:-2.91,min:2.82,max:9.62,tintHex:16777215,rooms:["granny","pipe"],cutouts:[{center:7.3,width:1.42}],shouldCut:ai(-2.91),decorateUpper:n=>{n.add(Se(3.1,.09,.08,Ie,8,wt+.12,-2.63,!1,!1))}});et({axis:"x",pos:-6.71,min:2.4,max:5.09,tintHex:12761262,rooms:["util"],shouldCut:Vn(0,-1),decorateUpper:n=>{const e=new xe(new ut(.16,.16,2.2,10),qi);e.rotation.z=Math.PI/2,e.position.set(4,2.42,-6.28),n.add(e)}});et({axis:"x",pos:-6.71,min:5.09,max:9.62,tintHex:12761262,rooms:["pipe"],shouldCut:Vn(0,-1),decorateUpper:n=>{const e=new xe(new ut(.16,.16,4,10),qi);e.rotation.z=Math.PI/2,e.position.set(7.1,2.42,-6.28),n.add(e);for(const s of[6.8,8.3]){const r=new xe(new ut(.06,.06,.42,8),Er);r.position.set(s,1.5,-6.18),n.add(r);const a=new xe(new Pr(.24,.045,6,12),Er);a.position.set(s,1.5,-5.94),n.add(a)}const t=new xe(new Ht(.36,.44),zd);t.position.set(5.9,1.62,-6.48),n.add(t);const i=new xe(new mt(.72,.78,.36),En);i.position.set(5.9,1.62,-6.42),i.userData={kind:"log",logId:"log_flush_schedule",noMerge:!0},n.add(i),Pt.push(i)}});et({axis:"z",pos:2.61,min:-6.5,max:-3.12,tintHex:12761262,rooms:["util"],shouldCut:Vn(-1,0)});const SS=et({axis:"z",pos:9.41,min:-6.5,max:-3.12,tintHex:12761262,rooms:["pipe","tenement"],cutouts:[{center:-4.85,width:1.36}],shouldCut:(n,e,t)=>t<-2.91&&Wn(9.41)(n,e)}),yS=et({axis:"z",pos:5.09,min:-6.5,max:-3.12,tintHex:12761262,rooms:["pipe","util"],cutouts:[{center:-4.65,width:1.32}],shouldCut:(n,e,t)=>t<-2.91&&(e<5.09&&-n.x>.22||e>=5.09&&-n.x<-.22&&si.d_pipe_util==="open")}),ES=et({axis:"z",pos:9.41,min:-2.7,max:2.7,tintHex:16777215,rooms:["granny","buck"],cutouts:[{center:.2,width:1.44}],shouldCut:Wn(9.41),decorateUpper:n=>{const e=new xe(new Ht(.84,.52),Od);e.rotation.y=-Math.PI/2,e.position.set(9.18,2.05,-1.65),n.add(e)}});et({axis:"x",pos:2.91,min:-2.82,max:2.61,tintHex:16777215,rooms:["bunk","filter"],shouldCut:ai(2.91)});et({axis:"x",pos:2.91,min:2.61,max:9.62,tintHex:16777215,rooms:["granny","filter"],cutouts:[{center:4.55,width:1.62}],shouldCut:ai(2.91)});et({axis:"z",pos:-2.61,min:2.7,max:7.62,tintHex:16777215,rooms:["filter"],shouldCut:Vn(-1,0)});const bS=et({axis:"z",pos:9.41,min:2.7,max:7.62,tintHex:16777215,rooms:["filter","cistern"],cutouts:[{center:5.15,width:1.42}],shouldCut:Wn(9.41)});for(const n of[-2.4,-.4,1.6,3.6,5.6,7.6,9.2])qe.filter.add(Se(.06,.96,.06,Ie,n,.48,7.36,!1,!1));qe.filter.add(Se(11.8,.06,.06,Ie,3.4,.96,7.36,!1,!1));qe.filter.add(Se(11.8,.04,.04,Ie,3.4,.48,7.36,!1,!1));for(const n of[-2.8,9.85]){const e=new xe(new ut(.28,.28,17,10),qi);e.position.set(n,-8.85,6.2),qe.filter.add(e);const t=new xe(new ut(.36,.36,.22,10),Ie);t.position.set(n,-.32,6.2),qe.filter.add(t);const i=Se(n<0?.48:.62,.24,.24,Ie,n<0?n+.2:n-.28,-.32,6.2,!1,!1);qe.filter.add(i);for(let s=-14.5;s<=-2.5;s+=2.6){const r=new xe(new ut(.36,.36,.12,10),Ie);r.position.set(n,s,6.2),qe.filter.add(r)}}cn("tenement",9.41,15.81,-6.92,-2.91,13945794,4,2,-.002);cn("sec_hall",15.81,22.23,-6.92,-2.91,13291736,4,2,-.002);cn("lift",22.23,28.82,-6.92,-2.91,15261648,4,2,-.002);cn("buck",9.41,15.81,-2.91,2.91,15130064,4,3,0);cn("caisson",15.81,22.23,-2.91,2.91,13883615,4,3,0);cn("pump_bay",22.23,28.61,-2.91,2.91,14274500,4,3,0);cn("control",28.61,34.22,-2.91,2.91,14341592,3,3,0);cn("cistern",9.41,15.81,2.91,7.62,12504520,4,3,-.002);cn("culvert",15.81,22.23,2.91,7.62,12897492,4,3,-.002);cn("medbay",22.23,28.61,2.91,7.62,14472664,4,3,-.002);cn("valves",28.61,34.22,2.91,7.62,13946818,3,3,-.002);Yi("buck",5.2,.86,12.6,.01,.2,4,1);Yi("caisson",5.4,.9,19,.01,.2,4,1);Yi("pump_bay",5.2,.92,25.4,.01,0,4,1);Yi("cistern",5.2,.78,12.6,.01,3.85,4,1);Yi("culvert",5.2,.78,19,.01,5.15,4,1);Yi("medbay",5,.78,25.4,.01,5.15,4,1);Yi("valves",4.4,.78,31.3,.01,5.15,4,1);for(const[n,e,t]of[["cistern",15.8,7.35],["culvert",22.2,7.35],["medbay",28.6,7.35],["valves",33.9,7.35],["lift",28.5,-6.65],["control",33.9,-2.9]]){const i=qe[n];i.add(cs(.74,13,.74,1844272,e,-As-6.5,t,!1)),i.add(Se(.9,.26,.9,Ie,e,-As-.13,t,!1,!1))}for(const[n,e,t]of[["cistern",9.6,15.8],["culvert",15.8,22.2],["medbay",22.2,28.6],["valves",28.6,33.9]]){const i=qe[n],s=t-e,r=(e+t)/2;for(let a=e+.4;a<t;a+=1.9)i.add(Se(.06,.96,.06,Ie,a,.48,7.36,!1,!1));i.add(Se(s,.06,.06,Ie,r,.96,7.36,!1,!1)),i.add(Se(s,.04,.04,Ie,r,.48,7.36,!1,!1))}et({axis:"x",pos:-6.71,min:9.41,max:15.81,tintHex:12761262,rooms:["tenement"],shouldCut:Vn(0,-1)});et({axis:"x",pos:-6.71,min:15.81,max:22.23,tintHex:12042444,rooms:["sec_hall"],shouldCut:Vn(0,-1)});et({axis:"x",pos:-6.71,min:22.23,max:28.82,tintHex:14207144,rooms:["lift"],shouldCut:Vn(0,-1)});et({axis:"z",pos:28.61,min:-6.92,max:-2.91,tintHex:14207144,rooms:["lift"],shouldCut:Vn(1,0)});et({axis:"x",pos:-2.91,min:28.61,max:34.22,tintHex:13022392,rooms:["control"],shouldCut:Vn(0,-1)});et({axis:"z",pos:34.01,min:-2.91,max:2.91,tintHex:13022392,rooms:["control"],shouldCut:Vn(1,0)});et({axis:"z",pos:34.01,min:2.91,max:7.62,tintHex:12893352,rooms:["valves"],shouldCut:Vn(1,0)});const wS=et({axis:"x",pos:-2.91,min:9.62,max:15.81,tintHex:14340290,rooms:["tenement","buck"],cutouts:[{center:10.6,width:1.42}],shouldCut:ai(-2.91)}),TS=et({axis:"x",pos:-2.91,min:15.81,max:22.23,tintHex:13160408,rooms:["sec_hall","caisson"],cutouts:[{center:19,width:1.56}],shouldCut:ai(-2.91)}),AS=et({axis:"x",pos:-2.91,min:22.23,max:28.61,tintHex:14470064,rooms:["lift","pump_bay"],cutouts:[{center:25.4,width:1.4}],shouldCut:ai(-2.91)}),RS=et({axis:"x",pos:2.91,min:9.62,max:15.81,tintHex:13160393,rooms:["buck","cistern"],cutouts:[{center:12.6,width:1.62}],shouldCut:ai(2.91)}),CS=et({axis:"x",pos:2.91,min:15.81,max:22.23,tintHex:12897492,rooms:["caisson","culvert"],cutouts:[{center:19,width:1.62}],shouldCut:ai(2.91)}),PS=et({axis:"x",pos:2.91,min:22.23,max:28.61,tintHex:13616328,rooms:["pump_bay","medbay"],cutouts:[{center:25.4,width:1.42}],shouldCut:ai(2.91)}),LS=et({axis:"x",pos:2.91,min:28.61,max:34.01,tintHex:13285556,rooms:["control","valves"],cutouts:[{center:31.3,width:1.38}],shouldCut:ai(2.91)}),DS=et({axis:"z",pos:15.81,min:-6.5,max:-3.12,tintHex:12765394,rooms:["tenement","sec_hall"],cutouts:[{center:-4.8,width:1.38}],shouldCut:Wn(15.81)}),IS=et({axis:"z",pos:15.81,min:-2.7,max:2.7,tintHex:14209220,rooms:["buck","caisson"],cutouts:[{center:.2,width:1.46}],shouldCut:Wn(15.81)}),NS=et({axis:"z",pos:15.81,min:3.12,max:7.62,tintHex:12372164,rooms:["cistern","culvert"],cutouts:[{center:5.15,width:1.42}],shouldCut:Wn(15.81)}),US=et({axis:"z",pos:22.23,min:-6.5,max:-3.12,tintHex:13682360,rooms:["sec_hall","lift"],cutouts:[{center:-4.8,width:1.38}],shouldCut:Wn(22.23)}),FS=et({axis:"z",pos:22.23,min:-2.7,max:2.7,tintHex:13682878,rooms:["caisson","pump_bay"],cutouts:[{center:.2,width:1.48}],shouldCut:Wn(22.23)}),OS=et({axis:"z",pos:22.23,min:3.12,max:7.62,tintHex:13157578,rooms:["culvert","medbay"],cutouts:[{center:5.15,width:1.42}],shouldCut:Wn(22.23)}),zS=et({axis:"z",pos:28.61,min:-2.7,max:2.7,tintHex:13285560,rooms:["pump_bay","control"],cutouts:[{center:0,width:1.46}],shouldCut:Wn(28.61)}),BS=et({axis:"z",pos:28.61,min:3.12,max:7.62,tintHex:13353656,rooms:["medbay","valves"],cutouts:[{center:5.15,width:1.42}],shouldCut:Wn(28.61)}),kS={steel:Ie,copper:Er,pipe:qi,wood:Nr,awning:Ef,dark:new Yt({color:2239544}),hazard:_a,toxic:new st({color:1096065,transparent:!0,opacity:.8}),cyan:Tf,red:wf,amber:new Yt({color:14251782,emissive:7877903,emissiveIntensity:.45}),slate:new Yt({color:4674921}),blanket:yf,cloth:new Yt({color:14078920}),vent:Od,glowAmber:new st({color:16638023}),glowCyan:new st({color:3718648}),glowRed:new st({color:16478597}),glowGreen:new st({color:4906624})},xa=new Map,jo=new Map;for(const n of wM){const e=qe[n.room],t=kS[n.mat]??Ie;let i;if(n.shape==="cyl"){const s=new ut(n.w*.5,n.d*.5,n.h,10);i=new xe(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!!n.castShadow,i.receiveShadow=!0}else if(n.shape==="torus"){const s=new Pr(n.w*.5,n.h*.5,6,12);i=new xe(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!!n.castShadow,i.receiveShadow=!0}else if(n.shape==="plane"){const s=new Ht(n.w,n.h);i=new xe(s,t),i.position.set(n.x,n.y,n.z),i.castShadow=!1,i.receiveShadow=!0}else i=Se(n.w,n.h,n.d,t,n.x,n.y,n.z,!!n.castShadow,!0);if(n.rotX&&(i.rotation.x=n.rotX),n.rotY&&(i.rotation.y=n.rotY),n.rotZ&&(i.rotation.z=n.rotZ),n.inspect&&(i.userData={kind:"inspect",text:n.inspect,noMerge:!0},Pt.push(i)),n.pickupId){i.userData={kind:"pickup",pickupId:n.pickupId,noMerge:!0},Pt.push(i);const s=new xe(new mt(Math.max(.95,n.w+.3),Math.max(1.2,n.h+.3),Math.max(.95,n.d+.3)),En);s.position.set(n.x,n.y,n.z),s.userData={kind:"pickup",pickupId:n.pickupId,noMerge:!0},e.add(s),Pt.push(s),jo.set(n.pickupId,i)}if(n.crateLoot){i.userData={kind:"extra_crate",crate:n.crateLoot,noMerge:!0},Pt.push(i);const s=Se(n.w+.04,.08,n.d+.04,Ie,n.x,n.y+n.h/2+.04,n.z,!1,!0);s.userData.noMerge=!0,e.add(s),xa.set(n.crateLoot.id,{lid:s,baseRotX:0,open:F.lootedIds.includes(n.crateLoot.id),bump:0});const r=new xe(new mt(1.1,1.05,1.1),En);r.position.set(n.x,n.y+.15,n.z),r.userData={kind:"extra_crate",crate:n.crateLoot,noMerge:!0},e.add(r),Pt.push(r)}e.add(i)}const Ia=new xe(new Pr(.26,.06,6,12),Er);Ia.position.set(6.8,1.05,-5.55);Ia.userData={kind:"pickup",pickupId:"valve_1",noMerge:!0};qe.pipe.add(Ia);Pt.push(Ia);const el=new xe(new mt(.95,1.2,.95),En);el.position.set(6.8,1.05,-5.55);el.userData={kind:"pickup",pickupId:"valve_1",noMerge:!0};qe.pipe.add(el);Pt.push(el);jo.set("valve_1",Ia);for(const n of TM){const e=new xe(new Ht(.34,.42),zd);e.position.set(n.x,n.y,n.z),e.userData.noMerge=!0,qe[n.room].add(e);const t=new xe(new mt(.76,.84,.42),En);t.position.set(n.x,n.y,n.z+.06),t.userData={kind:"log",logId:n.logId,noMerge:!0},qe[n.room].add(t),Pt.push(t)}const Ur=new Map,HS={d_bunk_granny:gh,d_granny_pipe:MS,d_pipe_util:yS,d_granny_filter:gh,d_pipe_tenement:SS,d_granny_buck:ES,d_filter_cistern:bS,d_tenement_buck:wS,d_buck_cistern:RS,d_tenement_sec:DS,d_buck_caisson:IS,d_cistern_culvert:NS,d_sec_caisson:TS,d_caisson_culvert:CS,d_sec_lift:US,d_caisson_pump:FS,d_culvert_medbay:OS,d_lift_pump:AS,d_pump_medbay:PS,d_pump_control:zS,d_medbay_valves:BS,d_control_valves:LS};for(const n of os){const e=si[n.id],t=Rf(e),i=[],s=HS[n.id],r=[...n.rooms],a=new pt;a.userData.noMerge=!0,Ln.add(a);const o=new xe(new mt(n.axis==="x"?n.width+.18:.68,wt,n.axis==="z"?n.width+.18:.68),En);o.position.set(n.x,wt/2,n.z),o.userData={kind:"door",doorId:n.id,noMerge:!0},a.add(o),Pt.push(o);let l=null;if(s&&n.initialState!=="open"){const d=n.axis==="x"?Se(.28,.09,.08,t,n.x,wt+.04,n.z+.25,!1,!1):Se(.08,.09,.28,t,n.x-.25,wt+.04,n.z,!1,!1);d.userData.noMerge=!0,s.add(d),i.push(d),l=new pt,l.userData.noMerge=!0;const u=n.id==="d_bunk_granny"?lS:cS,h=n.axis==="x"?Se(n.width+.04,wt-.06,.09,u,0,(wt-.06)/2,0,!0,!0):Se(.09,wt-.06,n.width+.04,u,0,(wt-.06)/2,0,!0,!0);if(l.add(h),n.initialState==="locked"){const f=n.axis==="x"?Se(n.width*.72,.12,.15,Ie,0,1.12,0,!1,!0):Se(.15,.12,n.width*.72,Ie,0,1.12,0,!1,!0);l.add(f)}const _=n.axis==="z"?-.22:0,x=n.axis==="x"?.22:0;l.position.set(n.x+_,.02,n.z+x),s.add(l)}const c=n.axis==="x"?Se(n.width*.42,.028,.09,t,n.x,.018,n.z,!1,!1):Se(.09,.028,n.width*.42,t,n.x,.018,n.z,!1,!1);c.userData.noMerge=!0,a.add(c),i.push(c),Ur.set(n.id,{spec:n,rooms:r,metaGroup:a,slideGroup:l,ledMeshes:i,slideProgress:e==="open"?1:0,rattleT:0})}function Vo(){for(const[n,e]of Object.entries(qe))e.visible=qt.has(n);for(const n of Qo){const e=n.rooms.some(t=>qt.has(t));n.curb.visible=e,n.allowed=e,n.upper.visible=e&&n.curCut<.96}for(const n of Ur.values())n.metaGroup.visible=n.rooms.some(e=>qt.has(e));Di=!0}function Jc(n,e=!0){return qt.has(n)?!1:(qt.add(n),Vo(),Sa(),e&&kd(),!0)}function Rs(n,e,t=!0){si[n]=e;const i=Ur.get(n);if(!i)return;const s=Rf(e);for(const r of i.ledMeshes)r.material=s;if(e==="open")for(const r of i.rooms)Jc(r,!1);t&&kd(),Di=!0}const gi=new pt;gi.position.set(-1.18,0,-2.06);for(const n of[-1.04,1.04])for(const e of[-.48,.48])gi.add(Se(.075,2.08,.075,Ie,n,1.04,e,!0,!0));for(const n of[.36,1.44])gi.add(Se(2.16,.09,1.04,Ie,0,n,0,!0,!0)),gi.add(Se(2.04,.16,.94,yf,0,n+.12,0,!0,!0)),gi.add(cs(.42,.11,.68,13157040,-.74,n+.24,0,!0)),gi.add(cs(.68,.06,.92,4140580,.66,n+.22,0,!0));for(const n of[.46,.88])gi.add(Se(.04,1.56,.04,Ie,n,.82,.55,!1,!0));for(let n=.32;n<=1.46;n+=.28)gi.add(Se(.42,.035,.035,Ie,.67,n,.55,!1,!0));const tl=new xe(new mt(2.26,2.05,1.12),En);tl.position.set(0,1.02,0);tl.userData={kind:"inspect",text:"Iron bunk. Thin blanket, smells of rain & oil.",noMerge:!0};gi.add(tl);Pt.push(tl);qe.bunk.add(gi);const ks=new pt;ks.position.set(.36,0,-2.26);ks.add(Se(.62,.66,.58,Nr,0,.33,0,!0,!0));ks.add(Se(.54,.04,.5,Ie,0,.67,0,!1,!0));ks.add(new xe(new ut(.11,.14,.05,10),Ie).translateY(.71));ks.add(Se(.04,.36,.04,Ie,0,.91,0,!1,!0));const If=zs(new ut(.11,.2,.22,12),16639626);If.position.set(0,1.14,0);ks.add(If);qe.bunk.add(ks);const ns=new pt;ns.userData.noMerge=!0;{const n=new pt;n.position.set(-1.8,0,-.25),n.add(Se(.78,.46,.96,bf,0,.23,0,!0,!0));for(const t of[-.36,.36])n.add(Se(.81,.48,.08,Ie,0,.24,t,!1,!0));n.add(Se(.03,.08,.88,_a,.39,.14,0,!1,!1)),n.add(zs(new mt(.24,.11,.14),3462041).translateY(.45)),ns.position.set(-.39,.46,0),ns.add(Se(.8,.09,.98,Ie,.39,.045,0,!0,!0)),n.add(ns);const e=new xe(new mt(1.12,.92,1.24),En);e.position.set(0,.46,0),e.userData={kind:"crate",id:"bunk",noMerge:!0},n.add(e),Pt.push(e),qe.bunk.add(n)}const Fr=new pt;Fr.position.set(-1.76,0,1.55);Fr.add(Se(.46,.07,.72,Ie,0,.035,0,!1,!0));for(let n=0;n<6;n+=1)Fr.add(Se(.32,.62,.055,wf,0,.38,-.26+n*.104,!1,!0));const Nf=zs(new mt(.22,.34,.48),16347926);Nf.position.set(.08,.34,0);Fr.add(Nf);const nl=new xe(new mt(.68,.86,.88),En);nl.position.set(0,.43,0);nl.userData={kind:"inspect",text:"Rattling oil coil keeps the damp off.",noMerge:!0};Fr.add(nl);Pt.push(nl);qe.bunk.add(Fr);qe.bunk.add(Se(.42,.38,.42,Ie,-.35,.19,-1.08,!0,!0));qe.bunk.add(new xe(new ut(.19,.15,.32,10),qi).translateX(1.56).translateY(.16).translateZ(-2.02));const va=new xe(new Pa(.032,6,6),new st({color:9741240}));va.position.set(1.56,2.5,-2.02);va.userData.noMerge=!0;qe.bunk.add(va);const wi=new pt;wi.position.set(4.78,0,-2.05);wi.add(Se(2.75,.92,.96,Nr,0,.46,0,!0,!0));wi.add(Se(2.85,.08,1.06,Ie,0,.95,0,!1,!0));for(const n of[-1.28,1.28])wi.add(Se(.08,2.58,.08,Ie,n,1.29,-.32,!1,!0));const Uf=Se(3,.09,.96,Ef,0,2.62,-.14,!0,!0);Uf.rotation.x=.14;wi.add(Uf);for(const n of[-1.1,1.1]){const e=zs(new ut(.13,.12,.3,8),16486972);e.position.set(n,2.34,.28),wi.add(e)}const Ff=new xe(new ut(.32,.28,.36,10),qi);Ff.position.set(-.75,1.16,.02);wi.add(Ff);const Of=zs(new ut(.27,.27,.04,10),14251782);Of.position.set(-.75,1.33,.02);wi.add(Of);wi.add(Se(.56,.56,.56,Nr,1.05,1.25,-.08,!0,!0));qe.granny.add(wi);const Cs=new pt;Cs.position.set(6.22,0,1);Cs.add(Se(1.38,.08,.96,Nr,0,.74,0,!0,!0));for(const n of[-.58,.58])for(const e of[-.36,.36])Cs.add(Se(.07,.74,.07,Ie,n,.37,e,!1,!0));for(const n of[-.34,.32])Cs.add(Lf(new ut(.11,.07,.08,8),13157040,!0).translateX(n).translateY(.82)),Cs.add(new xe(new ut(.18,.18,.06,8),Ie).translateX(n).translateY(.46).translateZ(.66)),Cs.add(Se(.07,.44,.07,Ie,n,.22,.66,!1,!0));qe.granny.add(Cs);const is=new pt;is.userData.noMerge=!0;{const n=new pt;n.position.set(3.65,0,-5.85),n.add(Se(.82,.5,.72,bf,0,.25,0,!0,!0)),n.add(Se(.76,.08,.03,_a,0,.15,.37,!1,!1)),is.position.set(0,.5,-.36),is.add(Se(.84,.09,.74,Ie,0,.045,.36,!0,!0)),n.add(is);const e=new xe(new mt(1.24,1.05,1.18),En);e.position.set(0,.52,0),e.userData={kind:"crate",id:"util",noMerge:!0},n.add(e),Pt.push(e),qe.util.add(n)}for(const n of[4.1,5.2,6.3]){const e=new pt;e.position.set(-1.74,0,n);const t=new xe(new ut(.42,.46,.36,12),Er).translateY(.18);t.castShadow=!0,t.receiveShadow=!0,e.add(t);const i=new xe(new ut(.36,.36,1.85,12),Tf).translateY(1.28);e.add(i);const s=new xe(new ut(.42,.4,.34,12),Er).translateY(2.38);s.castShadow=!0,e.add(s);const r=new xe(new ut(.08,.08,.65,8),qi);r.rotation.z=Math.PI/2,r.position.set(-.56,1.85,0),e.add(r),qe.filter.add(e)}qe.filter.add(Se(.68,.44,.54,Nr,1.48,.22,3.68,!0,!0));for(const[n,e]of[[1.25,3.62],[1.52,3.74],[1.68,3.55]])qe.filter.add(zs(new ut(.06,.06,.03,8),3718648).translateX(n).translateY(.455).translateZ(e));const wr=new pt,ws=48,Ni=new N(15.7,2,.2),zf=new xe(new ut(ws,ws,58,24,1,!0),new st({color:923170,side:_n}));zf.position.copy(Ni);wr.add(zf);const Bf=new st({color:1450032,side:an});for(const n of[-7.5,-1,5.2,11.4]){const e=new xe(new Pr(ws-.35,.35,6,24),Bf);e.rotation.x=Math.PI/2,e.position.set(Ni.x,n,Ni.z),wr.add(e)}const GS=new st({color:11821588,transparent:!0,opacity:.55}),VS=new st({color:3886696,transparent:!0,opacity:.45});for(let n=0;n<20;n+=1){const e=n/20*Math.PI*2,t=Se(1.2,50,1.2,Bf,Ni.x+Math.cos(e)*(ws-.6),2,Ni.z+Math.sin(e)*(ws-.6),!1,!1);t.rotation.y=-e,wr.add(t);for(let i=0;i<3;i+=1){if((n+i)%2!==0)continue;const s=-2.2+i*4.8+n%3*.5,r=new xe(new Ht(1.2,.18),(n+i)%4===0?GS:VS);r.position.set(Ni.x+Math.cos(e)*(ws-1.25),s,Ni.z+Math.sin(e)*(ws-1.25)),r.lookAt(Ni.x,s,Ni.z),wr.add(r)}}Xi.add(wr);br(wr);const WS=new Gm(9087175,3226183,1.08);Xi.add(WS);const Lo=new N(-6.5,13,8.5),xn=new qm(11191518,1.06);xn.position.copy(Os).add(Lo);xn.castShadow=!0;xn.shadow.mapSize.set(1024,1024);xn.shadow.camera.near=2;xn.shadow.camera.far=36;const il=11.5;xn.shadow.camera.left=-il;xn.shadow.camera.right=il;xn.shadow.camera.top=il;xn.shadow.camera.bottom=-il;xn.shadow.bias=-5e-4;xn.shadow.normalBias=.03;Xi.add(xn);Xi.add(xn.target);let Xl=new De(Os.x,Os.z);const Ma=[];for(let n=0;n<4;n+=1){const e=new Wm(16759896,n===0?6.4:0,10.8,1.38);e.position.set(.25,2.35,-.35),Xi.add(e),Ma.push({light:e,assignedRoom:n===0?"bunk":null,targetIntensity:n===0?6.4:0})}function Sa(){const n=re.position.x,e=re.position.z,t=Array.from(qt).map(i=>{const s=SM[i],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;return{id:i,d:Math.hypot(r-n,a-e)}}).sort((i,s)=>i.d-s.d).slice(0,4);for(let i=0;i<Ma.length;i+=1){const s=Ma[i],r=t[i];if(!r){s.assignedRoom=null,s.targetIntensity=0;continue}const a=bM[r.id];s.assignedRoom!==r.id&&(s.assignedRoom=r.id,s.light.position.set(a.x,a.y,a.z),s.light.color.setHex(a.color),s.light.distance=a.dist,s.light.intensity=0),s.targetIntensity=a.intensity}}const XS=new Ht(1,1);function hs(n,e,t,i,s,r,a,o=!1){const l=new st({map:Sf,color:e,transparent:!0,opacity:t,blending:nc,depthWrite:!1}),c=new xe(XS,l);return c.rotation.x=-Math.PI/2,c.position.set(i,.017,s),c.scale.set(r,a,1),o&&(c.userData.noMerge=!0),qe[n].add(c),c}const qS=hs("bunk",16347926,.34,-1.28,1.55,2.8,2.6,!0);hs("bunk",16498468,.22,.36,-1.85,3,2.6,!0);hs("granny",16096779,.2,4.55,-1.2,3.8,3,!0);hs("filter",2282478,.22,-1.15,5.2,3.4,4.4,!0);hs("buck",16498468,.22,12.8,-1.1,4.2,3.2,!0);hs("cistern",1096065,.3,12.7,5.4,4.6,3.4,!0);hs("lift",16638023,.28,25.35,-5,4.4,3,!0);hs("control",16007006,.24,31.8,-.4,4,4,!0);const kf=[],YS=new Ht(.36,.36);function sl(n,e,t,i,s,r,a=14870768){for(let o=0;o<s;o+=1){const l=new st({map:Sf,color:a,transparent:!0,opacity:.26,depthWrite:!1}),c=new xe(YS,l);c.position.set(e,t,i),c.userData.noMerge=!0,qe[n].add(c),kf.push({mesh:c,mat:l,room:n,ox:e,oy:t,oz:i,phase:o/s,speed:.45+Math.random()*.22,rise:r})}}sl("granny",4.03,1.42,-2.03,4,.9,16708551);sl("pipe",6.8,1.65,-5.85,5,1.25,14870768);sl("cistern",12.7,.35,5.4,4,1.05,3462041);sl("pump_bay",24.4,1.9,-1.8,4,1.2,14870768);const $S=new Hm,Wo=new Map;function Or(n,e){const t=Wo.get(n);t&&e&&e(t);const i=$S.load(n,s=>{const r=s.image;if(r&&r.width&&r.height){const a=r.width/r.height;Wo.set(n,a),e&&e(a)}});return i.magFilter=ft,i.minFilter=ft,i.generateMipmaps=!1,i.colorSpace=Sn,i}let aa=.569,Hf=.644,Gf=.594;const Qc=Or("./art/hero.png",n=>{aa=n}),KS=Or("./art/hero_walk_a.png",n=>{Hf=n}),ZS=Or("./art/hero_walk_b.png",n=>{Gf=n}),Vf=new Ht(1,.76),oa=new st({map:Qc,transparent:!0,alphaTest:.42,side:an}),_r=1.66,Mn=new xe(new Ht(_r,_r),oa);Mn.position.y=_r/2;Mn.scale.set(aa,1,1);const re=new pt;re.userData.noMerge=!0;re.position.copy(Os);re.add(Mn);const rl=new xe(Vf,Af);rl.scale.set(1.12,1.16,1);rl.rotation.x=-Math.PI/2;rl.position.y=.018;re.add(rl);Ln.add(re);const al=[],Wf=new Map;function dn(n){const e=n.h??1.62,t=qe[n.room],i=n.spritePath??`./art/sprites/${n.sprite}.webp`;let s=null;const r=Or(i,h=>{s&&(s.aspect=h,s.mesh.scale.x=h)}),a=new st({map:r,transparent:!0,alphaTest:.42,side:an}),o=Wo.get(i)??.54,l=new xe(new Ht(e,e),a);l.scale.x=o,l.position.set(n.x,e/2,n.z),l.userData={kind:"npc",cfg:n,noMerge:!0},t.add(l),Pt.push(l);const c=new xe(new mt(.96,e+.16,.96),En);c.position.set(n.x,(e+.16)/2,n.z),c.userData={kind:"npc",cfg:n,noMerge:!0},t.add(c),Pt.push(c);const d=new xe(Vf,Af);d.rotation.x=-Math.PI/2,d.position.set(n.x,.018,n.z),t.add(d);const u={sprite:n.sprite,encounterId:n.encounterId,mesh:l,hitMesh:c,room:n.room,x:n.x,z:n.z,phase:n.x*1.7+n.z,h:e,aspect:o,talkBounce:0};s=u,al.push(u),Wf.set(n.sprite,u)}function yi(n){ln(),n.leveledUp&&(hp(),xi("gold"),bt(re.position.x,re.position.z,16498468,.35,2.2,.62),xt(re.position.x,1,re.position.z,16638023,16,2.6,4.2,.72),pn(re.position.x,2.1,re.position.z,`LEVEL ${F.level}!`,"#fde047"),ze(`LEVEL UP! Reached LV ${F.level} — HP restored.`)),n.pendingPerk&&window.setTimeout(()=>Xf(),280)}function Xf(){const n=Object.keys(bs).filter(e=>!F.perks.includes(e));n.length===0||F.perks.length>=F.level-1||ls(`LEVEL ${F.level} PERK`,"hero_determined","Choose one permanent upgrade for your run (saved in save_v1):",n.slice(0,4).map(e=>({label:`${bs[e].name.toUpperCase()} (${bs[e].desc})`,accent:"amber",onClick:()=>{CM(F,e),gn(),Je(),ln(),ze(`Perk unlocked: ${bs[e].name}!`)}})))}function Xo(n){const e=PM(F,n);e&&ls(`${e.title.toUpperCase()} · ${e.tag}`,e.portrait??"obj_slab",`${e.location}

${e.body}`,[{label:"CLOSE",accent:"accent",onClick:Je}])}dn({room:"granny",sprite:"npc_mina",x:4.55,z:-.92,speaker:"GRANNY TANG",portrait:"granny_warm",line:()=>F.flags.q_dignity==="fought"?"Still shaking, kid. That scrapper won't sniff around this kettle again. Take a bowl on the house anytime you're bruised.":"Eat while it's hot. Those Floor-14 rats are circling again — watch the Pipe Seam hatch if you slip out back.",buttons:()=>{const n=[],e=F.flags.q_dignity==="fought";return n.push({label:e?"HOT NOODLES (FREE · +15 HP)":"HOT NOODLES (-10¤ · +15 HP)",accent:"amber",onClick:()=>{if(!e&&!Dd(F,10)){ze("Need 10¤ for a hot bowl.");return}const t=hf(F,15);F.flags.act1_has_noodle_bowl=!0,Ot(F),gn(),ln(),Je(),ze(t>0?`Warm ginger broth! +${t} HP.`:"Warm broth settled your stomach.")}}),n.push({label:"RATION LEDGER",accent:"accent",onClick:()=>Xo("log_granny_ledger")}),n.push({label:"CLOSE",onClick:Je}),n}});dn({room:"granny",sprite:"npc_tessa",x:6.22,z:.15,speaker:"RESIDENT",portrait:"local_sister",line:"Ration cut again. At least Granny's broth still tastes like ginger instead of iron."});dn({room:"granny",sprite:"act1_extorter",encounterId:"act1_extorter",x:7.75,z:-.95,speaker:"F14 SCRAPPER",portrait:"scrapper_threat",line:()=>F.flags.q_dignity==="paid"?"Coin's square for this cycle, sump-rat. Keep your head down.":"Keep walking, sump-rat. Levy goes up tomorrow — tell the old woman to have double ready.",buttons:()=>F.flags.q_dignity==="paid"?[{label:"LEAVE",onClick:Je}]:[{label:"PAY LEVY (-20¤ · +25 XP)",accent:"amber",onClick:()=>{if(!Dd(F,20)){ze("Need 20¤ to pay the levy.");return}F.flags.q_dignity="paid",F.flags.p3d_tone_empathy=Number(F.flags.p3d_tone_empathy??0)+1;const n=Si(F,25);Je(),ze("Paid Granny’s levy (-20¤ · +25 XP)."),yi(n)}},{label:"STAND FIRM [2AP FIGHT]",accent:"danger",onClick:()=>{Je(),Br("act1_extorter")}},{label:"NOT NOW",onClick:Je}]});dn({room:"pipe",sprite:"npc_jin",x:7.55,z:-5.25,speaker:"OLD VALVE-CUTTER",portrait:"local_cutter",line:()=>fr?"Chalk code is 4-1-9. Grab whatever is left inside the Utility Stash closet.":"Hear that hiss? Pressure's climbing. Take the chalk code for the locked closet west of here — 4-1-9.",onTalk:()=>{const n=!fr;fr=!0,F.flags.act1_cutter_hint=!0,n?(gn(),ze("Learned Utility Stash chalk code (4-1-9 · +15 XP)."),yi(Si(F,15))):Ot(F)}});dn({room:"filter",sprite:"act1_shen",x:-.35,z:5.1,speaker:"OLD SHEN",portrait:"shen_calm",line:"All three filters are holding, barely. If the Bureau flushes unscheduled tonight, none of us drink clean.",onTalk:()=>{F.flags.p3d_checked_filters||(F.flags.p3d_checked_filters=!0,ze("Checked West Filter Bank (+20 XP)."),yi(Si(F,20)))}});dn({room:"filter",sprite:"act1_pea",x:1.55,z:4.45,h:1.24,speaker:"PEA",portrait:"pea_hopeful",line:"I washed the blue caps again. Is the sky really the same color above Floor 100?"});dn({room:"tenement",sprite:"npc_mina",x:11.4,z:-4.15,speaker:"WASHERWOMAN",portrait:"local_washer",line:"Air-exchange deduction went up again. Read the posted notice on the north wall if you want to see how they drain us."});dn({room:"tenement",sprite:"npc_tessa",x:13.85,z:-4.15,speaker:"SICK TENANT'S SISTER",portrait:"local_sister",line:"My brother’s coughing iron dust. The clinic flyer says allocation is deferred eleven cycles… check the East Med-Bay if you get past Caisson."});function jc(){const n=_p(F),e=Number(F.flags.act1_valves_found??0),t=[];e>=2&&!F.flags.act1_valves_sold&&t.push({label:"SELL 2 COPPER VALVES (+70¤ · +30 XP)",accent:"amber",onClick:()=>{F.flags.act1_valves_sold=!0;const i=sa(F,70),s=Si(F,30);gn(),ln(),ze(`Sold 2 copper valves (+${i}¤ · +30 XP).`),yi(s),jc()}});for(const i of n.slice(0,6))i.slot!=="consumable"&&F.ownedItems.includes(i.id)||t.push({label:`${i.name} (${i.cost}¤)`,accent:i.slot==="weapon"?"accent":void 0,onClick:()=>{if(!Dd(F,i.cost)){ze(`Need ${i.cost}¤ for ${i.name}.`);return}Ro(F,i.id),gn(),ln(),ze(`Bought ${i.name}!`),jc()}});t.push({label:"CLOSE",onClick:Je}),ls("BUCK'S CORNER · SHOP","buck_shrewd",`Credits: ${F.money}¤. Fair prices don't patch a leaking bulkhead—keep the rivet gun oiled.`,t)}dn({room:"buck",sprite:"npc_dex",x:12.85,z:-.95,speaker:"BUCK",portrait:"buck_shrewd",line:"Bring me clean copper valves and I pay fair coin. Need iron, vests, or stims before Pump Bay?",buttons:()=>[{label:"OPEN SHOP",accent:"amber",onClick:jc},{label:"CLOSE",onClick:Je}]});dn({room:"cistern",sprite:"cis_drone",spritePath:"./art/drone.png",encounterId:"cis_drone",x:13.7,z:4.15,h:1.32,speaker:"SEC-DRONE",portrait:"obj_relay",line:"BZZT — RESTRICTED RETENTION WELL. CLEARANCE REVOKED.",buttons:()=>[{label:"ENGAGE DRONE [2AP FIGHT]",accent:"danger",onClick:()=>{Je(),Br("cis_drone")}},{label:"BACK OFF",onClick:Je}]});dn({room:"caisson",sprite:"act1_guard_young",x:19.3,z:-.85,speaker:"TOBY (YOUNG GUARD)",portrait:"toby_nervous",line:()=>F.flags.p3d_toby_done?"Keep low past Pump Bay. The trooper inside rotates toward the ballast crates.":"I'm only on gate shift till morning… you don't want trouble with Pump Bay. Just leave me out of it, okay?",buttons:()=>F.flags.p3d_toby_done?[{label:"NOD",onClick:Je}]:[{label:"CALM HIM DOWN (+20 XP)",accent:"accent",onClick:()=>{F.flags.p3d_toby_done=!0,F.flags.p3d_tone_empathy=Number(F.flags.p3d_tone_empathy??0)+1,Je(),ze("Toby lowered his baton (+20 XP)."),yi(Si(F,20))}},{label:"LEAVE",onClick:Je}]});dn({room:"caisson",sprite:"npc_riko",x:16.95,z:1.55,speaker:"COURIER",portrait:"local_courier",line:"Control Chamber sits east past Pump Bay. Hack the Security Terminal north of here first if you want an easier breach."});dn({room:"culvert",sprite:"enemy_striker",encounterId:"tun_striker",x:20.6,z:4.95,speaker:"BUREAU SCOUT",portrait:"scrapper_threat",line:"No Sump-rats past the culvert line. Draw down and step back!",buttons:()=>[{label:"FIGHT SCOUT [2AP]",accent:"danger",onClick:()=>{Je(),Br("tun_striker")}},{label:"RETREAT",onClick:Je}]});dn({room:"pump_bay",sprite:"enemy_enforcer",encounterId:"dep_enforcer",x:26.85,z:-1.15,speaker:"BUREAU TROOPER",portrait:"claire_cold",line:()=>F.flags.p3d_sec_hacked?"Suit servos glitching—! Hold the Pump Bay line!":"Authorized Bureau personnel only. Clear the bay immediately.",buttons:()=>[{label:"BREACH [2AP FIGHT]",accent:"danger",onClick:()=>{Je(),Br("dep_enforcer")}},{label:"FALL BACK",onClick:Je}]});dn({room:"control",sprite:"act1_claire",encounterId:"act1_claire",x:31.45,z:-.7,speaker:"INSPECTOR CLAIRE",portrait:"claire_cold",line:()=>F.flags.act1_claire==="persuaded"?"Use the Main Pressure Console behind me. I never signed off on flooding those families.":!!F.readLogs?.includes("log_flush_schedule")&&!!F.readLogs?.includes("log_staging_order")?"You pulled both the Flush Schedule and Staging Order? My quota review was tied to this… put the console down, or prove it.":"Pump Bay is locked under Floor 14 overflow protocol. Step away from the pressure console.",buttons:()=>{if(F.flags.act1_claire==="persuaded")return[{label:"APPROACH CONSOLE",onClick:Je}];const n=[];return!!F.readLogs?.includes("log_flush_schedule")&&!!F.readLogs?.includes("log_staging_order")&&n.push({label:"PRESENT EVIDENCE (+80 XP)",accent:"accent",onClick:()=>{F.flags.act1_claire="persuaded",F.flags.p3d_tone_empathy=Number(F.flags.p3d_tone_empathy??0)+2,Je(),ze("Inspector Claire stood down! (+80 XP)"),yi(Si(F,80))}}),n.push({label:"FIGHT CLAIRE [2AP BOSS]",accent:"danger",onClick:()=>{Je(),Br("act1_claire")}}),n.push({label:"STEP BACK",onClick:Je}),n}});function qf(){F.flags.act1_stage="complete",Ot(F);const n=F.readLogs?.length??0,e=F.flags.act1_claire==="persuaded"?"Persuaded Claire":"Defeated Claire";ls("ACT I COMPLETE · LIFT F14","obj_lift",`The brass Waste-Lift grinds upward past Rust Bottom.

LV ${F.level} · ${F.money}¤ · Logs ${n}/10
Control Chamber: ${e}
Rooms Explored: ${qt.size}/${Ir.length}

Export your GS1: code from ≡ SAVE to keep your run forever.`,[{label:"OPEN SAVE / EXPORT GS1:",accent:"accent",onClick:()=>{Je(),ll("save")}},{label:"KEEP EXPLORING",onClick:Je}])}dn({room:"lift",sprite:"npc_hale",x:25.35,z:-4.55,speaker:"CHECKER (LIFT F14)",portrait:"local_checker",line:()=>F.flags.act1_console_done?"Console green across Sub-Level 0. Lift F14 is cleared—ready to ride up?":"No passage past Sub-Level 0 until the Main Pressure Console in Control Chamber is resolved.",buttons:()=>F.flags.act1_console_done?[{label:"RIDE LIFT F14 (FINISH ACT I)",accent:"amber",onClick:qf},{label:"WAIT",onClick:Je}]:[{label:"UNDERSTOOD",onClick:Je}]});function ed(){for(const n of al){if(!n.encounterId)continue;const e=ko[n.encounterId],t=e&&F.flags[e.defeatedFlag]===e.defeatedValue,i=V&&V.encounter.id===n.encounterId,s=!!t||!!i;n.mesh.visible=!s,n.hitMesh.visible=!s}}const ds=new pt;ds.userData.noMerge=!0;ds.visible=!1;Ln.add(ds);const Yf=new Map,JS=new Ht(.94,.94),Hd=new st({color:3718648,transparent:!0,opacity:.28,depthWrite:!1}),QS=new st({color:16498468,transparent:!0,opacity:.34,depthWrite:!1}),$f=new st({color:16007006,transparent:!0,opacity:.42,depthWrite:!1}),jS=new st({color:6583435,transparent:!0,opacity:.24,depthWrite:!1});for(let n=0;n<ga;n+=1)for(let e=0;e<ma;e+=1){const t=Dn(ko.act1_extorter,e,n),i=new xe(JS,Hd);i.rotation.x=-Math.PI/2,i.position.set(t.x,.032,t.z),i.userData={kind:"combat_tile",gx:e,gy:n,noMerge:!0},ds.add(i),Yf.set(`${e},${n}`,i),Pt.push(i)}let ya=.596;const Tr=new st({map:Or("./art/sprites/act1_extorter.webp",n=>{ya=n}),transparent:!0,alphaTest:.42,side:an}),Cn=new xe(new Ht(1.62,1.62),Tr);Cn.userData={kind:"combat_enemy",noMerge:!0};ds.add(Cn);Pt.push(Cn);const Ea=new xe(new mt(.98,1.78,.98),En);Ea.userData={kind:"combat_enemy",noMerge:!0};ds.add(Ea);Pt.push(Ea);const fn=document.createElement("div");fn.className="unit-tag";fn.style.display="none";fn.innerHTML='<div class="unit-tag-name" id="e-name">F14 SCRAPPER</div><div class="unit-tag-hp"><i id="e-hp-fill" style="width:100%"></i></div><div class="unit-tag-sub" id="e-sub"></div>';gf.appendChild(fn);const ey=fn.querySelector("#e-name"),ty=fn.querySelector("#e-hp-fill"),ny=fn.querySelector("#e-sub"),qr=new N;function Kf(n,e,t){return qr.set(n,e,t).project(dt),{x:(qr.x*.5+.5)*window.innerWidth,y:(-qr.y*.5+.5)*window.innerHeight,ok:qr.z>=-1&&qr.z<=1}}function pn(n,e,t,i,s="#fef08a"){const r=Kf(n,e,t),a=document.createElement("div");a.className="float-pop",a.textContent=i,a.style.left=`${r.x+(Math.random()-.5)*20}px`,a.style.top=`${r.y}px`,a.style.color=s,gf.appendChild(a),window.setTimeout(()=>a.remove(),960)}const zr=new pt;zr.userData.noMerge=!0;Ln.add(zr);const iy=new mt(.085,.085,.085),ba=[];for(let n=0;n<32;n+=1){const e=new st({color:16777215,transparent:!0,opacity:1,depthWrite:!1}),t=new xe(iy,e);t.visible=!1,zr.add(t),ba.push({mesh:t,mat:e,vx:0,vy:0,vz:0,gravity:6,life:0,maxLife:.5})}let ql=0;function xt(n,e,t,i,s=10,r=2,a=5.5,o=.5){for(let l=0;l<s;l+=1){const c=ba[ql];ql=(ql+1)%ba.length;const d=Math.random()*Math.PI*2,u=(.35+Math.random()*.75)*r;c.vx=Math.cos(d)*u,c.vz=Math.sin(d)*u,c.vy=(.45+Math.random()*.85)*r*.78,c.gravity=a,c.life=o*(.7+Math.random()*.45),c.maxLife=c.life,c.mat.color.setHex(i),c.mat.opacity=1,c.mesh.position.set(n,e,t),c.mesh.scale.setScalar(.75+Math.random()*.65),c.mesh.visible=!0}}const sy=new Ca(.32,.44,24),wa=[];for(let n=0;n<8;n+=1){const e=new st({color:3718648,transparent:!0,opacity:0,side:an,depthWrite:!1}),t=new xe(sy,e);t.rotation.x=-Math.PI/2,t.visible=!1,zr.add(t),wa.push({mesh:t,mat:e,life:0,maxLife:.4,startScale:.4,endScale:2.2})}let Yl=0;function bt(n,e,t,i=.4,s=2,r=.42){const a=wa[Yl];Yl=(Yl+1)%wa.length,a.mat.color.setHex(t),a.mat.opacity=.92,a.startScale=i,a.endScale=s,a.life=r,a.maxLife=r,a.mesh.position.set(n,.036,e),a.mesh.scale.setScalar(i),a.mesh.visible=!0}const ry=new mt(.055,.055,1),ay=new Pa(.16,8,8),Ta=[];for(let n=0;n<4;n+=1){const e=new st({color:16638023,transparent:!0,opacity:0,depthWrite:!1}),t=new xe(ry,e);t.visible=!1;const i=new st({color:16707722,transparent:!0,opacity:0,depthWrite:!1}),s=new xe(ay,i);s.visible=!1,zr.add(t,s),Ta.push({mesh:t,mat:e,flash:s,flashMat:i,life:0,maxLife:.2})}let $l=0;const Ce=new N,po=new N;function oy(n,e,t,i,s,r,a,o=1){const l=Ta[$l];$l=($l+1)%Ta.length,Ce.set(n,e,t),po.set(i,s,r);const c=Math.max(.25,Ce.distanceTo(po));l.mesh.position.lerpVectors(Ce,po,.5),l.mesh.lookAt(po),l.mesh.scale.set(o,o,c),l.mat.color.setHex(a),l.mat.opacity=.96,l.mesh.visible=!0,l.flash.position.copy(Ce),l.flash.scale.setScalar(o*1.15),l.flashMat.color.setHex(a),l.flashMat.opacity=.95,l.flash.visible=!0,l.life=o>1.4?.28:.18,l.maxLife=l.life}const _i=new xe(new Ca(.42,.54,28),new st({color:3718648,transparent:!0,opacity:0,side:an,depthWrite:!1}));_i.rotation.x=-Math.PI/2;_i.position.y=.032;_i.visible=!1;zr.add(_i);function xi(n){Hl.className="",Hl.offsetWidth,Hl.className=n}let pi=0,mn=0,ss=0,Gd=16777215,Ar=0,Rr=0,Ui=null,ea=0,ol=!1,Zt={x:7.6,z:-1.06},fi=null,ta=0,Ts=0,Zf=16777215,Ps=0,Ls=0,Rn=0,td=-1,ys=0,Es=0;function ly(){if(pi>.002||mn>.002||ss>0||Ts>0||Math.hypot(Ar,Rr)>.002||Math.hypot(Ps,Ls)>.002||Ui||fi||Rn>0||ol||ys>.002||Es>.002||ba.some(n=>n.life>0)||wa.some(n=>n.life>0)||Ta.some(n=>n.life>0)||al.some(n=>n.talkBounce>0))return!0;for(const n of Ur.values())if(n.rattleT>0)return!0;return!1}function Jf(){ss=0,Ar=0,Rr=0,Ui=null,ea=0,ol=!1,oa.color.setHex(16777215),Mn.rotation.z=0,Ts=0,Ps=0,Ls=0,fi=null,ta=0,Rn=0,Tr.color.setHex(16777215),Cn.rotation.z=0,Cn.scale.set(1,1,1)}function Jt(n=!1){if(!V){ds.visible=!1,_i.visible=!1,fn.style.display="none",uh.classList.remove("open"),Jf(),ed();return}ds.visible=!0,uh.classList.add("open"),ed();for(let a=0;a<ga;a+=1)for(let o=0;o<ma;o+=1){const l=Yf.get(`${o},${a}`);if(!l)continue;const c=Dn(V.encounter,o,a);l.position.set(c.x,.032,c.z);const d=Fs(V.encounter,o,a);o===V.enemy.x&&a===V.enemy.y&&V.enemy.hp>0?(l.material=$f,l.visible=!0):o===V.hero.x&&a===V.hero.y?(l.material=QS,l.visible=!0):d!=="floor"?(l.material=jS,l.visible=!0):V.reachable.has(`${o},${a}`)&&V.turn==="player"&&V.hero.ap>0?(l.material=Hd,l.visible=!0):l.visible=!1}const e=Dn(V.encounter,V.enemy.x,V.enemy.y);n?(Zt={x:e.x,z:e.z},fi=null,Cn.position.set(e.x,.81,e.z)):Math.hypot(e.x-Zt.x,e.z-Zt.z)>.04&&(fi={x:e.x,z:e.z}),Ea.position.set(e.x,.89,e.z),Cn.visible=V.enemy.hp>0||Rn>0,Ea.visible=V.enemy.hp>0,_i.visible=V.hero.overwatch&&V.hero.hp>0,ey.textContent=V.encounter.label,hh.textContent=V.turn==="player"?`TURN ${V.round}`:"ENEMY TURN",hh.style.color=V.turn==="player"?"#fde68a":"#fda4af",fh.innerHTML="";for(let a=0;a<V.hero.apMax;a+=1){const o=document.createElement("span");o.className=`ap-pip${a<V.hero.ap?" filled":""}`,fh.appendChild(o)}const t=V.preview;if(V.turn!=="player")ji.textContent="RESOLVING…",ji.className="preview-chip warn";else if(t&&t.inRange&&t.hasLos){const a=[`-${t.damage}`];t.flanked?a.push(`FLANK ${V.flankMult}×`):t.coverReduction>0&&a.push(`${Math.round(t.coverReduction*100)}% CVR`),V.selectedSkill==="emp"&&a.push("IGN CVR"),ji.textContent=a.join(" · "),ji.className="preview-chip"}else t&&!t.hasLos?(ji.textContent="NO LOS",ji.className="preview-chip warn"):(ji.textContent="OUT OF RANGE",ji.className="preview-chip warn");const i=V.hero.cooldowns.emp??0,s=V.turn==="player"&&!V.enemyBusy&&V.hero.ap>0;Yc.classList.toggle("active",V.selectedSkill==="fire"),Co.classList.toggle("active",V.selectedSkill==="emp"),$c.classList.toggle("active",V.hero.overwatch),Co.textContent=i>0?`EMP ${i}`:"EMP",Kc.textContent=`STIM ${F.stims}`,Yc.disabled=!s,Co.disabled=!s||i>0,$c.disabled=!s||V.hero.overwatch,Kc.disabled=!s||F.stims<=0||V.hero.hp>=V.hero.maxHp,xf.disabled=V.turn!=="player"||V.enemyBusy;const r=Math.max(0,V.enemy.hp/V.enemy.maxHp*100);ty.style.width=`${r}%`,ny.textContent=`${V.enemy.hp}/${V.enemy.maxHp}`,ln()}function Br(n="act1_extorter"){cr=[],la=null,Jf(),V=NM(F,n,re.position.x,re.position.z);const e=V.encounter;ya=Wo.get(e.spritePath)??.6,Tr.map=Or(e.spritePath,r=>{ya=r}),Tr.needsUpdate=!0;const t=Dn(e,V.hero.x,V.hero.y);re.position.set(t.x,0,t.z);const i=Dn(e,V.enemy.x,V.enemy.y),s=new N(e.camFocus.x,.9,e.camFocus.z);es={pos:s.clone().add(Nd.iso.offset),target:s,zoom:e.camFocus.zoom},bt(t.x,t.z,16498468,.4,1.8,.46),bt(i.x,i.z,16007006,.4,2,.5),_t(),ze(`2AP Combat vs ${e.label}! Tap blue tile or FIRE/enemy.`),Jt(!0)}function Qf(){if(!V)return;const n=V.encounter,e=sa(F,V.enemy.rewardMoney??35),t=V.enemy.rewardXp??40,i=Si(F,t);F.player.hp=Math.max(1,V.hero.hp),F.flags[n.defeatedFlag]=n.defeatedValue,Ot(F),V=null,Jt(),gn(),xi("gold"),bt(re.position.x,re.position.z,16498468,.4,2,.5),ze(`${n.label} routed! +${e}¤ · +${t} XP`),yi(i)}function cy(){const n=V?.encounter.id??"act1_extorter";V=null,Jt(),ls("DOWNED","hero_neutral","You were knocked flat on the grate. Catch your breath and try a different flank.",[{label:"RETRY FIGHT",accent:"amber",onClick:()=>{const e=ii(F);F.player.hp=e.maxHp,Ot(F),Je(),Br(n)}},{label:"RETREAT TO BUNKHOUSE",onClick:()=>{const e=ii(F);F.player.hp=e.maxHp,Ot(F),re.position.set(.05,0,-.05),Dt.target.set(1.05,.95,-.05),dt.position.copy(Dt.target).add(Nd.iso.offset),qo="bunk",Id.textContent="UNIT 0 · BUNKHOUSE",Je(),ln()}}])}function nd(n,e,t,i,s,r,a){const o=t-n,l=i-e,c=Math.max(.01,Math.hypot(o,l)),d=o/c,u=l/c,h=r?3718648:s?a?16498468:16638023:16478597;oy(n+d*.35,1.02,e+u*.35,t,.96,i,h,r?1.8:1),s?(Ar=-d*.16,Rr=-u*.16,Ps=d*.24,Ls=u*.24,Ts=.2,Zf=r?3718648:a?16498468:16777215,xt(t,.98,i,r?3718648:a?16498468:16478597,r?14:9,r?2.5:2,5.2,r?.54:.42),r?(bt(t,i,3718648,.35,2.35,.45),xi("emp")):a&&bt(t,i,16498468,.3,1.5,.3),pi=Math.max(pi,r?.16:a?.14:.09)):(Ps=-d*.16,Ls=-u*.16,Ar=d*.22,Rr=u*.22,ss=.24,Gd=16007006,xt(t,.98,i,16007006,10,2,5.5,.42),xi("hit"),pi=Math.max(pi,.15))}function Vd(){if(!V||V.turn!=="player"||V.enemyBusy||V.hero.ap<=0)return;const n=V.preview;if(!n||!n.inRange||!n.hasLos){ze(n&&!n.hasLos?"Line of sight blocked — move to flank!":"Out of range — move closer!");return}const e=Dn(V.encounter,V.enemy.x,V.enemy.y),t=V.selectedSkill==="emp";t?(jl(),V.hero.cooldowns.emp=xp.emp.cooldown,V.selectedSkill="fire"):(ec(),tc(n.flanked)),nd(re.position.x,re.position.z,e.x,e.z,!0,t,n.flanked),V.hero.ap-=1,V.enemy.hp=Math.max(0,V.enemy.hp-n.damage),pn(e.x,1.85,e.z,t?`-${n.damage} EMP`:n.flanked?`-${n.damage} FLANK!`:`-${n.damage}`,t?"#38bdf8":n.flanked?"#fbbf24":"#fb7185");const i=V;if(V.enemy.hp<=0){Rn=.001,xt(e.x,.85,e.z,16498468,16,2.6,5.2,.65),Jt(),window.setTimeout(()=>{V===i&&Qf()},640);return}Vi(V),Jt(),V.hero.ap===0&&window.setTimeout(()=>{V===i&&Na()},520)}function Na(){if(!V||V.enemyBusy)return;const n=V;V.turn="enemy",V.enemyBusy=!0,V.enemy.ap=V.enemy.apMax,Jt(),window.setTimeout(()=>{if(V!==n)return;const e=OM(n);let t=280;if(e.moveTo){const i=Dn(n.encounter,n.enemy.x,n.enemy.y),s=Dn(n.encounter,e.moveTo.x,e.moveTo.y);if(td=s.x>=i.x?1:-1,n.enemy.facing={x:Math.sign(e.moveTo.x-n.enemy.x)||n.enemy.facing.x,y:Math.sign(e.moveTo.y-n.enemy.y)||n.enemy.facing.y},n.enemy.x=e.moveTo.x,n.enemy.y=e.moveTo.y,od(),xt(i.x,.12,i.z,9741240,5,1,2.2,.34),t=480,n.hero.overwatch){n.hero.overwatch=!1,Vi(n);const r=n.preview;if(r&&r.inRange&&r.hasLos&&(ec(),tc(!1),nd(re.position.x,re.position.z,s.x,s.z,!0,!1,!1),n.enemy.hp=Math.max(0,n.enemy.hp-r.damage),pn(s.x,1.85,s.z,`-${r.damage} OW!`,"#38bdf8"),n.enemy.hp<=0)){Rn=.001,xt(s.x,.85,s.z,3718648,15,2.5,5.2,.65),n.enemyBusy=!1,Jt(),window.setTimeout(()=>{V===n&&Qf()},640);return}}Jt()}window.setTimeout(()=>{if(V!==n)return;const i=Dn(n.encounter,n.enemy.x,n.enemy.y);if(e.target){const s=zM(n),r=s.damage;if(ec(),tc(s.flanked),nd(i.x,i.z,re.position.x,re.position.z,!1,!1,s.flanked),n.hero.hp=Math.max(0,n.hero.hp-r),F.player.hp=Math.max(1,n.hero.hp),Ot(F),pn(re.position.x,1.85,re.position.z,s.coverReduction>0?`-${r} CVR`:s.flanked?`-${r} FLANK`:`-${r}`,"#f43f5e"),n.hero.hp<=0){ol=!0,n.enemyBusy=!1,Jt(),window.setTimeout(()=>{V===n&&cy()},560);return}}else pn(i.x,1.85,i.z,"HOLDING","#94a3b8");FM(n.hero),n.round+=1,n.turn="player",n.enemyBusy=!1,n.hero.ap=n.hero.apMax,n.hero.overwatch=!1,Vi(n),Jt()},t)},300)}Yc.addEventListener("click",()=>{ri(),!(!V||V.turn!=="player"||V.enemyBusy)&&(V.selectedSkill==="fire"?Vd():(V.selectedSkill="fire",Vi(V),Jt()))});Co.addEventListener("click",()=>{ri(),!(!V||V.turn!=="player"||V.enemyBusy)&&((V.hero.cooldowns.emp??0)>0||(V.selectedSkill==="emp"?Vd():(V.selectedSkill="emp",Vi(V),Jt(),ze("EMP ready — tap EMP again or tap Scrapper (ignores cover)."))))});$c.addEventListener("click",()=>{if(ri(),!V||V.turn!=="player"||V.enemyBusy||V.hero.ap<=0||V.hero.overwatch)return;const n=V;n.hero.overwatch=!0,n.hero.ap-=1,_t(),mn=.22,bt(re.position.x,re.position.z,3718648,.35,1.6,.42),xt(re.position.x,.9,re.position.z,3718648,7,1.3,1.8,.38),pn(re.position.x,1.9,re.position.z,"OVERWATCH","#38bdf8"),Vi(n),Jt(),n.hero.ap===0&&window.setTimeout(()=>{V===n&&Na()},460)});Kc.addEventListener("click",()=>{if(ri(),!V||V.turn!=="player"||V.enemyBusy||V.hero.ap<=0)return;const n=V,e=ff(F);e&&(n.hero.hp=Math.min(n.hero.maxHp,n.hero.hp+e),n.hero.ap-=1,gn(),ss=.28,Gd=4906624,xi("heal"),bt(re.position.x,re.position.z,4906624,.3,1.7,.48),xt(re.position.x,.5,re.position.z,4906624,12,1.6,-2.5,.58),pn(re.position.x,1.9,re.position.z,`+${e} HP`,"#4ade80"),Vi(n),Jt(),n.hero.ap===0&&window.setTimeout(()=>{V===n&&Na()},460))});xf.addEventListener("click",()=>{ri(),!(!V||V.turn!=="player"||V.enemyBusy)&&(_t(),Na())});function ll(n=gr){gr=n;for(const e of vf)e.classList.toggle("active",e.dataset.tab===n);Ho.classList.add("open"),id()}function lr(){Ho.classList.remove("open")}for(const n of vf)n.addEventListener("click",()=>{ri(),_t(),ll(n.dataset.tab)});YM.addEventListener("click",()=>{_t(),lr()});Ho.addEventListener("click",n=>{n.target===Ho&&lr()});VM.addEventListener("click",()=>{ri(),_t(),ll(gr)});BM.addEventListener("click",()=>{ri(),_t(),ll("quests")});qc.addEventListener("click",()=>{ri(),up(),Pf(),Sh()||_t()});let mo=!1;function id(){Bn.innerHTML="";const n=ii(F);if(gr==="gear"){const o=document.createElement("div");o.className="stat-grid",o.innerHTML=`
      <div class="stat-box"><span>HP</span><strong>${F.player.hp}/${n.maxHp}</strong></div>
      <div class="stat-box"><span>DMG</span><strong>${n.baseDamage}</strong></div>
      <div class="stat-box"><span>RNG</span><strong>${n.range}</strong></div>
      <div class="stat-box"><span>MOV</span><strong>${n.moveRange}</strong></div>
    `,Bn.appendChild(o);const l=document.createElement("div");if(l.className="muted-note",l.textContent=`LV ${F.level} (${F.xp}/${Ql(F.level)} XP) · ${F.money}¤${n.soloBonusActive?" · SOLO +20% HP":""}`,Bn.appendChild(l),Cf()){const u=document.createElement("button");u.className="dlg-btn amber",u.textContent="★ PICK UNLOCKED LEVEL PERK",u.onclick=()=>{lr(),Xf()},Bn.appendChild(u)}const c=document.createElement("div");c.className="item-row",c.innerHTML=`<img class="item-icon" src="./art/icons/med_stim.webp" alt="" /><div class="item-info"><div class="item-name">Med-Stim ×${F.stims}</div><div class="item-desc">Restores +25 HP anytime</div></div>`;const d=document.createElement("button");d.className="dlg-btn accent",d.textContent="USE",d.disabled=F.stims<=0||F.player.hp>=n.maxHp,d.onclick=()=>{const u=ff(F);u&&(gn(),ze(`Used Med-Stim (+${u} HP).`),ln(),id())},c.appendChild(d),Bn.appendChild(c);for(const u of F.ownedItems){const h=Yo[u];if(!h||h.slot==="consumable")continue;const _=F.equippedWeapon===u||F.equippedArmor===u,x=document.createElement("div");x.className=`item-row${_?" equipped":""}`,x.innerHTML=`<img class="item-icon" src="./art/icons/${u}.webp" alt="" /><div class="item-info"><div class="item-name">${h.name}</div><div class="item-desc">${h.desc}</div></div>`;const f=document.createElement("button");f.className=`dlg-btn${_?" amber":""}`,f.textContent=_?"ON":"EQUIP",f.disabled=_,f.onclick=()=>{RM(F,u),_t(),ln(),id()},x.appendChild(f),Bn.appendChild(x)}if(F.perks.length>0){const u=document.createElement("div");u.className="muted-note",u.textContent=`Perks: ${F.perks.map(h=>bs[h].name).join(", ")}`,Bn.appendChild(u)}return}if(gr==="quests"){for(const o of AM(F)){const l=document.createElement("div");l.className=`quest-row${o.done?" done":""}`,l.innerHTML=`<div class="quest-title">${o.done?"✓ ":""}${o.title}</div><div class="quest-detail">${o.detail}</div>`,Bn.appendChild(l)}return}if(gr==="logs"){for(const o of fp){const l=o.id,c=!!F.readLogs?.includes(l),d=document.createElement("div");d.className=`quest-row${c?"":" done"}`,d.innerHTML=`<div class="quest-title">${c?o.title:"UNDISCOVERED LOG"}</div><div class="quest-detail">${c?`${o.location} · Tap to read`:"Inspect notes inside the Sump to unlock"}</div>`,c&&(d.style.cursor="pointer",d.onclick=()=>{lr(),Xo(l)}),Bn.appendChild(d)}return}const e=document.createElement("div");e.className="muted-note",e.textContent=`Auto-saving locally as save_v1 (GS1: compatible with the main game). Rooms discovered: ${qt.size}/${Ir.length}.`,Bn.appendChild(e);const t=document.createElement("textarea");t.className="save-area",t.placeholder="Tap EXPORT to generate a GS1: code, or paste one here to IMPORT.",Bn.appendChild(t);const i=document.createElement("div");i.className="dlg-actions";const s=document.createElement("button");s.className="dlg-btn accent",s.textContent="EXPORT GS1:",s.onclick=()=>{kd(),t.value=pp(F),t.select(),navigator.clipboard?.writeText(t.value).catch(()=>{}),ze("Exported GS1: save code.")};const r=document.createElement("button");r.className="dlg-btn amber",r.textContent="IMPORT GS1:",s.disabled=!1,r.onclick=()=>{const o=mp(t.value);if(!o){ze("Invalid GS1: code.");return}F=o,Ot(F),qt.clear();for(const c of pf(F))c in qe&&qt.add(c);const l=mf(F);for(const c of os)c.sealedPreview||Rs(c.id,l[c.id]||c.initialState,!1);fr=!!F.flags.act1_cutter_hint,pr=F.lootedIds.includes("p3d_bunk_crate"),mr=F.lootedIds.includes("p3d_util_crate");for(const[c,d]of xa.entries())d.open=F.lootedIds.includes(c);V=null,Vo(),Sa(),Jt(),ln(),ze("Imported save_v1 successfully!"),lr()};const a=document.createElement("button");a.className="dlg-btn danger",a.textContent=mo?"CONFIRM RESET":"RESET RUN",a.onclick=()=>{if(!mo){mo=!0,a.textContent="CONFIRM RESET";return}mo=!1,F=gp(),qt.clear(),qt.add("bunk");for(const o of os)Rs(o.id,o.initialState,!1);fr=!1,pr=!1,mr=!1;for(const o of xa.values())o.open=!1;V=null,re.position.set(.05,0,-.05),Dt.target.set(1.05,.95,-.05),dt.position.copy(Dt.target).add(Nd.iso.offset),qo="bunk",Id.textContent="UNIT 0 · BUNKHOUSE",Vo(),Sa(),Jt(),ln(),lr(),ze("Run reset to Unit 0 · Bunkhouse.")},i.append(s,r,a),Bn.appendChild(i)}const Hs=new xe(new Ca(.22,.3,20),new st({color:3718648,transparent:!0,opacity:0,side:an,depthWrite:!1}));Hs.rotation.x=-Math.PI/2;Hs.position.y=.026;Hs.userData.noMerge=!0;Ln.add(Hs);let Ss=0;br(Wi);br(Bs);for(const n of Qo)br(n.curb),br(n.upper);for(const n of Object.values(qe))br(n);Vo();Sa();ed();if(F.lootedIds.includes("p3d_valve_1")){const n=jo.get("valve_1");n&&(n.visible=!1)}let cr=[],la=null,ir=1,Yr=0,$r=0,qo="bunk";function dy(n){let e=n.approaches[0],t=1/0;for(const i of n.approaches){const s=Math.hypot(i.x-re.position.x,i.z-re.position.z);s<t&&(t=s,e=i)}return e}function _h(n){const e=si[n.id],t=Ur.get(n.id);if(n.sealedPreview){t&&(t.rattleT=.34),mn=.14,xt(n.x,1,n.z,16007006,6,1.2,4,.34),_t(),ze(`${n.label} sealed.`);return}if(e==="closed"){Rs(n.id,"open"),mn=.16,bt(n.x,n.z,3718648,.3,1.45,.4),xt(n.x,.9,n.z,9741240,7,1.3,3,.38),_t(),ze(`${n.label} slid open.`);return}if(e==="locked"){t&&(t.rattleT=.34),xt(n.x,1.1,n.z,16498468,6,1.2,4.2,.34);const i=a=>{Rs(n.id,"open"),gn(),xi("emp"),bt(n.x,n.z,3718648,.35,1.85,.48),xt(n.x,1.05,n.z,3718648,12,2,4.5,.5),pn(n.x,1.85,n.z,"UNLOCKED!","#38bdf8"),Je(),ze(a)},s=[];let r="Heavy padlock bars this door.";n.lockHint==="sec_override"?(r="Bureau magnetic lock. Hack the Security Terminal in Security Checkpoint to release it.",F.flags.p3d_sec_hacked&&s.push({label:"USE SECURITY OVERRIDE",accent:"accent",onClick:()=>i(`${n.label} overridden!`)})):n.lockHint==="builder_code"?(r="Old flank hatch bolted from the inside. Check the carved foundation slab in Dry Culvert for the release bolt.",F.readLogs?.includes("log_builder_scratches")&&s.push({label:"TRIP BUILDER BOLT",accent:"accent",onClick:()=>i(`${n.label} unbolted!`)})):n.lockHint==="act1_done"?(r="Waste-Lift service lock engages until the Main Pressure Console in Control Chamber is resolved.",F.flags.act1_console_done&&s.push({label:"RELEASE SERVICE HATCH",accent:"accent",onClick:()=>i(`${n.label} unlocked!`)})):(r="Heavy iron padlock bars this hatch. Talk to Old Valve-Cutter in Pipe Seam for the chalk code (4-1-9).",fr&&s.push({label:"USE CHALK CODE (4-1-9)",accent:"accent",onClick:()=>i(`${n.label} unlocked via chalk code!`)})),s.push({label:"LEAVE LOCKED",onClick:Je}),ls(n.label.toUpperCase(),"obj_lift",r,s)}}function Kr(n,e){const t={x:re.position.x,z:re.position.z},i=EM(t,n,si);if(i.length===0)return Math.hypot(n.x-t.x,n.z-t.z)<.72?(e&&e(),!0):!1;cr=i,la=e??null;const s=i[i.length-1];return Hs.position.set(s.x,.026,s.z),Ss=.9,bt(s.x,s.z,3718648,.24,1.05,.32),!0}const xh=new $m,Kl=new De;let sd={x:0,y:0};Jo.addEventListener("pointerdown",n=>{ri(),sd={x:n.clientX,y:n.clientY}});Jo.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-sd.x,n.clientY-sd.y)>9)return;Kl.x=n.clientX/window.innerWidth*2-1,Kl.y=-(n.clientY/window.innerHeight)*2+1,xh.setFromCamera(Kl,dt);const e=xh.intersectObjects(Pt,!1).filter(s=>_S(s.object));if(e.length===0)return;if(V){if(V.turn!=="player"||V.enemyBusy)return;if(e.find(a=>a.object.userData.kind==="combat_enemy")){Vd();return}const r=e.find(a=>a.object.userData.kind==="combat_tile");if(r&&V.hero.ap>0){const a=r.object.userData.gx,o=r.object.userData.gy;if(V.reachable.has(`${a},${o}`)&&!(a===V.hero.x&&o===V.hero.y)){const l=Dn(V.encounter,a,o);ir=l.x>=re.position.x?1:-1,V.hero.facing={x:Math.sign(a-V.hero.x)||V.hero.facing.x,y:Math.sign(o-V.hero.y)||V.hero.facing.y},V.hero.x=a,V.hero.y=o,V.hero.ap-=1,xt(re.position.x,.12,re.position.z,9741240,5,1,2.2,.34),bt(l.x,l.z,3718648,.28,1.1,.34),Ui={x:l.x,z:l.z},od();const c=V;Vi(c),Jt(),c.hero.ap===0&&window.setTimeout(()=>{V===c&&Na()},520)}}return}const t=e.find(s=>s.object.userData.kind&&s.object.userData.kind!=="floor")??e[0],i=t.object.userData;if(i.kind==="log"){_t();const s=t.point;bt(s.x,s.z,3718648,.25,1.25,.4),xt(s.x,Math.max(.6,s.y),s.z,3718648,8,1.4,2,.42),pn(s.x,Math.max(1.2,s.y+.4),s.z,"LOG SAVED","#38bdf8"),Xo(i.logId);return}if(i.kind==="door"){const s=os.find(o=>o.id===i.doorId);if(si[s.id]==="open"){const o=re.position.x,l=re.position.z,c=[...s.approaches].sort((d,u)=>Math.hypot(u.x-o,u.z-l)-Math.hypot(d.x-o,d.z-l))[0];Kr(c);return}const a=dy(s);if(!Kr(a,()=>_h(s))){const o=s.approaches.find(l=>l!==a);(!o||!Kr(o,()=>_h(s)))&&ze(`Open the door between here and ${s.label} first.`)}return}if(i.kind==="npc"){const s=i.cfg;Je();const r=()=>{_t();const l=Wf.get(s.sprite);l&&(l.talkBounce=1),mn=.14,bt(s.x,s.z,16498468,.32,1.25,.42),s.onTalk&&s.onTalk();const c=s.buttons?s.buttons():[{label:"CLOSE",onClick:Je}];ls(s.speaker,s.portrait,typeof s.line=="function"?s.line():s.line,c)},a=Xc(re.position.x,re.position.z),o=Xc(s.x,s.z);a&&o&&a.id===o.id&&Math.hypot(re.position.x-s.x,re.position.z-s.z)<=2.4?r():Kr({x:s.x,z:s.z+.95},r)||ze(`Open the door to reach ${s.speaker}.`);return}if(i.kind==="crate"){if(t.object.getWorldPosition(Ce),mn=.16,i.id==="bunk"){const s=!F.lootedIds.includes("p3d_bunk_crate");if(pr=s?!0:!pr,ys=.35,s){F.lootedIds.push("p3d_bunk_crate");const r=sa(F,30);Ro(F,"med_stim"),gn(),bt(Ce.x,Ce.z,16498468,.3,1.65,.48),xt(Ce.x,.65,Ce.z,16638023,14,2.2,4.6,.62),pn(Ce.x,1.35,Ce.z,`+${r}¤ · +1 STIM`,"#fde047"),ln(),ze(`Bunkhouse stash looted! (+${r}¤ · +1 Med-Stim)`)}else _t(),xt(Ce.x,.55,Ce.z,9741240,5,1,3,.3),ze(pr?"Bunkhouse stash is empty.":"Bunkhouse stash closed.")}else{const s=!F.lootedIds.includes("p3d_util_crate");if(mr=s?!0:!mr,Es=.35,s){F.lootedIds.push("p3d_util_crate");const r=sa(F,65);Ro(F,"rivet_gun"),gn(),bt(Ce.x,Ce.z,16498468,.3,1.75,.5),xt(Ce.x,.7,Ce.z,16638023,16,2.4,4.5,.66),pn(Ce.x,1.4,Ce.z,`+${r}¤ · RIVET GUN`,"#fde047"),ln(),ze(`Utility Stash! (+${r}¤ · Salvaged Rivet Gun — check GEAR)`)}else _t(),xt(Ce.x,.6,Ce.z,9741240,5,1,3,.3),ze(mr?"Utility Stash is empty.":"Utility Stash closed.")}return}if(i.kind==="extra_crate"){const s=i.crate;t.object.getWorldPosition(Ce),mn=.16;const r=xa.get(s.id),a=!F.lootedIds.includes(s.id);if(r&&(r.open=a?!0:!r.open,r.bump=.35),a){F.lootedIds.push(s.id);const o=sa(F,s.money);let l="";s.itemId&&(Ro(F,s.itemId),l=` · ${s.itemId==="med_stim"?"+1 Med-Stim":Yo[s.itemId]?.name??s.itemId}`),gn(),bt(Ce.x,Ce.z,16498468,.3,1.65,.48),xt(Ce.x,.7,Ce.z,16638023,14,2.2,4.6,.62),pn(Ce.x,1.4,Ce.z,`+${o}¤${l}`,"#fde047"),ln(),ze(`${s.label}! (+${o}¤${l})`)}else _t(),ze(`${s.label} is empty.`);return}if(i.kind==="pickup"){const s=i.pickupId;if(t.object.getWorldPosition(Ce),mn=.15,s==="valve_1"||s==="valve_2"){const r=`p3d_${s}`;if(F.lootedIds.includes(r)){_t(),ze("Valve flange already salvaged.");return}F.lootedIds.push(r),F.flags.act1_valves_found=Number(F.flags.act1_valves_found??0)+1,Ot(F);const a=jo.get(s);a&&s==="valve_1"&&(a.visible=!1),gn(),bt(Ce.x,Ce.z,16096779,.3,1.5,.45),xt(Ce.x,.9,Ce.z,16498468,12,2,4.5,.52),pn(Ce.x,1.45,Ce.z,`VALVE ${F.flags.act1_valves_found}/2`,"#fde047"),ze(`Salvaged Copper Valve (${F.flags.act1_valves_found}/2) — sell to Buck!`);return}if(s==="sec_terminal"){if(F.flags.p3d_sec_hacked){_t(),ze("Security override already active.");return}F.flags.p3d_sec_hacked=!0,Rs("d_sec_lift","open"),jl(),xi("emp"),bt(Ce.x,Ce.z,3718648,.35,1.9,.5),xt(Ce.x,1.2,Ce.z,3718648,14,2.2,4,.52),pn(Ce.x,1.7,Ce.z,"OVERRIDDEN!","#38bdf8"),ze("Pump Bay Trooper weakened (-14 HP) & Lift Back-Stair unlocked (+35 XP)!"),yi(Si(F,35));return}if(s==="carved_wall"){_t(),bt(Ce.x,Ce.z,16498468,.3,1.6,.46),Xo("log_builder_scratches"),ze("Control Flank Hatch release bolt noted!");return}if(s==="bureau_medkit"){if(!F.lootedIds.includes("p3d_bureau_medkit")){F.lootedIds.push("p3d_bureau_medkit"),F.stims+=2;const a=ii(F);F.player.hp=a.maxHp,Ot(F),gn(),xi("heal"),bt(Ce.x,Ce.z,4906624,.3,1.6,.46),xt(Ce.x,.9,Ce.z,4906624,14,1.8,-2,.55),pn(Ce.x,1.6,Ce.z,"+2 STIMS · FULL HP","#4ade80"),ln(),ze("Bureau Medkit! Restored full HP & +2 Med-Stims.")}else _t(),ze("Med cabinet is already emptied.");return}if(s==="pressure_console"){if(!(F.flags.act1_claire==="persuaded"||F.flags.act1_claire==="defeated")){_t(),ze("Confront Inspector Claire first!");return}if(F.flags.act1_console_done){_t(),ze("Sub-Level 0 stabilized — ride Lift F14 north of Pump Bay!");return}ls("MAIN PRESSURE CONSOLE","obj_console","The master brass bypass pin sits live in the console. Reroute overflow pressure safely back down the drainage shaft, or blow the manifold to buy Floor 0 time?",[{label:"STABILIZE & UNLOCK LIFT F14 (+90 XP)",accent:"accent",onClick:()=>{F.flags.act1_console_done=!0,F.flags.act1_choice="stabilize",Rs("d_lift_pump","open"),gn(),xi("gold"),bt(Ce.x,Ce.z,16498468,.4,2.2,.58),xt(Ce.x,1.4,Ce.z,16638023,16,2.4,4,.65),Je(),ze("Console green! Lift Service Hatch unlocked (+90 XP)."),yi(Si(F,90))}},{label:"BACKPRESSURE SURGE (+90 XP)",accent:"danger",onClick:()=>{F.flags.act1_console_done=!0,F.flags.act1_choice="backpressure",Rs("d_lift_pump","open"),jl(),xi("hit"),bt(Ce.x,Ce.z,16007006,.4,2.3,.58),Je(),ze("Manifold slammed back! Lift F14 open (+90 XP)."),yi(Si(F,90))}},{label:"NOT YET",onClick:Je}]);return}if(s==="lift_f14"){F.flags.act1_console_done?qf():(_t(),ze("Lift F14 locked — resolve the Main Pressure Console east of Pump Bay."));return}}if(i.kind==="inspect"){_t(),bt(t.point.x,t.point.z,16498468,.22,.9,.3),ze(i.text);return}if(i.kind==="floor"){Je();const s=t.point;Kr({x:s.x,z:s.z})||ze("Path blocked — tap a closed door directly to open it.")}});window.addEventListener("resize",()=>{Lt.setSize(window.innerWidth,window.innerHeight),Mf()});const uy=new N(0,1,0),go=new N,Zl=new N,hy=qS.material,fy=Hs.material;let rd=performance.now(),sr=0,Zr=0,_o=0,vh=0,xo=0,Jl=0,Mh=0,ad=document.hidden;document.addEventListener("visibilitychange",()=>{ad=document.hidden,ad||(rd=performance.now(),sr=0)});Object.defineProperty(window,"__GS_PERF__",{configurable:!0,get:()=>({calls:Lt.info.render.calls,triangles:Lt.info.render.triangles,geometries:Lt.info.memory.geometries,textures:Lt.info.memory.textures,programs:Lt.info.programs?.length??0,dpr:ra[ar],shadowUpdates:Zc})});function jf(n){if(requestAnimationFrame(jf),ad)return;const e=(n-rd)/1e3,t=Math.min(.05,Math.max(.001,e));rd=n;let i=!1;if(es){i=!0;const f=1-Math.exp(-t*7);dt.position.lerp(es.pos,f),Dt.target.lerp(es.target,f),dt.zoom+=(es.zoom-dt.zoom)*f,dt.updateProjectionMatrix(),dt.position.distanceTo(es.pos)<.05&&(es=null)}if(cr.length>0){i=!0;const f=cr[0],m=f.x-re.position.x,p=f.z-re.position.z,S=Math.hypot(m,p),A=2.95;if(S<=A*t+.04){const T=f.x-re.position.x,y=f.z-re.position.z;if(re.position.x=f.x,re.position.z=f.z,Dt.target.x+=T,Dt.target.z+=y,dt.position.x+=T,dt.position.z+=y,cr.shift(),cr.length===0&&la){const g=la;la=null,g()}}else{const T=m/S*A*t,y=p/S*A*t;re.position.x+=T,re.position.z+=y,Dt.target.x+=T,Dt.target.z+=y,dt.position.x+=T,dt.position.z+=y,Yr+=t,ho-=t,ho<=0&&(od(),ho=.28),dt.getWorldDirection(go),Zl.crossVectors(go,uy).normalize();const g=m*Zl.x+p*Zl.z;Math.abs(g)>.02&&(ir=g>=0?1:-1)}const E=Xc(re.position.x,re.position.z);E&&(Jc(E.id),E.id!==qo&&(qo=E.id,Id.textContent=E.title,Sa()));for(const T of os)if(si[T.id]==="open"&&T.rooms.some(y=>qt.has(y))&&Math.hypot(re.position.x-T.x,re.position.z-T.z)<1.15)for(const y of T.rooms)Jc(y)}else Yr=0,ho=0;if(Dt.update(),Ui){const f=Ui.x-re.position.x,m=Ui.z-re.position.z,p=Math.hypot(f,m),S=4.6;p<=S*t+.03?(re.position.x=Ui.x,re.position.z=Ui.z,xt(re.position.x,.1,re.position.z,9741240,4,.85,2,.28),Ui=null,ea=0):(re.position.x+=f/p*S*t,re.position.z+=m/p*S*t,ea+=t),i=!0}if(fi){const f=fi.x-Zt.x,m=fi.z-Zt.z,p=Math.hypot(f,m),S=4.4;p<=S*t+.03?(Zt.x=fi.x,Zt.z=fi.z,xt(Zt.x,.1,Zt.z,9741240,4,.85,2,.28),fi=null,ta=0):(Zt.x+=f/p*S*t,Zt.z+=m/p*S*t,ta+=t),i=!0}dt.getWorldDirection(go);for(const f of Qo){const m=f.shouldCut(go,re.position.x,re.position.z)?1:0,p=f.curCut,S=f.upper.visible;f.curCut+=(m-f.curCut)*(1-Math.exp(-t*11)),f.upper.scale.y=Math.max(.001,1-f.curCut),f.upper.position.y=f.curCut*ui,f.upper.visible=f.allowed&&f.curCut<.96,f.allowed&&(Math.abs(f.curCut-p)>.008||f.upper.visible!==S)&&(i=!0,Di=!0)}for(const f of Ur.values()){const m=si[f.spec.id]==="open"?1:0,p=f.slideProgress;f.slideProgress+=(m-f.slideProgress)*(1-Math.exp(-t*7.5)),Math.abs(f.slideProgress-p)>.004&&(i=!0,Di=!0);let S=0;f.rattleT>0&&(f.rattleT=Math.max(0,f.rattleT-t),S=Math.sin(f.rattleT*52)*.065*(f.rattleT/.34),i=!0),f.slideGroup&&(f.spec.id==="d_pipe_util"?f.slideGroup.position.z=f.spec.z-f.slideProgress*1.19+S:f.spec.axis==="z"?f.slideGroup.position.z=f.spec.z+f.slideProgress*(f.spec.width+.08)+S:f.slideGroup.position.x=f.spec.x+f.slideProgress*(f.spec.width+.08)+S)}const s=ns.rotation.z,r=is.rotation.x;ys=Math.max(0,ys-t),Es=Math.max(0,Es-t);const a=ys>0?Math.sin(ys/.35*Math.PI)*.22:0,o=Es>0?Math.sin(Es/.35*Math.PI)*.22:0;ns.rotation.z+=((pr?Math.PI*.56+a:a*.4)-ns.rotation.z)*(1-Math.exp(-t*9)),is.rotation.x+=((mr?-Math.PI*.56-o:-o*.4)-is.rotation.x)*(1-Math.exp(-t*9)),(Math.abs(ns.rotation.z-s)>.008||Math.abs(is.rotation.x-r)>.008||ys>0||Es>0)&&(i=!0,Di=!0);for(const f of xa.values()){f.bump=Math.max(0,f.bump-t);const m=f.bump>0?Math.sin(f.bump/.35*Math.PI)*.25:0,p=f.open?-.95-m:-m*.35,S=f.lid.rotation.x;f.lid.rotation.x+=(p-f.lid.rotation.x)*(1-Math.exp(-t*9)),f.lid.position.y=f.lid.userData.baseY??f.lid.position.y,(Math.abs(f.lid.rotation.x-S)>.008||f.bump>0)&&(i=!0)}Math.hypot(re.position.x-Xl.x,re.position.z-Xl.y)>1.8&&(Xl.set(re.position.x,re.position.z),xn.target.position.set(re.position.x,0,re.position.z),xn.position.set(re.position.x+Lo.x,Lo.y,re.position.z+Lo.z),Di=!0);const l=1-Math.exp(-t*5.5);for(const f of Ma)Math.abs(f.light.intensity-f.targetIntensity)>.08&&(i=!0);if(!(i||Ss>0||n<Ud||Di||ly())&&sr>0&&n-sr<32)return;const d=sr>0?n-sr:e*1e3;sr=n,pi>.002?(pi*=Math.exp(-t*18),Ln.position.set((Math.random()-.5)*pi*2,0,(Math.random()-.5)*pi*2)):(Ln.position.x!==0||Ln.position.z!==0)&&(pi=0,Ln.position.set(0,0,0)),mn>0&&(mn=Math.max(0,mn-t));const u=mn>0?Math.sin(mn/.22*Math.PI)*.16:0;Ar*=Math.exp(-t*14),Rr*=Math.exp(-t*14),Ps*=Math.exp(-t*14),Ls*=Math.exp(-t*14),ss>0&&(ss=Math.max(0,ss-t),oa.color.setHex(ss>0?Gd:16777215)),Ts>0&&(Ts=Math.max(0,Ts-t),Tr.color.setHex(Ts>0?Zf:16777215)),Mn.quaternion.copy(dt.quaternion),Mn.position.x=Ar,Mn.position.z=Rr;const h=Yr>0||ea>0,_=Yr>0?Yr:ea;if(ol)Mn.scale.set(ir*aa,.72,1),Mn.rotation.z+=ir*Math.PI*.36,Mn.position.y=_r*.25;else if(h){const f=Math.floor(_*7.5)%4;oa.map=f===0?KS:f===2?ZS:Qc;const m=f===0?Hf:f===2?Gf:aa;Mn.scale.set(ir*m,1,1),Mn.position.y=_r/2+Math.abs(Math.sin(_*11))*.08+u}else{oa.map=Qc;const f=mn>0?.08*Math.sin(mn/.22*Math.PI):0;Mn.scale.set(ir*aa*(1-f*.4),1+f,1),Mn.position.y=_r/2+Math.sin(n*.0028)*.022+u}for(const f of al){if(!qt.has(f.room))continue;f.mesh.quaternion.copy(dt.quaternion);let m=0,p=0;if(f.talkBounce>0){f.talkBounce=Math.max(0,f.talkBounce-t*2.4);const S=Math.sin(f.talkBounce*Math.PI);m=S*.14,p=S*.09}f.mesh.scale.set(f.aspect*(1-p*.55),1+p,1),f.mesh.position.y=f.h/2+Math.sin(n*.0024+f.phase)*.018+m}if(V){if(Hd.opacity=.2+Math.sin(n*.0055)*.08,$f.opacity=.34+Math.sin(n*.007)*.1,_i.visible){_i.position.set(re.position.x,.032,re.position.z);const f=.96+Math.sin(n*.0075)*.11;_i.scale.setScalar(f),_i.material.opacity=.58+Math.sin(n*.0075)*.24}if(V.enemy.hp>0||Rn>0){Cn.quaternion.copy(dt.quaternion);let f=Math.sin(n*.0029+1.2)*.018;if(ta>0&&(f+=Math.abs(Math.sin(ta*12))*.09),Rn>0){Rn=Math.min(1,Rn+t*2.1),Cn.position.set(Zt.x+Ps,.81*(1-Rn*.55),Zt.z+Ls),Cn.rotation.z+=Rn*Math.PI*.42;const m=Math.max(.15,1-Rn*.35);Cn.scale.set(td*ya*m,m,1),Tr.color.setHex(Rn<.22?16777215:16007006)}else Cn.position.set(Zt.x+Ps,.81+f,Zt.z+Ls),Cn.scale.set(td*ya,1,1);if(V.enemy.hp>0){const m=Kf(Zt.x,1.85,Zt.z);m.ok?(fn.style.display="block",fn.style.left=`${m.x}px`,fn.style.top=`${m.y}px`):fn.style.display="none"}else fn.style.display="none"}}else fn.style.display!=="none"&&(fn.style.display="none");for(const f of ba)if(!(f.life<=0)){if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1;continue}f.vy-=f.gravity*t,f.mesh.position.x+=f.vx*t,f.mesh.position.y+=f.vy*t,f.mesh.position.z+=f.vz*t,f.mesh.position.y<.05&&f.vy<0&&(f.mesh.position.y=.05,f.vy*=-.35,f.vx*=.7,f.vz*=.7),f.mesh.rotation.x+=t*7,f.mesh.rotation.y+=t*9,f.mat.opacity=f.life/f.maxLife}for(const f of wa){if(f.life<=0)continue;if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1;continue}const m=1-f.life/f.maxLife,p=1-(1-m)*(1-m);f.mesh.scale.setScalar(f.startScale+(f.endScale-f.startScale)*p),f.mat.opacity=(1-m)*.85}for(const f of Ta){if(f.life<=0)continue;if(f.life=Math.max(0,f.life-t),f.life<=0){f.mesh.visible=!1,f.flash.visible=!1;continue}const m=f.life/f.maxLife;f.mat.opacity=m,f.flashMat.opacity=m,f.flash.scale.setScalar(.6+m*.8)}for(const f of kf){if(!qt.has(f.room))continue;const m=(n*.001*f.speed+f.phase)%1;f.mesh.position.set(f.ox+Math.sin(n*.0018+f.phase*6)*.14,f.oy+m*f.rise,f.oz+Math.cos(n*.0015+f.phase*5)*.1),f.mesh.quaternion.copy(dt.quaternion);const p=.65+m*1.45;f.mesh.scale.set(p,p,1),f.mat.opacity=Math.sin(m*Math.PI)*.28}$r=($r+t*.42)%1,va.position.y=2.58-$r*$r*2.34,va.visible=$r<.96;const x=Math.sin(n*.011)*.04+Math.sin(n*.027)*.025;hy.opacity=.34+x;for(const f of Ma){const m=f.assignedRoom==="bunk"||f.assignedRoom==="granny"?Math.sin(n*.0036)*.22:0;f.light.intensity+=(f.targetIntensity+m-f.light.intensity)*l}if(Wi.rotation.z=Math.sin(n*.0014)*.045,Wi.rotation.x=Math.cos(n*.0011)*.025,Ss>0){Ss=Math.max(0,Ss-t*1.4),fy.opacity=Ss;const f=1+(1-Ss)*.65;Hs.scale.set(f,f,1)}if(Di&&(Lt.shadowMap.needsUpdate=!0,Zc+=1,Di=!1),Lt.render(Xi,dt),Zr+=Math.min(.5,d/1e3),_o+=1,Zr>=.5){const f=_o/Zr;lh.textContent=`${Math.round(f)} FPS`,lh.dataset.perf=JSON.stringify({calls:Lt.info.render.calls,triangles:Lt.info.render.triangles,geometries:Lt.info.memory.geometries,textures:Lt.info.memory.textures,programs:Lt.info.programs?.length??0,dpr:ra[ar],shadowUpdates:Zc,visited:qt.size,avgMs:Math.round(Zr/_o*1e3)}),Zr=0,_o=0}vh+=1,vh>15&&d<250&&ar<ra.length-1&&(xo+=d,Jl+=1,xo>=2e3&&n-Mh>2500&&(xo/Jl>36&&(ar+=1,Lt.setPixelRatio(ra[ar]),Mh=n),xo=0,Jl=0))}requestAnimationFrame(jf);
