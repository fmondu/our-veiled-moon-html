(()=>{var V0=0,gl=1,H0=2;var Cs=1,G0=2,Ur=3,Ai=0,Ie=1,ln=2,Ji=0,Ei=1,Fr=2,_l=3,xl=4,Rs=5;var Zi=100,W0=101,X0=102,q0=103,Y0=104,J0=200,wo=201,Z0=202,$0=203,vl=204,Ps=205,K0=206,Q0=207,j0=208,th=209,eh=210,nh=211,ih=212,rh=213,sh=214,Va=0,Ha=1,Ga=2,Sr=3,Wa=4,Xa=5,qa=6,Ya=7,yl=0,ah=1,oh=2,kn=0,Ml=1,Sl=2,wl=3,bl=4,Al=5,El=6,Tl=7;var Cl=300,ni=301,Ti=302,Is=303,Ls=304,Gi=1e3,In=1001,Ja=1002,le=1003,bo=1004;var Rl=1005;var Pe=1006,ch=1007;var ii=1008;var je=1009,Pl=1010,Il=1011,kr=1012,Ao=1013,Mn=1014,un=1015,Sn=1016,Eo=1017,To=1018,$i=1020,Ll=35902,Dl=35899,Nl=1021,Ul=1022,wn=1023,Nn=1026,On=1027,Fl=1028,Co=1029,Ci=1030,Ro=1031;var Po=1033,Ds=33776,Ns=33777,Us=33778,Fs=33779,Io=35840,Lo=35841,Do=35842,No=35843,Uo=36196,Fo=37492,ko=37496,Oo=37488,Bo=37489,ks=37490,zo=37491,Vo=37808,Ho=37809,Go=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,Jo=37815,Zo=37816,$o=37817,Ko=37818,Qo=37819,jo=37820,tc=37821,ec=36492,nc=36494,ic=36495,rc=36283,sc=36284,Os=36285,ac=36286;var cs=2300,Za=2301,Oa=2302,ll=2303,ul=2400,hl=2401,dl=2402;var lh=3200;var kl=0,uh=1,hn="",Le="srgb",ls="srgb-linear",us="linear",ne="srgb";var Ba=7680;var hh=519,dh=512,fh=513,ph=514,Ol=515,mh=516,gh=517,Bl=518,zl=519,Vl=35044;var Hl="300 es",cn=2e3,hs=2001;function Lf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Df.Float16Array=Float16Array);function Nf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _h(){let i=wr("canvas");return i.style.display="block",i}var c0={},br=null;function ds(...i){let t="THREE."+i.shift();br?br("log",t,...i):console.log(t,...i)}function xh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=xh(i);let t="THREE."+i.shift();if(br)br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=xh(i);let t="THREE."+i.shift();if(br)br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ln(...i){let t=i.join(" ");t in c0||(c0[t]=!0,Ut(...i))}function vh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var yh={[Va]:Va,[Ga]:qa,[Wa]:Wa,[Sr]:Xa,[Ha]:Ha,[qa]:Ga,[Ya]:Ya,[Xa]:Sr},Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],l0=1234567,as=Math.PI/180,Ar=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Gl(i,t){return(i%t+t)%t}function Uf(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Ff(i,t,e){return i!==t?(e-i)/(t-i):0}function os(i,t,e){return(1-e)*i+e*t}function kf(i,t,e,n){return os(i,t,1-Math.exp(-e*n))}function Of(i,t=1){return t-Math.abs(Gl(i,t*2)-t)}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hf(i,t){return i+Math.random()*(t-i)}function Gf(i){return i*(.5-Math.random())}function Wf(i){i!==void 0&&(l0=i);let t=l0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xf(i){return i*as}function qf(i){return i*Ar}function Yf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Bs(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zf(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),u=a((t+n)/2),d=s((t-n)/2),f=a((t-n)/2),g=s((n-t)/2),_=a((n-t)/2);switch(r){case"XYX":i.set(o*u,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*_,c*g,o*l);break;case"YXY":i.set(c*g,o*u,c*_,o*l);break;case"ZYZ":i.set(c*_,c*g,o*u,o*l);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pi={DEG2RAD:as,RAD2DEG:Ar,generateUUID:Ri,clamp:$t,euclideanModulo:Gl,mapLinear:Uf,inverseLerp:Ff,lerp:os,damp:kf,pingpong:Of,smoothstep:Bf,smootherstep:zf,randInt:Vf,randFloat:Hf,randFloatSpread:Gf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:Yf,ceilPowerOfTwo:Jf,floorPowerOfTwo:Bs,setQuaternionFromProperEuler:Zf,normalize:Xl,denormalize:Wl},$l=class $l{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$l.prototype.isVector2=!0;var zt=$l,qe=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],f=s[a+0],g=s[a+1],_=s[a+2],M=s[a+3];if(d!==M||c!==f||l!==g||u!==_){let p=c*f+l*g+u*_+d*M;p<0&&(f=-f,g=-g,_=-_,M=-M,p=-p);let m=1-o;if(p<.9995){let w=Math.acos(p),I=Math.sin(w);m=Math.sin(m*w)/I,o=Math.sin(o*w)/I,c=c*m+f*o,l=l*m+g*o,u=u*m+_*o,d=d*m+M*o}else{c=c*m+f*o,l=l*m+g*o,u=u*m+_*o,d=d*m+M*o;let w=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=w,l*=w,u*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[a],f=s[a+1],g=s[a+2],_=s[a+3];return t[e]=o*_+u*d+c*g-l*f,t[e+1]=c*_+u*f+l*d-o*g,t[e+2]=l*_+u*g+o*f-c*d,t[e+3]=u*_-o*d-c*f-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),d=o(s/2),f=c(n/2),g=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=f*u*d+l*g*_,this._y=l*g*d-f*u*_,this._z=l*u*_+f*g*d,this._w=l*u*d-f*g*_;break;case"YXZ":this._x=f*u*d+l*g*_,this._y=l*g*d-f*u*_,this._z=l*u*_-f*g*d,this._w=l*u*d+f*g*_;break;case"ZXY":this._x=f*u*d-l*g*_,this._y=l*g*d+f*u*_,this._z=l*u*_+f*g*d,this._w=l*u*d-f*g*_;break;case"ZYX":this._x=f*u*d-l*g*_,this._y=l*g*d+f*u*_,this._z=l*u*_-f*g*d,this._w=l*u*d+f*g*_;break;case"YZX":this._x=f*u*d+l*g*_,this._y=l*g*d+f*u*_,this._z=l*u*_-f*g*d,this._w=l*u*d-f*g*_;break;case"XZY":this._x=f*u*d-l*g*_,this._y=l*g*d-f*u*_,this._z=l*u*_+f*g*d,this._w=l*u*d+f*g*_;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-l)*g,this._z=(a-r)*g}else if(n>o&&n>d){let g=2*Math.sqrt(1+n-o-d);this._w=(u-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+l)/g}else if(o>d){let g=2*Math.sqrt(1+o-n-d);this._w=(s-l)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+d-n-o);this._w=(a-r)/g,this._x=(s+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kl=class Kl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(u0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(u0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*n),u=2*(o*e-s*r),d=2*(s*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kl.prototype.isVector3=!0;var O=Kl,zc=new O,u0=new qe,Ql=class Ql{constructor(t,e,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l)}set(t,e,n,r,s,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],g=n[5],_=n[8],M=r[0],p=r[3],m=r[6],w=r[1],I=r[4],E=r[7],A=r[2],S=r[5],h=r[8];return s[0]=a*M+o*w+c*A,s[3]=a*p+o*I+c*S,s[6]=a*m+o*E+c*h,s[1]=l*M+u*w+d*A,s[4]=l*p+u*I+d*S,s[7]=l*m+u*E+d*h,s[2]=f*M+g*w+_*A,s[5]=f*p+g*I+_*S,s[8]=f*m+g*E+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,f=o*c-u*s,g=l*s-a*c,_=e*d+n*f+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=d*M,t[1]=(r*l-u*n)*M,t[2]=(o*n-r*a)*M,t[3]=f*M,t[4]=(u*e-r*c)*M,t[5]=(r*s-o*e)*M,t[6]=g*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*s)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ql.prototype.isMatrix3=!0;var Ht=Ql,Vc=new Ht,h0=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),d0=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ne&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hn?us:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:us,toXYZ:h0,fromXYZ:d0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:h0,fromXYZ:d0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var Qt=$f();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,$a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ir===void 0&&(ir=wr("canvas")),ir.width=t.width,ir.height=t.height;let r=ir.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kf=0,Wi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Hc(r[a].image)):s.push(Hc(r[a]))}else s=Hc(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Qf=0,Gc=new O,Ee=class i extends Un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,r=In,s=Pe,a=ii,o=wn,c=je,l=i.DEFAULT_ANISOTROPY,u=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ri(),this.name="",this.source=new Wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=Cl;Ee.DEFAULT_ANISOTROPY=1;var jl=class jl{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],g=c[5],_=c[9],M=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(_+p)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(l+1)/2,E=(g+1)/2,A=(m+1)/2,S=(u+f)/4,h=(d+M)/4,y=(_+p)/4;return I>E&&I>A?I<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(I),r=S/n,s=h/n):E>A?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=S/r,s=y/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=h/s,r=y/s),this.set(n,r,s,e),this}let w=Math.sqrt((p-_)*(p-_)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(p-_)/w,this.y=(d-M)/w,this.z=(f-u)/w,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jl.prototype.isVector4=!0;var ue=jl,Ka=class extends Un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Ee({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Wi(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends Ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fs=class extends Ee{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=le,this.minFilter=le,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Ee{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=le,this.minFilter=le,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var So=class So{constructor(t,e,n,r,s,a,o,c,l,u,d,f,g,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l,u,d,f,g,_,M,p)}set(t,e,n,r,s,a,o,c,l,u,d,f,g,_,M,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=g,m[7]=_,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/rr.setFromMatrixColumn(t,0).length(),s=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*u,g=a*d,_=o*u,M=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=g+_*l,e[5]=f-M*l,e[9]=-o*c,e[2]=M-f*l,e[6]=_+g*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,g=c*d,_=l*u,M=l*d;e[0]=f+M*o,e[4]=_*o-g,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=g*o-_,e[6]=M+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,g=c*d,_=l*u,M=l*d;e[0]=f-M*o,e[4]=-a*d,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*u,e[9]=M-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,g=a*d,_=o*u,M=o*d;e[0]=c*u,e[4]=_*l-g,e[8]=f*l+M,e[1]=c*d,e[5]=M*l+f,e[9]=g*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,g=a*l,_=o*c,M=o*l;e[0]=c*u,e[4]=M-f*d,e[8]=_*d+g,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=g*d+_,e[10]=f-M*d}else if(t.order==="XZY"){let f=a*c,g=a*l,_=o*c,M=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+M,e[5]=a*u,e[9]=g*d-_,e[2]=_*d-g,e[6]=o*u,e[10]=M*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jf,t,tp)}lookAt(t,e,n){let r=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),mi.crossVectors(n,Je),mi.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),mi.crossVectors(n,Je)),mi.normalize(),aa.crossVectors(Je,mi),r[0]=mi.x,r[4]=aa.x,r[8]=Je.x,r[1]=mi.y,r[5]=aa.y,r[9]=Je.y,r[2]=mi.z,r[6]=aa.z,r[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],g=n[13],_=n[2],M=n[6],p=n[10],m=n[14],w=n[3],I=n[7],E=n[11],A=n[15],S=r[0],h=r[4],y=r[8],D=r[12],R=r[1],F=r[5],C=r[9],T=r[13],U=r[2],z=r[6],P=r[10],B=r[14],J=r[3],q=r[7],Z=r[11],ct=r[15];return s[0]=a*S+o*R+c*U+l*J,s[4]=a*h+o*F+c*z+l*q,s[8]=a*y+o*C+c*P+l*Z,s[12]=a*D+o*T+c*B+l*ct,s[1]=u*S+d*R+f*U+g*J,s[5]=u*h+d*F+f*z+g*q,s[9]=u*y+d*C+f*P+g*Z,s[13]=u*D+d*T+f*B+g*ct,s[2]=_*S+M*R+p*U+m*J,s[6]=_*h+M*F+p*z+m*q,s[10]=_*y+M*C+p*P+m*Z,s[14]=_*D+M*T+p*B+m*ct,s[3]=w*S+I*R+E*U+A*J,s[7]=w*h+I*F+E*z+A*q,s[11]=w*y+I*C+E*P+A*Z,s[15]=w*D+I*T+E*B+A*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],g=t[14],_=t[3],M=t[7],p=t[11],m=t[15],w=c*g-l*f,I=o*g-l*d,E=o*f-c*d,A=a*g-l*u,S=a*f-c*u,h=a*d-o*u;return e*(M*w-p*I+m*E)-n*(_*w-p*A+m*S)+r*(_*I-M*A+m*h)-s*(_*E-M*S+p*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(s*u-o*c)+r*(s*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],g=t[11],_=t[12],M=t[13],p=t[14],m=t[15],w=e*o-n*a,I=e*c-r*a,E=e*l-s*a,A=n*c-r*o,S=n*l-s*o,h=r*l-s*c,y=u*M-d*_,D=u*p-f*_,R=u*m-g*_,F=d*p-f*M,C=d*m-g*M,T=f*m-g*p,U=w*T-I*C+E*F+A*R-S*D+h*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(o*T-c*C+l*F)*z,t[1]=(r*C-n*T-s*F)*z,t[2]=(M*h-p*S+m*A)*z,t[3]=(f*S-d*h-g*A)*z,t[4]=(c*R-a*T-l*D)*z,t[5]=(e*T-r*R+s*D)*z,t[6]=(p*E-_*h-m*I)*z,t[7]=(u*h-f*E+g*I)*z,t[8]=(a*C-o*R+l*y)*z,t[9]=(n*R-e*C-s*y)*z,t[10]=(_*S-M*E+m*w)*z,t[11]=(d*E-u*S-g*w)*z,t[12]=(o*D-a*F-c*y)*z,t[13]=(e*F-n*D+r*y)*z,t[14]=(M*I-_*A-p*w)*z,t[15]=(u*A-d*I+f*w)*z,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,d=o+o,f=s*l,g=s*u,_=s*d,M=a*u,p=a*d,m=o*d,w=c*l,I=c*u,E=c*d,A=n.x,S=n.y,h=n.z;return r[0]=(1-(M+m))*A,r[1]=(g+E)*A,r[2]=(_-I)*A,r[3]=0,r[4]=(g-E)*S,r[5]=(1-(f+m))*S,r[6]=(p+w)*S,r[7]=0,r[8]=(_+I)*h,r[9]=(p-w)*h,r[10]=(1-(f+M))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=rr.set(r[0],r[1],r[2]).length(),o=rr.set(r[4],r[5],r[6]).length(),c=rr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),gn.copy(this);let l=1/a,u=1/o,d=1/c;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,e.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,r,s,a,o=cn,c=!1){let l=this.elements,u=2*s/(e-t),d=2*s/(n-r),f=(e+t)/(e-t),g=(n+r)/(n-r),_,M;if(c)_=s/(a-s),M=a*s/(a-s);else if(o===cn)_=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===hs)_=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=cn,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-r),f=-(e+t)/(e-t),g=-(n+r)/(n-r),_,M;if(c)_=1/(a-s),M=a/(a-s);else if(o===cn)_=-2/(a-s),M=-(a+s)/(a-s);else if(o===hs)_=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};So.prototype.isMatrix4=!0;var ie=So,rr=new O,gn=new ie,jf=new O(0,0,0),tp=new O(1,1,1),mi=new O,aa=new O,Je=new O,f0=new ie,p0=new qe,vi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return f0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(f0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return p0.setFromEuler(this),this.setFromQuaternion(p0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ep=0,m0=new O,sr=new qe,Yn=new ie,oa=new O,Qr=new O,np=new O,ip=new qe,g0=new O(1,0,0),_0=new O(0,1,0),x0=new O(0,0,1),v0={type:"added"},rp={type:"removed"},ar={type:"childadded",child:null},Wc={type:"childremoved",child:null},Xc=!0,qc=!0,Ke=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new vi,n=new qe,r=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ht}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Xc,this.matrixWorldAutoUpdate=qc,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(g0,t)}rotateY(t){return this.rotateOnAxis(_0,t)}rotateZ(t){return this.rotateOnAxis(x0,t)}translateOnAxis(t,e){return m0.copy(t).applyQuaternion(this.quaternion),this.position.add(m0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(g0,t)}translateY(t){return this.translateOnAxis(_0,t)}translateZ(t){return this.translateOnAxis(x0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Qr,oa,this.up):Yn.lookAt(oa,Qr,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),sr.setFromRotationMatrix(Yn),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(v0),ar.child=t,this.dispatchEvent(ar),ar.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Wc.child=t,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(v0),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc=t}};Ke.DEFAULT_UP=new O(0,1,0);var Dn=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),m=this._getHandJoint(l,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),g=.02,_=.005;l.inputState.pinching&&f>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function Yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Qt.workingColorSpace){if(t=Gl(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Yc(a,s,t+1/3),this.g=Yc(a,s,t),this.b=Yc(a,s,t-1/3)}return Qt.colorSpaceToWorking(this,r),this}setStyle(t,e=Le){function n(s){s!==void 0&&parseFloat(s)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Qt.workingToColorSpace(ke.copy(this),t),Math.round($t(ke.r*255,0,255))*65536+Math.round($t(ke.g*255,0,255))*256+Math.round($t(ke.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(ke.copy(this),e);let n=ke.r,r=ke.g,s=ke.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Le){Qt.workingToColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,r=ke.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(Oi),_n.s===0&&(_n.h=Oi.h),Oi.s===0&&(Oi.h=_n.h);let n=os(_n.h,Oi.h,e),r=os(_n.s,Oi.s,e),s=os(_n.l,Oi.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Jt;Jt.NAMES=Mh;var Xi=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new O,Jn=new O,Jc=new O,Zn=new O,or=new O,cr=new O,y0=new O,Zc=new O,$c=new O,Kc=new O,Qc=new ue,jc=new ue,tl=new ue,Tr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),xn.subVectors(t,e),r.cross(xn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){xn.subVectors(r,e),Jn.subVectors(n,e),Jc.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Jn),c=xn.dot(Jc),l=Jn.dot(Jn),u=Jn.dot(Jc),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,g=(l*c-o*u)*f,_=(a*u-o*c)*f;return s.set(1-g-_,_,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,r,s,a,o,c){return this.getBarycoord(t,e,n,r,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Zn.x),c.addScaledVector(a,Zn.y),c.addScaledVector(o,Zn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return Qc.setScalar(0),jc.setScalar(0),tl.setScalar(0),Qc.fromBufferAttribute(t,e),jc.fromBufferAttribute(t,n),tl.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Qc,s.x),a.addScaledVector(jc,s.y),a.addScaledVector(tl,s.z),a}static isFrontFacing(t,e,n,r){return xn.subVectors(n,e),Jn.subVectors(t,e),xn.cross(Jn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),xn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;or.subVectors(r,n),cr.subVectors(s,n),Zc.subVectors(t,n);let c=or.dot(Zc),l=cr.dot(Zc);if(c<=0&&l<=0)return e.copy(n);$c.subVectors(t,r);let u=or.dot($c),d=cr.dot($c);if(u>=0&&d<=u)return e.copy(r);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(or,a);Kc.subVectors(t,s);let g=or.dot(Kc),_=cr.dot(Kc);if(_>=0&&g<=_)return e.copy(s);let M=g*l-c*_;if(M<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(cr,o);let p=u*_-g*d;if(p<=0&&d-u>=0&&g-_>=0)return y0.subVectors(s,r),o=(d-u)/(d-u+(g-_)),e.copy(r).addScaledVector(y0,o);let m=1/(p+M+f);return a=M*m,o=f*m,e.copy(n).addScaledVector(or,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(s,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(jr),la.subVectors(this.max,jr),lr.subVectors(t.a,jr),ur.subVectors(t.b,jr),hr.subVectors(t.c,jr),!el(ap,lr,ur,hr,la)))return!1;gi.subVectors(ur,lr),_i.subVectors(hr,ur),Bi.subVectors(lr,hr);let e=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-Bi.z,Bi.y,gi.z,0,-gi.x,_i.z,0,-_i.x,Bi.z,0,-Bi.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-Bi.y,Bi.x,0];return el(e,lr,ur,hr,la)?(ua.crossVectors(gi,_i),e=[ua.x,ua.y,ua.z],el(e,lr,ur,hr,la)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new O,new O,new O,new O,new O,new O,new O,new O],vn=new O,ca=new yi,lr=new O,ur=new O,hr=new O,gi=new O,_i=new O,Bi=new O,jr=new O,la=new O,ua=new O,zi=new O,ap=[1,0,0,0,1,0,0,0,1];function el(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){zi.fromArray(i,s);let o=r.x*Math.abs(zi.x)+r.y*Math.abs(zi.y)+r.z*Math.abs(zi.z),c=t.dot(zi),l=e.dot(zi),u=n.dot(zi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Se=new O,ha=new zt,op=0,Be=class extends Un{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vl,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wl(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xl(t,this.array)}};var ms=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gs=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},cp=new yi,ts=new O,nl=new O,Mi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);let e=ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ts,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(nl)),this.expandByPoint(ts.copy(t.center).sub(nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lp=0,on=new ie,il=new Ke,dr=new O,Ze=new yi,es=new yi,Rn=new O,da=new O,fa=new O,ze=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lf(t)?gs:ms)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ht().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return il.lookAt(t),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Ze.setFromBufferAttribute(s),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,Ze.min),fa.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];es.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(Ze.min,es.min),fa.addVectors(Ze.max,es.max),Ze.expandByPoint(da),Ze.expandByPoint(fa)):(Ze.expandByPoint(es.min),Ze.expandByPoint(es.max))}Ze.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Rn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Rn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Rn.fromBufferAttribute(o,l),c&&(dr.fromBufferAttribute(t,l),Rn.add(dr)),r=Math.max(r,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new O,c[D]=new O;let u=new O,d=new O,f=new O,g=new zt,_=new zt,M=new zt,p=new O,m=new O;function w(D,R,F){l[D]=l[R]=l[F]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,F),g.fromBufferAttribute(s,D),_.fromBufferAttribute(s,R),M.fromBufferAttribute(s,F),d.sub(u),f.sub(u),_.sub(g),M.sub(g);let C=1/(_.x*M.y-M.x*_.y);isFinite(C)&&(p.copy(d).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(C),m.copy(f).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(C),o[D].add(p),o[R].add(p),o[F].add(p),c[D].add(m),c[R].add(m),c[F].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let D=0,R=I.length;D<R;++D){let F=I[D],C=F.start,T=F.count;for(let U=C,z=Math.min(t.count,C+T);U<z;U+=3)w(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let E=new O,A=new O,S=new O,h=new O;function y(D){S.fromBufferAttribute(r,D),h.copy(S);let R=o[D];E.copy(R),E.sub(S.multiplyScalar(S.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(h.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(h,E).normalize()),A.crossVectors(h,R);let C=A.dot(c[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,C)}for(let D=0,R=n.count;D<R;++D)l[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let r=new O,s=new O,a=new O,o=new O,c=new O,l=new O,u=new O,d=new O;if(t)for(let f=0,g=t.count;f<g;f+=3){let _=t.getX(f+0),M=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,g=e.count;f<g;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),g=0,_=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?g=c[M]*o.data.stride+o.offset:g=c[M]*u;for(let m=0;m<u;m++)f[_++]=l[g++]}return new Be(f,u,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=t(c,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],g=t(f,n);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let g=l[d];u.push(g.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],d=s[l];for(let f=0,g=d.length;f<g;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=M0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=M0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function M0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var We=new O,_s=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r,this._normalizationScale=t!==void 0?oc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ds("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ds("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wl(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xl(t,this.data.array)}},rl=new O,up=new O,hp=new Ht,yn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=rl.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(rl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hp.getNormalMatrix(t),r=this.coplanarPoint(rl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dp=0,Fn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Ei,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=Ps,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qi=class extends Fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fr,ns=new O,pr=new O,mr=new O,gr=new zt,is=new zt,Sh=new ie,pa=new O,rs=new O,ma=new O,S0=new zt,sl=new zt,w0=new zt,Cr=class extends Ke{constructor(t=new qi){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new ze;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ja(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new _s(n,3,0,!1)),fr.setAttribute("uv",new _s(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;ga(pa.set(-.5,-.5,0),mr,a,pr,r,s),ga(rs.set(.5,-.5,0),mr,a,pr,r,s),ga(ma.set(.5,.5,0),mr,a,pr,r,s),S0.set(0,0),sl.set(1,0),w0.set(1,1);let o=t.ray.intersectTriangle(pa,rs,ma,!1,ns);if(o===null&&(ga(rs.set(-.5,.5,0),mr,a,pr,r,s),sl.set(0,1),o=t.ray.intersectTriangle(pa,ma,rs,!1,ns),o===null))return;let c=t.ray.origin.distanceTo(ns);c<t.near||c>t.far||e.push({distance:c,point:ns.clone(),uv:Tr.getInterpolation(ns,pa,rs,ma,S0,sl,w0,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ga(i,t,e,n,r,s){gr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(is.x=s*gr.x-r*gr.y,is.y=r*gr.x+s*gr.y):is.copy(gr),i.copy(t),i.x+=is.x,i.y+=is.y,i.applyMatrix4(Sh)}var Kn=new O,al=new O,_a=new O,xa=new O,Rr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){al.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(al);let s=t.distanceTo(e)*.5,a=-this.direction.dot(_a),o=xa.dot(this.direction),c=-xa.dot(_a),l=xa.lengthSq(),u=Math.abs(1-a*a),d,f,g,_;if(u>0)if(d=a*c-o,f=a*o-c,_=s*u,d>=0)if(f>=-_)if(f<=_){let M=1/u;d*=M,f*=M,g=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=s,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-c),s),g=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-s,-c),s),g=f*(f+2*c)+l):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-c),s),g=-d*d+f*(f+2*c)+l);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(al).addScaledVector(_a,f),g}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),r=Kn.dot(Kn)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,g=t.z-a.z,_=e.x-a.x,M=e.y-a.y,p=e.z-a.z,m=n.x-a.x,w=n.y-a.y,I=n.z-a.z,E=Math.abs(c),A=Math.abs(l),S=Math.abs(u),h,y,D,R,F,C,T,U,z,P,B,J;if(E>=A&&E>=S?(D=c,C=d,z=_,J=m,c>=0?(h=l,y=u,R=f,F=g,T=M,U=p,P=w,B=I):(h=u,y=l,R=g,F=f,T=p,U=M,P=I,B=w)):A>=S?(D=l,C=f,z=M,J=w,l>=0?(h=u,y=c,R=g,F=d,T=p,U=_,P=I,B=m):(h=c,y=u,R=d,F=g,T=_,U=p,P=m,B=I)):(D=u,C=g,z=p,J=I,u>=0?(h=c,y=l,R=d,F=f,T=_,U=M,P=m,B=w):(h=l,y=c,R=f,F=d,T=M,U=_,P=w,B=m)),D===0)return null;let q=h/D,Z=y/D,ct=1/D,vt=R-q*C,Ot=F-Z*C,G=T-q*z,at=U-Z*z,it=P-q*J,st=B-Z*J,ot=it*at-st*G,X=vt*st-Ot*it,Zt=G*Ot-at*vt;if(r){if(ot<0||X<0||Zt<0)return null}else if((ot<0||X<0||Zt<0)&&(ot>0||X>0||Zt>0))return null;let Rt=ot+X+Zt;if(Rt===0)return null;let St=ct*(ot*C+X*z+Zt*J);return(Rt>0?St<0:St>0)?null:this.at(St/Rt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},to=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},b0=new ie,Vi=new Rr,va=new Mi,A0=new O,ya=new O,Ma=new O,Sa=new O,E0=new O,T0=new O,C0=new O,wa=new zt,ba=new zt,Aa=new zt,ol=new ue,Ea=new ue,R0=new O,Ta=new O,ye=class extends Ke{constructor(t=new ze,e=new to){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],a=r.morphAttributes[t],o=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(a&&c){Ea.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=c[l];d!==0&&(ol.fromBufferAttribute(a[l],e),o?Ea.addScaledVector(ol,d):Ea.addScaledVector(ol.sub(n),d))}n.add(Ea)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),Vi.copy(t.ray).recast(t.near),!(va.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(va,A0)===null||Vi.origin.distanceToSquared(A0)>(t.far-t.near)**2))&&(b0.copy(s).invert(),Vi.copy(t.ray).applyMatrix4(b0),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){let p=f[_],m=a[p.materialIndex],w=Math.max(p.start,g.start),I=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let E=w,A=I;E<A;E+=3){let S=o.getX(E),h=o.getX(E+1),y=o.getX(E+2);r=Ca(this,m,t,n,l,u,d,S,h,y),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let p=_,m=M;p<m;p+=3){let w=o.getX(p),I=o.getX(p+1),E=o.getX(p+2);r=Ca(this,a,t,n,l,u,d,w,I,E),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){let p=f[_],m=a[p.materialIndex],w=Math.max(p.start,g.start),I=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let E=w,A=I;E<A;E+=3){let S=E,h=E+1,y=E+2;r=Ca(this,m,t,n,l,u,d,S,h,y),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let p=_,m=M;p<m;p+=3){let w=p,I=p+1,E=p+2;r=Ca(this,a,t,n,l,u,d,w,I,E),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};function fp(i,t,e,n,r,s,a,o){let c;if(t.side===Ie?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,t.side===Ai,o),c===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ta);return l<e.near||l>e.far?null:{distance:l,point:Ta.clone(),object:i}}function Ca(i,t,e,n,r,s,a,o,c,l){i.getVertexAttribute("position",o,ya),i.getVertexAttribute("position",c,Ma),i.getVertexAttribute("position",l,Sa);let u=fp(i,t,e,n,ya,Ma,Sa,R0);if(u){let d=new O;Tr.getBarycoord(R0,ya,Ma,Sa,d),r&&(i.getVertexAttribute("uv",o,wa),i.getVertexAttribute("uv",c,ba),i.getVertexAttribute("uv",l,Aa),u.uv=new zt().addScaledVector(wa,d.x).addScaledVector(ba,d.y).addScaledVector(Aa,d.z)),s&&(i.getVertexAttribute("uv1",o,wa),i.getVertexAttribute("uv1",c,ba),i.getVertexAttribute("uv1",l,Aa),u.uv1=new zt().addScaledVector(wa,d.x).addScaledVector(ba,d.y).addScaledVector(Aa,d.z)),a&&(i.getVertexAttribute("normal",o,E0),i.getVertexAttribute("normal",c,T0),i.getVertexAttribute("normal",l,C0),u.normal=new O().addScaledVector(E0,d.x).addScaledVector(T0,d.y).addScaledVector(C0,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};Tr.getNormal(ya,Ma,Sa,f.normal),u.face=f,u.barycoord=d}return u}var Pr=class extends Ee{constructor(t=null,e=1,n=1,r,s,a,o,c,l=le,u=le,d,f){super(null,a,o,c,l,u,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=new Mi,pp=new zt(.5,.5),Ra=new O,Yi=class{constructor(t=new yn,e=new yn,n=new yn,r=new yn,s=new yn,a=new yn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],d=s[5],f=s[6],g=s[7],_=s[8],M=s[9],p=s[10],m=s[11],w=s[12],I=s[13],E=s[14],A=s[15];if(r[0].setComponents(l-a,g-u,m-_,A-w).normalize(),r[1].setComponents(l+a,g+u,m+_,A+w).normalize(),r[2].setComponents(l+o,g+d,m+M,A+I).normalize(),r[3].setComponents(l-o,g-d,m-M,A-I).normalize(),n)r[4].setComponents(c,f,p,E).normalize(),r[5].setComponents(l-c,g-f,m-p,A-E).normalize();else if(r[4].setComponents(l-c,g-f,m-p,A-E).normalize(),e===cn)r[5].setComponents(l+c,g+f,m+p,A+E).normalize();else if(e===hs)r[5].setComponents(c,f,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=pp.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ra.x=r.normal.x>0?t.max.x:t.min.x,Ra.y=r.normal.y>0?t.max.y:t.min.y,Ra.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},P0=new ie,eo=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];P0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Yi),n[r].setFromProjectionMatrix(P0,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Yi),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var no=class extends Fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},io=new O,ro=new O,I0=new ie,ss=new Rr,Pa=new Mi,cl=new O,L0=new O,xs=class extends Ke{constructor(t=new ze,e=new no){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)io.fromBufferAttribute(e,r-1),ro.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=io.distanceTo(ro);t.setAttribute("lineDistance",new ve(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Pa.radius+=s,t.ray.intersectsSphere(Pa)===!1)return;I0.copy(r).invert(),ss.copy(t.ray).applyMatrix4(I0);let o=s/r.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let g=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let M=g,p=_-1;M<p;M+=l){let m=u.getX(M),w=u.getX(M+1),I=Ia(this,t,ss,c,m,w,M);I&&e.push(I)}if(this.isLineLoop){let M=u.getX(_-1),p=u.getX(g),m=Ia(this,t,ss,c,M,p,_-1);m&&e.push(m)}}else{let g=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let M=g,p=_-1;M<p;M+=l){let m=Ia(this,t,ss,c,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){let M=Ia(this,t,ss,c,_-1,g,_-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ia(i,t,e,n,r,s,a){let o=i.geometry.attributes.position;if(io.fromBufferAttribute(o,r),ro.fromBufferAttribute(o,s),e.distanceSqToSegment(io,ro,cl,L0)>n)return;cl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(cl);if(!(l<t.near||l>t.far))return{distance:l,point:L0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var so=class extends Fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},D0=new ie,fl=new Rr,La=new Mi,Da=new O,vs=class extends Ke{constructor(t=new ze,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),La.radius+=s,t.ray.intersectsSphere(La)===!1)return;D0.copy(r).invert(),fl.copy(t.ray).applyMatrix4(D0);let o=s/r.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let _=f,M=g;_<M;_++){let p=l.getX(_);Da.fromBufferAttribute(d,p),N0(Da,p,c,r,t,e,this)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,M=g;_<M;_++)Da.fromBufferAttribute(d,_),N0(Da,_,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function N0(i,t,e,n,r,s,a){let o=fl.distanceSqToPoint(i);if(o<e){let c=new O;fl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ys=class extends Ee{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=le,this.minFilter=le,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Wi(Object.assign({},t.image)),this}};var Ms=class extends Ee{constructor(t=[],e=ni,n,r,s,a,o,c,l,u){super(t,e,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ir=class extends Ee{constructor(t,e,n,r,s,a,o,c,l){super(t,e,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends Ee{constructor(t,e,n=Mn,r,s,a,o=le,c=le,l,u=Nn,d=1){if(u!==Nn&&u!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ss=class extends jn{constructor(t,e=Mn,n=ni,r,s,a=le,o=le,c,l=Nn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,r,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ws=class extends Ee{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Lr=class i extends ze{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,g=0;_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,r,a,2),_("x","z","y",1,-1,t,n,-e,r,a,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(d,2));function _(M,p,m,w,I,E,A,S,h,y,D){let R=E/h,F=A/y,C=E/2,T=A/2,U=S/2,z=h+1,P=y+1,B=0,J=0,q=new O;for(let Z=0;Z<P;Z++){let ct=Z*F-T;for(let vt=0;vt<z;vt++){let Ot=vt*R-C;q[M]=Ot*w,q[p]=ct*I,q[m]=U,l.push(q.x,q.y,q.z),q[M]=0,q[p]=0,q[m]=S>0?1:-1,u.push(q.x,q.y,q.z),d.push(vt/h),d.push(1-Z/y),B+=1}}for(let Z=0;Z<y;Z++)for(let ct=0;ct<h;ct++){let vt=f+ct+z*Z,Ot=f+ct+z*(Z+1),G=f+(ct+1)+z*(Z+1),at=f+(ct+1)+z*Z;c.push(vt,Ot,at),c.push(Ot,G,at),J+=6}o.addGroup(g,J,D),g+=J,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bs=class i extends ze{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],g=[],_=0,M=[],p=n/2,m=0;w(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(g,2));function w(){let E=new O,A=new O,S=0,h=(e-t)/n;for(let y=0;y<=s;y++){let D=[],R=y/s,F=R*(e-t)+t;for(let C=0;C<=r;C++){let T=C/r,U=T*c+o,z=Math.sin(U),P=Math.cos(U);A.x=F*z,A.y=-R*n+p,A.z=F*P,d.push(A.x,A.y,A.z),E.set(z,h,P).normalize(),f.push(E.x,E.y,E.z),g.push(T,1-R),D.push(_++)}M.push(D)}for(let y=0;y<r;y++)for(let D=0;D<s;D++){let R=M[D][y],F=M[D+1][y],C=M[D+1][y+1],T=M[D][y+1];(t>0||D!==0)&&(u.push(R,F,T),S+=3),(e>0||D!==s-1)&&(u.push(F,C,T),S+=3)}l.addGroup(m,S,0),m+=S}function I(E){let A=_,S=new zt,h=new O,y=0,D=E===!0?t:e,R=E===!0?1:-1;for(let C=1;C<=r;C++)d.push(0,p*R,0),f.push(0,R,0),g.push(.5,.5),_++;let F=_;for(let C=0;C<=r;C++){let U=C/r*c+o,z=Math.cos(U),P=Math.sin(U);h.x=D*P,h.y=p*R,h.z=D*z,d.push(h.x,h.y,h.z),f.push(0,R,0),S.x=z*.5+.5,S.y=P*.5*R+.5,g.push(S.x,S.y),_++}for(let C=0;C<r;C++){let T=A+C,U=F+C;E===!0?u.push(U,U+1,T):u.push(U+1,U,T),y+=3}l.addGroup(m,y,E===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ti=class i extends ze{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,d=t/o,f=e/c,g=[],_=[],M=[],p=[];for(let m=0;m<u;m++){let w=m*f-a;for(let I=0;I<l;I++){let E=I*d-s;_.push(E,-w,0),M.push(0,0,1),p.push(I/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let w=0;w<o;w++){let I=w+l*m,E=w+l*(m+1),A=w+1+l*(m+1),S=w+1+l*m;g.push(I,E,S),g.push(E,A,S)}this.setIndex(g),this.setAttribute("position",new ve(_,3)),this.setAttribute("normal",new ve(M,3)),this.setAttribute("uv",new ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ei=class i extends ze{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new O,f=new O,g=[],_=[],M=[],p=[];for(let m=0;m<=n;m++){let w=[],I=m/n,E=a+I*o,A=t*Math.cos(E),S=Math.sqrt(t*t-A*A),h=0;m===0&&a===0?h=.5/e:m===n&&c===Math.PI&&(h=-.5/e);for(let y=0;y<=e;y++){let D=y/e,R=r+D*s;d.x=-S*Math.cos(R),d.y=A,d.z=S*Math.sin(R),_.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),p.push(D+h,1-I),w.push(l++)}u.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){let I=u[m][w+1],E=u[m][w],A=u[m+1][w],S=u[m+1][w+1];(m!==0||a>0)&&g.push(I,E,S),(m!==n-1||c<Math.PI)&&g.push(E,A,S)}this.setIndex(g),this.setAttribute("position",new ve(_,3)),this.setAttribute("normal",new ve(M,3)),this.setAttribute("uv",new ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(U0(r))r.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(U0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Ve(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let r in n)t[r]=n[r]}return t}function U0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ql(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var wh={clone:Ki,merge:Ve},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ge=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(r.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new O().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ao=class extends ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var oo=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},co=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Si=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lo=class extends Si{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ul,endingEnd:ul}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hl:s=t,o=2*e-n;break;case dl:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hl:a=t,c=2*n-e;break;case dl:a=1,c=n+r[1]-r[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,_=(n-e)/(r-e),M=_*_,p=M*_,m=-f*p+2*f*M-f*_,w=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*_+1,I=(-1-g)*p+(1.5+g)*M+.5*_,E=g*p-g*M;for(let A=0;A!==o;++A)s[A]=m*a[u+A]+w*a[l+A]+I*a[c+A]+E*a[d+A];return s}},uo=class extends Si{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(r-e),d=1-u;for(let f=0;f!==o;++f)s[f]=a[l+f]*d+a[c+f]*u;return s}},ho=class extends Si{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},fo=class extends Si{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(n-e)/(r-e),M=1-_;for(let p=0;p!==o;++p)s[p]=a[l+p]*M+a[c+p]*_;return s}let f=o*2,g=t-1;for(let _=0;_!==o;++_){let M=a[l+_],p=a[c+_],m=g*f+_*2,w=d[m],I=d[m+1],E=t*f+_*2,A=u[E],S=u[E+1],h=vp(n,e,w,A,r);s[_]=bh(h,M,I,S,p)}return s}};function bh(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function xp(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function vp(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=bh(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let c=xp(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Qe=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Na(t.settings)&&(n.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cs:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case ll:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Na(this.settings)&&(F0(this.settings.inTangents,t),F0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Na(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Nt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Nt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(r!==void 0&&Nf(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){Nt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Oa,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(r)c=!0;else{let d=o*n,f=d-n,g=d+n;for(let _=0;_!==n;++_){let M=e[d+_];if(M!==e[f+_]||M!==e[g+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let g=0;g!==n;++g)e[f+g]=e[d+g]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Na(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function F0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function k0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qe.prototype.ValueTypeName="";Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=Za;var wi=class extends Qe{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=cs;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Qe{constructor(t,e,n,r){super(t,e,n,r)}};po.prototype.ValueTypeName="color";var mo=class extends Qe{constructor(t,e,n,r){super(t,e,n,r)}};mo.prototype.ValueTypeName="number";var go=class extends Si{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(r-e),l=t*o;for(let u=l+o;l!==u;l+=4)qe.slerpFlat(s,0,a,l-o,a,l,c);return s}},As=class extends Qe{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends Qe{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=cs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Qe{constructor(t,e,n,r){super(t,e,n,r)}};_o.prototype.ValueTypeName="vector";var za={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(O0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!O0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function O0(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var xo=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let g=l[d],_=l[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new xo,Dr=class{constructor(t){this.manager=t!==void 0?t:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new WeakMap,vo=class extends Dr{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=za.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let d=xr.get(a);d===void 0&&(d=[],xr.set(a,d)),d.push({onLoad:e,onError:r})}return a}let o=wr("img");function c(){u(),e&&e(this);let d=xr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onLoad&&g.onLoad(this)}xr.delete(this),s.manager.itemEnd(t)}function l(d){u(),r&&r(d),za.remove(`image:${t}`);let f=xr.get(this)||[];for(let g=0;g<f.length;g++){let _=f[g];_.onError&&_.onError(d)}xr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),za.add(`image:${t}`,o),s.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Es=class extends Dr{constructor(t){super(t)}load(t,e,n,r){let s=new Ee,a=new vo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}};var Ua=new O,Fa=new qe,Pn=new O,Ts=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ua,Fa,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ua,Fa,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,Pn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xi=new O,B0=new zt,z0=new zt,Oe=class extends Ts{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,B0,z0),e.subVectors(z0,B0)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(as*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yo=class extends Ts{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var vr=-90,yr=1,Nr=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Oe(vr,yr,t,e);r.layers=this.layers,this.add(r);let s=new Oe(vr,yr,t,e);s.layers=this.layers,this.add(s);let a=new Oe(vr,yr,t,e);a.layers=this.layers,this.add(a);let o=new Oe(vr,yr,t,e);o.layers=this.layers,this.add(o);let c=new Oe(vr,yr,t,e);c.layers=this.layers,this.add(c);let l=new Oe(vr,yr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,c]=e;for(let l of e)this.remove(l);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Mo=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yl="\\[\\]\\.:\\/",yp=new RegExp("["+Yl+"]","g"),Jl="[^"+Yl+"]",Mp="[^"+Yl.replace("\\.","")+"]",Sp=/((?:WC+[\/:])*)/.source.replace("WC",Jl),wp=/(WCOD+)?/.source.replace("WCOD",Mp),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),Ep=new RegExp("^"+Sp+wp+bp+Ap+"$"),Tp=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],pl=class{constructor(t,e,n){let r=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yp,"")}static parseTrackName(t){let e=Ep.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Tp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(e.objectIndex)||ka.includes(r)||ka.includes(s)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[r];if(a===void 0){let l=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=pl;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q3=new Float32Array(1);var tu=class tu{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};tu.prototype.isMatrix2=!0;var ml=tu;function Zl(i,t,e,n){let r=Cp(n);switch(e){case Nl:return i*t;case Fl:return i*t/r.components*r.byteLength;case Co:return i*t/r.components*r.byteLength;case Ci:return i*t*2/r.components*r.byteLength;case Ro:return i*t*2/r.components*r.byteLength;case Ul:return i*t*3/r.components*r.byteLength;case wn:return i*t*4/r.components*r.byteLength;case Po:return i*t*4/r.components*r.byteLength;case Ds:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Us:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:case No:return Math.max(i,16)*Math.max(t,8)/4;case Io:case Do:return Math.max(i,8)*Math.max(t,8)/2;case Uo:case Fo:case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case ks:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rc:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Os:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cp(i){switch(i){case je:case Pl:return{byteLength:1,components:1};case kr:case Il:case Sn:return{byteLength:2,components:1};case Eo:case To:return{byteLength:2,components:4};case Mn:case Ao:case un:return{byteLength:4,components:1};case Ll:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yh(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Pp(i){let t=new WeakMap;function e(c,l){let u=c.array,d=c.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,u){let d=l.array,f=l.updateRanges;if(i.bindBuffer(u,c),f.length===0)i.bufferSubData(u,0,d);else{f.sort(r);let g=0;for(let _=1;_<f.length;_++){let M=f[g],p=f[_];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++g,f[g]=p)}f.length=g+1;for(let _=0,M=f.length;_<M;_++){let p=f[_];i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:s,remove:a,update:o}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,em=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sm=`#ifdef USE_ANISOTROPY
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tm=`PhysicalMaterial material;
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
#endif`,Cm=`uniform sampler2D dfgLUT;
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
}`,Rm=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,t1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform float backgroundBlurriness;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,B1=`#define DISTANCE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,Z1=`#define MATCAP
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
}`,$1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,Q1=`#define PHONG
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
}`,j1=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,rg=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Ip,alphahash_pars_fragment:Lp,alphamap_fragment:Dp,alphamap_pars_fragment:Np,alphatest_fragment:Up,alphatest_pars_fragment:Fp,aomap_fragment:kp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:Vp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:Zp,color_fragment:$p,color_pars_fragment:Kp,color_pars_vertex:Qp,color_vertex:jp,common:tm,defaultnormal_vertex:em,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:rm,emissivemap_pars_fragment:sm,colorspace_fragment:am,colorspace_pars_fragment:om,envmap_fragment:cm,envmap_common_pars_fragment:lm,envmap_pars_fragment:um,envmap_pars_vertex:hm,envmap_physical_pars_fragment:Sm,envmap_vertex:dm,fog_vertex:fm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:xm,lights_lambert_fragment:vm,lights_lambert_pars_fragment:ym,lights_pars_begin:Mm,lights_toon_fragment:wm,lights_toon_pars_fragment:bm,lights_phong_fragment:Am,lights_phong_pars_fragment:Em,lights_physical_fragment:Tm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Rm,lights_fragment_maps:Pm,lights_fragment_end:Im,lightprobes_pars_fragment:Lm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Fm,map_fragment:km,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Gm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:Jm,normal_fragment_maps:Zm,normal_pars_fragment:$m,normal_pars_vertex:Km,normal_vertex:Qm,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:t1,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:r1,packing:s1,premultiplied_alpha_fragment:a1,project_vertex:o1,dithering_fragment:c1,dithering_pars_fragment:l1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:f1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:_1,skinning_vertex:x1,skinnormal_vertex:v1,specularmap_fragment:y1,specularmap_pars_fragment:M1,tonemapping_fragment:S1,tonemapping_pars_fragment:w1,transmission_fragment:b1,transmission_pars_fragment:A1,uv_pars_fragment:E1,uv_pars_vertex:T1,uv_vertex:C1,worldpos_vertex:R1,background_vert:P1,background_frag:I1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:N1,cube_frag:U1,depth_vert:F1,depth_frag:k1,distance_vert:O1,distance_frag:B1,equirect_vert:z1,equirect_frag:V1,linedashed_vert:H1,linedashed_frag:G1,meshbasic_vert:W1,meshbasic_frag:X1,meshlambert_vert:q1,meshlambert_frag:Y1,meshmatcap_vert:J1,meshmatcap_frag:Z1,meshnormal_vert:$1,meshnormal_frag:K1,meshphong_vert:Q1,meshphong_frag:j1,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:rg,points_frag:sg,shadow_vert:ag,shadow_frag:og,sprite_vert:cg,sprite_frag:lg},Hs=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ms(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Lr(5,5,5),s=new ge({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:Ji});s.uniforms.tEquirect.value=e;let a=new ye(r,s),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=Pe),new Nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},uc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new ye(new Lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ni||t.mapping===Ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(i,t,e){return new Hs(i,{minFilter:ii,generateMipmaps:t,type:Sn,colorSpace:ls,depthBuffer:e})}function Br(i,t,e){return new ge({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ie,blending:Ji,depthTest:!1,depthWrite:!1})}function Eh(i){return Br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(i){return Br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ug=256,Ch=256,hg=512,iu=class{constructor(t){this._cubeMapGenerator=new uc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Bs(6/s),16),ug),o=Math.min(2*a,Ch),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hc(a,!1,!1),n.texture.minFilter=Pe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=dg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===ni||t.mapping===Ti?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Bs(r),Ch),hg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function dg(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},zn={basic:{uniforms:Ve([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ve([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ve([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ve([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ve([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ve([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ve([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ve([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ve([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ve([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ve([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Ve([yt.common,yt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Ve([yt.lights,yt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};zn.physical={uniforms:Ve([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var cc={r:0,b:0,g:0},fg=new ie,Jh=new Ht;Jh.set(-1,0,0,0,1,0,0,0,1);function pg(i,t,e,n,r,s){let a=new Jt(0),o=r===!0?0:1,c,l,u=null,d=0,f=null,g=new WeakMap,_=null;function M(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let h=S.mapping;(h===ni||h===Ti||h===Is||h===Ls)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(A):S=t.get(S)}return S}function p(A){let S=A.background,h=g.get(A);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(A,h));let y=A.backgroundBlurriness;if(h.texture!==S||h.version!==S.pmremVersion||h.blurriness!==y){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new iu(i)),h.renderTarget=_.fromTexture(S,y,h.renderTarget),h.texture!==S&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),S.addEventListener("dispose",h.onTextureDispose),h.texture=S),h.version=S.pmremVersion,h.blurriness=y}return h.renderTarget.texture}function m(A){let S=!1,h=M(A);h===null?I(a,o):h&&h.isColor&&(I(h,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(A,S){let h=M(S);h&&h.isCubeTexture?(l===void 0&&(l=new ye(new Lr(1,1,1),new ge({name:"BackgroundCubeMaterial",uniforms:Ki(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=h,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(S.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jh),l.material.toneMapped=Qt.getTransfer(h.colorSpace)!==ne,(u!==h||d!==h.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,d=h.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new ye(new ti(2,2),new ge({name:"BackgroundMaterial",uniforms:Ki(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(h.colorSpace)!==ne,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||d!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,d=h.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function I(A,S){A.getRGB(cc,ql(i)),e.buffers.color.setClear(cc.r,cc.g,cc.b,S,s)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,I(a,o)},render:m,addToRenderList:w,dispose:E}}function mg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(F,C,T,U,z){let P=!1,B=d(F,U,T,C);s!==B&&(s=B,l(s.object)),P=g(F,U,T,z),P&&_(F,U,T,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,E(F,C,T,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function d(F,C,T,U){let z=U.wireframe===!0,P=n[C.id];P===void 0&&(P={},n[C.id]=P);let B=F.isInstancedMesh===!0?F.id:0,J=P[B];J===void 0&&(J={},P[B]=J);let q=J[T.id];q===void 0&&(q={},J[T.id]=q);let Z=q[z];return Z===void 0&&(Z=f(c()),q[z]=Z),Z}function f(F){let C=[],T=[],U=[];for(let z=0;z<e;z++)C[z]=0,T[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:T,attributeDivisors:U,object:F,attributes:{},index:null}}function g(F,C,T,U){let z=s.attributes,P=C.attributes,B=0,J=T.getAttributes();for(let q in J)if(J[q].location>=0){let ct=z[q],vt=P[q];if(vt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(vt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(vt=F.instanceColor)),ct===void 0||ct.attribute!==vt||vt&&ct.data!==vt.data)return!0;B++}return s.attributesNum!==B||s.index!==U}function _(F,C,T,U){let z={},P=C.attributes,B=0,J=T.getAttributes();for(let q in J)if(J[q].location>=0){let ct=P[q];ct===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ct=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ct=F.instanceColor));let vt={};vt.attribute=ct,ct&&ct.data&&(vt.data=ct.data),z[q]=vt,B++}s.attributes=z,s.attributesNum=B,s.index=U}function M(){let F=s.newAttributes;for(let C=0,T=F.length;C<T;C++)F[C]=0}function p(F){m(F,0)}function m(F,C){let T=s.newAttributes,U=s.enabledAttributes,z=s.attributeDivisors;T[F]=1,U[F]===0&&(i.enableVertexAttribArray(F),U[F]=1),z[F]!==C&&(i.vertexAttribDivisor(F,C),z[F]=C)}function w(){let F=s.newAttributes,C=s.enabledAttributes;for(let T=0,U=C.length;T<U;T++)C[T]!==F[T]&&(i.disableVertexAttribArray(T),C[T]=0)}function I(F,C,T,U,z,P,B){B===!0?i.vertexAttribIPointer(F,C,T,z,P):i.vertexAttribPointer(F,C,T,U,z,P)}function E(F,C,T,U){M();let z=U.attributes,P=T.getAttributes(),B=C.defaultAttributeValues;for(let J in P){let q=P[J];if(q.location>=0){let Z=z[J];if(Z===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),Z!==void 0){let ct=Z.normalized,vt=Z.itemSize,Ot=t.get(Z);if(Ot===void 0)continue;let G=Ot.buffer,at=Ot.type,it=Ot.bytesPerElement,st=at===i.INT||at===i.UNSIGNED_INT||Z.gpuType===Ao;if(Z.isInterleavedBufferAttribute){let ot=Z.data,X=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Zt=Z.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Rt=0;Rt<q.locationSize;Rt++)m(q.location+Rt,ot.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Rt=0;Rt<q.locationSize;Rt++)p(q.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Rt=0;Rt<q.locationSize;Rt++)I(q.location+Rt,vt/q.locationSize,at,ct,X*it,(Zt+vt/q.locationSize*Rt)*it,st)}else{if(Z.isInstancedBufferAttribute){for(let ot=0;ot<q.locationSize;ot++)m(q.location+ot,Z.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<q.locationSize;ot++)p(q.location+ot);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ot=0;ot<q.locationSize;ot++)I(q.location+ot,vt/q.locationSize,at,ct,vt*it,vt/q.locationSize*ot*it,st)}}else if(B!==void 0){let ct=B[J];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(q.location,ct);break;case 3:i.vertexAttrib3fv(q.location,ct);break;case 4:i.vertexAttrib4fv(q.location,ct);break;default:i.vertexAttrib1fv(q.location,ct)}}}}w()}function A(){D();for(let F in n){let C=n[F];for(let T in C){let U=C[T];for(let z in U){let P=U[z];for(let B in P)u(P[B].object),delete P[B];delete U[z]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let C=n[F.id];for(let T in C){let U=C[T];for(let z in U){let P=U[z];for(let B in P)u(P[B].object),delete P[B];delete U[z]}}delete n[F.id]}function h(F){for(let C in n){let T=n[C];for(let U in T){let z=T[U];if(z[F.id]===void 0)continue;let P=z[F.id];for(let B in P)u(P[B].object),delete P[B];delete z[F.id]}}}function y(F){for(let C in n){let T=n[C],U=F.isInstancedMesh===!0?F.id:0,z=T[U];if(z!==void 0){for(let P in z){let B=z[P];for(let J in B)u(B[J].object),delete B[J];delete z[P]}delete T[U],Object.keys(T).length===0&&delete n[C]}}}function D(){R(),a=!0,s!==r&&(s=r,l(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:h,initAttributes:M,enableAttribute:p,disableUnusedAttributes:w}}function gg(i,t,e){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let g=0;g<u;g++)f+=l[g];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function _g(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(h){return!(h!==wn&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let y=h===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==je&&h!==un&&!y&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Ut("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:E,maxSamples:A,samples:S}}function xg(i){let t=this,e=null,n=0,r=!1,s=!1,a=new yn,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||n!==0||r;return r=f,n=d.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,g){let _=d.clippingPlanes,M=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!r||_===null||_.length===0||s&&!p)s?u(null):l();else{let w=s?0:n,I=w*4,E=m.clippingState||null;c.value=E,E=u(_,f,I,g);for(let A=0;A!==I;++A)E[A]=e[A];m.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,g,_){let M=d!==null?d.length:0,p=null;if(M!==0){if(p=c.value,_!==!0||p===null){let m=g+M*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let I=0,E=g;I!==M;++I,E+=4)a.copy(d[I]).applyMatrix4(w,o),a.normal.toArray(p,E),p[E+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Rh=256,vg=3,yg=20,Zh=256,$h=16,Mg=3,Sg=new O,wg=new Jt,dc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=Sg}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,g=c.autoClearDepth,_=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(wg));let p=new Nr(n,r,u);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=g,c.autoClearStencil=_,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rh,Bs(t))}_fromTexture(t,e){t.mapping===ni||t.mapping===Ti?this._setSize(t.image.length===0?Rh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hc(t,!1,!1),n=Math.log2(t)-vg;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bg(),this._integrationMaterial=Ag());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/$h);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Mg)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Zh*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function bg(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zh}u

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
	`)}function Ag(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$h}},`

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
	`)}function Eg(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yg}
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
	`)}function Tg(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,g=!1){return f==null?null:g?a(f):s(f)}function s(f){if(f&&f.isTexture){let g=f.mapping;if(g===Is||g===Ls)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let M=new Hs(_.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",l),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,_=g===Is||g===Ls,M=g===ni||g===Ti;if(_||M){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new dc(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let w=f.image;return _&&w&&w.height>0||M&&w&&c(w)?(n===null&&(n=new dc(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,g){return g===Is?f.mapping=ni:g===Ls&&(f.mapping=Ti),f}function c(f){let g=0,_=6;for(let M=0;M<_;M++)f[M]!==void 0&&g++;return g===_}function l(f){let g=f.target;g.removeEventListener("dispose",l);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function Cg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ln("WebGLRenderer: "+n+" extension not supported."),r}}}function Rg(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);let M=s.get(_);M&&(t.remove(M),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(_){let M=_.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function d(_){let M=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let w=M!==null?M.count:p.count-1,I=p.count>=65535?gs:ms,E=new I(Math.ceil(w/3)*6,1),A=E.array;if(M!==null){let h=M.array;m=M.version;for(let y=0,D=0;y<w;y+=3){let R=h[y+0],F=h[y+1],C=h[y+2];A[D++]=R,A[D++]=F,A[D++]=F,A[D++]=C,A[D++]=C,A[D++]=R}}else{m=p.version;for(let h=0,y=0;h<w;h+=3){let D=h+0,R=h+1,F=h+2;A[y++]=D,A[y++]=R,A[y++]=R,A[y++]=F,A[y++]=F,A[y++]=D}}E.version=m;let S=s.get(_);S&&t.remove(S),s.set(_,E)}function f(_){let M=s.get(_);if(M){let p=_.index;p!==null&&M.version<p.version&&d(_)}else d(_);return s.get(_)}function g(){for(let _ in r){let M=r[_].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:f,dispose:g}}function Pg(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*a),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*a,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let M=0;for(let p=0;p<g;p++)M+=f[p];e.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ig(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Lg(i,t,e){let n=new WeakMap,r=new ue;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let D=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],I=0;g===!0&&(I=1),_===!0&&(I=2),M===!0&&(I=3);let E=o.attributes.position.count*I,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*A*4*d),h=new fs(S,E,A,d);h.type=un,h.needsUpdate=!0;let y=I*4;for(let R=0;R<d;R++){let F=p[R],C=m[R],T=w[R],U=E*A*4*R;for(let z=0;z<F.count;z++){let P=z*y;g===!0&&(r.fromBufferAttribute(F,z),S[U+P+0]=r.x,S[U+P+1]=r.y,S[U+P+2]=r.z,S[U+P+3]=0),_===!0&&(r.fromBufferAttribute(C,z),S[U+P+4]=r.x,S[U+P+5]=r.y,S[U+P+6]=r.z,S[U+P+7]=0),M===!0&&(r.fromBufferAttribute(T,z),S[U+P+8]=r.x,S[U+P+9]=r.y,S[U+P+10]=r.z,S[U+P+11]=T.itemSize===4?r.w:1)}}f={count:d,texture:h,size:new zt(E,A)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let M=0;M<l.length;M++)g+=l[M];let _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Dg(i,t,e,n,r){let s=new WeakMap;function a(l){let u=r.render.frame,d=l.geometry,f=t.get(l,d);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return f}function o(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Ng={[Ml]:"LINEAR_TONE_MAPPING",[Sl]:"REINHARD_TONE_MAPPING",[wl]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[Tl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};function Ug(i,t,e,n,r,s){let a=new $e(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new ze;u.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ve([0,2,0,0,2,0],2));let d=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ye(u,d),g=new yo(-1,1,1,-1,0,1),_=null,M=null,p=!1,m,w=null,I=[],E=!1,A=performance.now();this.setSize=function(S,h){a.setSize(S,h),o!==null&&o.setSize(S,h),c!==null&&c.setSize(S,h);for(let y=0;y<I.length;y++){let D=I[y];D.setSize&&D.setSize(S,h)}},this.setEffects=function(S){I=S,E=I.length>0&&I[0].isRenderPass===!0;let h=a.width,y=a.height;I.length>0&&o===null&&(o=new $e(h,y,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),c=new $e(h,y,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&I.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new jn(h,y),s===!0&&(l.format=On,l.type=$i)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<I.length;R++){let F=I[R];F.setSize&&F.setSize(h,y),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(S,h){if(p||S.toneMapping===kn&&I.length===0)return!1;if(w=h,h!==null){let y=h.width,D=h.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return E===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=kn,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=m,p=!0;let h=performance.now(),y=(h-A)/1e3;A=h;let D=a,R=o;for(let F=0;F<I.length;F++){let C=I[F];C.enabled!==!1&&(C.render(S,R,D,y),C.needsSwap!==!1&&(D=R,R=R===o?c:o))}if(_!==S.outputColorSpace||M!==S.toneMapping){_=S.outputColorSpace,M=S.toneMapping,d.defines={},Qt.getTransfer(_)===ne&&(d.defines.SRGB_TRANSFER="");let F=Ng[M];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(w),S.render(f,g),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Kh=new Ee,Qh=new jn(1,1),jh=new Ss(1),td=new fs,ed=new Qa,nd=new Ms,Ph=[],Ih=[],Lh=new Float32Array(16),Dh=new Float32Array(9),Nh=new Float32Array(4);function zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Ph[r];if(s===void 0&&(s=new Float32Array(r),Ph[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pc(i,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Te(e,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),Ce(e,n)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Te(e,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),Ce(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Te(e,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),Ce(e,n)}}function Gg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function mc(i){return i.version===0&&(i.compareFunction=zl,i.needsUpdate=!0),i}function Kg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=mc(Qh):s=Kh,e.setTexture2D(t||s,r)}function Qg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ed,r)}function jg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=mc(jh):s=nd,e.setTextureCube(t||s,r)}function t2(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||td,r)}function e2(i){switch(i){case 5126:return Fg;case 35664:return kg;case 35665:return Og;case 35666:return Bg;case 35674:return zg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Jg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return t2}}function n2(i,t){i.uniform1fv(this.addr,t)}function i2(i,t){let e=zr(t,this.size,2);i.uniform2fv(this.addr,e)}function r2(i,t){let e=zr(t,this.size,3);i.uniform3fv(this.addr,e)}function s2(i,t){let e=zr(t,this.size,4);i.uniform4fv(this.addr,e)}function a2(i,t){let e=zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function o2(i,t){let e=zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c2(i,t){let e=zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l2(i,t){i.uniform1iv(this.addr,t)}function u2(i,t){i.uniform2iv(this.addr,t)}function h2(i,t){i.uniform3iv(this.addr,t)}function d2(i,t){i.uniform4iv(this.addr,t)}function f2(i,t){i.uniform1uiv(this.addr,t)}function p2(i,t){i.uniform2uiv(this.addr,t)}function m2(i,t){i.uniform3uiv(this.addr,t)}function g2(i,t){i.uniform4uiv(this.addr,t)}function _2(i,t,e){let n=this.cache,r=t.length,s=pc(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=mc(Qh):a=Kh;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function x2(i,t,e){let n=this.cache,r=t.length,s=pc(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||ed,s[a])}function v2(i,t,e){let n=this.cache,r=t.length,s=pc(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mc(jh):a=nd;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function y2(i,t,e){let n=this.cache,r=t.length,s=pc(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||td,s[a])}function M2(i){switch(i){case 5126:return n2;case 35664:return i2;case 35665:return r2;case 35666:return s2;case 35674:return a2;case 35675:return o2;case 35676:return c2;case 5124:case 35670:return l2;case 35667:case 35671:return u2;case 35668:case 35672:return h2;case 35669:case 35673:return d2;case 5125:return f2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return v2;case 36289:case 36303:case 36311:case 36292:return y2}}var ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e2(e.type)}},su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M2(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;function Uh(i,t){i.seq.push(t),i.map[t.id]=t}function S2(i,t,e){let n=i.name,r=n.length;for(eu.lastIndex=0;;){let s=eu.exec(n),a=eu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Uh(e,l===void 0?new ru(o,i,t):new su(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new au(o),Uh(e,d)),e=d}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);S2(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Fh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w2=37297,b2=0;function A2(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kh=new Ht;function E2(i){Qt._getMatrix(kh,Qt.workingColorSpace,i);let t=`mat3( ${kh.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case us:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+A2(i.getShaderSource(t),o)}else return s}function T2(i,t){let e=E2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C2={[Ml]:"Linear",[Sl]:"Reinhard",[wl]:"Cineon",[bl]:"ACESFilmic",[El]:"AgX",[Tl]:"Neutral",[Al]:"Custom"};function R2(i,t){let e=C2[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new O;function P2(){Qt.getLuminanceCoefficients(lc);let i=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function L2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Vs(i){return i!==""}function Bh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(N2,U2)}function U2(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ou(e)}var F2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(F2,k2)}function k2(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var O2={[Cs]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function B2(i){return O2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z2={[Ti]:"ENVMAP_MODE_REFRACTION"};function V2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H2={[yl]:"ENVMAP_BLENDING_MULTIPLY",[ah]:"ENVMAP_BLENDING_MIX",[oh]:"ENVMAP_BLENDING_ADD"};function G2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H2[i.combine]||"ENVMAP_BLENDING_NONE"}function W2(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=B2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=V2(e),d=G2(e),f=I2(e),g=L2(s),_=r.createProgram(),M,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),p.length>0&&(p+=`
`)):(M=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),p=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?qt.tonemapping_pars_fragment:"",e.toneMapping!==kn?R2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,T2("linearToOutputTexel",e.outputColorSpace),P2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),a=ou(a),a=Bh(a,e),a=zh(a,e),o=ou(o),o=Bh(o,e),o=zh(o,e),a=Vh(a),o=Vh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=m+M+a,I=m+p+o,E=Fh(r,r.VERTEX_SHADER,w),A=Fh(r,r.FRAGMENT_SHADER,I);r.attachShader(_,E),r.attachShader(_,A),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function S(R){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(_)||"",C=r.getShaderInfoLog(E)||"",T=r.getShaderInfoLog(A)||"",U=F.trim(),z=C.trim(),P=T.trim(),B=!0,J=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,E,A);else{let q=Oh(r,E,"vertex"),Z=Oh(r,A,"fragment");Nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+q+`
`+Z)}else U!==""?Ut("WebGLProgram: Program Info Log:",U):(z===""||P==="")&&(J=!1);J&&(R.diagnostics={runnable:B,programLog:U,vertexShader:{log:z,prefix:M},fragmentShader:{log:P,prefix:p}})}r.deleteShader(E),r.deleteShader(A),h=new Or(r,_),y=D2(r,_)}let h;this.getUniforms=function(){return h===void 0&&S(this),h};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(_,w2)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}var X2=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lu(t),e.set(t,n)),n}},lu=class{constructor(t){this.id=X2++,this.code=t,this.usedTimes=0}};function q2(i){return i===Ci||i===ks||i===Os}function Y2(i,t,e,n,r,s){let a=new ps,o=new cu,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return c.add(h),h===0?"uv":`uv${h}`}function _(h,y,D,R,F,C){let T=R.fog,U=F.geometry,z=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?R.environment:null,P=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,B=t.get(h.envMap||z,P),J=f[h.type],q=n.precision;h.precision!==null&&(q=n.getMaxPrecision(h.precision),q!==h.precision&&Ut("WebGLProgram.getParameters:",h.precision,"not supported, using",q,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ct=Z!==void 0?Z.length:0,vt=0;U.morphAttributes.position!==void 0&&(vt=1),U.morphAttributes.normal!==void 0&&(vt=2),U.morphAttributes.color!==void 0&&(vt=3);let Ot,G,at,it;if(J){let _t=zn[J];Ot=_t.vertexShader,G=_t.fragmentShader}else{Ot=h.vertexShader,G=h.fragmentShader;let _t=o.getVertexShaderStage(h),Xt=o.getFragmentShaderStage(h);o.update(h,_t,Xt),at=_t.id,it=Xt.id}let st=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),X=F.isInstancedMesh===!0,Zt=F.isBatchedMesh===!0,Rt=!!h.map,St=!!h.matcap,Dt=!!B,wt=Dt&&B.isPMREMTexture===!0,It=!!h.aoMap,Vt=!!h.lightMap,xe=!!h.bumpMap&&h.wireframe===!1,jt=!!h.normalMap,He=!!h.displacementMap,de=!!h.emissiveMap,Ye=!!h.metalnessMap,rn=!!h.roughnessMap,sn=h.anisotropy>0,k=h.clearcoat>0,an=h.diffuseRoughness>0,fe=h.dispersion>0,pe=h.retroreflectivity>0,ht=h.iridescence>0,be=h.sheen>0,Ft=h.transmission>0,Gt=sn&&!!h.anisotropyMap,b=k&&!!h.clearcoatMap,x=k&&!!h.clearcoatNormalMap,V=k&&!!h.clearcoatRoughnessMap,tt=an&&!!h.diffuseRoughnessMap,j=ht&&!!h.iridescenceMap,lt=ht&&!!h.iridescenceThicknessMap,dt=be&&!!h.sheenColorMap,K=be&&!!h.sheenRoughnessMap,Q=!!h.specularMap,ut=!!h.specularColorMap,bt=!!h.specularIntensityMap,L=Ft&&!!h.transmissionMap,$=Ft&&!!h.thicknessMap,et=!!h.gradientMap,rt=!!h.alphaMap,mt=h.alphaTest>0,gt=!!h.alphaHash,kt=!!h.extensions,nt=kn;h.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Wt=wt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ct={shaderID:J,shaderType:h.type,shaderName:h.name,vertexShader:Ot,fragmentShader:G,defines:h.defines,customVertexShaderID:at,customFragmentShaderID:it,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:q,batching:Zt,batchingColor:Zt&&F._colorsTexture!==null,instancing:X,instancingColor:X&&F.instanceColor!==null,instancingMorph:X&&F.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Rt,matcap:St,envMap:Dt,envMapMode:Dt&&B.mapping,envMapPMREM:wt,envMapMaxLod:wt?Wt.length-1:null,envMapSize:wt?Wt[0].width:null,aoMap:It,lightMap:Vt,bumpMap:xe,normalMap:jt,displacementMap:He,emissiveMap:de,normalMapObjectSpace:jt&&h.normalMapType===uh,normalMapTangentSpace:jt&&h.normalMapType===kl,packedNormalMap:jt&&h.normalMapType===kl&&q2(h.normalMap.format),metalnessMap:Ye,roughnessMap:rn,anisotropy:sn,anisotropyMap:Gt,clearcoat:k,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:V,diffuseRoughness:an,diffuseRoughnessMap:tt,dispersion:fe,retroreflection:pe,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:be,sheenColorMap:dt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ut,specularIntensityMap:bt,transmission:Ft,transmissionMap:L,thicknessMap:$,gradientMap:et,opaque:h.transparent===!1&&h.blending===Ei&&h.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:gt,combine:h.combine,mapUv:Rt&&g(h.map.channel),aoMapUv:It&&g(h.aoMap.channel),lightMapUv:Vt&&g(h.lightMap.channel),bumpMapUv:xe&&g(h.bumpMap.channel),normalMapUv:jt&&g(h.normalMap.channel),displacementMapUv:He&&g(h.displacementMap.channel),emissiveMapUv:de&&g(h.emissiveMap.channel),metalnessMapUv:Ye&&g(h.metalnessMap.channel),roughnessMapUv:rn&&g(h.roughnessMap.channel),anisotropyMapUv:Gt&&g(h.anisotropyMap.channel),clearcoatMapUv:b&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(h.sheenRoughnessMap.channel),specularMapUv:Q&&g(h.specularMap.channel),specularColorMapUv:ut&&g(h.specularColorMap.channel),specularIntensityMapUv:bt&&g(h.specularIntensityMap.channel),transmissionMapUv:L&&g(h.transmissionMap.channel),thicknessMapUv:$&&g(h.thicknessMap.channel),alphaMapUv:rt&&g(h.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(jt||sn),vertexNormals:!!U.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Rt||rt),fog:!!T,useFog:h.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||U.attributes.normal===void 0&&jt===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:vt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(_t=>_t.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&h.map.isVideoTexture===!0&&Qt.getTransfer(h.map.colorSpace)===ne,decodeVideoTextureEmissive:de&&h.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(h.emissiveMap.colorSpace)===ne,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===ln,flipSided:h.side===Ie,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:kt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&h.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function M(h){let y=[];if(h.shaderID?y.push(h.shaderID):(y.push(h.customVertexShaderID),y.push(h.customFragmentShaderID)),h.defines!==void 0)for(let D in h.defines)y.push(D),y.push(h.defines[D]);return h.isRawShaderMaterial===!1&&(p(y,h),m(y,h)),y.push(h.customProgramCacheKey),y.join()}function p(h,y){h.push(y.precision),h.push(y.outputColorSpace),h.push(y.envMapMode),h.push(y.envMapPMREM),h.push(y.envMapMaxLod),h.push(y.envMapSize),h.push(y.mapUv),h.push(y.alphaMapUv),h.push(y.lightMapUv),h.push(y.aoMapUv),h.push(y.bumpMapUv),h.push(y.normalMapUv),h.push(y.displacementMapUv),h.push(y.emissiveMapUv),h.push(y.metalnessMapUv),h.push(y.roughnessMapUv),h.push(y.anisotropyMapUv),h.push(y.clearcoatMapUv),h.push(y.clearcoatNormalMapUv),h.push(y.clearcoatRoughnessMapUv),h.push(y.diffuseRoughnessMapUv),h.push(y.iridescenceMapUv),h.push(y.iridescenceThicknessMapUv),h.push(y.sheenColorMapUv),h.push(y.sheenRoughnessMapUv),h.push(y.specularMapUv),h.push(y.specularColorMapUv),h.push(y.specularIntensityMapUv),h.push(y.transmissionMapUv),h.push(y.thicknessMapUv),h.push(y.combine),h.push(y.fogExp2),h.push(y.sizeAttenuation),h.push(y.morphTargetsCount),h.push(y.numSunLights),h.push(y.numDirLights),h.push(y.numPointLights),h.push(y.numSpotLights),h.push(y.numSpotLightMaps),h.push(y.numHemiLights),h.push(y.numRectAreaLights),h.push(y.numSunLightShadows),h.push(y.numDirLightShadows),h.push(y.numPointLightShadows),h.push(y.numSpotLightShadows),h.push(y.numSpotLightShadowsWithMaps),h.push(y.numLightProbeGrids),h.push(y.shadowMapType),h.push(y.toneMapping),h.push(y.numClippingPlanes),h.push(y.numClipIntersection),h.push(y.depthPacking)}function m(h,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function w(h){let y=f[h.type],D;if(y){let R=zn[y];D=wh.clone(R.uniforms)}else D=h.uniforms;return D}function I(h,y){let D=u.get(y);return D!==void 0?++D.usedTimes:(D=new W2(i,y,h,r),l.push(D),u.set(y,D)),D}function E(h){if(--h.usedTimes===0){let y=l.indexOf(h);l[y]=l[l.length-1],l.pop(),u.delete(h.cacheKey),h.destroy()}}function A(h){o.remove(h)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:w,acquireProgram:I,releaseProgram:E,releaseShaderCache:A,programs:l,dispose:S}}function J2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Z2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wh(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,_,M,p,m){let w=i[t];return w===void 0?(w={id:f.id,object:f,geometry:g,material:_,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:m},i[t]=w):(w.id=f.id,w.object=f,w.geometry=g,w.material=_,w.materialVariant=a(f),w.groupOrder=M,w.renderOrder=f.renderOrder,w.z=p,w.group=m),t++,w}function c(f,g,_,M,p,m,w){w.reversedDepth===!0&&(p=-p);let I=o(f,g,_,M,p,m);_.transmission>0?n.push(I):_.transparent===!0?r.push(I):e.push(I)}function l(f,g,_,M,p,m){let w=o(f,g,_,M,p,m);_.transmission>0?n.unshift(w):_.transparent===!0?r.unshift(w):e.unshift(w)}function u(f,g){e.length>1&&e.sort(f||Z2),n.length>1&&n.sort(g||Gh),r.length>1&&r.sort(g||Gh)}function d(){for(let f=t,g=i.length;f<g;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function $2(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new Wh,i.set(n,[a])):r>=s.length?(a=new Wh,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function K2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Jt};break;case"SpotLight":e={position:new O,direction:new O,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Q2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j2=0;function t_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e_(i){let t=new K2,e=Q2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new O,s=new ie,a=new ie;function o(l){let u=0,d=0,f=0,g=0,_=0,M=0,p=0,m=0,w=0,I=0,E=0,A=0,S=0,h=0,y=0,D=0;l.sort(t_);for(let F=0,C=l.length;F<C;F++){let T=l[F],U=T.color,z=T.intensity,P=T.distance,B=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ci?B=T.shadow.map.texture:B=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=U.r*z,d+=U.g*z,f+=U.b*z;else if(T.isSunLight){let J=t.get(T);if(J.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,Z=e.get(T);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[_]=Z,n.sunShadowMap[_]=B;let ct=q.getViewportCount();for(let vt=0;vt<ct;vt++)n.sunShadowMatrix[M+vt]=q.getMatrix(vt),n.sunShadowCascade[M+vt]=q._cascadeData[vt];M+=ct,_++}n.sun[g]=J,g++}else if(T.isDirectionalLight){let J=t.get(T);if(J.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,Z=e.get(T);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=T.shadow.matrix,A++}n.directional[p]=J,p++}else if(T.isSpotLight){let J=t.get(T);J.position.setFromMatrixPosition(T.matrixWorld),J.color.copy(U).multiplyScalar(z),J.distance=P,J.coneCos=Math.cos(T.angle),J.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),J.decay=T.decay,n.spot[w]=J;let q=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,q.updateMatrices(T),T.castShadow&&D++),n.spotLightMatrix[w]=q.matrix,T.castShadow){let Z=e.get(T);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,n.spotShadow[w]=Z,n.spotShadowMap[w]=B,h++}w++}else if(T.isRectAreaLight){let J=t.get(T);J.color.copy(U).multiplyScalar(z),J.halfWidth.set(T.width*.5,0,0),J.halfHeight.set(0,T.height*.5,0),n.rectArea[I]=J,I++}else if(T.isPointLight){let J=t.get(T);if(J.color.copy(T.color).multiplyScalar(T.intensity),J.distance=T.distance,J.decay=T.decay,T.castShadow){let q=T.shadow,Z=e.get(T);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,Z.shadowCameraNear=q.camera.near,Z.shadowCameraFar=q.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=T.shadow.matrix,S++}n.point[m]=J,m++}else if(T.isHemisphereLight){let J=t.get(T);J.skyColor.copy(T.color).multiplyScalar(z),J.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[E]=J,E++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==w||R.rectAreaLength!==I||R.hemiLength!==E||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==h||R.numSpotMaps!==y)&&(n.sun.length=g,n.directional.length=p,n.spot.length=w,n.rectArea.length=I,n.point.length=m,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,R.sunLength=g,R.directionalLength=p,R.pointLength=m,R.spotLength=w,R.rectAreaLength=I,R.hemiLength=E,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=h,R.numSpotMaps=y,n.version=j2++)}function c(l,u){let d=0,f=0,g=0,_=0,M=0,p=0,m=u.matrixWorldInverse;for(let w=0,I=l.length;w<I;w++){let E=l[w];if(E.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),d++}else if(E.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),f++}else if(E.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),_++}else if(E.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let A=n.point[g];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),g++}else if(E.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Xh(i){let t=new e_(i),e=[],n=[],r=[];function s(d){u.camera=d,e.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function n_(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Xh(i),t.set(r,[o])):s>=a.length?(o=new Xh(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`,s_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],a_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],qh=new ie,zs=new O,nu=new O;function o_(i,t,e){let n=new Yi,r=new zt,s=new zt,a=new ue,o=new oo,c=new co,l={},u=e.maxTextureSize,d={[Ai]:Ie,[Ie]:Ai,[ln]:ln},f=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:i_,fragmentShader:r_}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let _=new ze;_.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ye(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let m=this.type;this.render=function(S,h,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===G0&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ji),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let T=m!==this.type;T&&h.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=S.length;U<z;U++){let P=S[U],B=P.shadow;if(B===void 0){Ut("WebGLShadowMap:",P,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let J=B.getFrameExtents();r.multiply(J),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,B.mapSize.y=s.y));let q=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||T===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ur){if(P.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $e(r.x,r.y,{format:Ci,type:Sn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),B.map.texture.name=P.name+".shadowMap",B.map.depthTexture=new jn(r.x,r.y,un),B.map.depthTexture.name=P.name+".shadowMapDepth",B.map.depthTexture.format=Nn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=le,B.map.depthTexture.magFilter=le}else P.isPointLight?(B.map=new Hs(r.x),B.map.depthTexture=new Ss(r.x,Mn)):(B.map=new $e(r.x,r.y),B.map.depthTexture=new jn(r.x,r.y,Mn)),B.map.depthTexture.name=P.name+".shadowMap",B.map.depthTexture.format=Nn,this.type===Cs?(B.map.depthTexture.compareFunction=q?Bl:Ol,B.map.depthTexture.minFilter=Pe,B.map.depthTexture.magFilter=Pe):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=le,B.map.depthTexture.magFilter=le);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();P.isPointLight!==!0&&B.updateMatrices(P,y);let ct=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let vt=0;vt<Z;vt++){let Ot=B.getCamera(vt);if(P.isPointLight){let G=B.camera,at=B.matrix,it=P.distance||G.far;it!==G.far&&(G.far=it,G.updateProjectionMatrix()),zs.setFromMatrixPosition(P.matrixWorld),G.position.copy(zs),nu.copy(G.position),nu.add(s_[vt]),G.up.copy(a_[vt]),G.lookAt(nu),G.updateMatrixWorld(),at.makeTranslation(-zs.x,-zs.y,-zs.z),qh.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B._frustum.setFromProjectionMatrix(qh,G.coordinateSystem,G.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(B.map),i.clear());let G=B.getViewport(vt);a.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),C.viewport(a)}n=B.getFrustum(vt),E(h,y,Ot,P,ct,this.type)}B.isPointLightShadow!==!0&&this.type===Ur&&w(B,y),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,R,F)};function w(S,h){let y=t.update(M);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new $e(r.x,r.y,{format:Ci,type:Sn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(h,null,y,f,M,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(h,null,y,g,M,null)}function I(S,h,y,D){let R=null,F=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)R=F;else if(R=y.isPointLight===!0?c:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let C=R.uuid,T=h.uuid,U=l[C];U===void 0&&(U={},l[C]=U);let z=U[T];z===void 0&&(z=R.clone(),U[T]=z,h.addEventListener("dispose",A)),R=z}if(R.visible=h.visible,R.wireframe=h.wireframe,D===Ur?R.side=h.shadowSide!==null?h.shadowSide:h.side:R.side=h.shadowSide!==null?h.shadowSide:d[h.side],R.alphaMap=h.alphaMap,R.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,R.map=h.map,R.clipShadows=h.clipShadows,R.clippingPlanes=h.clippingPlanes,R.clipIntersection=h.clipIntersection,R.displacementMap=h.displacementMap,R.displacementScale=h.displacementScale,R.displacementBias=h.displacementBias,R.wireframeLinewidth=h.wireframeLinewidth,R.linewidth=h.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=i.properties.get(R);C.light=y}return R}function E(S,h,y,D,R,F){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Ur)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let U=t.update(S),z=S.material;if(Array.isArray(z)){let P=U.groups;for(let B=0,J=P.length;B<J;B++){let q=P[B],Z=z[q.materialIndex];if(Z&&Z.visible){let ct=I(S,Z,D,F);S.onBeforeShadow(i,S,h,y,U,ct,q),i.renderBufferDirect(y,null,U,ct,S,q),S.onAfterShadow(i,S,h,y,U,ct,q)}}}else if(z.visible){let P=I(S,z,D,F);S.onBeforeShadow(i,S,h,y,U,P,null),i.renderBufferDirect(y,null,U,P,S,null),S.onAfterShadow(i,S,h,y,U,P,null)}}let T=S.children;for(let U=0,z=T.length;U<z;U++)E(T[U],h,y,D,R,F)}function A(S){S.target.removeEventListener("dispose",A);for(let y in l){let D=l[y],R=S.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function c_(i,t){function e(){let L=!1,$=new ue,et=null,rt=new ue(0,0,0,0);return{setMask:function(mt){et!==mt&&!L&&(i.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){L=mt},setClear:function(mt,gt,kt,nt,Wt){Wt===!0&&(mt*=nt,gt*=nt,kt*=nt),$.set(mt,gt,kt,nt),rt.equals($)===!1&&(i.clearColor(mt,gt,kt,nt),rt.copy($))},reset:function(){L=!1,et=null,rt.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,et=null,rt=null,mt=null;return{setReversed:function(gt){if($!==gt){let kt=t.get("EXT_clip_control");gt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),$=gt;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return $},setTest:function(gt){gt?ot(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(gt){et!==gt&&!L&&(i.depthMask(gt),et=gt)},setFunc:function(gt){if($&&(gt=yh[gt]),rt!==gt){switch(gt){case Va:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=gt}},setLocked:function(gt){L=gt},setClear:function(gt){mt!==gt&&(mt=gt,$&&(gt=1-gt),i.clearDepth(gt))},reset:function(){L=!1,et=null,rt=null,mt=null,$=!1}}}function r(){let L=!1,$=null,et=null,rt=null,mt=null,gt=null,kt=null,nt=null,Wt=null;return{setTest:function(Ct){L||(Ct?ot(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(Ct){$!==Ct&&!L&&(i.stencilMask(Ct),$=Ct)},setFunc:function(Ct,_t,Xt){(et!==Ct||rt!==_t||mt!==Xt)&&(i.stencilFunc(Ct,_t,Xt),et=Ct,rt=_t,mt=Xt)},setOp:function(Ct,_t,Xt){(gt!==Ct||kt!==_t||nt!==Xt)&&(i.stencilOp(Ct,_t,Xt),gt=Ct,kt=_t,nt=Xt)},setLocked:function(Ct){L=Ct},setClear:function(Ct){Wt!==Ct&&(i.clearStencil(Ct),Wt=Ct)},reset:function(){L=!1,$=null,et=null,rt=null,mt=null,gt=null,kt=null,nt=null,Wt=null}}}let s=new e,a=new n,o=new r,c={},l=new WeakMap,u={},d={},f={},g=new WeakMap,_=[],M=null,p=!1,m=null,w=null,I=null,E=null,A=null,S=null,h=null,y=new Jt(0,0,0),D=0,R=!1,F=null,C=null,T=null,U=null,z=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=J>=2);let Z=null,ct={},vt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),G=new ue().fromArray(vt),at=new ue().fromArray(Ot);function it(L,$,et,rt){let mt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(L,gt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<et;kt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D($+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return gt}let st={};st[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(Sr),jt(!1),He(gl),ot(i.CULL_FACE),Vt(Ji);function ot(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function X(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Zt(L,$){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[L]===$?!1:(i.bindFramebuffer(L,$),f[L]=$,!0)}function Rt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function St(L,$){let et=_,rt=!1;if(L){et=g.get($),et===void 0&&(et=[],g.set($,et));let mt=L.textures;if(et.length!==mt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,kt=mt.length;gt<kt;gt++)et[gt]=i.COLOR_ATTACHMENT0+gt;et.length=mt.length,rt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,rt=!0);rt&&i.drawBuffers(et)}function Dt(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let wt={[Zi]:i.FUNC_ADD,[W0]:i.FUNC_SUBTRACT,[X0]:i.FUNC_REVERSE_SUBTRACT};wt[q0]=i.MIN,wt[Y0]=i.MAX;let It={[J0]:i.ZERO,[wo]:i.ONE,[Z0]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[eh]:i.SRC_ALPHA_SATURATE,[j0]:i.DST_COLOR,[K0]:i.DST_ALPHA,[$0]:i.ONE_MINUS_SRC_COLOR,[Ps]:i.ONE_MINUS_SRC_ALPHA,[th]:i.ONE_MINUS_DST_COLOR,[Q0]:i.ONE_MINUS_DST_ALPHA,[nh]:i.CONSTANT_COLOR,[ih]:i.ONE_MINUS_CONSTANT_COLOR,[rh]:i.CONSTANT_ALPHA,[sh]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(L,$,et,rt,mt,gt,kt,nt,Wt,Ct){if(L===Ji){p===!0&&(X(i.BLEND),p=!1);return}if(p===!1&&(ot(i.BLEND),p=!0),L!==Rs){if(L!==m||Ct!==R){if((w!==Zi||A!==Zi)&&(i.blendEquation(i.FUNC_ADD),w=Zi,A=Zi),Ct)switch(L){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _l:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",L);break}I=null,E=null,S=null,h=null,y.set(0,0,0),D=0,m=L,R=Ct}return}mt=mt||$,gt=gt||et,kt=kt||rt,($!==w||mt!==A)&&(i.blendEquationSeparate(wt[$],wt[mt]),w=$,A=mt),(et!==I||rt!==E||gt!==S||kt!==h)&&(i.blendFuncSeparate(It[et],It[rt],It[gt],It[kt]),I=et,E=rt,S=gt,h=kt),(nt.equals(y)===!1||Wt!==D)&&(i.blendColor(nt.r,nt.g,nt.b,Wt),y.copy(nt),D=Wt),m=L,R=!1}function xe(L,$){L.side===ln?X(i.CULL_FACE):ot(i.CULL_FACE);let et=L.side===Ie;$&&(et=!et),jt(et),L.blending===Ei&&L.transparent===!1?Vt(Ji):Vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let rt=L.stencilWrite;o.setTest(rt),rt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function He(L){L!==V0?(ot(i.CULL_FACE),L!==C&&(L===gl?i.cullFace(i.BACK):L===H0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),C=L}function de(L){L!==T&&(B&&i.lineWidth(L),T=L)}function Ye(L,$,et){L?(ot(i.POLYGON_OFFSET_FILL),(U!==$||z!==et)&&(U=$,z=et,a.getReversed()&&($=-$,et=-et),i.polygonOffset($,et))):X(i.POLYGON_OFFSET_FILL)}function rn(L){L?ot(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function sn(L){L===void 0&&(L=i.TEXTURE0+P-1),Z!==L&&(i.activeTexture(L),Z=L)}function k(L,$,et){et===void 0&&(Z===null?et=i.TEXTURE0+P-1:et=Z);let rt=ct[et];rt===void 0&&(rt={type:void 0,texture:void 0},ct[et]=rt),(rt.type!==L||rt.texture!==$)&&(Z!==et&&(i.activeTexture(et),Z=et),i.bindTexture(L,$||st[L]),rt.type=L,rt.texture=$)}function an(){let L=ct[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function ht(){try{i.texSubImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function be(){try{i.texSubImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function b(){try{i.texStorage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function x(){try{i.texStorage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function V(){try{i.texImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function tt(){try{i.texImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function j(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function lt(L,$){d[L]!==$&&(i.pixelStorei(L,$),d[L]=$)}function dt(L){G.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),G.copy(L))}function K(L){at.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),at.copy(L))}function Q(L,$){let et=l.get($);et===void 0&&(et=new WeakMap,l.set($,et));let rt=et.get(L);rt===void 0&&(rt=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,rt,rt),et.set(L,rt))}function ut(L,$,et){let mt=l.get($).get(L);c[mt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,et),c[mt]=et)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Z=null,ct={},f={},c={},g=new WeakMap,_=[],M=null,p=!1,m=null,w=null,I=null,E=null,A=null,S=null,h=null,y=new Jt(0,0,0),D=0,R=!1,F=null,C=null,T=null,U=null,z=null,G.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ot,disable:X,bindFramebuffer:Zt,getBoundFramebuffer:Rt,drawBuffers:St,useProgram:Dt,setBlending:Vt,setMaterial:xe,setFlipSided:jt,setCullFace:He,setLineWidth:de,setPolygonOffset:Ye,setScissorTest:rn,activeTexture:sn,bindTexture:k,unbindTexture:an,compressedTexImage2D:fe,compressedTexImage3D:pe,texImage2D:V,texImage3D:tt,pixelStorei:lt,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:ut,texStorage2D:b,texStorage3D:x,texSubImage2D:ht,texSubImage3D:be,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Gt,scissor:dt,viewport:K,reset:bt}}function l_(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new zt,u=new WeakMap,d=new Set,f,g=new WeakMap,_=new Set,M=new FinalizationRegistry(b=>_.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,x){return p?new OffscreenCanvas(b,x):wr("canvas")}function w(b,x,V){let tt=1,j=Gt(b);if((j.width>V||j.height>V)&&(tt=V/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let lt=Math.floor(tt*j.width),dt=Math.floor(tt*j.height);f===void 0&&(f=m(lt,dt));let K=x?m(lt,dt):f;return K.width=lt,K.height=dt,K.getContext("2d").drawImage(b,0,0,lt,dt),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+dt+")."),K}else return"data"in b&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function I(b){return b.type===un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function E(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,x,V,tt,j,lt=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let dt;tt&&(dt=t.get("EXT_texture_norm16"),dt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8),V===i.UNSIGNED_SHORT&&dt&&(K=dt.R16_EXT),V===i.SHORT&&dt&&(K=dt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),x===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8),V===i.UNSIGNED_SHORT&&dt&&(K=dt.RG16_EXT),V===i.SHORT&&dt&&(K=dt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_SHORT&&dt&&(K=dt.RGB16_EXT),V===i.SHORT&&dt&&(K=dt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let Q=lt?us:Qt.getTransfer(j);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=Q===ne?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&dt&&(K=dt.RGBA16_EXT),V===i.SHORT&&dt&&(K=dt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function h(b,x){let V;return b?x===null||x===Mn||x===$i?V=i.DEPTH24_STENCIL8:x===un?V=i.DEPTH32F_STENCIL8:x===kr&&(V=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Mn||x===$i?V=i.DEPTH_COMPONENT24:x===un?V=i.DEPTH_COMPONENT32F:x===kr&&(V=i.DEPTH_COMPONENT16),V}function y(b,x){return I(b)===!0||b.isFramebufferTexture&&b.minFilter!==le&&b.minFilter!==Pe?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function D(b){let x=new WeakRef(b);n.get(b).__ref=x,_.add(x),M.register(b,x,x)}function R(b){let x=n.get(b).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function F(b){T(b.target)}function C(b){U(b.target)}function T(b){b.removeEventListener("dispose",F),R(b),P(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&d.delete(b)}function U(b){b.removeEventListener("dispose",C),R(b),J(b)}function z(){for(let b of _){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?U(x):T(x))}_.clear(),d.clear()}function P(b){let x=n.get(b);if(x.__webglInit===void 0)return;let V=b.source,tt=g.get(V);if(tt){let j=tt[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(b),Object.keys(tt).length===0&&g.delete(V)}n.remove(b)}function B(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let V=b.source,tt=g.get(V);delete tt[x.__cacheKey],a.memory.textures--}function J(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let V=b.depthTexture;if(V&&V.renderTarget===b&&T(V),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let lt=0;lt<x.__webglFramebuffer[j].length;lt++)i.deleteFramebuffer(x.__webglFramebuffer[j][lt]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let tt=b.textures;for(let j=0,lt=tt.length;j<lt;j++){let dt=n.get(tt[j]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(b)}let q=0;function Z(){q=0}function ct(){return q}function vt(b){q=b}function Ot(){let b=q;return b>=r.maxTextures&&Ut("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,b}function G(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function at(b,x){let V=n.get(b);if(b.isVideoTexture&&be(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&V.__version!==b.version){let tt=b.image;if(tt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(V,b,x);return}}else b.isExternalTexture&&(V.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function it(b,x){let V=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){Vt(V,b,x);return}else b.isExternalTexture&&(V.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function st(b,x){let V=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){Vt(V,b,x);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function ot(b,x){let V=n.get(b);if(b.version>0&&V.__version!==b.version){xe(V,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}let X={[Gi]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},Zt={[le]:i.NEAREST,[bo]:i.NEAREST_MIPMAP_NEAREST,[Rl]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[ch]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Rt={[dh]:i.NEVER,[zl]:i.ALWAYS,[fh]:i.LESS,[Ol]:i.LEQUAL,[ph]:i.EQUAL,[Bl]:i.GEQUAL,[mh]:i.GREATER,[gh]:i.NOTEQUAL};function St(b,x){let V=x.magFilter,tt=x.minFilter;if(x.type===un&&x.format!==Nn&&x.format!==On&&t.has("OES_texture_float_linear")===!1&&((V!==le||tt!==le&&tt!==bo)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=le,tt=tt!==le&&tt!==Pe&&x.mipmaps.length>0?bo:le),i.texParameteri(b,i.TEXTURE_WRAP_S,X[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,X[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,X[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Zt[V]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Zt[tt]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===le||x.minFilter!==Rl&&x.minFilter!==ii||x.type===un&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Dt(b,x){let V=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",F),D(x));let tt=x.source,j=g.get(tt);j===void 0&&(j={},g.set(tt,j));let lt=G(x);if(lt!==b.__cacheKey){j[lt]===void 0&&(j[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[lt].usedTimes++;let dt=j[b.__cacheKey];dt!==void 0&&(j[b.__cacheKey].usedTimes--,dt.usedTimes===0&&B(x)),b.__cacheKey=lt,b.__webglTexture=j[lt].texture}return V}function wt(b,x,V){return Math.floor(Math.floor(b/V)/x)}function It(b,x,V,tt){let lt=b.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,tt,x.data);else{lt.sort((bt,L)=>bt.start-L.start);let dt=0;for(let bt=1;bt<lt.length;bt++){let L=lt[dt],$=lt[bt],et=L.start+L.count,rt=wt($.start,x.width,4),mt=wt(L.start,x.width,4);$.start<=et+1&&rt===mt&&wt($.start+$.count-1,x.width,4)===rt?L.count=Math.max(L.count,$.start+$.count-L.start):(++dt,lt[dt]=$)}lt.length=dt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let bt=0,L=lt.length;bt<L;bt++){let $=lt[bt],et=Math.floor($.start/4),rt=Math.ceil($.count/4),mt=et%x.width,gt=Math.floor(et/x.width),kt=rt,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,mt,gt,kt,nt,V,tt,x.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function Vt(b,x,V){let tt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=i.TEXTURE_3D);let j=Dt(b,x),lt=x.source;e.bindTexture(tt,b.__webglTexture,i.TEXTURE0+V);let dt=n.get(lt);if(lt.version!==dt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let nt=Qt.getPrimaries(Qt.workingColorSpace),Wt=x.colorSpace===hn?null:Qt.getPrimaries(x.colorSpace),Ct=x.colorSpace===hn||nt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=w(x.image,!1,r.maxTextureSize);Q=Ft(x,Q);let ut=s.convert(x.format,x.colorSpace),bt=s.convert(x.type),L=S(x.internalFormat,ut,bt,x.normalized,x.colorSpace,x.isVideoTexture);St(tt,x);let $,et=x.mipmaps,rt=x.isVideoTexture!==!0,mt=dt.__version===void 0||j===!0,gt=lt.dataReady,kt=y(x,Q);if(x.isDepthTexture)L=h(x.format===On,x.type),mt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ut,bt,null));else if(x.isDataTexture)if(et.length>0){rt&&mt&&e.texStorage2D(i.TEXTURE_2D,kt,L,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)$=et[nt],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,$.width,$.height,ut,bt,$.data):e.texImage2D(i.TEXTURE_2D,nt,L,$.width,$.height,0,ut,bt,$.data);x.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(i.TEXTURE_2D,kt,L,Q.width,Q.height),gt&&It(x,Q,ut,bt)):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ut,bt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,L,et[0].width,et[0].height,Q.depth);for(let nt=0,Wt=et.length;nt<Wt;nt++)if($=et[nt],x.format!==wn)if(ut!==null)if(rt){if(gt)if(x.layerUpdates.size>0){let Ct=Zl($.width,$.height,x.format,x.type);for(let _t of x.layerUpdates){let Xt=$.data.subarray(_t*Ct/$.data.BYTES_PER_ELEMENT,(_t+1)*Ct/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,_t,$.width,$.height,1,ut,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,Q.depth,ut,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,L,$.width,$.height,Q.depth,0,$.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,Q.depth,ut,bt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,L,$.width,$.height,Q.depth,0,ut,bt,$.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(i.TEXTURE_2D,kt,L,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)$=et[nt],x.format!==wn?ut!==null?rt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,$.width,$.height,ut,$.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,L,$.width,$.height,0,$.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,$.width,$.height,ut,bt,$.data):e.texImage2D(i.TEXTURE_2D,nt,L,$.width,$.height,0,ut,bt,$.data)}else if(x.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,L,Q.width,Q.height,Q.depth),gt)if(x.layerUpdates.size>0){let nt=Zl(Q.width,Q.height,x.format,x.type);for(let Wt of x.layerUpdates){let Ct=Q.data.subarray(Wt*nt/Q.data.BYTES_PER_ELEMENT,(Wt+1)*nt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,Q.width,Q.height,1,ut,bt,Ct)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,bt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ut,bt,Q.data);else if(x.isData3DTexture)rt?(mt&&e.texStorage3D(i.TEXTURE_3D,kt,L,Q.width,Q.height,Q.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,bt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ut,bt,Q.data);else if(x.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(i.TEXTURE_2D,kt,L,Q.width,Q.height);else{let nt=Q.width,Wt=Q.height;for(let Ct=0;Ct<kt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,L,nt,Wt,0,ut,bt,null),nt>>=1,Wt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==nt){nt.appendChild(Q),d.add(x),nt.onpaint=Xt=>{let Me=Xt.changedElements;for(let pn of d)Me.includes(pn.image)&&(pn.needsUpdate=!0)},nt.requestPaint();return}let Wt;try{Wt=nt.getElementImageDefaultSize(Q)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;nt.requestPaint();return}let Ct=Math.ceil(Wt.width),_t=Math.ceil(Wt.height);if(Ct===0||_t===0)return;(mt||b.__width!==Ct||b.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Ct,b.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ct,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&mt){let nt=Gt(et[0]);e.texStorage2D(i.TEXTURE_2D,kt,L,nt.width,nt.height)}for(let nt=0,Wt=et.length;nt<Wt;nt++)$=et[nt],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ut,bt,$):e.texImage2D(i.TEXTURE_2D,nt,L,ut,bt,$);x.generateMipmaps=!1}else if(rt){if(mt){let nt=Gt(Q);e.texStorage2D(i.TEXTURE_2D,kt,L,nt.width,nt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,bt,Q)}else e.texImage2D(i.TEXTURE_2D,0,L,ut,bt,Q);I(x)&&x.mipmapsAutoUpdate===!0&&E(tt),dt.__version=lt.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function xe(b,x,V){if(x.image.length!==6)return;let tt=Dt(b,x),j=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+V);let lt=n.get(j);if(j.version!==lt.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let dt=Qt.getPrimaries(Qt.workingColorSpace),K=x.colorSpace===hn?null:Qt.getPrimaries(x.colorSpace),Q=x.colorSpace===hn||dt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ut=x.isCompressedTexture||x.image[0].isCompressedTexture,bt=x.image[0]&&x.image[0].isDataTexture,L=[];for(let _t=0;_t<6;_t++)!ut&&!bt?L[_t]=w(x.image[_t],!0,r.maxCubemapSize):L[_t]=bt?x.image[_t].image:x.image[_t],L[_t]=Ft(x,L[_t]);let $=L[0],et=s.convert(x.format,x.colorSpace),rt=s.convert(x.type),mt=S(x.internalFormat,et,rt,x.normalized,x.colorSpace),gt=x.isVideoTexture!==!0,kt=lt.__version===void 0||tt===!0,nt=j.dataReady,Wt=y(x,$);St(i.TEXTURE_CUBE_MAP,x);let Ct;if(x.isDepthTexture){if(mt=h(x.format===On,x.type),kt)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,$.width,$.height,0,et,rt,null)}else if(ut){gt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,$.width,$.height);for(let _t=0;_t<6;_t++){Ct=L[_t].mipmaps;for(let Xt=0;Xt<Ct.length;Xt++){let Me=Ct[Xt];x.format!==wn?et!==null?gt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,Me.width,Me.height,et,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,mt,Me.width,Me.height,0,Me.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,Me.width,Me.height,et,rt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,mt,Me.width,Me.height,0,et,rt,Me.data)}}}else{if(Ct=x.mipmaps,gt&&kt){Ct.length>0&&Wt++;let _t=Gt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,L[_t].width,L[_t].height,et,rt,L[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,L[_t].width,L[_t].height,0,et,rt,L[_t].data);for(let Xt=0;Xt<Ct.length;Xt++){let pn=Ct[Xt].image[_t].image;gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,pn.width,pn.height,et,rt,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,mt,pn.width,pn.height,0,et,rt,pn.data)}}else{gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,et,rt,L[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,et,rt,L[_t]);for(let Xt=0;Xt<Ct.length;Xt++){let Me=Ct[Xt];gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,et,rt,Me.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,mt,et,rt,Me.image[_t])}}}I(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),lt.__version=j.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function jt(b,x,V,tt,j,lt){let dt=s.convert(V.format,V.colorSpace),K=s.convert(V.type),Q=S(V.internalFormat,dt,K,V.normalized,V.colorSpace),ut=n.get(x),bt=n.get(V);if(bt.__renderTarget=x,!ut.__hasExternalTextures){let L=Math.max(1,x.width>>lt),$=Math.max(1,x.height>>lt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,Q,L,$,x.depth,0,dt,K,null):e.texImage2D(j,lt,Q,L,$,0,dt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,bt.__webglTexture,0,pe(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,bt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(b,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let tt=x.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,lt=h(x.stencilBuffer,j),dt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(x),lt,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(x),lt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,lt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,b)}else{let tt=x.textures;for(let j=0;j<tt.length;j++){let lt=tt[j],dt=s.convert(lt.format,lt.colorSpace),K=s.convert(lt.type),Q=S(lt.internalFormat,dt,K,lt.normalized,lt.colorSpace);ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(x),Q,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(b,x,V){let tt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(x.depthTexture);j.__renderTarget=x;let lt=tt?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||lt.width!==x.width||lt.height!==x.height)&&(lt.width=x.width,lt.height=x.height,x.depthTexture.needsUpdate=!0),tt?ot(x.depthTexture,0):at(x.depthTexture,0);let dt=j.__webglTexture,K=pe(x),Q=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ut=x.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Nn)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,Q,dt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ut,Q,dt,0);else if(x.depthTexture.format===On)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,Q,dt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ut,Q,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(b){let x=n.get(b),V=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let tt=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=tt}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let tt=0;tt<6;tt++)de(x.__webglFramebuffer[tt],b,tt);else b.texture.mipmaps.length>0?de(x.__webglFramebuffer[0],b,0):de(x.__webglFramebuffer,b,0);else if(V){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=i.createRenderbuffer(),He(x.__webglDepthbuffer[tt],b,!1);else{let j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),He(x.__webglDepthbuffer,b,!1);else{let j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(b,x,V){let tt=n.get(b);x!==void 0&&jt(tt.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ye(b)}function sn(b){let x=b.texture,V=n.get(b),tt=n.get(x);b.addEventListener("dispose",C),D(b);let j=b.textures,lt=b.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=x.version,a.memory.textures++),lt){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let Q=0;Q<x.mipmaps.length;Q++)V.__webglFramebuffer[K][Q]=i.createFramebuffer()}else V.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)V.__webglFramebuffer[K]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(dt)for(let K=0,Q=j.length;K<Q;K++){let ut=n.get(j[K]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ht(b)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Q=j[K];V.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let ut=s.convert(Q.format,Q.colorSpace),bt=s.convert(Q.type),L=S(Q.internalFormat,ut,bt,Q.normalized,Q.colorSpace,b.isXRRenderTarget===!0),$=pe(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,V.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),He(V.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),St(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)jt(V.__webglFramebuffer[K][Q],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else jt(V.__webglFramebuffer[K],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);I(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let K=0,Q=j.length;K<Q;K++){let ut=j[K],bt=n.get(ut),L=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(L=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,bt.__webglTexture),St(L,ut),jt(V.__webglFramebuffer,b,ut,i.COLOR_ATTACHMENT0+K,L,0),I(ut)&&E(L)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(K=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,tt.__webglTexture),St(K,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)jt(V.__webglFramebuffer[Q],b,x,i.COLOR_ATTACHMENT0,K,Q);else jt(V.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,K,0);I(x)?E(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Ye(b)}function k(b){let x=b.textures;for(let V=0,tt=x.length;V<tt;V++){let j=x[V];if(I(j)&&j.mipmapsAutoUpdate===!0){let lt=A(b),dt=n.get(j).__webglTexture;e.bindTexture(lt,dt),E(lt),e.unbindTexture()}}}let an=[];function fe(b){if(b.samples>0){if(ht(b)===!1){let x=b.textures,V=b.width,tt=b.height,j=i.COLOR_BUFFER_BIT,lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(b),K=x.length>1;if(K)for(let ut=0;ut<x.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ut=0;ut<x.length;ut++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let bt=n.get(x[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,j,i.NEAREST),c===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+ut),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&an.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ut=0;ut<x.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let bt=n.get(x[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function pe(b){return Math.min(r.maxSamples,b.samples)}function ht(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function be(b){let x=a.render.frame;u.get(b)!==x&&(u.set(b,x),b.update())}function Ft(b,x){let V=b.colorSpace,tt=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||V!==ls&&V!==hn&&(Qt.getTransfer(V)===ne?(tt!==wn||j!==je)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",V)),x}function Gt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Ot,this.resetTextureUnits=Z,this.getTextureUnits=ct,this.setTextureUnits=vt,this.setTexture2D=at,this.setTexture2DArray=it,this.setTexture3D=st,this.setTextureCube=ot,this.rebindTextures=rn,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=ht,this.dispose=z}function u_(i,t){function e(n,r=hn){let s,a=Qt.getTransfer(r);if(n===je)return i.UNSIGNED_BYTE;if(n===Eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===To)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pl)return i.BYTE;if(n===Il)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Ao)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Ul)return i.RGB;if(n===wn)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===Ds||n===Ns||n===Us||n===Fs)if(a===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Lo||n===Do||n===No)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Io)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Fo||n===ko||n===Oo||n===Bo||n===ks||n===zo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Uo||n===Fo)return a===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ko)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oo)return s.COMPRESSED_R11_EAC;if(n===Bo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ks)return s.COMPRESSED_RG11_EAC;if(n===zo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Jo||n===Zo||n===$o||n===Ko||n===Qo||n===jo||n===tc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===nc||n===ic)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ec)return a===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===sc||n===Os||n===ac)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===rc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Os)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ws(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ge({vertexShader:h_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Un{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,g=null,_=null,M=typeof XRWebGLBinding<"u",p=new uu,m={},w=e.getContextAttributes(),I=null,E=null,A=[],S=[],h=new zt,y=null,D=null,R=new Oe;R.viewport=new ue;let F=new Oe;F.viewport=new ue;let C=[R,F],T=new Mo,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let at=A[G];return at===void 0&&(at=new Er,A[G]=at),at.getTargetRaySpace()},this.getControllerGrip=function(G){let at=A[G];return at===void 0&&(at=new Er,A[G]=at),at.getGripSpace()},this.getHand=function(G){let at=A[G];return at===void 0&&(at=new Er,A[G]=at),at.getHandSpace()};function P(G){let at=S.indexOf(G.inputSource);if(at===-1)return;let it=A[at];it!==void 0&&(it.update(G.inputSource,G.frame,l||a),it.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",J);for(let G=0;G<A.length;G++){let at=S[G];at!==null&&(S[G]=null,A[G].disconnect(at))}U=null,z=null,p.reset();for(let G in m)delete m[G];if(t.setRenderTarget(I),g=null,f=null,d=null,r=null,E=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(h.width,h.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(I=t.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",B),r.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(h),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,st=null,ot=null;w.depth&&(ot=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=w.stencil?On:Nn,st=w.stencil?$i:Mn);let X={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(X),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new $e(f.textureWidth,f.textureHeight,{format:wn,type:je,depthTexture:new jn(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let it={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,it),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new $e(g.framebufferWidth,g.framebufferHeight,{format:wn,type:je,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ot.setContext(r),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(G){for(let at=0;at<G.removed.length;at++){let it=G.removed[at],st=S.indexOf(it);st>=0&&(S[st]=null,A[st].disconnect(it))}for(let at=0;at<G.added.length;at++){let it=G.added[at],st=S.indexOf(it);if(st===-1){for(let X=0;X<A.length;X++)if(X>=S.length){S.push(it),st=X;break}else if(S[X]===null){S[X]=it,st=X;break}if(st===-1)break}let ot=A[st];ot&&ot.connect(it)}}function q(G,at){at===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(at.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let at=G.near,it=G.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(it=p.depthFar)),T.near=F.near=R.near=at,T.far=F.far=R.far=it,(U!==T.near||z!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),U=T.near,z=T.far),T.layers.mask=G.layers.mask|6,R.layers.mask=T.layers.mask&-5,F.layers.mask=T.layers.mask&-3;let st=G.parent,ot=T.cameras;q(T,st);for(let X=0;X<ot.length;X++)q(ot[X],st);T.projectionMatrix.copy(R.projectionMatrix),T.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,T,st)};function Z(G,at,it){it===null?G.matrix.copy(at.matrixWorld):(G.matrix.copy(it.matrixWorld),G.matrix.invert(),G.matrix.multiply(at.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(at.projectionMatrix),G.projectionMatrixInverse.copy(at.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ar*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(T)},this.getCameraTexture=function(G){return m[G]};let ct=null;function vt(G,at){if(u=at.getViewerPose(l||a),_=at,u!==null){let it=u.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let st=!1;it.length!==T.cameras.length&&(T.cameras.length=0,st=!0);for(let Rt=0;Rt<it.length;Rt++){let St=it[Rt],Dt=null;if(g!==null)Dt=g.getViewport(St);else{let It=d.getViewSubImage(f,St);Dt=It.viewport,Rt===0&&(t.setRenderTargetTextures(E,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(E))}let wt=C[Rt];wt===void 0&&(wt=new Oe,wt.layers.enable(Rt),wt.viewport=new ue,C[Rt]=wt),wt.matrix.fromArray(St.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(St.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Rt===0&&(T.matrix.copy(wt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),st===!0&&T.cameras.push(wt)}let ot=r.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Rt=d.getDepthInformation(it[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,r.renderState)}if(ot&&ot.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Rt=0;Rt<it.length;Rt++){let St=it[Rt].camera;if(St){let Dt=m[St];Dt||(Dt=new ws,m[St]=Dt);let wt=d.getCameraImage(St);Dt.sourceTexture=wt}}}}for(let it=0;it<A.length;it++){let st=S[it],ot=A[it];st!==null&&ot!==void 0&&ot.update(st,at,l||a)}ct&&ct(G,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}let Ot=new Yh;Ot.setAnimationLoop(vt),this.setAnimationLoop=function(G){ct=G},this.dispose=function(){}}},f_=new ie,id=new Ht;id.set(-1,0,0,0,1,0,0,0,1);function p_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ql(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,w,I,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&g(p,m,E)):m.isMeshMatcapMaterial?(s(p,m),_(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),M(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,w,I):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ie&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ie&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=t.get(m),I=w.envMap,E=w.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(id),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,w,I){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=I*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,w){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ie&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let w=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function m_(i,t,e,n){let r={},s={};function a(w,I){let E=I.program;n.uniformBlockBinding(w,E,r[w.id])}function o(w,I){let E=r[w.id];E===void 0&&(_(w),E=c(w),r[w.id]=E,w.addEventListener("dispose",p));let A=I.program;n.updateUBOMapping(w,A);let S=t.render.frame;s[w.id]!==S&&(l(w),s[w.id]=S)}function c(w){let I=i.createBuffer(),E=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function l(w){let I=r[w.id],E=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let S=0,h=E.length;S<h;S++){let y=E[S];if(Array.isArray(y))for(let D=0,R=y.length;D<R;D++)u(y[D],S,D,A);else u(y,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,I,E,A){if(f(w,I,E,A)===!0){let S=w.__offset,h=w.value;if(Array.isArray(h)){let y=0;for(let D=0;D<h.length;D++){let R=h[D],F=M(R,!0);d(R,w.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(h,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,w.__data)}}function d(w,I,E){typeof w=="number"||typeof w=="boolean"?I[E]=w:w.isMatrix3?(I[E]=w.elements[0],I[E+1]=w.elements[1],I[E+2]=w.elements[2],I[E+3]=0,I[E+4]=w.elements[3],I[E+5]=w.elements[4],I[E+6]=w.elements[5],I[E+7]=0,I[E+8]=w.elements[6],I[E+9]=w.elements[7],I[E+10]=w.elements[8],I[E+11]=0):ArrayBuffer.isView(w)?I.set(w.subarray(0,I.length-E),E):w.toArray(I,E)}function f(w,I,E,A){let S=w.value,h=I+"_"+E;if(Array.isArray(S)){A[h]===void 0&&(A[h]=[]);let y=A[h],D=!1;for(let R=0;R<S.length;R++)g(S[R],y,R)===!0&&(D=!0);return D}return g(S,A,h)}function g(w,I,E){if(I[E]===void 0)return typeof w=="number"||typeof w=="boolean"?I[E]=w:ArrayBuffer.isView(w)?I[E]=w.slice():I[E]=w.clone(),!0;{let A=I[E];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return I[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(A.equals(w)===!1)return A.copy(w),!0}}return!1}function _(w){let I=w.uniforms,E=0,A=16;for(let h=0,y=I.length;h<y;h++){let D=Array.isArray(I[h])?I[h]:[I[h]];for(let R=0,F=D.length;R<F;R++){let C=D[R],T=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(I[h])||Array.isArray(C.value),z=E;for(let B=0,J=T.length;B<J;B++){let q=T[B],Z=M(q,U),ct=E%A,vt=ct%Z.boundary,Ot=ct+vt;E+=vt,Ot!==0&&A-Ot<Z.storage&&(E+=A-Ot),B===0&&(z=E),E+=Z.storage}let P=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new P((E-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}let S=E%A;return S>0&&(E+=A-S),w.__size=E,w.__cache={},this}function M(w,I){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",w),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(w){let I=w.target;I.removeEventListener("dispose",p),i.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function m(){for(let w in r)i.deleteBuffer(r[w]);r={},s={}}return{bind:a,update:o,dispose:m}}var g_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function __(){return Bn===null&&(Bn=new Pr(g_,16,16,Ci,Sn),Bn.name="DFG_LUT",Bn.minFilter=Pe,Bn.magFilter=Pe,Bn.wrapS=In,Bn.wrapT=In,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var fc=class{constructor(t={}){let{canvas:e=_h(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:g=je}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=g,p=new Set([Po,Ro,Co]),m=new Set([je,Mn,kr,$i,Eo,To]),w=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,h=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,C=null,T=null,U=null,z=null;this._outputColorSpace=Le;let P=0,B=0,J=null,q=-1,Z=null,ct=new ue,vt=new ue,Ot=null,G=new Jt(0),at=0,it=e.width,st=e.height,ot=1,X=null,Zt=null,Rt=new ue(0,0,it,st),St=new ue(0,0,it,st),Dt=!1,wt=new Yi,It=new eo,Vt=!1,xe=!1,jt=new ie,He=new O,de=new ue,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function sn(){return J===null?ot:1}let k=n;function an(v,N){return e.getContext(v,N)}let fe,pe,ht,be,Ft,Gt,b,x,V,tt,j,lt,dt,K,Q,ut,bt,L,$,et,rt,mt,gt;try{let v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",_t,!1),k===null){let N="webgl2";if(k=an(N,v),k===null)throw an(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(v){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Nt("WebGLRenderer: "+v.message),v}function kt(){fe=new Cg(k),fe.init(),rt=new u_(k,fe),pe=new _g(k,fe,t,rt),ht=new c_(k,fe),pe.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),T=k.createFramebuffer(),U=k.createFramebuffer(),z=k.createFramebuffer(),be=new Ig(k),Ft=new J2,Gt=new l_(k,fe,ht,Ft,pe,rt,be),b=new Tg(R),x=new Pp(k),mt=new mg(k,x),V=new Rg(k,x,be,mt),tt=new Dg(k,V,x,mt,be),L=new Lg(k,pe,Gt),Q=new xg(Ft),j=new Y2(R,b,fe,pe,mt,Q),lt=new p_(R,Ft),dt=new $2,K=new n_(fe),bt=new pg(R,b,ht,tt,_,c),ut=new o_(R,tt,pe),gt=new m_(k,be,pe,ht),$=new gg(k,fe,be),et=new Pg(k,fe,be),be.programs=j.programs,R.capabilities=pe,R.extensions=fe,R.properties=Ft,R.renderLists=dt,R.shadowMap=ut,R.state=ht,R.info=be}M!==je&&(D=new Ug(M,e.width,e.height,o,r,s));let nt=new hu(R,k);this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let v=fe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=fe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(v){v===void 0||v===ot||(ot=v,this.setSize(it,st,!1))},this.getSize=function(v){return v.set(it,st)},this.setSize=function(v,N,Y=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}it=v,st=N,e.width=Math.floor(v*ot),e.height=Math.floor(N*ot),Y===!0&&(e.style.width=v+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(it*ot,st*ot).floor()},this.setDrawingBufferSize=function(v,N,Y){it=v,st=N,ot=Y,e.width=Math.floor(v*Y),e.height=Math.floor(N*Y),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,N)},this.setEffects=function(v){if(M===je){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ct)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,N,Y,H){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,N,Y,H),ht.viewport(ct.copy(Rt).multiplyScalar(sn()).round())},this.getScissor=function(v){return v.copy(St)},this.setScissor=function(v,N,Y,H){v.isVector4?St.set(v.x,v.y,v.z,v.w):St.set(v,N,Y,H),ht.scissor(vt.copy(St).multiplyScalar(sn()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(v){ht.setScissorTest(Dt=v)},this.setOpaqueSort=function(v){X=v},this.setTransparentSort=function(v){Zt=v},this.getClearColor=function(v){return v.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,Y=!0){let H=0;if(v){let W=!1;if(J!==null){let ft=J.texture.format;W=p.has(ft)}if(W){let ft=J.texture.type,At=m.has(ft),pt=bt.getClearColor(),Mt=bt.getClearAlpha(),Lt=pt.r,Bt=pt.g,Kt=pt.b;At?(w[0]=Lt,w[1]=Bt,w[2]=Kt,w[3]=Mt,k.clearBufferuiv(k.COLOR,0,w)):(I[0]=Lt,I[1]=Bt,I[2]=Kt,I[3]=Mt,k.clearBufferiv(k.COLOR,0,I))}else H|=k.COLOR_BUFFER_BIT}N&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),C=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),D!==null&&D.dispose(),bt.dispose(),dt.dispose(),K.dispose(),Gt.dispose(),Ft.dispose(),b.dispose(),tt.dispose(),V.dispose(),mt.dispose(),gt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Qu),nt.removeEventListener("sessionend",ju),Ui.stop()};function Wt(v){v.preventDefault(),ds("WebGLRenderer: Context Lost."),F=!0}function Ct(){ds("WebGLRenderer: Context Restored."),F=!1;let v=be.autoReset,N=ut.enabled,Y=ut.autoUpdate,H=ut.needsUpdate,W=ut.type;kt(),be.autoReset=v,ut.enabled=N,ut.autoUpdate=Y,ut.needsUpdate=H,ut.type=W}function _t(v){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Xt(v){let N=v.target;N.removeEventListener("dispose",Xt),Me(N)}function Me(v){pn(v),Ft.remove(v)}function pn(v){let N=Ft.get(v).programs;N!==void 0&&(N.forEach(function(Y){j.releaseProgram(Y)}),(v.isShaderMaterial||v.isNodeMaterial)&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,Y,H,W,ft){N===null&&(N=Ye);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,pt=Rf(v,N,Y,H,W);ht.setMaterial(H,At);let Mt=Y.index,Lt=1;if(H.wireframe===!0){if(Mt=V.getWireframeAttribute(Y),Mt===void 0)return;Lt=2}let Bt=Y.drawRange,Kt=Y.attributes.position,Tt=Bt.start*Lt,Yt=(Bt.start+Bt.count)*Lt;ft!==null&&(Tt=Math.max(Tt,ft.start*Lt),Yt=Math.min(Yt,(ft.start+ft.count)*Lt)),Mt!==null?(Tt=Math.max(Tt,0),Yt=Math.min(Yt,Mt.count)):Kt!=null&&(Tt=Math.max(Tt,0),Yt=Math.min(Yt,Kt.count));let me=Yt-Tt;if(me<0||me===1/0)return;mt.setup(W,H,pt,Y,Mt);let ae,re=$;if(Mt!==null&&(ae=x.get(Mt),re=et,re.setIndex(ae)),W.isMesh)H.wireframe===!0?(ht.setLineWidth(H.wireframeLinewidth*sn()),re.setMode(k.LINES)):re.setMode(k.TRIANGLES);else if(W.isLine){let Ne=H.linewidth;Ne===void 0&&(Ne=1),ht.setLineWidth(Ne*sn()),W.isLineSegments?re.setMode(k.LINES):W.isLineLoop?re.setMode(k.LINE_LOOP):re.setMode(k.LINE_STRIP)}else W.isPoints?re.setMode(k.POINTS):W.isSprite&&re.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))re.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ne=W._multiDrawStarts,Et=W._multiDrawCounts,Ge=W._multiDrawCount,ee=Mt?x.get(Mt).bytesPerElement:1,Fi=Ft.get(H).currentProgram.getUniforms();for(let Ue=0;Ue<Ge;Ue++)Fi.setValue(k,"_gl_DrawID",Ue),re.render(Ne[Ue]/ee,Et[Ue])}else if(W.isInstancedMesh)re.renderInstances(Tt,me,W.count);else if(Y.isInstancedBufferGeometry){let Ne=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,Ne);re.renderInstances(Tt,me,Et)}else re.render(Tt,me)};function Ku(v,N,Y,H){C!==null&&v.isNodeMaterial&&C.setObject(H,v),Vt===!0&&Q.setState(v,Y,!1),v.transparent===!0&&v.side===ln&&v.forceSinglePass===!1?(v.side=Ie,v.needsUpdate=!0,Kr(v,N,H),v.side=Ai,v.needsUpdate=!0,Kr(v,N,H),v.side=ln):Kr(v,N,H)}this.compile=function(v,N,Y=null){Y===null&&(Y=v),C!==null&&C.renderStart(v,N,Y),S=K.get(Y),S.init(N),y.push(S),Y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),v!==Y&&v.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),xe=this.localClippingEnabled,Vt=Q.init(this.clippingPlanes,xe),Vt===!0&&Q.setGlobalState(this.clippingPlanes,N),C!==null&&ut.render(S.state.shadowsArray,Y,N);let H=new Set;return v.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){let pt=ft[At];Ku(pt,Y,N,W),H.add(pt)}else Ku(ft,Y,N,W),H.add(ft)}),S=y.pop(),C!==null&&C.renderEnd(),H},this.compileAsync=function(v,N,Y=null){let H=this.compile(v,N,Y);return new Promise(W=>{function ft(){if(H.forEach(function(At){let Mt=Ft.get(At).currentProgram;(Mt===void 0||Mt.isReady())&&H.delete(At)}),H.size===0){W(v);return}setTimeout(ft,10)}fe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Oc=null;function Tf(v){Oc&&Oc(v)}function Qu(){Ui.stop()}function ju(){Ui.start()}let Ui=new Yh;Ui.setAnimationLoop(Tf),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(v){Oc=v,nt.setAnimationLoop(v),v===null?Ui.stop():Ui.start()},nt.addEventListener("sessionstart",Qu),nt.addEventListener("sessionend",ju),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;C!==null&&C.renderStart(v,N);let Y=nt.enabled===!0&&nt.isPresenting===!0,H=D!==null&&(J===null||Y)&&D.begin(R,J);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,N,J),S=K.get(v,y.length),S.init(N),S.state.textureUnits=Gt.getTextureUnits(),y.push(S),jt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?It.setFromArrayCamera(N):wt.setFromProjectionMatrix(jt,cn,N.reversedDepth),xe=this.localClippingEnabled,Vt=Q.init(this.clippingPlanes,xe),A=dt.get(v,h.length),A.init(),h.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Bc(At,N,-1/0,R.sortObjects)}Bc(v,N,0,R.sortObjects),A.finish(),C!==null&&C.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(X,Zt),rn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,rn&&bt.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&Q.beginShadows();let W=S.state.shadowsArray;if(ut.render(W,v,N),Vt===!0&&Q.endShadows(),(H&&D.hasRenderPass())===!1){let At=A.opaque,pt=A.transmissive;if(S.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(pt.length>0)for(let Lt=0,Bt=Mt.length;Lt<Bt;Lt++){let Kt=Mt[Lt];e0(At,pt,v,Kt)}rn&&bt.render(v);for(let Lt=0,Bt=Mt.length;Lt<Bt;Lt++){let Kt=Mt[Lt];t0(A,v,Kt,Kt.viewport)}}else pt.length>0&&e0(At,pt,v,N),rn&&bt.render(v),t0(A,v,N)}J!==null&&B===0&&(Gt.updateMultisampleRenderTarget(J),Gt.updateRenderTargetMipmap(J)),H&&D.end(R),v.isScene===!0&&v.onAfterRender(R,v,N),mt.resetDefaultState(),q=-1,Z=null,y.pop(),y.length>0?(S=y[y.length-1],Gt.setTextureUnits(S.state.textureUnits),Vt===!0&&Q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,h.pop(),h.length>0?A=h[h.length-1]:A=null,C!==null&&C.renderEnd()};function Bc(v,N,Y,H){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)Y=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let At=N.isArrayCamera?It:wt;if(!v.frustumCulled||v.intersectsFrustum(At)){H&&de.setFromMatrixPosition(v.matrixWorld).applyMatrix4(jt);let pt=tt.update(v),Mt=v.material;Mt.visible&&A.push(v,pt,Mt,Y,de.z,null,N)}}else if(v.isMesh||v.isLine||v.isPoints){let At=N.isArrayCamera?It:wt;if(!v.frustumCulled||v.intersectsFrustum(At)){let pt=tt.update(v),Mt=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),de.copy(v.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),de.copy(pt.boundingSphere.center)),de.applyMatrix4(v.matrixWorld).applyMatrix4(jt)),Array.isArray(Mt)){let Lt=pt.groups;for(let Bt=0,Kt=Lt.length;Bt<Kt;Bt++){let Tt=Lt[Bt],Yt=Mt[Tt.materialIndex];Yt&&Yt.visible&&A.push(v,pt,Yt,Y,de.z,Tt,N)}}else Mt.visible&&A.push(v,pt,Mt,Y,de.z,null,N)}}}let ft=v.children;for(let At=0,pt=ft.length;At<pt;At++)Bc(ft[At],N,Y,H)}function t0(v,N,Y,H){let{opaque:W,transmissive:ft,transparent:At}=v;S.setupLightsView(Y),Vt===!0&&Q.setGlobalState(R.clippingPlanes,Y),H&&ht.viewport(ct.copy(H)),W.length>0&&ra(W,N,Y),ft.length>0&&ra(ft,N,Y),At.length>0&&ra(At,N,Y),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function e0(v,N,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Tt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new $e(1,1,{generateMipmaps:!0,type:Tt?Sn:je,minFilter:ii,samples:Math.max(4,pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ft=S.state.transmissionRenderTarget[H.id],At=H.viewport||ct;ft.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(G),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),rn&&bt.render(Y);let Bt=R.toneMapping;R.toneMapping=kn;let Kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Vt===!0&&Q.setGlobalState(R.clippingPlanes,H),ra(v,Y,H),Gt.updateMultisampleRenderTarget(ft),Gt.updateRenderTargetMipmap(ft),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Yt=0,me=N.length;Yt<me;Yt++){let ae=N[Yt],{object:re,geometry:Ne,material:Et,group:Ge}=ae;if(Et.side===ln&&re.layers.test(H.layers)){let ee=Et.side;Et.side=Ie,Et.needsUpdate=!0,n0(re,Y,H,Ne,Et,Ge),Et.side=ee,Et.needsUpdate=!0,Tt=!0}}Tt===!0&&(Gt.updateMultisampleRenderTarget(ft),Gt.updateRenderTargetMipmap(ft))}R.setRenderTarget(pt,Mt,Lt),R.setClearColor(G,at),Kt!==void 0&&(H.viewport=Kt),R.toneMapping=Bt}function ra(v,N,Y){let H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ft=v.length;W<ft;W++){let At=v[W],{object:pt,geometry:Mt,group:Lt}=At,Bt=At.material;Bt.allowOverride===!0&&H!==null&&(Bt=H),pt.layers.test(Y.layers)&&n0(pt,N,Y,Mt,Bt,Lt)}}function n0(v,N,Y,H,W,ft){C!==null&&W.isNodeMaterial&&C.setObject(v,W),v.onBeforeRender(R,N,Y,H,W,ft),v.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),W.onBeforeRender(R,N,Y,H,v,ft),W.transparent===!0&&W.side===ln&&W.forceSinglePass===!1?(W.side=Ie,W.needsUpdate=!0,R.renderBufferDirect(Y,N,H,W,v,ft),W.side=Ai,W.needsUpdate=!0,R.renderBufferDirect(Y,N,H,W,v,ft),W.side=ln):R.renderBufferDirect(Y,N,H,W,v,ft),v.onAfterRender(R,N,Y,H,W,ft)}function i0(v){let N=0;for(let Y of v)Y.texture!==null&&N++;return N}function Kr(v,N,Y){N.isScene!==!0&&(N=Ye);let H=Ft.get(v),W=S.state.lights,ft=S.state.shadowsArray,At=W.state.version,pt=j.getParameters(v,W.state,ft,N,Y,S.state.lightProbeGridArray),Mt=j.getProgramCacheKey(pt),Lt=H.programs;H.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Bt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;H.envMap=b.get(v.envMap||H.environment,Bt),H.envMapRotation=H.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Lt===void 0&&(v.addEventListener("dispose",Xt),Lt=new Map,H.programs=Lt,H.programVariants=new Map);let Kt=Lt.get(Mt);if(Kt!==void 0){if(H.currentProgram===Kt&&H.lightsStateVersion===At)return s0(v,pt),Kt}else pt.uniforms=j.getUniforms(v),C!==null&&v.isNodeMaterial&&C.build(v,Y,pt),v.onBeforeCompile(pt,R),Kt=j.acquireProgram(pt,Mt),Lt.set(Mt,Kt),H.uniforms=pt.uniforms;let Tt=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Tt.clippingPlanes=Q.uniform),s0(v,pt),H.needsLights=If(v),H.lightsStateVersion=At,H.needsLights&&(Tt.ambientLightColor.value=W.state.ambient,Tt.sunLights.value=W.state.sun,Tt.sunLightShadows.value=W.state.sunShadow,Tt.directionalLights.value=W.state.directional,Tt.directionalLightShadows.value=W.state.directionalShadow,Tt.spotLights.value=W.state.spot,Tt.spotLightShadows.value=W.state.spotShadow,Tt.rectAreaLights.value=W.state.rectArea,Tt.ltc_1.value=W.state.rectAreaLTC1,Tt.ltc_2.value=W.state.rectAreaLTC2,Tt.pointLights.value=W.state.point,Tt.pointLightShadows.value=W.state.pointShadow,Tt.hemisphereLights.value=W.state.hemi,Tt.sunShadowMatrix.value=W.state.sunShadowMatrix,Tt.sunShadowCascade.value=W.state.sunShadowCascade,Tt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Tt.spotLightMatrix.value=W.state.spotLightMatrix,Tt.spotLightMap.value=W.state.spotLightMap,Tt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=i0(S.state.lightProbeGridArray),H.currentProgram=Kt,H.uniformsList=null,Kt}function Cf(v,N,Y,H,W){let ft=Ft.get(v),At=ft.currentProgram.id+","+H+","+W,pt=ft.programVariants.get(At);return pt===void 0?(pt=Kr(v,N,Y),ft.programVariants.set(At,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=W),pt}function r0(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Or.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function s0(v,N){let Y=Ft.get(v);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Rf(v,N,Y,H,W){N.isScene!==!0&&(N=Ye),Gt.resetTextureUnits();let ft=N.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,pt=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Qt.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Lt=b.get(H.envMap||At,Mt),Bt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Kt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!Y.morphAttributes.position,Yt=!!Y.morphAttributes.normal,me=!!Y.morphAttributes.color,ae=kn;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ae=R.toneMapping);let re=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ne=re!==void 0?re.length:0,Et=Ft.get(H),Ge=S.state.lights;if(Vt===!0&&(xe===!0||v!==Z)){let oe=v===Z&&H.id===q;Q.setState(H,v,oe)}let ee=!1,Fi=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Ge.state.version||W.isBatchedMesh&&Et.batching===!1||!W.isBatchedMesh&&Et.batching===!0||W.isBatchedMesh&&Et.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Et.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Et.instancing===!1||!W.isInstancedMesh&&Et.instancing===!0||W.isSkinnedMesh&&Et.skinning===!1||!W.isSkinnedMesh&&Et.skinning===!0||W.isInstancedMesh&&Et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Et.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Et.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Et.instancingMorph===!1&&W.morphTexture!==null||Et.envMap!==Lt||H.fog===!0&&Et.fog!==ft||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==Bt||Et.vertexTangents!==Kt||Et.morphTargets!==Tt||Et.morphNormals!==Yt||Et.morphColors!==me||Et.morphTargetsCount!==Ne||Et.numLightProbeGrids!==i0(S.state.lightProbeGridArray)?ee=!0:(Et.outputColorSpace!==pt||Et.toneMapping!==ae)&&(Fi=!0):(ee=!0,Et.__version=H.version);let Ue=Et.currentProgram;(ee===!0||Fi===!0)&&(Ue=Fi===!0?Cf(H,N,W,pt,ae):Kr(H,N,W),C&&H.isNodeMaterial&&C.onUpdateProgram(H,Ue,Et));let sa=!1,pi=!1,ki=!1,te=Ue.getUniforms(),Re=Et.uniforms;if(ht.useProgram(Ue.program)&&(sa=!0,pi=!0,ki=!0),H.id!==q&&(q=H.id,pi=!0),sa||Z!==v){ht.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),te.setValue(k,"projectionMatrix",v.projectionMatrix),te.setValue(k,"viewMatrix",v.matrixWorldInverse);let Ae=te.map.cameraPosition;Ae!==void 0&&Ae.setValue(k,He.setFromMatrixPosition(v.matrixWorld)),pe.logarithmicDepthBuffer&&te.setValue(k,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&te.setValue(k,"isOrthographic",v.isOrthographicCamera===!0),Z!==v&&(Z=v,pi=!0,ki=!0)}if(Et.needsLights&&(Ge.state.sunShadowMap.length>0&&te.setValue(k,"sunShadowMap",Ge.state.sunShadowMap,Gt),Ge.state.directionalShadowMap.length>0&&te.setValue(k,"directionalShadowMap",Ge.state.directionalShadowMap,Gt),Ge.state.spotShadowMap.length>0&&te.setValue(k,"spotShadowMap",Ge.state.spotShadowMap,Gt),Ge.state.pointShadowMap.length>0&&te.setValue(k,"pointShadowMap",Ge.state.pointShadowMap,Gt)),W.isSkinnedMesh){te.setOptional(k,W,"bindMatrix"),te.setOptional(k,W,"bindMatrixInverse");let oe=W.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),te.setValue(k,"boneTexture",oe.boneTexture,Gt))}W.isBatchedMesh&&(te.setOptional(k,W,"batchingTexture"),te.setValue(k,"batchingTexture",W._matricesTexture,Gt),te.setOptional(k,W,"batchingIdTexture"),te.setValue(k,"batchingIdTexture",W._indirectTexture,Gt),te.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&te.setValue(k,"batchingColorTexture",W._colorsTexture,Gt));let mn=Y.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&L.update(W,Y,Ue),(pi||Et.receiveShadow!==W.receiveShadow)&&(Et.receiveShadow=W.receiveShadow,te.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Re.envMapIntensity.value=N.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=__()),pi){if(te.setValue(k,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&Pf(Re,ki),ft&&H.fog===!0&&lt.refreshFogUniforms(Re,ft),lt.refreshMaterialUniforms(Re,H,ot,st,S.state.transmissionRenderTarget[v.id]),Et.needsLights&&Et.numLightProbeGrids>0){let oe=E,Ae=0;for(let Cn of S.state.lightProbeGridArray)Cn.texture!==null&&(oe.textures[Ae]=Cn.texture,oe.min[Ae]=Cn.boundingBox.min,oe.max[Ae]=Cn.boundingBox.max,oe.resolution[Ae]=Cn.resolution,oe.intensity[Ae]=Cn.intensity,Ae++);for(let Cn in oe)oe[Cn].length=Ae;Re.probesSH.value=oe.textures,Re.probesMin.value=oe.min,Re.probesMax.value=oe.max,Re.probesResolution.value=oe.resolution,Re.probesIntensity.value=oe.intensity}Or.upload(k,r0(Et),Re,Gt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Or.upload(k,r0(Et),Re,Gt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&te.setValue(k,"center",W.center),te.setValue(k,"modelViewMatrix",W.modelViewMatrix),te.setValue(k,"normalMatrix",W.normalMatrix),te.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let oe=H.uniformsGroups;for(let Ae=0,Cn=oe.length;Ae<Cn;Ae++){let o0=oe[Ae];gt.update(o0,Ue),gt.bind(o0,Ue)}}return Ue}function Pf(v,N){v.ambientLightColor.needsUpdate=N,v.sunLights.needsUpdate=N,v.sunLightShadows.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function If(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(v,N,Y){let H=Ft.get(v);H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ft.get(v.texture).__webglTexture=N,Ft.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let Y=Ft.get(v);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,Y=0){J=v,P=N,B=Y;let H=null,W=!1,ft=!1;if(v){let pt=Ft.get(v);if(pt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(k.FRAMEBUFFER,pt.__webglFramebuffer),ct.copy(v.viewport),vt.copy(v.scissor),Ot=v.scissorTest,ht.viewport(ct),ht.scissor(vt),ht.setScissorTest(Ot),q=-1;return}else if(pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(v);else if(pt.__hasExternalTextures)Gt.rebindTextures(v,Ft.get(v.texture).__webglTexture,Ft.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Bt=v.depthTexture;if(pt.__boundDepthTexture!==Bt){if(Bt!==null&&Ft.has(Bt)&&(v.width!==Bt.image.width||v.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(v)}}let Mt=v.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);let Lt=Ft.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Lt[N])?H=Lt[N][Y]:H=Lt[N],W=!0):v.samples>0&&Gt.useMultisampledRTT(v)===!1?H=Ft.get(v).__webglMultisampledFramebuffer:Array.isArray(Lt)?H=Lt[Y]:H=Lt,ct.copy(v.viewport),vt.copy(v.scissor),Ot=v.scissorTest}else ct.copy(Rt).multiplyScalar(ot).round(),vt.copy(St).multiplyScalar(ot).round(),Ot=Dt;if(Y!==0&&(H=T),ht.bindFramebuffer(k.FRAMEBUFFER,H)&&ht.drawBuffers(v,H),ht.viewport(ct),ht.scissor(vt),ht.setScissorTest(Ot),W){let pt=Ft.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,Y)}else if(ft){let pt=N;for(let Mt=0;Mt<v.textures.length;Mt++){let Lt=Ft.get(v.textures[Mt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Mt,Lt.__webglTexture,Y,pt)}}else if(v!==null&&Y!==0){let pt=Ft.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,Y)}q=-1};function a0(v){let N=Ft.get(v);return(N.__readFormat!==v.format||N.__readType!==v.type)&&(N.__readFormat=v.format,N.__readType=v.type,N.__formatReadable=pe.textureFormatReadable(v.format),N.__typeReadable=pe.textureTypeReadable(v.type)),N}this.readRenderTargetPixels=function(v,N,Y,H,W,ft,At,pt=0){if(!(v&&v.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Lt=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,Mt);try{let Bt=v.textures[pt],Kt=Bt.format,Tt=Bt.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt);let Yt=a0(Bt);if(Yt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-H&&Y>=0&&Y<=v.height-W&&k.readPixels(N,Y,H,W,rt.convert(Kt),rt.convert(Tt),ft)}finally{ht.bindFramebuffer(k.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(v,N,Y,H,W,ft,At,pt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=v.width-H&&Y>=0&&Y<=v.height-W){let Lt=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,Mt);let Bt=v.textures[pt],Kt=Bt.format,Tt=Bt.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt);let Yt=a0(Bt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.bufferData(k.PIXEL_PACK_BUFFER,ft.byteLength,k.STREAM_READ),k.readPixels(N,Y,H,W,rt.convert(Kt),rt.convert(Tt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);let ae=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await vh(k,ae,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ft),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(me),k.deleteSync(ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(v.image.width*H),ft=Math.floor(v.image.height*H),At=N!==null?N.x:0,pt=N!==null?N.y:0;Gt.setTexture2D(v,0),ht.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,At,pt,W,ft),ht.unbindTexture()},this.copyTextureToTexture=function(v,N,Y=null,H=null,W=0,ft=0){let At,pt,Mt,Lt,Bt,Kt,Tt,Yt,me,ae=v.isCompressedTexture?v.mipmaps[ft]:v.image;if(Y!==null)At=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,Lt=Y.min.x,Bt=Y.min.y,Kt=Y.isBox3?Y.min.z:0;else{let te=Math.pow(2,-W);At=Math.floor(v.width*te),pt=Math.floor(v.height*te),v.isDataArrayTexture?Mt=ae.depth:v.isData3DTexture?Mt=Math.floor(ae.depth*te):Mt=1,Lt=0,Bt=0,Kt=0}H!==null?(Tt=H.x,Yt=H.y,me=H.z):(Tt=0,Yt=0,me=0);let re=rt.convert(N.format),Ne=rt.convert(N.type),Et;N.isData3DTexture?(Gt.setTexture3D(N,0),Et=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),Et=k.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),Et=k.TEXTURE_2D),ht.activeTexture(k.TEXTURE0),ht.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let Ge=ht.getParameter(k.UNPACK_ROW_LENGTH),ee=ht.getParameter(k.UNPACK_IMAGE_HEIGHT),Fi=ht.getParameter(k.UNPACK_SKIP_PIXELS),Ue=ht.getParameter(k.UNPACK_SKIP_ROWS),sa=ht.getParameter(k.UNPACK_SKIP_IMAGES);ht.pixelStorei(k.UNPACK_ROW_LENGTH,ae.width),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ae.height),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,Lt),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Bt),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);let pi=v.isDataArrayTexture||v.isData3DTexture,ki=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let te=Ft.get(v),Re=Ft.get(N),mn=Ft.get(te.__renderTarget),oe=Ft.get(Re.__renderTarget);ht.bindFramebuffer(k.READ_FRAMEBUFFER,mn.__webglFramebuffer),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let Ae=0;Ae<Mt;Ae++)pi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(v).__webglTexture,W,Kt+Ae),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(N).__webglTexture,ft,me+Ae)),k.blitFramebuffer(Lt,Bt,Lt+At,Bt+pt,Tt,Yt,Tt+At,Yt+pt,k.DEPTH_BUFFER_BIT,k.NEAREST);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||v.isRenderTargetTexture||Ft.has(v)){let te=Ft.get(v),Re=Ft.get(N);ht.bindFramebuffer(k.READ_FRAMEBUFFER,U),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let mn=0;mn<Mt;mn++)pi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,te.__webglTexture,W,Kt+mn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,te.__webglTexture,W),ki?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Re.__webglTexture,ft,me+mn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Re.__webglTexture,ft),W!==0?k.blitFramebuffer(Lt,Bt,Lt+At,Bt+pt,Tt,Yt,Tt+At,Yt+pt,k.COLOR_BUFFER_BIT,k.NEAREST):ki?k.copyTexSubImage3D(Et,ft,Tt,Yt,me+mn,Lt,Bt,At,pt):k.copyTexSubImage2D(Et,ft,Tt,Yt,Lt,Bt,At,pt);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ki?v.isDataTexture||v.isData3DTexture?k.texSubImage3D(Et,ft,Tt,Yt,me,At,pt,Mt,re,Ne,ae.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,ft,Tt,Yt,me,ae.width,ae.height,Mt,re,ae.data):k.texSubImage3D(Et,ft,Tt,Yt,me,At,pt,Mt,re,Ne,ae):v.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ft,Tt,Yt,At,pt,re,Ne,ae.data):v.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ft,Tt,Yt,ae.width,ae.height,re,ae.data):k.texSubImage2D(k.TEXTURE_2D,ft,Tt,Yt,At,pt,re,Ne,ae);ht.pixelStorei(k.UNPACK_ROW_LENGTH,Ge),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ee),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,Fi),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Ue),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,sa),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&k.generateMipmap(Et),ht.unbindTexture()},this.initRenderTarget=function(v){Ft.get(v).__webglFramebuffer===void 0&&Gt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Gt.setTextureCube(v,0):v.isData3DTexture?Gt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Gt.setTexture2DArray(v,0):Gt.setTexture2D(v,0),ht.unbindTexture()},this.resetState=function(){P=0,B=0,J=null,ht.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var fd=173.1446326846693,Li=14959787069098932e-8;var Pt=.017453292519943295;var Xr=57.29577951308232;var x_=365.24217,sd=new Date("2000-01-01T12:00:00Z"),ri=2*Math.PI,Ii=3600*(180/Math.PI),Hr=484813681109536e-20,pd=10800*60,v_=2*pd;var y_=pd/Math.PI,M_=-.17-5*Math.log10(y_);var S_=24*3600,yM=S_*1e3;var w_=695700,MM=w_/Li,pu=.996647180302104,SM=pu*pu,md=6378.1366,b_=md/Li,wM=md*pu,A_=6371,E_=88,bM=A_+E_,T_=1738.1,AM=T_/Li;var C_=1736,EM=C_/Li,TM=34/60,Lu=81.30056,Du=.0002959122082855911;var R_=8887692390113509e-25;var mu=2825345909524226e-22,gu=8459715185680659e-23,_u=1292024916781969e-23,xu=1524358900784276e-23;var CM=R_/Lu;function gd(i){if(i!==!0&&i!==!1)throw console.trace(),`Value is not boolean: ${i}`;return i}function Hn(i){if(!Number.isFinite(i))throw console.trace(),`Value is not a finite number: ${i}`;return i}function Vr(i){return i-Math.floor(i)}function P_(i,t){let e=i.x*i.x+i.y*i.y+i.z*i.z;if(Math.abs(e)<1e-8)throw"AngleBetween: first vector is too short.";let n=t.x*t.x+t.y*t.y+t.z*t.z;if(Math.abs(n)<1e-8)throw"AngleBetween: second vector is too short.";let r=(i.x*t.x+i.y*t.y+i.z*t.z)/Math.sqrt(e*n);return r<=-1?180:r>=1?0:Xr*Math.acos(r)}var xt;(function(i){i.Sun="Sun",i.Moon="Moon",i.Mercury="Mercury",i.Venus="Venus",i.Earth="Earth",i.Mars="Mars",i.Jupiter="Jupiter",i.Saturn="Saturn",i.Uranus="Uranus",i.Neptune="Neptune",i.Pluto="Pluto",i.SSB="SSB",i.EMB="EMB",i.Star1="Star1",i.Star2="Star2",i.Star3="Star3",i.Star4="Star4",i.Star5="Star5",i.Star6="Star6",i.Star7="Star7",i.Star8="Star8"})(xt||(xt={}));var I_=[xt.Star1,xt.Star2,xt.Star3,xt.Star4,xt.Star5,xt.Star6,xt.Star7,xt.Star8],L_=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];function D_(i){let t=I_.indexOf(i);return t>=0?L_[t]:null}function Nu(i){let t=D_(i);return t&&t.dist>0?t:null}var tn;(function(i){i[i.From2000=0]="From2000",i[i.Into2000=1]="Into2000"})(tn||(tn={}));var ai={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};function N_(i){var t,e,n,r,s,a,o;let c=2e3+(i-14)/x_;return c<-500?(t=(c-1820)/100,-20+32*t*t):c<500?(t=c/100,e=t*t,n=t*e,r=e*e,s=e*n,a=n*n,10583.6-1014.41*t+33.78311*e-5.952053*n-.1798452*r+.022174192*s+.0090316521*a):c<1600?(t=(c-1e3)/100,e=t*t,n=t*e,r=e*e,s=e*n,a=n*n,1574.2-556.01*t+71.23472*e+.319781*n-.8503463*r-.005050998*s+.0083572073*a):c<1700?(t=c-1600,e=t*t,n=t*e,120-.9808*t-.01532*e+n/7129):c<1800?(t=c-1700,e=t*t,n=t*e,r=e*e,8.83+.1603*t-.0059285*e+13336e-8*n-r/1174e3):c<1860?(t=c-1800,e=t*t,n=t*e,r=e*e,s=e*n,a=n*n,o=n*r,13.72-.332447*t+.0068612*e+.0041116*n-37436e-8*r+121272e-10*s-1699e-10*a+875e-12*o):c<1900?(t=c-1860,e=t*t,n=t*e,r=e*e,s=e*n,7.62+.5737*t-.251754*e+.01680668*n-.0004473624*r+s/233174):c<1920?(t=c-1900,e=t*t,n=t*e,r=e*e,-2.79+1.494119*t-.0598939*e+.0061966*n-197e-6*r):c<1941?(t=c-1920,e=t*t,n=t*e,21.2+.84493*t-.0761*e+.0020936*n):c<1961?(t=c-1950,e=t*t,n=t*e,29.07+.407*t-e/233+n/2547):c<1986?(t=c-1975,e=t*t,n=t*e,45.45+1.067*t-e/260-n/718):c<2005?(t=c-2e3,e=t*t,n=t*e,r=e*e,s=e*n,63.86+.3345*t-.060374*e+.0017275*n+651814e-9*r+2373599e-11*s):c<2050?(t=c-2e3,62.92+.32217*t+.005589*t*t):c<2150?(t=(c-1820)/100,-20+32*t*t-.5628*(2150-c)):(t=(c-1820)/100,-20+32*t*t)}var U_=N_;function ad(i){return i+U_(i)/86400}var Gn=class i{constructor(t){if(t instanceof i){this.date=t.date,this.ut=t.ut,this.tt=t.tt;return}let e=1e3*3600*24;if(t instanceof Date&&Number.isFinite(t.getTime())){this.date=t,this.ut=(t.getTime()-sd.getTime())/e,this.tt=ad(this.ut);return}if(Number.isFinite(t)){this.date=new Date(sd.getTime()+t*e),this.ut=t,this.tt=ad(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(t){let e=new i(t);for(;;){let n=t-e.tt;if(Math.abs(n)<1e-12)return e;e=e.AddDays(n)}}toString(){return this.date.toISOString()}AddDays(t){return new i(this.ut+t)}};function bn(i){return i instanceof Gn?i:new Gn(i)}function F_(i){function t(f){return f%v_*Hr}let e=i.tt/36525,n=t(128710479305e-5+e*1295965810481e-4),r=t(335779.526232+e*17395272628478e-4),s=t(107226070369e-5+e*1602961601209e-3),a=t(450160.398036-e*69628905431e-4),o=Math.sin(a),c=Math.cos(a),l=(-172064161-174666*e)*o+33386*c,u=(92052331+9086*e)*c+15377*o,d=2*(r-s+a);return o=Math.sin(d),c=Math.cos(d),l+=(-13170906-1675*e)*o-13696*c,u+=(5730336-3015*e)*c-4587*o,d=2*(r+a),o=Math.sin(d),c=Math.cos(d),l+=(-2276413-234*e)*o+2796*c,u+=(978459-485*e)*c+1374*o,d=2*a,o=Math.sin(d),c=Math.cos(d),l+=(2074554+207*e)*o-698*c,u+=(-897492+470*e)*c-291*o,o=Math.sin(n),c=Math.cos(n),l+=(1475877-3633*e)*o+11817*c,u+=(73871-184*e)*c-1924*o,{dpsi:-135e-6+l*1e-7,deps:388e-6+u*1e-7}}function _d(i){var t=i.tt/36525,e=((((-434e-10*t-576e-9)*t+.0020034)*t-1831e-7)*t-46.836769)*t+84381.406;return e/3600}var gc;function xd(i){if(!gc||Math.abs(gc.tt-i.tt)>1e-6){let t=F_(i),e=_d(i),n=e+t.deps/3600;gc={tt:i.tt,dpsi:t.dpsi,deps:t.deps,ee:t.dpsi*Math.cos(e*Pt)/15,mobl:e,tobl:n}}return gc}function k_(i,t){let e=i*Pt,n=Math.cos(e),r=Math.sin(e);return[t[0],t[1]*n-t[2]*r,t[1]*r+t[2]*n]}function O_(i,t){return k_(_d(i),t)}var B_=0;function z_(i){++B_;let t=i.tt/36525;function e(St,Dt){let wt=[],It;for(It=0;It<=Dt-St;++It)wt.push(0);return{min:St,array:wt}}function n(St,Dt,wt,It){let Vt=[];for(let xe=0;xe<=Dt-St;++xe)Vt.push(e(wt,It));return{min:St,array:Vt}}function r(St,Dt,wt){let It=St.array[Dt-St.min];return It.array[wt-It.min]}function s(St,Dt,wt,It){let Vt=St.array[Dt-St.min];Vt.array[wt-Vt.min]=It}let a,o,c,l,u,d,f,g,_,M,p,m,w,I,E,A,S,h,y,D,R,F,C,T=n(-6,6,1,4),U=n(-6,6,1,4);function z(St,Dt){return r(T,St,Dt)}function P(St,Dt){return r(U,St,Dt)}function B(St,Dt,wt){return s(T,St,Dt,wt)}function J(St,Dt,wt){return s(U,St,Dt,wt)}function q(St,Dt,wt,It,Vt){Vt(St*wt-Dt*It,Dt*wt+St*It)}function Z(St){return Math.sin(ri*St)}f=t*t,_=0,C=0,p=0,m=3422.7;var ct=Z(.19833+.05611*t),vt=Z(.27869+.04508*t),Ot=Z(.16827-.36903*t),G=Z(.34734-5.37261*t),at=Z(.10498-5.37899*t),it=Z(.42681-.41855*t),st=Z(.14943-5.37511*t);for(h=.84*ct+.31*vt+14.27*Ot+7.26*G+.28*at+.24*it,y=2.94*ct+.31*vt+14.27*Ot+9.34*G+1.12*at+.83*it,D=-6.4*ct-1.89*it,R=.21*ct+.31*vt+14.27*Ot-88.7*G-15.3*at+.24*it-1.86*st,F=h-D,g=-3332e-9*Z(.59734-5.37261*t)-539e-9*Z(.35498-5.37899*t)-64e-9*Z(.39943-5.37511*t),w=ri*Vr(.60643382+1336.85522467*t-313e-8*f)+h/Ii,I=ri*Vr(.37489701+1325.55240982*t+2565e-8*f)+y/Ii,E=ri*Vr(.99312619+99.99735956*t-44e-8*f)+D/Ii,A=ri*Vr(.25909118+1342.2278298*t-892e-8*f)+R/Ii,S=ri*Vr(.82736186+1236.85308708*t-397e-8*f)+F/Ii,u=1;u<=4;++u){switch(u){case 1:c=I,o=4,l=1.000002208;break;case 2:c=E,o=3,l=.997504612-.002495388*t;break;case 3:c=A,o=4,l=1.000002708+139.978*g;break;case 4:c=S,o=6,l=1;break;default:throw`Internal error: I = ${u}`}for(B(0,u,1),B(1,u,Math.cos(c)*l),J(0,u,0),J(1,u,Math.sin(c)*l),d=2;d<=o;++d)q(z(d-1,u),P(d-1,u),z(1,u),P(1,u),(St,Dt)=>(B(d,u,St),J(d,u,Dt)));for(d=1;d<=o;++d)B(-d,u,z(d,u)),J(-d,u,-P(d,u))}function ot(St,Dt,wt,It){for(var Vt={x:1,y:0},xe=[0,St,Dt,wt,It],jt=1;jt<=4;++jt)xe[jt]!==0&&q(Vt.x,Vt.y,z(xe[jt],jt),P(xe[jt],jt),(He,de)=>(Vt.x=He,Vt.y=de));return Vt}function X(St,Dt,wt,It,Vt,xe,jt,He){var de=ot(Vt,xe,jt,He);_+=St*de.y,C+=Dt*de.y,p+=wt*de.x,m+=It*de.x}X(13.902,14.06,-.001,.2607,0,0,0,4),X(.403,-4.01,.394,.0023,0,0,0,3),X(2369.912,2373.36,.601,28.2333,0,0,0,2),X(-125.154,-112.79,-.725,-.9781,0,0,0,1),X(1.979,6.98,-.445,.0433,1,0,0,4),X(191.953,192.72,.029,3.0861,1,0,0,2),X(-8.466,-13.51,.455,-.1093,1,0,0,1),X(22639.5,22609.07,.079,186.5398,1,0,0,0),X(18.609,3.59,-.094,.0118,1,0,0,-1),X(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),X(3.215,5.44,.192,-.0386,1,0,0,-3),X(-38.428,-38.64,.001,.6008,1,0,0,-4),X(-.393,-1.43,-.092,.0086,1,0,0,-6),X(-.289,-1.59,.123,-.0053,0,1,0,4),X(-24.42,-25.1,.04,-.3,0,1,0,2),X(18.023,17.93,.007,.1494,0,1,0,1),X(-668.146,-126.98,-1.302,-.3997,0,1,0,0),X(.56,.32,-.001,-.0037,0,1,0,-1),X(-165.145,-165.06,.054,1.9178,0,1,0,-2),X(-1.877,-6.46,-.416,.0339,0,1,0,-4),X(.213,1.02,-.074,.0054,2,0,0,4),X(14.387,14.78,-.017,.2833,2,0,0,2),X(-.586,-1.2,.054,-.01,2,0,0,1),X(769.016,767.96,.107,10.1657,2,0,0,0),X(1.75,2.01,-.018,.0155,2,0,0,-1),X(-211.656,-152.53,5.679,-.3039,2,0,0,-2),X(1.225,.91,-.03,-.0088,2,0,0,-3),X(-30.773,-34.07,-.308,.3722,2,0,0,-4),X(-.57,-1.4,-.074,.0109,2,0,0,-6),X(-2.921,-11.75,.787,-.0484,1,1,0,2),X(1.267,1.52,-.022,.0164,1,1,0,1),X(-109.673,-115.18,.461,-.949,1,1,0,0),X(-205.962,-182.36,2.056,1.4437,1,1,0,-2),X(.233,.36,.012,-.0025,1,1,0,-3),X(-4.391,-9.66,-.471,.0673,1,1,0,-4),X(.283,1.53,-.111,.006,1,-1,0,4),X(14.577,31.7,-1.54,.2302,1,-1,0,2),X(147.687,138.76,.679,1.1528,1,-1,0,0),X(-1.089,.55,.021,0,1,-1,0,-1),X(28.475,23.59,-.443,-.2257,1,-1,0,-2),X(-.276,-.38,-.006,-.0036,1,-1,0,-3),X(.636,2.27,.146,-.0102,1,-1,0,-4),X(-.189,-1.68,.131,-.0028,0,2,0,2),X(-7.486,-.66,-.037,-.0086,0,2,0,0),X(-8.096,-16.35,-.74,.0918,0,2,0,-2),X(-5.741,-.04,0,-9e-4,0,0,2,2),X(.255,0,0,0,0,0,2,1),X(-411.608,-.2,0,-.0124,0,0,2,0),X(.584,.84,0,.0071,0,0,2,-1),X(-55.173,-52.14,0,-.1052,0,0,2,-2),X(.254,.25,0,-.0017,0,0,2,-3),X(.025,-1.67,0,.0031,0,0,2,-4),X(1.06,2.96,-.166,.0243,3,0,0,2),X(36.124,50.64,-1.3,.6215,3,0,0,0),X(-13.193,-16.4,.258,-.1187,3,0,0,-2),X(-1.187,-.74,.042,.0074,3,0,0,-4),X(-.293,-.31,-.002,.0046,3,0,0,-6),X(-.29,-1.45,.116,-.0051,2,1,0,2),X(-7.649,-10.56,.259,-.1038,2,1,0,0),X(-8.627,-7.59,.078,-.0192,2,1,0,-2),X(-2.74,-2.54,.022,.0324,2,1,0,-4),X(1.181,3.32,-.212,.0213,2,-1,0,2),X(9.703,11.67,-.151,.1268,2,-1,0,0),X(-.352,-.37,.001,-.0028,2,-1,0,-1),X(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),X(.36,.2,-.012,-.0043,2,-1,0,-4),X(-1.167,-1.25,.008,-.0106,1,2,0,0),X(-7.412,-6.12,.117,.0484,1,2,0,-2),X(-.311,-.65,-.032,.0044,1,2,0,-4),X(.757,1.82,-.105,.0112,1,-2,0,2),X(2.58,2.32,.027,.0196,1,-2,0,0),X(2.533,2.4,-.014,-.0212,1,-2,0,-2),X(-.344,-.57,-.025,.0036,0,3,0,-2),X(-.992,-.02,0,0,1,0,2,2),X(-45.099,-.02,0,-.001,1,0,2,0),X(-.179,-9.52,0,-.0833,1,0,2,-2),X(-.301,-.33,0,.0014,1,0,2,-4),X(-6.382,-3.37,0,-.0481,1,0,-2,2),X(39.528,85.13,0,-.7136,1,0,-2,0),X(9.366,.71,0,-.0112,1,0,-2,-2),X(.202,.02,0,0,1,0,-2,-4),X(.415,.1,0,.0013,0,1,2,0),X(-2.152,-2.26,0,-.0066,0,1,2,-2),X(-1.44,-1.3,0,.0014,0,1,-2,2),X(.384,-.04,0,0,0,1,-2,-2),X(1.938,3.6,-.145,.0401,4,0,0,0),X(-.952,-1.58,.052,-.013,4,0,0,-2),X(-.551,-.94,.032,-.0097,3,1,0,0),X(-.482,-.57,.005,-.0045,3,1,0,-2),X(.681,.96,-.026,.0115,3,-1,0,0),X(-.297,-.27,.002,-9e-4,2,2,0,-2),X(.254,.21,-.003,0,2,-2,0,-2),X(-.25,-.22,.004,.0014,1,3,0,-2),X(-3.996,0,0,4e-4,2,0,2,0),X(.557,-.75,0,-.009,2,0,2,-2),X(-.459,-.38,0,-.0053,2,0,-2,2),X(-1.298,.74,0,4e-4,2,0,-2,0),X(.538,1.14,0,-.0141,2,0,-2,-2),X(.263,.02,0,0,1,1,2,0),X(.426,.07,0,-6e-4,1,1,-2,-2),X(-.304,.03,0,3e-4,1,-1,2,0),X(-.372,-.19,0,-.0027,1,-1,-2,2),X(.418,0,0,0,0,0,4,0),X(-.33,-.04,0,0,3,0,2,0);function Zt(St,Dt,wt,It,Vt){return St*ot(Dt,wt,It,Vt).y}M=0,M+=Zt(-526.069,0,0,1,-2),M+=Zt(-3.352,0,0,1,-4),M+=Zt(44.297,1,0,1,-2),M+=Zt(-6,1,0,1,-4),M+=Zt(20.599,-1,0,1,0),M+=Zt(-30.598,-1,0,1,-2),M+=Zt(-24.649,-2,0,1,0),M+=Zt(-2,-2,0,1,-2),M+=Zt(-22.571,0,1,1,-2),M+=Zt(10.985,0,-1,1,-2),_+=.82*Z(.7736-62.5512*t)+.31*Z(.0466-125.1025*t)+.35*Z(.5785-25.1042*t)+.66*Z(.4591+1335.8075*t)+.64*Z(.313-91.568*t)+1.14*Z(.148+1331.2898*t)+.21*Z(.5918+1056.5859*t)+.44*Z(.5784+1322.8595*t)+.24*Z(.2275-5.7374*t)+.28*Z(.2965+2.6929*t)+.33*Z(.3132+6.3368*t),a=A+C/Ii;let Rt=(1.000002708+139.978*g)*(18518.511+1.189+p)*Math.sin(a)-6.24*Math.sin(3*a)+M;return{geo_eclip_lon:ri*Vr((w+_/Ii)/ri),geo_eclip_lat:Math.PI/(180*3600)*Rt,distance_au:Ii*b_/(.999953253*m)}}function vd(i,t){return[i.rot[0][0]*t[0]+i.rot[1][0]*t[1]+i.rot[2][0]*t[2],i.rot[0][1]*t[0]+i.rot[1][1]*t[1]+i.rot[2][1]*t[2],i.rot[0][2]*t[0]+i.rot[1][2]*t[1]+i.rot[2][2]*t[2]]}function Uu(i,t,e){let n=yd(t,e);return vd(n,i)}function yd(i,t){let e=i.tt/36525,n=84381.406,r=((((-951e-10*e+132851e-9)*e-.00114045)*e-1.0790069)*e+5038.481507)*e,s=((((3337e-10*e-467e-9)*e-.00772503)*e+.0512623)*e-.025754)*e+n,a=((((-56e-9*e+170663e-9)*e-.00121197)*e-2.3814292)*e+10.556403)*e;n*=Hr,r*=Hr,s*=Hr,a*=Hr;let o=Math.sin(n),c=Math.cos(n),l=Math.sin(-r),u=Math.cos(-r),d=Math.sin(-s),f=Math.cos(-s),g=Math.sin(a),_=Math.cos(a),M=_*u-l*g*f,p=_*l*c+g*f*u*c-o*g*d,m=_*l*o+g*f*u*o+c*g*d,w=-g*u-l*_*f,I=-g*l*c+_*f*u*c-o*_*d,E=-g*l*o+_*f*u*o+c*_*d,A=l*d,S=-d*u*c-o*f,h=-d*u*o+f*c;if(t===tn.Into2000)return new oi([[M,p,m],[w,I,E],[A,S,h]]);if(t===tn.From2000)return new oi([[M,w,A],[p,I,S],[m,E,h]]);throw"Invalid precess direction"}function Md(i,t,e){let n=Sd(t,e);return vd(n,i)}function Sd(i,t){let e=xd(i),n=e.mobl*Pt,r=e.tobl*Pt,s=e.dpsi*Hr,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s),f=u,g=-d*a,_=-d*o,M=d*c,p=u*a*c+o*l,m=u*o*c-a*l,w=d*l,I=u*a*l-o*c,E=u*o*l+a*c;if(t===tn.From2000)return new oi([[f,M,w],[g,p,I],[_,m,E]]);if(t===tn.Into2000)return new oi([[f,g,_],[M,p,m],[w,I,E]]);throw"Invalid precess direction"}var he=class{constructor(t,e,n,r){this.x=t,this.y=e,this.z=n,this.t=r}Length(){return Math.hypot(this.x,this.y,this.z)}},Vn=class{constructor(t,e,n,r,s,a,o){this.x=t,this.y=e,this.z=n,this.vx=r,this.vy=s,this.vz=a,this.t=o}},qs=class{constructor(t,e,n){this.lat=Hn(t),this.lon=Hn(e),this.dist=Hn(n)}},vu=class{constructor(t,e,n,r){this.ra=Hn(t),this.dec=Hn(e),this.dist=Hn(n),this.vec=r}};var oi=class{constructor(t){this.rot=t}};var yu=class{constructor(t,e,n){this.vec=t,this.elat=Hn(e),this.elon=Hn(n)}};function V_(i,t,e){let n=i.x,r=i.y*t+i.z*e,s=-i.y*e+i.z*t,a=Math.hypot(n,r),o=0;a>0&&(o=Xr*Math.atan2(r,n),o<0&&(o+=360));let c=Xr*Math.atan2(s,a),l=new he(n,r,s,i.t);return new yu(l,c,o)}function H_(i){let t=xd(i.t),e=[i.x,i.y,i.z],n=Uu(e,i.t,tn.From2000),[r,s,a]=Md(n,i.t,tn.From2000),o=new he(r,s,a,i.t),c=t.tobl*Pt;return V_(o,Math.cos(c),Math.sin(c))}function qr(i){let t=bn(i),e=z_(t),n=e.distance_au*Math.cos(e.geo_eclip_lat),r=[n*Math.cos(e.geo_eclip_lon),n*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],s=O_(t,r),a=Uu(s,t,tn.Into2000);return new he(a[0],a[1],a[2],t)}function wd(i){let t=bn(i),e=1e-5,n=t.AddDays(-e),r=t.AddDays(+e),s=qr(n),a=qr(r);return new Vn((s.x+a.x)/2,(s.y+a.y)/2,(s.z+a.z)/2,(a.x-s.x)/(2*e),(a.y-s.y)/(2*e),(a.z-s.z)/(2*e),t)}function G_(i){let t=bn(i),e=wd(t),n=1+Lu;return new Vn(e.x/n,e.y/n,e.z/n,e.vx/n,e.vy/n,e.vz/n,t)}function Wr(i,t,e){let n=1,r=0;for(let s of i){let a=0;for(let[c,l,u]of s)a+=c*Math.cos(l+t*u);let o=n*a;e&&(o%=ri),r+=o,n*=t}return r}function du(i,t){let e=1,n=0,r=0,s=0;for(let a of i){let o=0,c=0;for(let[l,u,d]of a){let f=u+t*d;o+=l*d*Math.sin(f),s>0&&(c+=l*Math.cos(f))}r+=s*n*c-e*o,n=e,e*=t,++s}return r}var Ws=365250,Mu=0,Su=1,wu=2;function bu(i){return new ci(i[0]+44036e-11*i[1]-190919e-12*i[2],-479966e-12*i[0]+.917482137087*i[1]-.397776982902*i[2],.397776982902*i[1]+.917482137087*i[2])}function bd(i,t,e){let n=e*Math.cos(t),r=Math.cos(i),s=Math.sin(i);return[n*r,n*s,e*Math.sin(t)]}function Xs(i,t){let e=t.tt/Ws,n=Wr(i[Mu],e,!0),r=Wr(i[Su],e,!1),s=Wr(i[wu],e,!1),a=bd(n,r,s);return bu(a).ToAstroVector(t)}function Au(i,t){let e=t/Ws,n=Wr(i[Mu],e,!0),r=Wr(i[Su],e,!1),s=Wr(i[wu],e,!1),a=du(i[Mu],e),o=du(i[Su],e),c=du(i[wu],e),l=Math.cos(n),u=Math.sin(n),d=Math.cos(r),f=Math.sin(r),g=+(c*d*l)-s*f*l*o-s*d*u*a,_=+(c*d*u)-s*f*u*o+s*d*l*a,M=+(c*f)+s*d*o,p=bd(n,r,s),m=[g/Ws,_/Ws,M/Ws],w=bu(p),I=bu(m);return new Yr(t,w,I)}function _c(i,t,e,n){let r=n/(n+Du),s=Xs(ai[e],t);i.x+=r*s.x,i.y+=r*s.y,i.z+=r*s.z}function W_(i){let t=new he(0,0,0,i);return _c(t,i,xt.Jupiter,mu),_c(t,i,xt.Saturn,gu),_c(t,i,xt.Uranus,_u),_c(t,i,xt.Neptune,xu),t}var Eu=51,X_=29200,Gr=146,si=201,Qi=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],ci=class i{constructor(t,e,n){this.x=t,this.y=e,this.z=n}clone(){return new i(this.x,this.y,this.z)}ToAstroVector(t){return new he(this.x,this.y,this.z,t)}static zero(){return new i(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(t){return new i(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new i(this.x-t.x,this.y-t.y,this.z-t.z)}incr(t){this.x+=t.x,this.y+=t.y,this.z+=t.z}decr(t){this.x-=t.x,this.y-=t.y,this.z-=t.z}mul(t){return new i(t*this.x,t*this.y,t*this.z)}div(t){return new i(this.x/t,this.y/t,this.z/t)}mean(t){return new i((this.x+t.x)/2,(this.y+t.y)/2,(this.z+t.z)/2)}neg(){return new i(-this.x,-this.y,-this.z)}},Yr=class i{constructor(t,e,n){this.tt=t,this.r=e,this.v=n}clone(){return new i(this.tt,this.r,this.v)}sub(t){return new i(this.tt,this.r.sub(t.r),this.v.sub(t.v))}};function q_(i){let[t,[e,n,r],[s,a,o]]=i;return new Yr(t,new ci(e,n,r),new ci(s,a,o))}function xc(i,t,e,n){let r=n/(n+Du),s=Au(ai[e],t);return i.r.incr(s.r.mul(r)),i.v.incr(s.v.mul(r)),s}function Gs(i,t,e){let n=e.sub(i),r=n.quadrature();return n.mul(t/(r*Math.sqrt(r)))}var Jr=class{constructor(t){let e=new Yr(t,new ci(0,0,0),new ci(0,0,0));this.Jupiter=xc(e,t,xt.Jupiter,mu),this.Saturn=xc(e,t,xt.Saturn,gu),this.Uranus=xc(e,t,xt.Uranus,_u),this.Neptune=xc(e,t,xt.Neptune,xu),this.Jupiter.r.decr(e.r),this.Jupiter.v.decr(e.v),this.Saturn.r.decr(e.r),this.Saturn.v.decr(e.v),this.Uranus.r.decr(e.r),this.Uranus.v.decr(e.v),this.Neptune.r.decr(e.r),this.Neptune.v.decr(e.v),this.Sun=new Yr(t,e.r.mul(-1),e.v.mul(-1))}Acceleration(t){let e=Gs(t,Du,this.Sun.r);return e.incr(Gs(t,mu,this.Jupiter.r)),e.incr(Gs(t,gu,this.Saturn.r)),e.incr(Gs(t,_u,this.Uranus.r)),e.incr(Gs(t,xu,this.Neptune.r)),e}},vc=class i{constructor(t,e,n,r){this.tt=t,this.r=e,this.v=n,this.a=r}clone(){return new i(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},yc=class{constructor(t,e){this.bary=t,this.grav=e}};function Mc(i,t,e,n){return new ci(t.x+i*(e.x+i*n.x/2),t.y+i*(e.y+i*n.y/2),t.z+i*(e.z+i*n.z/2))}function od(i,t,e){return new ci(t.x+i*e.x,t.y+i*e.y,t.z+i*e.z)}function Tu(i,t){let e=i-t.tt,n=new Jr(i),r=Mc(e,t.r,t.v,t.a),s=n.Acceleration(r).mean(t.a),a=Mc(e,t.r,t.v,s),o=t.v.add(s.mul(e)),c=n.Acceleration(a),l=new vc(i,a,o,c);return new yc(n,l)}var Y_=[];function Ad(i,t){let e=Math.floor(i);return e<0?0:e>=t?t-1:e}function Cu(i){let t=q_(i),e=new Jr(t.tt),n=t.r.add(e.Sun.r),r=t.v.add(e.Sun.v),s=e.Acceleration(n),a=new vc(t.tt,n,r,s);return new yc(e,a)}function J_(i,t){let e=Qi[0][0];if(t<e||t>Qi[Eu-1][0])return null;let n=Ad((t-e)/X_,Eu-1);if(!i[n]){let s=i[n]=[];s[0]=Cu(Qi[n]).grav,s[si-1]=Cu(Qi[n+1]).grav;let a,o=s[0].tt;for(a=1;a<si-1;++a)s[a]=Tu(o+=Gr,s[a-1]).grav;o=s[si-1].tt;var r=[];for(r[si-1]=s[si-1],a=si-2;a>0;--a)r[a]=Tu(o-=Gr,r[a+1]).grav;for(a=si-2;a>0;--a){let c=a/(si-1);s[a].r=s[a].r.mul(1-c).add(r[a].r.mul(c)),s[a].v=s[a].v.mul(1-c).add(r[a].v.mul(c)),s[a].a=s[a].a.mul(1-c).add(r[a].a.mul(c))}}return i[n]}function cd(i,t,e){let n=Cu(i),r=Math.ceil((t-n.grav.tt)/e);for(let s=0;s<r;++s)n=Tu(s+1===r?t:n.grav.tt+e,n.grav);return n}function Ed(i,t){let e,n,r,s=J_(Y_,i.tt);if(s){let a=Ad((i.tt-s[0].tt)/Gr,si-1),o=s[a],c=s[a+1],l=o.a.mean(c.a),u=Mc(i.tt-o.tt,o.r,o.v,l),d=od(i.tt-o.tt,o.v,l),f=Mc(i.tt-c.tt,c.r,c.v,l),g=od(i.tt-c.tt,c.v,l),_=(i.tt-o.tt)/Gr;e=u.mul(1-_).add(f.mul(_)),n=d.mul(1-_).add(g.mul(_))}else{let a;i.tt<Qi[0][0]?a=cd(Qi[0],i.tt,-Gr):a=cd(Qi[Eu-1],i.tt,+Gr),e=a.grav.r,n=a.grav.v,r=a.bary}return t&&(r||(r=new Jr(i.tt)),e=e.sub(r.Sun.r),n=n.sub(r.Sun.v)),new Vn(e.x,e.y,e.z,n.x,n.y,n.z,i)}var RM=new oi([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]);function ji(i,t){var e=bn(t);if(i in ai)return Xs(ai[i],e);if(i===xt.Pluto){let a=Ed(e,!0);return new he(a.x,a.y,a.z,e)}if(i===xt.Sun)return new he(0,0,0,e);if(i===xt.Moon){var n=Xs(ai.Earth,e),r=qr(e);return new he(n.x+r.x,n.y+r.y,n.z+r.z,e)}if(i===xt.EMB){let a=Xs(ai.Earth,e),o=qr(e),c=1+Lu;return new he(a.x+o.x/c,a.y+o.y/c,a.z+o.z/c,e)}if(i===xt.SSB)return W_(e);let s=Nu(i);if(s){let a=new qs(s.dec,15*s.ra,s.dist);return Td(a,e)}throw`HelioVector: Unknown body "${i}"`}function Z_(i,t){let e=t,n=0;for(let r=0;r<10;++r){let s=i(e),a=s.Length()/fd;if(a>1)throw"Object is too distant for light-travel solver.";let o=t.AddDays(-a);if(n=Math.abs(o.tt-e.tt),n<1e-9)return s;e=o}throw`Light-travel time solver did not converge: dt = ${n}`}var Ru=class{constructor(t,e,n,r){this.observerBody=t,this.targetBody=e,this.aberration=n,this.observerPos=r}Position(t){this.aberration&&(this.observerPos=ji(this.observerBody,t));let e=ji(this.targetBody,t);return new he(e.x-this.observerPos.x,e.y-this.observerPos.y,e.z-this.observerPos.z,t)}};function $_(i,t,e,n){gd(n);let r=bn(i);if(Nu(e)){let o=ji(e,r);if(n){let l=Q_(t,r),u=new he(o.x-l.x,o.y-l.y,o.z-l.z,r),d=fd/u.Length();return new he(u.x+l.vx/d,u.y+l.vy/d,u.z+l.vz/d,r)}let c=ji(t,r);return new he(o.x-c.x,o.y-c.y,o.z-c.z,r)}let s;n?s=new he(0,0,0,r):s=ji(t,r);let a=new Ru(t,e,n,s);return Z_(o=>a.Position(o),r)}function Ys(i,t,e){gd(e);let n=bn(t);switch(i){case xt.Earth:return new he(0,0,0,n);case xt.Moon:return qr(n);default:let r=$_(n,xt.Earth,i,e);return r.t=n,r}}function K_(i,t){return new Vn(i.r.x,i.r.y,i.r.z,i.v.x,i.v.y,i.v.z,t)}function Q_(i,t){let e=bn(t);switch(i){case xt.Sun:return new Vn(0,0,0,0,0,0,e);case xt.SSB:let n=new Jr(e.tt);return new Vn(-n.Sun.r.x,-n.Sun.r.y,-n.Sun.r.z,-n.Sun.v.x,-n.Sun.v.y,-n.Sun.v.z,e);case xt.Mercury:case xt.Venus:case xt.Earth:case xt.Mars:case xt.Jupiter:case xt.Saturn:case xt.Uranus:case xt.Neptune:let r=Au(ai[i],e.tt);return K_(r,e);case xt.Pluto:return Ed(e,!0);case xt.Moon:case xt.EMB:let s=Au(ai.Earth,e.tt),a=i==xt.Moon?wd(e):G_(e);return new Vn(a.x+s.r.x,a.y+s.r.y,a.z+s.r.z,a.vx+s.v.x,a.vy+s.v.y,a.vz+s.v.z,e);default:if(Nu(i)){let o=ji(i,e);return new Vn(o.x,o.y,o.z,0,0,0,e)}throw`HelioState: Unsupported body "${i}"`}}function j_(i,t,e,n){let r,s=0,a=0,o=0;switch(i){case xt.Mercury:r=-.6,s=4.98,a=-4.88,o=3.02;break;case xt.Venus:t<163.6?(r=-4.47,s=1.03,a=.57,o=.13):(r=.98,s=-1.02);break;case xt.Mars:r=-1.52,s=1.6;break;case xt.Jupiter:r=-9.4,s=.5;break;case xt.Uranus:r=-7.19,s=.25;break;case xt.Neptune:r=-6.87;break;case xt.Pluto:r=-1,s=4;break;default:throw`VisualMagnitude: unsupported body ${i}`}let c=t/100,l=r+c*(s+c*(a+c*o));return l+=5*Math.log10(e*n),l}function t3(i,t,e,n,r){let s=H_(n),a=Pt*28.06,o=Pt*(169.51+382e-7*r.tt),c=Pt*s.elat,l=Pt*s.elon,u=Math.asin(Math.sin(c)*Math.cos(a)-Math.cos(c)*Math.sin(a)*Math.sin(l-o)),d=Math.sin(Math.abs(u)),f=-9+.044*i;return f+=d*(-2.6+1.2*d),f+=5*Math.log10(t*e),{mag:f,ring_tilt:Xr*u}}function e3(i,t,e){let n=i*Pt,r=n*n,s=r*r,a=-12.717+1.49*Math.abs(n)+.0431*s,o=385000.6/Li,c=e/o;return a+=5*Math.log10(t*c),a}var Pu=class{constructor(t,e,n,r,s,a,o,c){this.time=t,this.mag=e,this.phase_angle=n,this.helio_dist=r,this.geo_dist=s,this.gc=a,this.hc=o,this.ring_tilt=c,this.phase_fraction=(1+Math.cos(Pt*n))/2}};function Fu(i,t){if(i===xt.Earth)throw"The illumination of the Earth is not defined.";let e=bn(t),n=Xs(ai.Earth,e),r,s,a,o;i===xt.Sun?(a=new he(-n.x,-n.y,-n.z,e),s=new he(0,0,0,e),r=0):(i===xt.Moon?(a=qr(e),s=new he(n.x+a.x,n.y+a.y,n.z+a.z,e)):(s=ji(i,t),a=new he(s.x-n.x,s.y-n.y,s.z-n.z,e)),r=P_(a,s));let c=a.Length(),l=s.Length(),u;if(i===xt.Sun)o=M_+5*Math.log10(c);else if(i===xt.Moon)o=e3(r,l,c);else if(i===xt.Saturn){let d=t3(r,l,c,a,e);o=d.mag,u=d.ring_tilt}else o=j_(i,r,l,c);return new Pu(e,o,r,l,c,a,s,u)}var ld;(function(i){i[i.Pericenter=0]="Pericenter",i[i.Apocenter=1]="Apocenter"})(ld||(ld={}));function n3(i,t){return new oi([[t.rot[0][0]*i.rot[0][0]+t.rot[1][0]*i.rot[0][1]+t.rot[2][0]*i.rot[0][2],t.rot[0][1]*i.rot[0][0]+t.rot[1][1]*i.rot[0][1]+t.rot[2][1]*i.rot[0][2],t.rot[0][2]*i.rot[0][0]+t.rot[1][2]*i.rot[0][1]+t.rot[2][2]*i.rot[0][2]],[t.rot[0][0]*i.rot[1][0]+t.rot[1][0]*i.rot[1][1]+t.rot[2][0]*i.rot[1][2],t.rot[0][1]*i.rot[1][0]+t.rot[1][1]*i.rot[1][1]+t.rot[2][1]*i.rot[1][2],t.rot[0][2]*i.rot[1][0]+t.rot[1][2]*i.rot[1][1]+t.rot[2][2]*i.rot[1][2]],[t.rot[0][0]*i.rot[2][0]+t.rot[1][0]*i.rot[2][1]+t.rot[2][0]*i.rot[2][2],t.rot[0][1]*i.rot[2][0]+t.rot[1][1]*i.rot[2][1]+t.rot[2][1]*i.rot[2][2],t.rot[0][2]*i.rot[2][0]+t.rot[1][2]*i.rot[2][1]+t.rot[2][2]*i.rot[2][2]]])}function Td(i,t){t=bn(t);let e=i.lat*Pt,n=i.lon*Pt,r=i.dist*Math.cos(e);return new he(r*Math.cos(n),r*Math.sin(n),i.dist*Math.sin(e),t)}function wc(i){let t=i3(i);return new vu(t.lon/15,t.lat,t.dist,i)}function i3(i){let t=i.x*i.x+i.y*i.y,e=Math.sqrt(t+i.z*i.z),n,r;if(t===0){if(i.z===0)throw"Zero-length vector not allowed.";r=0,n=i.z<0?-90:90}else r=Xr*Math.atan2(i.y,i.x),r<0&&(r+=360),n=Xr*Math.atan2(i.z,Math.sqrt(t));return new qs(n,r,e)}function r3(i,t){return new he(i.rot[0][0]*t.x+i.rot[1][0]*t.y+i.rot[2][0]*t.z,i.rot[0][1]*t.x+i.rot[1][1]*t.y+i.rot[2][1]*t.z,i.rot[0][2]*t.x+i.rot[1][2]*t.y+i.rot[2][2]*t.z,t.t)}function Cd(){let i=.9174821430670688,t=.3977769691083922;return new oi([[1,0,0],[0,+i,-t],[0,+t,+i]])}function s3(i){i=bn(i);let t=yd(i,tn.From2000),e=Sd(i,tn.From2000);return n3(t,e)}var a3=[["And","Andromeda"],["Ant","Antila"],["Aps","Apus"],["Aql","Aquila"],["Aqr","Aquarius"],["Ara","Ara"],["Ari","Aries"],["Aur","Auriga"],["Boo","Bootes"],["Cae","Caelum"],["Cam","Camelopardis"],["Cap","Capricornus"],["Car","Carina"],["Cas","Cassiopeia"],["Cen","Centaurus"],["Cep","Cepheus"],["Cet","Cetus"],["Cha","Chamaeleon"],["Cir","Circinus"],["CMa","Canis Major"],["CMi","Canis Minor"],["Cnc","Cancer"],["Col","Columba"],["Com","Coma Berenices"],["CrA","Corona Australis"],["CrB","Corona Borealis"],["Crt","Crater"],["Cru","Crux"],["Crv","Corvus"],["CVn","Canes Venatici"],["Cyg","Cygnus"],["Del","Delphinus"],["Dor","Dorado"],["Dra","Draco"],["Equ","Equuleus"],["Eri","Eridanus"],["For","Fornax"],["Gem","Gemini"],["Gru","Grus"],["Her","Hercules"],["Hor","Horologium"],["Hya","Hydra"],["Hyi","Hydrus"],["Ind","Indus"],["Lac","Lacerta"],["Leo","Leo"],["Lep","Lepus"],["Lib","Libra"],["LMi","Leo Minor"],["Lup","Lupus"],["Lyn","Lynx"],["Lyr","Lyra"],["Men","Mensa"],["Mic","Microscopium"],["Mon","Monoceros"],["Mus","Musca"],["Nor","Norma"],["Oct","Octans"],["Oph","Ophiuchus"],["Ori","Orion"],["Pav","Pavo"],["Peg","Pegasus"],["Per","Perseus"],["Phe","Phoenix"],["Pic","Pictor"],["PsA","Pisces Austrinus"],["Psc","Pisces"],["Pup","Puppis"],["Pyx","Pyxis"],["Ret","Reticulum"],["Scl","Sculptor"],["Sco","Scorpius"],["Sct","Scutum"],["Ser","Serpens"],["Sex","Sextans"],["Sge","Sagitta"],["Sgr","Sagittarius"],["Tau","Taurus"],["Tel","Telescopium"],["TrA","Triangulum Australe"],["Tri","Triangulum"],["Tuc","Tucana"],["UMa","Ursa Major"],["UMi","Ursa Minor"],["Vel","Vela"],["Vir","Virgo"],["Vol","Volans"],["Vul","Vulpecula"]],o3=[[83,0,8640,2112],[83,2880,5220,2076],[83,7560,8280,2068],[83,6480,7560,2064],[15,0,2880,2040],[10,3300,3840,1968],[15,0,1800,1920],[10,3840,5220,1920],[83,6300,6480,1920],[33,7260,7560,1920],[15,0,1263,1848],[10,4140,4890,1848],[83,5952,6300,1800],[15,7260,7440,1800],[10,2868,3300,1764],[33,3300,4080,1764],[83,4680,5952,1680],[13,1116,1230,1632],[33,7350,7440,1608],[33,4080,4320,1596],[15,0,120,1584],[83,5040,5640,1584],[15,8490,8640,1584],[33,4320,4860,1536],[33,4860,5190,1512],[15,8340,8490,1512],[10,2196,2520,1488],[33,7200,7350,1476],[15,7393.2,7416,1462],[10,2520,2868,1440],[82,2868,3030,1440],[33,7116,7200,1428],[15,7200,7393.2,1428],[15,8232,8340,1418],[13,0,876,1404],[33,6990,7116,1392],[13,612,687,1380],[13,876,1116,1368],[10,1116,1140,1368],[15,8034,8232,1350],[10,1800,2196,1344],[82,5052,5190,1332],[33,5190,6990,1332],[10,1140,1200,1320],[15,7968,8034,1320],[15,7416,7908,1316],[13,0,612,1296],[50,2196,2340,1296],[82,4350,4860,1272],[33,5490,5670,1272],[15,7908,7968,1266],[10,1200,1800,1260],[13,8232,8400,1260],[33,5670,6120,1236],[62,735,906,1212],[33,6120,6564,1212],[13,0,492,1200],[62,492,600,1200],[50,2340,2448,1200],[13,8400,8640,1200],[82,4860,5052,1164],[13,0,402,1152],[13,8490,8640,1152],[39,6543,6564,1140],[33,6564,6870,1140],[30,6870,6900,1140],[62,600,735,1128],[82,3030,3300,1128],[13,60,312,1104],[82,4320,4350,1080],[50,2448,2652,1068],[30,7887,7908,1056],[30,7875,7887,1050],[30,6900,6984,1044],[82,3300,3660,1008],[82,3660,3882,960],[8,5556,5670,960],[39,5670,5880,960],[50,3330,3450,954],[0,0,906,882],[62,906,924,882],[51,6969,6984,876],[62,1620,1689,864],[30,7824,7875,864],[44,7875,7920,864],[7,2352,2652,852],[50,2652,2790,852],[0,0,720,840],[44,7920,8214,840],[44,8214,8232,828],[0,8232,8460,828],[62,924,978,816],[82,3882,3960,816],[29,4320,4440,816],[50,2790,3330,804],[48,3330,3558,804],[0,258,507,792],[8,5466,5556,792],[0,8460,8550,770],[29,4440,4770,768],[0,8550,8640,752],[29,5025,5052,738],[80,870,978,736],[62,978,1620,736],[7,1620,1710,720],[51,6543,6969,720],[82,3960,4320,696],[30,7080,7530,696],[7,1710,2118,684],[48,3558,3780,684],[29,4770,5025,684],[0,0,24,672],[80,507,600,672],[7,2118,2352,672],[37,2838,2880,672],[30,7530,7824,672],[30,6933,7080,660],[80,690,870,654],[25,5820,5880,648],[8,5430,5466,624],[25,5466,5820,624],[51,6612,6792,624],[48,3870,3960,612],[51,6792,6933,612],[80,600,690,600],[66,258,306,570],[48,3780,3870,564],[87,7650,7710,564],[77,2052,2118,548],[0,24,51,528],[73,5730,5772,528],[37,2118,2238,516],[87,7140,7290,510],[87,6792,6930,506],[0,51,306,504],[87,7290,7404,492],[37,2811,2838,480],[87,7404,7650,468],[87,6930,7140,460],[6,1182,1212,456],[75,6792,6840,444],[59,2052,2076,432],[37,2238,2271,420],[75,6840,7140,388],[77,1788,1920,384],[39,5730,5790,384],[75,7140,7290,378],[77,1662,1788,372],[77,1920,2016,372],[23,4620,4860,360],[39,6210,6570,344],[23,4272,4620,336],[37,2700,2811,324],[39,6030,6210,308],[61,0,51,300],[77,2016,2076,300],[37,2520,2700,300],[61,7602,7680,300],[37,2271,2496,288],[39,6570,6792,288],[31,7515,7578,284],[61,7578,7602,284],[45,4146,4272,264],[59,2247,2271,240],[37,2496,2520,240],[21,2811,2853,240],[61,8580,8640,240],[6,600,1182,238],[31,7251,7308,204],[8,4860,5430,192],[61,8190,8580,180],[21,2853,3330,168],[45,3330,3870,168],[58,6570,6718.4,150],[3,6718.4,6792,150],[31,7500,7515,144],[20,2520,2526,132],[73,6570,6633,108],[39,5790,6030,96],[58,6570,6633,72],[61,7728,7800,66],[66,0,720,48],[73,6690,6792,48],[31,7308,7500,48],[34,7500,7680,48],[61,7680,7728,48],[61,7920,8190,48],[61,7800,7920,42],[20,2526,2592,36],[77,1290,1662,0],[59,1662,1680,0],[20,2592,2910,0],[85,5280,5430,0],[58,6420,6570,0],[16,954,1182,-42],[77,1182,1290,-42],[73,5430,5856,-78],[59,1680,1830,-96],[59,2100,2247,-96],[73,6420,6468,-96],[73,6570,6690,-96],[3,6690,6792,-96],[66,8190,8580,-96],[45,3870,4146,-144],[85,4146,4260,-144],[66,0,120,-168],[66,8580,8640,-168],[85,5130,5280,-192],[58,5730,5856,-192],[3,7200,7392,-216],[4,7680,7872,-216],[58,6180,6468,-240],[54,2100,2910,-264],[35,1770,1830,-264],[59,1830,2100,-264],[41,2910,3012,-264],[74,3450,3870,-264],[85,4260,4620,-264],[58,6330,6360,-280],[3,6792,7200,-288.8],[35,1740,1770,-348],[4,7392,7680,-360],[73,6180,6570,-384],[72,6570,6792,-384],[41,3012,3090,-408],[58,5856,5895,-438],[41,3090,3270,-456],[26,3870,3900,-456],[71,5856,5895,-462],[47,5640,5730,-480],[28,4530,4620,-528],[85,4620,5130,-528],[41,3270,3510,-576],[16,600,954,-585.2],[35,954,1350,-585.2],[26,3900,4260,-588],[28,4260,4530,-588],[47,5130,5370,-588],[58,5856,6030,-590],[16,0,600,-612],[11,7680,7872,-612],[4,7872,8580,-612],[16,8580,8640,-612],[41,3510,3690,-636],[35,1692,1740,-654],[46,1740,2202,-654],[11,7200,7680,-672],[41,3690,3810,-700],[41,4530,5370,-708],[47,5370,5640,-708],[71,5640,5760,-708],[35,1650,1692,-720],[58,6030,6336,-720],[76,6336,6420,-720],[41,3810,3900,-748],[19,2202,2652,-792],[41,4410,4530,-792],[41,3900,4410,-840],[36,1260,1350,-864],[68,3012,3372,-882],[35,1536,1650,-888],[76,6420,6900,-888],[65,7680,8280,-888],[70,8280,8400,-888],[36,1080,1260,-950],[1,3372,3960,-954],[70,0,600,-960],[36,600,1080,-960],[35,1392,1536,-960],[70,8400,8640,-960],[14,5100,5370,-1008],[49,5640,5760,-1008],[71,5760,5911.5,-1008],[9,1740,1800,-1032],[22,1800,2370,-1032],[67,2880,3012,-1032],[35,1230,1392,-1056],[71,5911.5,6420,-1092],[24,6420,6900,-1092],[76,6900,7320,-1092],[53,7320,7680,-1092],[35,1080,1230,-1104],[9,1620,1740,-1116],[49,5520,5640,-1152],[63,0,840,-1156],[35,960,1080,-1176],[40,1470,1536,-1176],[9,1536,1620,-1176],[38,7680,7920,-1200],[67,2160,2880,-1218],[84,2880,2940,-1218],[35,870,960,-1224],[40,1380,1470,-1224],[63,0,660,-1236],[12,2160,2220,-1260],[84,2940,3042,-1272],[40,1260,1380,-1276],[32,1380,1440,-1276],[63,0,570,-1284],[35,780,870,-1296],[64,1620,1800,-1296],[49,5418,5520,-1296],[84,3042,3180,-1308],[12,2220,2340,-1320],[14,4260,4620,-1320],[49,5100,5418,-1320],[56,5418,5520,-1320],[32,1440,1560,-1356],[84,3180,3960,-1356],[14,3960,4050,-1356],[5,6300,6480,-1368],[78,6480,7320,-1368],[38,7920,8400,-1368],[40,1152,1260,-1380],[64,1800,1980,-1380],[12,2340,2460,-1392],[63,0,480,-1404],[35,480,780,-1404],[63,8400,8640,-1404],[32,1560,1650,-1416],[56,5520,5911.5,-1440],[43,7320,7680,-1440],[64,1980,2160,-1464],[18,5460,5520,-1464],[5,5911.5,5970,-1464],[18,5370,5460,-1526],[5,5970,6030,-1526],[64,2160,2460,-1536],[12,2460,3252,-1536],[14,4050,4260,-1536],[27,4260,4620,-1536],[14,4620,5232,-1536],[18,4860,4920,-1560],[5,6030,6060,-1560],[40,780,1152,-1620],[69,1152,1650,-1620],[18,5310,5370,-1620],[5,6060,6300,-1620],[60,6300,6480,-1620],[81,7920,8400,-1620],[32,1650,2370,-1680],[18,4920,5310,-1680],[79,5310,6120,-1680],[81,0,480,-1800],[42,1260,1650,-1800],[86,2370,3252,-1800],[12,3252,4050,-1800],[55,4050,4920,-1800],[60,6480,7680,-1800],[43,7680,8400,-1800],[81,8400,8640,-1800],[81,270,480,-1824],[42,0,1260,-1980],[17,2760,4920,-1980],[2,4920,6480,-1980],[52,1260,2760,-2040],[57,0,8640,-2160]],fu,ud,Iu=class{constructor(t,e,n,r){this.symbol=t,this.name=e,this.ra1875=n,this.dec1875=r}};function Rd(i,t){if(Hn(i),Hn(t),t<-90||t>90)throw"Invalid declination angle. Must be -90..+90.";i%=24,i<0&&(i+=24),fu||(fu=s3(new Gn(-45655.74141261017)),ud=new Gn(0));let e=new qs(t,15*i,1),n=Td(e,ud),r=r3(fu,n),s=wc(r),a=10/240,o=a/15;for(let c of o3){let l=c[3]*a,u=c[1]*o,d=c[2]*o;if(l<=s.dec&&u<=s.ra&&s.ra<d){let f=a3[c[0]];return new Iu(f[0],f[1],s.ra,s.dec)}}throw"Unable to find constellation for given coordinates."}var hd;(function(i){i.Penumbral="penumbral",i.Partial="partial",i.Annular="annular",i.Total="total"})(hd||(hd={}));var dd;(function(i){i[i.Invalid=0]="Invalid",i[i.Ascending=1]="Ascending",i[i.Descending=-1]="Descending"})(dd||(dd={}));var Sc=class{constructor(t,e,n,r){this.ra=t,this.dec=e,this.spin=n,this.north=r}};function c3(i){let t=Md([0,0,1],i,tn.Into2000),e=Uu(t,i,tn.Into2000),n=new he(e[0],e[1],e[2],i),r=wc(n),s=190.41375788700253+360.9856122880876*i.ut;return new Sc(r.ra,r.dec,s,n)}function ku(i,t){let e=bn(t),n=e.tt,r=n/36525,s,a,o;switch(i){case xt.Sun:s=286.13,a=63.87,o=84.176+14.1844*n;break;case xt.Mercury:s=281.0103-.0328*r,a=61.4155-.0049*r,o=329.5988+6.1385108*n+.01067257*Math.sin(Pt*(174.7910857+4.092335*n))-.00112309*Math.sin(Pt*(349.5821714+8.18467*n))-1104e-7*Math.sin(Pt*(164.3732571+12.277005*n))-2539e-8*Math.sin(Pt*(339.1643429+16.36934*n))-571e-8*Math.sin(Pt*(153.9554286+20.461675*n));break;case xt.Venus:s=272.76,a=67.16,o=160.2-1.4813688*n;break;case xt.Earth:return c3(e);case xt.Moon:let f=Pt*(125.045-.0529921*n),g=Pt*(250.089-.1059842*n),_=Pt*(260.008+13.0120009*n),M=Pt*(176.625+13.3407154*n),p=Pt*(357.529+.9856003*n),m=Pt*(311.589+26.4057084*n),w=Pt*(134.963+13.064993*n),I=Pt*(276.617+.3287146*n),E=Pt*(34.226+1.7484877*n),A=Pt*(15.134-.1589763*n),S=Pt*(119.743+.0036096*n),h=Pt*(239.961+.1643573*n),y=Pt*(25.053+12.9590088*n);s=269.9949+.0031*r-3.8787*Math.sin(f)-.1204*Math.sin(g)+.07*Math.sin(_)-.0172*Math.sin(M)+.0072*Math.sin(m)-.0052*Math.sin(A)+.0043*Math.sin(y),a=66.5392+.013*r+1.5419*Math.cos(f)+.0239*Math.cos(g)-.0278*Math.cos(_)+.0068*Math.cos(M)-.0029*Math.cos(m)+9e-4*Math.cos(w)+8e-4*Math.cos(A)-9e-4*Math.cos(y),o=38.3213+(13.17635815-14e-13*n)*n+3.561*Math.sin(f)+.1208*Math.sin(g)-.0642*Math.sin(_)+.0158*Math.sin(M)+.0252*Math.sin(p)-.0066*Math.sin(m)-.0047*Math.sin(w)-.0046*Math.sin(I)+.0028*Math.sin(E)+.0052*Math.sin(A)+.004*Math.sin(S)+.0019*Math.sin(h)-.0044*Math.sin(y);break;case xt.Mars:s=317.269202-.10927547*r+68e-6*Math.sin(Pt*(198.991226+19139.4819985*r))+238e-6*Math.sin(Pt*(226.292679+38280.8511281*r))+52e-6*Math.sin(Pt*(249.663391+57420.7251593*r))+9e-6*Math.sin(Pt*(266.18351+76560.636795*r))+.419057*Math.sin(Pt*(79.398797+.5042615*r)),a=54.432516-.05827105*r+51e-6*Math.cos(Pt*(122.433576+19139.9407476*r))+141e-6*Math.cos(Pt*(43.058401+38280.8753272*r))+31e-6*Math.cos(Pt*(57.663379+57420.7517205*r))+5e-6*Math.cos(Pt*(79.476401+76560.6495004*r))+1.591274*Math.cos(Pt*(166.325722+.5042615*r)),o=176.049863+350.891982443297*n+145e-6*Math.sin(Pt*(129.071773+19140.0328244*r))+157e-6*Math.sin(Pt*(36.352167+38281.0473591*r))+4e-5*Math.sin(Pt*(56.668646+57420.929536*r))+1e-6*Math.sin(Pt*(67.364003+76560.2552215*r))+1e-6*Math.sin(Pt*(104.79268+95700.4387578*r))+.584542*Math.sin(Pt*(95.391654+.5042615*r));break;case xt.Jupiter:let D=Pt*(99.360714+4850.4046*r),R=Pt*(175.895369+1191.9605*r),F=Pt*(300.323162+262.5475*r),C=Pt*(114.012305+6070.2476*r),T=Pt*(49.511251+64.3*r);s=268.056595-.006499*r+117e-6*Math.sin(D)+938e-6*Math.sin(R)+.001432*Math.sin(F)+3e-5*Math.sin(C)+.00215*Math.sin(T),a=64.495303+.002413*r+5e-5*Math.cos(D)+404e-6*Math.cos(R)+617e-6*Math.cos(F)-13e-6*Math.cos(C)+926e-6*Math.cos(T),o=284.95+870.536*n;break;case xt.Saturn:s=40.589-.036*r,a=83.537-.004*r,o=38.9+810.7939024*n;break;case xt.Uranus:s=257.311,a=-15.175,o=203.81-501.1600928*n;break;case xt.Neptune:let U=Pt*(357.85+52.316*r);s=299.36+.7*Math.sin(U),a=43.46-.51*Math.cos(U),o=249.978+541.1397757*n-.48*Math.sin(U);break;case xt.Pluto:s=132.993,a=-6.163,o=302.695+56.3625225*n;break;default:throw`Invalid body: ${i}`}let c=a*Pt,l=s*Pt,u=Math.cos(c),d=new he(u*Math.cos(l),u*Math.sin(l),Math.sin(c),e);return new Sc(s/15,a,o,d)}var Js=6378.14,nn=1737.4/Js,Pd=695700/Js,ui=Li/Js,l3=864e5,li=Cd().rot;function en(i,t,e,n=new O){let r=li[0][0]*i+li[1][0]*t+li[2][0]*e,s=li[0][1]*i+li[1][1]*t+li[2][1]*e,a=li[0][2]*i+li[1][2]*t+li[2][2]*e;return n.set(r,a,-s)}var bc=en(0,0,1);function Id(i,t,e,n){let r=t*Math.PI/12,s=e*Math.PI/180,a=new O(i.x,i.y,i.z),o=new O(-Math.sin(r),Math.cos(r),0),c=new O().crossVectors(a,o),l=o.multiplyScalar(Math.cos(s)).addScaledVector(c,Math.sin(s)),u=en(l.x,l.y,l.z),d=en(a.x,a.y,a.z);return n.makeBasis(u,d,new O().crossVectors(u,d))}var Ld=Date.parse("2028-12-31T16:52:00Z"),Ou=5*36e5,u3=1/12;function h3(i){let t=i-Ld,e=Math.abs(t);return e<=Ou?i:Ld+Math.sign(t)*(Ou+(e-Ou)*u3)}var d3=[xt.Mercury,xt.Venus,xt.Mars,xt.Jupiter,xt.Saturn];function Dd(i,t=new O){let e=Ys(xt.Moon,new Gn(new Date(i)),!1);return en(e.x*ui,e.y*ui,e.z*ui,t)}function Bu(i){let t=new Gn(new Date(i)),e=Ys(xt.Sun,t,!0),n=Ys(xt.Moon,t,!0),r=en(e.x*ui,e.y*ui,e.z*ui),s=en(n.x*ui,n.y*ui,n.z*ui),a=r.length(),o=ku(xt.Moon,t),c=ku(xt.Earth,t),l=c.spin+(h3(i)-i)/l3*360.9856,u=wc(n);return{sunDir:r.normalize(),sunKm:a*Js,moon:s,moonKm:s.length()*Js,moonRot:Id(o.north,o.ra,o.spin,new ie),earthRot:Id(c.north,c.ra,l,new ie),lit:Fu(xt.Moon,t).phase_fraction,constellation:Rd(u.ra,u.dec).name,umbraSlope:(Pd-1)/a,penumbraSlope:(Pd+1)/a}}function Nd(i){let t=new Gn(new Date(i));return d3.map(e=>{let n=Ys(e,t,!0);return{dir:en(n.x,n.y,n.z).normalize(),km:n.Length()*Li,mag:Fu(e,t).mag}})}var Fd=O,dn={value:0},Ec={transparent:!0,depthWrite:!1,blending:Rs,blendSrc:wo,blendDst:Ps},Zs=(i,t=1)=>`
  #include <colorspace_fragment>
  float amount = clamp(max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)) * ${t.toFixed(2)}, 0., 1.);
  gl_FragColor = mix(vec4(gl_FragColor.rgb, 0.), vec4(vec3(${i}) * amount, amount), light);`;async function f3(i,t){let e=await new Es().loadAsync(i);return e.colorSpace=t?Le:hn,e.wrapS=Gi,e.anisotropy=16,e}async function kd(){let i=window.VEILED_ASSETS,t=(c,l)=>f3(i[c],l),[e,n,r,s,a]=await Promise.all([t("moonColor",!0),t("moonNormal"),t("earthDay",!0),t("earthMasks"),t("milkyWay")]);a.generateMipmaps=!1,a.minFilter=Pe;let o=Uint8Array.from(atob(i.stars.split(",")[1]),c=>c.charCodeAt(0));return{moonColor:e,moonNormal:n,earthDay:r,earthMasks:s,milkyWay:a,stars:new DataView(o.buffer)}}var Ac=`
  varying vec2 vUv; varying vec3 vN; varying vec3 vWorld; varying vec3 vNorth;
  void main() {
    vUv = uv;
    vN = normalize(mat3(modelMatrix) * normal);
    vNorth = normalize(mat3(modelMatrix) * vec3(0., 1., 0.));
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;async function p3(i,t,e,n){let r=await(await fetch(i)).blob(),s=await createImageBitmap(r,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),a=new Pr(null,s.width,s.height);a.colorSpace=t?Le:hn,a.wrapS=Gi,a.magFilter=Pe,a.minFilter=ii,a.generateMipmaps=!0,a.anisotropy=16,a.source.dataReady=!1,a.needsUpdate=!0,await n(),e.initTexture(a);let o=256,c=new zt;for(let l=0;l<s.height;l+=o){let u=Math.min(o,s.height-l),d=await createImageBitmap(s,0,l,s.width,u);await n(),a.generateMipmaps=l+u>=s.height,e.copyTextureToTexture(new Ee(d),a,null,c.set(0,l)),d.close(),await new Promise(requestAnimationFrame)}return s.close(),a}async function Od(i,t,e){await new Promise((s,a)=>{let o=document.createElement("script");o.src="js/moon-hd.js",o.onload=s,o.onerror=a,document.head.append(o)});let n=window.VEILED_MOON_HD;delete window.VEILED_MOON_HD;let r=i.material.uniforms;for(let[s,a,o]of[[r.map,n.moonColor,!0],[r.bump,n.moonNormal,!1]]){let c=await p3(a,o,t,e);s.value.dispose(),s.value=c}}function Bd(i,t){let e=new ge({uniforms:{...t,map:{value:i.moonColor},bump:{value:i.moonNormal},moonPos:{value:new Fd},slopes:{value:new zt},earthGlow:{value:0},lamp:{value:0}},vertexShader:Ac,fragmentShader:`
      uniform sampler2D map, bump; uniform vec3 sunDir, moonPos; uniform vec2 slopes; uniform float earthGlow, lamp;
      varying vec2 vUv; varying vec3 vN, vWorld, vNorth;
      void main() {
        vec3 N = normalize(vN);
        vec3 east = normalize(cross(vNorth, N));
        vec3 north = cross(N, east);
        vec3 b = texture2D(bump, vUv).xyz * 2. - 1.;
        vec3 R = normalize(east * b.x * .75 + north * b.y * .75 + N * b.z);
        vec3 eye = normalize(cameraPosition - vWorld);
        vec3 albedo = texture2D(map, vUv).rgb;
        albedo = mix(albedo, vec3(dot(albedo, vec3(.3, .6, .1))), .45);

        // Lunar soil scatters light back the way it came, so a full Moon is not dimmer at its edge
        float facing = dot(R, sunDir);
        float mu0 = .5 * (facing + sqrt(facing * facing + .0012)) * smoothstep(.0, .05, dot(N, sunDir));
        float mu = max(dot(N, eye), .05);
        float lit = mix(mu0, 2. * mu0 / (mu0 + mu), .6);
        lit *= 1. - smoothstep(.985, .998, -dot(sunDir, eye)); // lost in the Sun's glare at new Moon

        // Earth's shadow, from this point's real distance to the shadow's axis
        vec3 p = moonPos + N * ${nn.toFixed(5)};
        float along = -dot(p, sunDir);
        float off = length(p + sunDir * along);
        float umbra = 1.01 - along * slopes.x;
        float penumbra = 1.01 + along * slopes.y;
        float sun = 1.;
        vec3 veil = vec3(0.);
        if (along > 0.) {
          sun = smoothstep(umbra - .015, penumbra, off);
          sun = mix(sun, pow(sun, .6), .7);
          // Totality is exposed longer, as the eye and a camera both do
          float deep = 1. - smoothstep(.0, 1., length(moonPos + sunDir * -dot(moonPos, sunDir)) / (umbra + .1));
          float edge = clamp(off / umbra, 0., 1.);
          vec3 red = mix(vec3(.30, .035, .012), vec3(.95, .26, .09), edge * edge);
          veil = red * (.10 + .75 * smoothstep(0., .45, deep)) * (1. - smoothstep(umbra - .03, umbra + .05, off));
        }

        // Earthshine: sunlight returned by Earth, onto the side that faces us
        float shine = max(dot(R, -normalize(moonPos)), 0.) * earthGlow;
        vec3 c = albedo * (lit * sun * 1.15 + lit * veil + shine * vec3(.030, .036, .050));

        // A lamp over the viewer's shoulder, so that no side is in the dark
        vec3 side = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float face = max(dot(R, normalize(eye + up * .5 - side * .5)), 0.);
        // It comes up like a dawn, at once along the shadow's edge and from there across to the far side
        float day = dot(N, sunDir);
        float dawn = smoothstep(0., 1., lamp * 2.02 - .5 * (sqrt(day * day + .04) - day));
        c = mix(c, albedo * (.2 + .75 * face), dawn);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`});return new ye(new ei(nn,256,128),e)}function zd(i,t){let e=new Dn,n=new ye(new ei(1,128,64),new ge({uniforms:{...t,map:{value:i.earthDay},masks:{value:i.earthMasks}},vertexShader:Ac,fragmentShader:`
        uniform sampler2D map, masks; uniform vec3 sunDir;
        varying vec2 vUv; varying vec3 vN, vWorld;
        void main() {
          vec3 N = normalize(vN), eye = normalize(cameraPosition - vWorld);
          float s = dot(N, sunDir), day = smoothstep(-.08, .18, s);
          vec3 k = texture2D(masks, vUv).rgb; // city lights, ocean, cloud
          vec3 ground = texture2D(map, vUv).rgb * 1.25;
          float glint = pow(max(dot(reflect(-sunDir, N), eye), 0.), 40.) * k.g * .35;
          vec3 c = mix(ground, vec3(.85), k.b * .8) * max(s, 0.) + glint * max(s, 0.);
          c += vec3(1., .72, .42) * smoothstep(.22, .9, k.r) * .8 * (1. - day) * (1. - k.b * .7);
          float rim = pow(1. - max(dot(N, eye), 0.), 3.);
          c += vec3(.22, .42, .95) * rim * day * .8;
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
        }`})),r=new ye(new ei(1.06,96,48),new ge({uniforms:{...t,light:dn},vertexShader:Ac,fragmentShader:`
        uniform vec3 sunDir; uniform float light; varying vec3 vN, vWorld;
        void main() {
          float graze = abs(dot(normalize(vN), normalize(cameraPosition - vWorld)));
          float a = pow(smoothstep(0., .34, graze), 2.) * smoothstep(-.25, .5, dot(vN, sunDir));
          gl_FragColor = vec4(vec3(.25, .45, 1.) * a * .55, 1.);
          ${Zs(".35, .55, 1.",.9)}
        }`,side:Ie,...Ec}));return e.add(n,r),e.userData.globe=n,e}function Vd(){let i=new Dn,t=new ye(new ei(1,64,32),new ge({uniforms:{light:dn},vertexShader:Ac,fragmentShader:`
        uniform float light; varying vec3 vN, vWorld;
        void main() {
          float mu = max(dot(normalize(vN), normalize(cameraPosition - vWorld)), 0.);
          gl_FragColor = vec4(vec3(1., .97, .92) * mix(vec3(1., .84, .62), vec3(1.), pow(mu, .55)), 1.);
          #include <colorspace_fragment>
          // In the negative sky of light mode, the Sun is black like every other star
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.), light);
        }`})),e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d"),r=n.createRadialGradient(128,128,0,128,128,128);for(let a=0;a<=20;a++){let o=a/20;r.addColorStop(o,`rgba(255,${Math.round(244-30*o)},${Math.round(226-50*o)},${(.62*(1-o)**2.6).toFixed(4)})`)}n.fillStyle=r,n.fillRect(0,0,256,256);let s=new Cr(new qi({map:new Ir(e),blending:Fr,depthWrite:!1,transparent:!0}));return s.scale.setScalar(7),i.add(t,s),i.userData.setLight=a=>{s.material.blending=a?Ei:Fr,s.material.color.set(a?"#000000":"#ffffff")},i}function m3(i){let t=Math.min(Math.max(i,2e3),3e4)/100,e=t<=66?255:329.7*(t-60)**-.1332,n=t<=66?99.47*Math.log(t)-161.1:288.1*(t-60)**-.0755,r=t>=66?255:t<=19?0:138.5*Math.log(t-10)-305;return[e,n,r].map(s=>.25+.75*Math.min(Math.max(s,0),255)/255)}var Ud=[[1,.9,.8],[1,.98,.9],[1,.68,.48],[1,.93,.82],[1,.9,.7]];function Hd(i){let t=i.stars,e=t.byteLength/8,n=e+Ud.length,r=new Float32Array(n*3),s=new Float32Array(n*3),a=new Float32Array(n).fill(9),o=new Fd;for(let u=0;u<e;u++){let d=t.getUint16(u*8,!0)/65535*Math.PI*2,f=t.getInt16(u*8+2,!0)/32767*(Math.PI/2);en(Math.cos(f)*Math.cos(d),Math.cos(f)*Math.sin(d),Math.sin(f),o).toArray(r,u*3),a[u]=t.getInt16(u*8+4,!0)/100,s.set(m3(t.getInt16(u*8+6,!0)),u*3)}Ud.forEach((u,d)=>s.set(u,(e+d)*3));let c=new ze;c.setAttribute("position",new Be(r,3)),c.setAttribute("tint",new Be(s,3)),c.setAttribute("mag",new Be(a,1)),c.setAttribute("planet",new Be(new Float32Array(n).fill(1,e),1));let l=new vs(c,new ge({uniforms:{px:{value:1},light:dn},vertexShader:`
        attribute vec3 tint; attribute float mag, planet; uniform float px;
        varying vec3 vC; varying float vCore, vRays, vSize, vPower, vPlanet;
        void main() {
          vPlanet = planet;
          vCore = 1.7 + 7. * pow(10., -.15 * (mag + 1.5)); // width of the bright centre, in pixels
          vRays = (1. - smoothstep(.8, 4.4, mag)) * (1. - planet);
          vPower = clamp(pow(10., -.16 * (mag - 3.2)), .16, 1.);
          vSize = vCore * (1.6 + 8. * max(vRays, .25 * planet));
          vC = tint;
          gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww;
          gl_PointSize = vSize * px;
        }`,fragmentShader:`
        uniform float light; varying vec3 vC; varying float vCore, vRays, vSize, vPower, vPlanet;
        void main() {
          vec2 p = gl_PointCoord - .5;
          float d = length(p) * 2.; // 1 at the rim
          vec2 q = abs(p) * vSize;  // pixels from the centre
          float r = length(q);
          float rim = pow(max(1. - d, 0.), 1.5);

          // A hot centre, a halo in the star's own colour, and the rays a lens draws around bright points.
          // Planets are small discs, so they get a flat face and no rays.
          float core = mix(exp(-pow(r / (vCore * .30), 2.)), 1. - smoothstep(vCore * .36, vCore * .36 + 1., r), vPlanet);
          float halo = rim * .34 / (1. + pow(r / (vCore * .5), 2.));
          float thin = .45 + vCore * .05;
          float reach = vSize * .18;
          float rays = exp(-q.y / thin) * exp(-q.x / reach) + exp(-q.x / thin) * exp(-q.y / reach);
          vec2 s = abs(vec2(q.x + q.y, q.x - q.y)) * .707;
          rays += .35 * exp(-s.y / thin) * exp(-s.x / (reach * .5));
          vec3 deep = vC * vC; // stronger colour away from the centre
          vec3 c = mix(vC, vec3(1.), .45 * (1. - vPlanet)) * core + deep * (halo * max(vRays, .5) + rays * vRays * rim * .9);
          gl_FragColor = vec4(c * vPower, 1.);
          ${Zs("0.",1.25)}
        }`,...Ec}));return l.frustumCulled=!1,l.userData.setPlanets=u=>{u.forEach((d,f)=>{d.dir.toArray(r,(e+f)*3),a[e+f]=d.mag}),c.attributes.position.needsUpdate=c.attributes.mag.needsUpdate=!0},l}function Gd(i){let t=en(1,0,0),e=en(0,1,0),n=new ye(new ei(1,48,24),new ge({uniforms:{light:dn,map:{value:i.milkyWay},X:{value:t},Y:{value:e},Z:{value:bc}},vertexShader:`
        varying vec3 vD;
        void main() { vD = position; gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww; }`,fragmentShader:`
        uniform sampler2D map; uniform float light; uniform vec3 X, Y, Z; varying vec3 vD;
        void main() {
          vec3 d = normalize(vD);
          float ra = atan(dot(d, Y), dot(d, X)) / 6.2831853;
          float dec = asin(clamp(dot(d, Z), -1., 1.)) / 3.14159265 + .5;
          float m = texture2D(map, vec2(ra, dec)).r;
          float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 255. * .12;
          gl_FragColor = vec4(vec3(.0011, .0009, .0017) + vec3(.042, .037, .056) * m + dither, 1.);
          #include <colorspace_fragment>
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.) - vec3(.20, .21, .13) * m, light);
        }`,side:Ie,depthWrite:!1}));return n.frustumCulled=!1,n.renderOrder=-2,n}function zu(i,t){let e=new ye(new bs(1,1,1,96,48,!0).translate(0,.5,0),new ge({uniforms:{slope:{value:0},scale:{value:1},opacity:{value:0},light:dn},vertexShader:`
        uniform float slope, scale; varying float vAlong; varying vec3 vN, vWorld;
        void main() {
          vAlong = position.y;
          float r = 1. + slope * position.y * 92.;
          vec4 w = modelMatrix * vec4(position.x * r * .995, position.y * 92. * scale, position.z * r * .995, 1.);
          vWorld = w.xyz;
          vN = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z));
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        uniform float opacity, light; varying float vAlong; varying vec3 vN, vWorld;
        void main() {
          float face = abs(dot(normalize(vN), normalize(cameraPosition - vWorld)));
          float a = mix(.45, 1., pow(1. - face, 2.)) * (1. - smoothstep(.55, 1., vAlong)) * opacity * ${i.toFixed(3)};
          gl_FragColor = vec4(${t?"vec3(.40, .34, .60)":"vec3(.34, .31, .46)"} * a, 1.);
          ${t?Zs(".51, .45, .68",1.05):Zs(".56, .53, .68",.85)}
        }`,side:ln,...Ec}));return e.frustumCulled=!1,e}function Wd(i,t){let e=new ze().setFromPoints(i);e.setAttribute("day",new ve(t,1));let n=new xs(e,new ge({uniforms:{now:{value:0},opacity:{value:0},light:dn},vertexShader:`
        attribute float day; uniform float now; varying float vA;
        void main() {
          float d = day - now;
          vA = d < 0. ? .9 * smoothstep(-15., -1., d) : .28 * (1. - smoothstep(9., 13., d));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,fragmentShader:`
        uniform float opacity, light; varying float vA;
        void main() { gl_FragColor = vec4(vec3(.46, .40, .66) * vA * opacity, 1.);
          ${Zs(".46, .39, .63",1.3)}
        }`,...Ec}));return n.frustumCulled=!1,n}function Xd(i){let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.font="400 26px Onest, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffffff",e.fillText(i,128,32);let n=new Ir(t);return n.colorSpace=Le,new Cr(new qi({map:n,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}))}function qd(){let i=new ye(new ti(2,2),new ge({uniforms:{light:dn},vertexShader:"varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, .9999, 1.); }",fragmentShader:`
        uniform float light; varying vec2 vP;
        void main() { float r = length(vP); gl_FragColor = vec4(.0015, .0012, .0024, 1. - smoothstep(.985, 1., r));
          #include <colorspace_fragment>
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.), light);
        }`,blending:Rs,depthTest:!1,depthWrite:!1}));return i.frustumCulled=!1,i.renderOrder=-1,i}var Yd=[["Sea of Tranquillity",8.35,30.83,"Mare Tranquillitatis, 876 km wide",1,"Mare Tranquillitatis"],["Sea of Rains",34.72,-14.91,"Mare Imbrium, 1,146 km wide",1,"Mare Imbrium"],["Ocean of Storms",20.67,-56.68,"Oceanus Procellarum, 2,592 km wide",1,"Oceanus Procellarum"],["Sea of Serenity",27.29,18.36,"Mare Serenitatis, 674 km wide",1,"Mare Serenitatis"],["Tycho",-43.3,-11.22,"Crater, 85 km wide",0,"Tycho (crater)"],["Copernicus",9.62,-20.08,"Crater, 96 km wide",0,"Copernicus (crater)"],["Apollo 11",.67,23.47,"First people on the Moon, 20 July 1969",0,"Apollo 11"],["Sea of Crises",16.18,59.1,"Mare Crisium, 556 km wide",1,"Mare Crisium"],["Sea of Clouds",-20.59,-17.29,"Mare Nubium, 714 km wide",1,"Mare Nubium"],["Sea of Fertility",-7.83,53.67,"Mare Fecunditatis, 840 km wide",1,"Mare Fecunditatis"],["Sea of Cold",57.59,-.01,"Mare Frigoris, 1,446 km wide",1,"Mare Frigoris"],["Sea of Moisture",-24.48,-38.57,"Mare Humorum, 420 km wide",1,"Mare Humorum"],["Sea of Nectar",-15.19,34.6,"Mare Nectaris, 339 km wide",1,"Mare Nectaris"],["Eastern Sea",-19.87,-94.67,"Mare Orientale, 294 km wide",1,"Mare Orientale"],["Sea of Moscow",27.28,148.12,"Mare Moscoviense, 276 km wide",1,"Mare Moscoviense"],["Tsiolkovskiy",-20.38,128.97,"Crater, 184 km wide",0,"Tsiolkovskiy (crater)"],["Hertzsprung",1.37,-128.66,"Crater, 536 km wide",0,"Hertzsprung (crater)"],["Korolev",-4.19,-157.41,"Crater, 423 km wide",0,"Korolev (crater)"],["Apollo crater",-35.69,-151.48,"Crater, 524 km wide",0,"Apollo (crater)"],["Sea of Cleverness",-33.25,164.83,"Mare Ingenii, 282 km wide",1,"Mare Ingenii"],["Mendeleev",5.38,141.17,"Crater, 325 km wide",0,"Mendeleev (crater)"],["South Pole\u2013Aitken basin",-53,-169,"The largest impact scar, about 2,500 km wide",1,"South Pole\u2013Aitken basin"],["Plato",51.62,-9.38,"Crater, 101 km wide",0,"Plato (crater)"],["Humboldt\u2019s Sea",56.92,81.54,"Mare Humboldtianum, 231 km wide",1,"Mare Humboldtianum"],["Smyth\u2019s Sea",-1.71,87.05,"Mare Smythii, 374 km wide",1,"Mare Smythii"],["Southern Sea",-47.77,91.99,"Mare Australe, 997 km wide",1,"Mare Australe"],["Vallis Snellius",-30.93,57.84,"Valley, 640 km long",1,"Vallis Snellius"],["Montes Apenninus",19.87,.03,"Mountain range, 600 km long",1,"Montes Apenninus"],["Rupes Altai",-24.32,23.12,"Cliff, 545 km long",0,"Rupes Altai"],["Sea of Islands",7.79,-30.64,"Mare Insularum, 512 km wide",1,"Mare Insularum"],["Vallis Rheita",-42.51,51.65,"Valley, 509 km long",1,"Vallis Rheita"],["Vallis Planck",-57.26,126.16,"Valley, 503 km long",1,"Vallis Planck"],["Montes Caucasus",37.52,9.93,"Mountain range, 444 km long",1,"Montes Caucasus"],["Lake of Dreams",37.56,30.8,"Lacus Somniorum, 425 km wide",1,"Lacus Somniorum"],["Montes Jura",47.49,-36.11,"Mountain range, 421 km long",1,"Montes Jura"],["Montes Haemus",17.11,12.03,"Mountain range, 385 km long",1,"Montes Haemus"],["Lake of Spring",-16.48,-85.91,"Lacus Veris, 383 km wide",1,"Lacus Veris"],["Lorentz",34.59,-97.19,"Crater, 378 km wide",0,"Lorentz (crater)"],["Sea of the Edge",12.7,86.52,"Mare Marginis, 358 km wide",1,"Mare Marginis"],["Known Sea",-10.53,-22.31,"Mare Cognitum, 350 km wide",1,"Mare Cognitum"],["Poincar\xE9",-56.86,163.99,"Crater, 346 km wide",0,"Poincar\xE9 (crater)"],["Harkhebi",40.87,98.74,"Crater, 337 km wide",0,"Harkhebi (crater)"],["Montes Alpes",48.36,-.58,"Mountain range, 334 km long",1,"Montes Alpes"],["Montes Carpatus",14.57,-23.62,"Mountain range, 334 km long",1,"Montes Carpatus"],["Birkhoff",58.45,-145.65,"Crater, 330 km wide",0,"Birkhoff (crater)"],["Planck",-57.27,135.34,"Crater, 319 km wide",0,"Planck (crater)"],["Bay of Seething",12.1,-8.34,"Sinus Aestuum, 316 km wide",1,"Sinus Aestuum"],["Schr\xF6dinger",-74.73,132.93,"Crater, 316 km wide",0,"Schr\xF6dinger (crater)"],["Vallis Schr\xF6dinger",-66.52,104.88,"Valley, 302 km long",1,"Vallis Schr\xF6dinger"],["Bailly",-66.82,-68.9,"Crater, 301 km wide",0,"Bailly (crater)"],["Marsh of Epidemics",-32,-27.54,"Palus Epidemiarum, 300 km wide",1,"Palus Epidemiarum"],["Vallis Bouvard",-38.45,-82.32,"Valley, 288 km long",1,"Vallis Bouvard"],["Bay of the Centre",1.63,1.03,"Sinus Medii, 287 km wide",1,"Sinus Medii"],["Gagarin",-19.66,149.35,"Crater, 262 km wide",0,"Gagarin (crater)"],["Milne",-31,112.78,"Crater, 260 km wide",0,"Milne (crater)"],["Montes Pyrenaeus",-14.05,41.51,"Mountain range, 251 km long",1,"Montes Pyrenaeus"],["Bay of Rainbows",45.01,-31.67,"Sinus Iridum, 249 km wide",1,"Sinus Iridum"],["Rima Ariadaeus",6.48,13.44,"Rille, 247 km long",0,"Rima Ariadaeus"],["Sea of Waves",7.49,68.66,"Mare Undarum, 245 km wide",1,"Mare Undarum"],["Sea of Vapours",13.2,4.09,"Mare Vaporum, 242 km wide",1,"Mare Vaporum"],["Fermi",-19.61,123.24,"Crater, 241 km wide",0,"Fermi (crater)"],["Van de Graaff",-27.04,172.01,"Crater, 240 km wide",0,"Van de Graaff (crater)"],["Leibnitz",-38.24,179.35,"Crater, 237 km wide",0,"Leibnitz (crater)"],["Grimaldi",-5.38,-68.36,"Crater, 235 km wide",0,"Grimaldi (crater)"],["d\u2019Alembert",51.07,164.89,"Crater, 234 km wide",0,"d\u2019Alembert (crater)"],["Pasteur",-11.58,104.91,"Crater, 233 km wide",0,"Pasteur (crater)"],["Galois",-13.94,-152.99,"Crater, 232 km wide",0,"Galois (crater)"],["Clavius",-58.62,-14.73,"Crater, 231 km wide",0,"Clavius (crater)"],["Deslandres",-32.55,-5.57,"Crater, 227 km wide",0,"Deslandres (crater)"],["Campbell",45.57,152.91,"Crater, 222 km wide",0,"Campbell (crater)"],["Landau",42.16,-119.34,"Crater, 218 km wide",0,"Landau (crater)"],["Bel\u2019kovich",61.53,90.15,"Crater, 215 km wide",0,"Bel\u2019kovich (crater)"],["Poczobutt",57.27,-99.23,"Crater, 212 km wide",0,"Poczobutt (crater)"],["Schickard",-44.38,-55.11,"Crater, 212 km wide",0,"Schickard (crater)"],["Schwarzschild",70.08,121.57,"Crater, 211 km wide",0,"Schwarzschild (crater)"],["Vallis Baade",-45.55,-77.23,"Valley, 207 km long",1,"Vallis Baade"],["Rima Hyginus",7.62,6.77,"Rille, 204 km long",0,"Rima Hyginus"],["Oppenheimer",-35.32,-166.03,"Crater, 201 km wide",0,"Oppenheimer (crater)"],["Janssen",-44.96,40.82,"Crater, 201 km wide",0,"Janssen (crater)"],["Humboldt",-27.02,80.96,"Crater, 199 km wide",0,"Humboldt (crater)"],["Lake of Autumn",-11.81,-83.17,"Lacus Autumni, 196 km wide",1,"Lacus Autumni"],["Bay of Dew",50.26,-50.86,"Sinus Roris, 195 km wide",1,"Sinus Roris"],["Montes Riphaeus",-7.48,-27.6,"Mountain range, 190 km long",1,"Montes Riphaeus"],["Zeeman",-75.07,-135.06,"Crater, 187 km wide",0,"Zeeman (crater)"],["Von K\xE1rm\xE1n",-44.45,176.25,"Crater, 186 km wide",0,"Von K\xE1rm\xE1n (crater)"],["Vallis Schr\xF6teri",26.16,-51.58,"Valley, 185 km long",1,"Vallis Schr\xF6teri"],["Petavius",-25.39,60.78,"Crater, 184 km wide",0,"Petavius (crater)"],["Mandel\u2019shtam",5.7,162.39,"Crater, 182 km wide",0,"Mandel\u2019shtam (crater)"],["Einstein",16.6,-88.65,"Crater, 181 km wide",0,"Einstein (crater)"],["Rozhdestvenskiy",84.99,-157.89,"Crater, 181 km wide",0,"Rozhdestvenskiy (crater)"],["Fabry",43.07,100.68,"Crater, 179 km wide",0,"Fabry (crater)"],["Schiller",-51.72,-39.78,"Crater, 179 km wide",0,"Schiller (crater)"],["Chebyshev",-34.01,-132.88,"Crater, 179 km wide",0,"Chebyshev (crater)"],["Mach",18.13,-149.24,"Crater, 175 km wide",0,"Mach (crater)"],["Hilbert",-17.87,108.32,"Crater, 173 km wide",0,"Hilbert (crater)"],["Joliot",25.79,93.39,"Crater, 173 km wide",0,"Joliot (crater)"],["Vertregt",-19.3,171.12,"Crater, 173 km wide",0,"Vertregt (crater)"],["Gauss",36.01,79.08,"Crater, 171 km wide",0,"Gauss (crater)"],["W. Bond",65.41,3.52,"Crater, 171 km wide",0,"W. Bond (crater)"],["Rupes Cauchy",9.31,37.08,"Cliff, 170 km long",0,"Rupes Cauchy"],["Montes Taurus",27.32,40.34,"Mountain range, 166 km long",1,"Montes Taurus"],["Rowland",56.98,-162.48,"Crater, 166 km wide",0,"Rowland (crater)"],["Compton",55.86,104.05,"Crater, 165 km wide",0,"Compton (crater)"],["Heaviside",-10.44,166.77,"Crater, 164 km wide",0,"Heaviside (crater)"],["Struve",23.41,-76.65,"Crater, 164 km wide",0,"Struve (crater)"],["Hausen",-65.11,-88.49,"Crater, 163 km wide",0,"Hausen (crater)"],["Richardson",30.93,99.89,"Crater, 163 km wide",0,"Richardson (crater)"],["Drygalski",-79.57,-87.18,"Crater, 162 km wide",0,"Drygalski (crater)"],["Lagrange",-32.6,-71.45,"Crater, 162 km wide",0,"Lagrange (crater)"],["Lippmann",-55.43,-114.32,"Crater, 160 km wide",0,"Lippmann (crater)"],["Tsander (Zander)",5.39,-149.69,"Crater, 160 km wide",0,"Tsander (Zander) (crater)"],["Montes Agricola",29.06,-54.07,"Mountain range, 160 km long",1,"Montes Agricola"],["Lake of Death",45.13,27.32,"Lacus Mortis, 159 km wide",1,"Lacus Mortis"],["Keeler",-9.78,161.78,"Crater, 158 km wide",0,"Keeler (crater)"],["Ashbrook",-81.1,-110.57,"Crater, 158 km wide",0,"Ashbrook (crater)"],["Hedin",2.87,-76.57,"Crater, 157 km wide",0,"Hedin (crater)"],["Riccioli",-2.9,-74.42,"Crater, 156 km wide",0,"Riccioli (crater)"],["Maginus",-50.03,-5.98,"Crater, 156 km wide",0,"Maginus (crater)"],["Vallis Alpes",49.21,3.63,"Valley, 155 km long",1,"Vallis Alpes"],["J. Herschel",62.31,-41.86,"Crater, 154 km wide",0,"J. Herschel (crater)"],["Ptolemaeus",-9.16,-1.84,"Crater, 154 km wide",0,"Ptolemaeus (crater)"],["Roche",-42.37,136.54,"Crater, 153 km wide",0,"Roche (crater)"],["Sommerfeld",64.83,-161.54,"Crater, 151 km wide",0,"Sommerfeld (crater)"],["Lyot",-50.47,84.8,"Crater, 151 km wide",0,"Lyot (crater)"],["Apollo 12",-3.01,-23.42,"Landed 19 November 1969",0,"Apollo 12"],["Apollo 14",-3.65,-17.47,"Landed 5 February 1971",0,"Apollo 14"],["Apollo 15",26.13,3.63,"Landed 30 July 1971",0,"Apollo 15"],["Apollo 16",-8.97,15.5,"Landed 21 April 1972",0,"Apollo 16"],["Apollo 17",20.19,30.77,"Last people on the Moon, 11 December 1972",0,"Apollo 17"],["Chang\u2019e 4",-45.46,177.59,"First landing on the far side, 2019",0,"Chang\u2019e 4"],["Chandrayaan-3",-69.37,32.32,"First landing near the south pole, 2023",0,"Chandrayaan-3"],["Fersman",17.9,-126.06,"Crater, 148 km wide",0,"Fersman (crater)"],["Babbage",59.56,-57.38,"Crater, 147 km wide",0,"Babbage (crater)"],["Montes Archimedes",25.39,-5.25,"Mountain range, 147 km long",1,"Montes Archimedes"],["Serpent Sea",22.43,67.58,"Mare Anguis, 146 km wide",1,"Mare Anguis"],["Jules Verne",-34.85,147.28,"Crater, 146 km wide",0,"Jules Verne (crater)"],["Longomontanus",-49.55,-21.88,"Crater, 145 km wide",0,"Longomontanus (crater)"],["Blackett",-37.55,-115.84,"Crater, 145 km wide",0,"Blackett (crater)"],["Hirayama",-6.01,93.63,"Crater, 145 km wide",0,"Hirayama (crater)"],["Pythagoras",63.68,-62.98,"Crater, 145 km wide",0,"Pythagoras (crater)"],["Neper",8.76,84.58,"Crater, 144 km wide",0,"Neper (crater)"],["Hipparchus",-5.36,4.91,"Crater, 144 km wide",0,"Hipparchus (crater)"],["Foaming Sea",1.3,65.3,"Mare Spumans, 143 km wide",1,"Mare Spumans"],["Pavlov",-28.28,142.4,"Crater, 143 km wide",0,"Pavlov (crater)"],["Vendelinus",-16.46,61.55,"Crater, 141 km wide",0,"Vendelinus (crater)"],["Mendel",-48.83,-109.86,"Crater, 140 km wide",0,"Mendel (crater)"],["Fowler",42.59,-145.27,"Crater, 140 km wide",0,"Fowler (crater)"],["Curie",-23.05,92.28,"Crater, 139 km wide",0,"Curie (crater)"],["Antoniadi",-69.3,-173.06,"Crater, 138 km wide",0,"Antoniadi (crater)"],["Abel",-34.63,85.78,"Crater, 137 km wide",0,"Abel (crater)"],["Minnaert",-67.54,178.57,"Crater, 137 km wide",0,"Minnaert (crater)"],["Brianchon",74.75,-88.36,"Crater, 137 km wide",0,"Brianchon (crater)"],["Balmer",-20.27,70.22,"Crater, 136 km wide",0,"Balmer (crater)"],["De La Rue",59.02,52.84,"Crater, 135 km wide",0,"De La Rue (crater)"],["Furnerius",-36,60.54,"Crater, 135 km wide",0,"Furnerius (crater)"],["Walther",-33.25,.62,"Crater, 134 km wide",0,"Walther (crater)"],["Mee",-43.63,-35.19,"Crater, 134 km wide",0,"Mee (crater)"],["Hecataeus",-22.06,79.68,"Crater, 134 km wide",0,"Hecataeus (crater)"],["Nam Byeong-Cheol",-14.66,-123.41,"Crater, 132 km wide",0,"Nam Byeong-Cheol (crater)"],["Langrenus",-8.86,61.04,"Crater, 132 km wide",0,"Langrenus (crater)"],["Albategnius",-11.24,4.01,"Crater, 131 km wide",0,"Albategnius (crater)"],["Cleomedes",27.6,55.5,"Crater, 131 km wide",0,"Cleomedes (crater)"],["St\xF6fler",-41.24,5.93,"Crater, 130 km wide",0,"St\xF6fler (crater)"],["Avogadro",63.21,165.36,"Crater, 130 km wide",0,"Avogadro (crater)"],["Stebbins",64.36,-142.64,"Crater, 130 km wide",0,"Stebbins (crater)"],["Aitken",-16.44,172.96,"Crater, 130 km wide",0,"Aitken (crater)"],["R\xF6ntgen",32.88,-91.42,"Crater, 128 km wide",0,"R\xF6ntgen (crater)"],["Boussingault",-70.21,53.73,"Crater, 128 km wide",0,"Boussingault (crater)"],["Poynting",17.5,-133.38,"Crater, 128 km wide",0,"Poynting (crater)"],["Paschen",-14.06,-140.53,"Crater, 127 km wide",0,"Paschen (crater)"],["Szilard",33.71,105.78,"Crater, 127 km wide",0,"Szilard (crater)"],["Debye",49.43,-176.03,"Crater, 127 km wide",0,"Debye (crater)"],["Regiomontanus",-28.28,-1.09,"Crater, 127 km wide",0,"Regiomontanus (crater)"],["Fleming",14.91,109.28,"Crater, 126 km wide",0,"Fleming (crater)"],["Carnot",52.09,-144.2,"Crater, 126 km wide",0,"Carnot (crater)"],["Zwicky",-16.17,167.64,"Crater, 126 km wide",0,"Zwicky (crater)"],["Sklodowska",-18.04,96.15,"Crater, 126 km wide",0,"Sklodowska (crater)"],["Le Gentil",-74.27,-76.02,"Crater, 125 km wide",0,"Le Gentil (crater)"],["Leeuwenhoek",-29.28,-178.87,"Crater, 125 km wide",0,"Leeuwenhoek (crater)"],["Meton",73.57,19.63,"Crater, 125 km wide",0,"Meton (crater)"],["Chaplygin",-5.76,150.24,"Crater, 123 km wide",0,"Chaplygin (crater)"],["Michelson",6.72,-121.55,"Crater, 123 km wide",0,"Michelson (crater)"],["Weyl",15.97,-120.53,"Crater, 123 km wide",0,"Weyl (crater)"],["Messala",39.31,60.06,"Crater, 122 km wide",0,"Messala (crater)"],["Darwin",-19.93,-69.21,"Crater, 122 km wide",0,"Darwin (crater)"],["Endymion",53.61,56.48,"Crater, 122 km wide",0,"Endymion (crater)"],["Hildegard",-51.68,127.74,"Crater, 122 km wide",0,"Hildegard (crater)"],["Demonax",-78.09,59.36,"Crater, 122 km wide",0,"Demonax (crater)"],["Lebedev",-46.8,107.89,"Crater, 122 km wide",0,"Lebedev (crater)"],["Nernst",35.57,-94.64,"Crater, 122 km wide",0,"Nernst (crater)"],["Klaproth",-69.85,-26.26,"Crater, 121 km wide",0,"Klaproth (crater)"],["Orontius",-40.37,-3.96,"Crater, 121 km wide",0,"Orontius (crater)"],["Fracastorius",-21.36,33.07,"Crater, 121 km wide",0,"Fracastorius (crater)"],["Eddington",21.5,-72.02,"Crater, 120 km wide",0,"Eddington (crater)"],["Brouwer",-35.82,-124.75,"Crater, 120 km wide",0,"Brouwer (crater)"],["South",57.58,-50.94,"Crater, 119 km wide",0,"South (crater)"],["Riemann",39.38,87.18,"Crater, 118 km wide",0,"Riemann (crater)"],["Letronne",-10.5,-42.49,"Crater, 118 km wide",0,"Letronne (crater)"],["Xenophanes",57.49,-82.01,"Crater, 118 km wide",0,"Xenophanes (crater)"],["Thomson",-32.32,166.04,"Crater, 117 km wide",0,"Thomson (crater)"],["Volta",53.9,-84.77,"Crater, 117 km wide",0,"Volta (crater)"],["Nansen",81.17,95.38,"Crater, 117 km wide",0,"Nansen (crater)"],["Rima Hadley",25.72,3.15,"Rille, 116 km long",0,"Rima Hadley"],["K\xE4stner",-6.9,78.94,"Crater, 116 km wide",0,"K\xE4stner (crater)"],["Rupes Recta",-21.67,-7.7,"Cliff, 116 km long",0,"Rupes Recta"],["Barnard",-29.79,85.95,"Crater, 116 km wide",0,"Barnard (crater)"],["Maurolycus",-41.77,13.92,"Crater, 115 km wide",0,"Maurolycus (crater)"],["Goldschmidt",73.04,-3.37,"Crater, 115 km wide",0,"Goldschmidt (crater)"],["Phocylides",-52.79,-57.31,"Crater, 115 km wide",0,"Phocylides (crater)"],["Purbach",-25.51,-2.03,"Crater, 115 km wide",0,"Purbach (crater)"],["Lamarck",-23.12,-70.06,"Crater, 115 km wide",0,"Lamarck (crater)"],["Emden",62.76,-176.51,"Crater, 115 km wide",0,"Emden (crater)"],["Moretus",-70.63,-5.95,"Crater, 114 km wide",0,"Moretus (crater)"],["Plaskett",81.63,176.71,"Crater, 114 km wide",0,"Plaskett (crater)"],["Gamow",65.29,144.65,"Crater, 114 km wide",0,"Gamow (crater)"],["Hevelius",2.2,-67.46,"Crater, 114 km wide",0,"Hevelius (crater)"],["Rayleigh",29.12,89.45,"Crater, 114 km wide",0,"Rayleigh (crater)"],["Kovalevskaya",30.86,-129.44,"Crater, 114 km wide",0,"Kovalevskaya (crater)"],["Hommel",-54.74,32.93,"Crater, 114 km wide",0,"Hommel (crater)"],["Wiener",40.9,146.51,"Crater, 113 km wide",0,"Wiener (crater)"],["Van der Waals",-43.56,119.98,"Crater, 113 km wide",0,"Van der Waals (crater)"],["Stefan",46.33,-108.77,"Crater, 112 km wide",0,"Stefan (crater)"],["Montes Teneriffe",47.89,-13.19,"Mountain range, 112 km long",1,"Montes Teneriffe"],["Alden",-23.51,111.11,"Crater, 111 km wide",0,"Alden (crater)"],["Gassendi",-17.55,-39.96,"Crater, 111 km wide",0,"Gassendi (crater)"],["Kurchatov",38.3,141.74,"Crater, 111 km wide",0,"Kurchatov (crater)"],["Alphonsus",-13.39,-2.85,"Crater, 111 km wide",0,"Alphonsus (crater)"],["Helmholtz",-68.64,65.34,"Crater, 110 km wide",0,"Helmholtz (crater)"],["Scheiner",-60.35,-27.81,"Crater, 110 km wide",0,"Scheiner (crater)"],["Charlier",36.22,-131.69,"Crater, 110 km wide",0,"Charlier (crater)"],["Sternfeld",-19.75,-142.27,"Crater, 110 km wide",0,"Sternfeld (crater)"],["Maxwell",29.9,98.53,"Crater, 109 km wide",0,"Maxwell (crater)"],["H. G. Wells",40.84,122.63,"Crater, 109 km wide",0,"H. G. Wells (crater)"],["Repsold",51.31,-78.41,"Crater, 109 km wide",0,"Repsold (crater)"],["Hermite",86.17,-93.32,"Crater, 109 km wide",0,"Hermite (crater)"],["Levi-Civita",-23.34,143.14,"Crater, 108 km wide",0,"Levi-Civita (crater)"],["Pascal",74.36,-70.63,"Crater, 108 km wide",0,"Pascal (crater)"],["Ostwald",10.24,121.95,"Crater, 108 km wide",0,"Ostwald (crater)"],["Scott",-82.35,48.52,"Crater, 108 km wide",0,"Scott (crater)"],["Minkowski",-56.13,-145.8,"Crater, 108 km wide",0,"Minkowski (crater)"],["van\u2019t Hoff",61.75,-132.68,"Crater, 107 km wide",0,"van\u2019t Hoff (crater)"],["Fizeau",-58.19,-134.11,"Crater, 107 km wide",0,"Fizeau (crater)"],["Blancanus",-63.77,-21.63,"Crater, 106 km wide",0,"Blancanus (crater)"],["Buffon",-40.64,-133.53,"Crater, 106 km wide",0,"Buffon (crater)"],["Numerov",-70.52,-162.2,"Crater, 105 km wide",0,"Numerov (crater)"],["Anderson",15.5,170.79,"Crater, 105 km wide",0,"Anderson (crater)"],["Langemak",-9.93,119.45,"Crater, 105 km wide",0,"Langemak (crater)"],["Phillips",-26.57,75.67,"Crater, 104 km wide",0,"Phillips (crater)"],["Fitzgerald",26.67,-172.14,"Crater, 104 km wide",0,"Fitzgerald (crater)"],["Lamb",-42.67,100.94,"Crater, 104 km wide",0,"Lamb (crater)"],["Lundmark",-38.87,152.56,"Crater, 103 km wide",0,"Lundmark (crater)"],["Wyld",-1.42,98.1,"Crater, 103 km wide",0,"Wyld (crater)"],["Amundsen",-84.44,83.07,"Crater, 103 km wide",0,"Amundsen (crater)"],["Russell",26.51,-75.55,"Crater, 103 km wide",0,"Russell (crater)"],["Saha",-1.69,103.04,"Crater, 103 km wide",0,"Saha (crater)"],["Casatus",-72.7,-30.75,"Crater, 103 km wide",0,"Casatus (crater)"],["Seyfert",29.26,114.33,"Crater, 103 km wide",0,"Seyfert (crater)"],["Piazzi",-36.16,-68.01,"Crater, 103 km wide",0,"Piazzi (crater)"],["Bolyai",-33.85,126.12,"Crater, 102 km wide",0,"Bolyai (crater)"],["E\xF6tv\xF6s",-35.61,134.43,"Crater, 102 km wide",0,"E\xF6tv\xF6s (crater)"],["Doppler",-12.58,-159.84,"Crater, 102 km wide",0,"Doppler (crater)"],["G\xE4rtner",59.24,34.76,"Crater, 102 km wide",0,"G\xE4rtner (crater)"],["Yablochkov",60.78,127.58,"Crater, 101 km wide",0,"Yablochkov (crater)"],["Fridman (Friedmann)",-12.48,-126.88,"Crater, 101 km wide",0,"Fridman (Friedmann) (crater)"],["Wilhelm",-43.21,-20.94,"Crater, 101 km wide",0,"Wilhelm (crater)"],["Ventris",-4.77,157.97,"Crater, 101 km wide",0,"Ventris (crater)"],["Pitatus",-29.88,-13.53,"Crater, 101 km wide",0,"Pitatus (crater)"],["Cabeus",-85.33,-42.13,"Crater, 101 km wide",0,"Cabeus (crater)"],["Gilbert",-3.19,76.16,"Crater, 100 km wide",0,"Gilbert (crater)"],["Schuster",4.44,146.42,"Crater, 100 km wide",0,"Schuster (crater)"],["Seares",73.74,147.23,"Crater, 100 km wide",0,"Seares (crater)"],["Larmor",31.85,-179.67,"Crater, 99 km wide",0,"Larmor (crater)"],["Curtius",-67.08,4.4,"Crater, 99 km wide",0,"Curtius (crater)"],["Banachiewicz",5.28,80.01,"Crater, 99 km wide",0,"Banachiewicz (crater)"],["Paraskevopoulos",50.09,-150.34,"Crater, 99 km wide",0,"Paraskevopoulos (crater)"],["Gerard",44.54,-80.51,"Crater, 99 km wide",0,"Gerard (crater)"],["Catharina",-17.98,23.55,"Crater, 99 km wide",0,"Catharina (crater)"],["Chr\xE9tien",-46.11,162.99,"Crater, 99 km wide",0,"Chr\xE9tien (crater)"],["Theophilus",-11.45,26.28,"Crater, 99 km wide",0,"Theophilus (crater)"],["Guyot",11.63,117.12,"Crater, 98 km wide",0,"Guyot (crater)"],["Vavilov",-.87,-138.77,"Crater, 98 km wide",0,"Vavilov (crater)"],["Cyrillus",-13.29,24.07,"Crater, 98 km wide",0,"Cyrillus (crater)"],["Kondratyuk",-15.33,115.8,"Crater, 98 km wide",0,"Kondratyuk (crater)"],["Vestine",33.87,93.68,"Crater, 98 km wide",0,"Vestine (crater)"],["Sacrobosco",-23.75,16.64,"Crater, 98 km wide",0,"Sacrobosco (crater)"],["Sikorsky",-65.89,103.65,"Crater, 98 km wide",0,"Sikorsky (crater)"],["Joule",27.15,-144.14,"Crater, 98 km wide",0,"Joule (crater)"],["Byrd",85.43,10.07,"Crater, 97 km wide",0,"Byrd (crater)"],["Schlesinger",47.12,-138.98,"Crater, 97 km wide",0,"Schlesinger (crater)"],["Mitra",17.76,-154.65,"Crater, 97 km wide",0,"Mitra (crater)"],["Neujmin",-26.68,125.17,"Crater, 97 km wide",0,"Neujmin (crater)"],["Arzachel",-18.26,-1.93,"Crater, 97 km wide",0,"Arzachel (crater)"],["Fra Mauro",-6.06,-16.97,"Crater, 97 km wide",0,"Fra Mauro (crater)"],["von B\xE9k\xE9sy",51.92,126.73,"Crater, 96 km wide",0,"von B\xE9k\xE9sy (crater)"],["Manzinus",-67.51,26.37,"Crater, 96 km wide",0,"Manzinus (crater)"],["Wegener",45.21,-113.81,"Crater, 96 km wide",0,"Wegener (crater)"],["Babcock",4.13,94.14,"Crater, 95 km wide",0,"Babcock (crater)"],["Pauli",-44.76,137.35,"Crater, 95 km wide",0,"Pauli (crater)"],["Posidonius",31.88,29.99,"Crater, 95 km wide",0,"Posidonius (crater)"],["Alexander",40.25,13.69,"Crater, 95 km wide",0,"Alexander (crater)"],["Koch",-42.13,150.33,"Crater, 95 km wide",0,"Koch (crater)"],["Inghirami",-47.49,-68.95,"Crater, 95 km wide",0,"Inghirami (crater)"],["Boguslawsky",-72.9,43.26,"Crater, 95 km wide",0,"Boguslawsky (crater)"],["Parenago",25.88,-108.91,"Crater, 95 km wide",0,"Parenago (crater)"],["Vetchinkin",9.77,131.08,"Crater, 94 km wide",0,"Vetchinkin (crater)"],["Kekul\xE9",16.31,-138.47,"Crater, 94 km wide",0,"Kekul\xE9 (crater)"],["Milankovi\u0107",76.53,171.35,"Crater, 94 km wide",0,"Milankovi\u0107 (crater)"],["Isaev",-17.57,147.49,"Crater, 94 km wide",0,"Isaev (crater)"],["Millikan",46.76,121.52,"Crater, 94 km wide",0,"Millikan (crater)"],["Barrow",71.28,7.59,"Crater, 94 km wide",0,"Barrow (crater)"],["Berlage",-63.04,-163.61,"Crater, 94 km wide",0,"Berlage (crater)"],["Icarus",-5.49,-173.26,"Crater, 94 km wide",0,"Icarus (crater)"],["Lema\xEEtre",-61.36,-149.98,"Crater, 94 km wide",0,"Lema\xEEtre (crater)"],["Daedalus",-5.83,179.4,"Crater, 94 km wide",0,"Daedalus (crater)"],["Vasco da Gama",13.78,-83.94,"Crater, 94 km wide",0,"Vasco da Gama (crater)"],["Crommelin",-67.46,-147.95,"Crater, 93 km wide",0,"Crommelin (crater)"],["Petzval",-62.73,-110.83,"Crater, 93 km wide",0,"Petzval (crater)"],["Goddard",15.15,89.13,"Crater, 93 km wide",0,"Goddard (crater)"],["Arnold",66.98,35.83,"Crater, 93 km wide",0,"Arnold (crater)"],["Parkhurst",-33.29,103.69,"Crater, 93 km wide",0,"Parkhurst (crater)"],["Shayn",32.52,172.42,"Crater, 93 km wide",0,"Shayn (crater)"],["Montes Harbinger",26.89,-41.29,"Mountain range, 93 km long",1,"Montes Harbinger"],["Bose",-53.95,-169.36,"Crater, 93 km wide",0,"Bose (crater)"],["Davisson",-37.93,-174.97,"Crater, 92 km wide",0,"Davisson (crater)"],["Cockcroft",31.09,-162.91,"Crater, 92 km wide",0,"Cockcroft (crater)"],["Papaleksi",10.15,163.95,"Crater, 92 km wide",0,"Papaleksi (crater)"],["Vernadskiy",23.11,130.43,"Crater, 92 km wide",0,"Vernadskiy (crater)"],["Kibal\u2019chich",2.72,-147.18,"Crater, 92 km wide",0,"Kibal\u2019chich (crater)"],["Rosenberger",-55.49,43.15,"Crater, 92 km wide",0,"Rosenberger (crater)"],["Langmuir",-35.85,-128.89,"Crater, 92 km wide",0,"Langmuir (crater)"],["Gruemberger",-67.04,-10.3,"Crater, 91 km wide",0,"Gruemberger (crater)"],["Ansgarius",-12.92,79.72,"Crater, 91 km wide",0,"Ansgarius (crater)"],["Pont\xE9coulant",-58.78,66.07,"Crater, 91 km wide",0,"Pont\xE9coulant (crater)"],["Karpinskiy",72.61,166.8,"Crater, 91 km wide",0,"Karpinskiy (crater)"],["Lipskiy",-2.15,-179.38,"Crater, 91 km wide",0,"Lipskiy (crater)"],["Lomonosov",27.35,98.28,"Crater, 91 km wide",0,"Lomonosov (crater)"],["Hess",-54.47,174.19,"Crater, 90 km wide",0,"Hess (crater)"],["Gerasimovich",-22.95,-123.42,"Crater, 90 km wide",0,"Gerasimovich (crater)"],["Love",-6.33,129.17,"Crater, 90 km wide",0,"Love (crater)"],["Brenner",-39.09,39.11,"Crater, 90 km wide",0,"Brenner (crater)"],["Birmingham",65.12,-10.7,"Crater, 90 km wide",0,"Birmingham (crater)"],["Robertson",21.84,-105.37,"Crater, 90 km wide",0,"Robertson (crater)"],["Coulomb",54.46,-115,"Crater, 90 km wide",0,"Coulomb (crater)"],["Baillaud",74.61,37.35,"Crater, 89 km wide",0,"Baillaud (crater)"],["Roberts",70.66,-174.25,"Crater, 89 km wide",0,"Roberts (crater)"],["Vlacq",-53.39,38.69,"Crater, 89 km wide",0,"Vlacq (crater)"],["Laue",28.29,-97.05,"Crater, 89 km wide",0,"Laue (crater)"],["Moseley",20.95,-90.2,"Crater, 89 km wide",0,"Moseley (crater)"],["Lagalla",-44.48,-22.36,"Crater, 89 km wide",0,"Lagalla (crater)"],["Perepelkin",-9.99,128.8,"Crater, 89 km wide",0,"Perepelkin (crater)"],["Vening Meinesz",-.1,162.51,"Crater, 89 km wide",0,"Vening Meinesz (crater)"],["Chandler",43.65,171.76,"Crater, 89 km wide",0,"Chandler (crater)"],["McMath",16.63,-166.09,"Crater, 89 km wide",0,"McMath (crater)"],["Gemma Frisius",-34.33,13.37,"Crater, 89 km wide",0,"Gemma Frisius (crater)"],["Pingr\xE9",-58.64,-73.95,"Crater, 88 km wide",0,"Pingr\xE9 (crater)"],["Ibn Firnas",6.83,122.3,"Crater, 88 km wide",0,"Ibn Firnas (crater)"],["Spencer Jones",13.06,165.84,"Crater, 88 km wide",0,"Spencer Jones (crater)"],["Atlas",46.74,44.38,"Crater, 88 km wide",0,"Atlas (crater)"],["Hopmann",-51.01,159.23,"Crater, 88 km wide",0,"Hopmann (crater)"],["Berkner",25.13,-105.24,"Crater, 88 km wide",0,"Berkner (crater)"],["Piccolomini",-29.7,32.2,"Crater, 88 km wide",0,"Piccolomini (crater)"],["Aristoteles",50.24,17.32,"Crater, 88 km wide",0,"Aristoteles (crater)"],["Schl\xFCter",-5.93,-83.39,"Crater, 88 km wide",0,"Schl\xFCter (crater)"],["Prandtl",-59.62,141.54,"Crater, 88 km wide",0,"Prandtl (crater)"],["Hahn",31.22,73.55,"Crater, 87 km wide",0,"Hahn (crater)"],["Perrine",42.11,-127.95,"Crater, 87 km wide",0,"Perrine (crater)"],["Meitner",-10.87,113.1,"Crater, 87 km wide",0,"Meitner (crater)"],["Lobachevskiy",9.76,113.07,"Crater, 87 km wide",0,"Lobachevskiy (crater)"],["Vieta",-29.31,-56.53,"Crater, 87 km wide",0,"Vieta (crater)"],["Wurzelbauer",-34.04,-16.06,"Crater, 87 km wide",0,"Wurzelbauer (crater)"],["Tikhomirov",24.2,161.33,"Crater, 86 km wide",0,"Tikhomirov (crater)"],["Scaliger",-27.26,109.14,"Crater, 86 km wide",0,"Scaliger (crater)"],["Bell",21.98,-96.53,"Crater, 86 km wide",0,"Bell (crater)"],["Hayn",64.56,83.87,"Crater, 86 km wide",0,"Hayn (crater)"],["Snellius",-29.33,55.7,"Crater, 86 km wide",0,"Snellius (crater)"],["Paracelsus",-22.92,163.44,"Crater, 86 km wide",0,"Paracelsus (crater)"],["Schomberger",-76.64,24.69,"Crater, 86 km wide",0,"Schomberger (crater)"],["Heraclitus",-49.31,6.42,"Crater, 86 km wide",0,"Heraclitus (crater)"],["Cremona",67.24,-90.86,"Crater, 85 km wide",0,"Cremona (crater)"],["Desargues",70.25,-73.42,"Crater, 85 km wide",0,"Desargues (crater)"],["Julius Caesar",9.17,15.21,"Crater, 85 km wide",0,"Julius Caesar (crater)"],["Wargentin",-49.53,-60.44,"Crater, 85 km wide",0,"Wargentin (crater)"],["Mezentsev",71.77,-129.64,"Crater, 85 km wide",0,"Mezentsev (crater)"],["Byrgius",-24.73,-65.38,"Crater, 84 km wide",0,"Byrgius (crater)"],["Mersenius",-21.49,-49.34,"Crater, 84 km wide",0,"Mersenius (crater)"],["Hale",-74.13,91.71,"Crater, 84 km wide",0,"Hale (crater)"],["Neumayer",-71.16,70.92,"Crater, 84 km wide",0,"Neumayer (crater)"],["Lam\xE9",-14.76,64.56,"Crater, 84 km wide",0,"Lam\xE9 (crater)"],["Smoluchowski",60.22,-96.91,"Crater, 84 km wide",0,"Smoluchowski (crater)"],["Wood",43.66,-121.83,"Crater, 84 km wide",0,"Wood (crater)"],["Rocca",-12.89,-72.89,"Crater, 84 km wide",0,"Rocca (crater)"],["Tikhov",61.66,172.29,"Crater, 84 km wide",0,"Tikhov (crater)"],["Ioffe",-14.38,-129.16,"Crater, 84 km wide",0,"Ioffe (crater)"],["Newton",-76.52,-17.44,"Crater, 84 km wide",0,"Newton (crater)"],["Maksutov",-40.75,-168.65,"Crater, 84 km wide",0,"Maksutov (crater)"],["Metius",-40.42,43.37,"Crater, 84 km wide",0,"Metius (crater)"],["Montgolfier",47.06,-160.08,"Crater, 84 km wide",0,"Montgolfier (crater)"],["Von Zeipel",42.19,-141.93,"Crater, 83 km wide",0,"Von Zeipel (crater)"],["Lyman",-64.96,162.47,"Crater, 83 km wide",0,"Lyman (crater)"],["Montes Recti",48.3,-19.72,"Mountain range, 83 km long",1,"Montes Recti"],["Lamont",5.14,23.32,"Crater, 83 km wide",0,"Lamont (crater)"],["Freundlich",25,170.89,"Crater, 83 km wide",0,"Freundlich (crater)"],["Hertz",13.32,104.56,"Crater, 83 km wide",0,"Hertz (crater)"],["Mouchez",78.38,-26.82,"Crater, 83 km wide",0,"Mouchez (crater)"],["Barocius",-44.98,16.81,"Crater, 83 km wide",0,"Barocius (crater)"],["Rabbi Levi",-34.78,23.46,"Crater, 82 km wide",0,"Rabbi Levi (crater)"],["Alder",-48.63,-177.88,"Crater, 82 km wide",0,"Alder (crater)"],["Hase",-29.37,62.68,"Crater, 82 km wide",0,"Hase (crater)"],["Zhukovskiy",7.55,-167.28,"Crater, 82 km wide",0,"Zhukovskiy (crater)"],["Oresme",-42.61,169.22,"Crater, 82 km wide",0,"Oresme (crater)"],["Dellinger",-6.87,140.7,"Crater, 82 km wide",0,"Dellinger (crater)"],["Geminus",34.42,56.66,"Crater, 82 km wide",0,"Geminus (crater)"],["Bridgman",43.39,136.98,"Crater, 82 km wide",0,"Bridgman (crater)"],["Hubble",22.29,86.91,"Crater, 82 km wide",0,"Hubble (crater)"],["Sasserides",-39.28,-9.44,"Crater, 82 km wide",0,"Sasserides (crater)"],["Birkeland",-30.17,174.01,"Crater, 82 km wide",0,"Birkeland (crater)"],["Cabannes",-61.24,-170.21,"Crater, 81 km wide",0,"Cabannes (crater)"],["Jeans",-55.58,91.51,"Crater, 81 km wide",0,"Jeans (crater)"],["Anaximenes",72.48,-44.98,"Crater, 81 km wide",0,"Anaximenes (crater)"],["Garavito",-47.21,156.78,"Crater, 81 km wide",0,"Garavito (crater)"],["Ley",42.11,154.84,"Crater, 81 km wide",0,"Ley (crater)"],["Archimedes",29.72,-3.99,"Crater, 81 km wide",0,"Archimedes (crater)"],["Komarov",24.59,152.25,"Crater, 80 km wide",0,"Komarov (crater)"],["Al-Biruni",18.07,92.62,"Crater, 80 km wide",0,"Al-Biruni (crater)"],["La P\xE9rouse",-10.67,76.28,"Crater, 80 km wide",0,"La P\xE9rouse (crater)"],["Elvey",9.01,-100.64,"Crater, 80 km wide",0,"Elvey (crater)"],["Olcott",20.57,117.79,"Crater, 80 km wide",0,"Olcott (crater)"],["Pitiscus",-50.61,30.57,"Crater, 80 km wide",0,"Pitiscus (crater)"],["Aliacensis",-30.6,5.13,"Crater, 80 km wide",0,"Aliacensis (crater)"],["Gauricus",-33.91,-12.74,"Crater, 80 km wide",0,"Gauricus (crater)"],["Cyrano",-20.37,157.37,"Crater, 80 km wide",0,"Cyrano (crater)"],["Hagecius",-59.92,46.63,"Crater, 80 km wide",0,"Hagecius (crater)"],["Nobile",-85.28,53.27,"Crater, 79 km wide",0,"Nobile (crater)"],["Colombo",-15.26,46.02,"Crater, 79 km wide",0,"Colombo (crater)"],["Zagut",-31.94,21.89,"Crater, 79 km wide",0,"Zagut (crater)"],["Fabricius",-42.75,41.84,"Crater, 79 km wide",0,"Fabricius (crater)"],["Kolh\xF6rster",10.79,-115.01,"Crater, 79 km wide",0,"Kolh\xF6rster (crater)"],["Gibbs",-18.37,84.27,"Crater, 79 km wide",0,"Gibbs (crater)"],["Peary",88.63,24.4,"Crater, 79 km wide",0,"Peary (crater)"],["Oken",-43.76,76.09,"Crater, 79 km wide",0,"Oken (crater)"],["Coriolis",.56,171.8,"Crater, 79 km wide",0,"Coriolis (crater)"],["Hartwig",-6.14,-80.47,"Crater, 78 km wide",0,"Hartwig (crater)"],["Olivier",58.72,138.44,"Crater, 78 km wide",0,"Olivier (crater)"],["Nasmyth",-50.49,-56.39,"Crater, 78 km wide",0,"Nasmyth (crater)"],["Frost",37.41,-118.9,"Crater, 78 km wide",0,"Frost (crater)"],["Legendre",-28.92,70.02,"Crater, 78 km wide",0,"Legendre (crater)"],["Rynin",46.78,-103.73,"Crater, 78 km wide",0,"Rynin (crater)"],["Chauvenet",-11.64,137.2,"Crater, 78 km wide",0,"Chauvenet (crater)"],["Ganswindt",-79.42,111.17,"Crater, 78 km wide",0,"Ganswindt (crater)"],["Klute",36.93,-141.76,"Crater, 77 km wide",0,"Klute (crater)"],["Yamamoto",58.16,161.87,"Crater, 77 km wide",0,"Yamamoto (crater)"],["Schliemann",-1.99,155.12,"Crater, 77 km wide",0,"Schliemann (crater)"],["Cuvier",-50.29,9.69,"Crater, 77 km wide",0,"Cuvier (crater)"],["Bragg",42.33,-103.44,"Crater, 77 km wide",0,"Bragg (crater)"],["Montanari",-45.83,-20.76,"Crater, 77 km wide",0,"Montanari (crater)"],["Biela",-54.99,51.63,"Crater, 77 km wide",0,"Biela (crater)"],["Petermann",74.35,67.89,"Crater, 77 km wide",0,"Petermann (crater)"],["Clairaut",-47.84,13.86,"Crater, 77 km wide",0,"Clairaut (crater)"],["Houzeau",-17.25,-123.89,"Crater, 77 km wide",0,"Houzeau (crater)"],["Chapman",50.09,-100.47,"Crater, 77 km wide",0,"Chapman (crater)"],["Galvani",49.51,-84.56,"Crater, 77 km wide",0,"Galvani (crater)"],["Esnault-Pelterie",47.41,-141.83,"Crater, 77 km wide",0,"Esnault-Pelterie (crater)"],["Beijerinck",-13.4,151.84,"Crater, 77 km wide",0,"Beijerinck (crater)"],["Mutus",-63.65,29.93,"Crater, 76 km wide",0,"Mutus (crater)"],["King",4.96,120.49,"Crater, 76 km wide",0,"King (crater)"],["Flammarion",-3.33,-3.73,"Crater, 76 km wide",0,"Flammarion (crater)"],["Trumpler",29.33,167.14,"Crater, 76 km wide",0,"Trumpler (crater)"],["Nassau",-24.91,177.34,"Crater, 76 km wide",0,"Nassau (crater)"],["Cantor",38.04,118.69,"Crater, 76 km wide",0,"Cantor (crater)"],["Plummer",-24.62,-154.86,"Crater, 76 km wide",0,"Plummer (crater)"],["Backlund",-16.22,103.35,"Crater, 75 km wide",0,"Backlund (crater)"],["Licetus",-47.19,6.54,"Crater, 75 km wide",0,"Licetus (crater)"],["McLaughlin",47.01,-92.83,"Crater, 75 km wide",0,"McLaughlin (crater)"],["Berosus",33.5,69.99,"Crater, 75 km wide",0,"Berosus (crater)"],["Sharonov",12.37,173.1,"Crater, 75 km wide",0,"Sharonov (crater)"],["Razumov",38.95,-114.63,"Crater, 75 km wide",0,"Razumov (crater)"],["Waterman",-25.7,128.18,"Crater, 75 km wide",0,"Waterman (crater)"],["Condorcet",12.1,69.58,"Crater, 75 km wide",0,"Condorcet (crater)"],["Von Neumann",40.28,153.25,"Crater, 75 km wide",0,"Von Neumann (crater)"],["Alekhin",-67.94,-131.85,"Crater, 75 km wide",0,"Alekhin (crater)"],["Cajori",-47.67,168.7,"Crater, 75 km wide",0,"Cajori (crater)"],["Slipher",49.28,160.27,"Crater, 75 km wide",0,"Slipher (crater)"],["Saenger",4.49,102.8,"Crater, 75 km wide",0,"Saenger (crater)"],["Shternberg (Sternberg)",19.38,-116.82,"Crater, 74 km wide",0,"Shternberg (Sternberg) (crater)"],["H\xE9derv\xE1ri",-81.77,85.6,"Crater, 74 km wide",0,"H\xE9derv\xE1ri (crater)"],["Einthoven",-5.06,110.06,"Crater, 74 km wide",0,"Einthoven (crater)"],["Chappell",54.53,-176.77,"Crater, 74 km wide",0,"Chappell (crater)"],["Jansky",8.63,89.5,"Crater, 74 km wide",0,"Jansky (crater)"],["Jenner",-42.01,95.98,"Crater, 74 km wide",0,"Jenner (crater)"],["Vega",-45.41,63.27,"Crater, 74 km wide",0,"Vega (crater)"],["Oenopides",57.13,-64.2,"Crater, 73 km wide",0,"Oenopides (crater)"],["Deutsch",24.35,110.91,"Crater, 73 km wide",0,"Deutsch (crater)"],["Comstock",21.59,-122.05,"Crater, 73 km wide",0,"Comstock (crater)"],["Goclenius",-10.05,45.03,"Crater, 73 km wide",0,"Goclenius (crater)"],["Olbers",7.3,-76.14,"Crater, 73 km wide",0,"Olbers (crater)"],["Avicenna",39.63,-97.28,"Crater, 73 km wide",0,"Avicenna (crater)"],["Finsen",-42.29,-177.72,"Crater, 73 km wide",0,"Finsen (crater)"],["Orlov",-25.77,-175.08,"Crater, 73 km wide",0,"Orlov (crater)"],["Marconi",-9.48,145.2,"Crater, 73 km wide",0,"Marconi (crater)"],["Nearch",-58.58,39.01,"Crater, 73 km wide",0,"Nearch (crater)"],["Morse",21.9,-175.29,"Crater, 73 km wide",0,"Morse (crater)"],["Malapert",-85,11.4,"Crater, 72 km wide",0,"Malapert (crater)"],["Boltzmann",-74.82,-90.41,"Crater, 72 km wide",0,"Boltzmann (crater)"],["Mineur",24.67,-161.73,"Crater, 72 km wide",0,"Mineur (crater)"],["Obruchev",-38.67,162.43,"Crater, 72 km wide",0,"Obruchev (crater)"],["Racah",-13.5,-179.87,"Crater, 72 km wide",0,"Racah (crater)"],["Riccius",-37.02,26.43,"Crater, 72 km wide",0,"Riccius (crater)"],["Bettinus",-63.4,-45.16,"Crater, 72 km wide",0,"Bettinus (crater)"],["Subbotin",-29.32,135.71,"Crater, 72 km wide",0,"Subbotin (crater)"],["Stevinus",-32.49,54.14,"Crater, 72 km wide",0,"Stevinus (crater)"],["Young",-41.54,50.98,"Crater, 71 km wide",0,"Young (crater)"],["Philolaus",72.22,-32.88,"Crater, 71 km wide",0,"Philolaus (crater)"],["Popov",16.93,99.38,"Crater, 71 km wide",0,"Popov (crater)"],["Jackson",22.05,-163.32,"Crater, 71 km wide",0,"Jackson (crater)"],["Sarton",49.12,-121.14,"Crater, 71 km wide",0,"Sarton (crater)"],["Kircher",-67.01,-45.48,"Crater, 71 km wide",0,"Kircher (crater)"],["Lavoisier",38.17,-81.25,"Crater, 71 km wide",0,"Lavoisier (crater)"],["Rheita",-37.1,47.17,"Crater, 71 km wide",0,"Rheita (crater)"],["Parrot",-14.57,3.29,"Crater, 71 km wide",0,"Parrot (crater)"],["Gutenberg",-8.61,41.25,"Crater, 71 km wide",0,"Gutenberg (crater)"],["Nonius",-34.9,3.79,"Crater, 71 km wide",0,"Nonius (crater)"],["Werner",-28.03,3.29,"Crater, 71 km wide",0,"Werner (crater)"],["Hainzel",-41.23,-33.52,"Crater, 71 km wide",0,"Hainzel (crater)"],["O\u2019Day",-30.42,157.29,"Crater, 70 km wide",0,"O\u2019Day (crater)"],["Mariotte",-28.46,-139.06,"Crater, 70 km wide",0,"Mariotte (crater)"],["Bhabha",-55.5,-165.31,"Crater, 70 km wide",0,"Bhabha (crater)"],["Eudoxus",44.27,16.23,"Crater, 70 km wide",0,"Eudoxus (crater)"],["Bohr",12.71,-86.52,"Crater, 70 km wide",0,"Bohr (crater)"],["Kamerlingh Onnes",14.72,-116.29,"Crater, 70 km wide",0,"Kamerlingh Onnes (crater)"],["Espin",28.15,109.34,"Crater, 70 km wide",0,"Espin (crater)"],["Montes Spitzbergen",34.47,-5.21,"Mountain range, 59 km long",1,"Montes Spitzbergen"],["Eratosthenes",14.47,-11.32,"Crater, 59 km wide",0,"Eratosthenes (crater)"],["Aristillus",33.88,1.21,"Crater, 54 km wide",0,"Aristillus (crater)"],["Montes Secchi",2.72,43.17,"Mountain range, 52 km long",1,"Montes Secchi"],["Aristarchus",23.73,-47.49,"Crater, 40 km wide",0,"Aristarchus (crater)"],["Herschel",-5.69,-2.09,"Crater, 39 km wide",0,"Herschel (crater)"],["Autolycus",30.68,1.49,"Crater, 39 km wide",0,"Autolycus (crater)"],["Lansberg",-.31,-26.63,"Crater, 39 km wide",0,"Lansberg (crater)"],["Manilius",14.45,9.07,"Crater, 38 km wide",0,"Manilius (crater)"],["Necho",-5.25,123.24,"Crater, 37 km wide",0,"Necho (crater)"],["Timocharis",26.72,-13.1,"Crater, 34 km wide",0,"Timocharis (crater)"],["Lambert",25.77,-20.99,"Crater, 30 km wide",0,"Lambert (crater)"],["Reiner",6.92,-54.98,"Crater, 30 km wide",0,"Reiner (crater)"],["Kepler",8.12,-38.01,"Crater, 29 km wide",0,"Kepler (crater)"],["Menelaus",16.26,15.93,"Crater, 27 km wide",0,"Menelaus (crater)"],["Proclus",16.09,46.89,"Crater, 27 km wide",0,"Proclus (crater)"],["Euler",23.26,-29.18,"Crater, 26 km wide",0,"Euler (crater)"],["Triesnecker",4.18,3.6,"Crater, 25 km wide",0,"Triesnecker (crater)"],["Picard",14.57,54.72,"Crater, 22 km wide",0,"Picard (crater)"],["Giordano Bruno",35.97,102.89,"Crater, 22 km wide",0,"Giordano Bruno (crater)"],["Shackleton",-89.67,129.78,"Crater, 21 km wide",0,"Shackleton (crater)"],["Dionysius",2.77,17.29,"Crater, 17 km wide",0,"Dionysius (crater)"],["Birt",-22.36,-8.59,"Crater, 16 km wide",0,"Birt (crater)"],["Bessel",21.73,17.92,"Crater, 16 km wide",0,"Bessel (crater)"],["Messier",-1.9,47.65,"Crater, 14 km wide",0,"Messier (crater)"],["Linn\xE9",27.75,11.8,"Crater, 2 km wide",0,"Linn\xE9 (crater)"]],Jd=new Set(["Aristarchus","Kepler","Eratosthenes","Archimedes","Clavius","Ptolemaeus","Theophilus","Langrenus","Petavius","Grimaldi","Gassendi","Posidonius","Proclus","Atlas","Apollo 12","Apollo 14","Apollo 15","Apollo 16","Apollo 17","Chang\u2019e 4","Chandrayaan-3","Giordano Bruno","Jackson","Gagarin","Von K\xE1rm\xE1n","Aitken","Daedalus","Schr\xF6dinger","Birkhoff","Compton","Shackleton","Humboldt"]);var Zd={"Abel (crater)":"Abel (crater)","Acamar (star)":"Theta Eridani","Achernar (star)":"Achernar","Acrab (star)":"Beta Scorpii","Acrux (star)":"Acrux","Adhara (star)":"Epsilon Canis Majoris","Aitken (crater)":"Aitken (crater)","Al-Biruni (crater)":"Al-Biruni (crater)","Albaldah (star)":"Pi Sagittarii","Albategnius (crater)":"Albategnius (crater)","Albireo (star)":"Albireo","Aldebaran (star)":"Aldebaran","Alden (crater)":"Alden (crater)","Alder (crater)":"Alder (crater)","Alderamin (star)":"Alpha Cephei","Aldhanab (star)":"Gamma Gruis","Alekhin (crater)":"Alekhin (crater)","Alexander (crater)":"Alexander (crater)","Algenib (star)":"Gamma Pegasi","Algieba (star)":"Gamma Leonis","Algol (star)":"Algol","Algorab (star)":"Delta Corvi","Alhena (star)":"Gamma Geminorum","Aliacensis (crater)":"Aliacensis (crater)","Alioth (star)":"Alioth","Aljanah (star)":"Epsilon Cygni","Alkaid (star)":"Alkaid","Almaaz (star)":"Epsilon Aurigae","Almach (star)":"Gamma Andromedae","Alnair (star)":"Alpha Gruis","Alnasl (star)":"Gamma2 Sagittarii","Alnilam (star)":"Alnilam","Alnitak (star)":"Alnitak","Alniyat (star)":"Sigma Scorpii","Alphard (star)":"Alphard","Alphecca (star)":"Alpha Coronae Borealis","Alpheratz (star)":"Alpheratz","Alphonsus (crater)":"Alphonsus (crater)","Alsephina (star)":"Delta Velorum","Altair (star)":"Altair","Altais (star)":"Delta Draconis","Aludra (star)":"Eta Canis Majoris","Amundsen (crater)":"Amundsen (crater)","Anaximenes (crater)":"Anaximenes (crater)","Anderson (crater)":"Anderson (crater)","Ankaa (star)":"Alpha Phoenicis","Ansgarius (crater)":"Ansgarius (crater)","Antares (star)":"Antares","Antoniadi (crater)":"Antoniadi (lunar crater)","Apollo (crater)":"Apollo (crater)","Apollo 11":"Apollo 11","Apollo 12":"Apollo 12","Apollo 14":"Apollo 14","Apollo 15":"Apollo 15","Apollo 16":"Apollo 16","Apollo 17":"Apollo 17","Archimedes (crater)":"Archimedes (crater)","Arcturus (star)":"Arcturus","Aristarchus (crater)":"Aristarchus (crater)","Aristillus (crater)":"Aristillus (crater)","Aristoteles (crater)":"Aristoteles (crater)",Aristotle:"Aristotle","Arneb (star)":"Alpha Leporis","Arnold (crater)":"Arnold (crater)","Arzachel (crater)":"Arzachel (crater)","Ascella (star)":"Zeta Sagittarii","Ashbrook (crater)":"Ashbrook (crater)","Aspidiske (star)":"Iota Carinae","Athebyne (star)":"Eta Draconis","Atlas (crater)":"Atlas (crater)","Atria (star)":"Alpha Trianguli Australis","Autolycus (crater)":"Autolycus (crater)","Avicenna (crater)":"Avicenna (crater)","Avior (star)":"Epsilon Carinae","Avogadro (crater)":"Avogadro (crater)","Babbage (crater)":"Babbage (crater)","Babcock (crater)":"Babcock (crater)","Backlund (crater)":"Backlund (crater)","Baillaud (crater)":"Baillaud (crater)","Bailly (crater)":"Bailly (crater)","Balmer (crater)":"Balmer (crater)","Banachiewicz (crater)":"Banachiewicz (crater)","Barnard (crater)":"Barnard (lunar crater)","Barocius (crater)":"Barocius (crater)","Barrow (crater)":"Barrow (crater)","Beijerinck (crater)":"Beijerinck (crater)","Bell (crater)":"Bell (crater)","Bellatrix (star)":"Bellatrix","Bel\u2019kovich (crater)":"Bel\u02B9kovich (crater)","Berkner (crater)":"Berkner (crater)","Berlage (crater)":"Berlage (crater)","Berosus (crater)":"Berosus (crater)","Bessel (crater)":"Bessel (crater)","Betelgeuse (star)":"Betelgeuse","Bettinus (crater)":"Bettinus (crater)","Bhabha (crater)":"Bhabha (crater)","Biela (crater)":"Biela (crater)","Birkeland (crater)":"Birkeland (lunar crater)","Birkhoff (crater)":"Birkhoff (crater)","Birmingham (crater)":"Birmingham (crater)","Birt (crater)":"Birt (crater)","Blackett (crater)":"Blackett (crater)","Blancanus (crater)":"Blancanus (crater)","Boguslawsky (crater)":"Boguslawsky (crater)","Bohr (crater)":"Bohr (crater)","Boltzmann (crater)":"Boltzmann (crater)","Bolyai (crater)":"Bolyai (crater)","Bose (crater)":"Bose (crater)","Boussingault (crater)":"Boussingault (crater)","Bragg (crater)":"Bragg (crater)","Brenner (crater)":"Brenner (crater)","Brianchon (crater)":"Brianchon (crater)","Bridgman (crater)":"Bridgman (crater)","Brouwer (crater)":"Brouwer (crater)","Buffon (crater)":"Buffon (crater)","Byrd (crater)":"Byrd (lunar crater)","Byrgius (crater)":"Byrgius (crater)","Cabannes (crater)":"Cabannes (crater)","Cabeus (crater)":"Cabeus (crater)","Cajori (crater)":"Cajori (crater)","Campbell (crater)":"Campbell (lunar crater)","Canopus (star)":"Canopus","Cantor (crater)":"Cantor (crater)","Capella (star)":"Capella","Caph (star)":"Beta Cassiopeiae","Carnot (crater)":"Carnot (crater)","Casatus (crater)":"Casatus (crater)","Castor (star)":"Castor (star)","Castor B (star)":"Castor (star)","Catharina (crater)":"Catharina (crater)","Cebalrai (star)":"Beta Ophiuchi","Chandler (crater)":"Chandler (crater)","Chandrayaan-3":"Chandrayaan-3","Chang\u2019e 4":"Chang'e 4","Chaplygin (crater)":"Chaplygin (crater)","Chapman (crater)":"Chapman (crater)","Chappell (crater)":"Chappell (crater)","Charlier (crater)":"Charlier (lunar crater)","Chauvenet (crater)":"Chauvenet (crater)","Chebyshev (crater)":"Chebyshev (crater)","Chr\xE9tien (crater)":"Chr\xE9tien (crater)","Clairaut (crater)":"Clairaut (crater)","Clavius (crater)":"Clavius (crater)","Cleomedes (crater)":"Cleomedes (crater)","Cockcroft (crater)":"Cockcroft (crater)","Colombo (crater)":"Colombo (crater)","Coma star cluster":"Coma Star Cluster","Compton (crater)":"Compton (crater)","Comstock (crater)":"Comstock (crater)","Condorcet (crater)":"Condorcet (crater)","Copernicus (crater)":"Copernicus (lunar crater)","Cor Caroli (star)":"Cor Caroli","Coriolis (crater)":"Coriolis (crater)","Coulomb (crater)":"Coulomb (crater)","Cremona (crater)":"Cremona (crater)","Crommelin (crater)":"Crommelin (lunar crater)","Curie (crater)":"Curie (lunar crater)","Cursa (star)":"Beta Eridani","Curtius (crater)":"Curtius (crater)","Cuvier (crater)":"Cuvier (crater)","Cyrano (crater)":"Cyrano (crater)","Cyrillus (crater)":"Cyrillus (crater)","Dabih (star)":"Beta Capricorni","Daedalus (crater)":"Daedalus (crater)","Darwin (crater)":"Darwin (lunar crater)","Davisson (crater)":"Davisson (crater)","De La Rue (crater)":"De La Rue (crater)","Debye (crater)":"Debye (crater)","Dellinger (crater)":"Dellinger (crater)","Demonax (crater)":"Demonax (crater)","Deneb (star)":"Deneb","Deneb Algedi (star)":"Delta Capricorni","Denebola (star)":"Denebola","Desargues (crater)":"Desargues (crater)","Deslandres (crater)":"Deslandres (crater)","Deutsch (crater)":"Deutsch (crater)","Dionysius (crater)":"Dionysius (crater)","Diphda (star)":"Beta Ceti","Doppler (crater)":"Doppler (crater)","Drygalski (crater)":"Drygalski (crater)","Dschubba (star)":"Delta Scorpii","Dubhe (star)":"Dubhe",Earth:"Earth","Earthlight (astronomy)":"Earthlight","Eddington (crater)":"Eddington (crater)","Einstein (crater)":"Einstein (crater)","Einthoven (crater)":"Einthoven (crater)","Elnath (star)":"Beta Tauri","Eltanin (star)":"Gamma Draconis","Elvey (crater)":"Elvey (crater)","Emden (crater)":"Emden (crater)","Endymion (crater)":"Endymion (crater)","Enif (star)":"Epsilon Pegasi","Eratosthenes (crater)":"Eratosthenes (crater)","Esnault-Pelterie (crater)":"Esnault-Pelterie (crater)","Espin (crater)":"Espin (crater)","Eudoxus (crater)":"Eudoxus (lunar crater)","Euler (crater)":"Euler (crater)","E\xF6tv\xF6s (crater)":"E\xF6tv\xF6s (crater)","Fabricius (crater)":"Fabricius (crater)","Fabry (crater)":"Fabry (crater)","Fang (star)":"Pi Scorpii","Fawaris (star)":"Delta Cygni","Fermi (crater)":"Fermi (crater)","Fersman (crater)":"Fersman (crater)","Finsen (crater)":"Finsen (crater)","Fitzgerald (crater)":"FitzGerald (crater)","Fizeau (crater)":"Fizeau (crater)","Flammarion (crater)":"Flammarion (lunar crater)","Fleming (crater)":"Fleming (crater)","Fomalhaut (star)":"Fomalhaut","Fowler (crater)":"Fowler (crater)","Fra Mauro (crater)":"Fra Mauro (crater)","Fracastorius (crater)":"Fracastorius (crater)","Freundlich (crater)":"Freundlich (crater)","Frost (crater)":"Frost (crater)","Full moon":"Full moon","Furnerius (crater)":"Furnerius (crater)","Furud (star)":"Zeta Canis Majoris","Gacrux (star)":"Gacrux","Gagarin (crater)":"Gagarin (crater)","Galileo Galilei":"Galileo Galilei","Galois (crater)":"Galois (crater)","Galvani (crater)":"Galvani (crater)","Gamow (crater)":"Gamow (crater)","Ganswindt (crater)":"Ganswindt (crater)","Garavito (crater)":"Garavito (crater)","Gassendi (crater)":"Gassendi (crater)","Gauricus (crater)":"Gauricus (crater)","Gauss (crater)":"Gauss (crater)","Geminus (crater)":"Geminus (crater)","Gemma Frisius (crater)":"Gemma Frisius (crater)","Gerard (crater)":"Gerard (crater)","Gerasimovich (crater)":"Gerasimovich (crater)","Gibbs (crater)":"Gibbs (crater)","Gilbert (crater)":"Gilbert (lunar crater)","Giordano Bruno (crater)":"Giordano Bruno (crater)","Goclenius (crater)":"Goclenius (crater)","Goddard (crater)":"Goddard (crater)","Goldschmidt (crater)":"Goldschmidt (crater)","Gomeisa (star)":"Beta Canis Minoris","Grimaldi (crater)":"Grimaldi (crater)","Gruemberger (crater)":"Gruemberger (crater)","Gutenberg (crater)":"Gutenberg (crater)","Guyot (crater)":"Guyot (crater)","G\xE4rtner (crater)":"G\xE4rtner (crater)","H. G. Wells (crater)":"H. G. Wells (crater)","Hadar (star)":"Beta Centauri","Hagecius (crater)":"Hagecius (crater)","Hahn (crater)":"Hahn (crater)","Hainzel (crater)":"Hainzel (crater)","Hale (crater)":"Hale (lunar crater)","Hamal (star)":"Hamal","Harkhebi (crater)":"Harkhebi (crater)","Hartwig (crater)":"Hartwig (lunar crater)","Hase (crater)":"Hase (crater)","Hassaleh (star)":"Iota Aurigae","Hatysa (star)":"Iota Orionis","Hausen (crater)":"Hausen (crater)","Hayn (crater)":"Hayn (crater)","Heaviside (crater)":"Heaviside (lunar crater)","Hecataeus (crater)":"Hecataeus (crater)","Hedin (crater)":"Hedin (crater)","Helmholtz (crater)":"Helmholtz (lunar crater)","Heraclitus (crater)":"Heraclitus (crater)","Hermite (crater)":"Hermite (crater)","Herschel (crater)":"Herschel (lunar crater)","Hertz (crater)":"Hertz (crater)","Hertzsprung (crater)":"Hertzsprung (crater)","Hess (crater)":"Hess (crater)","Hevelius (crater)":"Hevelius (crater)","Hilbert (crater)":"Hilbert (crater)","Hildegard (crater)":"List of craters on the Moon: G\u2013K#H","Hipparchus (crater)":"Hipparchus (lunar crater)","Hirayama (crater)":"Hirayama (crater)","Hommel (crater)":"Hommel (crater)","Hopmann (crater)":"Hopmann (crater)","Houzeau (crater)":"Houzeau (crater)","Hubble (crater)":"Hubble (crater)","Humboldt (crater)":"Humboldt (crater)","H\xE9derv\xE1ri (crater)":"H\xE9derv\xE1ri (crater)","Ibn Firnas (crater)":"Ibn Firnas (crater)","Icarus (crater)":"Icarus (crater)","Imai (star)":"Delta Crucis","Inghirami (crater)":"Inghirami (crater)","Ioffe (crater)":"Ioffe (crater)","Isaev (crater)":"Isaev (crater)","Izar (star)":"Epsilon Bo\xF6tis","J. Herschel (crater)":"J. Herschel (crater)","Jackson (crater)":"Jackson (crater)","Jansky (crater)":"Jansky (crater)","Janssen (crater)":"Janssen (lunar crater)","Jeans (crater)":"Jeans (lunar crater)","Jenner (crater)":"Jenner (crater)","Joliot (crater)":"Joliot (crater)","Joule (crater)":"Joule (crater)","Jules Verne (crater)":"Jules Verne (crater)","Julius Caesar (crater)":"Julius Caesar (crater)","June 2029 lunar eclipse":"June 2029 lunar eclipse",Jupiter:"Jupiter","Kamerlingh Onnes (crater)":"Kamerlingh Onnes (crater)","Karpinskiy (crater)":"Karpinskiy (crater)","Kaus Australis (star)":"Epsilon Sagittarii","Kaus Borealis (star)":"Lambda Sagittarii","Kaus Media (star)":"Delta Sagittarii","Keeler (crater)":"Keeler (lunar crater)","Kekul\xE9 (crater)":"Kekul\xE9 (crater)","Kepler (crater)":"Kepler (lunar crater)","Kibal\u2019chich (crater)":"Kibal\u02B9chich (crater)","King (crater)":"King (crater)","Kircher (crater)":"Kircher (crater)","Klaproth (crater)":"Klaproth (crater)","Klute (crater)":"Klute (crater)","Koch (crater)":"Koch (crater)","Kochab (star)":"Kochab","Kolh\xF6rster (crater)":"Kolh\xF6rster (crater)","Komarov (crater)":"Komarov (crater)","Kondratyuk (crater)":"Kondratyuk (crater)","Kornephoros (star)":"Beta Herculis","Korolev (crater)":"Korolev (lunar crater)","Kovalevskaya (crater)":"Kovalevskaya (crater)","Kraz (star)":"Beta Corvi","Kurchatov (crater)":"Kurchatov (crater)","K\xE4stner (crater)":"K\xE4stner (crater)","La P\xE9rouse (crater)":"La P\xE9rouse (crater)","Lacus Autumni":"Lacus Autumni","Lacus Mortis":"Lacus Mortis","Lacus Somniorum":"Lacus Somniorum","Lacus Veris":"Lacus Veris","Lagalla (crater)":"Lagalla (crater)","Lagrange (crater)":"Lagrange (crater)","Lamarck (crater)":"Lamarck (crater)","Lamb (crater)":"Lamb (crater)","Lambert (crater)":"Lambert (lunar crater)","Lamont (crater)":"Lamont (lunar crater)","Lam\xE9 (crater)":"Lam\xE9 (crater)","Landau (crater)":"Landau (crater)","Langemak (crater)":"Langemak (crater)","Langmuir (crater)":"Langmuir (crater)","Langrenus (crater)":"Langrenus (crater)","Lansberg (crater)":"Lansberg (crater)","Larawag (star)":"Epsilon Scorpii","Larmor (crater)":"Larmor (crater)","Laue (crater)":"Laue (crater)","Lavoisier (crater)":"Lavoisier (crater)","Le Gentil (crater)":"Le Gentil (crater)","Lebedev (crater)":"Lebedev (crater)","Leeuwenhoek (crater)":"Leeuwenhoek (crater)","Legendre (crater)":"Legendre (crater)","Leibnitz (crater)":"Leibnitz (crater)","Lema\xEEtre (crater)":"Lema\xEEtre (crater)","Lesath (star)":"Upsilon Scorpii","Letronne (crater)":"Letronne (crater)","Levi-Civita (crater)":"Levi-Civita (crater)","Ley (crater)":"Ley (crater)","Licetus (crater)":"Licetus (crater)","Linn\xE9 (crater)":"Linn\xE9 (crater)","Lippmann (crater)":"Lippmann (crater)","Lipskiy (crater)":"Lipskiy (crater)","Lobachevskiy (crater)":"Lobachevskiy (crater)","Lomonosov (crater)":"Lomonosov (lunar crater)","Longomontanus (crater)":"Longomontanus (crater)","Lorentz (crater)":"Lorentz (crater)","Love (crater)":"Love (crater)","Lunar day":"Lunar day","Lunar distance (astronomy)":"Lunar distance","Lunar eclipse":"Lunar eclipse","Lunar month":"Lunar month","Lunar phase":"Lunar phase","Lundmark (crater)":"Lundmark (crater)","Lyman (crater)":"Lyman (crater)","Lyot (crater)":"Lyot (lunar crater)","Mach (crater)":"Mach (crater)","Maginus (crater)":"Maginus (crater)","Mahasim (star)":"Theta Aurigae","Maksutov (crater)":"Maksutov (crater)","Malapert (crater)":"Malapert (crater)","Mandel\u2019shtam (crater)":"Mandel\u02B9shtam (crater)","Manilius (crater)":"Manilius (crater)","Manzinus (crater)":"Manzinus (crater)","Marconi (crater)":"Marconi (crater)","Mare Anguis":"Mare Anguis","Mare Australe":"Mare Australe","Mare Cognitum":"Mare Cognitum","Mare Crisium":"Mare Crisium","Mare Fecunditatis":"Mare Fecunditatis","Mare Frigoris":"Mare Frigoris","Mare Humboldtianum":"Mare Humboldtianum","Mare Humorum":"Mare Humorum","Mare Imbrium":"Mare Imbrium","Mare Ingenii":"Mare Ingenii","Mare Insularum":"Mare Insularum","Mare Marginis":"Mare Marginis","Mare Moscoviense":"Mare Moscoviense","Mare Nectaris":"Mare Nectaris","Mare Nubium":"Mare Nubium","Mare Orientale":"Mare Orientale","Mare Serenitatis":"Mare Serenitatis","Mare Smythii":"Mare Smythii","Mare Spumans":"Mare Spumans","Mare Tranquillitatis":"Mare Tranquillitatis","Mare Undarum":"Mare Undarum","Mare Vaporum":"Mare Vaporum","Mariotte (crater)":"Mariotte (crater)","Markab (star)":"Alpha Pegasi","Markeb (star)":"Kappa Velorum",Mars:"Mars","Matar (star)":"Eta Pegasi","Maurolycus (crater)":"Maurolycus (crater)","Maxwell (crater)":"Maxwell (crater)","McLaughlin (crater)":"McLaughlin (lunar crater)","McMath (crater)":"McMath (crater)","Mebsuta (star)":"Epsilon Geminorum","Mee (crater)":"Mee (crater)","Meitner (crater)":"Meitner (lunar crater)","Mendel (crater)":"Mendel (lunar crater)","Mendeleev (crater)":"Mendeleev (crater)","Menelaus (crater)":"Menelaus (crater)","Menkalinan (star)":"Beta Aurigae","Menkar (star)":"Alpha Ceti","Menkent (star)":"Theta Centauri","Merak (star)":"Merak (star)","Mercury (planet)":"Mercury (planet)","Mersenius (crater)":"Mersenius (crater)","Messala (crater)":"Messala (crater)","Messier (crater)":"Messier (crater)","Metius (crater)":"Metius (crater)","Meton (crater)":"Meton (crater)","Mezentsev (crater)":"Mezentsev (crater)","Miaplacidus (star)":"Beta Carinae","Michelson (crater)":"Michelson (crater)","Millikan (crater)":"Millikan (crater)","Milne (crater)":"Milne (crater)","Mimosa (star)":"Mimosa (star)","Mineur (crater)":"Mineur (crater)","Minkowski (crater)":"Minkowski (crater)","Minnaert (crater)":"Minnaert (crater)","Mintaka (star)":"Mintaka","Mirach (star)":"Mirach","Mirfak (star)":"Alpha Persei","Mirzam (star)":"Beta Canis Majoris","Mitra (crater)":"Mitra (crater)","Mizar (star)":"Mizar","Montanari (crater)":"Montanari (crater)","Montes Agricola":"Montes Agricola","Montes Alpes":"Montes Alpes","Montes Apenninus":"Montes Apenninus","Montes Archimedes":"Montes Archimedes","Montes Carpatus":"Montes Carpatus","Montes Caucasus":"Montes Caucasus","Montes Haemus":"Montes Haemus","Montes Harbinger":"Montes Harbinger","Montes Jura":"Montes Jura","Montes Pyrenaeus":"Montes Pyrenaeus","Montes Recti":"Montes Recti","Montes Riphaeus":"Montes Riphaeus","Montes Secchi":"Montes Secchi","Montes Spitzbergen":"Montes Spitzbergen","Montes Taurus":"Montes Taurus","Montes Teneriffe":"Montes Teneriffe","Montgolfier (crater)":"Montgolfier (crater)",Moon:"Moon","Moretus (crater)":"Moretus (crater)","Morse (crater)":"Morse (crater)","Moseley (crater)":"Moseley (crater)","Mouchez (crater)":"Mouchez (crater)","Muphrid (star)":"Eta Bo\xF6tis","Mutus (crater)":"Mutus (crater)","Nansen (crater)":"Nansen (lunar crater)","Naos (star)":"Zeta Puppis","Nasmyth (crater)":"Nasmyth (crater)","Nassau (crater)":"Nassau (crater)","Nearch (crater)":"Nearch (crater)","Necho (crater)":"Necho (crater)","Neper (crater)":"Neper (crater)","Nernst (crater)":"Nernst (crater)","Neujmin (crater)":"Neujmin (crater)","Neumayer (crater)":"Neumayer (crater)","New moon":"New moon","Newton (crater)":"Newton (lunar crater)","Nihal (star)":"Beta Leporis","Nobile (crater)":"Nobile (crater)","Nonius (crater)":"Nonius (crater)","Numerov (crater)":"Numerov (crater)","Nunki (star)":"Sigma Sagittarii","Obruchev (crater)":"Obruchev (crater)","Oceanus Procellarum":"Oceanus Procellarum","Oenopides (crater)":"Oenopides (crater)","Okab (star)":"Zeta Aquilae","Oken (crater)":"Oken (crater)","Olbers (crater)":"Olbers (crater)","Olcott (crater)":"Olcott (crater)","Olivier (crater)":"Olivier (crater)","Oppenheimer (crater)":"Oppenheimer (crater)","Orbit of the Moon":"Orbit of the Moon","Oresme (crater)":"Oresme (crater)","Orlov (crater)":"Orlov (crater)","Orontius (crater)":"Orontius (crater)","Ostwald (crater)":"Ostwald (crater)","O\u2019Day (crater)":"O'Day (crater)","Paikauhale (star)":"Tau Scorpii","Palus Epidemiarum":"Palus Epidemiarum","Papaleksi (crater)":"Papaleksi (crater)","Paracelsus (crater)":"Paracelsus (crater)","Paraskevopoulos (crater)":"Paraskevopoulos (crater)","Parenago (crater)":"Parenago (crater)","Parkhurst (crater)":"Parkhurst (crater)","Parrot (crater)":"Parrot (crater)","Pascal (crater)":"Pascal (crater)","Paschen (crater)":"Paschen (crater)","Pasteur (crater)":"Pasteur (lunar crater)","Pauli (crater)":"Pauli (crater)","Pavlov (crater)":"Pavlov (crater)","Peacock (star)":"Alpha Pavonis","Peary (crater)":"Peary (crater)","Perepelkin (crater)":"Perepelkin (lunar crater)","Perrine (crater)":"Perrine (crater)","Petavius (crater)":"Petavius (crater)","Petermann (crater)":"Petermann (crater)","Petzval (crater)":"Petzval (crater)","Phact (star)":"Alpha Columbae","Phecda (star)":"Phecda","Pherkad (star)":"Pherkad","Phillips (crater)":"Phillips (lunar crater)","Philolaus (crater)":"Philolaus (crater)","Phocylides (crater)":"Phocylides (crater)","Piazzi (crater)":"Piazzi (crater)","Picard (crater)":"Picard (crater)","Piccolomini (crater)":"Piccolomini (crater)","Pingr\xE9 (crater)":"Pingr\xE9 (crater)","Pitatus (crater)":"Pitatus (crater)","Pitiscus (crater)":"Pitiscus (crater)","Planck (crater)":"Planck (crater)","Plaskett (crater)":"Plaskett (crater)","Plato (crater)":"Plato (crater)","Plummer (crater)":"Plummer (crater)","Poczobutt (crater)":"Poczobutt (crater)","Poincar\xE9 (crater)":"Poincar\xE9 (crater)","Polaris (star)":"Polaris","Pollux (star)":"Pollux (star)","Pont\xE9coulant (crater)":"Pont\xE9coulant (crater)","Popov (crater)":"Popov (crater)","Porrima (star)":"Gamma Virginis","Posidonius (crater)":"Posidonius (crater)","Poynting (crater)":"Poynting (lunar crater)","Prandtl (crater)":"Prandtl (crater)","Proclus (crater)":"Proclus (crater)","Procyon (star)":"Procyon","Ptolemaeus (crater)":"Ptolemaeus (lunar crater)","Purbach (crater)":"Purbach (crater)","Pythagoras (crater)":"Pythagoras (crater)","Rabbi Levi (crater)":"Rabbi Levi (crater)","Racah (crater)":"Racah (crater)","Ras Elased Australis (star)":"Epsilon Leonis","Rasalgethi (star)":"Alpha Herculis","Rasalhague (star)":"Alpha Ophiuchi","Rastaban (star)":"Beta Draconis","Rayleigh (crater)":"Rayleigh (lunar crater)","Rayleigh scattering":"Rayleigh scattering","Razumov (crater)":"Razumov (crater)","Regiomontanus (crater)":"Regiomontanus (crater)",Regulus:"Regulus","Reiner (crater)":"Reiner (crater)","Repsold (crater)":"Repsold (crater)","Rheita (crater)":"Rheita (crater)","Riccioli (crater)":"Riccioli (crater)","Riccius (crater)":"Riccius (crater)","Richardson (crater)":"Richardson (lunar crater)","Riemann (crater)":"Riemann (crater)","Rigel (star)":"Rigel","Rigil Kentaurus (star)":"Alpha Centauri#Alpha Centauri A","Rima Ariadaeus":"Rima Ariadaeus","Rima Hadley":"Hadley\u2013Apennine#Rima Hadley","Roberts (crater)":"Roberts (crater)","Robertson (crater)":"Robertson (crater)","Rocca (crater)":"Rocca (crater)","Roche (crater)":"Roche (crater)","Rosenberger (crater)":"Rosenberger (crater)","Rowland (crater)":"Rowland (crater)","Rozhdestvenskiy (crater)":"Rozhdestvenskiy (crater)","Ruchbah (star)":"Delta Cassiopeiae","Rupes Cauchy":"Rupes Cauchy","Rupes Recta":"Rupes Recta","Russell (crater)":"Russell (lunar crater)","Rynin (crater)":"Rynin (crater)","R\xF6ntgen (crater)":"R\xF6ntgen (crater)","Sabik (star)":"Eta Ophiuchi","Sacrobosco (crater)":"Sacrobosco (crater)","Sadalmelik (star)":"Alpha Aquarii","Sadalsuud (star)":"Beta Aquarii","Sadr (star)":"Gamma Cygni","Saenger (crater)":"Saenger (crater)","Saha (crater)":"Saha (crater)","Saiph (star)":"Saiph","Sargas (star)":"Theta Scorpii","Sarton (crater)":"Sarton (crater)","Sasserides (crater)":"Sasserides (crater)",Saturn:"Saturn","Scaliger (crater)":"Scaliger (crater)","Scheat (star)":"Beta Pegasi","Schedar (star)":"Alpha Cassiopeiae","Scheiner (crater)":"Scheiner (crater)","Schickard (crater)":"Schickard (crater)","Schiller (crater)":"Schiller (crater)","Schlesinger (crater)":"Schlesinger (crater)","Schliemann (crater)":"Schliemann (crater)","Schl\xFCter (crater)":"Schl\xFCter (crater)","Schomberger (crater)":"Schomberger (crater)","Schr\xF6dinger (crater)":"Schr\xF6dinger (crater)","Schuster (crater)":"Schuster (crater)","Schwarzschild (crater)":"Schwarzschild (crater)","Scott (crater)":"Scott (crater)","Seares (crater)":"Seares (crater)","Seginus (star)":"Gamma Bo\xF6tis","Seyfert (crater)":"Seyfert (crater)","Shackleton (crater)":"Shackleton (crater)","Sharonov (crater)":"Sharonov (lunar crater)","Shaula (star)":"Lambda Scorpii","Shayn (crater)":"Shayn (crater)","Sheratan (star)":"Beta Arietis","Sikorsky (crater)":"Sikorsky (crater)","Sinus Aestuum":"Sinus Aestuum","Sinus Iridum":"Sinus Iridum","Sinus Medii":"Sinus Medii","Sinus Roris":"Sinus Roris","Sirius (star)":"Sirius","Sklodowska (crater)":"Sklodowska (lunar crater)","Slipher (crater)":"Slipher (lunar crater)","Smoluchowski (crater)":"Smoluchowski (crater)","Snellius (crater)":"Snellius (crater)","Solar eclipse of January 14, 2029":"Solar eclipse of January 14, 2029","Sommerfeld (crater)":"Sommerfeld (crater)","South (crater)":"South (lunar crater)","South Pole\u2013Aitken basin":"South Pole\u2013Aitken basin","Spencer Jones (crater)":"Spencer Jones (crater)","Spica (star)":"Spica","Stebbins (crater)":"Stebbins (crater)","Stefan (crater)":"Stefan (crater)","Sternfeld (crater)":"Sternfeld (crater)","Stevinus (crater)":"Stevinus (crater)","Struve (crater)":"Struve (crater)","St\xF6fler (crater)":"St\xF6fler (crater)","Subbotin (crater)":"Subbotin (crater)","Suhail (star)":"Lambda Velorum",Sun:"Sun","Szilard (crater)":"Szilard (crater)","Tania Australis (star)":"Mu Ursae Majoris","Tarazed (star)":"Gamma Aquilae","Tejat (star)":"Mu Geminorum","Terminator (solar)":"Terminator (solar)","The Beehive":"Beehive Cluster","The Hyades":"Hyades (star cluster)","The Pleiades":"Pleiades","Theophilus (crater)":"Theophilus (crater)","Thomson (crater)":"Thomson (crater)","Tiaki (star)":"Beta Gruis","Tianguan (star)":"Zeta Tauri","Tikhomirov (crater)":"Tikhomirov (crater)","Tikhov (crater)":"Tikhov (lunar crater)","Timocharis (crater)":"Timocharis (crater)","Toliman (star)":"Alpha Centauri#Alpha Centauri B","Triesnecker (crater)":"Triesnecker (crater)","Trumpler (crater)":"Trumpler (lunar crater)","Tsiolkovskiy (crater)":"Tsiolkovskiy (crater)","Tureis (star)":"Rho Puppis","Tycho (crater)":"Tycho (lunar crater)","Umbra, penumbra and antumbra":"Umbra, penumbra and antumbra","Unukalhai (star)":"Alpha Serpentis","Vallis Alpes":"Vallis Alpes","Vallis Baade":"Vallis Baade","Vallis Bouvard":"Vallis Bouvard","Vallis Planck":"Vallis Planck","Vallis Rheita":"Vallis Rheita","Vallis Schr\xF6dinger":"Vallis Schr\xF6dinger","Vallis Schr\xF6teri":"Schroter's Valley","Vallis Snellius":"Vallis Snellius","Van de Graaff (crater)":"Van de Graaff (crater)","Van der Waals (crater)":"Van der Waals (crater)","Vasco da Gama (crater)":"Vasco da Gama (crater)","Vavilov (crater)":"Vavilov (crater)","Vega (crater)":"Vega (crater)","Vega (star)":"Vega","Vendelinus (crater)":"Vendelinus (crater)","Vening Meinesz (crater)":"Vening Meinesz (crater)","Ventris (crater)":"Ventris (crater)",Venus:"Venus","Vernadskiy (crater)":"Vernadskiy (crater)","Vertregt (crater)":"Vertregt (crater)","Vestine (crater)":"Vestine (crater)","Vetchinkin (crater)":"Vetchinkin (crater)","Vieta (crater)":"Vieta (crater)","Vindemiatrix (star)":"Epsilon Virginis","Vlacq (crater)":"Vlacq (crater)","Volta (crater)":"Volta (crater)","Von K\xE1rm\xE1n (crater)":"Von K\xE1rm\xE1n (lunar crater)","Von Neumann (crater)":"Von Neumann (crater)","Von Zeipel (crater)":"Von Zeipel (crater)","W. Bond (crater)":"W. Bond (crater)","Walther (crater)":"Walther (crater)","Wargentin (crater)":"Wargentin (crater)","Waterman (crater)":"Waterman (crater)","Wegener (crater)":"Wegener (lunar crater)","Werner (crater)":"Werner (crater)","Weyl (crater)":"Weyl (crater)","Wezen (star)":"Delta Canis Majoris","Wiener (crater)":"Wiener (crater)","Wilhelm (crater)":"Wilhelm (crater)","Wood (crater)":"Wood (crater)","Wurzelbauer (crater)":"Wurzelbauer (crater)","Wyld (crater)":"Wyld (crater)","Xamidimura (star)":"Mu1 Scorpii","Xenophanes (crater)":"Xenophanes (crater)","Yablochkov (crater)":"Yablochkov (crater)","Yamamoto (crater)":"Yamamoto (crater)","Yed Prior (star)":"Delta Ophiuchi","Young (crater)":"Young (crater)","Zagut (crater)":"Zagut (crater)","Zaurak (star)":"Gamma Eridani","Zeeman (crater)":"Zeeman (crater)","Zhukovskiy (crater)":"Zhukovskiy (crater)","Zosma (star)":"Delta Leonis","Zubenelgenubi (star)":"Alpha Librae","Zubeneschamali (star)":"Beta Librae","Zwicky (crater)":"Zwicky (crater)","d\u2019Alembert (crater)":"D'Alembert (crater)","van\u2019t Hoff (crater)":"Van't Hoff (crater)","von B\xE9k\xE9sy (crater)":"Von B\xE9k\xE9sy (crater)"};function $s(i){let t=Zd[i];if(t){let[e,n]=t.replaceAll(" ","_").split("#");return`https://en.wikipedia.org/wiki/${encodeURIComponent(e)}${n?`#${n}`:""}`}return`https://en.wikipedia.org/wiki/Special:Search?go=Go&search=${encodeURIComponent(i)}`}var Ks=Math.PI/180,Kd=500,tr=Yd.map(([i,t,e,n,r,s],a)=>({at:new O(Math.cos(t*Ks)*Math.cos(e*Ks),Math.sin(t*Ks),-Math.cos(t*Ks)*Math.sin(e*Ks)),name:i,facts:n,article:s,wide:!!r,always:a<26,dotted:!r&&(a<26||Jd.has(i)),dot:null,dotOn:!1,dotGone:0,el:null,on:!1,gone:0}));function Qd(i,t){let e=new O,n=new O,r=new O,s=null,a=p=>{p.el=t.content.firstElementChild.cloneNode(!0);let[m,w,I]=p.el.children;return m.hidden=p.wide,w.textContent=p.name,I.prepend(p.facts),p.el.href=$s(p.article),p.el},o=p=>{let[,m,w]=p.el.children;p.size=[m.offsetWidth,m.offsetHeight],p.factsWidth=w.offsetWidth},c=p=>p.dot=t.content.lastElementChild.cloneNode(!0);function l(p){p.el||(i.append(a(p)),o(p))}function u(){let p=tr.filter(m=>m.always&&!m.el);i.prepend(...tr.filter(m=>m.dotted&&!m.dot).map(c)),i.append(...p.map(a)),p.forEach(o)}let d=p=>{p.on&&(p.on=!1,p.gone=performance.now()+Kd,p.el.removeAttribute("data-on"),p.el.removeAttribute("data-near"))},f=p=>performance.now()<p.gone,g=p=>{p.el.style.translate=`${(p.x+p.dx).toFixed(1)}px ${(p.y+p.dy).toFixed(1)}px`};function _(p,m){!p.dotted||!m&&!p.dotOn&&performance.now()>p.dotGone||(p.dot||(i.prepend(c(p)),p.dot.offsetWidth),m!==p.dotOn&&(p.dotOn=m,p.dot.toggleAttribute("data-on",m),m||(p.dotGone=performance.now()+Kd)),p.dot.style.translate=`${(p.x-3).toFixed(1)}px ${(p.y-3).toFixed(1)}px`)}function M(p,{moon:m,camera:w,width:I,height:E},A,S){i.toggleAttribute("data-open",p),p||(tr.forEach(d),s=null);let h=S&&(S.label||Math.hypot(S.x-A.x,S.y-A.y)<A.r),y=null,D=[];for(let P of tr){e.copy(P.at).applyQuaternion(m.quaternion),n.copy(e).multiplyScalar(nn).add(m.position);let B=e.dot(r.copy(w.position).sub(n).normalize());if(n.project(w),P.x=(n.x+1)/2*I,P.y=(1-n.y)/2*E,f(P)&&g(P),P.facing=B,!p){_(P,!1);continue}if(B<(P.on?.2:.26)){d(P);continue}P.away=h?Math.hypot(P.x-S.x,P.y-S.y):1/0,P===s&&(P.away-=6),P.el&&P.on&&P.el===S?.label&&(P.away=-1),P.away<(P.wide?60:32)&&(!y||P.away<y.away)&&(y=P),D.push(P)}if(!p)return tr.some(P=>f(P)||performance.now()<P.dotGone);s=y;let R=(P,B)=>{l(P);let J=B?Math.max(P.size[0],P.factsWidth):P.size[0],q=P.size[1]*(B?2:1),Z=Math.max(Math.abs(P.y-A.y),Math.abs(P.y+q-P.size[1]/2-A.y)),ct=Math.sqrt(Math.max(0,A.r**2-Z**2))-4,[vt,Ot]=[A.x-ct,A.x+ct],G=!P.wide&&P.x+12+J>Ot;if(!(P.wide?J<ct*2:!G||P.x-12-J>vt))return null;let it=P.wide?Math.max(vt,Math.min(Ot-J,P.x-P.size[0]/2)):G?P.x-12-J:P.x-3,st=P.y-P.size[1]/2;return{p:P,flip:G,top:st,x:G?P.x+3-P.size[0]-14:it,box:[it-6,st-2,it+J+(P.wide?6:21),st+q+2]}},F=({box:P},{box:B})=>P[0]>B[2]||P[2]<B[0]||P[1]>B[3]||P[3]<B[1],C=[];for(let P of D){let B=P.always&&R(P,!1);B&&C.every(J=>F(B,J))&&C.push(B)}let T=y&&R(y,!0);T&&(C=[...C.filter(P=>P.p!==y&&F(P,T)),T]);let U=new Set(C.map(P=>P.p));for(let P of D)U.has(P)||d(P);for(let{p:P,x:B,top:J,flip:q}of C){if(q!==P.flip&&(P.on||f(P))){d(P);continue}P.flip=q,P.dx=B-P.x,P.dy=J-P.y,g(P),P.el.toggleAttribute("data-near",P===y),P.el.toggleAttribute("data-flip",q),P.el.toggleAttribute("data-on",!0),P.on=!0}let z=P=>C.some(({box:B})=>P.x>B[0]&&P.x<B[2]&&P.y>B[1]&&P.y<B[3]);for(let P of tr)P.dotted&&_(P,!P.on&&P.facing>.22&&!z(P));return tr.some(P=>f(P)||performance.now()<P.dotGone)}return{update:M,prepare:u}}var jd=[["Alpheratz",.1398,29.09,"Blue-white star in Andromeda",97,""],["Caph",.1529,59.15,"Yellow-white giant in Cassiopeia",55,""],["Algenib",.2206,15.184,"Blue-white star in Pegasus",390,""],["Ankaa",.4381,-42.306,"Orange giant in Phoenix",85,"The brightest star in Phoenix."],["Schedar",.6751,56.537,"Orange giant in Cassiopeia",230,""],["Diphda",.7265,-17.987,"Orange giant in Cetus",96,"The brightest star in Cetus, the whale."],["Cih",.9451,60.717,"Blue-white star in Cassiopeia",550,""],["Mirach",1.1622,35.621,"Red giant in Andromeda",200,""],["Ruchbah",1.4302,60.235,"White star in Cassiopeia",99,""],["Achernar",1.6286,-57.237,"Blue-white star in Eridanus",140,"The end of the celestial river, and one of the flattest stars known, because it spins so fast."],["Sheratan",1.9107,20.808,"White star in Aries",59,""],["Almach",2.065,42.33,"Blue-white star in Andromeda",390,""],["Hamal",2.1196,23.462,"Orange giant in Aries",66,"The brightest star in Aries, the ram."],["Polaris",2.5297,89.264,"Yellow-white star in Ursa Minor",430,"The North Star. It sits almost above Earth\u2019s north pole."],["Acamar",2.971,-40.305,"White giant in Eridanus",160,""],["Menkar",3.038,4.09,"Red giant in Cetus",250,"In the head of the whale. Its name comes from the Arabic for nostril."],["Algol",3.1361,40.956,"Blue-white star in Perseus",90,""],["Mirfak",3.4054,49.861,"Yellow-white supergiant in Perseus",510,""],["Zaurak",3.9672,-13.509,"Red giant in Eridanus",200,"Its name is Arabic for the boat."],["Aldebaran",4.5987,16.509,"Orange giant in Taurus",67,"The eye of the bull. It seems to belong to the Hyades, but they lie more than twice as far away."],["Hassaleh",4.9499,33.166,"Orange giant in Auriga",490,""],["Almaaz",5.0328,43.823,"Yellow-white supergiant in Auriga",2130,""],["Cursa",5.1308,-5.086,"White giant in Eridanus",89,""],["Rigel",5.2423,-8.202,"Blue-white supergiant in Orion",860,"Orion\u2019s foot, and usually the brightest star in Orion."],["Capella",5.2782,45.998,"Red star in Auriga",43,""],["Bellatrix",5.4189,6.35,"Blue-white giant in Orion",250,""],["Elnath",5.4382,28.607,"Blue-white giant in Taurus",130,""],["Nihal",5.4708,-20.759,"Yellow giant in Lepus",160,""],["Mintaka",5.5334,-.299,"Blue giant in Orion",690,""],["Arneb",5.5455,-17.822,"Yellow-white supergiant in Lepus",2220,""],["Hatysa",5.5906,-5.91,"Blue giant in Orion",2330,""],["Alnilam",5.6036,-1.202,"Blue-white supergiant in Orion",1980,""],["Tianguan",5.6274,21.143,"Blue-white giant in Taurus",440,""],["Phact",5.6608,-34.074,"Blue-white star in Columba",260,""],["Alnitak",5.6793,-1.943,"Blue supergiant in Orion",740,""],["Saiph",5.7959,-9.67,"Blue-white supergiant in Orion",650,""],["Betelgeuse",5.9195,7.407,"Red supergiant in Orion",500,"Orion\u2019s shoulder, a star so swollen that it would reach past Mars in place of the Sun."],["Menkalinan",5.9921,44.947,"White star in Auriga",81,""],["Mahasim",5.9954,37.213,"White star in Auriga",170,""],["Furud",6.3386,-30.063,"Blue-white star in Canis Major",360,""],["Mirzam",6.3783,-17.956,"Blue-white giant in Canis Major",490,""],["Tejat",6.3827,22.514,"Red giant in Gemini",230,""],["Canopus",6.3992,-52.696,"Yellow-white supergiant in Carina",310,"The second brightest star in the night sky."],["Alhena",6.6285,16.399,"White star in Gemini",110,""],["Mebsuta",6.7322,25.131,"White star in Gemini",840,""],["Sirius",6.7525,-16.716,"White star in Canis Major",9,"The brightest star in the night sky."],["Adhara",6.9771,-28.972,"Blue-white giant in Canis Major",410,""],["Wezen",7.1399,-26.393,"Yellow-white supergiant in Canis Major",1610,""],["Aludra",7.4016,-29.303,"Blue-white supergiant in Canis Major",1990,""],["Gomeisa",7.4525,8.289,"Blue-white star in Canis Minor",160,""],["Castor",7.5766,31.888,"White star in Gemini",51,""],["Procyon",7.655,5.225,"Yellow-white star in Canis Minor",11,""],["Pollux",7.7553,28.026,"Orange giant in Gemini",34,""],["Naos",8.0597,-40.003,"Blue supergiant in Puppis",1080,""],["Tureis",8.1257,-24.304,"Yellow-white star in Puppis",64,""],["Avior",8.3752,-59.509,"Orange giant in Carina",610,""],["Alsephina",8.7451,-54.709,"White star in Vela",81,""],["Suhail",9.1333,-43.433,"Orange supergiant in Vela",540,""],["Miaplacidus",9.22,-69.717,"White star in Carina",110,""],["Aspidiske",9.2848,-59.275,"White supergiant in Carina",770,""],["Markeb",9.3686,-55.011,"Blue-white star in Vela",570,""],["Alphard",9.4598,-8.659,"Orange giant in Hydra",180,""],["Ras Elased Australis",9.7642,23.774,"Yellow giant in Leo",250,""],["Regulus",10.1395,11.967,"Blue-white star in Leo",79,"The heart of the lion. It sits almost on the Sun\u2019s yearly path."],["Algieba",10.3329,19.841,"Orange giant in Leo",130,""],["Tania Australis",10.3722,41.5,"Red giant in Ursa Major",230,""],["Merak",11.0307,56.382,"White star in Ursa Major",80,""],["Dubhe",11.0622,61.751,"Yellow-white star in Ursa Major",120,""],["Zosma",11.2351,20.524,"White star in Leo",58,""],["Denebola",11.8177,14.572,"White star in Leo",36,""],["Phecda",11.8972,53.695,"White star in Ursa Major",83,""],["Imai",12.2524,-58.749,"Blue-white star in Crux",350,""],["Gienah",12.2634,-17.542,"Blue-white giant in Corvus",150,""],["Acrux",12.4433,-63.099,"Blue-white star in Crux",320,""],["Algorab",12.4977,-16.515,"Blue-white star in Corvus",87,""],["Gacrux",12.5194,-57.113,"Red giant in Crux",89,""],["Kraz",12.5731,-23.397,"Yellow giant in Corvus",150,""],["Porrima",12.6943,-1.449,"Yellow-white star in Virgo",38,""],["Mimosa",12.7954,-59.689,"Blue-white giant in Crux",280,""],["Alioth",12.9005,55.96,"White star in Ursa Major",83,""],["Cor Caroli",12.9338,38.318,"White star in Canes Venatici",110,""],["Vindemiatrix",13.0363,10.959,"Yellow giant in Virgo",110,""],["Mizar",13.3987,54.925,"White star in Ursa Major",86,""],["Spica",13.4199,-11.161,"Blue-white star in Virgo",250,"Two stars that circle each other every four days."],["Alkaid",13.7924,49.313,"Blue-white star in Ursa Major",100,""],["Muphrid",13.9114,18.398,"Yellow star in Bo\xF6tes",37,""],["Hadar",14.0637,-60.373,"Blue-white giant in Centaurus",390,""],["Menkent",14.1114,-36.37,"Orange giant in Centaurus",59,""],["Arcturus",14.261,19.182,"Orange giant in Bo\xF6tes",37,"The brightest star in the northern half of the sky."],["Seginus",14.5346,38.308,"White giant in Bo\xF6tes",87,""],["Toliman",14.6603,-60.838,"Orange star in Centaurus",4,""],["Rigil Kentaurus",14.6608,-60.834,"Yellow star in Centaurus",4,""],["Izar",14.7498,27.074,"White star in Bo\xF6tes",200,""],["Kochab",14.8451,74.156,"Orange giant in Ursa Minor",130,""],["Zubenelgenubi",14.848,-16.042,"White star in Libra",76,""],["Zubeneschamali",15.2834,-9.383,"Blue-white star in Libra",190,""],["Pherkad",15.3455,71.834,"White giant in Ursa Minor",490,""],["Alphecca",15.5781,26.715,"White star in Corona Borealis",75,""],["Unukalhai",15.7378,6.426,"Orange giant in Serpens",74,""],["Fang",15.9809,-26.114,"Blue-white star in Scorpius",590,""],["Dschubba",16.0056,-22.622,"Blue-white star in Scorpius",490,""],["Acrab",16.0906,-19.805,"Blue-white star in Scorpius",400,""],["Yed Prior",16.2391,-3.694,"Red giant in Ophiuchus",170,""],["Alniyat",16.3531,-25.593,"Blue-white giant in Scorpius",700,""],["Athebyne",16.3999,61.514,"Yellow giant in Draco",92,""],["Antares",16.4901,-26.432,"Red supergiant in Scorpius",550,"Its name means rival of Mars, for its colour."],["Kornephoros",16.5037,21.49,"Yellow giant in Hercules",140,""],["Paikauhale",16.598,-28.216,"Blue-white star in Scorpius",470,""],["Atria",16.8111,-69.028,"Orange giant in Triangulum Australe",390,""],["Larawag",16.8361,-34.293,"Orange giant in Scorpius",64,""],["Xamidimura",16.8645,-38.047,"Blue-white star in Scorpius",500,""],["Sabik",17.173,-15.725,"White star in Ophiuchus",88,""],["Rasalgethi",17.2441,14.39,"Red giant in Hercules",360,""],["Rastaban",17.5072,52.301,"Yellow giant in Draco",380,""],["Lesath",17.5127,-37.296,"Blue-white star in Scorpius",580,""],["Shaula",17.5601,-37.104,"Blue-white star in Scorpius",570,""],["Rasalhague",17.5822,12.56,"White giant in Ophiuchus",49,""],["Sargas",17.622,-42.998,"Yellow-white giant in Scorpius",300,""],["Cebalrai",17.7245,4.567,"Orange giant in Ophiuchus",82,""],["Eltanin",17.9434,51.489,"Orange giant in Draco",150,""],["Alnasl",18.0968,-30.424,"Orange giant in Sagittarius",97,""],["Kaus Media",18.3499,-29.828,"Orange giant in Sagittarius",350,""],["Kaus Australis",18.4029,-34.385,"Blue-white giant in Sagittarius",140,""],["Kaus Borealis",18.4662,-25.422,"Orange giant in Sagittarius",78,""],["Vega",18.6156,38.784,"White star in Lyra",25,"With Altair and Deneb it forms the Summer Triangle."],["Nunki",18.9211,-26.297,"Blue-white star in Sagittarius",230,""],["Ascella",19.0435,-29.88,"White star in Sagittarius",88,""],["Okab",19.0902,13.863,"White star in Aquila",83,""],["Albaldah",19.1627,-21.024,"Yellow-white giant in Sagittarius",510,""],["Altais",19.2092,67.662,"Yellow giant in Draco",97,""],["Albireo",19.512,27.96,"Orange giant in Cygnus",430,""],["Fawaris",19.7496,45.131,"Blue-white giant in Cygnus",160,""],["Tarazed",19.771,10.613,"Orange giant in Aquila",390,""],["Altair",19.8464,8.868,"White star in Aquila",17,"It spins so fast that it bulges at the equator."],["Dabih",20.3502,-14.781,"White star in Capricornus",330,""],["Sadr",20.3705,40.257,"Yellow-white supergiant in Cygnus",1830,""],["Peacock",20.4275,-56.735,"Blue-white star in Pavo",180,""],["Deneb",20.6905,45.28,"White supergiant in Cygnus",1410,"One of the most luminous stars that you can see without a telescope."],["Aljanah",20.7702,33.97,"Orange giant in Cygnus",73,""],["Alderamin",21.3096,62.586,"White star in Cepheus",49,""],["Sadalsuud",21.526,-5.571,"Yellow supergiant in Aquarius",540,"Its old Arabic name means the luckiest of the lucky."],["Enif",21.7364,9.875,"Orange supergiant in Pegasus",690,""],["Deneb Algedi",21.784,-16.127,"White star in Capricornus",39,"Its name is Arabic for the tail of the goat."],["Aldhanab",21.8988,-37.365,"Blue-white giant in Grus",210,""],["Sadalmelik",22.0964,-.32,"Yellow supergiant in Aquarius",520,""],["Alnair",22.1372,-46.961,"Blue-white star in Grus",100,"Its name is Arabic for the bright one."],["Tiaki",22.7111,-46.885,"Red giant in Grus",180,""],["Matar",22.7167,30.221,"Yellow giant in Pegasus",210,""],["Fomalhaut",22.9608,-29.622,"White star in Piscis Austrinus",25,"The brightest star in the Southern Fish. A wide ring of dust circles it."],["Scheat",23.0629,28.083,"Red giant in Pegasus",200,""],["Markab",23.0793,15.205,"Blue-white giant in Pegasus",130,""],["Castor B",7.5768,31.891,"White star in Gemini",52,""]],tf=[["The Pleiades",3.79,24.11,"Star cluster in Taurus",440,"The Seven Sisters: several hundred young stars that formed together. Most people can pick out about six by eye. The brightest is Alcyone.",1],["The Hyades",4.45,15.87,"Star cluster in Taurus",150,"The nearest open cluster to the Sun. Its brightest stars make the V of the bull\u2019s face.",3],["The Beehive",8.67,19.67,"Star cluster in Cancer",600,"A faint misty patch to the eye. Galileo\u2019s telescope split it into dozens of stars.",.8],["Coma star cluster",12.42,26,"Star cluster in Coma Berenices",280,"A loose, faint group, once drawn as the tuft of the lion\u2019s tail.",3]],ef=[["Mercury","The smallest planet, and the closest to the Sun."],["Venus","The brightest planet. Through a telescope it shows phases, like the Moon."],["Mars","Its colour comes from rust in its soil."],["Jupiter","The largest planet. Galileo found four moons circling it in 1610."],["Saturn","Its rings need a telescope. To the eye it is a steady, pale gold point."]];var Tc=Math.PI/180,rf=(i,t)=>{let e=t*Tc,n=i*15*Tc;return en(Math.cos(e)*Math.cos(n),Math.cos(e)*Math.sin(n),Math.sin(e))},Qs=i=>Math.round(i).toLocaleString("en"),g3=jd.map(([i,t,e,n,r,s])=>({dir:rf(t,e),name:i,facts:`${n}, about ${Qs(r)} light-years away`,note:s,article:i==="Regulus"?i:`${i} (star)`})),_3=tf.map(([i,t,e,n,r,s,a])=>({dir:rf(t,e),reach:a,name:i,facts:`${n}, about ${Qs(r)} light-years away`,note:s,article:i})),Vu=ef.map(([i,t])=>({dir:new O,name:i,facts:"",note:t,article:i==="Mercury"?"Mercury (planet)":i})),nf="p, h1, h2, dl, li, summary, a, button, #scope, #about",x3=180,v3=400;function sf(i,t,e){let[n,r,s,a]=i.children,o=new O,c=new O,l=null,u=null,d=0,f=0,g=null,_=0;function M(h,y,D=!1){return o.copy(y),D&&o.multiplyScalar(1e3).add(h.camera.position),o.project(h.camera),o.z>1?null:{x:(o.x+1)/2*h.width,y:(1-o.y)/2*h.height}}let p=h=>h?Math.hypot(h.x-l.x,h.y-l.y):1/0;function m(h,y,D){let R=M(h,y.position);if(!R)return 1/0;c.setFromMatrixColumn(h.camera.matrixWorld,1).multiplyScalar(D).add(y.position);let F=M(h,c);return p(R)-Math.max(10,Math.hypot(F.x-R.x,F.y-R.y))}function w(h){let{f:y}=h,D=[[h.moon,nn,()=>({name:"The Moon",article:"Moon",facts:`3,475 km wide, ${Qs(Math.round(y.sky.moonKm/100)*100)} km away`,note:"Just over a quarter as wide as Earth. It turns once for each trip around us, so we always see the same face."})],[h.earth,1,()=>({name:"Earth",article:"Earth",facts:"12,756 km wide at the equator",note:"The bright half is having day. City lights mark the half in night."})],[h.sun,h.sun.scale.x,()=>({name:"The Sun",article:"Sun",facts:`Star, ${Qs(y.sky.sunKm/1e6)} million km away`,note:"109 Earths would fit side by side across it. Its light takes about eight minutes to reach us."})]];D.sort((T,U)=>T[0].position.distanceToSquared(h.camera.position)-U[0].position.distanceToSquared(h.camera.position));for(let[T,U,z]of D)if(m(h,T,U)<0)return T===h.moon&&h.mapped?null:z();y.planets.forEach((T,U)=>{Vu[U].dir.copy(T.dir),Vu[U].facts=`Planet, ${Qs(T.km/1e6)} million km from Earth`});let R=null,F=l.touch?30:16;for(let T of[...Vu,...g3]){let U=M(h,T.dir,!0),z=p(U);z<F&&(F=z,R={...T,x:U.x,y:U.y,r:14})}if(R)return R;if(y.orbit>.1){let T=null;for(let U of h.path){let z=M(h,c.copy(U).multiplyScalar(y.scale));if(z&&T){let[P,B]=[z.x-T.x,z.y-T.y],J=Math.max(0,Math.min(1,((l.x-T.x)*P+(l.y-T.y)*B)/(P*P+B*B||1)));if(p({x:T.x+P*J,y:T.y+B*J})<7)return{name:"The Moon\u2019s path",article:"Orbit of the Moon",facts:"Once around in 27.3 days",note:"Tilted about five degrees from Earth\u2019s own path, which is why most full Moons miss the shadow."}}T=z}}let C=h.tall/2/Math.tan(h.camera.fov*Tc/2);for(let T of _3){let U=M(h,T.dir,!0),z=Math.max(18,Math.tan(T.reach*Tc)*C);if(p(U)<z)return{...T,x:U.x,y:U.y,r:z}}if(y.shade>.1)for(let T=1;T<64;T+=.5){let U=M(h,c.copy(y.sky.sunDir).multiplyScalar(-T*y.scale));if(!U)continue;let z=c.clone();c.copy(y.sky.sunDir).multiplyScalar(-T*y.scale);let P=M(h,c.addScaledVector(z.setFromMatrixColumn(h.camera.matrixWorld,1),1-y.sky.umbraSlope*T));if(P&&p(U)<Math.hypot(P.x-U.x,P.y-U.y))return{name:"Earth\u2019s shadow",facts:"About 1.4 million km long",note:"The dark centre is the umbra, where Earth hides the whole Sun. In space you would not see it until something passed through."}}return null}function I(h,y){let D=performance.now();if(i.hasAttribute("data-on")&&h?.name!==g&&(_=D+v3,i.removeAttribute("data-on"),t.removeAttribute("data-on")),h&&h.name!==g&&D<_){f=setTimeout(A,_-D);return}if(h&&(g=h.name),i.toggleAttribute("data-on",!!h),t.toggleAttribute("data-on",!!h?.r),!h)return;n.textContent=h.name,r.textContent=h.facts,s.textContent=h.note,s.hidden=!h.note,a.hidden=!h.article,h.article&&(a.href=$s(h.article)),a.textContent=l.touch?"Wikipedia":"Click for Wikipedia";for(let J of["pointer-events-auto","underline"])a.classList.toggle(J,!!l.touch);h.r&&(t.style.width=t.style.height=`${h.r*2}px`,t.style.translate=`${h.x-h.r}px ${h.y-h.r}px`);let R=h.r?h.x:l.x,F=h.r?h.y:l.y,C=(h.r??8)+12,T=R+C+i.offsetWidth+16<y.width?R+C:R-C-i.offsetWidth,U=F-i.offsetHeight/2,z=(J,q)=>Math.max(16,Math.min(q-16,J)),[P,B]=y.width<1024?[(y.width-i.offsetWidth)/2,innerHeight-i.offsetHeight-96]:[T,U];i.style.translate=`${z(P,y.width-i.offsetWidth)}px ${z(B,y.height-i.offsetHeight)}px`}let E=h=>u?.article&&!l?.touch&&!(h?.turnable&&u.article==="Moon");function A(){let h=l&&e(),y=h&&!h.busy?w(h):null;clearTimeout(f),y?.name!==u?.name&&(d=performance.now()),u=y,document.body.classList.toggle("cursor-pointer",!!E(h));let D=y&&!i.hasAttribute("data-on")?x3-(performance.now()-d):0;D>0&&!l.touch?f=setTimeout(A,D):I(y,h)}let S=(h,y)=>{h.target.closest?.("#about")||(l=h.target.closest?.(nf)?null:{x:h.clientX,y:h.clientY,touch:y},A())};return addEventListener("pointermove",h=>h.pointerType==="mouse"&&S(h,!1)),addEventListener("click",h=>{h.pointerType==="mouse"&&l&&!h.target.closest(nf)&&E(e())&&open($s(u.article),"_blank","noopener")}),addEventListener("click",h=>h.pointerType&&h.pointerType!=="mouse"&&S(h,!0)),document.documentElement.addEventListener("pointerleave",()=>{l=null,A()}),addEventListener("scroll",()=>{l?.touch&&(l=null,A())},{passive:!0}),{update:A}}var y3=.09090909090909091,M3={scale:y3,eyeOn:0,lookOn:0,axis:0,shade:0,names:0,orbit:.8,scope:1},De=(i,t,e,n,r)=>({...M3,id:i,t:Date.parse(t),eye:e,look:n,...r}),Wn=[De("hero","2028-11-25T12:00Z",[.12,.05,1.12],[0,0,0],{eyeOn:1,lookOn:1,orbit:0,scope:0}),De("three","2028-12-07T06:00Z",[9.2,19,47],[10.6,0,0],{names:1,scope:0}),De("light","2028-12-10T00:00Z",[-3,8,19],[-1.2,0,0],{shade:1,scope:0}),De("new","2028-12-16T02:07Z",[1.4,3.4,14],[2.4,0,0]),De("waxing-crescent","2028-12-20T00:00Z",[-1,5,12],[1.4,0,-1]),De("first-quarter","2028-12-23T21:46Z",[-4.5,5,10],[.2,0,-1.5],{shade:.6}),De("waxing-gibbous","2028-12-27T18:00Z",[1,5,12],[-1.3,0,-1]),De("full","2028-12-31T09:00Z",[.5,3.6,14],[-2.3,0,0]),De("to-scale","2028-12-31T14:00Z",[17,3,74],[-28,-6,0],{scale:1,fit:!0,shade:1,orbit:.5}),De("veil","2028-12-31T15:50Z",[2.9,.65,4.85],[0,0,0],{scale:1,axis:1,shade:.3,orbit:.4}),De("totality","2028-12-31T16:52Z",[1.45,.3,2.45],[0,0,0],{scale:1,axis:1,shade:.16,orbit:.25}),De("emerging","2028-12-31T18:05Z",[2.1,.3,3.6],[0,-.2,0],{scale:1,eyeOn:1,lookOn:1,shade:.2,orbit:.3,late:!0}),De("waning-gibbous","2029-01-04T00:00Z",[1.5,5,14],[-1.3,0,1]),De("last-quarter","2029-01-07T13:27Z",[-3.5,5.5,15],[0,0,1.4],{shade:.6}),De("waning-crescent","2029-01-11T00:00Z",[0,3,16],[.6,-1,1]),De("return","2029-01-14T17:25Z",[1.4,3.4,14],[2.4,0,0]),De("outro","2029-01-15T12:00Z",[10,21,48],[11.5,0,0],{scope:0})],S3=i=>i*i*(3-2*i),Hu=(i,t,e)=>i+(t-i)*e;function af(i,t,e){let n=S3(e),r=i.late?e**3*(3-2*e):e-.5*Math.sin(2*Math.PI*e)/(2*Math.PI),s={t:Hu(i.t,t.t,r),scale:Math.exp(Hu(Math.log(i.scale),Math.log(t.scale),n))};for(let a of["shade","names","orbit","scope"])s[a]=Hu(i[a],t[a],n);return s}var Rc=new O(0,1,0),lf=i=>i*i*(3-2*i),uf=(i,t,e)=>i+(t-i)*e;function of(i,t,e){let n=i.angleTo(t);if(n<1e-4)return i.clone();let r=Math.sin(n);return i.clone().multiplyScalar(Math.sin((1-e)*n)/r).addScaledVector(t,Math.sin(e*n)/r)}function Gu(i,t){let{moon:e,shadow:n,sunward:r,side:s,step:a}=t,o=(l,u)=>e.clone().multiplyScalar(u).addScaledVector(n,i.axis).addScaledVector(r,l[0]).addScaledVector(Rc,l[1]).addScaledVector(s,l[2]),c=o(i.look,i.lookOn);return{eye:o(i.eye,i.eyeOn).sub(c).multiplyScalar(a).add(c),look:c}}function hf(i,t,e){let n=new O(i.sunDir.x,0,i.sunDir.z).normalize(),r=i.moon.clone().multiplyScalar(t),s=Math.max(0,1+Math.log(t)/Math.log(11));return{sunward:n,side:new O().crossVectors(n,Rc),moon:r,shadow:i.sunDir.clone().multiplyScalar(-r.length()),far:s,step:e(s)}}function cf(i,t){let e=hf(Bu(i.t),i.scale,i.fit?()=>t(0):t),{eye:n,look:r}=Gu(i,e),s=a=>new O(a.dot(e.sunward),a.y,a.dot(e.side));return{aim:s(r.sub(n).normalize()),eye:s(n.sub(e.moon))}}var w3=()=>1.08;function Cc(i,t,e=w3){let n=Wn[i],r=Wn[i+1],s=af(n,r,t),a=Bu(s.t),o=hf(a,s.scale,e),c=lf(t),l,u;if(n.scale===1||r.scale===1){let d=cf(n,e),f=cf(r,e),g=M=>new O().addScaledVector(o.sunward,M.x).addScaledVector(Rc,M.y).addScaledVector(o.side,M.z),_=Math.exp(uf(Math.log(d.eye.length()),Math.log(f.eye.length()),c));l=g(of(d.eye.normalize(),f.eye.normalize(),c)).multiplyScalar(_).add(o.moon),u=g(of(d.aim,f.aim,c))}else{let d=Gu(n,o),f=Gu(r,o);l=d.eye.lerp(f.eye,c),u=d.look.lerp(f.look,c).sub(l).normalize()}return{...s,sky:a,moon:o.moon,far:o.far,eye:l,aim:u}}var Xn=96;function b3(i,t){let e=a=>{let o=new O().crossVectors(a.aim,Rc).normalize(),c=new O().crossVectors(o,a.aim);return[[a.moon,nn],[new O,1]].map(([l,u])=>{let d=l.clone().sub(a.eye),f=d.dot(a.aim);return{x:d.dot(o)/f,y:d.dot(c)/f,z:f,size:u/d.length()}})},n=e(i),r=e(t),s=i.aim.angleTo(t.aim);return n.forEach((a,o)=>{let c=r[o];a.z<.2||c.z<.2||Math.max(Math.abs(a.x),Math.abs(c.x))>.8||(s=Math.max(s,Math.min(.03,Math.hypot(c.x-a.x,c.y-a.y)+Math.abs(Math.log(c.size/a.size))*(.45+Math.min(c.size,.5)))))}),s}var js=[],A3=Wn.slice(0,-1).map((i,t)=>{let e=[],n=Cc(t,0);for(let c=1;c<=Xn;c++){let l=Cc(t,c/Xn);e.push(b3(n,l)),n=l}js.push(e.reduce((c,l)=>c+l));let r=.35*js[t]/Xn;e=e.map(c=>c+r);for(let c=0;c<60;c++)e=e.map((l,u)=>(e[Math.max(0,u-1)]+2*l+e[Math.min(Xn-1,u+1)])/4);let s=[0];e.forEach(c=>s.push(s.at(-1)+c));let a=s[Xn],o=s.map((c,l)=>2/((e[Math.max(0,l-1)]+e[Math.min(Xn-1,l)])*Xn));return{at:s.map(c=>c/a),slope:o.map(c=>c*a)}});function df(i,t){let{at:e,slope:n}=A3[i],r=uf(t,lf(t),.4),s=1;for(;s<Xn&&e[s]<r;)s++;let a=e[s]-e[s-1],o=(r-e[s-1])/a,c=(s-1)/Xn,l=1/Xn,u=n[s-1]*a,d=n[s]*a;return c+o*(u+o*(3*l-2*u-d+o*(u+d-2*l)))}var ea=O,we=i=>document.querySelector(i),fn=we("#sky"),Lc=Wn.map(i=>document.getElementById(i.id)),ff=[...document.querySelectorAll("#dial a")],Dc=we("#scope"),E3=we("#lens"),Pc={date:we("#out-date"),lit:we("#out-lit"),km:we("#out-km"),stars:we("#out-stars")},hi=matchMedia("(prefers-reduced-motion: reduce)"),T3=Intl.DateTimeFormat().resolvedOptions().timeZone||"",C3=/^(Australia|Antarctica)\/|Auckland|Chatham|Johannesburg|Sao_Paulo|Buenos_Aires|Santiago|Montevideo|Harare|Maputo|Windhoek|Lima|La_Paz|Jakarta|Fiji|Noumea|Mauritius|Antananarivo|Lusaka|Gaborone|Asuncion/,Zr=C3.test(T3),Zu=Zr?Math.PI:0,er=null,R3=1500,xf=[...document.querySelectorAll("[data-hemisphere]")];function vf(i){Zr=i,xf.forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.hemisphere==="south"===Zr))),document.body.toggleAttribute("data-south",Zr),er={from:Zu,to:Zr?Math.PI:0,start:performance.now()},Xe()}xf.forEach(i=>i.addEventListener("click",()=>vf(i.dataset.hemisphere==="south")));var di=document.documentElement,Wu=we("#theme"),pf=null;function yf(){let i=di.hasAttribute("data-light");Wu.setAttribute("aria-label",i?"Switch to dark mode":"Switch to light mode"),we("meta[name=theme-color]").content=i?"#ffffff":"#000000"}function mf(i){di.toggleAttribute("data-light",i),dn.value=i?1:0,yf(),Tn&&Tn(se),Xe()}Wu.addEventListener("click",async()=>{let i=!di.hasAttribute("data-light");try{localStorage.setItem("veiled-moon-theme",i?"light":"dark")}catch{}if(!document.startViewTransition||hi.matches){hi.matches||Ju(se,performance.now()),mf(i);return}let t=Wu.getBoundingClientRect();di.style.setProperty("--sweep-x",`${t.left+t.width/2}px`),di.style.setProperty("--sweep-y",`${t.top+t.height/2}px`),di.toggleAttribute("data-sweep",!0);let e=document.startViewTransition(()=>mf(i));pf=e,await e.finished.catch(()=>{}),pf===e&&di.removeAttribute("data-sweep")});dn.value=di.hasAttribute("data-light")?1:0;yf();var qn=[];function Xu(){qn=Lc.map(i=>{let t=i.getBoundingClientRect();return t.top+scrollY+t.height/2})}var Mf=we("#frame"),Sf=()=>Mf.clientHeight/2;function $r(i=scrollY){let t=i+Sf(),e=0;for(;e<qn.length-2&&t>qn[e+1];)e++;return Math.max(0,Math.min(qn.length-1,e+(t-qn[e])/(qn[e+1]-qn[e])))}var gf=-1;function P3(i){let t=Math.round(i);if(t===gf)return;gf=t,document.body.toggleAttribute("data-away",t>0&&t<fi),Lc.forEach((n,r)=>n.toggleAttribute("data-active",r===t));let e=null;for(let n of ff)Lc.indexOf(document.querySelector(n.hash))<=t&&(e=n);ff.forEach(n=>n===e?n.setAttribute("aria-current","step"):n.removeAttribute("aria-current"))}var nr=we("#hood"),I3=nr.getContext("2d"),na=we("#brim"),L3=na.getContext("2d"),ta=0;function D3(){ta=innerWidth<1024?Math.ceil(Dc.getBoundingClientRect().bottom+28):0,nr.style.height=`${ta}px`,nr.width=ta?fn.width:0,nr.height=Math.round(ta*fn.width/fn.clientWidth),na.width=nr.width,na.height=Math.round(na.clientHeight*fn.width/fn.clientWidth)}function $u(){if(ta)for(let i of[I3,L3]){let{width:t,height:e}=i.canvas;i.drawImage(fn,0,0,t,e,0,0,t,e)}}var N3=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"UTC"});function Ic(i,t){i.textContent!==t&&(i.textContent=t)}var Tn=null,wf=null,se=null,qu=0,Nc=!1,fi=Wn.length-1;function Xe(){Nc||(Nc=!0,requestAnimationFrame(B3))}var Di=0;function U3(i){let t=r=>Math.min(1.1,.4/js[Math.max(0,Math.min(fi-1,r))]),e=Math.floor(i-.5),n=i-.5-e;return t(e)+(t(e+1)-t(e))*n*n*(3-2*n)}function F3(i,t){let n=Math.abs(i-se),r=U3(se)*Math.max(1,n),s=Math.max(-r*.45,Math.min(r*.45,se-i)),a=2/.45,o=a*t,c=1/(1+o+.48*o*o+.235*o*o*o),l=(Di+a*s)*t;return Di=(Di-a*l)*c,se-s+(s+l)*c}var Uc=null,Ni=null,Yu=0,_f=0,An=null,bf=600,k3=1.75;function Ju(i,t){Uc&&(Uc.hold(se),Ni={start:t},se=i,Di=0,i>.06&&En.turned.identity())}function O3(i,t){let e=Math.abs(i-se);return e<(An?1:k3)?!1:An!==null||(Yu<1.5||e>4)&&(!Ni||t-Ni.start>bf)}function B3(i){Nc=!1;let t=Math.min(.1,(i-qu)/1e3||.016);qu=i;let e=En?En.step(t):!1;if(_e){let n=se,r=G3(t);Math.abs(r-n)>.1&&Ju(r,i),se=r,Di=t>0&&Math.abs(se-n)<.1?(se-n)/t:0,e=!0}else{let n=$r();Yu+=(Math.abs(n-_f)/Math.max(t,.004)-Yu)*(1-Math.exp(-t*14)),_f=n,An!==null&&(Math.abs(n-An.p)<.01||i>An.until)&&(An=null);let r=An?An.p:n;(se===null||hi.matches)&&(se=r,Di=0),O3(r,i)&&Ju(r,i),se=F3(r,t),Math.abs(r-se)>2e-4||Math.abs(Di)>.001||An!==null?e=!0:(se=r,Di=0)}if(P3(_e?se:$r()),er){let n=hi.matches?1:Math.min(1,(i-er.start)/R3);Zu=er.from+(er.to-er.from)*Math.max(0,n*n*(3-2*n)),n===1?er=null:e=!0}if(Tn&&Tn(se),Ni){let n=Math.max(0,Math.min(1,(i-Ni.start)/bf));Uc.show(1-n*n*(3-2*n)),n===1?Ni=null:e=!0}Tn&&$u(),En?.label()&&(e=!0),wf?.update(),e&&Xe()}addEventListener("scroll",()=>{_e&&Math.abs(scrollY-_e.y)>60&&ia(),Xe()},{passive:!0});var kc=we("#play"),Af=we("#play-label"),_e=null,z3=js.map(i=>Math.max(8,Math.min(15,7+i*6))),Ef=i=>i-.6*Math.sin(2*Math.PI*i)/(2*Math.PI);function V3(i){let t=Math.min(fi-1,Math.floor(i));return qn[t]+(qn[t+1]-qn[t])*(i-t)-Sf()}function H3(){let i=$r()>fi-.02?0:$r(),t=Math.min(fi-1,Math.floor(i)),e=0,n=1;for(let r=0;r<24;r++){let s=(e+n)/2;Ef(s)<i-t?e=s:n=s}_e={i:t,v:e,pace:0,y:scrollY},kc.toggleAttribute("data-playing",!0),Af.textContent="Pause",Xe()}function ia(i="Play"){_e&&(_e=null,kc.toggleAttribute("data-playing",!1),Af.textContent=i,Xe())}function G3(i){_e.pace=Math.min(1,_e.pace+i),_e.v+=i*_e.pace/z3[_e.i],_e.v>=1&&(_e.i++,_e.v-=1);let t=_e.i>=fi,e=t?fi:_e.i+Ef(_e.v);return scrollTo({top:V3(e),behavior:"instant"}),_e.y=scrollY,t&&ia("Play again"),e}kc.addEventListener("click",()=>_e?ia():H3());function Fc(){An=null,ia()}addEventListener("wheel",Fc,{passive:!0});addEventListener("touchmove",Fc,{passive:!0});addEventListener("keydown",i=>{(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"].includes(i.key)||i.key===" "&&!i.target.closest("button, summary"))&&Fc()});document.querySelectorAll('a[href^="#"]').forEach(i=>i.addEventListener("click",()=>{ia();let t=document.querySelector(i.hash);if(!t)return;let e=Math.min(t.getBoundingClientRect().top+scrollY,di.scrollHeight-innerHeight);An={p:$r(Math.max(0,e)),until:performance.now()+2500},Xe()}));var En=null;function W3(i,t,e){let n=Lc[0],r=new qe,s=new qe,a=new qe,o=new ea,c=new ea,l={x:0,y:0},u={x:0,y:0},d=null,f={x:0,y:0,r:0},g=!1,_=null,M=!1,p=t.material.uniforms.lamp,m=Qd(we("#map"),we("#map-label")),w=()=>se!==null&&se<.06&&!_e,I=()=>{let[C,T,U]=e(),z=i.position.distanceTo(t.position);c.copy(t.position).project(i),f={x:(c.x+1)/2*C,y:(1-c.y)/2*T,r:Math.tan(Math.asin(nn/z))/Math.tan(i.fov*Math.PI/360)*(U/2)}},E=C=>(I(),Math.hypot(C.clientX-f.x,C.clientY-f.y)<f.r),A=(C,T)=>{g=!0;for(let[U,z]of[[1,C],[0,T]])o.setFromMatrixColumn(i.matrixWorld,U),r.premultiply(a.setFromAxisAngle(o,z));r.normalize()},S={x:0,y:0},h=C=>({x:C.clientX,y:C.clientY,label:C.target.closest?.("#map a")});we("#map").addEventListener("click",C=>{Math.hypot(C.clientX-S.x,C.clientY-S.y)>5&&C.preventDefault()});let y=C=>{let T=w()&&(d||E(C)&&!C.target.closest("a, button"));document.body.classList.toggle("cursor-grab",!!(T&&!d)),document.body.classList.toggle("cursor-grabbing",!!d),document.body.classList.toggle("select-none",!!d)};addEventListener("pointerdown",C=>{C.isPrimary&&(_=h(C));let T=C.target.closest("a, button")&&!_?.label;C.button||!C.isPrimary||!w()||T||!E(C)||(S={x:C.clientX,y:C.clientY},d={id:C.pointerId,x:C.clientX,y:C.clientY,at:C.timeStamp},l.x=l.y=0,y(C))}),addEventListener("pointermove",C=>{if(C.isPrimary&&(_=h(C)),g&&Xe(),d&&C.pointerId===d.id){let T=(C.clientX-d.x)/f.r,U=(C.clientY-d.y)/f.r,z=Math.max(.008,(C.timeStamp-d.at)/1e3);g=!0,u.x+=T,u.y+=U,l.x+=(T/z-l.x)*.35,l.y+=(U/z-l.y)*.35,d={id:d.id,x:C.clientX,y:C.clientY,at:C.timeStamp},Xe()}else C.pointerType==="mouse"&&y(C)});let D=C=>{!d||C.pointerId!==d.id||((C.type==="pointercancel"||C.timeStamp-d.at>80||hi.matches)&&(l.x=l.y=0),d=null,y(C),Xe())};return addEventListener("pointerup",D),addEventListener("pointercancel",D),addEventListener("keydown",C=>{if(!w()||!["ArrowLeft","ArrowRight"].includes(C.key)||C.altKey||C.metaKey||C.ctrlKey)return;let T=C.key==="ArrowRight"?1:-1;hi.matches?A(T*.2,0):l.x=T*.9,Xe()}),n.classList.add("touch-pan-y"),{turned:r,held:()=>!!d,mapped:()=>g,ready:w,label(){if(!g&&p.value===0&&!M)return!1;I();let[C,T]=e();return M=m.update(g&&p.value>.45,{moon:t,camera:i,width:C,height:T},f,_),M},prepare:m.prepare,step(C){d&&!w()&&(d=null),g&&(se>.015||_e)&&(g=!1);let T=g?1:0,U=p.value!==T,z=hi.matches?1:Math.min(C,.04)/(g?1.8:.9);return p.value=g?Math.min(1,p.value+z):Math.max(0,p.value-z),R(C)||F(C)||U}};function R(C){if(se>.015&&(u.x=u.y=0),!u.x&&!u.y)return!1;let T=hi.matches||Math.hypot(u.x,u.y)<5e-4?1:1-Math.exp(-C*28);return A(u.x*T,u.y*T),u.x*=1-T,u.y*=1-T,!0}function F(C){if(se>.015)return l.x=l.y=0,r.angleTo(s)<.001?(r.identity(),!1):(r.slerp(s,hi.matches?1:1-Math.exp(-C*2.6)),!0);if(d||Math.hypot(l.x,l.y)<.01)return!1;A(l.x*C,l.y*C);let T=Math.exp(-C*1.8);return l.x*=T,l.y*=T,!0}}function X3(i){let t=new fc({canvas:fn,antialias:!0,powerPreference:"high-performance"});t.autoClear=!1;let e={sunDir:{value:new ea(1,0,0)}},n=new Xi,r=new Oe(38,1,.05,4e3),s=Bd(i,e),a=zd(i,e),o=Vd(),c=Hd(i),l=zu(.085,!0),u=zu(.03,!1),d=864e5,f=Wn[0].t-15*d,g=Wn[Wn.length-1].t+14*d,_=[],M=[];for(let G=f;G<=g;G+=d/10)_.push(Dd(G)),M.push((G-f)/d);let p=Wd(_,M),m=["Sun","Earth","Moon"].map(Xd);for(let G of m)G.renderOrder=10;n.add(Gd(i),c,s,a,o,l,u,p,...m);let w=new Xi,I=new ye(s.geometry,s.material);w.add(qd(),I);let E=new Oe(.66,1,20,100),A=0,S=0,h=0,y=!0;function D(){A=fn.clientWidth,S=fn.clientHeight,h=Mf.clientHeight,y=A>=1024;let G=Math.min(Math.max(devicePixelRatio||1,y?1.5:1),2);t.setPixelRatio(G),t.setSize(A,S,!1),c.material.uniforms.px.value=G,r.aspect=A/h,Xu(),D3(),Tn&&se!==null&&(Tn(se),$u()),Xe()}new ResizeObserver(D).observe(fn),new ResizeObserver(()=>{Xu(),Xe()}).observe(document.body);let R=new Jt("#332c43"),F=new ea(0,1,0),C=new ea,T=()=>Pi.clamp(1.6-r.aspect,0,.35),U=G=>y?1.08*(1+1.33*T()):Pi.lerp(Pi.clamp(1.05/r.aspect,1,2.4),1.5,G);function z(G,at,it){C.copy(at).applyMatrix4(r.matrixWorldInverse);let st=-C.z;if(G.visible=st>it*1.5&&G.material.opacity>.005,!G.visible)return;let ot=(Zt,Rt)=>Math.tan(Math.atan2(Zt,st)+Rt*Math.asin(Math.min(1,it/Math.hypot(Zt,st)))),X=44*Math.tan(r.fov*Math.PI/360)/h;G.position.set((ot(C.x,-1)+ot(C.x,1))/2*st,(ot(C.y,-1)-X)*st,-st).applyMatrix4(r.matrixWorld)}let P=null,B=new ye(new ti(2,2),new ge({uniforms:{map:{value:null},opacity:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D map; uniform float opacity; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb, opacity); }",transparent:!0,depthTest:!1,depthWrite:!1}));B.frustumCulled=!1;let J=new Xi().add(B);for(let G of[n,J])t.compile(G,r);let q=new zt,Z=G=>{B.material.uniforms.opacity.value=G,t.setViewport(0,0,A,S),t.render(J,r)};Uc={hold(G){Tn(G),Ni&&Z(B.material.uniforms.opacity.value),t.getDrawingBufferSize(q),(!P||P.image.width!==q.x||P.image.height!==q.y)&&(P?.dispose(),P=new ys(q.x,q.y),B.material.uniforms.map.value=P),t.copyFramebufferToTexture(P)},show:Z},En=W3(r,s,()=>[A,S,h]),fn.clientWidth>=1024&&t.capabilities.maxTextureSize>=8192&&!navigator.connection?.saveData&&Od(s,t,async()=>{for(;Nc||En.held()||performance.now()-qu<500;)await new Promise(at=>setTimeout(at,150))}).then(Xe,()=>{});let ct=0,vt=[],Ot=null;return wf=sf(we("#about"),we("#about-ring"),()=>Ot&&{...Ot,mapped:En.mapped(),turnable:En.ready(),busy:En.held()||!!Ni}),G=>{let at=Math.min(fi-1,Math.floor(G)),it=Cc(at,df(at,G-at),U),{sky:st,far:ot}=it;e.sunDir.value.copy(st.sunDir),s.position.copy(it.moon),s.setRotationFromMatrix(st.moonRot),s.quaternion.premultiply(En.turned);let X=s.material.uniforms;X.moonPos.value.copy(st.moon),X.slopes.value.set(st.umbraSlope,st.penumbraSlope),X.earthGlow.value=1-st.lit,a.userData.globe.setRotationFromMatrix(st.earthRot);let Zt=26*Math.pow(25,ot);o.position.copy(st.sunDir).multiplyScalar(Zt),o.scale.setScalar(Pi.lerp(3.2,Zt*.00465,ot));for(let[It,Vt]of[[l,-st.umbraSlope],[u,st.penumbraSlope]])It.quaternion.setFromUnitVectors(F,C.copy(st.sunDir).negate()),It.material.uniforms.slope.value=Vt,It.material.uniforms.scale.value=it.scale,It.material.uniforms.opacity.value=it.shade,It.visible=it.shade>.01;p.scale.setScalar(it.scale),p.material.uniforms.now.value=(it.t-f)/d,p.material.uniforms.opacity.value=it.orbit,y?r.setViewOffset(A,h,-A*(.17+(.07+.25*T()+(A<1280?.04:0))*(1-Pi.smoothstep(G,0,1))),h*.09,A,S):r.setViewOffset(A,h,A*(.05*it.names-.18*it.scope*(1-ot)),h*(.2-.03*it.scope-.1*ot),A,S),r.position.copy(it.eye),r.up.copy(F),r.lookAt(C.copy(it.eye).add(it.aim)),r.updateMatrixWorld();for(let It of m)It.material.opacity=it.names*.75;z(m[0],o.position,o.scale.x),z(m[1],a.position,1),z(m[2],it.moon,nn),o.userData.setLight(dn.value>.5);for(let It of m)It.material.color.set("#dcd6e9").lerp(R,dn.value),It.scale.set(128/h*.69,32/h*.69,1);Math.abs(it.t-ct)>216e5&&(ct=it.t,vt=Nd(it.t),c.userData.setPlanets(vt)),Ot={camera:r,width:A,height:S,tall:h,f:{...it,planets:vt},moon:s,earth:a,sun:o,path:_},Ic(Pc.date,`${N3.format(Math.round(it.t/6e4)*6e4).replace(" at ",", ")} UTC`);let Rt=-st.moon.dot(st.sunDir),St=C.copy(st.moon).addScaledVector(st.sunDir,Rt).length(),Dt=Rt>0&&St<1.01-Rt*st.umbraSlope+nn;Ic(Pc.lit,Dt?"In shadow":`${Math.round(st.lit*100)}% sunlit`),Ic(Pc.km,`${(Math.round(st.moonKm/100)*100).toLocaleString("en")} km away`),Ic(Pc.stars,`In ${st.constellation}`),t.setScissorTest(!1),t.setViewport(0,0,A,S),t.clear(),t.render(n,r);let wt=it.scope;if(Dc.toggleAttribute("data-open",wt>.6),Dc.inert=wt<=.6,nr.toggleAttribute("data-open",wt>.52),wt>.3){let It=E3.getBoundingClientRect(),Vt=It.width*Pi.smoothstep(wt,.3,.9);I.position.copy(st.moon),I.setRotationFromMatrix(st.moonRot),E.up.copy(bc).applyAxisAngle(C.copy(st.moon).normalize(),Zu),E.lookAt(st.moon),t.clearDepth(),t.setViewport(It.left+(It.width-Vt)/2,S-It.bottom+(It.height-Vt)/2,Vt,Vt),t.render(w,E)}}}Xu();vf(Zr);Xe();(async()=>{try{let[i]=await Promise.all([kd(),Promise.race([document.fonts.load("500 30px Onest"),new Promise(t=>setTimeout(t,1500))]).catch(()=>{})]);Tn=X3(i);for(let t=0;t<=fi;t++)Tn(t);Tn($r()),$u(),fn.toggleAttribute("data-ready",!0),nr.toggleAttribute("data-ready",!0),na.toggleAttribute("data-ready",!0),document.fonts.ready.then(()=>setTimeout(En.prepare,200))}catch(i){console.error(i),we("#no-sky").hidden=!1,Dc.hidden=!0,kc.hidden=!0}})();})();
/*! For license information please see main.js.LEGAL.txt */
