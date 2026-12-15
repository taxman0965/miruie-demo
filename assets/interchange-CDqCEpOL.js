var Xc=Object.defineProperty;var qc=(s,t,e)=>t in s?Xc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Dt=(s,t,e)=>qc(s,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xo="150",ii={ROTATE:0,DOLLY:1,PAN:2},si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jc=0,jo=1,$c=2,vo=1,Zc=2,$i=3,wn=0,Re=1,Mn=2,_e=0,bi=1,$o=2,Zo=3,Yo=4,_o=5,vn=100,Yc=101,Jc=102,Jo=103,Ko=104,Zs=200,Kc=201,Qc=202,th=203,Bl=204,Gl=205,Vl=206,eh=207,Mo=208,nh=209,ih=210,sh=0,rh=1,oh=2,to=3,ah=4,lh=5,ch=6,hh=7,Hl=0,uh=1,fh=2,bn=0,dh=1,ph=2,mh=3,Wl=4,gh=5,Xl=300,Ai=301,Ci=302,eo=303,no=304,er=306,In=1e3,Ye=1001,io=1002,ce=1003,Qo=1004,ur=1005,He=1006,xh=1007,ls=1008,Yn=1009,vh=1010,_h=1011,ql=1012,Mh=1013,qn=1014,Pn=1015,cs=1016,yh=1017,bh=1018,jn=1020,Sh=1021,Je=1023,jl=1024,wh=1025,$n=1026,Jn=1027,$l=1028,Th=1029,Eh=1030,Ah=1031,Ch=1033,fr=33776,dr=33777,pr=33778,mr=33779,ta=35840,ea=35841,na=35842,ia=35843,Lh=36196,sa=37492,ra=37496,oa=37808,aa=37809,la=37810,ca=37811,ha=37812,ua=37813,fa=37814,da=37815,pa=37816,ma=37817,ga=37818,xa=37819,va=37820,_a=37821,gr=36492,Ph=36283,Ma=36284,ya=36285,ba=36286,an=3e3,Zt=3001,Rh=3200,Dh=3201,yo=0,Ih=1,nn="srgb",hs="srgb-linear",Zl="display-p3",xr=7680,zh=519,Sa=35044,wa="300 es",so=1035;class ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ta=1234567;const Si=Math.PI/180,Ys=180/Math.PI;function ei(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xe[s&255]+xe[s>>8&255]+xe[s>>16&255]+xe[s>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function bo(s,t){return(s%t+t)%t}function kh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Nh(s,t,e){return s!==t?(e-s)/(t-s):0}function Qi(s,t,e){return(1-e)*s+e*t}function Fh(s,t,e,n){return Qi(s,t,1-Math.exp(-e*n))}function Oh(s,t=1){return t-Math.abs(bo(s,t*2)-t)}function Uh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Bh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Gh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Vh(s,t){return s+Math.random()*(t-s)}function Hh(s){return s*(.5-Math.random())}function Wh(s){s!==void 0&&(Ta=s);let t=Ta+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xh(s){return s*Si}function qh(s){return s*Ys}function ro(s){return(s&s-1)===0&&s!==0}function jh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $h(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*c,l*f,l*u,o*h);break;case"YZY":s.set(l*u,o*c,l*f,o*h);break;case"ZXZ":s.set(l*f,l*u,o*c,o*h);break;case"XZX":s.set(o*c,l*m,l*d,o*h);break;case"YXY":s.set(l*d,o*c,l*m,o*h);break;case"ZYZ":s.set(l*m,l*d,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zi(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Le(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const oo={DEG2RAD:Si,RAD2DEG:Ys,generateUUID:ei,clamp:le,euclideanModulo:bo,mapLinear:kh,inverseLerp:Nh,lerp:Qi,damp:Fh,pingpong:Oh,smoothstep:Uh,smootherstep:Bh,randInt:Gh,randFloat:Vh,randFloatSpread:Hh,seededRandom:Wh,degToRad:Xh,radToDeg:qh,isPowerOfTwo:ro,ceilPowerOfTwo:jh,floorPowerOfTwo:Yl,setQuaternionFromProperEuler:$h,normalize:Le,denormalize:Zi};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ee{constructor(){Ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(t,e,n,i,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],f=n[7],u=n[2],d=n[5],m=n[8],p=i[0],g=i[3],M=i[6],_=i[1],x=i[4],y=i[7],T=i[2],C=i[5],P=i[8];return r[0]=a*p+o*_+l*T,r[3]=a*g+o*x+l*C,r[6]=a*M+o*y+l*P,r[1]=h*p+c*_+f*T,r[4]=h*g+c*x+f*C,r[7]=h*M+c*y+f*P,r[2]=u*p+d*_+m*T,r[5]=u*g+d*x+m*C,r[8]=u*M+d*y+m*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=c*a-o*h,u=o*l-c*r,d=h*r-a*l,m=e*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/m;return t[0]=f*p,t[1]=(i*h-c*n)*p,t[2]=(o*n-i*a)*p,t[3]=u*p,t[4]=(c*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=d*p,t[7]=(n*l-h*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vr.makeScale(t,e)),this}rotate(t){return this.premultiply(vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(vr.makeTranslation(t,e)),this}makeTranslation(t,e){return this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vr=new Ee;function Jl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function us(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}class Kn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],f=n[i+3];const u=r[a+0],d=r[a+1],m=r[a+2],p=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=p;return}if(f!==p||l!==u||h!==d||c!==m){let g=1-o;const M=l*u+h*d+c*m+f*p,_=M>=0?1:-1,x=1-M*M;if(x>Number.EPSILON){const T=Math.sqrt(x),C=Math.atan2(T,M*_);g=Math.sin(g*C)/T,o=Math.sin(o*C)/T}const y=o*_;if(l=l*g+u*y,h=h*g+d*y,c=c*g+m*y,f=f*g+p*y,g===1-o){const T=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=T,h*=T,c*=T,f*=T}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+c*f+l*d-h*u,t[e+1]=l*m+c*u+h*f-o*d,t[e+2]=h*m+c*d+o*u-l*f,t[e+3]=c*m-o*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"YXZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"ZXY":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"ZYX":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"YZX":this._x=u*c*f+h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f-u*d*m;break;case"XZY":this._x=u*c*f-h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),f=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ea.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ea.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=l*e+a*i-o*n,c=l*n+o*e-r*i,f=l*i+r*n-a*e,u=-r*e-a*n-o*i;return this.x=h*l+u*-r+c*-o-f*-a,this.y=c*l+u*-a+f*-r-h*-o,this.z=f*l+u*-o+h*-a-c*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _r.copy(this).projectOnVector(t),this.sub(_r)}reflect(t){return this.sub(_r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _r=new B,Ea=new Kn;function wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Mr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Zh=new Ee().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),Yh=new Ee().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Rn=new B;function Jh(s){return s.convertSRGBToLinear(),Rn.set(s.r,s.g,s.b).applyMatrix3(Yh),s.setRGB(Rn.x,Rn.y,Rn.z)}function Kh(s){return Rn.set(s.r,s.g,s.b).applyMatrix3(Zh),s.setRGB(Rn.x,Rn.y,Rn.z).convertLinearToSRGB()}const Qh={[hs]:s=>s,[nn]:s=>s.convertSRGBToLinear(),[Zl]:Jh},tu={[hs]:s=>s,[nn]:s=>s.convertLinearToSRGB(),[Zl]:Kh},we={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(s){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!s},get workingColorSpace(){return hs},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Qh[t],i=tu[e];if(n===void 0||i===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)}};let ri;class Kl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ri===void 0&&(ri=us("canvas")),ri.width=t.width,ri.height=t.height;const n=ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=us("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}class Ql{constructor(t=null){this.isSource=!0,this.uuid=ei(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(yr(i[a].image)):r.push(yr(i[a]))}else r=yr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function yr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Kl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eu=0;class Me extends ti{constructor(t=Me.DEFAULT_IMAGE,e=Me.DEFAULT_MAPPING,n=Ye,i=Ye,r=He,a=ls,o=Je,l=Yn,h=Me.DEFAULT_ANISOTROPY,c=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=ei(),this.name="",this.source=new Ql(t),this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Xl;Me.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,i=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],m=l[9],p=l[2],g=l[6],M=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-p)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+p)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(h+1)/2,y=(d+1)/2,T=(M+1)/2,C=(c+u)/4,P=(f+p)/4,v=(m+g)/4;return x>y&&x>T?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=C/n,r=P/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=C/i,r=v/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=P/r,i=v/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(f-p)*(f-p)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-p)/_,this.z=(u-c)/_,this.w=Math.acos((h+d+M-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xe extends ti{constructor(t=1,e=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const i={width:t,height:e,depth:1};this.texture=new Me(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:He,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ql(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class So extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jx extends Xe{constructor(t=1,e=1,n=1){super(t,e),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new So(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class nu extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,h=t.length;l<h;l+=3){const c=t[l],f=t[l+1],u=t[l+2];c<e&&(e=c),f<n&&(n=f),u<i&&(i=u),c>r&&(r=c),f>a&&(a=f),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromBufferAttribute(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,h=t.count;l<h;l++){const c=t.getX(l),f=t.getY(l),u=t.getZ(l);c<e&&(e=c),f<n&&(n=f),u<i&&(i=u),c>r&&(r=c),f>a&&(a=f),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0)if(e&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let a=0,o=r.count;a<o;a++)Fn.fromBufferAttribute(r,a).applyMatrix4(t.matrixWorld),this.expandByPoint(Fn)}else n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox),br.applyMatrix4(t.matrixWorld),this.union(br);const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),vs.subVectors(this.max,zi),oi.subVectors(t.a,zi),ai.subVectors(t.b,zi),li.subVectors(t.c,zi),Tn.subVectors(ai,oi),En.subVectors(li,ai),On.subVectors(oi,li);let e=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-On.z,On.y,Tn.z,0,-Tn.x,En.z,0,-En.x,On.z,0,-On.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-On.y,On.x,0];return!Sr(e,oi,ai,li,vs)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,oi,ai,li,vs))?!1:(_s.crossVectors(Tn,En),e=[_s.x,_s.y,_s.z],Sr(e,oi,ai,li,vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hn=[new B,new B,new B,new B,new B,new B,new B,new B],Fn=new B,br=new Ri,oi=new B,ai=new B,li=new B,Tn=new B,En=new B,On=new B,zi=new B,vs=new B,_s=new B,Un=new B;function Sr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Un.fromArray(s,r);const o=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),l=t.dot(Un),h=e.dot(Un),c=n.dot(Un);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const iu=new Ri,ki=new B,wr=new B;class nr{constructor(t=new B,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):iu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ki.subVectors(t,this.center);const e=ki.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ki,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ki.copy(t.center).add(wr)),this.expandByPoint(ki.copy(t.center).sub(wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new B,Tr=new B,Ms=new B,An=new B,Er=new B,ys=new B,Ar=new B;class wo{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Tr.copy(t).add(e).multiplyScalar(.5),Ms.copy(e).sub(t).normalize(),An.copy(this.origin).sub(Tr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ms),o=An.dot(this.direction),l=-An.dot(Ms),h=An.lengthSq(),c=Math.abs(1-a*a);let f,u,d,m;if(c>0)if(f=a*l-o,u=a*o-l,m=r*c,f>=0)if(u>=-m)if(u<=m){const p=1/c;f*=p,u*=p,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+h}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Tr).addScaledVector(Ms,u),d}intersectSphere(t,e){un.subVectors(t.center,this.origin);const n=un.dot(this.direction),i=un.dot(un)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,i=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,i=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,i,r){Er.subVectors(e,t),ys.subVectors(n,t),Ar.crossVectors(Er,ys);let a=this.direction.dot(Ar),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,t);const l=o*this.direction.dot(ys.crossVectors(An,ys));if(l<0)return null;const h=o*this.direction.dot(Er.cross(An));if(h<0||l+h>a)return null;const c=-o*An.dot(Ar);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(t,e,n,i,r,a,o,l,h,c,f,u,d,m,p,g){const M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=i,M[1]=r,M[5]=a,M[9]=o,M[13]=l,M[2]=h,M[6]=c,M[10]=f,M[14]=u,M[3]=d,M[7]=m,M[11]=p,M[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*c,d=a*f,m=o*c,p=o*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+m*h,e[5]=u-p*h,e[9]=-o*l,e[2]=p-u*h,e[6]=m+d*h,e[10]=a*l}else if(t.order==="YXZ"){const u=l*c,d=l*f,m=h*c,p=h*f;e[0]=u+p*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*f,e[5]=a*c,e[9]=-o,e[2]=d*o-m,e[6]=p+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*c,d=l*f,m=h*c,p=h*f;e[0]=u-p*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*c,e[9]=p-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*c,d=a*f,m=o*c,p=o*f;e[0]=l*c,e[4]=m*h-d,e[8]=u*h+p,e[1]=l*f,e[5]=p*h+u,e[9]=d*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*h,m=o*l,p=o*h;e[0]=l*c,e[4]=p-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*f+m,e[10]=u-p*f}else if(t.order==="XZY"){const u=a*l,d=a*h,m=o*l,p=o*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+p,e[5]=a*c,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*c,e[10]=p*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(su,t,ru)}lookAt(t,e,n){const i=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Cn.crossVectors(n,ke),Cn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Cn.crossVectors(n,ke)),Cn.normalize(),bs.crossVectors(ke,Cn),i[0]=Cn.x,i[4]=bs.x,i[8]=ke.x,i[1]=Cn.y,i[5]=bs.y,i[9]=ke.y,i[2]=Cn.z,i[6]=bs.z,i[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],f=n[5],u=n[9],d=n[13],m=n[2],p=n[6],g=n[10],M=n[14],_=n[3],x=n[7],y=n[11],T=n[15],C=i[0],P=i[4],v=i[8],w=i[12],S=i[1],R=i[5],A=i[9],E=i[13],L=i[2],k=i[6],b=i[10],V=i[14],G=i[3],W=i[7],Y=i[11],D=i[15];return r[0]=a*C+o*S+l*L+h*G,r[4]=a*P+o*R+l*k+h*W,r[8]=a*v+o*A+l*b+h*Y,r[12]=a*w+o*E+l*V+h*D,r[1]=c*C+f*S+u*L+d*G,r[5]=c*P+f*R+u*k+d*W,r[9]=c*v+f*A+u*b+d*Y,r[13]=c*w+f*E+u*V+d*D,r[2]=m*C+p*S+g*L+M*G,r[6]=m*P+p*R+g*k+M*W,r[10]=m*v+p*A+g*b+M*Y,r[14]=m*w+p*E+g*V+M*D,r[3]=_*C+x*S+y*L+T*G,r[7]=_*P+x*R+y*k+T*W,r[11]=_*v+x*A+y*b+T*Y,r[15]=_*w+x*E+y*V+T*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],m=t[3],p=t[7],g=t[11],M=t[15];return m*(+r*l*f-i*h*f-r*o*u+n*h*u+i*o*d-n*l*d)+p*(+e*l*d-e*h*u+r*a*u-i*a*d+i*h*c-r*l*c)+g*(+e*h*f-e*o*d-r*a*f+n*a*d+r*o*c-n*h*c)+M*(-i*o*c-e*l*f+e*o*u+i*a*f-n*a*u+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],m=t[12],p=t[13],g=t[14],M=t[15],_=f*g*h-p*u*h+p*l*d-o*g*d-f*l*M+o*u*M,x=m*u*h-c*g*h-m*l*d+a*g*d+c*l*M-a*u*M,y=c*p*h-m*f*h+m*o*d-a*p*d-c*o*M+a*f*M,T=m*f*l-c*p*l-m*o*u+a*p*u+c*o*g-a*f*g,C=e*_+n*x+i*y+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return t[0]=_*P,t[1]=(p*u*r-f*g*r-p*i*d+n*g*d+f*i*M-n*u*M)*P,t[2]=(o*g*r-p*l*r+p*i*h-n*g*h-o*i*M+n*l*M)*P,t[3]=(f*l*r-o*u*r-f*i*h+n*u*h+o*i*d-n*l*d)*P,t[4]=x*P,t[5]=(c*g*r-m*u*r+m*i*d-e*g*d-c*i*M+e*u*M)*P,t[6]=(m*l*r-a*g*r-m*i*h+e*g*h+a*i*M-e*l*M)*P,t[7]=(a*u*r-c*l*r+c*i*h-e*u*h-a*i*d+e*l*d)*P,t[8]=y*P,t[9]=(m*f*r-c*p*r-m*n*d+e*p*d+c*n*M-e*f*M)*P,t[10]=(a*p*r-m*o*r+m*n*h-e*p*h-a*n*M+e*o*M)*P,t[11]=(c*o*r-a*f*r-c*n*h+e*f*h+a*n*d-e*o*d)*P,t[12]=T*P,t[13]=(c*p*i-m*f*i+m*n*u-e*p*u-c*n*g+e*f*g)*P,t[14]=(m*o*i-a*p*i-m*n*l+e*p*l+a*n*g-e*o*g)*P,t[15]=(a*f*i-c*o*i+c*n*l-e*f*l-a*n*u+e*o*u)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,f=o+o,u=r*h,d=r*c,m=r*f,p=a*c,g=a*f,M=o*f,_=l*h,x=l*c,y=l*f,T=n.x,C=n.y,P=n.z;return i[0]=(1-(p+M))*T,i[1]=(d+y)*T,i[2]=(m-x)*T,i[3]=0,i[4]=(d-y)*C,i[5]=(1-(u+M))*C,i[6]=(g+_)*C,i[7]=0,i[8]=(m+x)*P,i[9]=(g-_)*P,i[10]=(1-(u+p))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ci.set(i[0],i[1],i[2]).length();const a=ci.set(i[4],i[5],i[6]).length(),o=ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],qe.copy(this);const h=1/r,c=1/a,f=1/o;return qe.elements[0]*=h,qe.elements[1]*=h,qe.elements[2]*=h,qe.elements[4]*=c,qe.elements[5]*=c,qe.elements[6]*=c,qe.elements[8]*=f,qe.elements[9]*=f,qe.elements[10]*=f,e.setFromRotationMatrix(qe),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a){const o=this.elements,l=2*r/(e-t),h=2*r/(n-i),c=(e+t)/(e-t),f=(n+i)/(n-i),u=-(a+r)/(a-r),d=-2*a*r/(a-r);return o[0]=l,o[4]=0,o[8]=c,o[12]=0,o[1]=0,o[5]=h,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=d,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,a){const o=this.elements,l=1/(e-t),h=1/(n-i),c=1/(a-r),f=(e+t)*l,u=(n+i)*h,d=(a+r)*c;return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*h,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=-2*c,o[14]=-d,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ci=new B,qe=new Kt,su=new B(0,0,0),ru=new B(1,1,1),Cn=new B,bs=new B,ke=new B,Aa=new Kt,Ca=new Kn;class ir{constructor(t=0,e=0,n=0,i=ir.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ir.DEFAULT_ORDER="XYZ";class To{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ou=0;const La=new B,hi=new Kn,fn=new Kt,Ss=new B,Ni=new B,au=new B,lu=new Kn,Pa=new B(1,0,0),Ra=new B(0,1,0),Da=new B(0,0,1),cu={type:"added"},Ia={type:"removed"};class ge extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new B,e=new ir,n=new Kn,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ee}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(Pa,t)}rotateY(t){return this.rotateOnAxis(Ra,t)}rotateZ(t){return this.rotateOnAxis(Da,t)}translateOnAxis(t,e){return La.copy(t).applyQuaternion(this.quaternion),this.position.add(La.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pa,t)}translateY(t){return this.translateOnAxis(Ra,t)}translateZ(t){return this.translateOnAxis(Da,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ss.copy(t):Ss.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Ni,Ss,this.up):fn.lookAt(Ss,Ni,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),hi.setFromRotationMatrix(fn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(cu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ia)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(Ia)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectsByProperty(t,e);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,t,au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++){const o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ge.DEFAULT_UP=new B(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const je=new B,dn=new B,Cr=new B,pn=new B,ui=new B,fi=new B,za=new B,Lr=new B,Pr=new B,Rr=new B;class on{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),je.subVectors(t,e),i.cross(je);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){je.subVectors(i,e),dn.subVectors(n,e),Cr.subVectors(t,e);const a=je.dot(je),o=je.dot(dn),l=je.dot(Cr),h=dn.dot(dn),c=dn.dot(Cr),f=a*h-o*o;if(f===0)return r.set(-2,-1,-1);const u=1/f,d=(h*l-o*c)*u,m=(a*c-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,pn),pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getUV(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,pn),l.set(0,0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l}static isFrontFacing(t,e,n,i){return je.subVectors(n,e),dn.subVectors(t,e),je.cross(dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),je.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return on.getUV(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ui.subVectors(i,n),fi.subVectors(r,n),Lr.subVectors(t,n);const l=ui.dot(Lr),h=fi.dot(Lr);if(l<=0&&h<=0)return e.copy(n);Pr.subVectors(t,i);const c=ui.dot(Pr),f=fi.dot(Pr);if(c>=0&&f<=c)return e.copy(i);const u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(ui,a);Rr.subVectors(t,r);const d=ui.dot(Rr),m=fi.dot(Rr);if(m>=0&&d<=m)return e.copy(r);const p=d*h-l*m;if(p<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(fi,o);const g=c*m-d*f;if(g<=0&&f-c>=0&&d-m>=0)return za.subVectors(r,i),o=(f-c)/(f-c+(d-m)),e.copy(i).addScaledVector(za,o);const M=1/(g+p+u);return a=p*M,o=u*M,e.copy(n).addScaledVector(ui,a).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let hu=0;class ni extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=bi,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Bl,this.blendDst=Gl,this.blendEquation=vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}const i=this[e];if(i===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$e={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Dr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,e===void 0&&n===void 0?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=bo(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Dr(a,r,t+1/3),this.g=Dr(a,r,t),this.b=Dr(a,r,t-1/3)}return we.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,we.toWorkingColorSpace(this,e),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,we.toWorkingColorSpace(this,e),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const l=parseFloat(r[1])/360,h=parseFloat(r[2])/100,c=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,h,c,e)}break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,we.toWorkingColorSpace(this,e),this;if(a===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,we.toWorkingColorSpace(this,e),this;console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return we.fromWorkingColorSpace(ve.copy(this),t),le(ve.r*255,0,255)<<16^le(ve.g*255,0,255)<<8^le(ve.b*255,0,255)<<0}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(ve.copy(this),e);const n=ve.r,i=ve.g,r=ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=nn){we.fromWorkingColorSpace(ve.copy(this),t);const e=ve.r,n=ve.g,i=ve.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${e*255|0},${n*255|0},${i*255|0})`}offsetHSL(t,e,n){return this.getHSL($e),$e.h+=t,$e.s+=e,$e.l+=n,this.setHSL($e.h,$e.s,$e.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($e),t.getHSL(ws);const n=Qi($e.h,ws.h,e),i=Qi($e.s,ws.s,e),r=Qi($e.l,ws.l,e);return this.setHSL(n,i,r),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ve=new Ht;Ht.NAMES=tc;class gs extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const oe=new B,Ts=new pt;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sa,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ts.fromBufferAttribute(this,e),Ts.applyMatrix3(t),this.setXY(e,Ts.x,Ts.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class ec extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nc extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let uu=0;const Ge=new Kt,Ir=new ge,di=new B,Ne=new Ri,Fi=new Ri,pe=new B;class ye extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jl(t)?nc:ec)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return Ir.lookAt(t),Ir.updateMatrix(),this.applyMatrix4(Ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ne.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Fi.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(Ne.min,Fi.min),Ne.expandByPoint(pe),pe.addVectors(Ne.max,Fi.max),Ne.expandByPoint(pe)):(Ne.expandByPoint(Fi.min),Ne.expandByPoint(Fi.max))}Ne.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)pe.fromBufferAttribute(o,h),l&&(di.fromBufferAttribute(t,h),pe.add(di)),i=Math.max(i,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,h=[],c=[];for(let S=0;S<o;S++)h[S]=new B,c[S]=new B;const f=new B,u=new B,d=new B,m=new pt,p=new pt,g=new pt,M=new B,_=new B;function x(S,R,A){f.fromArray(i,S*3),u.fromArray(i,R*3),d.fromArray(i,A*3),m.fromArray(a,S*2),p.fromArray(a,R*2),g.fromArray(a,A*2),u.sub(f),d.sub(f),p.sub(m),g.sub(m);const E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(E),_.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(E),h[S].add(M),h[R].add(M),h[A].add(M),c[S].add(_),c[R].add(_),c[A].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let S=0,R=y.length;S<R;++S){const A=y[S],E=A.start,L=A.count;for(let k=E,b=E+L;k<b;k+=3)x(n[k+0],n[k+1],n[k+2])}const T=new B,C=new B,P=new B,v=new B;function w(S){P.fromArray(r,S*3),v.copy(P);const R=h[S];T.copy(R),T.sub(P.multiplyScalar(P.dot(R))).normalize(),C.crossVectors(v,R);const E=C.dot(c[S])<0?-1:1;l[S*4]=T.x,l[S*4+1]=T.y,l[S*4+2]=T.z,l[S*4+3]=E}for(let S=0,R=y.length;S<R;++S){const A=y[S],E=A.start,L=A.count;for(let k=E,b=E+L;k<b;k+=3)w(n[k+0]),w(n[k+1]),w(n[k+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new B,r=new B,a=new B,o=new B,l=new B,h=new B,c=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),p=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,g),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,f=o.normalized,u=new h.constructor(l.length*c);let d=0,m=0;for(let p=0,g=l.length;p<g;p++){o.isInterleavedBufferAttribute?d=l[p]*o.data.stride+o.offset:d=l[p]*c;for(let M=0;M<c;M++)u[m++]=h[d++]}return new Ae(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){const u=h[c],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){const d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ka=new Kt,en=new wo,Es=new nr,Na=new B,Oi=new B,Ui=new B,Bi=new B,zr=new B,As=new B,Cs=new pt,Ls=new pt,Ps=new pt,kr=new B,Rs=new B;class Jt extends ge{constructor(t=new ye,e=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){As.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],f=r[l];c!==0&&(zr.fromBufferAttribute(f,t),a?As.addScaledVector(zr,c):As.addScaledVector(zr.sub(e),c))}e.add(As)}return this.isSkinnedMesh&&this.boneTransform(t,e),e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),en.copy(t.ray).recast(t.near),Es.containsPoint(en.origin)===!1&&(en.intersectSphere(Es,Na)===null||en.origin.distanceToSquared(Na)>(t.far-t.near)**2))||(ka.copy(r).invert(),en.copy(t.ray).applyMatrix4(ka),n.boundingBox!==null&&en.intersectsBox(n.boundingBox)===!1))return;let a;const o=n.index,l=n.attributes.position,h=n.attributes.uv,c=n.attributes.uv2,f=n.groups,u=n.drawRange;if(o!==null)if(Array.isArray(i))for(let d=0,m=f.length;d<m;d++){const p=f[d],g=i[p.materialIndex],M=Math.max(p.start,u.start),_=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,y=_;x<y;x+=3){const T=o.getX(x),C=o.getX(x+1),P=o.getX(x+2);a=Ds(this,g,t,en,h,c,T,C,P),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let p=d,g=m;p<g;p+=3){const M=o.getX(p),_=o.getX(p+1),x=o.getX(p+2);a=Ds(this,i,t,en,h,c,M,_,x),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(i))for(let d=0,m=f.length;d<m;d++){const p=f[d],g=i[p.materialIndex],M=Math.max(p.start,u.start),_=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,y=_;x<y;x+=3){const T=x,C=x+1,P=x+2;a=Ds(this,g,t,en,h,c,T,C,P),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const d=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let p=d,g=m;p<g;p+=3){const M=p,_=p+1,x=p+2;a=Ds(this,i,t,en,h,c,M,_,x),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}}}function fu(s,t,e,n,i,r,a,o){let l;if(t.side===Re?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===wn,o),l===null)return null;Rs.copy(o),Rs.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Rs);return h<e.near||h>e.far?null:{distance:h,point:Rs.clone(),object:s}}function Ds(s,t,e,n,i,r,a,o,l){s.getVertexPosition(a,Oi),s.getVertexPosition(o,Ui),s.getVertexPosition(l,Bi);const h=fu(s,t,e,n,Oi,Ui,Bi,kr);if(h){i&&(Cs.fromBufferAttribute(i,a),Ls.fromBufferAttribute(i,o),Ps.fromBufferAttribute(i,l),h.uv=on.getUV(kr,Oi,Ui,Bi,Cs,Ls,Ps,new pt)),r&&(Cs.fromBufferAttribute(r,a),Ls.fromBufferAttribute(r,o),Ps.fromBufferAttribute(r,l),h.uv2=on.getUV(kr,Oi,Ui,Bi,Cs,Ls,Ps,new pt));const c={a,b:o,c:l,normal:new B,materialIndex:0};on.getNormal(Oi,Ui,Bi,c.normal),h.face=c}return h}class Ke extends ye{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(f,2));function m(p,g,M,_,x,y,T,C,P,v,w){const S=y/P,R=T/v,A=y/2,E=T/2,L=C/2,k=P+1,b=v+1;let V=0,G=0;const W=new B;for(let Y=0;Y<b;Y++){const D=Y*R-E;for(let U=0;U<k;U++){const q=U*S-A;W[p]=q*_,W[g]=D*x,W[M]=L,h.push(W.x,W.y,W.z),W[p]=0,W[g]=0,W[M]=C>0?1:-1,c.push(W.x,W.y,W.z),f.push(U/P),f.push(1-Y/v),V+=1}}for(let Y=0;Y<v;Y++)for(let D=0;D<P;D++){const U=u+D+k*Y,q=u+D+k*(Y+1),z=u+(D+1)+k*(Y+1),O=u+(D+1)+k*Y;l.push(U,q,O),l.push(q,z,O),G+=6}o.addGroup(d,G,w),d+=G,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Li(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Te(s){const t={};for(let e=0;e<s.length;e++){const n=Li(s[e]);for(const i in n)t[i]=n[i]}return t}function du(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ic(s){return s.getRenderTarget()===null&&s.outputEncoding===Zt?nn:hs}const Yi={clone:Li,merge:Te};var pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pu,this.fragmentShader=mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class sc extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Oe extends sc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Si*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Si*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Si*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class gu extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Oe(pi,mi,t,e);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new Oe(pi,mi,t,e);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const a=new Oe(pi,mi,t,e);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(0,1,0),this.add(a);const o=new Oe(pi,mi,t,e);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(0,-1,0),this.add(o);const l=new Oe(pi,mi,t,e);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const h=new Oe(pi,mi,t,e);h.layers=this.layers,h.up.set(0,1,0),h.lookAt(0,0,-1),this.add(h)}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,a,o,l,h]=this.children,c=t.getRenderTarget(),f=t.toneMapping,u=t.xr.enabled;t.toneMapping=bn,t.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,i),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,a),t.setRenderTarget(n,3),t.render(e,o),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=d,t.setRenderTarget(n,5),t.render(e,h),t.setRenderTarget(c),t.toneMapping=f,t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}}class rc extends Me{constructor(t,e,n,i,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xu extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new rc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ke(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:_e});r.uniforms.tEquirect.value=e;const a=new Jt(i,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=He),new gu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Nr=new B,vu=new B,_u=new Ee;class Ln{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Nr.subVectors(n,e).cross(vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Nr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_u.getNormalMatrix(t),i=this.coplanarPoint(Nr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new nr,Is=new B;class Eo{constructor(t=new Ln,e=new Ln,n=new Ln,i=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,i=n[0],r=n[1],a=n[2],o=n[3],l=n[4],h=n[5],c=n[6],f=n[7],u=n[8],d=n[9],m=n[10],p=n[11],g=n[12],M=n[13],_=n[14],x=n[15];return e[0].setComponents(o-i,f-l,p-u,x-g).normalize(),e[1].setComponents(o+i,f+l,p+u,x+g).normalize(),e[2].setComponents(o+r,f+h,p+d,x+M).normalize(),e[3].setComponents(o-r,f-h,p-d,x-M).normalize(),e[4].setComponents(o-a,f-c,p-m,x-_).normalize(),e[5].setComponents(o+a,f+c,p+m,x+_).normalize(),this}intersectsObject(t){const e=t.geometry;return e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Is.x=i.normal.x>0?t.max.x:t.min.x,Is.y=i.normal.y>0?t.max.y:t.min.y,Is.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Is)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function oc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mu(s,t){const e=t.isWebGL2,n=new WeakMap;function i(h,c){const f=h.array,u=h.usage,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,f,u),h.onUploadCallback();let m;if(f instanceof Float32Array)m=5126;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)m=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else m=5123;else if(f instanceof Int16Array)m=5122;else if(f instanceof Uint32Array)m=5125;else if(f instanceof Int32Array)m=5124;else if(f instanceof Int8Array)m=5120;else if(f instanceof Uint8Array)m=5121;else if(f instanceof Uint8ClampedArray)m=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version}}function r(h,c,f){const u=c.array,d=c.updateRange;s.bindBuffer(f,h),d.count===-1?s.bufferSubData(f,0,u):(e?s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);const c=n.get(h);c&&(s.deleteBuffer(c.buffer),n.delete(h))}function l(h,c){if(h.isGLBufferAttribute){const u=n.get(h);(!u||u.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const f=n.get(h);f===void 0?n.set(h,i(h,c)):f.version<h.version&&(r(f.buffer,h,c),f.version=h.version)}return{get:a,remove:o,update:l}}class sr extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,f=t/o,u=e/l,d=[],m=[],p=[],g=[];for(let M=0;M<c;M++){const _=M*u-a;for(let x=0;x<h;x++){const y=x*f-r;m.push(y,-_,0),p.push(0,0,1),g.push(x/o),g.push(1-M/l)}}for(let M=0;M<l;M++)for(let _=0;_<o;_++){const x=_+h*M,y=_+h*(M+1),T=_+1+h*(M+1),C=_+1+h*M;d.push(x,y,C),d.push(y,T,C)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.width,t.height,t.widthSegments,t.heightSegments)}}var yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Su=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Au="vec3 transformed = vec3( position );",Cu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lu=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,Pu=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,Ru=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Bu=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,Gu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,Vu=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",$u=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Yu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf=`#ifdef USE_GRADIENTMAP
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
}`,of=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,uf=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,df=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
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
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,xf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,vf=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,yf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Af=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Df=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,If=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,Nf=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,td=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ed=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,id=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,od=`#ifdef USE_SKINNING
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
#endif`,ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ld=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ud=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,fd=`#ifdef USE_TRANSMISSION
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
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, vec2 fullSize, float lod ) {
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
		
		vec2 lodFudge = pow( 1.95, lod ) / fullSize;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec2 fullSize = vec2( textureSize( sampler, 0 ) );
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), fullSize, floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), fullSize, ceil( lod ) );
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
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,dd=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,pd=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,md=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,gd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,xd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,vd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,_d=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Md=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yd=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Td=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Ed=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Ad=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Cd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Ld=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Dd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Id=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zd=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,kd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Fd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Od=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Ud=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Hd=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Xd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,jd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$d=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,Zd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yd=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,Jd=`uniform vec3 color;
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
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Kd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Qd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Ot={alphamap_fragment:yu,alphamap_pars_fragment:bu,alphatest_fragment:Su,alphatest_pars_fragment:wu,aomap_fragment:Tu,aomap_pars_fragment:Eu,begin_vertex:Au,beginnormal_vertex:Cu,bsdfs:Lu,iridescence_fragment:Pu,bumpmap_pars_fragment:Ru,clipping_planes_fragment:Du,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:zu,clipping_planes_vertex:ku,color_fragment:Nu,color_pars_fragment:Fu,color_pars_vertex:Ou,color_vertex:Uu,common:Bu,cube_uv_reflection_fragment:Gu,defaultnormal_vertex:Vu,displacementmap_pars_vertex:Hu,displacementmap_vertex:Wu,emissivemap_fragment:Xu,emissivemap_pars_fragment:qu,encodings_fragment:ju,encodings_pars_fragment:$u,envmap_fragment:Zu,envmap_common_pars_fragment:Yu,envmap_pars_fragment:Ju,envmap_pars_vertex:Ku,envmap_physical_pars_fragment:uf,envmap_vertex:Qu,fog_vertex:tf,fog_pars_vertex:ef,fog_fragment:nf,fog_pars_fragment:sf,gradientmap_pars_fragment:rf,lightmap_fragment:of,lightmap_pars_fragment:af,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:hf,lights_toon_fragment:ff,lights_toon_pars_fragment:df,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:xf,lights_fragment_begin:vf,lights_fragment_maps:_f,lights_fragment_end:Mf,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:wf,map_fragment:Tf,map_pars_fragment:Ef,map_particle_fragment:Af,map_particle_pars_fragment:Cf,metalnessmap_fragment:Lf,metalnessmap_pars_fragment:Pf,morphcolor_vertex:Rf,morphnormal_vertex:Df,morphtarget_pars_vertex:If,morphtarget_vertex:zf,normal_fragment_begin:kf,normal_fragment_maps:Nf,normal_pars_fragment:Ff,normal_pars_vertex:Of,normal_vertex:Uf,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Wf,output_fragment:Xf,packing:qf,premultiplied_alpha_fragment:jf,project_vertex:$f,dithering_fragment:Zf,dithering_pars_fragment:Yf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Kf,shadowmap_pars_fragment:Qf,shadowmap_pars_vertex:td,shadowmap_vertex:ed,shadowmask_pars_fragment:nd,skinbase_vertex:id,skinning_pars_vertex:sd,skinning_vertex:rd,skinnormal_vertex:od,specularmap_fragment:ad,specularmap_pars_fragment:ld,tonemapping_fragment:cd,tonemapping_pars_fragment:hd,transmission_fragment:ud,transmission_pars_fragment:fd,uv_pars_fragment:dd,uv_pars_vertex:pd,uv_vertex:md,uv2_pars_fragment:gd,uv2_pars_vertex:xd,uv2_vertex:vd,worldpos_vertex:_d,background_vert:Md,background_frag:yd,backgroundCube_vert:bd,backgroundCube_frag:Sd,cube_vert:wd,cube_frag:Td,depth_vert:Ed,depth_frag:Ad,distanceRGBA_vert:Cd,distanceRGBA_frag:Ld,equirect_vert:Pd,equirect_frag:Rd,linedashed_vert:Dd,linedashed_frag:Id,meshbasic_vert:zd,meshbasic_frag:kd,meshlambert_vert:Nd,meshlambert_frag:Fd,meshmatcap_vert:Od,meshmatcap_frag:Ud,meshnormal_vert:Bd,meshnormal_frag:Gd,meshphong_vert:Vd,meshphong_frag:Hd,meshphysical_vert:Wd,meshphysical_frag:Xd,meshtoon_vert:qd,meshtoon_frag:jd,points_vert:$d,points_frag:Zd,shadow_vert:Yd,shadow_frag:Jd,sprite_vert:Kd,sprite_frag:Qd},bt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Ee},uv2Transform:{value:new Ee},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ee}}},rn={basic:{uniforms:Te([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Te([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Te([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Te([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Te([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Te([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Te([bt.points,bt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Te([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Te([bt.common,bt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Te([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Te([bt.sprite,bt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Te([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Te([bt.lights,bt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};rn.physical={uniforms:Te([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new pt(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const zs={r:0,b:0,g:0};function tp(s,t,e,n,i,r,a){const o=new Ht(0);let l=r===!0?0:1,h,c,f=null,u=0,d=null;function m(g,M){let _=!1,x=M.isScene===!0?M.background:null;x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x));const y=s.xr,T=y.getSession&&y.getSession();T&&T.environmentBlendMode==="additive"&&(x=null),x===null?p(o,l):x&&x.isColor&&(p(x,1),_=!0),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===er)?(c===void 0&&(c=new Jt(new Ke(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Li(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,P,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=x.encoding!==Zt,(f!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new Jt(new sr(2,2),new We({name:"BackgroundMaterial",uniforms:Li(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=x.encoding!==Zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function p(g,M){g.getRGB(zs,ic(s)),n.buffers.color.setClear(zs.r,zs.g,zs.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(o,l)},render:m}}function ep(s,t,e,n){const i=s.getParameter(34921),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null);let h=l,c=!1;function f(L,k,b,V,G){let W=!1;if(a){const Y=p(V,b,k);h!==Y&&(h=Y,d(h.object)),W=M(L,V,b,G),W&&_(L,V,b,G)}else{const Y=k.wireframe===!0;(h.geometry!==V.id||h.program!==b.id||h.wireframe!==Y)&&(h.geometry=V.id,h.program=b.id,h.wireframe=Y,W=!0)}G!==null&&e.update(G,34963),(W||c)&&(c=!1,v(L,k,b,V),G!==null&&s.bindBuffer(34963,e.get(G).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function m(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function p(L,k,b){const V=b.wireframe===!0;let G=o[L.id];G===void 0&&(G={},o[L.id]=G);let W=G[k.id];W===void 0&&(W={},G[k.id]=W);let Y=W[V];return Y===void 0&&(Y=g(u()),W[V]=Y),Y}function g(L){const k=[],b=[],V=[];for(let G=0;G<i;G++)k[G]=0,b[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:b,attributeDivisors:V,object:L,attributes:{},index:null}}function M(L,k,b,V){const G=h.attributes,W=k.attributes;let Y=0;const D=b.getAttributes();for(const U in D)if(D[U].location>=0){const z=G[U];let O=W[U];if(O===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(O=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(O=L.instanceColor)),z===void 0||z.attribute!==O||O&&z.data!==O.data)return!0;Y++}return h.attributesNum!==Y||h.index!==V}function _(L,k,b,V){const G={},W=k.attributes;let Y=0;const D=b.getAttributes();for(const U in D)if(D[U].location>=0){let z=W[U];z===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(z=L.instanceColor));const O={};O.attribute=z,z&&z.data&&(O.data=z.data),G[U]=O,Y++}h.attributes=G,h.attributesNum=Y,h.index=V}function x(){const L=h.newAttributes;for(let k=0,b=L.length;k<b;k++)L[k]=0}function y(L){T(L,0)}function T(L,k){const b=h.newAttributes,V=h.enabledAttributes,G=h.attributeDivisors;b[L]=1,V[L]===0&&(s.enableVertexAttribArray(L),V[L]=1),G[L]!==k&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,k),G[L]=k)}function C(){const L=h.newAttributes,k=h.enabledAttributes;for(let b=0,V=k.length;b<V;b++)k[b]!==L[b]&&(s.disableVertexAttribArray(b),k[b]=0)}function P(L,k,b,V,G,W){n.isWebGL2===!0&&(b===5124||b===5125)?s.vertexAttribIPointer(L,k,b,G,W):s.vertexAttribPointer(L,k,b,V,G,W)}function v(L,k,b,V){if(n.isWebGL2===!1&&(L.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const G=V.attributes,W=b.getAttributes(),Y=k.defaultAttributeValues;for(const D in W){const U=W[D];if(U.location>=0){let q=G[D];if(q===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){const z=q.normalized,O=q.itemSize,X=e.get(q);if(X===void 0)continue;const K=X.buffer,Q=X.type,$=X.bytesPerElement;if(q.isInterleavedBufferAttribute){const Z=q.data,at=Z.stride,J=q.offset;if(Z.isInstancedInterleavedBuffer){for(let st=0;st<U.locationSize;st++)T(U.location+st,Z.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let st=0;st<U.locationSize;st++)y(U.location+st);s.bindBuffer(34962,K);for(let st=0;st<U.locationSize;st++)P(U.location+st,O/U.locationSize,Q,z,at*$,(J+O/U.locationSize*st)*$)}else{if(q.isInstancedBufferAttribute){for(let Z=0;Z<U.locationSize;Z++)T(U.location+Z,q.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Z=0;Z<U.locationSize;Z++)y(U.location+Z);s.bindBuffer(34962,K);for(let Z=0;Z<U.locationSize;Z++)P(U.location+Z,O/U.locationSize,Q,z,O*$,O/U.locationSize*Z*$)}}else if(Y!==void 0){const z=Y[D];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(U.location,z);break;case 3:s.vertexAttrib3fv(U.location,z);break;case 4:s.vertexAttrib4fv(U.location,z);break;default:s.vertexAttrib1fv(U.location,z)}}}}C()}function w(){A();for(const L in o){const k=o[L];for(const b in k){const V=k[b];for(const G in V)m(V[G].object),delete V[G];delete k[b]}delete o[L]}}function S(L){if(o[L.id]===void 0)return;const k=o[L.id];for(const b in k){const V=k[b];for(const G in V)m(V[G].object),delete V[G];delete k[b]}delete o[L.id]}function R(L){for(const k in o){const b=o[k];if(b[L.id]===void 0)continue;const V=b[L.id];for(const G in V)m(V[G].object),delete V[G];delete b[L.id]}}function A(){E(),c=!0,h!==l&&(h=l,d(h.object))}function E(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:y,disableUnusedAttributes:C}}function np(s,t,e,n){const i=n.isWebGL2;let r;function a(h){r=h}function o(h,c){s.drawArrays(r,h,c),e.update(c,r,1)}function l(h,c,f){if(f===0)return;let u,d;if(i)u=s,d="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[d](r,h,c,f),e.update(c,r,f)}this.setMode=a,this.render=o,this.renderInstances=l}function ip(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){if(P==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const h=a||t.has("WEBGL_draw_buffers"),c=e.logarithmicDepthBuffer===!0,f=s.getParameter(34930),u=s.getParameter(35660),d=s.getParameter(3379),m=s.getParameter(34076),p=s.getParameter(34921),g=s.getParameter(36347),M=s.getParameter(36348),_=s.getParameter(36349),x=u>0,y=a||t.has("OES_texture_float"),T=x&&y,C=a?s.getParameter(36183):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:f,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:T,maxSamples:C}}function sp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ln,o=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,p=f.clipIntersection,g=f.clipShadows,M=s.get(f);if(!i||m===null||m.length===0||r&&!g)r?c(null):h();else{const _=r?0:n,x=_*4;let y=M.clippingState||null;l.value=y,y=c(m,u,x,d);for(let T=0;T!==x;++T)y[T]=e[T];M.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,u,d,m){const p=f!==null?f.length:0;let g=null;if(p!==0){if(g=l.value,m!==!0||g===null){const M=d+p*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<M)&&(g=new Float32Array(M));for(let x=0,y=d;x!==p;++x,y+=4)a.copy(f[x]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function rp(s){let t=new WeakMap;function e(a,o){return o===eo?a.mapping=Ai:o===no&&(a.mapping=Ci),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const o=a.mapping;if(o===eo||o===no)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new xu(l.height/2);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ao extends sc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _i=4,Fa=[.125,.215,.35,.446,.526,.582],Hn=20,Fr=new Ao,Oa=new Ht;let Or=null;const Gn=(1+Math.sqrt(5))/2,xi=1/Gn,Ua=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Gn,xi),new B(0,Gn,-xi),new B(xi,0,Gn),new B(-xi,0,Gn),new B(Gn,xi,0),new B(-Gn,xi,0)];class ao{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Or=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Va(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Or),t.scissorTest=!1,ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Or=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:cs,format:Je,encoding:an,depthBuffer:!1},i=Ba(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ba(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=op(r)),this._blurMaterial=ap(r,t,e)}return i}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Fr)}_sceneToCubeUV(t,e,n,i){const o=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,u=c.toneMapping;c.getClearColor(Oa),c.toneMapping=bn,c.autoClear=!1;const d=new gs({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),m=new Jt(new Ke,d);let p=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,p=!0):(d.color.copy(Oa),p=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(o.up.set(0,l[M],0),o.lookAt(h[M],0,0)):_===1?(o.up.set(0,0,l[M]),o.lookAt(0,h[M],0)):(o.up.set(0,l[M],0),o.lookAt(0,0,h[M]));const x=this._cubeSize;ks(i,_*x,M>2?x:0,x,x),c.setRenderTarget(i),p&&c.render(m,o),c.render(t,o)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=u,c.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ai||t.mapping===Ci;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Va()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ga());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ks(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Fr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Ua[(i-1)%Ua.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,f=new Jt(this._lodPlanes[i],h),u=h.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hn-1),p=r/m,g=isFinite(r)?1+Math.floor(c*p):Hn;g>Hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hn}`);const M=[];let _=0;for(let P=0;P<Hn;++P){const v=P/p,w=Math.exp(-v*v/2);M.push(w),P===0?_+=w:P<g&&(_+=2*w)}for(let P=0;P<M.length;P++)M[P]=M[P]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=M,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-n;const y=this._sizeLods[i],T=3*y*(i>x-_i?i-x+_i:0),C=4*(this._cubeSize-y);ks(e,T,C,3*y,2*y),l.setRenderTarget(e),l.render(f,Fr)}}function op(s){const t=[],e=[],n=[];let i=s;const r=s-_i+1+Fa.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-_i?l=Fa[a-s+_i-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,m=6,p=3,g=2,M=1,_=new Float32Array(p*m*d),x=new Float32Array(g*m*d),y=new Float32Array(M*m*d);for(let C=0;C<d;C++){const P=C%3*2/3-1,v=C>2?0:-1,w=[P,v,0,P+2/3,v,0,P+2/3,v+1,0,P,v,0,P+2/3,v+1,0,P,v+1,0];_.set(w,p*m*C),x.set(u,g*m*C);const S=[C,C,C,C,C,C];y.set(S,M*m*C)}const T=new ye;T.setAttribute("position",new Ae(_,p)),T.setAttribute("uv",new Ae(x,g)),T.setAttribute("faceIndex",new Ae(y,M)),t.push(T),i>_i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ba(s,t,e){const n=new Xe(s,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ks(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ap(s,t,e){const n=new Float32Array(Hn),i=new B(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Co(),fragmentShader:`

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
		`,blending:_e,depthTest:!1,depthWrite:!1})}function Ga(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Co(),fragmentShader:`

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
		`,blending:_e,depthTest:!1,depthWrite:!1})}function Va(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_e,depthTest:!1,depthWrite:!1})}function Co(){return`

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
	`}function lp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===eo||l===no,c=l===Ai||l===Ci;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new ao(s)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{const f=o.image;if(h&&f&&f.height>0||c&&f&&i(f)){e===null&&(e=new ao(s));const u=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function i(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function cp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hp(s,t,e,n){const i={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const m in u)t.update(u[m],34962);const d=f.morphAttributes;for(const m in d){const p=d[m];for(let g=0,M=p.length;g<M;g++)t.update(p[g],34962)}}function h(f){const u=[],d=f.index,m=f.attributes.position;let p=0;if(d!==null){const _=d.array;p=d.version;for(let x=0,y=_.length;x<y;x+=3){const T=_[x+0],C=_[x+1],P=_[x+2];u.push(T,C,C,P,P,T)}}else{const _=m.array;p=m.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const T=x+0,C=x+1,P=x+2;u.push(T,C,C,P,P,T)}}const g=new(Jl(u)?nc:ec)(u,1);g.version=p;const M=r.get(f);M&&t.remove(M),r.set(f,g)}function c(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function up(s,t,e,n){const i=n.isWebGL2;let r;function a(u){r=u}let o,l;function h(u){o=u.type,l=u.bytesPerElement}function c(u,d){s.drawElements(r,d,o,u*l),e.update(d,r,1)}function f(u,d,m){if(m===0)return;let p,g;if(i)p=s,g="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,d,o,u*l,m),e.update(d,r,m)}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=f}function fp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case 4:e.triangles+=o*(r/3);break;case 1:e.lines+=o*(r/2);break;case 3:e.lines+=o*(r-1);break;case 2:e.lines+=o*r;break;case 0:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function dp(s,t){return s[0]-t[0]}function pp(s,t){return Math.abs(t[1])-Math.abs(s[1])}function mp(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,a=new te,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,f){const u=h.morphTargetInfluences;if(t.isWebGL2===!0){const d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=d!==void 0?d.length:0;let p=r.get(c);if(p===void 0||p.count!==m){let L=function(){A.dispose(),r.delete(c),c.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();const _=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,T=c.morphAttributes.position||[],C=c.morphAttributes.normal||[],P=c.morphAttributes.color||[];let v=0;_===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let w=c.attributes.position.count*v,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const R=new Float32Array(w*S*4*m),A=new So(R,w,S,m);A.type=Pn,A.needsUpdate=!0;const E=v*4;for(let k=0;k<m;k++){const b=T[k],V=C[k],G=P[k],W=w*S*4*k;for(let Y=0;Y<b.count;Y++){const D=Y*E;_===!0&&(a.fromBufferAttribute(b,Y),R[W+D+0]=a.x,R[W+D+1]=a.y,R[W+D+2]=a.z,R[W+D+3]=0),x===!0&&(a.fromBufferAttribute(V,Y),R[W+D+4]=a.x,R[W+D+5]=a.y,R[W+D+6]=a.z,R[W+D+7]=0),y===!0&&(a.fromBufferAttribute(G,Y),R[W+D+8]=a.x,R[W+D+9]=a.y,R[W+D+10]=a.z,R[W+D+11]=G.itemSize===4?a.w:1)}}p={count:m,texture:A,size:new pt(w,S)},r.set(c,p),c.addEventListener("dispose",L)}let g=0;for(let _=0;_<u.length;_++)g+=u[_];const M=c.morphTargetsRelative?1:1-g;f.getUniforms().setValue(s,"morphTargetBaseInfluence",M),f.getUniforms().setValue(s,"morphTargetInfluences",u),f.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),f.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}else{const d=u===void 0?0:u.length;let m=n[c.id];if(m===void 0||m.length!==d){m=[];for(let x=0;x<d;x++)m[x]=[x,0];n[c.id]=m}for(let x=0;x<d;x++){const y=m[x];y[0]=x,y[1]=u[x]}m.sort(pp);for(let x=0;x<8;x++)x<d&&m[x][1]?(o[x][0]=m[x][0],o[x][1]=m[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(dp);const p=c.morphAttributes.position,g=c.morphAttributes.normal;let M=0;for(let x=0;x<8;x++){const y=o[x],T=y[0],C=y[1];T!==Number.MAX_SAFE_INTEGER&&C?(p&&c.getAttribute("morphTarget"+x)!==p[T]&&c.setAttribute("morphTarget"+x,p[T]),g&&c.getAttribute("morphNormal"+x)!==g[T]&&c.setAttribute("morphNormal"+x,g[T]),i[x]=C,M+=C):(p&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),g&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),i[x]=0)}const _=c.morphTargetsRelative?1:1-M;f.getUniforms().setValue(s,"morphTargetBaseInfluence",_),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function gp(s,t,e,n){let i=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,f=t.get(l,c);return i.get(f)!==h&&(t.update(f),i.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),e.update(l.instanceMatrix,34962),l.instanceColor!==null&&e.update(l.instanceColor,34962)),f}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const ac=new Me,lc=new So,cc=new nu,hc=new rc,Ha=[],Wa=[],Xa=new Float32Array(16),qa=new Float32Array(9),ja=new Float32Array(4);function Di(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ha[i];if(r===void 0&&(r=new Float32Array(i),Ha[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function he(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function rr(s,t){let e=Wa[t];e===void 0&&(e=new Int32Array(t),Wa[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function xp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2fv(this.addr,t),ue(e,t)}}function _p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(he(e,t))return;s.uniform3fv(this.addr,t),ue(e,t)}}function Mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4fv(this.addr,t),ue(e,t)}}function yp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;ja.set(n),s.uniformMatrix2fv(this.addr,!1,ja),ue(e,n)}}function bp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;qa.set(n),s.uniformMatrix3fv(this.addr,!1,qa),ue(e,n)}}function Sp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;Xa.set(n),s.uniformMatrix4fv(this.addr,!1,Xa),ue(e,n)}}function wp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2iv(this.addr,t),ue(e,t)}}function Ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;s.uniform3iv(this.addr,t),ue(e,t)}}function Ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4iv(this.addr,t),ue(e,t)}}function Cp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Lp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2uiv(this.addr,t),ue(e,t)}}function Pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;s.uniform3uiv(this.addr,t),ue(e,t)}}function Rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4uiv(this.addr,t),ue(e,t)}}function Dp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2D(t||ac,i)}function Ip(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||cc,i)}function zp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||hc,i)}function kp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||lc,i)}function Np(s){switch(s){case 5126:return xp;case 35664:return vp;case 35665:return _p;case 35666:return Mp;case 35674:return yp;case 35675:return bp;case 35676:return Sp;case 5124:case 35670:return wp;case 35667:case 35671:return Tp;case 35668:case 35672:return Ep;case 35669:case 35673:return Ap;case 5125:return Cp;case 36294:return Lp;case 36295:return Pp;case 36296:return Rp;case 35678:case 36198:case 36298:case 36306:case 35682:return Dp;case 35679:case 36299:case 36307:return Ip;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return kp}}function Fp(s,t){s.uniform1fv(this.addr,t)}function Op(s,t){const e=Di(t,this.size,2);s.uniform2fv(this.addr,e)}function Up(s,t){const e=Di(t,this.size,3);s.uniform3fv(this.addr,e)}function Bp(s,t){const e=Di(t,this.size,4);s.uniform4fv(this.addr,e)}function Gp(s,t){const e=Di(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vp(s,t){const e=Di(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Hp(s,t){const e=Di(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Wp(s,t){s.uniform1iv(this.addr,t)}function Xp(s,t){s.uniform2iv(this.addr,t)}function qp(s,t){s.uniform3iv(this.addr,t)}function jp(s,t){s.uniform4iv(this.addr,t)}function $p(s,t){s.uniform1uiv(this.addr,t)}function Zp(s,t){s.uniform2uiv(this.addr,t)}function Yp(s,t){s.uniform3uiv(this.addr,t)}function Jp(s,t){s.uniform4uiv(this.addr,t)}function Kp(s,t,e){const n=this.cache,i=t.length,r=rr(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||ac,r[a])}function Qp(s,t,e){const n=this.cache,i=t.length,r=rr(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||cc,r[a])}function tm(s,t,e){const n=this.cache,i=t.length,r=rr(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||hc,r[a])}function em(s,t,e){const n=this.cache,i=t.length,r=rr(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||lc,r[a])}function nm(s){switch(s){case 5126:return Fp;case 35664:return Op;case 35665:return Up;case 35666:return Bp;case 35674:return Gp;case 35675:return Vp;case 35676:return Hp;case 5124:case 35670:return Wp;case 35667:case 35671:return Xp;case 35668:case 35672:return qp;case 35669:case 35673:return jp;case 5125:return $p;case 36294:return Zp;case 36295:return Yp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return Qp;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return em}}class im{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=Np(e.type)}}class sm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=nm(e.type)}}class rm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Ur=/(\w+)(\])?(\[|\.)?/g;function $a(s,t){s.seq.push(t),s.map[t.id]=t}function om(s,t,e){const n=s.name,i=n.length;for(Ur.lastIndex=0;;){const r=Ur.exec(n),a=Ur.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){$a(e,h===void 0?new im(o,s,t):new sm(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new rm(o),$a(e,f)),e=f}}}class $s{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);om(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Za(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}let am=0;function lm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function cm(s){switch(s){case an:return["Linear","( value )"];case Zt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function Ya(s,t,e){const n=s.getShaderParameter(t,35713),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+lm(s.getShaderSource(t),a)}else return i}function hm(s,t){const e=cm(t);return"vec4 "+s+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function um(s,t){let e;switch(t){case dh:e="Linear";break;case ph:e="Reinhard";break;case mh:e="OptimizedCineon";break;case Wl:e="ACESFilmic";break;case gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function fm(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ji).join(`
`)}function dm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pm(s,t){const e={},n=s.getProgramParameter(t,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===35674&&(o=2),r.type===35675&&(o=3),r.type===35676&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ji(s){return s!==""}function Ja(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ka(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(s){return s.replace(mm,gm)}function gm(s,t){const e=Ot[t];if(e===void 0)throw new Error("Can not resolve #include <"+t+">");return lo(e)}const xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qa(s){return s.replace(xm,vm)}function vm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function tl(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _m(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vo?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$i&&(t="SHADOWMAP_TYPE_VSM"),t}function Mm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ai:case Ci:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ym(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ci:t="ENVMAP_MODE_REFRACTION";break}return t}function bm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Hl:t="ENVMAP_BLENDING_MULTIPLY";break;case uh:t="ENVMAP_BLENDING_MIX";break;case fh:t="ENVMAP_BLENDING_ADD";break}return t}function Sm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function wm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=_m(e),h=Mm(e),c=ym(e),f=bm(e),u=Sm(e),d=e.isWebGL2?"":fm(e),m=dm(r),p=i.createProgram();let g,M,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=[m].filter(Ji).join(`
`),g.length>0&&(g+=`
`),M=[d,m].filter(Ji).join(`
`),M.length>0&&(M+=`
`)):(g=[tl(e),"#define SHADER_NAME "+e.shaderName,m,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.supportsVertexTextures?"#define VERTEX_TEXTURES":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.displacementMap&&e.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),M=[d,tl(e),"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==bn?um("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.encodings_pars_fragment,hm("linearToOutputTexel",e.outputEncoding),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ji).join(`
`)),a=lo(a),a=Ja(a,e),a=Ka(a,e),o=lo(o),o=Ja(o,e),o=Ka(o,e),a=Qa(a),o=Qa(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,M=["#define varying in",e.glslVersion===wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const x=_+g+a,y=_+M+o,T=Za(i,35633,x),C=Za(i,35632,y);if(i.attachShader(p,T),i.attachShader(p,C),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),s.debug.checkShaderErrors){const w=i.getProgramInfoLog(p).trim(),S=i.getShaderInfoLog(T).trim(),R=i.getShaderInfoLog(C).trim();let A=!0,E=!0;if(i.getProgramParameter(p,35714)===!1){A=!1;const L=Ya(i,T,"vertex"),k=Ya(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+w+`
`+L+`
`+k)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(S===""||R==="")&&(E=!1);E&&(this.diagnostics={runnable:A,programLog:w,vertexShader:{log:S,prefix:g},fragmentShader:{log:R,prefix:M}})}i.deleteShader(T),i.deleteShader(C);let P;this.getUniforms=function(){return P===void 0&&(P=new $s(i,p)),P};let v;return this.getAttributes=function(){return v===void 0&&(v=pm(i,p)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=e.shaderName,this.id=am++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=C,this}let Tm=0;class Em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Am(t),e.set(t,n)),n}}class Am{constructor(t){this.id=Tm++,this.code=t,this.usedTimes=0}}function Cm(s,t,e,n,i,r,a){const o=new To,l=new Em,h=[],c=i.isWebGL2,f=i.logarithmicDepthBuffer,u=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v,w,S,R,A){const E=R.fog,L=A.geometry,k=v.isMeshStandardMaterial?R.environment:null,b=(v.isMeshStandardMaterial?e:t).get(v.envMap||k),V=b&&b.mapping===er?b.image.height:null,G=m[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Y=W!==void 0?W.length:0;let D=0;L.morphAttributes.position!==void 0&&(D=1),L.morphAttributes.normal!==void 0&&(D=2),L.morphAttributes.color!==void 0&&(D=3);let U,q,z,O;if(G){const at=rn[G];U=at.vertexShader,q=at.fragmentShader}else U=v.vertexShader,q=v.fragmentShader,l.update(v),z=l.getVertexShaderID(v),O=l.getFragmentShaderID(v);const X=s.getRenderTarget(),K=v.alphaTest>0,Q=v.clearcoat>0,$=v.iridescence>0;return{isWebGL2:c,shaderID:G,shaderName:v.type,vertexShader:U,fragmentShader:q,defines:v.defines,customVertexShaderID:z,customFragmentShaderID:O,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,instancing:A.isInstancedMesh===!0,instancingColor:A.isInstancedMesh===!0&&A.instanceColor!==null,supportsVertexTextures:u,outputEncoding:X===null?s.outputEncoding:X.isXRRenderTarget===!0?X.texture.encoding:an,map:!!v.map,matcap:!!v.matcap,envMap:!!b,envMapMode:b&&b.mapping,envMapCubeUVHeight:V,lightMap:!!v.lightMap,aoMap:!!v.aoMap,emissiveMap:!!v.emissiveMap,bumpMap:!!v.bumpMap,normalMap:!!v.normalMap,objectSpaceNormalMap:v.normalMapType===Ih,tangentSpaceNormalMap:v.normalMapType===yo,decodeVideoTexture:!!v.map&&v.map.isVideoTexture===!0&&v.map.encoding===Zt,clearcoat:Q,clearcoatMap:Q&&!!v.clearcoatMap,clearcoatRoughnessMap:Q&&!!v.clearcoatRoughnessMap,clearcoatNormalMap:Q&&!!v.clearcoatNormalMap,iridescence:$,iridescenceMap:$&&!!v.iridescenceMap,iridescenceThicknessMap:$&&!!v.iridescenceThicknessMap,displacementMap:!!v.displacementMap,roughnessMap:!!v.roughnessMap,metalnessMap:!!v.metalnessMap,specularMap:!!v.specularMap,specularIntensityMap:!!v.specularIntensityMap,specularColorMap:!!v.specularColorMap,opaque:v.transparent===!1&&v.blending===bi,alphaMap:!!v.alphaMap,alphaTest:K,gradientMap:!!v.gradientMap,sheen:v.sheen>0,sheenColorMap:!!v.sheenColorMap,sheenRoughnessMap:!!v.sheenRoughnessMap,transmission:v.transmission>0,transmissionMap:!!v.transmissionMap,thicknessMap:!!v.thicknessMap,combine:v.combine,vertexTangents:!!v.normalMap&&!!L.attributes.tangent,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUvs:!!v.map||!!v.bumpMap||!!v.normalMap||!!v.specularMap||!!v.alphaMap||!!v.emissiveMap||!!v.roughnessMap||!!v.metalnessMap||!!v.clearcoatMap||!!v.clearcoatRoughnessMap||!!v.clearcoatNormalMap||!!v.iridescenceMap||!!v.iridescenceThicknessMap||!!v.displacementMap||!!v.transmissionMap||!!v.thicknessMap||!!v.specularIntensityMap||!!v.specularColorMap||!!v.sheenColorMap||!!v.sheenRoughnessMap,uvsVertexOnly:!(v.map||v.bumpMap||v.normalMap||v.specularMap||v.alphaMap||v.emissiveMap||v.roughnessMap||v.metalnessMap||v.clearcoatNormalMap||v.iridescenceMap||v.iridescenceThicknessMap||v.transmission>0||v.transmissionMap||v.thicknessMap||v.specularIntensityMap||v.specularColorMap||v.sheen>0||v.sheenColorMap||v.sheenRoughnessMap)&&!!v.displacementMap,fog:!!E,useFog:v.fog===!0,fogExp2:E&&E.isFogExp2,flatShading:!!v.flatShading,sizeAttenuation:v.sizeAttenuation,logarithmicDepthBuffer:f,skinning:A.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:D,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:v.toneMapped?s.toneMapping:bn,useLegacyLights:s.useLegacyLights,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mn,flipSided:v.side===Re,useDepthPacking:!!v.depthPacking,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:v.extensions&&v.extensions.derivatives,extensionFragDepth:v.extensions&&v.extensions.fragDepth,extensionDrawBuffers:v.extensions&&v.extensions.drawBuffers,extensionShaderTextureLOD:v.extensions&&v.extensions.shaderTextureLOD,rendererExtensionFragDepth:c||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||n.has("EXT_shader_texture_lod"),customProgramCacheKey:v.customProgramCacheKey()}}function g(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const S in v.defines)w.push(S),w.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(M(w,v),_(w,v),w.push(s.outputEncoding)),w.push(v.customProgramCacheKey),w.join()}function M(v,w){v.push(w.precision),v.push(w.outputEncoding),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.combine),v.push(w.vertexUvs),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function _(v,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.map&&o.enable(4),w.matcap&&o.enable(5),w.envMap&&o.enable(6),w.lightMap&&o.enable(7),w.aoMap&&o.enable(8),w.emissiveMap&&o.enable(9),w.bumpMap&&o.enable(10),w.normalMap&&o.enable(11),w.objectSpaceNormalMap&&o.enable(12),w.tangentSpaceNormalMap&&o.enable(13),w.clearcoat&&o.enable(14),w.clearcoatMap&&o.enable(15),w.clearcoatRoughnessMap&&o.enable(16),w.clearcoatNormalMap&&o.enable(17),w.iridescence&&o.enable(18),w.iridescenceMap&&o.enable(19),w.iridescenceThicknessMap&&o.enable(20),w.displacementMap&&o.enable(21),w.specularMap&&o.enable(22),w.roughnessMap&&o.enable(23),w.metalnessMap&&o.enable(24),w.gradientMap&&o.enable(25),w.alphaMap&&o.enable(26),w.alphaTest&&o.enable(27),w.vertexColors&&o.enable(28),w.vertexAlphas&&o.enable(29),w.vertexUvs&&o.enable(30),w.vertexTangents&&o.enable(31),w.uvsVertexOnly&&o.enable(32),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.specularIntensityMap&&o.enable(15),w.specularColorMap&&o.enable(16),w.transmission&&o.enable(17),w.transmissionMap&&o.enable(18),w.thicknessMap&&o.enable(19),w.sheen&&o.enable(20),w.sheenColorMap&&o.enable(21),w.sheenRoughnessMap&&o.enable(22),w.decodeVideoTexture&&o.enable(23),w.opaque&&o.enable(24),v.push(o.mask)}function x(v){const w=m[v.type];let S;if(w){const R=rn[w];S=Yi.clone(R.uniforms)}else S=v.uniforms;return S}function y(v,w){let S;for(let R=0,A=h.length;R<A;R++){const E=h[R];if(E.cacheKey===w){S=E,++S.usedTimes;break}}return S===void 0&&(S=new wm(s,w,v,r),h.push(S)),S}function T(v){if(--v.usedTimes===0){const w=h.indexOf(v);h[w]=h[h.length-1],h.pop(),v.destroy()}}function C(v){l.remove(v)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:x,acquireProgram:y,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function Lm(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Pm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function el(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function nl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,u,d,m,p,g){let M=s[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:p,group:g},s[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=d,M.groupOrder=m,M.renderOrder=f.renderOrder,M.z=p,M.group=g),t++,M}function o(f,u,d,m,p,g){const M=a(f,u,d,m,p,g);d.transmission>0?n.push(M):d.transparent===!0?i.push(M):e.push(M)}function l(f,u,d,m,p,g){const M=a(f,u,d,m,p,g);d.transmission>0?n.unshift(M):d.transparent===!0?i.unshift(M):e.unshift(M)}function h(f,u){e.length>1&&e.sort(f||Pm),n.length>1&&n.sort(u||el),i.length>1&&i.sort(u||el)}function c(){for(let f=t,u=s.length;f<u;f++){const d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:c,sort:h}}function Rm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new nl,s.set(n,[a])):i>=r.length?(a=new nl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Dm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Ht};break;case"SpotLight":e={position:new B,direction:new B,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function Im(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let zm=0;function km(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Nm(s,t){const e=new Dm,n=Im(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,a=new Kt,o=new Kt;function l(c,f){let u=0,d=0,m=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let p=0,g=0,M=0,_=0,x=0,y=0,T=0,C=0,P=0,v=0;c.sort(km);const w=f===!0?Math.PI:1;for(let R=0,A=c.length;R<A;R++){const E=c[R],L=E.color,k=E.intensity,b=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=L.r*k*w,d+=L.g*k*w,m+=L.b*k*w;else if(E.isLightProbe)for(let G=0;G<9;G++)i.probe[G].addScaledVector(E.sh.coefficients[G],k);else if(E.isDirectionalLight){const G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity*w),E.castShadow){const W=E.shadow,Y=n.get(E);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=E.shadow.matrix,y++}i.directional[p]=G,p++}else if(E.isSpotLight){const G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(L).multiplyScalar(k*w),G.distance=b,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,i.spot[M]=G;const W=E.shadow;if(E.map&&(i.spotLightMap[P]=E.map,P++,W.updateMatrices(E),E.castShadow&&v++),i.spotLightMatrix[M]=W.matrix,E.castShadow){const Y=n.get(E);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.spotShadow[M]=Y,i.spotShadowMap[M]=V,C++}M++}else if(E.isRectAreaLight){const G=e.get(E);G.color.copy(L).multiplyScalar(k),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),i.rectArea[_]=G,_++}else if(E.isPointLight){const G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity*w),G.distance=E.distance,G.decay=E.decay,E.castShadow){const W=E.shadow,Y=n.get(E);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=E.shadow.matrix,T++}i.point[g]=G,g++}else if(E.isHemisphereLight){const G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(k*w),G.groundColor.copy(E.groundColor).multiplyScalar(k*w),i.hemi[x]=G,x++}}_>0&&(t.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=m;const S=i.hash;(S.directionalLength!==p||S.pointLength!==g||S.spotLength!==M||S.rectAreaLength!==_||S.hemiLength!==x||S.numDirectionalShadows!==y||S.numPointShadows!==T||S.numSpotShadows!==C||S.numSpotMaps!==P)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=_,i.point.length=g,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=C+P-v,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=v,S.directionalLength=p,S.pointLength=g,S.spotLength=M,S.rectAreaLength=_,S.hemiLength=x,S.numDirectionalShadows=y,S.numPointShadows=T,S.numSpotShadows=C,S.numSpotMaps=P,i.version=zm++)}function h(c,f){let u=0,d=0,m=0,p=0,g=0;const M=f.matrixWorldInverse;for(let _=0,x=c.length;_<x;_++){const y=c[_];if(y.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(M),u++}else if(y.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(M),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(M),m++}else if(y.isRectAreaLight){const T=i.rectArea[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(M),o.identity(),a.copy(y.matrixWorld),a.premultiply(M),o.extractRotation(a),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(M),d++}else if(y.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(M),g++}}}return{setup:l,setupView:h,state:i}}function il(s,t){const e=new Nm(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(f){n.push(f)}function o(f){i.push(f)}function l(f){e.setup(n,f)}function h(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Fm(s,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new il(s,t),e.set(r,[l])):a>=o.length?(l=new il(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class Om extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Um extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new B,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gm=`uniform sampler2D shadow_pass;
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
}`;function Vm(s,t,e){let n=new Eo;const i=new pt,r=new pt,a=new te,o=new Om({depthPacking:Dh}),l=new Um,h={},c=e.maxTextureSize,f={[wn]:Re,[Re]:wn,[Mn]:Mn},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Bm,fragmentShader:Gm}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new ye;m.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo,this.render=function(y,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const P=s.getRenderTarget(),v=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),S=s.state;S.setBlending(_e),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);for(let R=0,A=y.length;R<A;R++){const E=y[R],L=E.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",E,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);const k=L.getFrameExtents();if(i.multiply(k),r.copy(L.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/k.x),i.x=r.x*k.x,L.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/k.y),i.y=r.y*k.y,L.mapSize.y=r.y)),L.map===null){const V=this.type!==$i?{minFilter:ce,magFilter:ce}:{};L.map=new Xe(i.x,i.y,V),L.map.texture.name=E.name+".shadowMap",L.camera.updateProjectionMatrix()}s.setRenderTarget(L.map),s.clear();const b=L.getViewportCount();for(let V=0;V<b;V++){const G=L.getViewport(V);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),S.viewport(a),L.updateMatrices(E,V),n=L.getFrustum(),x(T,C,L.camera,E,this.type)}L.isPointLightShadow!==!0&&this.type===$i&&M(L,C),L.needsUpdate=!1}g.needsUpdate=!1,s.setRenderTarget(P,v,w)};function M(y,T){const C=t.update(p);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Xe(i.x,i.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(T,null,C,u,p,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(T,null,C,d,p,null)}function _(y,T,C,P,v,w){let S=null;const R=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)S=R;else if(S=C.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const A=S.uuid,E=T.uuid;let L=h[A];L===void 0&&(L={},h[A]=L);let k=L[E];k===void 0&&(k=S.clone(),L[E]=k),S=k}return S.visible=T.visible,S.wireframe=T.wireframe,w===$i?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0&&(S.referencePosition.setFromMatrixPosition(C.matrixWorld),S.nearDistance=P,S.farDistance=v),S}function x(y,T,C,P,v){if(y.visible===!1)return;if(y.layers.test(T.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&v===$i)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const R=t.update(y),A=y.material;if(Array.isArray(A)){const E=R.groups;for(let L=0,k=E.length;L<k;L++){const b=E[L],V=A[b.materialIndex];if(V&&V.visible){const G=_(y,V,P,C.near,C.far,v);s.renderBufferDirect(C,null,R,G,y,b)}}}else if(A.visible){const E=_(y,A,P,C.near,C.far,v);s.renderBufferDirect(C,null,R,E,y,null)}}const S=y.children;for(let R=0,A=S.length;R<A;R++)x(S[R],T,C,P,v)}}function Hm(s,t,e){const n=e.isWebGL2;function i(){let j=!1;const ot=new te;let mt=null;const Et=new te(0,0,0,0);return{setMask:function(Pt){mt!==Pt&&!j&&(s.colorMask(Pt,Pt,Pt,Pt),mt=Pt)},setLocked:function(Pt){j=Pt},setClear:function(Pt,Yt,fe,be,Qe){Qe===!0&&(Pt*=be,Yt*=be,fe*=be),ot.set(Pt,Yt,fe,be),Et.equals(ot)===!1&&(s.clearColor(Pt,Yt,fe,be),Et.copy(ot))},reset:function(){j=!1,mt=null,Et.set(-1,0,0,0)}}}function r(){let j=!1,ot=null,mt=null,Et=null;return{setTest:function(Pt){Pt?K(2929):Q(2929)},setMask:function(Pt){ot!==Pt&&!j&&(s.depthMask(Pt),ot=Pt)},setFunc:function(Pt){if(mt!==Pt){switch(Pt){case sh:s.depthFunc(512);break;case rh:s.depthFunc(519);break;case oh:s.depthFunc(513);break;case to:s.depthFunc(515);break;case ah:s.depthFunc(514);break;case lh:s.depthFunc(518);break;case ch:s.depthFunc(516);break;case hh:s.depthFunc(517);break;default:s.depthFunc(515)}mt=Pt}},setLocked:function(Pt){j=Pt},setClear:function(Pt){Et!==Pt&&(s.clearDepth(Pt),Et=Pt)},reset:function(){j=!1,ot=null,mt=null,Et=null}}}function a(){let j=!1,ot=null,mt=null,Et=null,Pt=null,Yt=null,fe=null,be=null,Qe=null;return{setTest:function(ie){j||(ie?K(2960):Q(2960))},setMask:function(ie){ot!==ie&&!j&&(s.stencilMask(ie),ot=ie)},setFunc:function(ie,Be,tn){(mt!==ie||Et!==Be||Pt!==tn)&&(s.stencilFunc(ie,Be,tn),mt=ie,Et=Be,Pt=tn)},setOp:function(ie,Be,tn){(Yt!==ie||fe!==Be||be!==tn)&&(s.stencilOp(ie,Be,tn),Yt=ie,fe=Be,be=tn)},setLocked:function(ie){j=ie},setClear:function(ie){Qe!==ie&&(s.clearStencil(ie),Qe=ie)},reset:function(){j=!1,ot=null,mt=null,Et=null,Pt=null,Yt=null,fe=null,be=null,Qe=null}}}const o=new i,l=new r,h=new a,c=new WeakMap,f=new WeakMap;let u={},d={},m=new WeakMap,p=[],g=null,M=!1,_=null,x=null,y=null,T=null,C=null,P=null,v=null,w=!1,S=null,R=null,A=null,E=null,L=null;const k=s.getParameter(35661);let b=!1,V=0;const G=s.getParameter(7938);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),b=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),b=V>=2);let W=null,Y={};const D=s.getParameter(3088),U=s.getParameter(2978),q=new te().fromArray(D),z=new te().fromArray(U);function O(j,ot,mt){const Et=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(j,Pt),s.texParameteri(j,10241,9728),s.texParameteri(j,10240,9728);for(let Yt=0;Yt<mt;Yt++)s.texImage2D(ot+Yt,0,6408,1,1,0,6408,5121,Et);return Pt}const X={};X[3553]=O(3553,3553,1),X[34067]=O(34067,34069,6),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),K(2929),l.setFunc(to),lt(!1),Mt(jo),K(2884),ht(_e);function K(j){u[j]!==!0&&(s.enable(j),u[j]=!0)}function Q(j){u[j]!==!1&&(s.disable(j),u[j]=!1)}function $(j,ot){return d[j]!==ot?(s.bindFramebuffer(j,ot),d[j]=ot,n&&(j===36009&&(d[36160]=ot),j===36160&&(d[36009]=ot)),!0):!1}function Z(j,ot){let mt=p,Et=!1;if(j)if(mt=m.get(ot),mt===void 0&&(mt=[],m.set(ot,mt)),j.isWebGLMultipleRenderTargets){const Pt=j.texture;if(mt.length!==Pt.length||mt[0]!==36064){for(let Yt=0,fe=Pt.length;Yt<fe;Yt++)mt[Yt]=36064+Yt;mt.length=Pt.length,Et=!0}}else mt[0]!==36064&&(mt[0]=36064,Et=!0);else mt[0]!==1029&&(mt[0]=1029,Et=!0);Et&&(e.isWebGL2?s.drawBuffers(mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(mt))}function at(j){return g!==j?(s.useProgram(j),g=j,!0):!1}const J={[vn]:32774,[Yc]:32778,[Jc]:32779};if(n)J[Jo]=32775,J[Ko]=32776;else{const j=t.get("EXT_blend_minmax");j!==null&&(J[Jo]=j.MIN_EXT,J[Ko]=j.MAX_EXT)}const st={[Zs]:0,[Kc]:1,[Qc]:768,[Bl]:770,[ih]:776,[Mo]:774,[Vl]:772,[th]:769,[Gl]:771,[nh]:775,[eh]:773};function ht(j,ot,mt,Et,Pt,Yt,fe,be){if(j===_e){M===!0&&(Q(3042),M=!1);return}if(M===!1&&(K(3042),M=!0),j!==_o){if(j!==_||be!==w){if((x!==vn||C!==vn)&&(s.blendEquation(32774),x=vn,C=vn),be)switch(j){case bi:s.blendFuncSeparate(1,771,1,771);break;case $o:s.blendFunc(1,1);break;case Zo:s.blendFuncSeparate(0,769,0,1);break;case Yo:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case bi:s.blendFuncSeparate(770,771,1,771);break;case $o:s.blendFunc(770,1);break;case Zo:s.blendFuncSeparate(0,769,0,1);break;case Yo:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}y=null,T=null,P=null,v=null,_=j,w=be}return}Pt=Pt||ot,Yt=Yt||mt,fe=fe||Et,(ot!==x||Pt!==C)&&(s.blendEquationSeparate(J[ot],J[Pt]),x=ot,C=Pt),(mt!==y||Et!==T||Yt!==P||fe!==v)&&(s.blendFuncSeparate(st[mt],st[Et],st[Yt],st[fe]),y=mt,T=Et,P=Yt,v=fe),_=j,w=!1}function dt(j,ot){j.side===Mn?Q(2884):K(2884);let mt=j.side===Re;ot&&(mt=!mt),lt(mt),j.blending===bi&&j.transparent===!1?ht(_e):ht(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.premultipliedAlpha),l.setFunc(j.depthFunc),l.setTest(j.depthTest),l.setMask(j.depthWrite),o.setMask(j.colorWrite);const Et=j.stencilWrite;h.setTest(Et),Et&&(h.setMask(j.stencilWriteMask),h.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),h.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),ft(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?K(32926):Q(32926)}function lt(j){S!==j&&(j?s.frontFace(2304):s.frontFace(2305),S=j)}function Mt(j){j!==jc?(K(2884),j!==R&&(j===jo?s.cullFace(1029):j===$c?s.cullFace(1028):s.cullFace(1032))):Q(2884),R=j}function rt(j){j!==A&&(b&&s.lineWidth(j),A=j)}function ft(j,ot,mt){j?(K(32823),(E!==ot||L!==mt)&&(s.polygonOffset(ot,mt),E=ot,L=mt)):Q(32823)}function Tt(j){j?K(3089):Q(3089)}function Ct(j){j===void 0&&(j=33984+k-1),W!==j&&(s.activeTexture(j),W=j)}function N(j,ot,mt){mt===void 0&&(W===null?mt=33984+k-1:mt=W);let Et=Y[mt];Et===void 0&&(Et={type:void 0,texture:void 0},Y[mt]=Et),(Et.type!==j||Et.texture!==ot)&&(W!==mt&&(s.activeTexture(mt),W=mt),s.bindTexture(j,ot||X[j]),Et.type=j,Et.texture=ot)}function I(){const j=Y[W];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function gt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xt(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function At(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function H(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function tt(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function wt(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function yt(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Lt(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function It(j){q.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),q.copy(j))}function Rt(j){z.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),z.copy(j))}function Bt(j,ot){let mt=f.get(ot);mt===void 0&&(mt=new WeakMap,f.set(ot,mt));let Et=mt.get(j);Et===void 0&&(Et=s.getUniformBlockIndex(ot,j.name),mt.set(j,Et))}function Ft(j,ot){const Et=f.get(ot).get(j);c.get(ot)!==Et&&(s.uniformBlockBinding(ot,Et,j.__bindingPointIndex),c.set(ot,Et))}function Wt(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},W=null,Y={},d={},m=new WeakMap,p=[],g=null,M=!1,_=null,x=null,y=null,T=null,C=null,P=null,v=null,w=!1,S=null,R=null,A=null,E=null,L=null,q.set(0,0,s.canvas.width,s.canvas.height),z.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:K,disable:Q,bindFramebuffer:$,drawBuffers:Z,useProgram:at,setBlending:ht,setMaterial:dt,setFlipSided:lt,setCullFace:Mt,setLineWidth:rt,setPolygonOffset:ft,setScissorTest:Tt,activeTexture:Ct,bindTexture:N,unbindTexture:I,compressedTexImage2D:it,compressedTexImage3D:gt,texImage2D:yt,texImage3D:Lt,updateUBOMapping:Bt,uniformBlockBinding:Ft,texStorage2D:tt,texStorage3D:wt,texSubImage2D:xt,texSubImage3D:_t,compressedTexSubImage2D:At,compressedTexSubImage3D:H,scissor:It,viewport:Rt,reset:Wt}}function Wm(s,t,e,n,i,r,a){const o=i.isWebGL2,l=i.maxTextures,h=i.maxCubemapSize,c=i.maxTextureSize,f=i.maxSamples,u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap;let p;const g=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,I){return M?new OffscreenCanvas(N,I):us("canvas")}function x(N,I,it,gt){let xt=1;if((N.width>gt||N.height>gt)&&(xt=gt/Math.max(N.width,N.height)),xt<1||I===!0)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){const _t=I?Yl:Math.floor,At=_t(xt*N.width),H=_t(xt*N.height);p===void 0&&(p=_(At,H));const tt=it?_(At,H):p;return tt.width=At,tt.height=H,tt.getContext("2d").drawImage(N,0,0,At,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+At+"x"+H+")."),tt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N;return N}function y(N){return ro(N.width)&&ro(N.height)}function T(N){return o?!1:N.wrapS!==Ye||N.wrapT!==Ye||N.minFilter!==ce&&N.minFilter!==He}function C(N,I){return N.generateMipmaps&&I&&N.minFilter!==ce&&N.minFilter!==He}function P(N){s.generateMipmap(N)}function v(N,I,it,gt,xt=!1){if(o===!1)return I;if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t=I;return I===6403&&(it===5126&&(_t=33326),it===5131&&(_t=33325),it===5121&&(_t=33321)),I===33319&&(it===5126&&(_t=33328),it===5131&&(_t=33327),it===5121&&(_t=33323)),I===6408&&(it===5126&&(_t=34836),it===5131&&(_t=34842),it===5121&&(_t=gt===Zt&&xt===!1?35907:32856),it===32819&&(_t=32854),it===32820&&(_t=32855)),(_t===33325||_t===33326||_t===33327||_t===33328||_t===34842||_t===34836)&&t.get("EXT_color_buffer_float"),_t}function w(N,I,it){return C(N,it)===!0||N.isFramebufferTexture&&N.minFilter!==ce&&N.minFilter!==He?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function S(N){return N===ce||N===Qo||N===ur?9728:9729}function R(N){const I=N.target;I.removeEventListener("dispose",R),E(I),I.isVideoTexture&&m.delete(I)}function A(N){const I=N.target;I.removeEventListener("dispose",A),k(I)}function E(N){const I=n.get(N);if(I.__webglInit===void 0)return;const it=N.source,gt=g.get(it);if(gt){const xt=gt[I.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&L(N),Object.keys(gt).length===0&&g.delete(it)}n.remove(N)}function L(N){const I=n.get(N);s.deleteTexture(I.__webglTexture);const it=N.source,gt=g.get(it);delete gt[I.__cacheKey],a.memory.textures--}function k(N){const I=N.texture,it=n.get(N),gt=n.get(I);if(gt.__webglTexture!==void 0&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++)s.deleteFramebuffer(it.__webglFramebuffer[xt]),it.__webglDepthbuffer&&s.deleteRenderbuffer(it.__webglDepthbuffer[xt]);else{if(s.deleteFramebuffer(it.__webglFramebuffer),it.__webglDepthbuffer&&s.deleteRenderbuffer(it.__webglDepthbuffer),it.__webglMultisampledFramebuffer&&s.deleteFramebuffer(it.__webglMultisampledFramebuffer),it.__webglColorRenderbuffer)for(let xt=0;xt<it.__webglColorRenderbuffer.length;xt++)it.__webglColorRenderbuffer[xt]&&s.deleteRenderbuffer(it.__webglColorRenderbuffer[xt]);it.__webglDepthRenderbuffer&&s.deleteRenderbuffer(it.__webglDepthRenderbuffer)}if(N.isWebGLMultipleRenderTargets)for(let xt=0,_t=I.length;xt<_t;xt++){const At=n.get(I[xt]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(I[xt])}n.remove(I),n.remove(N)}let b=0;function V(){b=0}function G(){const N=b;return N>=l&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l),b+=1,N}function W(N){const I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.encoding),I.join()}function Y(N,I){const it=n.get(N);if(N.isVideoTexture&&Tt(N),N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){const gt=N.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(it,N,I);return}}e.bindTexture(3553,it.__webglTexture,33984+I)}function D(N,I){const it=n.get(N);if(N.version>0&&it.__version!==N.version){Q(it,N,I);return}e.bindTexture(35866,it.__webglTexture,33984+I)}function U(N,I){const it=n.get(N);if(N.version>0&&it.__version!==N.version){Q(it,N,I);return}e.bindTexture(32879,it.__webglTexture,33984+I)}function q(N,I){const it=n.get(N);if(N.version>0&&it.__version!==N.version){$(it,N,I);return}e.bindTexture(34067,it.__webglTexture,33984+I)}const z={[In]:10497,[Ye]:33071,[io]:33648},O={[ce]:9728,[Qo]:9984,[ur]:9986,[He]:9729,[xh]:9985,[ls]:9987};function X(N,I,it){if(it?(s.texParameteri(N,10242,z[I.wrapS]),s.texParameteri(N,10243,z[I.wrapT]),(N===32879||N===35866)&&s.texParameteri(N,32882,z[I.wrapR]),s.texParameteri(N,10240,O[I.magFilter]),s.texParameteri(N,10241,O[I.minFilter])):(s.texParameteri(N,10242,33071),s.texParameteri(N,10243,33071),(N===32879||N===35866)&&s.texParameteri(N,32882,33071),(I.wrapS!==Ye||I.wrapT!==Ye)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(N,10240,S(I.magFilter)),s.texParameteri(N,10241,S(I.minFilter)),I.minFilter!==ce&&I.minFilter!==He&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),t.has("EXT_texture_filter_anisotropic")===!0){const gt=t.get("EXT_texture_filter_anisotropic");if(I.magFilter===ce||I.minFilter!==ur&&I.minFilter!==ls||I.type===Pn&&t.has("OES_texture_float_linear")===!1||o===!1&&I.type===cs&&t.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||n.get(I).__currentAnisotropy)&&(s.texParameterf(N,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy)}}function K(N,I){let it=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",R));const gt=I.source;let xt=g.get(gt);xt===void 0&&(xt={},g.set(gt,xt));const _t=W(I);if(_t!==N.__cacheKey){xt[_t]===void 0&&(xt[_t]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,it=!0),xt[_t].usedTimes++;const At=xt[N.__cacheKey];At!==void 0&&(xt[N.__cacheKey].usedTimes--,At.usedTimes===0&&L(I)),N.__cacheKey=_t,N.__webglTexture=xt[_t].texture}return it}function Q(N,I,it){let gt=3553;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(gt=35866),I.isData3DTexture&&(gt=32879);const xt=K(N,I),_t=I.source;e.bindTexture(gt,N.__webglTexture,33984+it);const At=n.get(_t);if(_t.version!==At.__version||xt===!0){e.activeTexture(33984+it),s.pixelStorei(37440,I.flipY),s.pixelStorei(37441,I.premultiplyAlpha),s.pixelStorei(3317,I.unpackAlignment),s.pixelStorei(37443,0);const H=T(I)&&y(I.image)===!1;let tt=x(I.image,H,!1,c);tt=Ct(I,tt);const wt=y(tt)||o,yt=r.convert(I.format,I.encoding);let Lt=r.convert(I.type),It=v(I.internalFormat,yt,Lt,I.encoding,I.isVideoTexture);X(gt,I,wt);let Rt;const Bt=I.mipmaps,Ft=o&&I.isVideoTexture!==!0,Wt=At.__version===void 0||xt===!0,j=w(I,tt,wt);if(I.isDepthTexture)It=6402,o?I.type===Pn?It=36012:I.type===qn?It=33190:I.type===jn?It=35056:It=33189:I.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===$n&&It===6402&&I.type!==ql&&I.type!==qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=qn,Lt=r.convert(I.type)),I.format===Jn&&It===6402&&(It=34041,I.type!==jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=jn,Lt=r.convert(I.type))),Wt&&(Ft?e.texStorage2D(3553,1,It,tt.width,tt.height):e.texImage2D(3553,0,It,tt.width,tt.height,0,yt,Lt,null));else if(I.isDataTexture)if(Bt.length>0&&wt){Ft&&Wt&&e.texStorage2D(3553,j,It,Bt[0].width,Bt[0].height);for(let ot=0,mt=Bt.length;ot<mt;ot++)Rt=Bt[ot],Ft?e.texSubImage2D(3553,ot,0,0,Rt.width,Rt.height,yt,Lt,Rt.data):e.texImage2D(3553,ot,It,Rt.width,Rt.height,0,yt,Lt,Rt.data);I.generateMipmaps=!1}else Ft?(Wt&&e.texStorage2D(3553,j,It,tt.width,tt.height),e.texSubImage2D(3553,0,0,0,tt.width,tt.height,yt,Lt,tt.data)):e.texImage2D(3553,0,It,tt.width,tt.height,0,yt,Lt,tt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ft&&Wt&&e.texStorage3D(35866,j,It,Bt[0].width,Bt[0].height,tt.depth);for(let ot=0,mt=Bt.length;ot<mt;ot++)Rt=Bt[ot],I.format!==Je?yt!==null?Ft?e.compressedTexSubImage3D(35866,ot,0,0,0,Rt.width,Rt.height,tt.depth,yt,Rt.data,0,0):e.compressedTexImage3D(35866,ot,It,Rt.width,Rt.height,tt.depth,0,Rt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?e.texSubImage3D(35866,ot,0,0,0,Rt.width,Rt.height,tt.depth,yt,Lt,Rt.data):e.texImage3D(35866,ot,It,Rt.width,Rt.height,tt.depth,0,yt,Lt,Rt.data)}else{Ft&&Wt&&e.texStorage2D(3553,j,It,Bt[0].width,Bt[0].height);for(let ot=0,mt=Bt.length;ot<mt;ot++)Rt=Bt[ot],I.format!==Je?yt!==null?Ft?e.compressedTexSubImage2D(3553,ot,0,0,Rt.width,Rt.height,yt,Rt.data):e.compressedTexImage2D(3553,ot,It,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?e.texSubImage2D(3553,ot,0,0,Rt.width,Rt.height,yt,Lt,Rt.data):e.texImage2D(3553,ot,It,Rt.width,Rt.height,0,yt,Lt,Rt.data)}else if(I.isDataArrayTexture)Ft?(Wt&&e.texStorage3D(35866,j,It,tt.width,tt.height,tt.depth),e.texSubImage3D(35866,0,0,0,0,tt.width,tt.height,tt.depth,yt,Lt,tt.data)):e.texImage3D(35866,0,It,tt.width,tt.height,tt.depth,0,yt,Lt,tt.data);else if(I.isData3DTexture)Ft?(Wt&&e.texStorage3D(32879,j,It,tt.width,tt.height,tt.depth),e.texSubImage3D(32879,0,0,0,0,tt.width,tt.height,tt.depth,yt,Lt,tt.data)):e.texImage3D(32879,0,It,tt.width,tt.height,tt.depth,0,yt,Lt,tt.data);else if(I.isFramebufferTexture){if(Wt)if(Ft)e.texStorage2D(3553,j,It,tt.width,tt.height);else{let ot=tt.width,mt=tt.height;for(let Et=0;Et<j;Et++)e.texImage2D(3553,Et,It,ot,mt,0,yt,Lt,null),ot>>=1,mt>>=1}}else if(Bt.length>0&&wt){Ft&&Wt&&e.texStorage2D(3553,j,It,Bt[0].width,Bt[0].height);for(let ot=0,mt=Bt.length;ot<mt;ot++)Rt=Bt[ot],Ft?e.texSubImage2D(3553,ot,0,0,yt,Lt,Rt):e.texImage2D(3553,ot,It,yt,Lt,Rt);I.generateMipmaps=!1}else Ft?(Wt&&e.texStorage2D(3553,j,It,tt.width,tt.height),e.texSubImage2D(3553,0,0,0,yt,Lt,tt)):e.texImage2D(3553,0,It,yt,Lt,tt);C(I,wt)&&P(gt),At.__version=_t.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function $(N,I,it){if(I.image.length!==6)return;const gt=K(N,I),xt=I.source;e.bindTexture(34067,N.__webglTexture,33984+it);const _t=n.get(xt);if(xt.version!==_t.__version||gt===!0){e.activeTexture(33984+it),s.pixelStorei(37440,I.flipY),s.pixelStorei(37441,I.premultiplyAlpha),s.pixelStorei(3317,I.unpackAlignment),s.pixelStorei(37443,0);const At=I.isCompressedTexture||I.image[0].isCompressedTexture,H=I.image[0]&&I.image[0].isDataTexture,tt=[];for(let ot=0;ot<6;ot++)!At&&!H?tt[ot]=x(I.image[ot],!1,!0,h):tt[ot]=H?I.image[ot].image:I.image[ot],tt[ot]=Ct(I,tt[ot]);const wt=tt[0],yt=y(wt)||o,Lt=r.convert(I.format,I.encoding),It=r.convert(I.type),Rt=v(I.internalFormat,Lt,It,I.encoding),Bt=o&&I.isVideoTexture!==!0,Ft=_t.__version===void 0||gt===!0;let Wt=w(I,wt,yt);X(34067,I,yt);let j;if(At){Bt&&Ft&&e.texStorage2D(34067,Wt,Rt,wt.width,wt.height);for(let ot=0;ot<6;ot++){j=tt[ot].mipmaps;for(let mt=0;mt<j.length;mt++){const Et=j[mt];I.format!==Je?Lt!==null?Bt?e.compressedTexSubImage2D(34069+ot,mt,0,0,Et.width,Et.height,Lt,Et.data):e.compressedTexImage2D(34069+ot,mt,Rt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?e.texSubImage2D(34069+ot,mt,0,0,Et.width,Et.height,Lt,It,Et.data):e.texImage2D(34069+ot,mt,Rt,Et.width,Et.height,0,Lt,It,Et.data)}}}else{j=I.mipmaps,Bt&&Ft&&(j.length>0&&Wt++,e.texStorage2D(34067,Wt,Rt,tt[0].width,tt[0].height));for(let ot=0;ot<6;ot++)if(H){Bt?e.texSubImage2D(34069+ot,0,0,0,tt[ot].width,tt[ot].height,Lt,It,tt[ot].data):e.texImage2D(34069+ot,0,Rt,tt[ot].width,tt[ot].height,0,Lt,It,tt[ot].data);for(let mt=0;mt<j.length;mt++){const Pt=j[mt].image[ot].image;Bt?e.texSubImage2D(34069+ot,mt+1,0,0,Pt.width,Pt.height,Lt,It,Pt.data):e.texImage2D(34069+ot,mt+1,Rt,Pt.width,Pt.height,0,Lt,It,Pt.data)}}else{Bt?e.texSubImage2D(34069+ot,0,0,0,Lt,It,tt[ot]):e.texImage2D(34069+ot,0,Rt,Lt,It,tt[ot]);for(let mt=0;mt<j.length;mt++){const Et=j[mt];Bt?e.texSubImage2D(34069+ot,mt+1,0,0,Lt,It,Et.image[ot]):e.texImage2D(34069+ot,mt+1,Rt,Lt,It,Et.image[ot])}}}C(I,yt)&&P(34067),_t.__version=xt.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function Z(N,I,it,gt,xt){const _t=r.convert(it.format,it.encoding),At=r.convert(it.type),H=v(it.internalFormat,_t,At,it.encoding);n.get(I).__hasExternalTextures||(xt===32879||xt===35866?e.texImage3D(xt,0,H,I.width,I.height,I.depth,0,_t,At,null):e.texImage2D(xt,0,H,I.width,I.height,0,_t,At,null)),e.bindFramebuffer(36160,N),ft(I)?u.framebufferTexture2DMultisampleEXT(36160,gt,xt,n.get(it).__webglTexture,0,rt(I)):(xt===3553||xt>=34069&&xt<=34074)&&s.framebufferTexture2D(36160,gt,xt,n.get(it).__webglTexture,0),e.bindFramebuffer(36160,null)}function at(N,I,it){if(s.bindRenderbuffer(36161,N),I.depthBuffer&&!I.stencilBuffer){let gt=33189;if(it||ft(I)){const xt=I.depthTexture;xt&&xt.isDepthTexture&&(xt.type===Pn?gt=36012:xt.type===qn&&(gt=33190));const _t=rt(I);ft(I)?u.renderbufferStorageMultisampleEXT(36161,_t,gt,I.width,I.height):s.renderbufferStorageMultisample(36161,_t,gt,I.width,I.height)}else s.renderbufferStorage(36161,gt,I.width,I.height);s.framebufferRenderbuffer(36160,36096,36161,N)}else if(I.depthBuffer&&I.stencilBuffer){const gt=rt(I);it&&ft(I)===!1?s.renderbufferStorageMultisample(36161,gt,35056,I.width,I.height):ft(I)?u.renderbufferStorageMultisampleEXT(36161,gt,35056,I.width,I.height):s.renderbufferStorage(36161,34041,I.width,I.height),s.framebufferRenderbuffer(36160,33306,36161,N)}else{const gt=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let xt=0;xt<gt.length;xt++){const _t=gt[xt],At=r.convert(_t.format,_t.encoding),H=r.convert(_t.type),tt=v(_t.internalFormat,At,H,_t.encoding),wt=rt(I);it&&ft(I)===!1?s.renderbufferStorageMultisample(36161,wt,tt,I.width,I.height):ft(I)?u.renderbufferStorageMultisampleEXT(36161,wt,tt,I.width,I.height):s.renderbufferStorage(36161,tt,I.width,I.height)}}s.bindRenderbuffer(36161,null)}function J(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),Y(I.depthTexture,0);const gt=n.get(I.depthTexture).__webglTexture,xt=rt(I);if(I.depthTexture.format===$n)ft(I)?u.framebufferTexture2DMultisampleEXT(36160,36096,3553,gt,0,xt):s.framebufferTexture2D(36160,36096,3553,gt,0);else if(I.depthTexture.format===Jn)ft(I)?u.framebufferTexture2DMultisampleEXT(36160,33306,3553,gt,0,xt):s.framebufferTexture2D(36160,33306,3553,gt,0);else throw new Error("Unknown depthTexture format")}function st(N){const I=n.get(N),it=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");J(I.__webglFramebuffer,N)}else if(it){I.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)e.bindFramebuffer(36160,I.__webglFramebuffer[gt]),I.__webglDepthbuffer[gt]=s.createRenderbuffer(),at(I.__webglDepthbuffer[gt],N,!1)}else e.bindFramebuffer(36160,I.__webglFramebuffer),I.__webglDepthbuffer=s.createRenderbuffer(),at(I.__webglDepthbuffer,N,!1);e.bindFramebuffer(36160,null)}function ht(N,I,it){const gt=n.get(N);I!==void 0&&Z(gt.__webglFramebuffer,N,N.texture,36064,3553),it!==void 0&&st(N)}function dt(N){const I=N.texture,it=n.get(N),gt=n.get(I);N.addEventListener("dispose",A),N.isWebGLMultipleRenderTargets!==!0&&(gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture()),gt.__version=I.version,a.memory.textures++);const xt=N.isWebGLCubeRenderTarget===!0,_t=N.isWebGLMultipleRenderTargets===!0,At=y(N)||o;if(xt){it.__webglFramebuffer=[];for(let H=0;H<6;H++)it.__webglFramebuffer[H]=s.createFramebuffer()}else{if(it.__webglFramebuffer=s.createFramebuffer(),_t)if(i.drawBuffers){const H=N.texture;for(let tt=0,wt=H.length;tt<wt;tt++){const yt=n.get(H[tt]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&N.samples>0&&ft(N)===!1){const H=_t?I:[I];it.__webglMultisampledFramebuffer=s.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(36160,it.__webglMultisampledFramebuffer);for(let tt=0;tt<H.length;tt++){const wt=H[tt];it.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(36161,it.__webglColorRenderbuffer[tt]);const yt=r.convert(wt.format,wt.encoding),Lt=r.convert(wt.type),It=v(wt.internalFormat,yt,Lt,wt.encoding,N.isXRRenderTarget===!0),Rt=rt(N);s.renderbufferStorageMultisample(36161,Rt,It,N.width,N.height),s.framebufferRenderbuffer(36160,36064+tt,36161,it.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(36161,null),N.depthBuffer&&(it.__webglDepthRenderbuffer=s.createRenderbuffer(),at(it.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(36160,null)}}if(xt){e.bindTexture(34067,gt.__webglTexture),X(34067,I,At);for(let H=0;H<6;H++)Z(it.__webglFramebuffer[H],N,I,36064,34069+H);C(I,At)&&P(34067),e.unbindTexture()}else if(_t){const H=N.texture;for(let tt=0,wt=H.length;tt<wt;tt++){const yt=H[tt],Lt=n.get(yt);e.bindTexture(3553,Lt.__webglTexture),X(3553,yt,At),Z(it.__webglFramebuffer,N,yt,36064+tt,3553),C(yt,At)&&P(3553)}e.unbindTexture()}else{let H=3553;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(o?H=N.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(H,gt.__webglTexture),X(H,I,At),Z(it.__webglFramebuffer,N,I,36064,H),C(I,At)&&P(H),e.unbindTexture()}N.depthBuffer&&st(N)}function lt(N){const I=y(N)||o,it=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let gt=0,xt=it.length;gt<xt;gt++){const _t=it[gt];if(C(_t,I)){const At=N.isWebGLCubeRenderTarget?34067:3553,H=n.get(_t).__webglTexture;e.bindTexture(At,H),P(At),e.unbindTexture()}}}function Mt(N){if(o&&N.samples>0&&ft(N)===!1){const I=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],it=N.width,gt=N.height;let xt=16384;const _t=[],At=N.stencilBuffer?33306:36096,H=n.get(N),tt=N.isWebGLMultipleRenderTargets===!0;if(tt)for(let wt=0;wt<I.length;wt++)e.bindFramebuffer(36160,H.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+wt,36161,null),e.bindFramebuffer(36160,H.__webglFramebuffer),s.framebufferTexture2D(36009,36064+wt,3553,null,0);e.bindFramebuffer(36008,H.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,H.__webglFramebuffer);for(let wt=0;wt<I.length;wt++){_t.push(36064+wt),N.depthBuffer&&_t.push(At);const yt=H.__ignoreDepthValues!==void 0?H.__ignoreDepthValues:!1;if(yt===!1&&(N.depthBuffer&&(xt|=256),N.stencilBuffer&&(xt|=1024)),tt&&s.framebufferRenderbuffer(36008,36064,36161,H.__webglColorRenderbuffer[wt]),yt===!0&&(s.invalidateFramebuffer(36008,[At]),s.invalidateFramebuffer(36009,[At])),tt){const Lt=n.get(I[wt]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,Lt,0)}s.blitFramebuffer(0,0,it,gt,0,0,it,gt,xt,9728),d&&s.invalidateFramebuffer(36008,_t)}if(e.bindFramebuffer(36008,null),e.bindFramebuffer(36009,null),tt)for(let wt=0;wt<I.length;wt++){e.bindFramebuffer(36160,H.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+wt,36161,H.__webglColorRenderbuffer[wt]);const yt=n.get(I[wt]).__webglTexture;e.bindFramebuffer(36160,H.__webglFramebuffer),s.framebufferTexture2D(36009,36064+wt,3553,yt,0)}e.bindFramebuffer(36009,H.__webglMultisampledFramebuffer)}}function rt(N){return Math.min(f,N.samples)}function ft(N){const I=n.get(N);return o&&N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Tt(N){const I=a.render.frame;m.get(N)!==I&&(m.set(N,I),N.update())}function Ct(N,I){const it=N.encoding,gt=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===so||it!==an&&(it===Zt?o===!1?t.has("EXT_sRGB")===!0&&gt===Je?(N.format=so,N.minFilter=He,N.generateMipmaps=!1):I=Kl.sRGBToLinear(I):(gt!==Je||xt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",it)),I}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=Y,this.setTexture2DArray=D,this.setTexture3D=U,this.setTextureCube=q,this.rebindTextures=ht,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=ft}function Xm(s,t,e){const n=e.isWebGL2;function i(r,a=null){let o;if(r===Yn)return 5121;if(r===yh)return 32819;if(r===bh)return 32820;if(r===vh)return 5120;if(r===_h)return 5122;if(r===ql)return 5123;if(r===Mh)return 5124;if(r===qn)return 5125;if(r===Pn)return 5126;if(r===cs)return n?5131:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Sh)return 6406;if(r===Je)return 6408;if(r===jl)return 6409;if(r===wh)return 6410;if(r===$n)return 6402;if(r===Jn)return 34041;if(r===so)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===$l)return 6403;if(r===Th)return 36244;if(r===Eh)return 33319;if(r===Ah)return 33320;if(r===Ch)return 36249;if(r===fr||r===dr||r===pr||r===mr)if(a===Zt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===fr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===fr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===dr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===mr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ta||r===ea||r===na||r===ia)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ta)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ea)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===na)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ia)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Lh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===sa||r===ra)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===sa)return a===Zt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ra)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===oa||r===aa||r===la||r===ca||r===ha||r===ua||r===fa||r===da||r===pa||r===ma||r===ga||r===xa||r===va||r===_a)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===oa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===aa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===la)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ca)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ha)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ua)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===da)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ma)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ga)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===va)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_a)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===gr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===gr)return a===Zt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(r===Ph||r===Ma||r===ya||r===ba)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===gr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Ma)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ya)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ba)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===jn?n?34042:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class qm extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ze extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jm={type:"move"};class Br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const p of t.hand.values()){const g=e.getJointPose(p,n),M=this._getHandJoint(h,p);g!==null&&(M.matrix.fromArray(g.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.jointRadius=g.radius),M.visible=g!==null}const c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class uc extends Me{constructor(t,e,n,i,r,a,o,l,h,c){if(c=c!==void 0?c:$n,c!==$n&&c!==Jn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===$n&&(n=qn),n===void 0&&c===Jn&&(n=jn),super(null,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ce,this.minFilter=l!==void 0?l:ce,this.flipY=!1,this.generateMipmaps=!1}}class $m extends ti{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,m=null;const p=e.getContextAttributes();let g=null,M=null;const _=[],x=[],y=new Set,T=new Map,C=new Oe;C.layers.enable(1),C.viewport=new te;const P=new Oe;P.layers.enable(2),P.viewport=new te;const v=[C,P],w=new qm;w.layers.enable(1),w.layers.enable(2);let S=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let q=_[U];return q===void 0&&(q=new Br,_[U]=q),q.getTargetRaySpace()},this.getControllerGrip=function(U){let q=_[U];return q===void 0&&(q=new Br,_[U]=q),q.getGripSpace()},this.getHand=function(U){let q=_[U];return q===void 0&&(q=new Br,_[U]=q),q.getHandSpace()};function A(U){const q=x.indexOf(U.inputSource);if(q===-1)return;const z=_[q];z!==void 0&&z.dispatchEvent({type:U.type,data:U.inputSource})}function E(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",E),i.removeEventListener("inputsourceschange",L);for(let U=0;U<_.length;U++){const q=x[U];q!==null&&(x[U]=null,_[U].disconnect(q))}S=null,R=null,t.setRenderTarget(g),d=null,u=null,f=null,i=null,M=null,D.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(U){h=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",E),i.addEventListener("inputsourceschange",L),p.xrCompatible!==!0&&await e.makeXRCompatible(),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const q={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:d}),M=new Xe(d.framebufferWidth,d.framebufferHeight,{format:Je,type:Yn,encoding:t.outputEncoding,stencilBuffer:p.stencil})}else{let q=null,z=null,O=null;p.depth&&(O=p.stencil?35056:33190,q=p.stencil?Jn:$n,z=p.stencil?jn:qn);const X={colorFormat:32856,depthFormat:O,scaleFactor:r};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer(X),i.updateRenderState({layers:[u]}),M=new Xe(u.textureWidth,u.textureHeight,{format:Je,type:Yn,depthTexture:new uc(u.textureWidth,u.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:p.stencil,encoding:t.outputEncoding,samples:p.antialias?4:0});const K=t.properties.get(M);K.__ignoreDepthValues=u.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),D.setContext(i),D.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function L(U){for(let q=0;q<U.removed.length;q++){const z=U.removed[q],O=x.indexOf(z);O>=0&&(x[O]=null,_[O].disconnect(z))}for(let q=0;q<U.added.length;q++){const z=U.added[q];let O=x.indexOf(z);if(O===-1){for(let K=0;K<_.length;K++)if(K>=x.length){x.push(z),O=K;break}else if(x[K]===null){x[K]=z,O=K;break}if(O===-1)break}const X=_[O];X&&X.connect(z)}}const k=new B,b=new B;function V(U,q,z){k.setFromMatrixPosition(q.matrixWorld),b.setFromMatrixPosition(z.matrixWorld);const O=k.distanceTo(b),X=q.projectionMatrix.elements,K=z.projectionMatrix.elements,Q=X[14]/(X[10]-1),$=X[14]/(X[10]+1),Z=(X[9]+1)/X[5],at=(X[9]-1)/X[5],J=(X[8]-1)/X[0],st=(K[8]+1)/K[0],ht=Q*J,dt=Q*st,lt=O/(-J+st),Mt=lt*-J;q.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Mt),U.translateZ(lt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert();const rt=Q+lt,ft=$+lt,Tt=ht-Mt,Ct=dt+(O-Mt),N=Z*$/ft*rt,I=at*$/ft*rt;U.projectionMatrix.makePerspective(Tt,Ct,N,I,rt,ft)}function G(U,q){q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;w.near=P.near=C.near=U.near,w.far=P.far=C.far=U.far,(S!==w.near||R!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),S=w.near,R=w.far);const q=U.parent,z=w.cameras;G(w,q);for(let X=0;X<z.length;X++)G(z[X],q);w.matrixWorld.decompose(w.position,w.quaternion,w.scale),U.matrix.copy(w.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);const O=U.children;for(let X=0,K=O.length;X<K;X++)O[X].updateMatrixWorld(!0);z.length===2?V(w,C,P):w.projectionMatrix.copy(C.projectionMatrix)},this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.getPlanes=function(){return y};let W=null;function Y(U,q){if(c=q.getViewerPose(h||a),m=q,c!==null){const z=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let O=!1;z.length!==w.cameras.length&&(w.cameras.length=0,O=!0);for(let X=0;X<z.length;X++){const K=z[X];let Q=null;if(d!==null)Q=d.getViewport(K);else{const Z=f.getViewSubImage(u,K);Q=Z.viewport,X===0&&(t.setRenderTargetTextures(M,Z.colorTexture,u.ignoreDepthValues?void 0:Z.depthStencilTexture),t.setRenderTarget(M))}let $=v[X];$===void 0&&($=new Oe,$.layers.enable(X),$.viewport=new te,v[X]=$),$.matrix.fromArray(K.transform.matrix),$.projectionMatrix.fromArray(K.projectionMatrix),$.viewport.set(Q.x,Q.y,Q.width,Q.height),X===0&&w.matrix.copy($.matrix),O===!0&&w.cameras.push($)}}for(let z=0;z<_.length;z++){const O=x[z],X=_[z];O!==null&&X!==void 0&&X.update(O,q,h||a)}if(W&&W(U,q),q.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:q.detectedPlanes});let z=null;for(const O of y)q.detectedPlanes.has(O)||(z===null&&(z=[]),z.push(O));if(z!==null)for(const O of z)y.delete(O),T.delete(O),n.dispatchEvent({type:"planeremoved",data:O});for(const O of q.detectedPlanes)if(!y.has(O))y.add(O),T.set(O,q.lastChangedTime),n.dispatchEvent({type:"planeadded",data:O});else{const X=T.get(O);O.lastChangedTime>X&&(T.set(O,O.lastChangedTime),n.dispatchEvent({type:"planechanged",data:O}))}}m=null}const D=new oc;D.setAnimationLoop(Y),this.setAnimationLoop=function(U){W=U},this.dispose=function(){}}}function Zm(s,t){function e(p,g){g.color.getRGB(p.fogColor.value,ic(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,M,_,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?i(p,g):g.isMeshToonMaterial?(i(p,g),c(p,g)):g.isMeshPhongMaterial?(i(p,g),h(p,g)):g.isMeshStandardMaterial?(i(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,x)):g.isMeshMatcapMaterial?(i(p,g),d(p,g)):g.isMeshDepthMaterial?i(p,g):g.isMeshDistanceMaterial?(i(p,g),m(p,g)):g.isMeshNormalMaterial?i(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?o(p,g,M,_):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function i(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.bumpMap&&(p.bumpMap.value=g.bumpMap,p.bumpScale.value=g.bumpScale,g.side===Re&&(p.bumpScale.value*=-1)),g.displacementMap&&(p.displacementMap.value=g.displacementMap,p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap),g.normalMap&&(p.normalMap.value=g.normalMap,p.normalScale.value.copy(g.normalScale),g.side===Re&&p.normalScale.value.negate()),g.specularMap&&(p.specularMap.value=g.specularMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=t.get(g).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;const y=s.useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*y}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity);let _;g.map?_=g.map:g.specularMap?_=g.specularMap:g.displacementMap?_=g.displacementMap:g.normalMap?_=g.normalMap:g.bumpMap?_=g.bumpMap:g.roughnessMap?_=g.roughnessMap:g.metalnessMap?_=g.metalnessMap:g.alphaMap?_=g.alphaMap:g.emissiveMap?_=g.emissiveMap:g.clearcoatMap?_=g.clearcoatMap:g.clearcoatNormalMap?_=g.clearcoatNormalMap:g.clearcoatRoughnessMap?_=g.clearcoatRoughnessMap:g.iridescenceMap?_=g.iridescenceMap:g.iridescenceThicknessMap?_=g.iridescenceThicknessMap:g.specularIntensityMap?_=g.specularIntensityMap:g.specularColorMap?_=g.specularColorMap:g.transmissionMap?_=g.transmissionMap:g.thicknessMap?_=g.thicknessMap:g.sheenColorMap?_=g.sheenColorMap:g.sheenRoughnessMap&&(_=g.sheenRoughnessMap),_!==void 0&&(_.isWebGLRenderTarget&&(_=_.texture),_.matrixAutoUpdate===!0&&_.updateMatrix(),p.uvTransform.value.copy(_.matrix));let x;g.aoMap?x=g.aoMap:g.lightMap&&(x=g.lightMap),x!==void 0&&(x.isWebGLRenderTarget&&(x=x.texture),x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uv2Transform.value.copy(x.matrix))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function o(p,g,M,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=_*.5,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x;g.map?x=g.map:g.alphaMap&&(x=g.alphaMap),x!==void 0&&(x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uvTransform.value.copy(x.matrix))}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M;g.map?M=g.map:g.alphaMap&&(M=g.alphaMap),M!==void 0&&(M.matrixAutoUpdate===!0&&M.updateMatrix(),p.uvTransform.value.copy(M.matrix))}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function c(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.roughness.value=g.roughness,p.metalness.value=g.metalness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap),g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap),t.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap)),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap),g.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),p.clearcoatNormalMap.value=g.clearcoatNormalMap,g.side===Re&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap)),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap)}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){p.referencePosition.value.copy(g.referencePosition),p.nearDistance.value=g.nearDistance,p.farDistance.value=g.farDistance}return{refreshFogUniforms:e,refreshMaterialUniforms:n}}function Ym(s,t,e,n){let i={},r={},a=[];const o=e.isWebGL2?s.getParameter(35375):0;function l(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function h(_,x){let y=i[_.id];y===void 0&&(m(_),y=c(_),i[_.id]=y,_.addEventListener("dispose",g));const T=x.program;n.updateUBOMapping(_,T);const C=t.render.frame;r[_.id]!==C&&(u(_),r[_.id]=C)}function c(_){const x=f();_.__bindingPointIndex=x;const y=s.createBuffer(),T=_.__size,C=_.usage;return s.bindBuffer(35345,y),s.bufferData(35345,T,C),s.bindBuffer(35345,null),s.bindBufferBase(35345,x,y),y}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const x=i[_.id],y=_.uniforms,T=_.__cache;s.bindBuffer(35345,x);for(let C=0,P=y.length;C<P;C++){const v=y[C];if(d(v,C,T)===!0){const w=v.__offset,S=Array.isArray(v.value)?v.value:[v.value];let R=0;for(let A=0;A<S.length;A++){const E=S[A],L=p(E);typeof E=="number"?(v.__data[0]=E,s.bufferSubData(35345,w+R,v.__data)):E.isMatrix3?(v.__data[0]=E.elements[0],v.__data[1]=E.elements[1],v.__data[2]=E.elements[2],v.__data[3]=E.elements[0],v.__data[4]=E.elements[3],v.__data[5]=E.elements[4],v.__data[6]=E.elements[5],v.__data[7]=E.elements[0],v.__data[8]=E.elements[6],v.__data[9]=E.elements[7],v.__data[10]=E.elements[8],v.__data[11]=E.elements[0]):(E.toArray(v.__data,R),R+=L.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,w,v.__data)}}s.bindBuffer(35345,null)}function d(_,x,y){const T=_.value;if(y[x]===void 0){if(typeof T=="number")y[x]=T;else{const C=Array.isArray(T)?T:[T],P=[];for(let v=0;v<C.length;v++)P.push(C[v].clone());y[x]=P}return!0}else if(typeof T=="number"){if(y[x]!==T)return y[x]=T,!0}else{const C=Array.isArray(y[x])?y[x]:[y[x]],P=Array.isArray(T)?T:[T];for(let v=0;v<C.length;v++){const w=C[v];if(w.equals(P[v])===!1)return w.copy(P[v]),!0}}return!1}function m(_){const x=_.uniforms;let y=0;const T=16;let C=0;for(let P=0,v=x.length;P<v;P++){const w=x[P],S={boundary:0,storage:0},R=Array.isArray(w.value)?w.value:[w.value];for(let A=0,E=R.length;A<E;A++){const L=R[A],k=p(L);S.boundary+=k.boundary,S.storage+=k.storage}if(w.__data=new Float32Array(S.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=y,P>0){C=y%T;const A=T-C;C!==0&&A-S.boundary<0&&(y+=T-C,w.__offset=y)}y+=S.storage}return C=y%T,C>0&&(y+=T-C),_.__size=y,_.__cache={},this}function p(_){const x={boundary:0,storage:0};return typeof _=="number"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function M(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:h,dispose:M}}function Jm(){const s=us("canvas");return s.style.display="block",s}function Lo(s={}){this.isWebGLRenderer=!0;const t=s.canvas!==void 0?s.canvas:Jm(),e=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,a=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,o=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,l=s.powerPreference!==void 0?s.powerPreference:"default",h=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let c;e!==null?c=e.getContextAttributes().alpha:c=s.alpha!==void 0?s.alpha:!1;let f=null,u=null;const d=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=an,this.useLegacyLights=!0,this.toneMapping=bn,this.toneMappingExposure=1;const p=this;let g=!1,M=0,_=0,x=null,y=-1,T=null;const C=new te,P=new te;let v=null,w=t.width,S=t.height,R=1,A=null,E=null;const L=new te(0,0,w,S),k=new te(0,0,w,S);let b=!1;const V=new Eo;let G=!1,W=!1,Y=null;const D=new Kt,U=new B,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function z(){return x===null?R:1}let O=e;function X(F,nt){for(let ct=0;ct<F.length;ct++){const et=F[ct],ut=t.getContext(et,nt);if(ut!==null)return ut}return null}try{const F={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xo}`),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",Rt,!1),O===null){const nt=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&nt.shift(),O=X(nt,F),O===null)throw X(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let K,Q,$,Z,at,J,st,ht,dt,lt,Mt,rt,ft,Tt,Ct,N,I,it,gt,xt,_t,At,H,tt;function wt(){K=new cp(O),Q=new ip(O,K,s),K.init(Q),At=new Xm(O,K,Q),$=new Hm(O,K,Q),Z=new fp,at=new Lm,J=new Wm(O,K,$,at,Q,At,Z),st=new rp(p),ht=new lp(p),dt=new Mu(O,Q),H=new ep(O,K,dt,Q),lt=new hp(O,dt,Z,H),Mt=new gp(O,lt,dt,Z),gt=new mp(O,Q,J),N=new sp(at),rt=new Cm(p,st,ht,K,Q,H,N),ft=new Zm(p,at),Tt=new Rm,Ct=new Fm(K,Q),it=new tp(p,st,ht,$,Mt,c,a),I=new Vm(p,Mt,Q),tt=new Ym(O,Z,Q,$),xt=new np(O,K,Z,Q),_t=new up(O,K,Z,Q),Z.programs=rt.programs,p.capabilities=Q,p.extensions=K,p.properties=at,p.renderLists=Tt,p.shadowMap=I,p.state=$,p.info=Z}wt();const yt=new $m(p,O);this.xr=yt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const F=K.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=K.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(F){F!==void 0&&(R=F,this.setSize(w,S,!1))},this.getSize=function(F){return F.set(w,S)},this.setSize=function(F,nt,ct=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=F,S=nt,t.width=Math.floor(F*R),t.height=Math.floor(nt*R),ct===!0&&(t.style.width=F+"px",t.style.height=nt+"px"),this.setViewport(0,0,F,nt)},this.getDrawingBufferSize=function(F){return F.set(w*R,S*R).floor()},this.setDrawingBufferSize=function(F,nt,ct){w=F,S=nt,R=ct,t.width=Math.floor(F*ct),t.height=Math.floor(nt*ct),this.setViewport(0,0,F,nt)},this.getCurrentViewport=function(F){return F.copy(C)},this.getViewport=function(F){return F.copy(L)},this.setViewport=function(F,nt,ct,et){F.isVector4?L.set(F.x,F.y,F.z,F.w):L.set(F,nt,ct,et),$.viewport(C.copy(L).multiplyScalar(R).floor())},this.getScissor=function(F){return F.copy(k)},this.setScissor=function(F,nt,ct,et){F.isVector4?k.set(F.x,F.y,F.z,F.w):k.set(F,nt,ct,et),$.scissor(P.copy(k).multiplyScalar(R).floor())},this.getScissorTest=function(){return b},this.setScissorTest=function(F){$.setScissorTest(b=F)},this.setOpaqueSort=function(F){A=F},this.setTransparentSort=function(F){E=F},this.getClearColor=function(F){return F.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(F=!0,nt=!0,ct=!0){let et=0;F&&(et|=16384),nt&&(et|=256),ct&&(et|=1024),O.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",Rt,!1),Tt.dispose(),Ct.dispose(),at.dispose(),st.dispose(),ht.dispose(),Mt.dispose(),H.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",mt),yt.removeEventListener("sessionend",Et),Y&&(Y.dispose(),Y=null),Pt.stop()};function Lt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;const F=Z.autoReset,nt=I.enabled,ct=I.autoUpdate,et=I.needsUpdate,ut=I.type;wt(),Z.autoReset=F,I.enabled=nt,I.autoUpdate=ct,I.needsUpdate=et,I.type=ut}function Rt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Bt(F){const nt=F.target;nt.removeEventListener("dispose",Bt),Ft(nt)}function Ft(F){Wt(F),at.remove(F)}function Wt(F){const nt=at.get(F).programs;nt!==void 0&&(nt.forEach(function(ct){rt.releaseProgram(ct)}),F.isShaderMaterial&&rt.releaseShaderCache(F))}this.renderBufferDirect=function(F,nt,ct,et,ut,kt){nt===null&&(nt=q);const Nt=ut.isMesh&&ut.matrixWorld.determinant()<0,Ut=Gc(F,nt,ct,et,ut);$.setMaterial(et,Nt);let Gt=ct.index,$t=1;et.wireframe===!0&&(Gt=lt.getWireframeAttribute(ct),$t=2);const Xt=ct.drawRange,qt=ct.attributes.position;let se=Xt.start*$t,Ie=(Xt.start+Xt.count)*$t;kt!==null&&(se=Math.max(se,kt.start*$t),Ie=Math.min(Ie,(kt.start+kt.count)*$t)),Gt!==null?(se=Math.max(se,0),Ie=Math.min(Ie,Gt.count)):qt!=null&&(se=Math.max(se,0),Ie=Math.min(Ie,qt.count));const cn=Ie-se;if(cn<0||cn===1/0)return;H.setup(ut,et,Ut,ct,Gt);let zn,re=xt;if(Gt!==null&&(zn=dt.get(Gt),re=_t,re.setIndex(zn)),ut.isMesh)et.wireframe===!0?($.setLineWidth(et.wireframeLinewidth*z()),re.setMode(1)):re.setMode(4);else if(ut.isLine){let jt=et.linewidth;jt===void 0&&(jt=1),$.setLineWidth(jt*z()),ut.isLineSegments?re.setMode(1):ut.isLineLoop?re.setMode(2):re.setMode(3)}else ut.isPoints?re.setMode(0):ut.isSprite&&re.setMode(4);if(ut.isInstancedMesh)re.renderInstances(se,cn,ut.count);else if(ct.isInstancedBufferGeometry){const jt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ar=Math.min(ct.instanceCount,jt);re.renderInstances(se,cn,ar)}else re.render(se,cn)},this.compile=function(F,nt){function ct(et,ut,kt){et.transparent===!0&&et.side===Mn&&et.forceSinglePass===!1?(et.side=Re,et.needsUpdate=!0,Be(et,ut,kt),et.side=wn,et.needsUpdate=!0,Be(et,ut,kt),et.side=Mn):Be(et,ut,kt)}u=Ct.get(F),u.init(),m.push(u),F.traverseVisible(function(et){et.isLight&&et.layers.test(nt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),u.setupLights(p.useLegacyLights),F.traverse(function(et){const ut=et.material;if(ut)if(Array.isArray(ut))for(let kt=0;kt<ut.length;kt++){const Nt=ut[kt];ct(Nt,F,et)}else ct(ut,F,et)}),m.pop(),u=null};let j=null;function ot(F){j&&j(F)}function mt(){Pt.stop()}function Et(){Pt.start()}const Pt=new oc;Pt.setAnimationLoop(ot),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(F){j=F,yt.setAnimationLoop(F),F===null?Pt.stop():Pt.start()},yt.addEventListener("sessionstart",mt),yt.addEventListener("sessionend",Et),this.render=function(F,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(nt),nt=yt.getCamera()),F.isScene===!0&&F.onBeforeRender(p,F,nt,x),u=Ct.get(F,m.length),u.init(),m.push(u),D.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),V.setFromProjectionMatrix(D),W=this.localClippingEnabled,G=N.init(this.clippingPlanes,W),f=Tt.get(F,d.length),f.init(),d.push(f),Yt(F,nt,0,p.sortObjects),f.finish(),p.sortObjects===!0&&f.sort(A,E),G===!0&&N.beginShadows();const ct=u.state.shadowsArray;if(I.render(ct,F,nt),G===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(f,F),u.setupLights(p.useLegacyLights),nt.isArrayCamera){const et=nt.cameras;for(let ut=0,kt=et.length;ut<kt;ut++){const Nt=et[ut];fe(f,F,Nt,Nt.viewport)}}else fe(f,F,nt);x!==null&&(J.updateMultisampleRenderTarget(x),J.updateRenderTargetMipmap(x)),F.isScene===!0&&F.onAfterRender(p,F,nt),H.resetDefaultState(),y=-1,T=null,m.pop(),m.length>0?u=m[m.length-1]:u=null,d.pop(),d.length>0?f=d[d.length-1]:f=null};function Yt(F,nt,ct,et){if(F.visible===!1)return;if(F.layers.test(nt.layers)){if(F.isGroup)ct=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(nt);else if(F.isLight)u.pushLight(F),F.castShadow&&u.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||V.intersectsSprite(F)){et&&U.setFromMatrixPosition(F.matrixWorld).applyMatrix4(D);const Nt=Mt.update(F),Ut=F.material;Ut.visible&&f.push(F,Nt,Ut,ct,U.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(F.isSkinnedMesh&&F.skeleton.frame!==Z.render.frame&&(F.skeleton.update(),F.skeleton.frame=Z.render.frame),!F.frustumCulled||V.intersectsObject(F))){et&&U.setFromMatrixPosition(F.matrixWorld).applyMatrix4(D);const Nt=Mt.update(F),Ut=F.material;if(Array.isArray(Ut)){const Gt=Nt.groups;for(let $t=0,Xt=Gt.length;$t<Xt;$t++){const qt=Gt[$t],se=Ut[qt.materialIndex];se&&se.visible&&f.push(F,Nt,se,ct,U.z,qt)}}else Ut.visible&&f.push(F,Nt,Ut,ct,U.z,null)}}const kt=F.children;for(let Nt=0,Ut=kt.length;Nt<Ut;Nt++)Yt(kt[Nt],nt,ct,et)}function fe(F,nt,ct,et){const ut=F.opaque,kt=F.transmissive,Nt=F.transparent;u.setupLightsView(ct),G===!0&&N.setGlobalState(p.clippingPlanes,ct),kt.length>0&&be(ut,nt,ct),et&&$.viewport(C.copy(et)),ut.length>0&&Qe(ut,nt,ct),kt.length>0&&Qe(kt,nt,ct),Nt.length>0&&Qe(Nt,nt,ct),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function be(F,nt,ct){const et=Q.isWebGL2;Y===null&&(Y=new Xe(1024,1024,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?cs:Yn,minFilter:ls,samples:et&&r===!0?4:0}));const ut=p.getRenderTarget();p.setRenderTarget(Y),p.clear();const kt=p.toneMapping;p.toneMapping=bn,Qe(F,nt,ct),p.toneMapping=kt,J.updateMultisampleRenderTarget(Y),J.updateRenderTargetMipmap(Y),p.setRenderTarget(ut)}function Qe(F,nt,ct){const et=nt.isScene===!0?nt.overrideMaterial:null;for(let ut=0,kt=F.length;ut<kt;ut++){const Nt=F[ut],Ut=Nt.object,Gt=Nt.geometry,$t=et===null?Nt.material:et,Xt=Nt.group;Ut.layers.test(ct.layers)&&ie(Ut,nt,ct,Gt,$t,Xt)}}function ie(F,nt,ct,et,ut,kt){F.onBeforeRender(p,nt,ct,et,ut,kt),F.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ut.onBeforeRender(p,nt,ct,et,F,kt),ut.transparent===!0&&ut.side===Mn&&ut.forceSinglePass===!1?(ut.side=Re,ut.needsUpdate=!0,p.renderBufferDirect(ct,nt,et,ut,F,kt),ut.side=wn,ut.needsUpdate=!0,p.renderBufferDirect(ct,nt,et,ut,F,kt),ut.side=Mn):p.renderBufferDirect(ct,nt,et,ut,F,kt),F.onAfterRender(p,nt,ct,et,ut,kt)}function Be(F,nt,ct){nt.isScene!==!0&&(nt=q);const et=at.get(F),ut=u.state.lights,kt=u.state.shadowsArray,Nt=ut.state.version,Ut=rt.getParameters(F,ut.state,kt,nt,ct),Gt=rt.getProgramCacheKey(Ut);let $t=et.programs;et.environment=F.isMeshStandardMaterial?nt.environment:null,et.fog=nt.fog,et.envMap=(F.isMeshStandardMaterial?ht:st).get(F.envMap||et.environment),$t===void 0&&(F.addEventListener("dispose",Bt),$t=new Map,et.programs=$t);let Xt=$t.get(Gt);if(Xt!==void 0){if(et.currentProgram===Xt&&et.lightsStateVersion===Nt)return tn(F,Ut),Xt}else Ut.uniforms=rt.getUniforms(F),F.onBuild(ct,Ut,p),F.onBeforeCompile(Ut,p),Xt=rt.acquireProgram(Ut,Gt),$t.set(Gt,Xt),et.uniforms=Ut.uniforms;const qt=et.uniforms;(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(qt.clippingPlanes=N.uniform),tn(F,Ut),et.needsLights=Hc(F),et.lightsStateVersion=Nt,et.needsLights&&(qt.ambientLightColor.value=ut.state.ambient,qt.lightProbe.value=ut.state.probe,qt.directionalLights.value=ut.state.directional,qt.directionalLightShadows.value=ut.state.directionalShadow,qt.spotLights.value=ut.state.spot,qt.spotLightShadows.value=ut.state.spotShadow,qt.rectAreaLights.value=ut.state.rectArea,qt.ltc_1.value=ut.state.rectAreaLTC1,qt.ltc_2.value=ut.state.rectAreaLTC2,qt.pointLights.value=ut.state.point,qt.pointLightShadows.value=ut.state.pointShadow,qt.hemisphereLights.value=ut.state.hemi,qt.directionalShadowMap.value=ut.state.directionalShadowMap,qt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,qt.spotShadowMap.value=ut.state.spotShadowMap,qt.spotLightMatrix.value=ut.state.spotLightMatrix,qt.spotLightMap.value=ut.state.spotLightMap,qt.pointShadowMap.value=ut.state.pointShadowMap,qt.pointShadowMatrix.value=ut.state.pointShadowMatrix);const se=Xt.getUniforms(),Ie=$s.seqWithValue(se.seq,qt);return et.currentProgram=Xt,et.uniformsList=Ie,Xt}function tn(F,nt){const ct=at.get(F);ct.outputEncoding=nt.outputEncoding,ct.instancing=nt.instancing,ct.skinning=nt.skinning,ct.morphTargets=nt.morphTargets,ct.morphNormals=nt.morphNormals,ct.morphColors=nt.morphColors,ct.morphTargetsCount=nt.morphTargetsCount,ct.numClippingPlanes=nt.numClippingPlanes,ct.numIntersection=nt.numClipIntersection,ct.vertexAlphas=nt.vertexAlphas,ct.vertexTangents=nt.vertexTangents,ct.toneMapping=nt.toneMapping}function Gc(F,nt,ct,et,ut){nt.isScene!==!0&&(nt=q),J.resetTextureUnits();const kt=nt.fog,Nt=et.isMeshStandardMaterial?nt.environment:null,Ut=x===null?p.outputEncoding:x.isXRRenderTarget===!0?x.texture.encoding:an,Gt=(et.isMeshStandardMaterial?ht:st).get(et.envMap||Nt),$t=et.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Xt=!!et.normalMap&&!!ct.attributes.tangent,qt=!!ct.morphAttributes.position,se=!!ct.morphAttributes.normal,Ie=!!ct.morphAttributes.color,cn=et.toneMapped?p.toneMapping:bn,zn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,re=zn!==void 0?zn.length:0,jt=at.get(et),ar=u.state.lights;if(G===!0&&(W===!0||F!==T)){const ze=F===T&&et.id===y;N.setState(et,F,ze)}let de=!1;et.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==ar.state.version||jt.outputEncoding!==Ut||ut.isInstancedMesh&&jt.instancing===!1||!ut.isInstancedMesh&&jt.instancing===!0||ut.isSkinnedMesh&&jt.skinning===!1||!ut.isSkinnedMesh&&jt.skinning===!0||jt.envMap!==Gt||et.fog===!0&&jt.fog!==kt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==N.numPlanes||jt.numIntersection!==N.numIntersection)||jt.vertexAlphas!==$t||jt.vertexTangents!==Xt||jt.morphTargets!==qt||jt.morphNormals!==se||jt.morphColors!==Ie||jt.toneMapping!==cn||Q.isWebGL2===!0&&jt.morphTargetsCount!==re)&&(de=!0):(de=!0,jt.__version=et.version);let kn=jt.currentProgram;de===!0&&(kn=Be(et,nt,ut));let Xo=!1,Ii=!1,lr=!1;const Se=kn.getUniforms(),Nn=jt.uniforms;if($.useProgram(kn.program)&&(Xo=!0,Ii=!0,lr=!0),et.id!==y&&(y=et.id,Ii=!0),Xo||T!==F){if(Se.setValue(O,"projectionMatrix",F.projectionMatrix),Q.logarithmicDepthBuffer&&Se.setValue(O,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),T!==F&&(T=F,Ii=!0,lr=!0),et.isShaderMaterial||et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshStandardMaterial||et.envMap){const ze=Se.map.cameraPosition;ze!==void 0&&ze.setValue(O,U.setFromMatrixPosition(F.matrixWorld))}(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Se.setValue(O,"isOrthographic",F.isOrthographicCamera===!0),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial||et.isShadowMaterial||ut.isSkinnedMesh)&&Se.setValue(O,"viewMatrix",F.matrixWorldInverse)}if(ut.isSkinnedMesh){Se.setOptional(O,ut,"bindMatrix"),Se.setOptional(O,ut,"bindMatrixInverse");const ze=ut.skeleton;ze&&(Q.floatVertexTextures?(ze.boneTexture===null&&ze.computeBoneTexture(),Se.setValue(O,"boneTexture",ze.boneTexture,J),Se.setValue(O,"boneTextureSize",ze.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const cr=ct.morphAttributes;if((cr.position!==void 0||cr.normal!==void 0||cr.color!==void 0&&Q.isWebGL2===!0)&&gt.update(ut,ct,kn),(Ii||jt.receiveShadow!==ut.receiveShadow)&&(jt.receiveShadow=ut.receiveShadow,Se.setValue(O,"receiveShadow",ut.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Nn.envMap.value=Gt,Nn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Ii&&(Se.setValue(O,"toneMappingExposure",p.toneMappingExposure),jt.needsLights&&Vc(Nn,lr),kt&&et.fog===!0&&ft.refreshFogUniforms(Nn,kt),ft.refreshMaterialUniforms(Nn,et,R,S,Y),$s.upload(O,jt.uniformsList,Nn,J)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&($s.upload(O,jt.uniformsList,Nn,J),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Se.setValue(O,"center",ut.center),Se.setValue(O,"modelViewMatrix",ut.modelViewMatrix),Se.setValue(O,"normalMatrix",ut.normalMatrix),Se.setValue(O,"modelMatrix",ut.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const ze=et.uniformsGroups;for(let hr=0,Wc=ze.length;hr<Wc;hr++)if(Q.isWebGL2){const qo=ze[hr];tt.update(qo,kn),tt.bind(qo,kn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return kn}function Vc(F,nt){F.ambientLightColor.needsUpdate=nt,F.lightProbe.needsUpdate=nt,F.directionalLights.needsUpdate=nt,F.directionalLightShadows.needsUpdate=nt,F.pointLights.needsUpdate=nt,F.pointLightShadows.needsUpdate=nt,F.spotLights.needsUpdate=nt,F.spotLightShadows.needsUpdate=nt,F.rectAreaLights.needsUpdate=nt,F.hemisphereLights.needsUpdate=nt}function Hc(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(F,nt,ct){at.get(F.texture).__webglTexture=nt,at.get(F.depthTexture).__webglTexture=ct;const et=at.get(F);et.__hasExternalTextures=!0,et.__hasExternalTextures&&(et.__autoAllocateDepthBuffer=ct===void 0,et.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,nt){const ct=at.get(F);ct.__webglFramebuffer=nt,ct.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(F,nt=0,ct=0){x=F,M=nt,_=ct;let et=!0,ut=null,kt=!1,Nt=!1;if(F){const Gt=at.get(F);Gt.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(36160,null),et=!1):Gt.__webglFramebuffer===void 0?J.setupRenderTarget(F):Gt.__hasExternalTextures&&J.rebindTextures(F,at.get(F.texture).__webglTexture,at.get(F.depthTexture).__webglTexture);const $t=F.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Nt=!0);const Xt=at.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(ut=Xt[nt],kt=!0):Q.isWebGL2&&F.samples>0&&J.useMultisampledRTT(F)===!1?ut=at.get(F).__webglMultisampledFramebuffer:ut=Xt,C.copy(F.viewport),P.copy(F.scissor),v=F.scissorTest}else C.copy(L).multiplyScalar(R).floor(),P.copy(k).multiplyScalar(R).floor(),v=b;if($.bindFramebuffer(36160,ut)&&Q.drawBuffers&&et&&$.drawBuffers(F,ut),$.viewport(C),$.scissor(P),$.setScissorTest(v),kt){const Gt=at.get(F.texture);O.framebufferTexture2D(36160,36064,34069+nt,Gt.__webglTexture,ct)}else if(Nt){const Gt=at.get(F.texture),$t=nt||0;O.framebufferTextureLayer(36160,36064,Gt.__webglTexture,ct||0,$t)}y=-1},this.readRenderTargetPixels=function(F,nt,ct,et,ut,kt,Nt){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=at.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){$.bindFramebuffer(36160,Ut);try{const Gt=F.texture,$t=Gt.format,Xt=Gt.type;if($t!==Je&&At.convert($t)!==O.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const qt=Xt===cs&&(K.has("EXT_color_buffer_half_float")||Q.isWebGL2&&K.has("EXT_color_buffer_float"));if(Xt!==Yn&&At.convert(Xt)!==O.getParameter(35738)&&!(Xt===Pn&&(Q.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=F.width-et&&ct>=0&&ct<=F.height-ut&&O.readPixels(nt,ct,et,ut,At.convert($t),At.convert(Xt),kt)}finally{const Gt=x!==null?at.get(x).__webglFramebuffer:null;$.bindFramebuffer(36160,Gt)}}},this.copyFramebufferToTexture=function(F,nt,ct=0){const et=Math.pow(2,-ct),ut=Math.floor(nt.image.width*et),kt=Math.floor(nt.image.height*et);J.setTexture2D(nt,0),O.copyTexSubImage2D(3553,ct,0,0,F.x,F.y,ut,kt),$.unbindTexture()},this.copyTextureToTexture=function(F,nt,ct,et=0){const ut=nt.image.width,kt=nt.image.height,Nt=At.convert(ct.format),Ut=At.convert(ct.type);J.setTexture2D(ct,0),O.pixelStorei(37440,ct.flipY),O.pixelStorei(37441,ct.premultiplyAlpha),O.pixelStorei(3317,ct.unpackAlignment),nt.isDataTexture?O.texSubImage2D(3553,et,F.x,F.y,ut,kt,Nt,Ut,nt.image.data):nt.isCompressedTexture?O.compressedTexSubImage2D(3553,et,F.x,F.y,nt.mipmaps[0].width,nt.mipmaps[0].height,Nt,nt.mipmaps[0].data):O.texSubImage2D(3553,et,F.x,F.y,Nt,Ut,nt.image),et===0&&ct.generateMipmaps&&O.generateMipmap(3553),$.unbindTexture()},this.copyTextureToTexture3D=function(F,nt,ct,et,ut=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const kt=F.max.x-F.min.x+1,Nt=F.max.y-F.min.y+1,Ut=F.max.z-F.min.z+1,Gt=At.convert(et.format),$t=At.convert(et.type);let Xt;if(et.isData3DTexture)J.setTexture3D(et,0),Xt=32879;else if(et.isDataArrayTexture)J.setTexture2DArray(et,0),Xt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(37440,et.flipY),O.pixelStorei(37441,et.premultiplyAlpha),O.pixelStorei(3317,et.unpackAlignment);const qt=O.getParameter(3314),se=O.getParameter(32878),Ie=O.getParameter(3316),cn=O.getParameter(3315),zn=O.getParameter(32877),re=ct.isCompressedTexture?ct.mipmaps[0]:ct.image;O.pixelStorei(3314,re.width),O.pixelStorei(32878,re.height),O.pixelStorei(3316,F.min.x),O.pixelStorei(3315,F.min.y),O.pixelStorei(32877,F.min.z),ct.isDataTexture||ct.isData3DTexture?O.texSubImage3D(Xt,ut,nt.x,nt.y,nt.z,kt,Nt,Ut,Gt,$t,re.data):ct.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(Xt,ut,nt.x,nt.y,nt.z,kt,Nt,Ut,Gt,re.data)):O.texSubImage3D(Xt,ut,nt.x,nt.y,nt.z,kt,Nt,Ut,Gt,$t,re),O.pixelStorei(3314,qt),O.pixelStorei(32878,se),O.pixelStorei(3316,Ie),O.pixelStorei(3315,cn),O.pixelStorei(32877,zn),ut===0&&et.generateMipmaps&&O.generateMipmap(Xt),$.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?J.setTextureCube(F,0):F.isData3DTexture?J.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?J.setTexture2DArray(F,0):J.setTexture2D(F,0),$.unbindTexture()},this.resetState=function(){M=0,_=0,x=null,$.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(Lo.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(s){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!s}}});class Km extends Lo{}Km.prototype.isWebGL1Renderer=!0;class Po{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new Po(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}class fc extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(t){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=t}}class dc extends Me{constructor(t=null,e=1,n=1,i,r,a,o,l,h=ce,c=ce,f,u){super(null,a,o,l,h,c,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qm extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const sl=new B,rl=new B,ol=new Kt,Gr=new wo,Ns=new nr;class t0 extends ge{constructor(t=new ye,e=new Qm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)sl.fromBufferAttribute(e,i-1),rl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(i),Ns.radius+=r,t.ray.intersectsSphere(Ns)===!1)return;ol.copy(i).invert(),Gr.copy(t.ray).applyMatrix4(ol);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new B,c=new B,f=new B,u=new B,d=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){const M=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let x=M,y=_-1;x<y;x+=d){const T=m.getX(x),C=m.getX(x+1);if(h.fromBufferAttribute(g,T),c.fromBufferAttribute(g,C),Gr.distanceSqToSegment(h,c,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const v=t.ray.origin.distanceTo(u);v<t.near||v>t.far||e.push({distance:v,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const M=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let x=M,y=_-1;x<y;x+=d){if(h.fromBufferAttribute(g,x),c.fromBufferAttribute(g,x+1),Gr.distanceSqToSegment(h,c,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const C=t.ray.origin.distanceTo(u);C<t.near||C>t.far||e.push({distance:C,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const al=new B,ll=new B;class Kx extends t0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)al.fromBufferAttribute(e,i),ll.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+al.distanceTo(ll);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ro extends Me{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const c=n[i],u=n[i+1]-c,d=(a-c)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new pt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new B,i=[],r=[],a=[],o=new B,l=new Kt;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(le(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Do extends ln{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new pt,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class e0 extends Do{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Io(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){i(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+f)+(l-o)/f;u*=c,d*=c,i(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Fs=new B,Vr=new Io,Hr=new Io,Wr=new Io;class n0 extends ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%r]:(Fs.subVectors(i[0],i[1]).add(i[0]),h=Fs);const f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?c=i[(o+2)%r]:(Fs.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Fs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);p<1e-4&&(p=1),m<1e-4&&(m=p),g<1e-4&&(g=p),Vr.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,m,p,g),Hr.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,m,p,g),Wr.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,m,p,g)}else this.curveType==="catmullrom"&&(Vr.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),Hr.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),Wr.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return n.set(Vr.calc(l),Hr.calc(l),Wr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cl(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function i0(s,t){const e=1-s;return e*e*t}function s0(s,t){return 2*(1-s)*s*t}function r0(s,t){return s*s*t}function ts(s,t,e,n){return i0(s,t)+s0(s,e)+r0(s,n)}function o0(s,t){const e=1-s;return e*e*e*t}function a0(s,t){const e=1-s;return 3*e*e*s*t}function l0(s,t){return 3*(1-s)*s*s*t}function c0(s,t){return s*s*s*t}function es(s,t,e,n,i){return o0(s,t)+a0(s,e)+l0(s,n)+c0(s,i)}class pc extends ln{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(es(t,i.x,r.x,a.x,o.x),es(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class h0 extends ln{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(es(t,i.x,r.x,a.x,o.x),es(t,i.y,r.y,a.y,o.y),es(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zo extends ln{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class u0 extends ln{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mc extends ln{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ts(t,i.x,r.x,a.x),ts(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class f0 extends ln{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ts(t,i.x,r.x,a.x),ts(t,i.y,r.y,a.y),ts(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gc extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],h=i[a],c=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(cl(o,l.x,h.x,c.x,f.x),cl(o,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var xc=Object.freeze({__proto__:null,ArcCurve:e0,CatmullRomCurve3:n0,CubicBezierCurve:pc,CubicBezierCurve3:h0,EllipseCurve:Do,LineCurve:zo,LineCurve3:u0,QuadraticBezierCurve:mc,QuadraticBezierCurve3:f0,SplineCurve:gc});class d0 extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new zo(e,t))}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new xc[i.type]().fromJSON(i))}return this}}class co extends d0{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new zo(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new mc(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new pc(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const h=new Do(t,e,n,i,r,a,o,l);if(this.curves.length>0){const f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ti extends ye{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const c=[],f=[],u=[],d=[];let m=0;const p=[],g=n/2;let M=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function _(){const y=new B,T=new B;let C=0;const P=(e-t)/n;for(let v=0;v<=r;v++){const w=[],S=v/r,R=S*(e-t)+t;for(let A=0;A<=i;A++){const E=A/i,L=E*l+o,k=Math.sin(L),b=Math.cos(L);T.x=R*k,T.y=-S*n+g,T.z=R*b,f.push(T.x,T.y,T.z),y.set(k,P,b).normalize(),u.push(y.x,y.y,y.z),d.push(E,1-S),w.push(m++)}p.push(w)}for(let v=0;v<i;v++)for(let w=0;w<r;w++){const S=p[w][v],R=p[w+1][v],A=p[w+1][v+1],E=p[w][v+1];c.push(S,R,E),c.push(R,A,E),C+=6}h.addGroup(M,C,0),M+=C}function x(y){const T=m,C=new pt,P=new B;let v=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let A=1;A<=i;A++)f.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),m++;const R=m;for(let A=0;A<=i;A++){const L=A/i*l+o,k=Math.cos(L),b=Math.sin(L);P.x=w*b,P.y=g*S,P.z=w*k,f.push(P.x,P.y,P.z),u.push(0,S,0),C.x=k*.5+.5,C.y=b*.5*S+.5,d.push(C.x,C.y),m++}for(let A=0;A<i;A++){const E=T+A,L=R+A;y===!0?c.push(L,L+1,E):c.push(L+1,L,E),v+=3}h.addGroup(M,v,y===!0?1:2),M+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ko extends Ti{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ko(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class No extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),h(n),c(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new B,y=new B,T=new B;for(let C=0;C<e.length;C+=3)d(e[C+0],x),d(e[C+1],y),d(e[C+2],T),l(x,y,T,_)}function l(_,x,y,T){const C=T+1,P=[];for(let v=0;v<=C;v++){P[v]=[];const w=_.clone().lerp(y,v/C),S=x.clone().lerp(y,v/C),R=C-v;for(let A=0;A<=R;A++)A===0&&v===C?P[v][A]=w:P[v][A]=w.clone().lerp(S,A/R)}for(let v=0;v<C;v++)for(let w=0;w<2*(C-v)-1;w++){const S=Math.floor(w/2);w%2===0?(u(P[v][S+1]),u(P[v+1][S]),u(P[v][S])):(u(P[v][S+1]),u(P[v+1][S+1]),u(P[v+1][S]))}}function h(_){const x=new B;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function c(){const _=new B;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const y=g(_)/2/Math.PI+.5,T=M(_)/Math.PI+.5;a.push(y,1-T)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){const x=a[_+0],y=a[_+2],T=a[_+4],C=Math.max(x,y,T),P=Math.min(x,y,T);C>.9&&P<.1&&(x<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,x){const y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function m(){const _=new B,x=new B,y=new B,T=new B,C=new pt,P=new pt,v=new pt;for(let w=0,S=0;w<r.length;w+=9,S+=6){_.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),C.set(a[S+0],a[S+1]),P.set(a[S+2],a[S+3]),v.set(a[S+4],a[S+5]),T.copy(_).add(x).add(y).divideScalar(3);const R=g(T);p(C,S+0,_,R),p(P,S+2,x,R),p(v,S+4,y,R)}}function p(_,x,y,T){T<0&&_.x===1&&(a[x]=_.x-1),y.x===0&&y.z===0&&(a[x]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function M(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.vertices,t.indices,t.radius,t.details)}}const Os=new B,Us=new B,Xr=new B,Bs=new on;class Qx extends ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(Si*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],f=new Array(3),u={},d=[];for(let m=0;m<l;m+=3){a?(h[0]=a.getX(m),h[1]=a.getX(m+1),h[2]=a.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);const{a:p,b:g,c:M}=Bs;if(p.fromBufferAttribute(o,h[0]),g.fromBufferAttribute(o,h[1]),M.fromBufferAttribute(o,h[2]),Bs.getNormal(Xr),f[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,f[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[2]=`${Math.round(M.x*i)},${Math.round(M.y*i)},${Math.round(M.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){const x=(_+1)%3,y=f[_],T=f[x],C=Bs[c[_]],P=Bs[c[x]],v=`${y}_${T}`,w=`${T}_${y}`;w in u&&u[w]?(Xr.dot(u[w].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(P.x,P.y,P.z)),u[w]=null):v in u||(u[v]={index0:h[_],index1:h[x],normal:Xr.clone()})}}for(const m in u)if(u[m]){const{index0:p,index1:g}=u[m];Os.fromBufferAttribute(o,p),Us.fromBufferAttribute(o,g),d.push(Os.x,Os.y,Os.z),d.push(Us.x,Us.y,Us.z)}this.setAttribute("position",new Qt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Js extends co{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new co().fromJSON(i))}return this}}const p0={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=vc(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,f,u,d;if(n&&(r=_0(s,t,r,e)),s.length>80*e){o=h=s[0],l=c=s[1];for(let m=e;m<i;m+=e)f=s[m],u=s[m+1],f<o&&(o=f),u<l&&(l=u),f>h&&(h=f),u>c&&(c=u);d=Math.max(h-o,c-l),d=d!==0?32767/d:0}return fs(r,a,e,o,l,d,0),a}};function vc(s,t,e,n,i){let r,a;if(i===P0(s,t,e,n)>0)for(r=t;r<e;r+=n)a=hl(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=hl(r,s[r],s[r+1],a);return a&&or(a,a.next)&&(ps(a),a=a.next),a}function Qn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(or(e,e.next)||ne(e.prev,e,e.next)===0)){if(ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&w0(s,n,i,r);let o=s,l,h;for(;s.prev!==s.next;){if(l=s.prev,h=s.next,r?g0(s,n,i,r):m0(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),ps(s),s=h.next,o=h.next;continue}if(s=h,s===o){a?a===1?(s=x0(Qn(s),t,e),fs(s,t,e,n,i,r,2)):a===2&&v0(s,t,e,n,i,r):fs(Qn(s),t,e,n,i,r,1);break}}}function m0(s){const t=s.prev,e=s,n=s.next;if(ne(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=i<r?i<a?i:a:r<a?r:a,f=o<l?o<h?o:h:l<h?l:h,u=i>r?i>a?i:a:r>a?r:a,d=o>l?o>h?o:h:l>h?l:h;let m=n.next;for(;m!==t;){if(m.x>=c&&m.x<=u&&m.y>=f&&m.y<=d&&Mi(i,o,r,l,a,h,m.x,m.y)&&ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function g0(s,t,e,n){const i=s.prev,r=s,a=s.next;if(ne(i,r,a)>=0)return!1;const o=i.x,l=r.x,h=a.x,c=i.y,f=r.y,u=a.y,d=o<l?o<h?o:h:l<h?l:h,m=c<f?c<u?c:u:f<u?f:u,p=o>l?o>h?o:h:l>h?l:h,g=c>f?c>u?c:u:f>u?f:u,M=ho(d,m,t,e,n),_=ho(p,g,t,e,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=M&&y&&y.z<=_;){if(x.x>=d&&x.x<=p&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Mi(o,c,l,f,h,u,x.x,x.y)&&ne(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=p&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Mi(o,c,l,f,h,u,y.x,y.y)&&ne(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=M;){if(x.x>=d&&x.x<=p&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Mi(o,c,l,f,h,u,x.x,x.y)&&ne(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=p&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Mi(o,c,l,f,h,u,y.x,y.y)&&ne(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function x0(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!or(i,r)&&_c(i,n,n.next,r)&&ds(i,r)&&ds(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ps(n),ps(n.next),n=s=r),n=n.next}while(n!==s);return Qn(n)}function v0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&A0(a,o)){let l=Mc(a,o);a=Qn(a,a.next),l=Qn(l,l.next),fs(a,t,e,n,i,r,0),fs(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function _0(s,t,e,n){const i=[];let r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,h=vc(s,o,l,n,!1),h===h.next&&(h.steiner=!0),i.push(E0(h));for(i.sort(M0),r=0;r<i.length;r++)e=y0(i[r],e);return e}function M0(s,t){return s.x-t.x}function y0(s,t){const e=b0(s,t);if(!e)return t;const n=Mc(e,s);return Qn(n,n.next),Qn(e,e.next)}function b0(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,h=i.y;let c=1/0,f;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Mi(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),ds(e,s)&&(f<c||f===c&&(e.x>i.x||e.x===i.x&&S0(i,e)))&&(i=e,c=f)),e=e.next;while(e!==o);return i}function S0(s,t){return ne(s.prev,s,t.prev)<0&&ne(t.next,s,s.next)<0}function w0(s,t,e,n){let i=s;do i.z===0&&(i.z=ho(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,T0(i)}function T0(s){let t,e,n,i,r,a,o,l,h=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,h*=2}while(a>1);return s}function ho(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function E0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function A0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!C0(s,t)&&(ds(s,t)&&ds(t,s)&&L0(s,t)&&(ne(s.prev,s,t.prev)||ne(s,t.prev,t))||or(s,t)&&ne(s.prev,s,s.next)>0&&ne(t.prev,t,t.next)>0)}function ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function or(s,t){return s.x===t.x&&s.y===t.y}function _c(s,t,e,n){const i=Vs(ne(s,t,e)),r=Vs(ne(s,t,n)),a=Vs(ne(e,n,s)),o=Vs(ne(e,n,t));return!!(i!==r&&a!==o||i===0&&Gs(s,e,t)||r===0&&Gs(s,n,t)||a===0&&Gs(e,s,n)||o===0&&Gs(e,t,n))}function Gs(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Vs(s){return s>0?1:s<0?-1:0}function C0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&_c(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ds(s,t){return ne(s.prev,s,s.next)<0?ne(s,t,s.next)>=0&&ne(s,s.prev,t)>=0:ne(s,t,s.prev)<0||ne(s,s.next,t)<0}function L0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Mc(s,t){const e=new uo(s.i,s.x,s.y),n=new uo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hl(s,t,e,n){const i=new uo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ps(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function uo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function P0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class ns{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ns.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];ul(t),fl(n,t);let a=t.length;e.forEach(ul);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,fl(n,e[l]);const o=p0.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ul(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function fl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class is extends ye{constructor(t=new Js([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];a(h)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const M=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:R0;let x,y=!1,T,C,P,v;M&&(x=M.getSpacedPoints(c),y=!0,u=!1,T=M.computeFrenetFrames(c,!1),C=new B,P=new B,v=new B),u||(g=0,d=0,m=0,p=0);const w=o.extractPoints(h);let S=w.shape;const R=w.holes;if(!ns.isClockWise(S)){S=S.reverse();for(let J=0,st=R.length;J<st;J++){const ht=R[J];ns.isClockWise(ht)&&(R[J]=ht.reverse())}}const E=ns.triangulateShape(S,R),L=S;for(let J=0,st=R.length;J<st;J++){const ht=R[J];S=S.concat(ht)}function k(J,st,ht){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,ht)}const b=S.length,V=E.length;function G(J,st,ht){let dt,lt,Mt;const rt=J.x-st.x,ft=J.y-st.y,Tt=ht.x-J.x,Ct=ht.y-J.y,N=rt*rt+ft*ft,I=rt*Ct-ft*Tt;if(Math.abs(I)>Number.EPSILON){const it=Math.sqrt(N),gt=Math.sqrt(Tt*Tt+Ct*Ct),xt=st.x-ft/it,_t=st.y+rt/it,At=ht.x-Ct/gt,H=ht.y+Tt/gt,tt=((At-xt)*Ct-(H-_t)*Tt)/(rt*Ct-ft*Tt);dt=xt+rt*tt-J.x,lt=_t+ft*tt-J.y;const wt=dt*dt+lt*lt;if(wt<=2)return new pt(dt,lt);Mt=Math.sqrt(wt/2)}else{let it=!1;rt>Number.EPSILON?Tt>Number.EPSILON&&(it=!0):rt<-Number.EPSILON?Tt<-Number.EPSILON&&(it=!0):Math.sign(ft)===Math.sign(Ct)&&(it=!0),it?(dt=-ft,lt=rt,Mt=Math.sqrt(N)):(dt=rt,lt=ft,Mt=Math.sqrt(N/2))}return new pt(dt/Mt,lt/Mt)}const W=[];for(let J=0,st=L.length,ht=st-1,dt=J+1;J<st;J++,ht++,dt++)ht===st&&(ht=0),dt===st&&(dt=0),W[J]=G(L[J],L[ht],L[dt]);const Y=[];let D,U=W.concat();for(let J=0,st=R.length;J<st;J++){const ht=R[J];D=[];for(let dt=0,lt=ht.length,Mt=lt-1,rt=dt+1;dt<lt;dt++,Mt++,rt++)Mt===lt&&(Mt=0),rt===lt&&(rt=0),D[dt]=G(ht[dt],ht[Mt],ht[rt]);Y.push(D),U=U.concat(D)}for(let J=0;J<g;J++){const st=J/g,ht=d*Math.cos(st*Math.PI/2),dt=m*Math.sin(st*Math.PI/2)+p;for(let lt=0,Mt=L.length;lt<Mt;lt++){const rt=k(L[lt],W[lt],dt);K(rt.x,rt.y,-ht)}for(let lt=0,Mt=R.length;lt<Mt;lt++){const rt=R[lt];D=Y[lt];for(let ft=0,Tt=rt.length;ft<Tt;ft++){const Ct=k(rt[ft],D[ft],dt);K(Ct.x,Ct.y,-ht)}}}const q=m+p;for(let J=0;J<b;J++){const st=u?k(S[J],U[J],q):S[J];y?(P.copy(T.normals[0]).multiplyScalar(st.x),C.copy(T.binormals[0]).multiplyScalar(st.y),v.copy(x[0]).add(P).add(C),K(v.x,v.y,v.z)):K(st.x,st.y,0)}for(let J=1;J<=c;J++)for(let st=0;st<b;st++){const ht=u?k(S[st],U[st],q):S[st];y?(P.copy(T.normals[J]).multiplyScalar(ht.x),C.copy(T.binormals[J]).multiplyScalar(ht.y),v.copy(x[J]).add(P).add(C),K(v.x,v.y,v.z)):K(ht.x,ht.y,f/c*J)}for(let J=g-1;J>=0;J--){const st=J/g,ht=d*Math.cos(st*Math.PI/2),dt=m*Math.sin(st*Math.PI/2)+p;for(let lt=0,Mt=L.length;lt<Mt;lt++){const rt=k(L[lt],W[lt],dt);K(rt.x,rt.y,f+ht)}for(let lt=0,Mt=R.length;lt<Mt;lt++){const rt=R[lt];D=Y[lt];for(let ft=0,Tt=rt.length;ft<Tt;ft++){const Ct=k(rt[ft],D[ft],dt);y?K(Ct.x,Ct.y+x[c-1].y,x[c-1].x+ht):K(Ct.x,Ct.y,f+ht)}}}z(),O();function z(){const J=i.length/3;if(u){let st=0,ht=b*st;for(let dt=0;dt<V;dt++){const lt=E[dt];Q(lt[2]+ht,lt[1]+ht,lt[0]+ht)}st=c+g*2,ht=b*st;for(let dt=0;dt<V;dt++){const lt=E[dt];Q(lt[0]+ht,lt[1]+ht,lt[2]+ht)}}else{for(let st=0;st<V;st++){const ht=E[st];Q(ht[2],ht[1],ht[0])}for(let st=0;st<V;st++){const ht=E[st];Q(ht[0]+b*c,ht[1]+b*c,ht[2]+b*c)}}n.addGroup(J,i.length/3-J,0)}function O(){const J=i.length/3;let st=0;X(L,st),st+=L.length;for(let ht=0,dt=R.length;ht<dt;ht++){const lt=R[ht];X(lt,st),st+=lt.length}n.addGroup(J,i.length/3-J,1)}function X(J,st){let ht=J.length;for(;--ht>=0;){const dt=ht;let lt=ht-1;lt<0&&(lt=J.length-1);for(let Mt=0,rt=c+g*2;Mt<rt;Mt++){const ft=b*Mt,Tt=b*(Mt+1),Ct=st+dt+ft,N=st+lt+ft,I=st+lt+Tt,it=st+dt+Tt;$(Ct,N,I,it)}}}function K(J,st,ht){l.push(J),l.push(st),l.push(ht)}function Q(J,st,ht){Z(J),Z(st),Z(ht);const dt=i.length/3,lt=_.generateTopUV(n,i,dt-3,dt-2,dt-1);at(lt[0]),at(lt[1]),at(lt[2])}function $(J,st,ht,dt){Z(J),Z(st),Z(dt),Z(st),Z(ht),Z(dt);const lt=i.length/3,Mt=_.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);at(Mt[0]),at(Mt[1]),at(Mt[3]),at(Mt[1]),at(Mt[2]),at(Mt[3])}function Z(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function at(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return D0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xc[i.type]().fromJSON(i)),new is(n,t.options)}}const R0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[i*3],c=t[i*3+1];return[new pt(r,a),new pt(o,l),new pt(h,c)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],m=t[i*3+2],p=t[r*3],g=t[r*3+1],M=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new pt(a,1-l),new pt(h,1-f),new pt(u,1-m),new pt(p,1-M)]:[new pt(o,1-l),new pt(c,1-f),new pt(d,1-m),new pt(g,1-M)]}};function D0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Fo extends No{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fo(t.radius,t.detail)}}class Oo extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],f=new B,u=new B,d=[],m=[],p=[],g=[];for(let M=0;M<=n;M++){const _=[],x=M/n;let y=0;M==0&&a==0?y=.5/e:M==n&&l==Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){const C=T/e;f.x=-t*Math.cos(i+C*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(i+C*r)*Math.sin(a+x*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),p.push(u.x,u.y,u.z),g.push(C+y,1-x),_.push(h++)}c.push(_)}for(let M=0;M<n;M++)for(let _=0;_<e;_++){const x=c[M][_+1],y=c[M][_],T=c[M+1][_],C=c[M+1][_+1];(M!==0||a>0)&&d.push(x,y,C),(M!==n-1||l<Math.PI)&&d.push(y,T,C)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ei extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class I0 extends Ei{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._iridescence=0,this._transmission=0,this.setValues(t)}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class z0 extends ni{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}const Ks={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class k0{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){const f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){const d=h[f],m=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null}}}const N0=new k0;class Uo{constructor(t){this.manager=t!==void 0?t:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}const mn={};class F0 extends Error{constructor(t,e){super(t),this.response=e}}class t1 extends Uo{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ks.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(mn[t]!==void 0){mn[t].push({onLoad:e,onProgress:n,onError:i});return}mn[t]=[],mn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=mn[t],f=h.body.getReader(),u=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),d=u?parseInt(u):0,m=d!==0;let p=0;const g=new ReadableStream({start(M){_();function _(){f.read().then(({done:x,value:y})=>{if(x)M.close();else{p+=y.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:p,total:d});for(let C=0,P=c.length;C<P;C++){const v=c[C];v.onProgress&&v.onProgress(T)}M.enqueue(y),_()}})}}});return new Response(g)}else throw new F0(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o===void 0)return h.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return h.arrayBuffer().then(m=>d.decode(m))}}}).then(h=>{Ks.add(t,h);const c=mn[t];delete mn[t];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onLoad&&d.onLoad(h)}}).catch(h=>{const c=mn[t];if(c===void 0)throw this.manager.itemError(t),h;delete mn[t];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onError&&d.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class O0 extends Uo{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ks.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=us("img");function l(){c(),Ks.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(f){c(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class U0 extends Uo{constructor(t){super(t)}load(t,e,n,i){const r=new Me,a=new O0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Bo extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class B0 extends Bo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const qr=new Kt,dl=new B,pl=new B;class yc{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ml=new Kt,Gi=new B,jr=new B;class G0 extends yc{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gi),jr.copy(n.position),jr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(jr),n.updateMatrixWorld(),i.makeTranslation(-Gi.x,-Gi.y,-Gi.z),ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml)}}class bc extends Bo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new G0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class V0 extends yc{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class H0 extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new V0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class W0{constructor(t,e,n=0,i=1/0){this.ray=new wo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return fo(t,this,n,e),n.sort(gl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)fo(t[i],this,n,e);return n.sort(gl),n}}function gl(s,t){return s.distance-t.distance}function fo(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,a=i.length;r<a;r++)fo(i[r],t,e,!0)}}class xl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const vl=new pt;class e1{constructor(t=new pt(1/0,1/0),e=new pt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vl.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vl).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _l=new B,Hs=new B;class n1{constructor(t=new B,e=new B){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){_l.subVectors(t,this.start),Hs.subVectors(this.end,this.start);const n=Hs.dot(Hs);let r=Hs.dot(_l)/n;return e&&(r=le(r,0,1)),r}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const _n=X0();function X0(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,i[l]=-h-1,i[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,i[l]=13,i[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(h&8388608);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function q0(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=le(s,-65504,65504),_n.floatView[0]=s;const t=_n.uint32View[0],e=t>>23&511;return _n.baseTable[e]+((t&8388607)>>_n.shiftTable[e])}function j0(s){const t=s>>10;return _n.uint32View[0]=_n.mantissaTable[_n.offsetTable[t]+(s&1023)]+_n.exponentTable[t],_n.floatView[0]}const i1={toHalfFloat:q0,fromHalfFloat:j0};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xo);const Ml={type:"change"},$r={type:"start"},yl={type:"end"};class $0 extends ti{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:si.ROTATE,TWO:si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(H){H.addEventListener("keydown",Ct),this._domElementKeyEvents=H},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Ct),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Ml),n.update(),r=i.NONE},this.update=function(){const H=new B,tt=new Kn().setFromUnitVectors(t.up,new B(0,1,0)),wt=tt.clone().invert(),yt=new B,Lt=new Kn,It=2*Math.PI;return function(){const Bt=n.object.position;H.copy(Bt).sub(n.target),H.applyQuaternion(tt),o.setFromVector3(H),n.autoRotate&&r===i.NONE&&w(P()),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Ft=n.minAzimuthAngle,Wt=n.maxAzimuthAngle;return isFinite(Ft)&&isFinite(Wt)&&(Ft<-Math.PI?Ft+=It:Ft>Math.PI&&(Ft-=It),Wt<-Math.PI?Wt+=It:Wt>Math.PI&&(Wt-=It),Ft<=Wt?o.theta=Math.max(Ft,Math.min(Wt,o.theta)):o.theta=o.theta>(Ft+Wt)/2?Math.max(Ft,o.theta):Math.min(Wt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),o.radius*=h,o.radius=Math.max(n.minDistance,Math.min(n.maxDistance,o.radius)),n.enableDamping===!0?n.target.addScaledVector(c,n.dampingFactor):n.target.add(c),H.setFromSpherical(o),H.applyQuaternion(wt),Bt.copy(n.target).add(H),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,c.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),c.set(0,0,0)),h=1,f||yt.distanceToSquared(n.object.position)>a||8*(1-Lt.dot(n.object.quaternion))>a?(n.dispatchEvent(Ml),yt.copy(n.object.position),Lt.copy(n.object.quaternion),f=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",it),n.domElement.removeEventListener("pointerdown",ht),n.domElement.removeEventListener("pointercancel",Mt),n.domElement.removeEventListener("wheel",Tt),n.domElement.removeEventListener("pointermove",dt),n.domElement.removeEventListener("pointerup",lt),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Ct),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const a=1e-6,o=new xl,l=new xl;let h=1;const c=new B;let f=!1;const u=new pt,d=new pt,m=new pt,p=new pt,g=new pt,M=new pt,_=new pt,x=new pt,y=new pt,T=[],C={};function P(){return 2*Math.PI/60/60*n.autoRotateSpeed}function v(){return Math.pow(.95,n.zoomSpeed)}function w(H){l.theta-=H}function S(H){l.phi-=H}const R=function(){const H=new B;return function(wt,yt){H.setFromMatrixColumn(yt,0),H.multiplyScalar(-wt),c.add(H)}}(),A=function(){const H=new B;return function(wt,yt){n.screenSpacePanning===!0?H.setFromMatrixColumn(yt,1):(H.setFromMatrixColumn(yt,0),H.crossVectors(n.object.up,H)),H.multiplyScalar(wt),c.add(H)}}(),E=function(){const H=new B;return function(wt,yt){const Lt=n.domElement;if(n.object.isPerspectiveCamera){const It=n.object.position;H.copy(It).sub(n.target);let Rt=H.length();Rt*=Math.tan(n.object.fov/2*Math.PI/180),R(2*wt*Rt/Lt.clientHeight,n.object.matrix),A(2*yt*Rt/Lt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(R(wt*(n.object.right-n.object.left)/n.object.zoom/Lt.clientWidth,n.object.matrix),A(yt*(n.object.top-n.object.bottom)/n.object.zoom/Lt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function L(H){n.object.isPerspectiveCamera?h/=H:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*H)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function k(H){n.object.isPerspectiveCamera?h*=H:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/H)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function b(H){u.set(H.clientX,H.clientY)}function V(H){_.set(H.clientX,H.clientY)}function G(H){p.set(H.clientX,H.clientY)}function W(H){d.set(H.clientX,H.clientY),m.subVectors(d,u).multiplyScalar(n.rotateSpeed);const tt=n.domElement;w(2*Math.PI*m.x/tt.clientHeight),S(2*Math.PI*m.y/tt.clientHeight),u.copy(d),n.update()}function Y(H){x.set(H.clientX,H.clientY),y.subVectors(x,_),y.y>0?L(v()):y.y<0&&k(v()),_.copy(x),n.update()}function D(H){g.set(H.clientX,H.clientY),M.subVectors(g,p).multiplyScalar(n.panSpeed),E(M.x,M.y),p.copy(g),n.update()}function U(H){H.deltaY<0?k(v()):H.deltaY>0&&L(v()),n.update()}function q(H){let tt=!1;switch(H.code){case n.keys.UP:H.ctrlKey||H.metaKey||H.shiftKey?S(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):E(0,n.keyPanSpeed),tt=!0;break;case n.keys.BOTTOM:H.ctrlKey||H.metaKey||H.shiftKey?S(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):E(0,-n.keyPanSpeed),tt=!0;break;case n.keys.LEFT:H.ctrlKey||H.metaKey||H.shiftKey?w(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):E(n.keyPanSpeed,0),tt=!0;break;case n.keys.RIGHT:H.ctrlKey||H.metaKey||H.shiftKey?w(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):E(-n.keyPanSpeed,0),tt=!0;break}tt&&(H.preventDefault(),n.update())}function z(){if(T.length===1)u.set(T[0].pageX,T[0].pageY);else{const H=.5*(T[0].pageX+T[1].pageX),tt=.5*(T[0].pageY+T[1].pageY);u.set(H,tt)}}function O(){if(T.length===1)p.set(T[0].pageX,T[0].pageY);else{const H=.5*(T[0].pageX+T[1].pageX),tt=.5*(T[0].pageY+T[1].pageY);p.set(H,tt)}}function X(){const H=T[0].pageX-T[1].pageX,tt=T[0].pageY-T[1].pageY,wt=Math.sqrt(H*H+tt*tt);_.set(0,wt)}function K(){n.enableZoom&&X(),n.enablePan&&O()}function Q(){n.enableZoom&&X(),n.enableRotate&&z()}function $(H){if(T.length==1)d.set(H.pageX,H.pageY);else{const wt=At(H),yt=.5*(H.pageX+wt.x),Lt=.5*(H.pageY+wt.y);d.set(yt,Lt)}m.subVectors(d,u).multiplyScalar(n.rotateSpeed);const tt=n.domElement;w(2*Math.PI*m.x/tt.clientHeight),S(2*Math.PI*m.y/tt.clientHeight),u.copy(d)}function Z(H){if(T.length===1)g.set(H.pageX,H.pageY);else{const tt=At(H),wt=.5*(H.pageX+tt.x),yt=.5*(H.pageY+tt.y);g.set(wt,yt)}M.subVectors(g,p).multiplyScalar(n.panSpeed),E(M.x,M.y),p.copy(g)}function at(H){const tt=At(H),wt=H.pageX-tt.x,yt=H.pageY-tt.y,Lt=Math.sqrt(wt*wt+yt*yt);x.set(0,Lt),y.set(0,Math.pow(x.y/_.y,n.zoomSpeed)),L(y.y),_.copy(x)}function J(H){n.enableZoom&&at(H),n.enablePan&&Z(H)}function st(H){n.enableZoom&&at(H),n.enableRotate&&$(H)}function ht(H){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(H.pointerId),n.domElement.addEventListener("pointermove",dt),n.domElement.addEventListener("pointerup",lt)),gt(H),H.pointerType==="touch"?N(H):rt(H))}function dt(H){n.enabled!==!1&&(H.pointerType==="touch"?I(H):ft(H))}function lt(H){xt(H),T.length===0&&(n.domElement.releasePointerCapture(H.pointerId),n.domElement.removeEventListener("pointermove",dt),n.domElement.removeEventListener("pointerup",lt)),n.dispatchEvent(yl),r=i.NONE}function Mt(H){xt(H)}function rt(H){let tt;switch(H.button){case 0:tt=n.mouseButtons.LEFT;break;case 1:tt=n.mouseButtons.MIDDLE;break;case 2:tt=n.mouseButtons.RIGHT;break;default:tt=-1}switch(tt){case ii.DOLLY:if(n.enableZoom===!1)return;V(H),r=i.DOLLY;break;case ii.ROTATE:if(H.ctrlKey||H.metaKey||H.shiftKey){if(n.enablePan===!1)return;G(H),r=i.PAN}else{if(n.enableRotate===!1)return;b(H),r=i.ROTATE}break;case ii.PAN:if(H.ctrlKey||H.metaKey||H.shiftKey){if(n.enableRotate===!1)return;b(H),r=i.ROTATE}else{if(n.enablePan===!1)return;G(H),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent($r)}function ft(H){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;W(H);break;case i.DOLLY:if(n.enableZoom===!1)return;Y(H);break;case i.PAN:if(n.enablePan===!1)return;D(H);break}}function Tt(H){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(H.preventDefault(),n.dispatchEvent($r),U(H),n.dispatchEvent(yl))}function Ct(H){n.enabled===!1||n.enablePan===!1||q(H)}function N(H){switch(_t(H),T.length){case 1:switch(n.touches.ONE){case si.ROTATE:if(n.enableRotate===!1)return;z(),r=i.TOUCH_ROTATE;break;case si.PAN:if(n.enablePan===!1)return;O(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case si.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;K(),r=i.TOUCH_DOLLY_PAN;break;case si.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Q(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent($r)}function I(H){switch(_t(H),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;$(H),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Z(H),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;J(H),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;st(H),n.update();break;default:r=i.NONE}}function it(H){n.enabled!==!1&&H.preventDefault()}function gt(H){T.push(H)}function xt(H){delete C[H.pointerId];for(let tt=0;tt<T.length;tt++)if(T[tt].pointerId==H.pointerId){T.splice(tt,1);return}}function _t(H){let tt=C[H.pointerId];tt===void 0&&(tt=new pt,C[H.pointerId]=tt),tt.set(H.pageX,H.pageY)}function At(H){const tt=H.pointerId===T[0].pointerId?T[1]:T[0];return C[tt.pointerId]}n.domElement.addEventListener("contextmenu",it),n.domElement.addEventListener("pointerdown",ht),n.domElement.addEventListener("pointercancel",Mt),n.domElement.addEventListener("wheel",Tt,{passive:!1}),this.update()}}class Z0 extends fc{constructor(){super();const t=new Ke;t.deleteAttribute("uv");const e=new Ei({side:Re}),n=new Ei,i=new bc(16777215,5,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Jt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Jt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Jt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const h=new Jt(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const c=new Jt(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const f=new Jt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const u=new Jt(t,vi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new Jt(t,vi(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const m=new Jt(t,vi(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const p=new Jt(t,vi(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const g=new Jt(t,vi(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const M=new Jt(t,vi(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function vi(s){const t=new gs;return t.color.setScalar(s),t}class Y0{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const J0=new Ao(-1,1,1,-1,0,1),Go=new ye;Go.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3));Go.setAttribute("uv",new Qt([0,2,0,0,2,0],2));class Sc{constructor(t){this._mesh=new Jt(Go,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,J0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class K0{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}dot4(t,e,n,i,r){return t[0]*e+t[1]*n+t[2]*i+t[3]*r}noise(t,e){let n,i,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),h=Math.floor(e+o),c=(3-Math.sqrt(3))/6,f=(l+h)*c,u=l-f,d=h-f,m=t-u,p=e-d;let g,M;m>p?(g=1,M=0):(g=0,M=1);const _=m-g+c,x=p-M+c,y=m-1+2*c,T=p-1+2*c,C=l&255,P=h&255,v=this.perm[C+this.perm[P]]%12,w=this.perm[C+g+this.perm[P+M]]%12,S=this.perm[C+1+this.perm[P+1]]%12;let R=.5-m*m-p*p;R<0?n=0:(R*=R,n=R*R*this.dot(this.grad3[v],m,p));let A=.5-_*_-x*x;A<0?i=0:(A*=A,i=A*A*this.dot(this.grad3[w],_,x));let E=.5-y*y-T*T;return E<0?r=0:(E*=E,r=E*E*this.dot(this.grad3[S],y,T)),70*(n+i+r)}noise3d(t,e,n){let i,r,a,o;const h=(t+e+n)*.3333333333333333,c=Math.floor(t+h),f=Math.floor(e+h),u=Math.floor(n+h),d=1/6,m=(c+f+u)*d,p=c-m,g=f-m,M=u-m,_=t-p,x=e-g,y=n-M;let T,C,P,v,w,S;_>=x?x>=y?(T=1,C=0,P=0,v=1,w=1,S=0):_>=y?(T=1,C=0,P=0,v=1,w=0,S=1):(T=0,C=0,P=1,v=1,w=0,S=1):x<y?(T=0,C=0,P=1,v=0,w=1,S=1):_<y?(T=0,C=1,P=0,v=0,w=1,S=1):(T=0,C=1,P=0,v=1,w=1,S=0);const R=_-T+d,A=x-C+d,E=y-P+d,L=_-v+2*d,k=x-w+2*d,b=y-S+2*d,V=_-1+3*d,G=x-1+3*d,W=y-1+3*d,Y=c&255,D=f&255,U=u&255,q=this.perm[Y+this.perm[D+this.perm[U]]]%12,z=this.perm[Y+T+this.perm[D+C+this.perm[U+P]]]%12,O=this.perm[Y+v+this.perm[D+w+this.perm[U+S]]]%12,X=this.perm[Y+1+this.perm[D+1+this.perm[U+1]]]%12;let K=.6-_*_-x*x-y*y;K<0?i=0:(K*=K,i=K*K*this.dot3(this.grad3[q],_,x,y));let Q=.6-R*R-A*A-E*E;Q<0?r=0:(Q*=Q,r=Q*Q*this.dot3(this.grad3[z],R,A,E));let $=.6-L*L-k*k-b*b;$<0?a=0:($*=$,a=$*$*this.dot3(this.grad3[O],L,k,b));let Z=.6-V*V-G*G-W*W;return Z<0?o=0:(Z*=Z,o=Z*Z*this.dot3(this.grad3[X],V,G,W)),32*(i+r+a+o)}noise4d(t,e,n,i){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let c,f,u,d,m;const p=(t+e+n+i)*l,g=Math.floor(t+p),M=Math.floor(e+p),_=Math.floor(n+p),x=Math.floor(i+p),y=(g+M+_+x)*h,T=g-y,C=M-y,P=_-y,v=x-y,w=t-T,S=e-C,R=n-P,A=i-v,E=w>S?32:0,L=w>R?16:0,k=S>R?8:0,b=w>A?4:0,V=S>A?2:0,G=R>A?1:0,W=E+L+k+b+V+G,Y=a[W][0]>=3?1:0,D=a[W][1]>=3?1:0,U=a[W][2]>=3?1:0,q=a[W][3]>=3?1:0,z=a[W][0]>=2?1:0,O=a[W][1]>=2?1:0,X=a[W][2]>=2?1:0,K=a[W][3]>=2?1:0,Q=a[W][0]>=1?1:0,$=a[W][1]>=1?1:0,Z=a[W][2]>=1?1:0,at=a[W][3]>=1?1:0,J=w-Y+h,st=S-D+h,ht=R-U+h,dt=A-q+h,lt=w-z+2*h,Mt=S-O+2*h,rt=R-X+2*h,ft=A-K+2*h,Tt=w-Q+3*h,Ct=S-$+3*h,N=R-Z+3*h,I=A-at+3*h,it=w-1+4*h,gt=S-1+4*h,xt=R-1+4*h,_t=A-1+4*h,At=g&255,H=M&255,tt=_&255,wt=x&255,yt=o[At+o[H+o[tt+o[wt]]]]%32,Lt=o[At+Y+o[H+D+o[tt+U+o[wt+q]]]]%32,It=o[At+z+o[H+O+o[tt+X+o[wt+K]]]]%32,Rt=o[At+Q+o[H+$+o[tt+Z+o[wt+at]]]]%32,Bt=o[At+1+o[H+1+o[tt+1+o[wt+1]]]]%32;let Ft=.6-w*w-S*S-R*R-A*A;Ft<0?c=0:(Ft*=Ft,c=Ft*Ft*this.dot4(r[yt],w,S,R,A));let Wt=.6-J*J-st*st-ht*ht-dt*dt;Wt<0?f=0:(Wt*=Wt,f=Wt*Wt*this.dot4(r[Lt],J,st,ht,dt));let j=.6-lt*lt-Mt*Mt-rt*rt-ft*ft;j<0?u=0:(j*=j,u=j*j*this.dot4(r[It],lt,Mt,rt,ft));let ot=.6-Tt*Tt-Ct*Ct-N*N-I*I;ot<0?d=0:(ot*=ot,d=ot*ot*this.dot4(r[Rt],Tt,Ct,N,I));let mt=.6-it*it-gt*gt-xt*xt-_t*_t;return mt<0?m=0:(mt*=mt,m=mt*mt*this.dot4(r[Bt],it,gt,xt,_t)),27*(c+f+u+d+m)}}const Ws={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new pt},cameraProjectionMatrix:{value:new Kt},cameraInverseProjectionMatrix:{value:new Kt},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;

		uniform vec3 kernel[ KERNEL_SIZE ];

		uniform vec2 resolution;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float kernelRadius;
		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference
		uniform float maxDistance; // avoid the influence of fragments which are too far away

		varying vec2 vUv;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {

			return texture2D( tDepth, screenPosition ).x;

		}

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		float getViewZ( const in float depth ) {

			#if PERSPECTIVE_CAMERA == 1

				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );

			#else

				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );

			#endif

		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {

			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];

			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );

			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;

		}

		vec3 getViewNormal( const in vec2 screenPosition ) {

			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );

		}

		void main() {

			float depth = getDepth( vUv );
			float viewZ = getViewZ( depth );

			vec3 viewPosition = getViewPosition( vUv, depth, viewZ );
			vec3 viewNormal = getViewNormal( vUv );

			vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );
			vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );

			// compute matrix used to reorient a kernel vector

			vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );
			vec3 bitangent = cross( viewNormal, tangent );
			mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );

		 float occlusion = 0.0;

		 for ( int i = 0; i < KERNEL_SIZE; i ++ ) {

				vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space
				vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point

				vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC
				samplePointNDC /= samplePointNDC.w;

				vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates

				float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture
				float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value
				float delta = sampleDepth - realDepth;

				if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion

					occlusion += 1.0;

				}

			}

			occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );

			gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );

		}`},Xs={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},qs={uniforms:{tDiffuse:{value:null},resolution:{value:new pt}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		void main() {

			vec2 texelSize = ( 1.0 / resolution );
			float result = 0.0;

			for ( int i = - 2; i <= 2; i ++ ) {

				for ( int j = - 2; j <= 2; j ++ ) {

					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;
					result += texture2D( tDiffuse, vUv + offset ).r;

				}

			}

			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );

		}`},Zr={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );
			gl_FragColor.a *= opacity;


		}`};class xn extends Y0{constructor(t,e,n,i){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=e,this.scene=t,this.kernelRadius=8,this.kernelSize=32,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(),this.generateRandomKernelRotations();const r=new uc;r.format=Jn,r.type=jn,this.beautyRenderTarget=new Xe(this.width,this.height),this.normalRenderTarget=new Xe(this.width,this.height,{minFilter:ce,magFilter:ce,depthTexture:r}),this.ssaoRenderTarget=new Xe(this.width,this.height),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new We({defines:Object.assign({},Ws.defines),uniforms:Yi.clone(Ws.uniforms),vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,blending:_e}),this.ssaoMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new z0,this.normalMaterial.blending=_e,this.blurMaterial=new We({defines:Object.assign({},qs.defines),uniforms:Yi.clone(qs.uniforms),vertexShader:qs.vertexShader,fragmentShader:qs.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new We({defines:Object.assign({},Xs.defines),uniforms:Yi.clone(Xs.uniforms),vertexShader:Xs.vertexShader,fragmentShader:Xs.fragmentShader,blending:_e}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new We({uniforms:Yi.clone(Zr.uniforms),vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Mo,blendDst:Zs,blendEquation:vn,blendSrcAlpha:Vl,blendDstAlpha:Zs,blendEquationAlpha:vn}),this.fsQuad=new Sc(null),this.originalClearColor=new Ht}dispose(){this.beautyRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(t,e){switch(t.capabilities.isWebGL2===!1&&(this.noiseTexture.format=jl),t.setRenderTarget(this.beautyRenderTarget),t.clear(),t.render(this.scene,this.camera),this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case xn.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Beauty:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Depth:this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=_o,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,r=e.clearAlpha||r,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.beautyRenderTarget.setSize(t,e),this.ssaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.blurRenderTarget.setSize(t,e),this.ssaoMaterial.uniforms.resolution.value.set(t,e),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(t,e)}generateSampleKernel(){const t=this.kernelSize,e=this.kernel;for(let n=0;n<t;n++){const i=new B;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let r=n/t;r=oo.lerp(.1,1,r*r),i.multiplyScalar(r),e.push(i)}}generateRandomKernelRotations(){const n=new K0,i=4*4,r=new Float32Array(i);for(let a=0;a<i;a++){const o=Math.random()*2-1,l=Math.random()*2-1,h=0;r[a]=n.noise3d(o,l,h)}this.noiseTexture=new dc(r,4,4,$l,Pn),this.noiseTexture.wrapS=In,this.noiseTexture.wrapT=In,this.noiseTexture.needsUpdate=!0}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const i=e.get(n);n.visible=i}),e.clear()}}xn.OUTPUT={Default:0,SSAO:1,Blur:2,Beauty:3,Depth:4,Normal:5};const wc=(s=0)=>{const t=s*Math.PI/180;return[Math.sin(t),-Math.cos(t)]};let zt=Math.random;function Q0(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Tc=s=>{const t=new dc(new Uint8Array([s,s,s,255]),1,1);return t.needsUpdate=!0,t},Ec=Tc(255);Ec.encoding=Zt;const tg=Tc(128),bl=new WeakMap,Fe={planks:1101,siding:1102,plaster:1103,ground:1104,concrete:1105,woodBoards:1106,tile:1107,plankBump:1108,plankRough:1109,cloth:1110,grain:1111},Sl=1/(8*.303);class Wn{constructor(t){Dt(this,"lib",{});Dt(this,"sidingTex");Dt(this,"sidingMats",new Map);Dt(this,"custom",new Map);Dt(this,"plankTex");Dt(this,"plasterBump");Dt(this,"plankBump");Dt(this,"plankRough");Dt(this,"clothBump");Dt(this,"grainTex");Dt(this,"variantMats",new Map);Dt(this,"photo",null);Dt(this,"tileSet");Dt(this,"plankMats",new Set);Dt(this,"defaults",new Map);Dt(this,"accentMat");this.renderer=t;const e=Wn.std;this.plankTex=this.canvasTex(1024,1024,eg,Fe.planks),this.plankTex.repeat.set(Sl,Sl),this.plankBump=this.linearTex(1024,1024,ng,Fe.plankBump),this.plankRough=this.linearTex(512,512,ig,Fe.plankRough),this.clothBump=this.linearTex(1024,1024,rg,Fe.cloth),this.clothBump.repeat.set(1/wl,1/wl),this.grainTex=this.canvasTex(256,1024,Tl,Fe.grain),this.loadPhotoTextures(),this.sidingTex=this.canvasTex(64,8,lg,Fe.siding);const n=this.plasterBump=this.noiseTex(256,110,150,40,Fe.plaster);this.tileSet={color:this.canvasTex(1024,1024,og,Fe.tile),bump:this.linearTex(1024,1024,ag,Fe.tile)},n.encoding=an,n.repeat.set(3,3);const i=this.noiseTex(256,218,255,120,Fe.ground);i.repeat.set(20,20);const r=this.noiseTex(256,228,255,80,Fe.concrete);r.repeat.set(2,2);const a=this.canvasTex(256,256,cg,Fe.woodBoards);Object.assign(this.lib,{ext:e(13882835),lining:e(15987180,{roughness:.9,envMapIntensity:.4,bumpMap:this.clothBump,bumpScale:Bn}),floor:this.floorMaterial(12556908,.42),tread:e(11766108,{roughness:.6,map:this.plankTex}),ceil:e(16184817,{roughness:.95}),whiteBoard:e(16184817,{roughness:.95}),roof:e(3948097,{roughness:.6}),found:e(9342860,{map:r}),glass:new Ei({color:10468556,transparent:!0,opacity:.22,roughness:.02,metalness:.25,envMapIntensity:2.2,depthWrite:!1}),frame:e(14606301,{roughness:.5}),frosted:new Ei({color:13622752,transparent:!0,opacity:.45,roughness:.55,metalness:.1,depthWrite:!1}),door:e(6965812,{roughness:.55,map:this.grainTex}),steel:e(3026995,{roughness:.45,metalness:.3}),flatSteel:e(2303015,{roughness:.45,metalness:.35}),white:e(16053490,{roughness:.3}),lamp:new gs({color:16774884}),rug:e(12169635,{roughness:1}),cushion:e(9211782),wood:e(12886650,{roughness:.55,map:this.canvasTex(256,1024,(o,l,h)=>{Tl(o,l,h),o.fillStyle="rgba(255,255,255,0.7)",o.fillRect(0,0,l,h)},Fe.grain)}),upholstery:e(9276035,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),upholsteryDark:e(8091761,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),woodExt:e(16777215,{map:a,roughness:.75}),fabric:e(11117722,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),bed:e(15921386,{roughness:.9,bumpMap:this.clothBump,bumpScale:Bn}),black:e(1908256,{roughness:.4}),tile:e(14868182,{roughness:.38}),alu:e(13224909,{roughness:.4,metalness:.4}),concrete:e(11119270,{roughness:.95,map:r}),grass:e(9085548,{roughness:1,map:i}),gravel:e(11770746,{roughness:1,map:i}),asphalt:e(4540493,{roughness:.95,map:i}),road:e(5593181,{roughness:.95,map:i}),leaf:e(6984783),trunk:e(7032633),stainless:e(9409173,{roughness:.25,metalness:.6})}),this.useTile(this.lib.tile)}floorMaterial(t,e){const n=new I0({color:t,map:this.plankTex,bumpMap:this.plankBump,bumpScale:.0016,roughnessMap:this.plankRough,roughness:Math.min(1,e*1.25),clearcoat:.35,clearcoatRoughness:.22,envMapIntensity:.75});return this.plankMats.add(n),this.photo&&this.usePhotoWood(n),n}loadPhotoTextures(){const t=new U0,e="./textures/",n=(i,r)=>t.loadAsync(e+i).then(a=>(a.wrapS=a.wrapT=In,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=r?Zt:an,a));Promise.all([n("tex-wood-color.jpg",!0),n("tex-wood-normal.jpg",!1),n("tex-wood-rough.jpg",!1)]).then(([i,r,a])=>{i.repeat.set(1/3.6,1/3.6),this.photo={woodColor:i,woodNormal:r,woodRough:a},this.plankMats.forEach(o=>this.usePhotoWood(o))}).catch(i=>console.warn("写真の質感を読み込めなかったので、計算で作った模様を使います",i))}usePhotoWood(t){const e=this.photo;Object.assign(t,{map:e.woodColor,normalMap:e.woodNormal,roughnessMap:e.woodRough,bumpMap:null}),t.normalScale.set(.6,.6),t.needsUpdate=!0}useTile(t,e=.3,n=.3){const i=r=>{const a=r.clone();return a.needsUpdate=!0,a.repeat.set(1/(4*e),1/(4*n)),a};Object.assign(t,{map:i(this.tileSet.color),bumpMap:i(this.tileSet.bump),bumpScale:sg,normalMap:null,roughnessMap:null}),t.needsUpdate=!0}evenOut(t){var i,r,a,o;const e=t;if(e.type!=="MeshStandardMaterial"||e.transparent||e.normalMap||e.roughnessMap)return;const n=`${(i=e.map)==null?void 0:i.uuid}|${(r=e.bumpMap)==null?void 0:r.uuid}`;if(e.bumpMap||(e.bumpMap=tg),!e.map||e.map.userData.blank){let l=bl.get(e);l||bl.set(e,l=Ec.clone()),l.userData.blank=!0;for(const h of["repeat","offset","center"])l[h].copy(e.bumpMap[h]);l.rotation=e.bumpMap.rotation,l.wrapS=e.bumpMap.wrapS,l.wrapT=e.bumpMap.wrapT,e.map=l}`${(a=e.map)==null?void 0:a.uuid}|${(o=e.bumpMap)==null?void 0:o.uuid}`!==n&&(e.needsUpdate=!0)}static std(t,e={}){return new Ei(Object.assign({color:t,roughness:.85,metalness:0,envMapIntensity:.3},e))}get(t,e="white"){if(t==null)return this.lib[e];if(typeof t=="string"){const r=this.lib[t];return r||console.warn("未登録の材質:",t),r??this.lib[e]}const n=JSON.stringify(t);let i=this.custom.get(n);return i||(i=Wn.std(t.color,{roughness:t.roughness??.85,metalness:t.metalness??0,side:t.side==="double"?Mn:wn}),this.custom.set(n,i)),i}siding(t){const e=Math.round(t*20)/20;let n=this.sidingMats.get(e);if(!n){const i=this.sidingTex.clone();i.needsUpdate=!0,i.repeat.set(Math.max(1,e/.42),1),n=Wn.std(this.lib.ext.color.getHex(),{map:i,bumpMap:i,bumpScale:.012,roughness:.55}),this.sidingMats.set(e,n)}return n}sidingWorld(){let t=this.sidingMats.get(-1);if(!t){const e=this.sidingTex.clone();e.needsUpdate=!0,e.wrapS=e.wrapT=In,e.repeat.set(1/.42,1),t=Wn.std(this.lib.ext.color.getHex(),{map:e,bumpMap:e,bumpScale:.012,roughness:.55}),this.sidingMats.set(-1,t)}return t}setCeilingColor(t){this.lib.ceil.color.set(t)}setRoofColor(t){this.lib.roof.color.set(t)}accent(){return this.accentMat||(this.accentMat=this.sidingWorld().clone()),this.accentMat}setAccentColor(t){this.accent().color.set(t)}setExteriorColor(t){this.lib.ext.color.set(t),this.sidingMats.forEach(e=>e.color.set(t))}variantMaterial(t,e){let n=this.variantMats.get(t);return n||(n=e.pattern==="planks"?this.floorMaterial(Yr(e.color).getHex(),e.roughness??.45):Wn.std(Yr(e.color).getHex(),{roughness:e.roughness??.6,envMapIntensity:.5}),this.dress(n,e),this.variantMats.set(t,n)),n}resetLibrary(){for(const[t,e]of this.defaults){const n=this.lib[t];n.color.setHex(e.color),n.roughness=e.roughness,n.bumpMap=e.bumpMap,n.map=e.map,n.needsUpdate=!0,this.evenOut(n)}}applyToLibrary(t,e){const n=this.lib[t];this.defaults.has(t)||this.defaults.set(t,{color:n.color.getHex(),roughness:n.roughness,bumpMap:n.bumpMap,map:n.map}),n.color.copy(Yr(e.color)),n.roughness=e.roughness??n.roughness,t==="lining"&&(n.bumpMap=e.pattern==="cloth"?this.clothBump:null,n.bumpScale=Bn,n.normalMap=null),t==="door"&&(n.map=e.pattern==="woodgrain"?this.grainTex:null),n.needsUpdate=!0,this.evenOut(n)}dress(t,e){if(e.pattern!=="planks")if(e.pattern==="tile"){const[n,i]=e.size??[.3,.3];this.useTile(t,n,i)}else e.pattern==="cloth"?(t.bumpMap=this.clothBump,t.bumpScale=Bn):e.pattern==="woodgrain"&&(t.map=this.grainTex)}setFloorColor(t){this.lib.floor.color.set(t)}canvasTex(t,e,n,i){const r=document.createElement("canvas");r.width=t,r.height=e,zt=Q0(i),n(r.getContext("2d"),t,e),zt=Math.random;const a=new Ro(r);return a.wrapS=a.wrapT=In,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=Zt,a}linearTex(t,e,n,i){const r=this.canvasTex(t,e,n,i);return r.encoding=an,r}noiseTex(t,e,n,i,r){return this.canvasTex(t,t,(a,o,l)=>{const h=a.createImageData(o,l);for(let c=0;c<o*l;c++){const f=e+zt()*(n-e);h.data[c*4]=h.data[c*4+1]=h.data[c*4+2]=f,h.data[c*4+3]=255}a.putImageData(h,0,0);for(let c=0;c<i;c++){const f=zt()*o,u=zt()*l,d=8+zt()*o/6,m=zt()<.5,p=a.createRadialGradient(f,u,0,f,u,d);p.addColorStop(0,m?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),p.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=p,a.fillRect(f-d,u-d,d*2,d*2)}},r)}}function eg(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360,a=196+Math.floor(zt()*44);s.fillStyle=`rgb(${a},${a},${a})`,s.fillRect(i,n*128,r,128);for(let o=0;o<26;o++){const l=n*128+4+zt()*120,h=.03+zt()*.07;s.strokeStyle=`rgba(60,40,20,${h})`,s.lineWidth=.6+zt()*1.6,s.beginPath(),s.moveTo(i,l);for(let c=0;c<=r;c+=40)s.lineTo(i+c,l+Math.sin((c+o*37)/(60+o*3))*2.2);s.stroke()}s.fillStyle="rgba(0,0,0,.2)",s.fillRect(i,n*128,3,128),i+=r}s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,n*128,1024,3)}}function Yr(s){return new Ht(s).convertSRGBToLinear()}function Ac(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360;s(i,n*128,r,n),i+=r}}}function ng(s){s.fillStyle="rgb(200,200,200)",s.fillRect(0,0,1024,1024),Ac((t,e,n)=>{for(let i=0;i<18;i++){const r=e+6+zt()*116;s.strokeStyle=`rgba(0,0,0,${.05+zt()*.08})`,s.lineWidth=.8+zt()*1.5,s.beginPath(),s.moveTo(t,r);for(let a=0;a<=n;a+=40)s.lineTo(t+a,r+Math.sin((a+i*41)/(55+i*4))*2);s.stroke()}s.fillStyle="rgb(70,70,70)",s.fillRect(t,e,3,128),s.fillRect(t,e,n,3)})}function ig(s,t,e){const n=t/1024;s.scale(n,n),Ac((i,r,a)=>{const o=175+Math.floor(zt()*55);s.fillStyle=`rgb(${o},${o},${o})`,s.fillRect(i,r,a,128);for(let l=0;l<10;l++)s.fillStyle=`rgba(255,255,255,${.04+zt()*.06})`,s.fillRect(i,r+zt()*128,a,1+zt()*2)})}const wl=.3,Bn=9e-4,sg=.0035;function rg(s,t,e){s.fillStyle="rgb(128,128,128)",s.fillRect(0,0,t,e);const n=3;for(let i=0;i<e;i+=n)s.fillStyle=`rgba(255,255,255,${.05+zt()*.1})`,s.fillRect(0,i,t,1+(zt()<.15?1:0));for(let i=0;i<t;i+=n)s.fillStyle=`rgba(0,0,0,${.04+zt()*.09})`,s.fillRect(i,0,1+(zt()<.15?1:0),e);for(let i=0;i<2600;i++){const r=zt()*t,a=zt()*e,o=4+zt()*18,l=zt()<.5;s.fillStyle=zt()<.5?`rgba(255,255,255,${.06+zt()*.1})`:`rgba(0,0,0,${.06+zt()*.1})`,s.fillRect(r,a,l?o:1.5,l?1.5:o)}for(let i=0;i<40;i++){const r=zt()*t,a=zt()*e,o=40+zt()*160,l=s.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,zt()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.05)"),l.addColorStop(1,"rgba(128,128,128,0)"),s.fillStyle=l,s.fillRect(r-o,a-o,o*2,o*2)}}function og(s,t,e){const i=t/4,r=3;s.fillStyle="rgb(196,194,190)",s.fillRect(0,0,t,e);for(let a=0;a<4;a++)for(let o=0;o<4;o++){const l=o*i+r/2,h=a*i+r/2,c=i-r,f=238+Math.floor((zt()-.5)*10);s.save(),s.beginPath(),s.rect(l,h,c,c),s.clip(),s.fillStyle=`rgb(${f},${f-1},${f-3})`,s.fillRect(l,h,c,c);for(let u=0;u<14;u++){const d=l+zt()*c,m=h+zt()*c,p=20+zt()*90,g=s.createRadialGradient(d,m,0,d,m,p);g.addColorStop(0,zt()<.6?"rgba(120,112,100,.045)":"rgba(255,255,255,.07)"),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.fillRect(d-p,m-p,p*2,p*2)}for(let u=0;u<500;u++)s.fillStyle=zt()<.5?`rgba(90,85,78,${.05+zt()*.1})`:`rgba(255,255,255,${.1+zt()*.15})`,s.fillRect(l+zt()*c,h+zt()*c,1+zt()*1.5,1+zt()*1.5);s.strokeStyle="rgba(0,0,0,.08)",s.lineWidth=2,s.strokeRect(l+1,h+1,c-2,c-2),s.restore()}}function ag(s,t,e){const i=t/4,r=3,a=4;s.fillStyle="rgb(40,40,40)",s.fillRect(0,0,t,e);for(let o=0;o<4;o++)for(let l=0;l<4;l++){const h=l*i+r/2,c=o*i+r/2,f=i-r;for(let u=0;u<=a;u++){const d=Math.round(120+135*u/a);s.fillStyle=`rgb(${d},${d},${d})`,s.fillRect(h+u,c+u,f-2*u,f-2*u)}}}function Tl(s,t,e){s.fillStyle="rgb(225,225,225)",s.fillRect(0,0,t,e);for(let n=0;n<70;n++){const i=zt()*t,r=2+zt()*6,a=80+zt()*160;s.strokeStyle=`rgba(60,40,25,${.05+zt()*.12})`,s.lineWidth=.6+zt()*2.2,s.beginPath();for(let o=0;o<=e;o+=16)s.lineTo(i+Math.sin(o/a+n)*r,o);s.stroke()}}function lg(s,t,e){s.fillStyle="#fff",s.fillRect(0,0,t,e),s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,0,3,e),s.fillStyle="rgba(255,255,255,1)",s.fillRect(3,0,2,e),s.fillStyle="rgba(0,0,0,.05)",s.fillRect(32,0,1,e)}function cg(s){for(let t=0;t<8;t++){const e=120+Math.floor(zt()*40);s.fillStyle=`rgb(${e+60},${e+20},${e-20})`,s.fillRect(0,t*32,256,32),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(0,t*32,256,2),s.fillStyle="rgba(0,0,0,.06)";for(let n=0;n<6;n++)s.fillRect(0,t*32+5+n*4+zt()*3,256,1)}}const Vi=new B;function Ve(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Vi.copy(t),Vi[n]=0,Vi.normalize();const h=.5*a/(a+o),c=1-Vi.angleTo(s)/l;return Math.sign(Vi[e])===1?c*h:o/(a+o)+h+h*(1-c)}class hg extends Ke{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new B,l=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=c.length/6,m=new B,p=.5/i;for(let g=0,M=0;g<c.length;g+=3,M+=2)switch(o.fromArray(c,g),l.copy(o),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),c[g+0]=h.x*Math.sign(o.x)+l.x*r,c[g+1]=h.y*Math.sign(o.y)+l.y*r,c[g+2]=h.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[M+0]=Ve(m,l,"z","y",r,n),u[M+1]=1-Ve(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[M+0]=1-Ve(m,l,"z","y",r,n),u[M+1]=1-Ve(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[M+0]=1-Ve(m,l,"x","z",r,t),u[M+1]=Ve(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[M+0]=1-Ve(m,l,"x","z",r,t),u[M+1]=1-Ve(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[M+0]=1-Ve(m,l,"x","y",r,t),u[M+1]=1-Ve(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[M+0]=Ve(m,l,"x","y",r,t),u[M+1]=1-Ve(m,l,"y","x",r,e);break}}}function ug(s){const t=new Map,e=r=>`${Math.round(r[0]*100)},${Math.round(r[1]*100)}`,n=new Map;for(const r of s)if(!(r.extendEnds||r.kind==="ext"))for(const a of["a","b"]){const o=`${r.level}|${e(r[a])}`;n.set(o,[...n.get(o)??[],{w:r,end:a}])}const i=(r,a,o)=>s.some(l=>{if(l.level!==a||o.includes(l))return!1;const h=l.b[0]-l.a[0],c=l.b[1]-l.a[1],f=h*h+c*c;if(f<1e-6)return!1;const u=((r[0]-l.a[0])*h+(r[1]-l.a[1])*c)/f;return Math.abs((r[0]-l.a[0])*c-(r[1]-l.a[1])*h)/Math.sqrt(f)<l.thickness/2+.01&&u>-.01&&u<1.01});for(const[r,a]of n){if(a.length!==2)continue;const[o,l]=a;if(o.w===l.w)continue;const h=m=>{const p=m.end==="a"?m.w.b:m.w.a,g=m.w[m.end],M=Math.hypot(p[0]-g[0],p[1]-g[1])||1;return[(p[0]-g[0])/M,(p[1]-g[1])/M]},[c,f]=[h(o),h(l)];if(Math.abs(c[0]*f[0]+c[1]*f[1])>.2)continue;const u=r.split("|")[0];if(i(o.w[o.end],u,[o.w,l.w]))continue;const d=t.get(o.w)??{a:0,b:0};d[o.end]=Math.max(d[o.end],l.w.thickness/2),t.set(o.w,d)}return t}class fg{constructor(t,e){Dt(this,"root",new Ze);Dt(this,"doors",[]);Dt(this,"layers",new Map);Dt(this,"labelGroups",new Map);Dt(this,"pieces",new Map);Dt(this,"elev",new Map);Dt(this,"corner",new Map);this.model=t,this.M=e,t.levels.forEach(n=>this.elev.set(n.id,n.elevation)),t.layers.forEach(n=>this.layer(n.id))}build(){var e,n,i,r,a;const t=this.model;return t.slabs.forEach(o=>this.slab(o)),this.corner=ug(t.walls),t.walls.forEach(o=>this.wall(o)),(e=t.profileWalls)==null||e.forEach(o=>this.profileWall(o)),(n=t.stairs)==null||n.forEach(o=>this.flight(o)),(i=t.rails)==null||i.forEach(o=>this.rail(o)),(r=t.primitives)==null||r.forEach(o=>this.primitive(o)),(a=t.lights)==null||a.forEach(o=>{const l=new bc(o.color??16769728,o.intensity,o.distance??8,o.decay??1.8);l.position.set(o.at[0],this.y(o.level)+o.at[1],o.at[2]),(o.layer?this.layer(o.layer):this.root).add(l)}),this.makeLabels(),this}makeLabels(){this.labelGroups.forEach(t=>t.clear());for(const t of this.model.rooms){const e=this.model.levels.find(i=>i.id===t.level);if(!e)continue;let n=this.labelGroups.get(t.level);n||(n=new Ze,n.visible=!1,this.labelGroups.set(t.level,n),this.root.add(n)),t.name&&n.add(mg(t.name,t.sub??"",t.label[0],t.label[1],e.elevation+2.6,t.labelSize??1.2))}}layer(t){let e=this.layers.get(t);return e||(e=new Ze,e.name=t,this.layers.set(t,e),this.root.add(e)),e}y(t){return t?this.elev.get(t)??0:0}mesh(t,e,n,i=!0){const r=new Jt(e,n);return r.castShadow=i,r.receiveShadow=!0,t.add(r),r}boxR(t,e,n,i,r,a,o,l,h=!0){const c=this.mesh(t,new Ke(Math.abs(n-e),Math.abs(r-i),Math.abs(o-a)),l,h);return c.position.set((e+n)/2,(i+r)/2,(a+o)/2),c}plate(t,e,n,i,r,a){const o=new B(...e),l=new B(...n),h=l.clone().sub(o),c=h.length();h.normalize();const f=new B(h.x,0,h.z).normalize(),u=new B(-f.z,0,f.x),d=new B().crossVectors(u,h).normalize(),m=this.mesh(t,new Ke(c,i,r),a);return m.quaternion.setFromRotationMatrix(new Kt().makeBasis(h,d,u)),m.position.copy(o.add(l).multiplyScalar(.5).sub(d.multiplyScalar(i/2))),m}slab(t){const e=pg(t.polygon,t.holes),n=new is(e,{depth:t.thickness,bevelEnabled:!1});n.rotateX(-Math.PI/2);const i=this.mesh(this.layer(t.layer),n,this.M.get(t.material));i.position.y=this.y(t.level)+t.y,t.tag&&(i.userData={tag:t.tag,tagLabel:t.tagLabel??t.tag})}wallFrame(t,e,n,i){const r=n[0]-e[0],a=n[1]-e[1],o=new Ze;return o.position.set(e[0],i,e[1]),o.rotation.y=-Math.atan2(a,r),this.layer(t).add(o),{g:o,L:Math.hypot(r,a)}}underFloor(t,e){const n=this.model.slabs.filter(o=>o.level===e&&o.material==="floor"),i=Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1])||1,r=[-(t.b[1]-t.a[1])/i,(t.b[0]-t.a[0])/i],a=[(t.a[0]+t.b[0])/2,(t.a[1]+t.b[1])/2];return[1,-1].every(o=>{const l=[a[0]+r[0]*(t.thickness/2)*o,a[1]+r[1]*(t.thickness/2)*o];return n.some(h=>gg(l,h.polygon))})}wall(t){var P,v;const e=this.y(t.level)+(t.base??0),{g:n,L:i}=this.wallFrame(t.layer,t.a,t.b,e),r=this.model.levels.some(w=>w.elevation>e+.01&&Math.abs(e+t.height-w.elevation)<.002&&this.underFloor(t,w.id)),a=t.thickness,o=r?t.height-.035:t.height,l=t.inside??0,h=t.liningHeight??o,c=t.kind==="ext",f=this.M.sidingWorld(),u=w=>t.material?this.M.get(t.material):c?f:this.M.lib.lining,d=t.b[0]-t.a[0],m=t.b[1]-t.a[1],p=Math.hypot(d,m)||1,g=Math.abs(d)>=Math.abs(m),M=t.extendEnds??c?a/2:0,_=(w,S,R,A,E,L,k)=>{const b=new Ke(R,A,E);if(k===this.M.lib.lining&&dg(b,R,A,E),k===f){const G=b.attributes.position,W=b.attributes.uv;for(let Y=0;Y<G.count;Y++){const D=w+G.getX(Y),U=g?t.a[0]+d/p*D:t.a[1]+m/p*D;W.setXY(Y,U,e+S+A/2+G.getY(Y))}W.needsUpdate=!0}const V=this.mesh(n,b,k);return V.position.set(w,S+A/2,L),k===f&&(V.userData.face=Hi(t.a,t.b)),V},x=(w,S,R,A)=>{if(S-w<.002||A<.002)return;const E=(w+S)/2,L=S-w;if(_(E,R,L,A,a,0,u()),l){const k=Math.min(A,h-R);let b=[[w,S]];for(const[V,G]of t.outdoorInside??[])b=b.flatMap(([W,Y])=>G<=W||V>=Y?[[W,Y]]:[...V>W?[[W,V]]:[],...G<Y?[[G,Y]]:[]]);if(k>.002)for(const[V,G]of b)G-V>.002&&_((V+G)/2,R,G-V,k,.012,l*(a/2+.006),this.M.lib.lining)}},y=(t.openings??[]).slice().sort((w,S)=>w.from-S.from),T=this.corner.get(t);let C=-(M||((T==null?void 0:T.a)??0));for(const[w,S]of y.entries()){const R={from:S.from-(((P=y[w-1])==null?void 0:P.to)??0),to:(((v=y[w+1])==null?void 0:v.from)??p)-S.to};x(C,S.from,0,o),S.sill>0&&x(S.from,S.to,0,S.sill),S.type==="arch"?this.archHead(n,S,o,a,t.material):x(S.from,S.to,S.head,o-S.head);const A=(S.from+S.to)/2,E=S.to-S.from,L=Math.max(0,S.sill),k=S.head-L;S.type==="window"?this.windowShape(_,S,A,L,E,k,a,l):S.type==="door"&&this.doorShape(_,S,L,E,k,a,n,R),C=S.to}x(C,i+(M||((T==null?void 0:T.b)??0)),0,o)}windowShape(t,e,n,i,r,a,o,l){const h=t(n,i,r,a,.02,0,this.M.lib.glass);h.castShadow=!1;const c=.05,f=o*.55,u=this.M.lib.frame,d=e.style??"";t(n,i,r,c,f,0,u),t(n,i+a-c,r,c,f,0,u),t(e.from+c/2,i,c,a,f,0,u),t(e.to-c/2,i,c,a,f,0,u),(e.bars??[]).forEach(g=>t(n,g,r,.05,f,0,u));const m=.035,p=(g,M,_)=>{const x=(g+M)/2,y=M-g;t(x,i+c,y-2*c,m,.03,.02,u),t(x,i+a-c-m,y-2*c,m,.03,.02,u),t(g+c+m/2,i+c,m,a-2*c,.03,.02,u),t(M-c-m/2,i+c,m,a-2*c,.03,.02,u);const T=_?e.hinge==="p2"?g+c+.06:M-c-.06:x,C=_?i+Math.min(a/2,1)-.06:i+c+.02;t(T,C,_?.02:.12,_?.12:.02,.03,l?l*.05:.05,this.M.lib.stainless)};d==="window_fix"||(d==="window_vertical"||d==="window_horizontal"?p(e.from,e.to,d==="window_vertical"):d==="window_vertical_fix"&&e.split!=null&&e.split>e.from+.15&&e.split<e.to-.15?(t(e.split,i,.045,a,f,0,u),e.hinge==="p2"?p(e.split,e.to,!0):p(e.from,e.split,!0)):d==="window_vertical_fix"||d==="window_horizontal_fix"?d==="window_vertical_fix"?t(e.from+r/3,i,.045,a,f,0,u):t(n,i+a/3,r,.045,f,0,u):r>.6&&(t(n-.02,i,m,a,.025,.012,u),t(n+.02,i,m,a,.025,-.012,u))),l&&t(n,i-.02,r+.06,.03,o+.08,-l*.04,u)}glassDoor(t,e,n,i,r){var d;const a=(e.from+e.to)/2,o=r-.01,l=.035,h=this.M.lib.alu,c=.035,f=t(a,n+l,i-2*l,o-2*l,.012,0,e.glassDoor?this.M.lib.glass:this.M.lib.frosted);f.castShadow=!1,t(a,n,i,l,c,0,h),t(a,n+o-l,i,l,c,0,h),t(e.from+l/2,n,l,o,c,0,h),t(e.to-l/2,n,l,o,c,0,h),(d=e.style)!=null&&d.startsWith("folding")&&t(a,n,l*.7,o,c,0,h);const u=e.hinge==="p2"?e.from+.09:e.to-.09;for(const m of[c/2+.015,-.0325])t(u,n+.85,.02,.3,.015,m,this.M.lib.stainless)}leaf(t,e,n,i){const r=t.children.length;i();const a=new Ze;a.position.set(e,0,0);for(const o of t.children.slice(r))o.position.x-=e,a.add(o);a.userData.door=n,t.add(a),this.doors.push(a)}doorShape(t,e,n,i,r,a,o,l={from:1/0,to:1/0}){if(e.glass||e.glassDoor)return this.glassDoor(t,e,n,i,r);const h=e.style==="sliding_in_wall"||e.style==="sliding_outset",c=R=>R>=i-.12,f=e.hinge?e.hinge!=="p2":null,u=f!=null?h&&!c(f?l.from:l.to)&&c(f?l.to:l.from)?!f:f:!h||l.from>=i-.12||l.from>=l.to,d=e.from+i/2,m=n+1,p=(R,A,E)=>this.leaf(o,R,{kind:"swing",dir:A,cx:d,cy:m,...e.swingTo?{swingTo:e.swingTo}:{}},E),g=u?e.from+.01:e.to-.01,M=u?1:-1;if(e.style==="shutter"){const R=e.from+i/2,A=this.M.lib.alu;t(R,n,i-.02,r-.01,.04,0,A);for(let E=.25;E<r-.1;E+=.25)for(const L of[.021,-.021])t(R,n+E,i-.02,.008,.002,L,this.M.lib.steel);t(R,n,i-.02,.05,.06,0,this.M.lib.steel);return}if(e.exterior){const R=e.from+i/2,A=this.M.lib.frame,E=e.hinge!=="p2"?e.to-.1:e.from+.1;p(g,M,()=>{if(t(R,n,i-.02,r-.01,.05,0,A),!e.storage){const L=t(R,n+.75,Math.max(.12,i*.3),Math.max(.3,r-1),.056,0,this.M.lib.glass);L.castShadow=!1}for(const L of[.05,-.05])t(E,n+.95,.03,.22,.02,L,this.M.lib.stainless)});return}const _=e.style??"swing",x=this.M.get(e.material,"door"),y=this.M.lib.stainless,T=this.M.lib.black,C=r-.01,P=.04,v=R=>{if(e.closet){for(const A of[P/2+.012,-.032])t(R,n+.95,.03,.03,.024,A,y);return}for(const A of[P/2+.02,-.04])t(R,n+.95,.12,.02,.02,A,y)},w=(R,A)=>t(R,n+.75,.025,.3,.012,A,T),S=(R,A,E)=>{const L=(i-.02+E*(R-1))/R;for(let k=0;k<R;k++){const b=e.from+.01+k*(L-E),V=(k%2===0?1:-1)*A,G=()=>{t(b+L/2,n,L,C,P,V,x),w(k%2===0?b+L-.08:b+.08,V+(V>=0?P/2+.006:-.026000000000000002))};k===1?this.leaf(o,0,{kind:"slide",dir:-1,dist:L-E,cx:d,cy:m},G):G()}};if(_==="double_swing"||_==="parent_child"||_==="entrance_parent_child"){const R=_==="double_swing"?.5:.65,A=e.from+.01+(i-.02)*(u?R:1-R);p(e.from+.01,1,()=>{t((e.from+.01+A)/2,n,A-e.from-.015,C,P,0,x),v(A-.08)}),p(e.to-.01,-1,()=>{t((A+e.to-.01)/2,n,e.to-.01-A-.005,C,P,0,x),v(A+.08)})}else if(h&&!e.hinge&&Math.max(l.from,l.to)<i-.12&&Math.max(l.from,l.to)>=i/2){const R=l.to>=l.from?1:-1,A=.03,E=(i-.02+A)/2;for(const[L,k]of[[0,R<0],[1,R>0]]){const b=e.from+.01+L*(E-A),V=(e.slideFace??1)*(a/2+P/2+.01+(k?0:P+.006));this.leaf(o,0,{kind:"slide",dir:R,dist:(k?1:2)*(E-A),cx:d,cy:m},()=>{t(b+E/2,n,E,C,P,V,x),w(R>0?b+.08:b+E-.08,V+P/2+.006),w(R>0?b+.08:b+E-.08,V-P/2-.006)})}}else if(_==="sliding_in_wall"||_==="sliding_outset"){const R=_==="sliding_outset"?a/2+P/2+.01:0,A=c(u?l.from:l.to)?i-.12:Math.max(0,Math.min(i-.12,(u?l.from:l.to)-.05));this.leaf(o,0,{kind:"slide",dir:-M,dist:A,cx:d,cy:m},()=>{t(e.from+i/2,n,i-.02,C,P,R,x),w(u?e.to-.08:e.from+.08,R+P/2+.006),w(u?e.to-.08:e.from+.08,R-P/2-.006)})}else if(_==="sliding_2"||_==="sliding_double")S(2,.022,.03);else if(_==="sliding_3")S(3,.022,.03);else if(_.startsWith("folding")){const R=Number(_.split("_")[1])||2,A=(i-.02)/R;this.leaf(o,g,{kind:"fold",dir:M,cx:d,cy:m},()=>{for(let E=0;E<R;E++)t(e.from+.01+A*(E+.5),n,A-.006,C,P,E%2*.012,x);t(u?e.to-.06:e.from+.06,n+.9,.02,.15,.02,P/2+.02,y)})}else p(g,M,()=>{t(e.from+i/2,n,i-.02,C,_.startsWith("entrance")?.06:P,0,x),v(u?e.to-.08:e.from+.08)})}archHead(t,e,n,i,r){const a=Math.min(e.radius??.25,(e.to-e.from)/2,e.head),o=new Js([new pt(e.from,e.head-a),new pt(e.from,n),new pt(e.to,n),new pt(e.to,e.head-a)]);o.absarc(e.to-a,e.head-a,a,0,Math.PI/2,!1),o.lineTo(e.from+a,e.head),o.absarc(e.from+a,e.head-a,a,Math.PI/2,Math.PI,!1);const l=new is(o,{depth:i,bevelEnabled:!1,curveSegments:16}),h=this.mesh(t,l,r?this.M.get(r):this.M.lib.lining);h.position.z=-i/2}profileWall(t){const{g:e}=this.wallFrame(t.layer,t.a,t.b,this.y(t.level)+(t.base??0)),n=new Js(t.profile.map(([a,o])=>new pt(a,o))),i=new is(n,{depth:t.thickness,bevelEnabled:!1}),r=this.mesh(e,i,t.material?this.M.get(t.material):this.M.lib.lining);r.position.z=-t.thickness/2}flight(t){const e=this.layer(t.layer),n=this.y(t.level)+t.bottom,i=(t.end-t.start)/t.treads,r=Math.sign(i),a=t.dir.endsWith("x"),o=t.treadThickness??.035,l=t.nosing??.02,h=this.M.get(t.treadMaterial,"tread"),[c,f]=t.across,u=(M,_,x)=>a?[M,_,x]:[x,_,M],d=(M,_,x,y)=>{const[T,C]=[Math.min(M,_),Math.max(M,_)];a?this.boxR(e,T,C,x,y,c,f,h):this.boxR(e,c,f,x,y,T,C,h)};for(let M=1;M<=t.treads;M++){const _=n+t.rise*M;d(t.start+i*(M-1)-r*l,t.start+i*M,_-o,_)}const m=M=>n+t.rise*(M-t.start)/i,p=t.start-r*(t.stringerStartExtend??0),g=t.end+r*(t.stringerEndExtend??0);(t.stringers??[]).forEach(M=>this.plate(e,u(p,m(p)+.03,M),u(g,m(g)+.03,M),.24,.012,this.M.lib.flatSteel))}rail(t){const e=this.layer(t.layer),n=this.y(t.level),i=t.height??.85,r=t.pitch??.11,a=new B(t.from[0],n+t.from[1],t.from[2]),o=new B(t.to[0],n+t.to[1],t.to[2]),l=this.M.lib.flatSteel;if(t.wall){const u=this.M.lib.trunk,d=a.distanceTo(o),m=this.mesh(e,new Ti(.017,.017,d,16),u);m.position.set((a.x+o.x)/2,(a.y+o.y)/2+.8,(a.z+o.z)/2),m.quaternion.setFromUnitVectors(new B(0,1,0),o.clone().sub(a).normalize());const p=Math.max(2,Math.round(Math.hypot(o.x-a.x,o.z-a.z)/.9)+1);for(let g=0;g<p;g++){const M=a.clone().lerp(o,.08+.84*g/(p-1));this.boxR(e,M.x-.008,M.x+.008,M.y+.8-.06,M.y+.8-.015,M.z-.008,M.z+.008,l,!1)}return}this.plate(e,[a.x,a.y+i,a.z],[o.x,o.y+i,o.z],.012,.04,l);const h=Math.hypot(o.x-a.x,o.z-a.z),c=Math.max(1,Math.round(h/r));for(let f=0;f<=c;f++){const u=a.clone().lerp(o,f/c);this.boxR(e,u.x-.006,u.x+.006,u.y,u.y+i,u.z-.006,u.z+.006,l)}}piece(t,e){var i;let n=this.pieces.get(e);if(!n){const r=(i=this.model.pieces)==null?void 0:i.find(h=>h.id===e),[a,o]=(r==null?void 0:r.at)??[0,0];n=new Ze,n.name=e,n.userData.home=new B(a,0,o),n.position.set(a,0,o);const l=new Ze;l.position.set(-a,0,-o),n.add(l),this.layer(t).add(n),this.pieces.set(e,n)}return n.children[0]}primitive(t){const e=t.piece?this.piece(t.layer,t.piece):this.layer(t.layer),n="level"in t?this.y(t.level):0;switch(t.type){case"box":{const[i,r,a,o,l,h]=t.box,c=t.material==="siding"?this.M.siding(Math.max(Math.abs(r-i),Math.abs(h-l))):this.M.get(t.material);if(t.radius){const f=Math.abs(r-i),u=Math.abs(o-a),d=Math.abs(h-l),m=Math.min(t.radius,Math.min(f,u,d)/2-5e-4);this.mesh(e,m>5e-4?new hg(f,u,d,3,m):new Ke(f,u,d),c,t.shadow??!0).position.set((i+r)/2,n+(a+o)/2,(l+h)/2)}else this.boxR(e,i,r,n+a,n+o,l,h,c,t.shadow??!0);if(t.material==="siding"){const f=e.children[e.children.length-1],u=(i+r)/2,d=(l+h)/2;f.userData.face=Math.abs(r-i)>=Math.abs(h-l)?Hi([0,d],[1,d]):Hi([u,0],[u,1])}break}case"cylinder":{this.mesh(e,new Ti(t.radius,t.radius,t.height,40),this.M.get(t.material)).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"cone":{this.mesh(e,new ko(t.radius,t.height,28,1,t.open??!1),this.M.get(t.material),!1).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"sphere":{const i=this.mesh(e,new Oo(t.radius,16,12),this.M.get(t.material),!1);i.position.set(t.at[0],n+t.at[1],t.at[2]),t.tag&&(i.userData.tag=t.tag);break}case"downlight":{this.mesh(e,new Ti(.055,.055,.012,20),this.M.lib.lamp,!1).position.set(t.at[0],n+t.at[1]-.006,t.at[2]);break}case"tree":{const[i,r]=t.at,a=t.scale;this.boxR(e,i-.06*a,i+.06*a,0,2.2*a,r-.06*a,r+.06*a,this.M.lib.trunk),this.mesh(e,new Fo(.9*a,1),this.M.lib.leaf).position.set(i,2.7*a,r);break}case"plate":this.plate(e,[t.from[0],n+t.from[1],t.from[2]],[t.to[0],n+t.to[1],t.to[2]],t.thickness,t.width,this.M.get(t.material));break;case"mesh":{const i=new ye;i.setAttribute("position",new Qt(t.triangles.flatMap(([a,o,l])=>[a,n+o,l]),3)),t.uv&&i.setAttribute("uv",new Qt(t.triangles.flatMap(([a,o,l])=>[t.uv==="x"?a:l,n+o]),2)),i.computeVertexNormals();const r=this.mesh(e,i,t.material==="siding"?this.M.sidingWorld():this.M.get(t.material),!1);if(r.receiveShadow=!0,t.material==="siding"&&t.uv){const[a,,o]=t.triangles[0];r.userData.face=t.uv==="x"?Hi([0,o],[1,o]):Hi([a,0],[a,1])}break}}}}function Hi(s,t){let e=t[0]-s[0],n=t[1]-s[1];const i=Math.hypot(e,n)||1;e/=i,n/=i,(n<-1e-6||Math.abs(n)<=1e-6&&e<0)&&(e=-e,n=-n);const r=Math.round(Math.atan2(n,e)*180/Math.PI)%180,a=Math.round((e*s[1]-n*s[0])*20);return`${r}:${a}`}function dg(s,t,e,n){const i=s.attributes.uv,r=[[n,e],[n,e],[t,n],[t,n],[t,e],[t,e]];for(let a=0;a<6;a++)for(let o=0;o<4;o++){const l=a*4+o;i.setXY(l,i.getX(l)*r[a][0],i.getY(l)*r[a][1])}i.needsUpdate=!0}function pg(s,t=[]){const e=new Js(s.map(n=>new pt(n[0],-n[1])));return t.forEach(n=>e.holes.push(new co(n.map(i=>new pt(i[0],-i[1]))))),e}function mg(s,t,e,n,i,r){const a=document.createElement("canvas");a.width=512,a.height=256;const o=a.getContext("2d");o.textAlign="center",o.textBaseline="middle";const l='700 84px "Zen Kaku Gothic New", "Hiragino Sans", sans-serif',h='500 54px "IBM Plex Mono", monospace';o.font=l;const c=o.measureText(s).width;o.font=h;const f=t?o.measureText(t).width:0,u=Math.min(500,Math.max(c,f)+60),d=t?200:130;o.fillStyle="rgba(255,255,255,.88)",o.beginPath(),o.roundRect?o.roundRect((512-u)/2,(256-d)/2,u,d,20):o.rect((512-u)/2,(256-d)/2,u,d),o.fill(),o.fillStyle="#2a2824",o.font=l,o.fillText(s,256,t?100:128),t&&(o.font=h,o.fillStyle="#5b2a22",o.fillText(t,256,172));const m=new Ro(a);m.encoding=Zt,m.anisotropy=8;const p=new Jt(new sr(r,r/2),new gs({map:m,transparent:!0,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.position.set(e,i,n),p.renderOrder=5,p}function gg([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}function xg(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ye;let h=0;for(let c=0;c<s.length;++c){const f=s[c];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0;const f=[];for(let u=0;u<s.length;++u){const d=s[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+c);c+=s[u].attributes.position.count}l.setIndex(f)}for(const c in r){const f=El(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in a){const f=a[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){const d=[];for(let p=0;p<a[c].length;++p)d.push(a[c][p][u]);const m=El(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function El(s){let t,e,n,i=0;for(let o=0;o<s.length;++o){const l=s[o];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;i+=l.array.length}const r=new t(i);let a=0;for(let o=0;o<s.length;++o)r.set(s[o].array,a),a+=s[o].array.length;return new Ae(r,e,n)}function s1(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let a=0;const o=Object.keys(s.attributes),l={},h={},c=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let g=0,M=o.length;g<M;g++){const _=o[g],x=s.attributes[_];l[_]=new Ae(new x.array.constructor(x.count*x.itemSize),x.itemSize,x.normalized);const y=s.morphAttributes[_];y&&(h[_]=new Ae(new y.array.constructor(y.count*y.itemSize),y.itemSize,y.normalized))}const d=Math.log10(1/t),m=Math.pow(10,d);for(let g=0;g<r;g++){const M=n?n.getX(g):g;let _="";for(let x=0,y=o.length;x<y;x++){const T=o[x],C=s.getAttribute(T),P=C.itemSize;for(let v=0;v<P;v++)_+=`${~~(C[f[v]](M)*m)},`}if(_ in e)c.push(e[_]);else{for(let x=0,y=o.length;x<y;x++){const T=o[x],C=s.getAttribute(T),P=s.morphAttributes[T],v=C.itemSize,w=l[T],S=h[T];for(let R=0;R<v;R++){const A=f[R],E=u[R];if(w[E](a,C[A](M)),P)for(let L=0,k=P.length;L<k;L++)S[L][E](a,P[L][A](M))}}e[_]=a,c.push(a),a++}}const p=s.clone();for(const g in s.attributes){const M=l[g];if(p.setAttribute(g,new Ae(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),g in h)for(let _=0;_<h[g].length;_++){const x=h[g][_];p.morphAttributes[g][_]=new Ae(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)}}return p.setIndex(c),p}function vg(s,t=new Set){var i;s.updateMatrixWorld(!0);let e=0,n=0;for(const r of[...s.children]){if(t.has(r))continue;const a=r.matrixWorld.clone().invert(),o=new Map;r.traverse(l=>{const h=l;if(!h.isMesh||(e++,Object.keys(h.userData).length||Array.isArray(h.material)||!h.visible||t.has(h.parent)))return;const c=h.geometry,f=h.material;if(Object.keys(c.morphAttributes).length)return;const u=[f.uuid,h.castShadow,h.receiveShadow,h.renderOrder,Object.keys(c.attributes).sort().join(",")].join("|"),d=o.get(u)??[];d.push(h),o.set(u,d)});for(const l of o.values()){if(l.length<2)continue;const h=l.map(u=>{const d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();return d.applyMatrix4(a.clone().multiply(u.matrixWorld)),d.clearGroups(),d}),c=xg(h,!1);if(h.forEach(u=>u.dispose()),!c)continue;const f=new Jt(c,l[0].material);f.castShadow=l[0].castShadow,f.receiveShadow=l[0].receiveShadow,f.renderOrder=l[0].renderOrder,f.name="merged";for(const u of l)(i=u.parent)==null||i.remove(u),u.geometry.dispose();r.add(f)}}return s.traverse(r=>r.isMesh?n++:0),{before:e,after:n}}const ss={radius:.35,edge:.15,passSill:.35,low:.5,high:1.2};function _g(s){const t=[];for(const e of s){const n=e.base??0;if(n+e.height<ss.low||n>ss.high)continue;const i=e.b[0]-e.a[0],r=e.b[1]-e.a[1],a=Math.hypot(i,r);if(a<1e-6)continue;const o=c=>[e.a[0]+i/a*c,e.a[1]+r/a*c],l=(e.openings??[]).filter(c=>c.type!=="window"&&c.sill<=ss.passSill).map(c=>[Math.max(0,c.from),Math.min(a,c.to)]).filter(([c,f])=>f>c).sort((c,f)=>c[0]-f[0]);let h=0;for(const[c,f]of l)c>h&&t.push({a:o(h),b:o(c),half:e.thickness/2}),h=Math.max(h,f);a>h&&t.push({a:o(h),b:o(a),half:e.thickness/2})}return t}function Mg(s,{a:t,b:e,half:n}){const i=e[0]-t[0],r=e[1]-t[1],a=i*i+r*r,o=a?((s[0]-t[0])*i+(s[1]-t[1])*r)/a:0,l=Math.max(0,Math.min(1,o)),h=Math.hypot(s[0]-(t[0]+i*l),s[1]-(t[1]+r*l));return n+(o===l?ss.radius:ss.edge)-h}function Al(s,t){let e=0;for(const n of t)e=Math.max(e,Mg(s,n));return e}function yg(s,t,e){const n=Al(t,s),i=r=>{const a=Al(r,s);return a<=0||a<n-1e-9};for(const r of[e,[e[0],t[1]],[t[0],e[1]]])if(i(r))return r;return t}function bg(s,t){const e=[...s].sort((n,i)=>n.elevation-i.elevation);return e.filter(n=>n.elevation<=t-.8).pop()??e[0]}const Wi={normal:68,wide:100,wheelRate:.0012,pinchRate:.01},Sg=1.5,Xi={near:1.5,height:1.2,time:.6,angle:1.5,fold:.85};var Ul;class r1{constructor(t){Dt(this,"renderer");Dt(this,"scene",new fc);Dt(this,"camera",new Oe(45,1,.08,120));Dt(this,"controls");Dt(this,"materials");Dt(this,"builder");Dt(this,"model");Dt(this,"onViewChange");Dt(this,"anim",null);Dt(this,"ready",!1);Dt(this,"hq");Dt(this,"last",performance.now());Dt(this,"reduce",((Ul=window.matchMedia)==null?void 0:Ul.call(window,"(prefers-reduced-motion: reduce)").matches)??!1);Dt(this,"sun");Dt(this,"walking",!1);Dt(this,"grab",!1);Dt(this,"walls",new Map);Dt(this,"walkFov",Wi.normal);Dt(this,"issueMarkers",!0);Dt(this,"keys",new Set);Dt(this,"stick",null);Dt(this,"ray",new W0);Dt(this,"override",null);Dt(this,"ssao",null);Dt(this,"aoTarget",null);Dt(this,"aoQuad",null);Dt(this,"dirty",2);Dt(this,"aoPending",!1);Dt(this,"lastDraw",0);Dt(this,"rising",null);Dt(this,"mergeInfo",{before:0,after:0});Dt(this,"inset",0);Dt(this,"cover",0);Dt(this,"eyeVel",0);this.host=t;const e=Math.min(window.innerWidth,window.innerHeight)<600;this.hq=!e;const n=this.renderer=new Lo({antialias:!0});n.shadowMap.enabled=!0,n.shadowMap.type=vo,n.outputEncoding=Zt,n.toneMapping=Wl,n.toneMappingExposure=.86,t.prepend(n.domElement),this.scene.background=wg();try{const r=new ao(n);this.scene.environment=r.fromScene(new Z0,.04).texture}catch{}this.scene.fog=new Po(14673900,35,95),this.scene.add(new B0(15266040,9075816,.32));const i=this.sun=new H0(16773596,1.35);i.position.set(-6,22,18),i.target.position.set(3.5,0,5),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),n.shadowMap.autoUpdate=!1;for(const r of["pointerdown","wheel"])n.domElement.addEventListener(r,()=>this.rising&&this.finishAnimation(),{capture:!0,passive:!0});Object.assign(i.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:70}),i.shadow.bias=-8e-4,i.shadow.normalBias=.015,this.scene.add(i,i.target),this.controls=new $0(this.camera,n.domElement),this.controls.enableDamping=!1,this.controls.addEventListener("change",()=>this.invalidate()),this.materials=new Wn(n),this.setupAO(),this.setupWalk(n.domElement),new ResizeObserver(()=>this.resize()).observe(t),this.applyQuality(),requestAnimationFrame(r=>this.loop(r))}get grabLook(){return this.grab}set grabLook(t){this.grab=t,this.walking&&(this.controls.rotateSpeed=t?-.35:.35)}load(t){var e;this.walls.clear(),this.rising=null,this.builder&&(this.scene.remove(this.builder.root),this.builder.root.traverse(n=>{var i;return(i=n.geometry)==null?void 0:i.dispose()})),this.model=t,this.builder=new fg(t,this.materials).build(),this.mergeInfo=vg(this.builder.root,new Set([...this.builder.labelGroups.values(),...this.builder.doors,...[...this.builder.pieces.values()].map(n=>n.children[0])])),this.scene.add(this.builder.root),this.updateShadows(),(e=document.fonts)==null||e.ready.then(()=>{var n;return(n=this.builder)==null?void 0:n.makeLabels()}),this.showIssueMarkers(this.issueMarkers),this.fitSun(),this.ready=!1,t.views[0]&&this.setView(t.views[0].id),this.warmUp()}warmUp(){const t=this.renderer;this.scene.traverse(r=>{const a=r.material;if(a)for(const o of Array.isArray(a)?a:[a])this.materials.evenOut(o)}),t.compile(this.scene,this.camera);const e=this.ssao;if(!this.hq||!(e!=null&&e.normalMaterial))return;const n=t.getRenderTarget(),i=[];try{t.setRenderTarget(e.normalRenderTarget),t.compile(this.scene,this.camera),this.scene.traverse(r=>{const a=r;a.isMesh&&(i.push([a,a.material]),a.material=e.normalMaterial)}),t.compile(this.scene,this.camera)}finally{for(const[r,a]of i)r.material=a;t.setRenderTarget(n)}}rebuild(t,e){const n=this.camera.position.clone(),i=this.controls.target.clone();this.load(t),this.ready=!1,e&&this.setView(e),this.camera.position.copy(n),this.controls.target.copy(i),this.controls.update(),this.invalidate()}rise(t=1.4){if(!this.builder||this.walking||this.reduce)return;this.finishAnimation();const e=this.camera.position.clone(),n=this.controls.target,i=e.distanceTo(n)*1.15,r=new B(n.x,n.y+i,n.z+i*.04);this.rising={t:0,length:t,from:r,to:e},this.builder.root.scale.y=.001,this.camera.position.copy(r),this.controls.update(),this.invalidate()}stepRise(t){const e=this.rising;if(!e||!this.builder)return!1;e.t=Math.min(1,e.t+t/e.length);const n=e.t<.5?4*e.t**3:1-Math.pow(-2*e.t+2,3)/2;return this.builder.root.scale.y=Math.max(.001,n),this.camera.position.lerpVectors(e.from,e.to,n),this.renderer.shadowMap.needsUpdate=!0,e.t>=1&&(this.rising=null),!0}setView(t){var a,o;const e=(a=this.model)==null?void 0:a.views.find(l=>l.id===t);if(!e||!this.builder)return;this.rising&&this.finishAnimation(),this.builder.layers.forEach((l,h)=>l.visible=!(e.hide??[]).includes(h)),this.updateShadows(),this.builder.labelGroups.forEach((l,h)=>l.visible=e.labels===h);const n=new B(...e.pos);let i;const r=this.controls;if(this.walking=!!e.look,e.look){const l=new B(...e.look).sub(n).normalize();i=n.clone().add(l.multiplyScalar(.01)),Object.assign(r,{enableZoom:!1,enablePan:!1,rotateSpeed:this.grabLook?-.35:.35,minDistance:0,maxDistance:1/0,minPolarAngle:Math.PI/2-.6,maxPolarAngle:Math.PI/2+.6}),this.camera.fov=this.walkFov}else i=new B(...e.target??[0,0,0]),Object.assign(r,{enableZoom:!0,enablePan:!0,rotateSpeed:.9,minDistance:3,maxDistance:60,minPolarAngle:0,maxPolarAngle:Math.PI/2+.05}),this.camera.fov=45;this.camera.updateProjectionMatrix(),!e.look&&this.camera.aspect<1&&n.copy(this.fitBack(n,i,e.hide??[])),this.reduce||!this.ready?(this.camera.position.copy(n),r.target.copy(i),this.ready=!0,this.anim=null):this.anim={t:0,p0:this.camera.position.clone(),t0:r.target.clone(),p1:n,t1:i},(o=this.onViewChange)==null||o.call(this,e)}fitBack(t,e,n){const i=this.model,r=[];for(const l of(i==null?void 0:i.walls)??[]){if(n.includes(l.layer))continue;const h=i.levels.find(u=>u.id===l.level),c=(h==null?void 0:h.elevation)??0,f=c+(l.base??0)+l.height;for(const[u,d]of[l.a,l.b])r.push(new B(u,c,d),new B(u,f,d))}if(!r.length)return t;const a=this.camera.clone(),o=t.clone().sub(e);for(let l=1;l<3;l*=1.05)if(a.position.copy(e).addScaledVector(o,l),a.lookAt(e),a.updateMatrixWorld(),r.every(h=>Math.abs(h.clone().project(a).x)<=.92))return a.position.clone();return e.clone().addScaledVector(o,3)}get highQuality(){return this.hq}set highQuality(t){this.hq=t,this.applyQuality()}invalidate(t=2){this.dirty=Math.max(this.dirty,t)}updateShadows(){this.renderer.shadowMap.needsUpdate=!0,this.invalidate()}applyQuality(){const t=window.devicePixelRatio||1;this.renderer.setPixelRatio(this.hq?Math.min(t,2):Math.min(t,1)),this.resize(),this.updateShadows()}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;if(!(!t||!e)){if(this.renderer.setSize(t,e,!1),this.ssao){const n=this.renderer.getPixelRatio(),i=Math.round(t*n),r=Math.round(e*n);this.ssao.setSize(i,r),this.ssao.beautyRenderTarget.setSize(1,1),this.aoTarget.setSize(i,r)}this.camera.aspect=t/e,this.applyInset(t,e),this.camera.updateProjectionMatrix(),this.applyCover(),this.builder&&this.renderer.render(this.scene,this.camera),this.invalidate()}}setInset(t){Math.abs(t-this.inset)<.5||(this.inset=t,this.applyInset(this.host.clientWidth,this.host.clientHeight),this.camera.updateProjectionMatrix(),this.invalidate())}applyInset(t,e){const n=e-this.inset;this.inset>0&&t&&n>50?(this.camera.aspect=t/n,this.camera.setViewOffset(t,n,0,0,t,e)):(this.camera.aspect=t/e,this.camera.clearViewOffset())}setCover(t){Math.abs(t-this.cover)<.5||(this.cover=t,this.applyCover(),this.invalidate())}applyCover(){const t=this.renderer,e=this.host.clientWidth,n=this.host.clientHeight,i=this.override?0:Math.min(this.cover,n-1);i>0&&e&&n?(t.setScissor(0,i,e,n-i),t.setScissorTest(!0)):t.setScissorTest(!1)}snapshot(t=1200,e=800,n="image/jpeg"){const i=this.renderer,r=new pt;i.getSize(r);const a=i.getPixelRatio();i.setPixelRatio(1),i.setScissorTest(!1),i.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.controls.update(),i.render(this.scene,this.camera);const o=i.domElement.toDataURL(n,.9);return i.setPixelRatio(a),i.setSize(r.x,r.y,!1),this.camera.aspect=r.x/r.y,this.applyInset(r.x,r.y),this.camera.updateProjectionMatrix(),this.applyCover(),o}finishAnimation(){this.rising&&this.builder&&(this.builder.root.scale.y=1,this.camera.position.copy(this.rising.to),this.rising=null,this.controls.update(),this.updateShadows(),this.invalidate()),this.anim&&(this.camera.position.copy(this.anim.p1),this.controls.target.copy(this.anim.t1),this.anim=null)}setRenderOverride(t){this.override=t,this.applyCover(),this.invalidate()}loop(t){if(this.override){this.last=t,this.override(),requestAnimationFrame(c=>this.loop(c));return}const e=Math.min(.1,(t-this.last)/1e3);this.last=t;const n=this.anim;if(n){n.t=Math.min(1,n.t+e/.35);const c=n.t<.5?2*n.t*n.t:1-Math.pow(-2*n.t+2,2)/2;this.camera.position.lerpVectors(n.p0,n.p1,c),this.controls.target.lerpVectors(n.t0,n.t1,c),n.t>=1&&(this.anim=null)}const i=this.stepRise(e),r=this.walking&&!n?this.walkStep(e):!1,a=this.walking&&!n&&(r||this.eyeVel!==0)?this.followFloor(e):(this.eyeVel=0)!=0,o=this.stepDoors(e),l=this.controls.update();!!n||i||r||a||o||l||this.dirty>0?(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&this.renderAO(),this.dirty>0&&this.dirty--,this.lastDraw=t):(this.aoPending||t-this.lastDraw>1e3)&&(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&this.renderAO(),this.aoPending=!1,this.lastDraw=t),requestAnimationFrame(c=>this.loop(c))}setupAO(){try{const t=this.renderer;if(!t.capabilities.isWebGL2)return;const e=t.getSize(new pt),n=Math.max(1,e.x),i=Math.max(1,e.y),r=new xn(this.scene,this.camera,n,i);Object.assign(r,{kernelRadius:.45,minDistance:4e-4,maxDistance:.012,output:2}),r.beautyRenderTarget.setSize(1,1),this.ssao=r,this.aoTarget=new Xe(n,i),this.aoQuad=new Sc(new We({uniforms:{tAO:{value:this.aoTarget.texture},strength:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:["uniform sampler2D tAO;","uniform float strength;","varying vec2 vUv;","void main() {","  float ao = texture2D(tAO, vUv).r;","  gl_FragColor = vec4(vec3(mix(1.0, ao, strength)), 1.0);","}"].join(`
`),blending:_o,blendEquation:vn,blendSrc:Mo,blendDst:Zs,depthTest:!1,depthWrite:!1,toneMapped:!1}))}catch(t){console.warn("部屋の隅の陰（SSAO）が使えないため、通常の描き方にします",t),this.ssao=null}}renderAO(){const t=this.renderer;this.ssao.render(t,this.aoTarget,this.aoTarget,0,!1),t.setRenderTarget(null);const n=t.autoClear;t.autoClear=!1,this.aoQuad.render(t),t.autoClear=n}applyAt(t,e,n,i,r){if(!this.builder)return{ok:!1,reason:"間取りが開かれていません"};const a=this.hitAt(t,e);if(!a)return{ok:!1,reason:"建物の上に落としてください"};const o=a.object,l=this.materials.lib;if(n==="floor"||n==="wetFloor"){const h=o.userData.tag;return h!=null&&h.startsWith("floor:")?(this.applyToTarget(h,i,r),{ok:!0,target:h,label:`${o.userData.tagLabel} の床`}):{ok:!1,reason:"床材は、部屋の床の上に落としてください"}}return n==="wallcloth"?o.material!==l.lining?{ok:!1,reason:"クロスは、室内の壁に落としてください"}:(this.applyToTarget("house:wallcloth",i,r),{ok:!0,target:"house:wallcloth",label:"家全体のクロス"}):n==="door"?o.material!==l.door?{ok:!1,reason:"建具は、室内のドアに落としてください"}:(this.applyToTarget("house:door",i,r),{ok:!0,target:"house:door",label:"家全体の室内建具"}):{ok:!1,reason:"この建材は、まだ 3D に当てられません（形の置き換えと一緒に、あとの段階で対応）"}}faceAt(t,e){var n;return((n=this.hitAt(t,e))==null?void 0:n.object.userData.face)??null}setAccent(t,e){var i;this.materials.setAccentColor(e);const n=this.materials.accent();(i=this.builder)==null||i.root.traverse(r=>{const a=r.userData.face;if(!a)return;const o=r;r.userData.extMat||(r.userData.extMat=o.material),o.material=t.has(a)?n:r.userData.extMat}),this.invalidate()}applyToTarget(t,e,n){var i;if(this.invalidate(),t.startsWith("floor:")){const r=this.materials.variantMaterial(e,n);(i=this.builder)==null||i.root.traverse(a=>{if(a.userData.tag!==t)return;const o=a;a.userData.origMat||(a.userData.origMat=o.material),o.material=r})}else t==="house:wallcloth"?this.materials.applyToLibrary("lining",n):t==="house:door"&&this.materials.applyToLibrary("door",n)}cameraState(t){const e=n=>Math.round(n*1e3)/1e3;return{pos:this.camera.position.toArray().map(e),target:this.controls.target.toArray().map(e),fov:this.camera.fov,viewId:t}}flyTo(t){t.viewId&&this.setView(t.viewId),this.finishAnimation(),this.camera.fov=t.fov,this.camera.updateProjectionMatrix(),this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:new B(...t.pos),t1:new B(...t.target)},this.reduce&&this.finishAnimation()}setRay(t,e){const n=this.renderer.domElement.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new pt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.camera)}hitAt(t,e,n=!1){return this.builder?(this.setRay(t,e),this.ray.intersectObject(this.builder.root,!0).find(i=>{const r=i.object,a=r.material;return!r.isMesh||!js(r)?!1:a.transparent?n&&a.type!=="MeshBasicMaterial":!0})??null):null}pieceAt(t,e){var a;if(!((a=this.builder)!=null&&a.pieces.size))return null;this.setRay(t,e);const n=[...this.builder.pieces.values()].filter(o=>o.visible&&js(o)),i=this.ray.intersectObjects(n,!0)[0];let r=(i==null?void 0:i.object)??null;for(;r&&!this.builder.pieces.has(r.name);)r=r.parent;return(r==null?void 0:r.name)??null}floorPointAt(t,e,n){var a,o;const i=((o=(a=this.model)==null?void 0:a.levels.find(l=>l.id===n))==null?void 0:o.elevation)??0;this.setRay(t,e);const r=this.ray.ray.intersectPlane(new Ln(new B(0,1,0),-i),new B);return r?new pt(r.x,r.z):null}pieceState(t){var n;const e=(n=this.builder)==null?void 0:n.pieces.get(t);return e?{x:e.position.x,z:e.position.z,rot:Math.round(oo.radToDeg(-e.rotation.y)*10)/10,hidden:!e.visible,home:e.userData.home.clone()}:null}setPiece(t,e){var i;const n=(i=this.builder)==null?void 0:i.pieces.get(t);n&&(e.x!=null&&(n.position.x=e.x),e.z!=null&&(n.position.z=e.z),e.rot!=null&&(n.rotation.y=-oo.degToRad(e.rot)),e.hidden!=null&&(n.visible=!e.hidden),this.updateShadows())}pieceOnScreen(t){var h,c,f,u,d;const e=(h=this.builder)==null?void 0:h.pieces.get(t),n=(f=(c=this.model)==null?void 0:c.pieces)==null?void 0:f.find(m=>m.id===t);if(!e||!n)return null;const i=((d=(u=this.model)==null?void 0:u.levels.find(m=>m.id===n.level))==null?void 0:d.elevation)??0,r=this.renderer.domElement.getBoundingClientRect();this.camera.updateMatrixWorld();const a=(m,p)=>{const g=new B(m,i,p).applyMatrix4(e.matrixWorld).project(this.camera);return[r.left+(g.x+1)/2*r.width,r.top+(1-g.y)/2*r.height]};e.updateMatrixWorld();const[o,l]=n.size;return{corners:[a(-o/2,-l/2),a(o/2,-l/2),a(o/2,l/2),a(-o/2,l/2)],center:a(0,0)}}showIssueMarkers(t){var e;this.issueMarkers=t,this.updateShadows(),(e=this.builder)==null||e.root.traverse(n=>{n.userData.tag==="issue"&&(n.visible=t)})}findFloorTarget(t){var n;let e=null;return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tagLabel===t&&String(i.userData.tag).startsWith("floor:")&&(e=i.userData.tag)}),e}floorLabel(t){var n;let e="";return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tag===t&&(e=String(i.userData.tagLabel??""))}),e}hasTarget(t){var n;if(t.startsWith("house:"))return!0;let e=!1;return(n=this.builder)==null||n.root.traverse(i=>e||(e=i.userData.tag===t)),e}resetMaterials(){var t;this.invalidate(),(t=this.builder)==null||t.root.traverse(e=>{e.userData.origMat&&(e.material=e.userData.origMat,delete e.userData.origMat)}),this.materials.resetLibrary()}setupWalk(t){const e=()=>{var r;return/INPUT|TEXTAREA|SELECT/.test(((r=document.activeElement)==null?void 0:r.tagName)??"")};window.addEventListener("keydown",r=>{if(!this.walking||e())return;const a=r.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(a)&&(this.keys.add(a),r.preventDefault())}),window.addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("wheel",r=>{this.walking&&(r.preventDefault(),this.setWalkFov(this.walkFov*Math.exp(r.deltaY*(r.ctrlKey?Wi.pinchRate:Wi.wheelRate))))},{passive:!1}),t.addEventListener("dblclick",r=>this.walkTo(r.clientX,r.clientY));let n=null,i=null;t.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&(i={x:r.clientX,y:r.clientY,t:r.timeStamp})}),t.addEventListener("pointerup",r=>{if(r.pointerType!=="touch"||!i)return;const a=Math.hypot(r.clientX-i.x,r.clientY-i.y)<10&&r.timeStamp-i.t<300;i=null,a&&(n&&r.timeStamp-n.t<350&&Math.hypot(r.clientX-n.x,r.clientY-n.y)<40?(n=null,this.walkTo(r.clientX,r.clientY)):n={x:r.clientX,y:r.clientY,t:r.timeStamp})})}get walkFovNow(){return this.walkFov}setWalkFov(t){this.walkFov=Math.min(Wi.wide,Math.max(Wi.normal,t)),!(!this.walking||this.camera.fov===this.walkFov)&&(this.camera.fov=this.walkFov,this.camera.updateProjectionMatrix(),this.dirty=Math.max(this.dirty,2))}walkTo(t,e){if(!this.walking||!this.builder)return;const n=this.renderer.domElement,i=n.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new pt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),this.camera);const r=this.ray.intersectObject(this.builder.root,!0).find(l=>{var h;return l.object.visible&&(((h=l.face)==null?void 0:h.normal.y)??0)>.5&&js(l.object)});if(!r)return;const a=this.controls.target.clone().sub(this.camera.position),o=new B(r.point.x,r.point.y+1.5,r.point.z);this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:o,t1:o.clone().add(a)}}press(t,e){e&&this.walking?this.keys.add(t):this.keys.delete(t)}setStick(t){this.stick=this.walking?t:null}get isWalking(){return this.walking}followFloor(t){if(!this.builder)return!1;const e=this.camera.position,n=this.materials.lib,i=new Set([n.floor,n.tile,n.concrete,n.tread]);this.ray.set(e,new B(0,-1,0)),this.ray.far=2.6;const r=this.ray.intersectObject(this.builder.root,!0).find(m=>{var g;const p=m.object;return(((g=m.face)==null?void 0:g.normal.y)??0)>.5&&js(p)&&(String(p.userData.tag??"").startsWith("floor:")||i.has(p.material))});if(this.ray.far=1/0,!r)return!1;const a=r.point.y+Sg,o=a-e.y;if(Math.abs(o)<.002&&Math.abs(this.eyeVel)<.01||Math.abs(o)>1.2)return this.eyeVel=0,!1;const l=.3,h=2/l,c=h*t,f=1/(1+c+.48*c*c+.235*c*c*c),u=(this.eyeVel-h*o)*t;this.eyeVel=(this.eyeVel-h*u)*f;const d=a+(-o+u)*f-e.y;return e.y+=d,this.controls.target.y+=d,!0}stepDoors(t){var a;const e=(a=this.builder)==null?void 0:a.doors;if(!(e!=null&&e.length))return!1;const n=this.camera.position;let i=!1;for(const o of e){const l=o.userData.door;l.at||(o.parent.updateWorldMatrix(!0,!1),l.at=o.parent.localToWorld(new B(l.cx,l.cy,0)),l.base=o.position.x)}let r=null;if(this.walking){const o=this.controls.target.clone().sub(n);let l=1/0;for(const h of e){const c=h.userData.door.at,f=c.x-n.x,u=c.z-n.z,d=Math.hypot(f,u);if(d>=Xi.near||Math.abs(n.y-c.y)>=Xi.height)continue;const m=(f*o.x+u*o.z)/(d*Math.hypot(o.x,o.z)||1),p=d*(m>.3?1:2.5);p<l&&(l=p,r=h)}}for(const o of e){const l=o.userData.door,h=r==null?void 0:r.userData.door,c=r&&h&&o.parent===r.parent&&Math.abs(l.cx-h.cx)<.01?1:0,f=l.open??0;if(f===c)continue;f===0&&(l.side=l.swingTo?-l.swingTo:o.parent.worldToLocal(n.clone()).z>=0?1:-1),l.open=Math.min(1,Math.max(0,f+Math.sign(c-f)*(t/Xi.time)));const u=l.open*l.open*(3-2*l.open);l.kind==="swing"?o.rotation.y=l.dir*(l.side??1)*u*Xi.angle:l.kind==="slide"?o.position.x=l.base+l.dir*(l.dist??0)*u:o.scale.x=1-Xi.fold*u,i=!0}return i}walkStep(t){var d,m;if(!this.keys.size&&!this.stick)return!1;const e=this.keys,n=(e.has("w")||e.has("arrowup")?1:0)-(e.has("s")||e.has("arrowdown")?1:0)+(((d=this.stick)==null?void 0:d.f)??0),i=(e.has("d")?1:0)-(e.has("a")?1:0)+(((m=this.stick)==null?void 0:m.s)??0),r=(e.has("arrowleft")?1:0)-(e.has("arrowright")?1:0),a=this.camera.position,o=this.controls.target,l=o.clone().sub(a);r&&(l.applyAxisAngle(new B(0,1,0),r*t*1.4),o.copy(a).add(l));const h=new B(l.x,0,l.z).normalize(),c=new B(-h.z,0,h.x),f=h.multiplyScalar(n).add(c.multiplyScalar(i));if(f.lengthSq()===0)return!!r;f.normalize().multiplyScalar(1.4*t*Math.min(1,Math.hypot(n,i)));const u=this.model?bg(this.model.levels,a.y):void 0;if(u){let p=this.walls.get(u.id);p||this.walls.set(u.id,p=_g(this.model.walls.filter(_=>_.level===u.id)));const[g,M]=yg(p,[a.x,a.z],[a.x+f.x,a.z+f.z]);if(f.set(g-a.x,0,M-a.z),f.lengthSq()===0)return!!r}return a.add(f),o.add(f),!0}setNorth(t,e){this.model&&(this.model.north=t,this.model.views=this.model.views.map(n=>e.find(i=>i.id===n.id)??n),this.fitSun(),this.invalidate())}fitSun(){var a;if(!this.builder)return;const t=new Ri;if(this.builder.layers.forEach((o,l)=>l!=="site"&&t.expandByObject(o)),t.isEmpty())return;const e=t.getCenter(new B),n=t.getSize(new B).length()/2+2;this.sun.target.position.copy(e);const[i,r]=wc((a=this.model)==null?void 0:a.north);this.sun.position.copy(e).add(new B(-.45*-r-.75*i,1,-.45*i-.75*r).normalize().multiplyScalar(n*2.2)),Object.assign(this.sun.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.5,far:n*4.5}),this.sun.shadow.camera.updateProjectionMatrix()}}function js(s){for(let t=s;t;t=t.parent)if(!t.visible)return!1;return!0}function wg(){const s=document.createElement("canvas");s.width=4,s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#9fbfd9"),e.addColorStop(.55,"#d6e3ec"),e.addColorStop(1,"#eef1ef"),t.fillStyle=e,t.fillRect(0,0,4,256);const n=new Ro(s);return n.encoding=Zt,n}const Vo={firstFloorHeight:.5,storyHeight:2.9,ceiling:2.4,doorHead:2,entranceDoorHead:2.33,openingHead:2,windowHead:2,windowHeight:1.1,sweepWindowMin:1.8,wainscotHeight:1.1,hangingDrop:.4,parapetHeight:1.1,extThickness:.15,intThickness:.11,lowConfidence:.6},Tg={exterior:{thickness:160,render:!0},interior:{thickness:130,render:!0},koshikabe:{thickness:130,render:!0},sagari:{thickness:130,render:!0},opening:{thickness:0,render:!1},kamachi:{thickness:100,render:!0},guard:{thickness:80,render:!0},parapet:{thickness:120,render:!0}},Cl={inner:65,outer:95},Eg={jo:1.6562,tsubo:3.3124};function Ag(s){const t=/^\d{3}(\d{2})/.exec(s??"");if(!t)return null;const e=Number(t[1]);return e<18?e*100+70:e*100+30}function Cc(s){const t=/^(\d{3})(\d{2})/.exec(s??"");return t?{width:Number(t[1])*10,height:Number(t[2])*100}:null}class Cg{constructor(){Dt(this,"counts",new Map)}add(t,e=1){this.counts.set(t,(this.counts.get(t)??0)+e)}list(){return[...this.counts].map(([t,e])=>`${t}（${e} 件）`)}}const Lg={kitchen:850,vanity:800,toilet:400,slop_sink:600,fridge:1800,cupboard:2e3,genkan_tall:2400,genkan_low:900,counter:850,shelf:2e3,washer:1e3,dining:700,desk:700,furniture:450,tvboard:450,sofa3:800,sofa2:800,bed_s:450,bed_sd:450,bed_d:450},Ll=900,Pl=550,Vn={pitch:4,eaveMm:600,thickness:.18,aboveCeiling:.55,wallOuter:.095},Dn={grid:910,railInset:95,railHeight:.8,slab:.12,tread:.03,nosing:.025,riser:.012,guard:1},Lc={scale:100,glyph:{maxSize:2.5,minSegs:5},pen:{wallMin:.15,face:[.17,.3],faceSame:.05,sash:[.136,.16],markMin:.12,treadMax:.07},penFit:{face:.191,sash:.148,faceRange:[.155,.215],sashRatio:[.7,.82],same:.004,merged:.3,thin:.04,shortest:.3},wall:{thickness:[90,130],grid:227.5,snap:35,joinGap:170,reach:140,overshoot:300,minLength:150,groupMin:1500,clusterGap:800,floorMin:1e4},opening:{min:200,markLength:[280,650],entranceMin:900,wideSliding:1200,entranceNear:2500,terraceGap:400,arcPiece:120,arcMin:4,arcFit:.7,arcCover:.3,dot:80,arcRatio:[.75,1.2],doubleRatio:[.3,.65],doorLeaf:[600,1100],fixMin:200,maskCover:40,maskThick:250,maskLong:3e3},tile:{depth:[150,1050],gap:[150,450],merge:15,even:.2,minLength:80,straight:5,joint:.25,domaIn:600,domaMax:6e6},windowNote:{widthTolerance:120,distance:3e3,between:1e3},doorNote:{distance:500},north:{arm:[8,80],middle:[.15,.85],square:6,piece:4,round:.4,radius:[1.5,60],pieces:12,gap:.6,share:.8,glyph:4,longer:.06},step:{depth:[200,600],tol:40,join:30,face:150,grid:[100,600]},deck:{lines:8,pitch:[60,160],cover:.6,span:.5,minLength:600,join:1e3,merge:600,snap:300,penMax:.2,closedCover:.5},balcony:{doorOut:600},room:{minArea:12e5,domaLevel:-200,joTolerance:.5,joRatio:.06,gap:[300,1e3]},stair:{tread:[750,1e3],pitch:[190,290]},stairWalk:{circle:[35,140],circlePieces:240,circleJoin:8,arrow:400,minLine:60,grid:910,pitch:227.5,minTreads:4,treadLength:[550,1150]},carport:{minWall:300,probe:250,join:60,minSide:2400,maxSide:12e3,minArea:12e6,cover:.6,buildingCover:.35},garage:{level:-500,aboveGround:20,shutterHeight:2400,shutterMin:1800,shutterWide:3600,inside:600},ceiling:{pen:[.27,.32],dash:320,gap:170,tilted:5,minLength:1500,step:120,noteNear:1500,reach:600,range:[2e3,4e3],slab:500},voidMark:{min:1500,corner:120,gap:700},guard:{height:1100,near:200},item:{dashMax:200,dashGap:140,corner:90,dashedSize:[400,2700],square:160,washer:[450,760],washerNear:1300,fridge:[560,860],fridgeNear:3500,furnitureLong:[700,2600],furnitureShort:[400,1300],sofa3:1500,labelNear:1e3,storageShort:[250,1e3],storageLong:[350,4e3]},slant:{minAngle:4,angle:1.5,length:[600,5e3],face:[35,75],cover:.4,end:150},maxPages:6,bed:{penMin:.05,gap:65,long:[1750,2350],short:[700,1850],edge:60,pillow:650},fixture:{penMax:.1,join:3,looseJoin:8,wallHalf:65,burner:[110,320],kitchenLong:[1500,3600],kitchenShort:[550,1250],sink:[280,1100],tubMin:450,toiletLong:[500,950],toiletShort:[300,650],basinLong:[350,950],basinShort:[250,650],basinGap:450,drain:[30,120],counterGap:15,counterWidth:[450,2300],counterDepth:[350,800]},porch:{depth:1365,side:455,step:300,minDepth:600,maxDepth:3e3,maxSide:2275,overlap:300,edgeNear:80,edgeCover:.7}},yn={slab:.3,capHeight:.05,capOver:.05,probe:.2,step:.1,ductWidth:.25,ductEnd:.45,ductMinArea:10},Rl=.01,qi={drop:.03,tile:.02},ee={kitchen:.85,tub:.55,tubRim:.08,toiletSeat:.42,toiletTank:.8,vanity:.8,mirror:[1,1.8],bed:.45,headboard:.8,futon:.12},De={dpi:200,underlayQuality:.9,pickRadius:4,shadeMin:60,shadeMax:243,shadeRange:12,outline:1,blob:360,blobShare:.4,speck:80,line:110,evenRange:6,even:.55,chip:700,chipRatio:2,ring:[2,5],chipDark:.35,tint:12,box:300,boxRatio:2.5,boxFill:.65,counter:[450,1200,4e3],counterLight:.2,counterBand:3,counterEdge:.66,light:215,thin:100,beside:[3,7,.5,.8],heavy:150,strip:[64,300,3,3],minThickness:50,maxThickness:330,minLength:100,minNew:100,share:.3,stretch:140,face:25,merge:120,join:260,alone:600,stub:150,touch:130,pillar:400,slim:3,pillarThickness:220,outlined:.8,long:2500,row:60,exteriorThickness:175,scale:100,stair:{dark:120,gap:2,minWidth:570,maxWidth:1050,maxRun:3800,minTread:195,maxTread:250,fill:.15,core:.8,line:.85,newels:[30,110,200],step:1,slack:64,slackTurn:38,inner:150,away:12,exit:130,apart:12,closed:.8,ray:.75,bend:12,dotReach:60,dotRing:.3,sameWidth:150,sameTread:14,lowerPart:.75,minSteps:10,maxSteps:17},outer:{minThickness:100,gap:6e3,near:120,row:130,reach:200,dark:130,over:40,trim:60,along:.75,apart:38,white:248,blank:.85,onEdge:130,missed:100,post:2700,postFill:.8,piece:150,cell:20,open:300,minArea:12,jog:350,overlap:300,off:120},balcony:{edge:120,narrow:200,minArea:1.2},terrace:{cell:2,dark:110,tint:24,minArea:1.5,side:900,fill:.6,grout:[110,225],line:.7,joint:300,share:.5},lowered:{cell:2,dark:110,tint:24,floorTint:10,inward:450,min:1,doma:14,garage:45},voidStair:300,compass:{label:/概略方位|方位/,box:[70,140,8],dark:110,minInk:60,minSize:30,round:.15,inner:.85,reach:.6,gap:.35},elevation:{band:[110,215],tint:18,bandMin:4e3,bandHeight:250,maxHeight:12e3,paper:235,minWidth:3e3,minHeight:3e3,widthTolerance:400,beside:120,diff:30,minWindow:250,maxWindow:2500,floorSnap:150,nameBelow:6e3,pages:4},kitchen:{from:550,extend:2e3,gap:60,line:120},labels:{fonts:["MS UI Gothic","MS PGothic","MS Gothic","Meiryo","Yu Gothic","BIZ UDPGothic","Hiragino Sans","Noto Sans JP","sans-serif"],height:[200,330],gap:[300,1e3],turnBelow:3,heightStep:25,dark:120,tint:60,charMax:450,score:.72,pick:.8,stack:1.6,room:50,roomMax:.6,roomMin:8e5,toilet:[400,750],kitchen:1800,maxArea:{"トイレ|便所":3.5,浴室:5,"洗面|脱衣|ランドリー":9,"WIC|SIC|WCL|FCL|クローゼット|収納|物入|納戸|パントリー":9,玄関:9,書斎:9}},voids:{dark:130,tint:60,shrink:3,angle:[8,82],step:1,gap:2,cover:.85,apart:2,busy:.25,min:1500,corner:250,side:500,on:.9,beside:[80,450],parallel:.5,shrinkLoss:.004},restore:{ink:.002,paper:200,black:24,white:250,range:60,smoothReach:2,smoothRange:22,line:175,tint:60,ridge:26,solid:136,solidReach:2,solidAs:192,pages:4,soft:.37,skewDark:140,skewMin:400,skewMax:2.5,skewStep:.05,skewFrom:.1,skewGain:1.15},opening:{min:250,max:3700,maxInside:3200,touch:60,overlap:20,reach:150,plain:130,post:60,dark:130,black:50,tint:60,over:40,trim:60,long:.75,part:.4,sash:130,arrow:[570,650],barb:[57,115],barbLine:.8,beside:.5,arrowOff:170,gridBeyond:[80,600],gridLine:[600,.25],hingeOut:40,hingeIn:110,arc:.9,leaf:.6,inner:.3,swing:[.72,1.02],swingMax:1400,double:[.36,.52],doubleMin:500,clear:.75,plainOff:.2,doubleWide:650,alike:.06,pocket:.5,pocketThin:.5,insideWindow:180,offCentre:.12,halfDoor:300,doubleMax:1e3,entrance:850,fold:[140,420],foldHalf:[25,130],foldAt:700,foldFoot:40,foldMin:900,foldLine:.9,casement:170,casementAngle:[36,54],casementLine:.92,grain:.2,combined:1e3,single:.6,tick:65,slideMin:600,wide:1400,shutter:2200,sweep:2e3,toCentre:220,same:160,bareArrows:5,bareArc:.9,bareSlide:[600,1900],freeDouble:400,freePair:[15,60],freeArc:[.44,.53],freeLight:215,freeClear:.6,freeEnd:160,freeOff:90,stubSeed:64,stubShare:.7,stubEdge:.45,stubRange:24,stubMax:1500,stubJoin:400,stubFace:.65},stairSide:{inWall:60,toWall:150,share:.5,minBand:60,maxBand:190,line:.75,white:244,tint:8,clear:.8,beyond:400,minLength:300},stack:{long:900,step:50,fine:75,candidates:12,near:100,exterior:2,outside:.5,carried:.75,match:.3,matchStair:.15},auto:{shades:9,rough:.3,shadeMin:140,shadeMax:230,apart:4,dark:60,edge:3,minThickness:70,long:600,cell:400,cellMin:10,reach:9,typical:150,enough:2e4,dense:1.5,flatRange:3,flat:.82,side:3e3,margin:300,walls:6}},rs="flatroof",me=s=>Math.round(s*1e4)/1e4;function Pc([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}function Rc(s,t){const e=Math.max(1,Math.ceil(s/yn.step)),n=[];for(let i=0;i<e;i++){const r=s*i/e,a=s*(i+1)/e;if(!t((r+a)/2))continue;const o=n[n.length-1];o&&r-o[1]<1e-6?o[1]=a:n.push([r,a])}return n}function Dc(s,t,e,n,i=[]){return s.filter(r=>r.level===t&&r.kind==="ext").flatMap(r=>{const a=(r.base??0)+r.height,o=r.b[0]-r.a[0],l=r.b[1]-r.a[1],h=Math.hypot(o,l),c=Math.abs(l)<.001;if(a<e+yn.slab||!c&&Math.abs(o)>.001||h<.05)return[];const f=[o/h,l/h],u=[-f[1],f[0]],d=g=>{const M=r.a[0]+f[0]*g,_=r.a[1]+f[1]*g;return i.some(x=>{const y=x.b[0]-x.a[0],T=x.b[1]-x.a[1],C=Math.hypot(y,T);if(C<.05||Math.abs(y*f[1]-T*f[0])/C>.01)return!1;const P=((M-x.a[0])*y+(_-x.a[1])*T)/C;return Math.abs((M-x.a[0])*T-(_-x.a[1])*y)/C<=.05&&P>=-.01&&P<=C+.01})},m=g=>!d(g)&&[-.2,yn.probe].every(M=>!n.some(_=>Pc([r.a[0]+f[0]*g+u[0]*M,r.a[1]+f[1]*g+u[1]*M],_))),p=(r.thickness+yn.capOver)/2;return Rc(h,m).map(([g,M])=>{const _=g<1e-6?-p:g,x=M>h-1e-6?h+p:M,y=c?[r.a[0]+f[0]*_,r.a[0]+f[0]*x]:[r.a[0]-p,r.a[0]+p],T=c?[r.a[1]-p,r.a[1]+p]:[r.a[1]+f[1]*_,r.a[1]+f[1]*x];return{type:"box",layer:"roof",level:t,tag:rs,material:"roof",box:[me(Math.min(...y)),me(Math.max(...y)),me(a-.01),me(a+yn.capHeight),me(Math.min(...T)),me(Math.max(...T))]}})})}function Pg(s,t){const e=s.filter(g=>g.level===t&&g.material==="roof"),n=e.flatMap(g=>g.polygon);if(!n.length)return[];const i=n.map(g=>g[0]),r=n.map(g=>g[1]),a=Math.min(...i),o=Math.max(...i),l=Math.min(...r),h=Math.max(...r);if((o-a)*(h-l)<yn.ductMinArea)return[];const c=o-a>=h-l,f=c?(l+h)/2:(a+o)/2,u=(c?a:l)+yn.ductEnd,d=(c?o-a:h-l)-yn.ductEnd*2,m=Math.max(...e.map(g=>g.y+g.thickness));return Rc(d,g=>e.some(M=>Pc(c?[u+g,f]:[f,u+g],M.polygon))).map(([g,M])=>{const _=yn.ductWidth/2;return{type:"box",layer:"roof",level:t,tag:rs,material:"flatSteel",shadow:!1,box:c?[me(u+g),me(u+M),me(m),me(m+.006),me(f-_),me(f+_)]:[me(f-_),me(f+_),me(m),me(m+.006),me(u+g),me(u+M)]}})}function xs(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function Qs(s){const t=xs(s);if(Math.abs(t)<1e-9){const i=s.length||1;return[s.reduce((r,a)=>r+a[0],0)/i,s.reduce((r,a)=>r+a[1],0)/i]}let e=0,n=0;for(let i=0;i<s.length;i++){const[r,a]=s[i],[o,l]=s[(i+1)%s.length],h=r*l-o*a;e+=(r+o)*h,n+=(a+l)*h}return[e/(6*t),n/(6*t)]}function Ce([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}const St=s=>Math.round(s*1e4)/1e4;function Rg(s){const t=[...s.levels].sort((S,R)=>S.elevation-R.elevation),e=t[t.length-1],n=[],i=[],r=[],a=[],o=[],l=[],h=S=>s.rooms.filter(R=>R.level===S&&R.polygon.length>=3),c=S=>t[S+1],f=Og(t.map(S=>h(S.id)));t.forEach((S,R)=>{var k;const A=c(R),E=h(S.id),L=s.walls.filter(b=>b.level===S.id);for(const b of E){const V=b.polygon.map(([q,z])=>[St(q),St(z)]);if(r.push({level:S.id,name:f.get(b)??b.name,sub:Ug(b),label:Qs(b.polygon).map(St),labelSize:Bg(b),polygon:V,floorOffset:b.floorOffset,ceiling:b.ceiling}),b.void)continue;const G=b.floorOffset,W=(k=b.holes)!=null&&k.length?{holes:b.holes.map(q=>q.map(([z,O])=>[St(z),St(O)]))}:{};if(R===0)n.push({layer:S.id,level:S.id,polygon:V,...W,y:-S.elevation,thickness:St(S.elevation+G-.03),material:"found"});else{const q=t[R-1],z=Math.max(q.ceiling,...h(q.id).map(X=>X.floorOffset+(X.ceiling??q.ceiling))),O=Math.min(G-.4,q.elevation+z+.005-S.elevation);n.push({layer:S.id,level:S.id,polygon:V,...W,y:St(O),thickness:St(G-.03-O),material:"ceil"})}n.push({layer:S.id,level:S.id,polygon:V,...W,y:St(G-.03),thickness:.03,material:Hg(b.name)?"concrete":Gg(b.name)||(b.floorOffset??0)<=Vg?"tile":"floor",tag:`floor:${b.id}`,tagLabel:`${S.name} ${b.name}`});const[Y,D]=Qs(b.polygon),U=b.ceiling??S.ceiling;a.push({layer:S.id,level:S.id,at:[St(Y),St(G+U-.25),St(D)],intensity:.3,distance:7,decay:1.8}),o.push({type:"downlight",layer:S.id,level:S.id,at:[St(Y),St(G+U),St(D)]})}for(const b of E){const V=b.polygon.map(([U,q])=>[St(U),St(q)]),G=b.void?S.ceiling:b.ceiling??S.ceiling,W=b.ceiling==null&&b.floorOffset<0?Math.max(S.ceiling,b.floorOffset+G):b.floorOffset+G,{covered:Y,open:D}=Ig(V,A?h(A.id).map(U=>U.polygon):[]);if(!b.void)for(const U of Y)n.push({layer:"roof",level:S.id,polygon:U,y:St(W),thickness:.02,material:"ceil"});for(const U of D)n.push({layer:"roof",level:S.id,polygon:U,y:St(W),thickness:.3,material:"ceil"}),n.push({layer:"roof",level:S.id,polygon:U,y:St(W+.3),thickness:.02,material:"roof"})}for(const b of s.walls.filter(V=>V.level===S.id)){const V=b.kind==="ext",G=b.base??Math.min(0,...zl(b,E).map(D=>D.floorOffset)),W=Math.max(S.ceiling,...zl(b,E).map(D=>D.ceiling??S.ceiling)),Y=(b.height??(V?S===e?W+.55:S.height:W))-(b.base==null?G:0);i.push({level:S.id,layer:S.id,a:[St(b.a[0]),St(b.a[1])],b:[St(b.b[0]),St(b.b[1])],thickness:b.thickness,kind:b.kind,...G?{base:St(G)}:{},height:St(Y),...V?{inside:Il(b,E),liningHeight:St((S===e?W:S.height)-G)}:{},...V?tx(b,Il(b,E),E):{},openings:b.openings.map(D=>{const U=V&&D.type==="door"&&!/^(entrance|shutter)/.test(D.style??""),q=U&&Xg(b,D),z=q&&R===0;return{type:z?"window":D.type,from:St(D.from),to:St(D.to),sill:St(D.style==="shutter"||V&&/^entrance/.test(D.style??"")?0:D.sill-G),head:St(D.style==="shutter"?D.head:D.head-G),...D.type==="door"&&Kg(b,D,E)?{glass:!0}:U&&!z?{exterior:!0,...q?{glassDoor:!0}:jg(b,D,E,L)?{storage:!0}:{}}:{},...z?{style:"window_vertical"}:D.style?{style:D.style}:{},...D.type==="door"&&!V?Yg(b,D,E):{},...D.type==="door"&&!V?Jg(b,D,E):{},...D.hinge?{hinge:D.hinge}:{},...D.split!=null?{split:St(D.split)}:{}}})})}});const u=t[0];for(const S of i){if(S.level!==u.id||S.kind!=="ext")continue;const R=S.base??0,A=St(u.elevation+R-.001),E=S.b[0]-S.a[0],L=S.b[1]-S.a[1],k=Math.hypot(E,L);if(A<=0||k<.01)continue;const b=S.thickness/2-Rl,V=S.thickness/2-Rl,G=E/k,W=L/k,Y=-W*b,D=G*b,U=[S.a[0]-G*V,S.a[1]-W*V],q=[S.b[0]+G*V,S.b[1]+W*V],z=[[U[0]+Y,U[1]+D],[q[0]+Y,q[1]+D],[q[0]-Y,q[1]-D],[U[0]-Y,U[1]-D]].map(([O,X])=>[St(O),St(X)]);n.push({layer:u.id,level:u.id,polygon:z,y:St(-u.elevation),thickness:A,material:"found"})}t.forEach((S,R)=>{const A=c(R)?h(c(R).id).map(E=>E.polygon):[];o.push(...Dc(i,S.id,S.ceiling,A,c(R)?i.filter(E=>E.level===c(R).id&&E.kind==="ext"&&E.base==null):[]))}),e&&o.push(...Pg(n,e.id));const d=ex(s);o.push({type:"box",layer:"site",box:[St(d.minX-30),St(d.maxX+30),-.1,0,St(d.minZ-30),St(d.maxZ+30)],material:"grass",shadow:!1}),o.push({type:"box",layer:"site",box:[St(d.minX-2),St(d.maxX+2),0,.01,St(d.minZ-2),St(d.maxZ+2)],material:"gravel",shadow:!1});const m=(d.minX+d.maxX)/2,p=(d.minZ+d.maxZ)/2,g=d.maxX-d.minX,M=d.maxZ-d.minZ,_=Math.max(Math.max(g,M)*.95+6,(e.elevation+e.ceiling)*1.8+2),x=(e.elevation+e.ceiling)/2,[y,T]=wc(s.north),[C,P]=[-T,y],v=(S,R,A)=>[St(m+_*(S*C+R*y)),A,St(p+_*(S*P+R*T))],w=s.north!=null;l.push({id:"extSW",label:w?"南西":"左下",group:"exterior",pos:v(-.7,-1,4.5),target:[St(m),St(x),St(p)]}),l.push({id:"extSE",label:w?"南東":"右下",group:"exterior",pos:v(.8,-1,5.5),target:[St(m),St(x),St(p)]}),l.push({id:"extNW",label:w?"北西":"左上",group:"exterior",pos:v(-.8,1,4.5),target:[St(m),St(x),St(p)]}),t.forEach((S,R)=>{const A=["roof",...t.slice(R+1).map(E=>E.id)];l.push({id:`plan${S.id}`,label:S.name,group:"plan",pos:[St(m),St(S.elevation+Math.max(g,M)*1.7+4),St(p+M*.35+1)],target:[St(m),S.elevation,St(p)],hide:A,labels:S.id})});for(const S of t)for(const R of h(S.id)){if(R.void||Math.abs(xs(R.polygon))<3)continue;const A=S.elevation+R.floorOffset,{stand:E,look:L}=R.whole?Qg(R.polygon,s.walls.filter(k=>k.level===S.id)):kg(R.polygon,[...(s.obstacles??[]).filter(k=>k.level===S.id).map(k=>k.box),...zg(s.walls.filter(k=>k.level===S.id))]);l.push({id:`int${R.id}`,label:f.get(R)||"部屋",group:"interior",pos:[St(E[0]),St(A+1.5),St(E[1])],look:[St(L[0]),St(A+1.5),St(L[1])]})}return{version:1,...s.north!=null?{north:s.north}:{},meta:{name:s.name,subtitle:"図面をなぞって作成",note:"高さ（床・天井・屋根）は、なぞりデータの階高・天井高・床の上がり下がりから自動で作っています。"},levels:t.map(S=>({id:S.id,name:S.name,elevation:S.elevation,height:S.height,ceiling:S.ceiling})),layers:[...t.map(S=>({id:S.id,name:S.name})),{id:"roof",name:"屋根"},{id:"site",name:"敷地"}],rooms:r,walls:i,slabs:n,primitives:o,lights:a,views:l}}const Dl=.3;function Dg(s,[t,e,n,i]){return[[0,t,1],[0,n,-1],[1,e,1],[1,i,-1]].reduce((a,[o,l,h])=>a.flatMap((c,f)=>{const u=a[(f+1)%a.length],d=(c[o]-l)*h,m=(u[o]-l)*h,p=d>=0?[c]:[];if(d*m<0){const g=d/(d-m);p.push([St(c[0]+(u[0]-c[0])*g),St(c[1]+(u[1]-c[1])*g)])}return p}),s)}function Ig(s,t){if(!t.length)return{covered:[],open:[s]};const e=s.every((f,u)=>{const d=s[(u+1)%s.length];return Math.abs(f[0]-d[0])<.001||Math.abs(f[1]-d[1])<.001}),n=s.map(f=>f[0]),i=s.map(f=>f[1]),r=(f,u)=>f>Math.min(...u)&&f<Math.max(...u),a=(f,u)=>[...new Set([...u,...t.flatMap(d=>d.map(m=>St(m[f]))).filter(d=>r(d,u))])].sort((d,m)=>d-m),o=a(0,n),l=a(1,i),h={covered:[],open:[]},c={covered:0,open:0};for(let f=0;f+1<l.length;f++){let u=null;const d=()=>{u&&h[u.kind].push([[u.x0,l[f]],[u.x1,l[f]],[u.x1,l[f+1]],[u.x0,l[f+1]]]),u=null};for(let m=0;m+1<o.length;m++){const p=[(o[m]+o[m+1])/2,(l[f]+l[f+1])/2];if(!e){const M=Dg(s,[o[m],l[f],o[m+1],l[f+1]]),_=M.length>=3?Math.abs(xs(M)):0;if(_<1e-4)continue;const x=[M.reduce((T,C)=>T+C[0],0)/M.length,M.reduce((T,C)=>T+C[1],0)/M.length],y=t.some(T=>Ce(x,T))?"covered":"open";c[y]+=_,h[y].push(M);continue}if(!Ce(p,s)){d();continue}const g=t.some(M=>Ce(p,M))?"covered":"open";c[g]+=(o[m+1]-o[m])*(l[f+1]-l[f]),u&&u.kind===g?u.x1=o[m+1]:(d(),u={kind:g,x0:o[m],x1:o[m+1]})}d()}return c.open<Dl&&c.covered>=c.open?{covered:[s],open:[]}:c.covered<Dl?{covered:[],open:[s]}:h}function zg(s){return s.flatMap(t=>{const e=t.b[0]-t.a[0],n=t.b[1]-t.a[1],i=Math.hypot(e,n);if(i<1e-6)return[];const r=[e/i,n/i];return t.openings.filter(a=>a.type==="door"&&/swing/.test(a.style??"swing")).map(a=>{const o=(a.from+a.to)/2,l=(a.to-a.from)/2+.1,h=t.a[0]+r[0]*o,c=t.a[1]+r[1]*o;return[h-l,c-l,h+l,c+l]})})}function kg(s,t=[]){const[e,n,i,r]=Ng(s),a=Math.min(.45,(i-e)/2),o=Math.min(.45,(r-n)/2),l=[{stand:[i-a,r-o],look:[e,n]},{stand:[e+a,r-o],look:[i,n]},{stand:[i-a,n+o],look:[e,r]},{stand:[e+a,n+o],look:[i,r]}],h=([f,u])=>Math.min(1/0,...t.map(([d,m,p,g])=>Math.hypot(Math.max(d-f,0,f-p),Math.max(m-u,0,u-g)))),c=l.find(f=>h(f.stand)>=.5)??l.reduce((f,u)=>h(u.stand)>h(f.stand)?u:f);return{stand:[St(c.stand[0]),St(c.stand[1])],look:[St(c.look[0]),St(c.look[1])]}}function Ng(s){const t=[...new Set(s.map(o=>St(o[0])))].sort((o,l)=>o-l),e=[...new Set(s.map(o=>St(o[1])))].sort((o,l)=>o-l),n=[t[0],e[0],t[t.length-1],e[e.length-1]],i=e.slice(1).map((o,l)=>t.slice(1).map((h,c)=>{const f=(t[c]+h)/2,u=(e[l]+o)/2;return[0,.96].every(d=>[-1,1].every(m=>[-1,1].every(p=>Ce([f+(h-t[c])/2*d*m,u+(o-e[l])/2*d*p],s))))}));let r=n,a=0;for(let o=0;o+1<t.length;o++)for(let l=0;l+1<e.length;l++){let h=t.length-1;for(let c=l;c+1<e.length;c++){let f=o;for(;f<h&&i[c][f];)f++;if(h=f,h===o)break;const u=t[h]-t[o],d=e[c+1]-e[l],m=u*d*Math.min(u,d);m>a+1e-9&&(a=m,r=[t[o],e[l],t[h],e[c+1]])}}return r}const Fg=s=>/CL|WIC|SIC|クローゼット|収納|物入|押入|納戸|パントリー/i.test(s);function Og(s){const t=new Map;for(const e of s){const n=new Map;for(const i of e){const r=i.name==="寝室"?"洋室":i.name;t.set(i,r),!(!r||i.void||Fg(r))&&n.set(r,[...n.get(r)??[],i])}for(const[i,r]of n){if(r.length<2)continue;const a=new Map(r.map(o=>[o,Qs(o.polygon)]));r.sort((o,l)=>{const[h,c]=a.get(o),[f,u]=a.get(l);return Math.abs(c-u)>.5?c-u:h-f}),r.forEach((o,l)=>t.set(o,`${i}${String.fromCharCode(65+l)}`))}}return t}function Ug(s){if(!s.name||s.whole)return"";const t=[],e=Math.abs(xs(s.polygon));return!s.void&&e>0&&t.push(`${(e/Eg.jo).toFixed(1)}帖`),s.floorOffset&&t.push(`${s.floorOffset>0?"+":""}${Math.round(s.floorOffset*1e3)}`),s.ceiling&&t.push(`CH${Math.round(s.ceiling*1e3)}`),t.join(" ")}function Bg(s){const t=Math.abs(xs(s.polygon));return Math.max(.8,Math.min(1.6,Math.sqrt(t)*.45))}const Gg=s=>/浴|ポーチ|玄関|土間/.test(s),Vg=-.1,Hg=s=>/ガレージ|車庫|カーポート/.test(s),Wg=/浴室|ユニットバス|バスルーム|^(UB|BATH)$/;function Xg(s,t){return s.openings.some(e=>e.type==="window"&&Math.max(e.from-t.to,t.from-e.to)<=qg&&!(e.style==="window_fix"&&e.sill<=.01&&Math.abs(Math.max(e.from-t.to,t.from-e.to))<.01))}const qg=Lc.opening.terraceGap/1e3;function tr(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=(t.from+t.to)/2,a=s.thickness/2+.15,o=[s.a[0]+e/i*r,s.a[1]+n/i*r];return[1,-1].map(l=>[o[0]-n/i*a*l,o[1]+e/i*a*l])}function jg(s,t,e,n){const i=r=>n.reduce((a,o)=>a+o.openings.filter(l=>l.type!=="window"&&tr(o,l).some(h=>Ce(h,r.polygon))).length,0);return e.filter(r=>tr(s,t).some(a=>Ce(a,r.polygon))).some(r=>$g.test(r.name)||Zg.test(r.name)&&i(r)===1)}const $g=/物置|倉庫|納戸|外部収納/,Zg=/^(部屋)?$/;function Yg(s,t,e){const[n,i]=tr(s,t).map(h=>{var c;return((c=e.find(f=>Ce(h,f.polygon)))==null?void 0:c.name)??""}),r=h=>/トイレ|WC|便所|洗面|脱衣|収納|物入|納戸|クローゼット|CL|WIC|パントリー|SIC|シューズ/.test(h),a=h=>/ホール|廊下|玄関|ポーチ/.test(h),o=h=>/収納|物入|納戸|クローゼット|CL|WIC|パントリー|SIC|シューズ|押入/.test(h),l=o(n)!==o(i)?{closet:!0}:{};return r(n)!==r(i)?{swingTo:r(n)?-1:1,...l}:a(n)!==a(i)?{swingTo:a(n)?-1:1,...l}:l}function Jg(s,t,e){const[n,i]=tr(s,t).map(a=>{var o;return((o=e.find(l=>Ce(a,l.polygon)))==null?void 0:o.name)??""}),r=a=>/LDK|リビング|ダイニング|居間/.test(a);return r(n)===r(i)?{}:{slideFace:r(n)?-1:1}}function Kg(s,t,e){const n=s.b[0]-s.a[0],i=s.b[1]-s.a[1],r=Math.hypot(n,i)||1,a=(t.from+t.to)/2,o=s.thickness/2+.15,l=[s.a[0]+n/r*a,s.a[1]+i/r*a];return[1,-1].some(h=>{const c=[l[0]-i/r*o*h,l[1]+n/r*o*h];return e.some(f=>Wg.test(f.name)&&Ce(c,f.polygon))})}function Qg(s,t){const e=d=>Math.min(1/0,...t.map(m=>{const p=m.b[0]-m.a[0],g=m.b[1]-m.a[1],M=p*p+g*g||1,_=Math.min(1,Math.max(0,((d[0]-m.a[0])*p+(d[1]-m.a[1])*g)/M));return Math.hypot(d[0]-m.a[0]-p*_,d[1]-m.a[1]-g*_)-m.thickness/2})),n=s.map(d=>d[0]),i=s.map(d=>d[1]);let r=Qs(s),a=-1;for(let d=Math.min(...n);d<Math.max(...n);d+=.3)for(let m=Math.min(...i);m<Math.max(...i);m+=.3){const p=Ce([d,m],s)?e([d,m]):-1;p>a&&([r,a]=[[d,m],p])}const o=24,l=d=>[Math.cos(d*2*Math.PI/o),Math.sin(d*2*Math.PI/o)],h=Array.from({length:o},(d,m)=>{const p=l(m);let g=0;for(;g<12;g+=.2){const M=[r[0]+p[0]*g,r[1]+p[1]*g];if(!Ce(M,s)||e(M)<.1)break}return g}),c=d=>[-2,-1,0,1,2].reduce((m,p)=>m+h[(d+p+o)%o],0),f=h.reduce((d,m,p)=>c(p)>c(d)?p:d,0),u=[r[0]+l(f)[0]*3,r[1]+l(f)[1]*3];return{stand:r,look:u}}function Il(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=[(s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2],o=[a[0]+r[0]*.3,a[1]+r[1]*.3];if(t.some(h=>Ce(o,h.polygon)))return 1;const l=[a[0]-r[0]*.3,a[1]-r[1]*.3];return t.some(h=>Ce(l,h.polygon))?-1:1}function tx(s,t,e){const n=s.b[0]-s.a[0],i=s.b[1]-s.a[1],r=Math.hypot(n,i);if(r<.15)return{};const a=s.thickness/2+.1,o=[-i/r*t*a,n/r*t*a],l=.05,h=Math.max(1,Math.round(r/l)),c=[];let f=-1;for(let u=0;u<=h;u++){const d=u<h?(u+.5)/h:1,m=u<h&&!e.some(p=>Ce([s.a[0]+n*d+o[0],s.a[1]+i*d+o[1]],p.polygon));if(m&&f<0&&(f=u),!m&&f>=0){const p=f/h*r,g=u/h*r;g-p>=.15&&c.push([St(f===0?-s.thickness/2:p),St(u===h?r+s.thickness/2:g)]),f=-1}}return c.length?{outdoorInside:c}:{}}function zl(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=new Set;for(const o of[.25,.5,.75]){const l=[s.a[0]+e*o,s.a[1]+n*o];for(const h of[1,-1]){const c=[l[0]+r[0]*(s.thickness/2+.05)*h,l[1]+r[1]*(s.thickness/2+.05)*h];t.filter(f=>!f.void&&Ce(c,f.polygon)).forEach(f=>a.add(f))}}return[...a]}function ex(s){const t=[...s.walls.flatMap(i=>[i.a,i.b]),...s.rooms.flatMap(i=>i.polygon)];if(!t.length)return{minX:0,maxX:8,minZ:0,maxZ:8};const e=t.map(i=>i[0]),n=t.map(i=>i[1]);return{minX:Math.min(...e),maxX:Math.max(...e),minZ:Math.min(...n),maxZ:Math.max(...n)}}const po=.5,Ki=s=>`${Math.round(s[0]/po)}_${Math.round(s[1]/po)}`;function Jr(s,t,e){const n=e[0]-t[0],i=e[1]-t[1],r=n*n+i*i;if(r<1e-9)return null;const a=((s[0]-t[0])*n+(s[1]-t[1])*i)/r;if(a<=1e-6||a>=1-1e-6)return null;const o=t[0]+n*a,l=t[1]+i*a;return Math.hypot(s[0]-o,s[1]-l)<=po?a:null}function nx(s,t,e,n){const i=[t[0]-s[0],t[1]-s[1]],r=[n[0]-e[0],n[1]-e[1]],a=i[0]*r[1]-i[1]*r[0];if(Math.abs(a)<1e-9)return null;const o=((e[0]-s[0])*r[1]-(e[1]-s[1])*r[0])/a,l=((e[0]-s[0])*i[1]-(e[1]-s[1])*i[0])/a;return o<=1e-6||o>=1-1e-6||l<=1e-6||l>=1-1e-6?null:[s[0]+i[0]*o,s[1]+i[1]*o]}function ix(s){const t=s.map(()=>[]);s.forEach((i,r)=>{s.forEach((a,o)=>{if(r!==o){for(const l of[a.a,a.b]){const h=Jr(l,i.a,i.b);h!==null&&t[r].push({t:h,p:l})}if(r<o){const l=nx(i.a,i.b,a.a,a.b);if(l){const h=Jr(l,i.a,i.b),c=Jr(l,a.a,a.b);h!==null&&t[r].push({t:h,p:l}),c!==null&&t[o].push({t:c,p:l})}}}})});const e=[],n=new Set;return s.forEach((i,r)=>{const a=[i.a,...t[r].sort((o,l)=>o.t-l.t).map(o=>o.p),i.b];for(let o=0;o+1<a.length;o++){const l=a[o],h=a[o+1];if(Ki(l)===Ki(h))continue;const c=[Ki(l),Ki(h)].sort().join("|");n.has(c)||(n.add(c),e.push({a:l,b:h}))}}),e}function sx(s){const t=ix(s),e=new Map,n=new Map,i=l=>{const h=Ki(l);return e.has(h)||(e.set(h,l),n.set(h,[])),h};for(const l of t){const h=i(l.a),c=i(l.b);n.get(h).push(c),n.get(c).push(h)}const r=(l,h)=>{const c=e.get(l),f=e.get(h);return Math.atan2(f[1]-c[1],f[0]-c[0])};for(const[l,h]of n)h.sort((c,f)=>r(l,c)-r(l,f));const a=new Set,o=[];for(const[l,h]of n)for(const c of h){if(a.has(`${l}>${c}`))continue;const f=[];let u=l,d=c,m=0;for(;!a.has(`${u}>${d}`)&&m++<1e4;){a.add(`${u}>${d}`),f.push(e.get(u));const p=n.get(d),g=p.indexOf(u),M=p[(g-1+p.length)%p.length];u=d,d=M}f.length>=3&&mo(f)>1&&o.push(f)}return o}function mo(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function rx([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}function ox(s,t){const e=[s,[s[0]+7,s[1]+11],[s[0]-11,s[1]-7],[s[0]+11,s[1]-7],[s[0]-7,s[1]+11]];for(const n of e){const i=t.filter(r=>rx(n,r)).sort((r,a)=>mo(r)-mo(a));if(i.length)return i[0]}return null}function ax(s){const t=[];for(let e=0;e<s.length;e++){const n=s[(e-1+s.length)%s.length],i=s[e],r=s[(e+1)%s.length],a=(i[0]-n[0])*(r[1]-i[1])-(i[1]-n[1])*(r[0]-i[0]);Math.abs(a)>1e-6&&t.push(i)}return t}const Pi=s=>{const t=s.p1[0]===s.p2[0],e=t?1:0;return{v:t,at:s.p1[1-e],from:Math.min(s.p1[e],s.p2[e]),to:Math.max(s.p1[e],s.p2[e]),t:s.thickness}};function lx(s,t,e,n){const i=De.outer,r=n.t/2+i.over,a=Math.ceil((n.from+i.trim)/e),o=Math.floor((n.to-i.trim)/e);if(o-a<3)return 2;const l=(f,u)=>{const d=Math.round(t.x+(n.v?u:f)),m=Math.round(t.y+t.height-(n.v?f:u));return d>=0&&m>=0&&d<s.width&&m<s.height&&s.data[m*s.width+d]<=i.dark};let h=0,c=-1/0;for(let f=Math.round((n.at-r)/e);f<=(n.at+r)/e;f++){let u=0;for(let d=a;d<=o;d++)(l(d,f)||l(d,f+1))&&u++;u<(o-a+1)*i.along||(f-c)*e<i.apart||(h++,c=f)}return h}function cx(s,t,e,n){const i=De.outer,r=(o,l)=>{let h=0,c=0;for(let f=Math.ceil((n.from+i.trim)/e);f<(n.to-i.trim)/e;f++)for(let u=Math.round((n.at+o)/e);u<(n.at+l)/e;u++){const d=Math.round(t.x+(n.v?u:f)),m=Math.round(t.y+t.height-(n.v?f:u));c++,d>=0&&m>=0&&d<s.width&&m<s.height&&s.data[m*s.width+d]>=i.white&&h++}return c?h/c:0},a=n.t/2;return r(-a*.6,a*.6)>=i.blank&&r(-a-300,-a-100)<.5&&r(a+100,a+300)<.5}function hx(s){const t=De.outer,e=[];for(const n of s)if(!(n.t<t.minThickness))for(const i of[-1,1]){const r=i>0?n.to:n.from;let a=1/0;for(const o of s)if(o!==n){if(o.v===n.v){if(Math.abs(o.at-n.at)>t.row)continue;const l=i>0?o.from-r:r-o.to;l>0&&(a=Math.min(a,l))}else if(n.at>=o.from-t.reach&&n.at<=o.to+t.reach){const l=(o.at-r)*i;l>o.t/2+t.near&&(a=Math.min(a,l))}}a>0&&a<=t.gap&&e.push({...n,from:i>0?r:r-a,to:i>0?r+a:r})}return e}function o1(s,t,e,n){const i=De.outer,r=e.map(Pi);if(!r.length)return null;const a=hx(r).filter(P=>{const v=P.to-P.from<=i.near?2:lx(s,t,n,P);return v>=2||v===1&&P.t>=De.exteriorThickness&&cx(s,t,n,P)}),o=[...r,...a],l=P=>o.flatMap(v=>v.v===P?[v.at-v.t,v.at+v.t]:[v.from-v.t,v.to+v.t]),h=l(!0),c=l(!1),f=i.cell,u=i.open*2+f*4,d=Math.min(...h)-u,m=Math.min(...c)-u,p=Math.ceil((Math.max(...h)+u-d)/f),g=Math.ceil((Math.max(...c)+u-m)/f),M=new Uint8Array(p*g);for(const P of o){const v=P.t/2,w=v,[S,R,A,E]=P.v?[P.at-v,P.at+v,P.from-w,P.to+w]:[P.from-w,P.to+w,P.at-v,P.at+v];for(let L=Math.round((A-m)/f);L<(E-m)/f;L++)M.fill(1,L*p+Math.round((S-d)/f),L*p+Math.ceil((R-d)/f))}const _=new Uint8Array(p*g),x=[0];for(_[0]=1;x.length;){const P=x.pop(),v=P%p,w=(P-v)/p;for(const S of[v>0?P-1:-1,v<p-1?P+1:-1,w>0?P-p:-1,w<g-1?P+p:-1])S>=0&&!_[S]&&!M[S]&&(_[S]=1,x.push(S))}const y=Ic(_.map(P=>1-P),p,g,Math.round(i.open/f)),T=ux(y,p,g);if(!T||T.n*f*f<i.minArea*1e6)return null;const C=Ho(T.mask,p,g).map(([P,v])=>[d+P*f,m+v*f]);return fx(C,r)}function Ic(s,t,e,n){const i=(r,a)=>{let o=r;for(const l of[1,t]){const h=o.slice();for(let c=0;c<o.length;c++)if(o[c]===a)for(let f=-n;f<=n;f++){const u=c+f*l;u>=0&&u<h.length&&(l!==1||Math.floor(u/t)===Math.floor(c/t))&&(h[u]=a)}o=h}return o};return i(i(s,0),1)}function ux(s,t,e){const n=new Uint8Array(t*e);let i=[];for(let a=0;a<s.length;a++){if(!s[a]||n[a])continue;const o=[a];n[a]=1;for(let l=0;l<o.length;l++){const h=o[l],c=h%t;for(const f of[c>0?h-1:-1,c<t-1?h+1:-1,h-t,h+t])f>=0&&f<s.length&&s[f]&&!n[f]&&(n[f]=1,o.push(f))}o.length>i.length&&(i=o)}if(!i.length)return null;const r=new Uint8Array(t*e);for(const a of i)r[a]=1;return{mask:r,n:i.length}}function Ho(s,t,e){const n=(u,d)=>u>=0&&d>=0&&u<t&&d<e&&s[d*t+u]===1,i=s.indexOf(1),r=i%t,a=(i-r)/t;let o=r,l=a,h=1,c=0;const f=[];do{const u=o+(h>0?0:h<0||c>0?-1:0),d=l+(c>0?0:c<0?-1:h>0?0:-1),m=o+(h>0?0:h<0?-1:c>0?0:-1),p=l+(c>0?0:c<0||h>0?-1:0);n(m,p)?(f.push([o,l]),[h,c]=[c,-h]):n(u,d)||(f.push([o,l]),[h,c]=[-c,h]),o+=h,l+=c}while(o!==r||l!==a||f.length>1e5);return f.push([r,a]),f}function fx(s,t){const e=De.outer;let n=s;for(;;){let a=ms(n);if(a.length<4)return null;if(a=os(a),n=as(a),a.length<=4)break;const o=a.reduce((f,u,d)=>Xn(u)<Xn(a[f])?d:f,0);if(Xn(a[o])>=e.jog)break;const l=a[(o+a.length-1)%a.length],h=a[(o+1)%a.length],c=Xn(l)>=Xn(h)?l.at:h.at;l.at=h.at=c,a.splice(o,1),n=as(os(a))}const i=ms(n);for(const a of i){const o=Math.min(a.a,a.b),l=Math.max(a.a,a.b),h=new Map;for(const f of t){const u=Math.min(l,f.to)-Math.max(o,f.from);f.v!==a.v||u<e.overlap||Math.abs(f.at-a.at)>f.t/2+e.off||h.set(f.at,(h.get(f.at)??0)+u)}const c=[...h].sort((f,u)=>u[1]-f[1])[0];c&&(a.at=c[0])}const r=as(os(i)).map(([a,o])=>[Math.round(a),Math.round(o)]);return r.length>=4?r:null}const Xn=s=>Math.abs(s.b-s.a);function ms(s){return s.map((t,e)=>{const n=s[(e+1)%s.length],i=t[0]===n[0];return i?{v:i,at:t[0],a:t[1],b:n[1]}:{v:i,at:t[1],a:t[0],b:n[0]}}).filter(t=>t.a!==t.b)}function os(s){const t=s.map(e=>({...e}));for(let e=0;t.length>1&&e<t.length;){const n=t[(e+1)%t.length];if(t[e].v!==n.v){e++;continue}const i=t[e],r=Xn(i)>=Xn(n)?i.at:n.at;t[e]={v:i.v,at:r,a:i.a,b:n.b},t.splice((e+1)%t.length,1),e=0}return t}function as(s){const t=s.map((e,n)=>{const i=s[(n+s.length-1)%s.length];return e.v?[e.at,i.at]:[i.at,e.at]});return s.forEach((e,n)=>{const i=t[n],r=t[(n+1)%t.length],a=e.v?1:0;e.a=i[a],e.b=r[a]}),t}const Wo=s=>ms(s).map(t=>({v:t.v,at:t.at,from:Math.min(t.a,t.b),to:Math.max(t.a,t.b)}));function a1(s,t,e,n,i,r){const a=De.outer,o=n.map(Pi),l=[];for(const h of Wo(i)){const c=o.filter(m=>m.v===h.v&&Math.abs(m.at-h.at)<=a.onEdge&&m.to>h.from&&m.from<h.to);if(!c.length)continue;const f=c.reduce((m,p)=>p.to-p.from>m.to-m.from?p:m).t,u=m=>c.some(g=>m>=g.from-f/2&&m<=g.to+f/2)?!1:[-.3,-.15,0,.15,.3].filter(g=>{const M=h.at+f*g,_=Math.round(t.x+(h.v?M:m)/r),x=Math.round(t.y+t.height-(h.v?m:M)/r);return _>=0&&x>=0&&_<s.width&&x<s.height&&Math.abs(s.data[x*s.width+_]-e)<=De.shadeRange}).length>=4;let d=null;for(let m=h.from;m<=h.to;m+=r){if(u(m)){d??(d=m);continue}if(d!==null&&m-d>=a.missed){const p=Math.round(d),g=Math.round(m);l.push(h.v?{p1:[h.at,p],p2:[h.at,g],thickness:f}:{p1:[p,h.at],p2:[g,h.at],thickness:f})}d=null}}return l}function dx(s,t,e,n,i,r){const a=Ho(s,t,e).map(([l,h])=>[n+l*r,i+h*r]),o=os(ms(a));return o.length>=4?as(o).map(([l,h])=>[Math.round(l),Math.round(h)]):null}function l1(s,t){const e=De.outer,n=De.balcony,i=[...s.map(Pi),...Wo(t).map(C=>({...C,t:n.edge}))];if(!i.length)return[];const r=C=>i.flatMap(P=>P.v===C?[P.at-P.t,P.at+P.t]:[P.from-P.t,P.to+P.t]),a=r(!0),o=r(!1),l=e.cell,h=l*4,c=Math.min(...a)-h,f=Math.min(...o)-h,u=Math.ceil((Math.max(...a)+h-c)/l),d=Math.ceil((Math.max(...o)+h-f)/l),m=new Uint8Array(u*d);for(const C of i){const P=Math.max(C.t/2,l),[v,w,S,R]=C.v?[C.at-P,C.at+P,C.from-P,C.to+P]:[C.from-P,C.to+P,C.at-P,C.at+P];for(let A=Math.max(0,Math.round((S-f)/l));A<Math.min(d,(R-f)/l);A++)m.fill(1,A*u+Math.max(0,Math.round((v-c)/l)),A*u+Math.min(u,Math.ceil((w-c)/l)))}const p=new Uint8Array(u*d),g=[0];for(p[0]=1;g.length;){const C=g.pop(),P=C%u,v=(C-P)/u;for(const w of[P>0?C-1:-1,P<u-1?C+1:-1,v>0?C-u:-1,v<d-1?C+u:-1])w>=0&&!p[w]&&!m[w]&&(p[w]=1,g.push(w))}const M=new Uint8Array(u*d);for(let C=0;C<M.length;C++){if(p[C]||m[C])continue;const P=C%u,v=(C-P)/u;zc([c+(P+.5)*l,f+(v+.5)*l],t)||(M[C]=1)}const _=[],x=new Uint8Array(u*d),y=Math.round(n.narrow/l),T=Ic(M,u,d,y);for(let C=0;C<T.length;C++){if(!T[C]||x[C])continue;const P=[C];x[C]=1;for(let R=0;R<P.length;R++){const A=P[R],E=A%u;for(const L of[E>0?A-1:-1,E<u-1?A+1:-1,A-u,A+u])L>=0&&L<T.length&&T[L]&&!x[L]&&(x[L]=1,P.push(L))}if(P.length*l*l<n.minArea*1e6)continue;const v=new Uint8Array(u*d);for(const R of P)v[R]=1;const w=Ho(v,u,d).map(([R,A])=>[c+R*l,f+A*l]),S=os(ms(w));S.length<4||_.push(as(S).map(([R,A])=>[Math.round(R),Math.round(A)]))}return _}function c1(s,t,e,n,i){const r=De.outer,a=n.map(Pi).filter(c=>c.t>=De.exteriorThickness),o=[],l=(c,f)=>{const u=Math.round(t.x+c/i),d=Math.round(t.y+t.height-f/i);return u>=0&&d>=0&&u<s.width&&d<s.height&&Math.abs(s.data[d*s.width+u]-e)<=De.shadeRange},h=(c,f)=>n.some(u=>{const d=Pi(u),[m,p]=d.v?[f,c]:[c,f];return Math.abs(p-d.at)<=d.t/2&&m>=d.from-d.t/2&&m<=d.to+d.t/2});for(const c of a.filter(f=>!f.v))for(const f of a.filter(u=>u.v)){const u=f.at,d=c.at,m=Math.min(c.t,f.t);if(u>c.from-m&&u<c.to+m&&d>f.from-m&&d<f.to+m||Math.max(c.from-u,u-c.to)>r.post||Math.max(f.from-d,d-f.to)>r.post||h(u,d))continue;let p=0,g=0;for(let P=-.3;P<=.31;P+=.15)for(let v=-.3;v<=.31;v+=.15)g++,l(u+P*m,d+v*m)&&p++;if(p<g*r.postFill)continue;const M=(P,v)=>{let w=0;const S=P?f.t:c.t;for(;w<r.post&&[-.3,-.15,0,.15,.3].filter(R=>P?l(u+R*S,d+v*(w+i)):l(u+v*(w+i),d+R*S)).length>=4;)w+=i;return w},[_,x,y,T]=[M(!1,-1),M(!1,1),M(!0,-1),M(!0,1)],C=P=>Math.round(P);o.push({p1:[C(u-_),C(d)],p2:[C(u+x),C(d)],thickness:c.t},{p1:[C(u),C(d-y)],p2:[C(u),C(d+T)],thickness:f.t})}return o}function h1(s,t){const e=De.outer,n=Wo(t);return s.flatMap(i=>{const r=Pi(i),a=r.v?1:0,o=t.filter(c=>Math.abs(c[1-a]-r.at)<=e.onEdge).map(c=>c[a]).concat(n.filter(c=>c.v!==r.v&&r.at>c.from&&r.at<c.to).map(c=>c.at)).filter(c=>c>r.from+e.piece&&c<r.to-e.piece).sort((c,f)=>c-f),l=[r.from,...o.filter((c,f)=>f===0||c-o[f-1]>e.piece),r.to],h=[];for(let c=0;c+1<l.length;c++){const f=(l[c]+l[c+1])/2,d=n.some(p=>p.v===r.v&&Math.abs(p.at-r.at)<=e.onEdge&&f>=p.from-20&&f<=p.to+20)||!zc(r.v?[r.at,f]:[f,r.at],t),m=h[h.length-1];m&&m.exterior===d?m.to=l[c+1]:h.push({from:l[c],to:l[c+1],exterior:d})}return h.map(c=>({...i,p1:r.v?[r.at,c.from]:[c.from,r.at],p2:r.v?[r.at,c.to]:[c.to,r.at],exterior:c.exterior}))})}function zc([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}function px(s){const t=s;return!t||t.format!=="plan-interchange"||!Array.isArray(t.floors)?!1:"y_up"in t||t.floors.some(e=>(e.walls??[]).some(n=>Array.isArray(n.p1)))}const Kr=Tg,gn=(Cl.outer-Cl.inner)/2;function mx(s){var r,a,o,l,h;if(s.y_up===!1)throw new Error("y が下向きの座標には、まだ対応していません");const t=[],e=[],n=s.floors.map((c,f)=>{var w,S,R,A,E,L,k;const u=[],d=[],m=[],p=[],g=new Map((c.walls??[]).map(b=>[b.id,b])),M=new Map,_=Math.min(0,...(c.rooms??[]).map(b=>b.floor_level_mm??0));for(const b of c.walls??[]){if(b.kind==="kamachi"&&_===0)continue;const V=Kr[b.kind],G=V??Kr.interior;if(!G.render)continue;V||e.push({floor:c.id,message:`知らない壁の種類「${b.kind}」（${b.id}）を内壁として表示`,position:[(b.p1[0]+b.p2[0])/2,(b.p1[1]+b.p2[1])/2]});let W=[...b.p1],Y=[...b.p2];if(b.kind==="exterior"&&b.outside){const U=Y[0]-W[0],q=Y[1]-W[1],z=Math.hypot(U,q)||1,O=b.outside==="right"?[q/z,-U/z]:[-q/z,U/z],X=[U/z,q/z];W=[W[0]+O[0]*gn-X[0]*gn,W[1]+O[1]*gn-X[1]*gn],Y=[Y[0]+O[0]*gn+X[0]*gn,Y[1]+O[1]*gn+X[1]*gn],M.set(b.id,gn)}const D=b.kind==="exterior"?"exterior":b.kind==="koshikabe"||b.kind==="guard"?"wainscot":b.kind==="parapet"?"outdoor":"interior";u.push({id:b.id,kind:D,start:W,end:Y,thickness:G.thickness,...(b.kind==="koshikabe"||b.kind==="guard")&&b.height_mm?{heightMm:b.height_mm}:{},...b.kind==="sagari"?{hanging:!0,hangMm:b.drop_mm??null}:{},...b.kind==="kamachi"?{baseMm:_,heightMm:-_}:{}})}for(const b of c.openings??[]){const V=g.get(b.wall),G=b.type,W=G.startsWith("window")?"window":G==="pass_through"?"opening":"door";if(V&&!((w=Kr[V.kind])!=null&&w.render))continue;const Y=b.height_mm==null&&W==="window"?Ag(b.code):null,D=b.height_mm??Y;d.push({id:b.id,category:W,type:G,wallId:b.wall,offset:b.from_mm+b.width_mm/2+(M.get(b.wall)??0),width:b.width_mm,height:D,sillHeight:b.sill_mm??null,symbol:null,isEntrance:G.startsWith("entrance"),hinge:b.hinge??null,...b.split_mm!=null?{split:b.split_mm+(M.get(b.wall)??0)}:{},...Y!=null?{heightSource:"code"}:{}})}const x=(c.walls??[]).filter(b=>b.kind!=="guard"&&b.kind!=="parapet").map(b=>({a:b.p1,b:b.p2})),y=sx(x);for(const b of c.rooms??[]){const V=b.points&&b.points.length>=3?b.points:ox(b.seed,y);V||e.push({floor:c.id,message:`部屋「${b.name}」が壁で閉じていない（床を作れない）`,position:b.seed}),m.push({id:`${c.id}-${b.id}`,name:b.name,polygon:V?ax(V).map(G=>[Math.round(G[0]),Math.round(G[1])]):null,labelPosition:b.seed,floorLevelMm:b.floor_level_mm??0,ceilingMm:b.ceiling_mm??null})}if(c.outline&&c.outline.length>=3&&(c.rooms??[]).every(b=>b.points)){const b=(c.lowered??[]).filter(W=>W.points.length>=4),V=[...b.map(W=>W.points),...(c.rooms??[]).map(W=>W.points)];(V.length?xx(c.outline,V):[{ring:c.outline,holes:[]}]).forEach(({ring:W,holes:Y},D)=>m.push({id:`${c.id}-outline${D?D+1:""}`,name:`${f+1}階`,polygon:W,whole:!0,...Y.length?{holes:Y}:{}}));for(const W of b)m.push({id:`${c.id}-${W.id}`,name:W.name,polygon:W.points,labelPosition:null,floorLevelMm:W.floor_level_mm,ceilingMm:Math.round(Vo.ceiling*1e3-W.floor_level_mm)})}for(const b of[...c.fixtures??[],...c.storage??[],...c.furniture??[]]){if(!b.size_mm){e.push({floor:c.id,message:`設備 ${b.id}（${b.kind??b.part??"?"}）は大きさ（size_mm）がないので置けない`,position:b.pos});continue}const[V,G]=b.size_mm;p.push({id:b.id,type:gx(b.kind),position:[b.pos[0],b.pos[1]],size:[V,G],rotation:b.rot_deg??0,height:b.height_mm??null,...b.back?{back:b.back,parts:(b.parts??[]).map(W=>({kind:W.kind,position:W.pos,size:W.size_mm}))}:{}})}const T=[];for(const b of c.stairs??[]){if(!((S=b.cells)!=null&&S.length)&&!((R=b.steps)!=null&&R.length)){e.push({floor:c.id,message:`階段 ${b.id} にマスがない（作らない）`});continue}T.push({id:b.id,cells:b.cells??[],rail:b.rail??null,...(A=b.steps)!=null&&A.length?{steps:b.steps,open:!!b.open,...(E=b.guards)!=null&&E.length?{guards:b.guards}:{},...(L=b.holes)!=null&&L.length?{holes:b.holes}:{}}:{}})}const C=(c.roofs??[]).map(b=>({id:b.id,kind:b.kind,points:b.points,pitch:b.pitch??null,eaveMm:b.eave_mm??null,ridge:b.ridge??null,slope:b.slope??null})),P=(c.ceilings??[]).map(b=>({id:b.id,kind:b.kind,points:b.points,heightMm:b.height_mm??null})),v=(c.outdoor??[]).filter(b=>{var V;return(b.kind==="porch"||b.kind==="step"||b.kind==="balcony")&&(((V=b.points)==null?void 0:V.length)??0)>=3}).map(b=>({kind:b.kind,points:b.points}));return{id:c.id,level:f+1,levelMm:c.level_mm??null,floorHeightMm:c.floor_height_mm??null,walls:u,openings:d,rooms:m,fixtures:p,stairs:T,roofs:C,ceilings:P,outdoor:v,voids:(c.voids??[]).map(b=>b.points),...(k=c.steps)!=null&&k.length?{steps:c.steps.map(b=>b.points)}:{}}});return{pi:{format:"plan-interchange",version:s.version,units:"mm",source:{tool:((r=s.meta)==null?void 0:r.created_by)??"jw-auto-plan",cad:"walkinhome",stage:s.stage??"detected",title:((a=s.meta)==null?void 0:a.title)??null,projectId:((o=s.meta)==null?void 0:o.project_id)??null},glToFlMm:((l=s.meta)==null?void 0:l.gl_to_fl_mm)??null,northDeg:((h=s.meta)==null?void 0:h.north_deg)??null,floors:n,warnings:[...s.warnings??[],...e,...t.map(c=>{const f=/^([^：]+)：(.*)$/.exec(c);return f?{floor:f[1],message:f[2]}:{message:c}})]},notes:t}}function gx(s){return s?/kitchen/i.test(s)?"kitchen":/^ub$|unit_?bath|^bath/i.test(s)?"unit_bath":/toilet|^wc$/i.test(s)?"toilet":/slop/i.test(s)?"slop_sink":/^washer$/i.test(s)?"washer":/vanity|wash|sink/i.test(s)?"vanity":s:"other"}function xx(s,t){const n=s.map(d=>d[0]),i=s.map(d=>d[1]),r=Math.min(...n)-25,a=Math.min(...i)-25,o=Math.ceil((Math.max(...n)+25-r)/25),l=Math.ceil((Math.max(...i)+25-a)/25),h=(d,m,p)=>{let g=!1;for(let M=0,_=d.length-1;M<d.length;_=M++)d[M][1]>p!=d[_][1]>p&&m<(d[_][0]-d[M][0])*(p-d[M][1])/(d[_][1]-d[M][1])+d[M][0]&&(g=!g);return g},c=new Uint8Array(o*l);for(let d=0;d<l;d++)for(let m=0;m<o;m++){const p=r+(m+.5)*25,g=a+(d+.5)*25;h(s,p,g)&&!t.some(M=>h(M,p,g))&&(c[d*o+m]=1)}const f=[],u=new Uint8Array(o*l);for(let d=0;d<c.length;d++){if(!c[d]||u[d])continue;const m=new Uint8Array(o*l),p=[d];u[d]=1;for(let _=0;_<p.length;_++){const x=p[_],y=x%o;m[x]=1;for(const T of[y>0?x-1:-1,y<o-1?x+1:-1,x-o,x+o])T>=0&&T<c.length&&c[T]&&!u[T]&&(u[T]=1,p.push(T))}if(p.length<16)continue;const g=dx(m,o,l,r,a,25);if(!g)continue;const M=t.filter(_=>_.every(x=>h(g,x[0],x[1])));f.push({ring:g,holes:M})}return f}const ae=s=>Math.round(s*1e4)/1e4,Vt={front:{color:"#ece9e3",roughness:.28},counter:{color:"#f3f2ef",roughness:.22},plinth:{color:"#3b3c3e",roughness:.6},carcass:{color:"#4a4b4d",roughness:.7},seam:{color:"#2b2c2e",roughness:.8},china:{color:"#f7f7f5",roughness:.12},seat:{color:"#efefec",roughness:.3},hob:{color:"#161718",roughness:.08,metalness:.2},ring:{color:"#55585c",roughness:.3},mirror:{color:"#9eadb4",roughness:.05,metalness:.7},mirrorFrame:{color:"#b4b8bb",roughness:.3,metalness:.6},ubFloor:{color:"#c9cbca",roughness:.7},apron:{color:"#eeeeeb",roughness:.25},fridge:{color:"#e4e5e4",roughness:.25,metalness:.15},washer:{color:"#f1f1ef",roughness:.3},shoe:{color:"#d9cbb6",roughness:.55},leg:{color:"#4a3a2c",roughness:.6}};function vx(s,t,e){const n=(A,E)=>{const[L,k]=e(A),b=E[0]/2e3,V=E[1]/2e3;return[L-b,L+b,k-V,k+V]},i=n(s.position,s.size),r=A=>{var L;const E=(L=s.parts)==null?void 0:L.find(k=>k.kind===A);return E?n(E.position,E.size):null},a=[],o=([A,E,L,k],b,V,G,W=0)=>{E-A>.002&&k-L>.002&&V-b>.001&&a.push({type:"box",layer:t,level:t,material:G,box:[ae(A),ae(E),ae(b),ae(V),ae(L),ae(k)],...W?{radius:W}:{}})},l=(A,E,L,k,b,V)=>a.push({type:"cylinder",layer:t,level:t,material:V,at:[ae(A),ae((k+b)/2),ae(E)],radius:ae(L),height:ae(b-k)}),h=([A,E,L,k],b)=>[A+b,E-b,L+b,k-b],c=s.back??"n",f=c==="n"||c==="s",u=f?i[1]-i[0]:i[3]-i[2],d=f?i[3]-i[2]:i[1]-i[0],m=f?(i[0]+i[1])/2:(i[2]+i[3])/2,p=c==="n"?i[2]:c==="s"?i[3]:c==="w"?i[0]:i[1],g=c==="n"||c==="w"?1:-1,M=(A,E)=>f?[m+A,p+g*E]:[p+g*E,m+A],_=(A,E,L,k)=>{const[b,V]=M(A,L),[G,W]=M(E,k);return[Math.min(b,G),Math.max(b,G),Math.min(V,W),Math.max(V,W)]},x=(A,E,L,k,b,V,G)=>{const Y=[],D=(X,K)=>{const Q=X/32*Math.PI*2,[$,Z]=M(A+Math.cos(Q)*L,E+Math.sin(Q)*k);return[ae($),ae(K),ae(Z)]},[U,q]=M(A,E),z=(f?1:-1)*g<0,O=(X,K,Q)=>Y.push(...z?[X,Q,K]:[X,K,Q]);for(let X=0;X<32;X++)O([ae(U),ae(V),ae(q)],D(X+1,V),D(X,V)),O([ae(U),ae(b),ae(q)],D(X,b),D(X+1,b)),O(D(X,b),D(X+1,V),D(X+1,b)),O(D(X,b),D(X,V),D(X+1,V));a.push({type:"mesh",layer:t,level:t,triangles:Y,material:G})},y=(A,E,L,k)=>A.forEach(b=>o(_(b-.002,b+.002,E,E+.003),L,k,Vt.seam)),T=(A,E,L,k)=>A.forEach(b=>o(_(L,k,E,E+.003),b-.002,b+.002,Vt.seam)),C=(A,E,L,k)=>o(_(A,E,L,L+.022),k-.008,k+.008,"stainless",.006),P=(A,E,L,k)=>o(_(A-.008,A+.008,E,E+.022),L,k,"stainless",.006),v=(A,E,L,k,b,V=0)=>{const[G,W,Y,D]=A,U=[G,W,...E.flatMap(z=>[z[0],z[1]])].map(z=>Math.min(W,Math.max(G,z))).sort((z,O)=>z-O),q=[Y,D,...E.flatMap(z=>[z[2],z[3]])].map(z=>Math.min(D,Math.max(Y,z))).sort((z,O)=>z-O);for(let z=0;z+1<U.length;z++)for(let O=0;O+1<q.length;O++){const X=(U[z]+U[z+1])/2,K=(q[O]+q[O+1])/2;E.some(Q=>X>Q[0]&&X<Q[1]&&K>Q[2]&&K<Q[3])||o([U[z],U[z+1],q[O],q[O+1]],L,k,b,V)}},w=(A,E,L,k)=>{const[b,V,G,W]=A,Y=.006,D=E-L;o(A,D-Y,D,k),o([b,V,G,G+Y],D,E,k),o([b,V,W-Y,W],D,E,k),o([b,b+Y,G,W],D,E,k),o([V-Y,V,G,W],D,E,k),l((b+V)/2,(G+W)/2,.035,D,D+.002,"steel")},S=(A,E,L,k,b)=>{const[V,G]=M(A,E);l(V,G,.024,L,L+.04,"stainless"),l(V,G,.013,L+.04,L+k,"stainless"),o(_(A-.011,A+.011,E,E+b),L+k-.022,L+k,"stainless"),o(_(A+.012,A+.11,E-.008,E+.008),L+k*.55,L+k*.55+.014,"stainless")},R=(A,E,L,k,b,V,G={})=>{var X,K;const W=G.plinth??0,Y=.018,D=.0025;W&&o(_(A+.01,E-.01,0,L-.06),k,k+W,Vt.plinth);const U=k+W;o(_(A,E,0,L-Y),U,b,Vt.carcass);const q=Math.max(1,Math.round((E-A)/.6)),z=(E-A)/q,O=(X=G.drawers)!=null&&X.length?[U,...G.drawers.map(Q=>U+(b-U)*Q),b]:[U,b];for(let Q=0;Q<q;Q++)for(let $=0;$+1<O.length;$++){const Z=A+z*Q+D,at=A+z*(Q+1)-D;o(_(Z,at,L-Y,L),O[$]+D,O[$+1]-D,V,.003)}if((K=G.drawers)!=null&&K.length)for(const Q of O.slice(1))for(let $=0;$<q;$++)C(A+z*$+.06,A+z*($+1)-.06,L,Q-.04);else for(let Q=0;Q<q;Q++){const $=A+z*(Q+.5),Z=Q%2===0?1:-1,at=G.tall?[U+(b-U)*.42,U+(b-U)*.58]:[b-.2,b-.05];P($+Z*(z/2-.05),L,at[0],at[1])}};if(s.type==="kitchen"||s.type==="counter"){const A=ee.kitchen,E=d,L=r("sink"),k=r("cooktop");if(R(-u/2+.005,u/2-.005,E-.025,0,A-.04,Vt.front,{plinth:.08,drawers:[.38,.72]}),v(i,L?[L]:[],A-.04,A,Vt.counter,L?0:.006),L){w(h(L,.01),A,.2,"stainless"),o(L,A-.002,A+.001,"alu");const[b,V]=[(L[0]+L[1])/2,(L[2]+L[3])/2],G=f?b-m:V-m,W=f?Math.min(Math.abs(L[2]-p),Math.abs(L[3]-p)):Math.min(Math.abs(L[0]-p),Math.abs(L[1]-p));S(G,Math.max(.03,W-.05),A,.32,.2)}if(k){o(k,A,A+.006,Vt.hob);const[b,V,G,W]=k,Y=V-b>=W-G,D=Y?V-b:W-G,U=Y?W-G:V-b;for(const[q,z,O]of[[.27,.42,1],[.73,.42,1],[.5,.78,.7]]){const X=Y?b+D*q:b+U*z,K=Y?G+U*z:G+D*q,Q=Math.min(D,U)*.19*O;l(X,K,Q,A+.006,A+.0068,Vt.ring),l(X,K,Q-.006,A+.0068,A+.0072,Vt.hob)}}}else if(s.type==="unit_bath"){o(i,0,.05,Vt.ubFloor);const A=i[1]-i[0]>=i[3]-i[2],E=r("tub")??(A?[i[0]+.05,i[1]-.05,i[2]+.05,i[2]+(i[3]-i[2])*.5]:[i[0]+.05,i[0]+(i[1]-i[0])*.5,i[2]+.05,i[3]-.05]),[L,k,b,V]=E,G=ee.tubRim;o(E,.05,.12,"white"),o(h(E,G),.12,.13,Vt.china),o([L,k,b,b+G],.12,ee.tub,"white"),o([L,k,V-G,V],.12,ee.tub,"white"),o([L,L+G,b+G,V-G],.12,ee.tub,"white"),o([k-G,k,b+G,V-G],.12,ee.tub,"white");const W=A?b-i[2]>i[3]-V?"z0":"z1":L-i[0]>i[1]-k?"x0":"x1",Y=W==="z0"?[L,k,b-.015,b]:W==="z1"?[L,k,V,V+.015]:W==="x0"?[L-.015,L,b,V]:[k,k+.015,b,V];o(Y,.05,ee.tub-.01,Vt.apron);const D=W==="z0"?[i[0],i[1],i[2],b]:W==="z1"?[i[0],i[1],V,i[3]]:W==="x0"?[i[0],L,i[2],i[3]]:[k,i[1],i[2],i[3]];D[1]-D[0]>.2&&D[3]-D[2]>.2&&l((D[0]+D[1])/2,(D[2]+D[3])/2,.06,.05,.052,"steel")}else if(s.type==="toilet"){const A=Math.min(u-.02,.44),E=Math.min(d*.3,.2),L=Math.min(.24,(d-E)/2-.01),k=Math.min(u/2-.02,.19),b=E+L;o(_(-A/2,A/2,.01,E),.36,ee.toiletTank-.02,Vt.china,.03),o(_(-A/2-.005,A/2+.005,.005,E+.008),ee.toiletTank-.02,ee.toiletTank,Vt.seat,.01),o(_(-k*.55,k*.55,E-.02,E+.06),.3,.42,Vt.china,.03),x(0,b+.02,k*.6,L*.72,0,.3,Vt.china),x(0,b,k,L,.26,ee.toiletSeat-.03,Vt.china),x(0,b,k,L,ee.toiletSeat-.03,ee.toiletSeat-.01,Vt.seat),x(0,b-.01,k*.97,L*.97,ee.toiletSeat-.01,ee.toiletSeat+.02,Vt.seat)}else if(s.type==="bed"||s.type==="futon"){const A=s.type==="futon",E=A?ee.futon:ee.bed;if(!A){o(h(i,.01),.05,E*.45,"wood",.01),o(_(-u/2,u/2,0,.05),0,ee.headboard,"wood",.012);for(const[b,V]of[[-1,1],[1,1]])o(_(b*(u/2-.06)-.03,b*(u/2-.06)+.03,d-.08*V,d-.02),0,.05,Vt.leg)}o(_(-u/2+.025,u/2-.025,A?0:.05,d-.025),A?0:E*.45,E,"bed",.05),o(_(-u/2+.01,u/2-.01,d*.3,d-.01),E-.08,E+.05,"fabric",.04);const L=u>=1.2,k=L?u/2-.12:Math.min(.6,u-.2);for(const b of L?[-u/4,u/4]:[0]){const V=r("pillow")&&!L?r("pillow"):_(b-k/2,b+k/2,.1,.42);o(V,E,E+.12,"bed",.05)}}else if(s.type==="fridge"){const A=(s.height??1800)/1e3,E=d-.01;o(_(-u/2+.01,u/2-.01,.02,E),.02,A,Vt.fridge,.02),T([A*.36,A*.6-.01],E,-u/2+.01,u/2-.01),y([0],E,A*.6,A),P(-.04,E,A*.68,A*.86),P(.04,E,A*.68,A*.86),C(-u/2+.1,u/2-.1,E,A*.36-.05),C(-u/2+.1,u/2-.1,E,A*.6-.06)}else if(s.type==="washer"){const A=Math.min((s.height??1e3)/1e3,1.05),E=Math.min(u,d)/2-.02;o(_(-E,E,.04,d-.02),.06,A-.12,Vt.washer,.03),o(_(-E,E,.04,d-.02),A-.12,A-.1,Vt.seam),o(_(-E+.02,E-.02,.2,d-.04),A-.1,A-.07,Vt.washer,.012),o(_(-E,E,.04,.18),A-.1,A,Vt.washer,.02),o(_(-E+.04,E-.04,.17,.18),A-.08,A-.02,{color:"#5a6066",roughness:.2}),o(_(-E+.03,E-.03,.05,d-.05),0,.06,Vt.plinth)}else if(s.type==="shelf"){const A=(s.height??2e3)/1e3;for(const b of[A*.9,A*.9-.3])o(_(-u/2,u/2,0,Math.min(d,.45)),b-.024,b,"wood",.004);const[E,L]=M(0,Math.min(d,.6)/2),k=f?[i[0]+.03,i[1]-.03,L-.013,L+.013]:[E-.013,E+.013,i[2]+.03,i[3]-.03];o(k,A*.9-.36,A*.9-.334,"stainless")}else if(s.type==="genkan_tall"||s.type==="genkan_low"||s.type==="cupboard"){const A=(s.height??(s.type==="genkan_low"?900:2e3))/1e3,E=A>1.2,L=s.type==="genkan_tall"?.25:.04;R(-u/2+.005,u/2-.005,d-.01,L,Math.min(A,2.4),Vt.shoe,{tall:E})}else if(s.type==="dining"||s.type==="desk"){const A=(s.height??700)/1e3,E=.03,L=.05;o(i,A-E,A,"wood",.008);for(const[k,b]of[[0,0],[0,1],[1,0],[1,1]]){const V=k?i[1]-.05-L:i[0]+.05,G=b?i[3]-.05-L:i[2]+.05;o([V,V+L,G,G+L],0,A-E,Vt.leg,.006)}s.type==="desk"&&o(_(-u/2+.1,u/2-.1,.03,.05),A-.2,A-E,Vt.leg)}else if(s.type==="sofa3"||s.type==="sofa2"){const A=Math.min((s.height??800)/1e3,.85),E=Math.min(.12,u*.08),L=Math.min(.2,d*.24),k=.42,b=s.type==="sofa3"?3:2,V=(u-2*E)/b;o(_(-u/2+.01,u/2-.01,.01,d-.01),.1,.28,"upholsteryDark",.03);for(let G=0;G<b;G++){const W=-u/2+E+V*G+.006,Y=-u/2+E+V*(G+1)-.006;o(_(W,Y,L+.01,d-.015),.27,k,"upholstery",.045),o(_(W,Y,.03,L+.06),k-.04,A-.06,"upholstery",.06),o(_(W+.01,Y-.01,.02,L+.02),A-.12,A,"upholstery",.05)}o(_(-u/2+E,u/2-E,.005,.04),.27,A-.04,"upholsteryDark",.015);for(const G of[-1,1])o(_(G<0?-u/2:u/2-E,G<0?-u/2+E:u/2,.01,d-.01),.1,.6,"upholsteryDark",.05);for(const[G,W]of[[0,0],[0,1],[1,0],[1,1]]){const[Y,D]=M(G?u/2-.08:-u/2+.08,W?d-.08:.08);l(Y,D,.018,0,.1,Vt.leg)}}else if(s.type==="vanity"){const A=ee.vanity;R(-u/2+.01,u/2-.01,d-.03,0,A-.05,Vt.front,{plinth:.1});const E=r("basin")??_(-Math.min(.24,u/2-.08),Math.min(.24,u/2-.08),Math.max(.12,d-.42),d-.06);v(_(-u/2,u/2,0,d),[E],A-.05,A,Vt.counter),w(E,A,.13,Vt.china);const L=f?(E[0]+E[1])/2-m:(E[2]+E[3])/2-m;S(L,.06,A,.2,.13),o(_(-u/2+.03,u/2-.03,.002,.03),ee.mirror[0],ee.mirror[1],Vt.mirrorFrame),o(_(-u/2+.05,u/2-.05,.03,.034),ee.mirror[0]+.02,ee.mirror[1]-.02,Vt.mirror)}else{const A=(s.height??450)/1e3;R(-u/2,u/2,d-.005,0,A,"wood",{plinth:.04,drawers:[.55]})}return a}const Ue=s=>Math.round(s*1e4)/1e4,yi=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],kc=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],_x=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2];function Pe(s,t,e){const n=s.filter((i,r)=>r===0||Math.hypot(...yi(i,s[r-1]))>1e-6);n.length>2&&Math.hypot(...yi(n[0],n[n.length-1]))<1e-6&&n.pop();for(let i=1;i+1<n.length;i++){const r=n[0],a=n[i],o=n[i+1],l=kc(yi(a,r),yi(o,r));if(Math.hypot(...l)<1e-9)continue;const h=_x(l,t)>=0?[r,a,o]:[r,o,a];e.push(...h.map(c=>c.map(Ue)))}}function Sn(s,t,e,n){const i=s.reduce((a,o)=>a+o[0],0)/s.length,r=s.reduce((a,o)=>a+o[1],0)/s.length;Pe(s.map(([a,o])=>[a,e,o]),[0,1,0],n),Pe(s.map(([a,o])=>[a,t,o]),[0,-1,0],n);for(let a=0;a<s.length;a++){const o=s[a],l=s[(a+1)%s.length],h=[(o[0]+l[0])/2-i,0,(o[1]+l[1])/2-r];Pe([[o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]]],h,n)}}function Mx(s,t,e,n,i,r={}){const a=[],o=s.pitch??Vn.pitch,l=(s.eaveMm??Vn.eaveMm)/1e3;s.pitch==null&&a.push(`屋根の勾配：既定値 ${Vn.pitch} 寸`),s.eaveMm==null&&a.push(`軒の出：既定値 ${Vn.eaveMm}mm`);const h=s.points.map(n),c=h.map(X=>X[0]),f=h.map(X=>X[1]),u=Math.min(...c),d=Math.max(...c),m=Math.min(...f),p=Math.max(...f);h.length===4&&h.every(([X,K])=>(Math.abs(X-u)<.002||Math.abs(X-d)<.002)&&(Math.abs(K-m)<.002||Math.abs(K-p)<.002))||i.push(`屋根 ${s.id} が軸にそった四角でないので、外側を囲む四角で作った`);const M=o/10,_=Vn.thickness,x=Vn.wallOuter,y=e+M*x+.01,T=d-u,C=p-m,P=r.x0?u:u-l,v=r.x1?d:d+l,w=r.z0?m:m-l,S=r.z1?p:p+l,R=y-M*l,A=[],E=[],L=s.kind;if(L==="flat")A.push([[P,y,w],[v,y,w],[v,y,S],[P,y,S]]);else if(L==="shed"){const X=s.slope??"s";s.slope==null&&a.push("片流れの向き：既定値 南へ下がる");const Q=X==="s"||X==="n"?C:T,$=(at,J)=>y+M*(X==="s"?p-J:X==="n"?J-m:X==="e"?d-at:at-u);A.push([[P,w],[v,w],[v,S],[P,S]].map(([at,J])=>[at,$(at,J),J]));const Z=y+M*Q;X==="s"&&E.push([[u,y,m],[u,Z,m],[u,y,p]],[[d,y,m],[d,Z,m],[d,y,p]],[[u,y,m],[d,y,m],[d,Z,m],[u,Z,m]]),X==="n"&&E.push([[u,y,p],[u,Z,p],[u,y,m]],[[d,y,p],[d,Z,p],[d,y,m]],[[u,y,p],[d,y,p],[d,Z,p],[u,Z,p]]),X==="e"&&E.push([[u,y,m],[u,Z,m],[d,y,m]],[[u,y,p],[u,Z,p],[d,y,p]],[[u,y,m],[u,y,p],[u,Z,p],[u,Z,m]]),X==="w"&&E.push([[d,y,m],[d,Z,m],[u,y,m]],[[d,y,p],[d,Z,p],[u,y,p]],[[d,y,m],[d,y,p],[d,Z,p],[d,Z,m]])}else{const X=s.ridge&&s.ridge!=="auto"?s.ridge:T>=C?"x":"y";!s.ridge&&L!=="hip"&&a.push("切妻の棟の向き：既定値 長い辺の向き");const K=L==="hip"?T>=C:X==="x",Q=(K?C:T)/2,$=y+M*Q;if(K){const Z=(m+p)/2;if(L==="hip"){const at=u+Q,J=d-Q;A.push([[P,R,w],[v,R,w],[J,$,Z],[at,$,Z]]),A.push([[P,R,S],[v,R,S],[J,$,Z],[at,$,Z]]),A.push([[P,R,w],[at,$,Z],[P,R,S]]),A.push([[v,R,w],[J,$,Z],[v,R,S]])}else A.push([[P,y-M*(m-w),w],[v,y-M*(m-w),w],[v,$,Z],[P,$,Z]]),A.push([[P,y-M*(S-p),S],[v,y-M*(S-p),S],[v,$,Z],[P,$,Z]]),E.push([[u,y,m],[u,$,Z],[u,y,p]],[[d,y,m],[d,$,Z],[d,y,p]])}else{const Z=(u+d)/2;if(L==="hip"){const at=m+Q,J=p-Q;A.push([[P,R,w],[P,R,S],[Z,$,J],[Z,$,at]]),A.push([[v,R,w],[v,R,S],[Z,$,J],[Z,$,at]]),A.push([[P,R,w],[Z,$,at],[v,R,w]]),A.push([[P,R,S],[Z,$,J],[v,R,S]])}else A.push([[P,y-M*(u-P),w],[P,y-M*(u-P),S],[Z,$,S],[Z,$,w]]),A.push([[v,y-M*(v-d),w],[v,y-M*(v-d),S],[Z,$,S],[Z,$,w]]),E.push([[u,y,m],[Z,$,m],[d,y,m]],[[u,y,p],[Z,$,p],[d,y,p]])}L!=="gable"&&L!=="hip"&&i.push(`屋根 ${s.id} の種類「${L}」は知らないので、切妻として作った`)}const k=[],b=[],V=[],G=(P+v)/2,W=(w+S)/2,Y=(X,K)=>[X,K].map(Q=>`${Q[0].toFixed(3)},${Q[1].toFixed(3)},${Q[2].toFixed(3)}`).sort().join("|"),D=new Map;A.forEach(X=>X.forEach((K,Q)=>D.set(Y(K,X[(Q+1)%X.length]),(D.get(Y(K,X[(Q+1)%X.length]))??0)+1)));for(const X of A){const K=kc(yi(X[1],X[0]),yi(X[2],X[0])),Q=K[1]>=0?K:[-K[0],-K[1],-K[2]];Pe(X,Q,k);const $=X.map(Z=>[Z[0],Z[1]-_,Z[2]]);Pe($,[-Q[0],-Q[1],-Q[2]],b),X.forEach((Z,at)=>{const J=X[(at+1)%X.length];(D.get(Y(Z,J))??0)>1||Pe([Z,J,[J[0],J[1]-_,J[2]],[Z[0],Z[1]-_,Z[2]]],[(Z[0]+J[0])/2-G,0,(Z[2]+J[2])/2-W],V)})}const U=[],q=[],z=1e-6;for(const X of E){const K=X.every(J=>Math.abs(J[0]-X[0][0])<z),Q=X.every(J=>Math.abs(J[2]-X[0][2])<z);if(Q&&(r.z0&&Math.abs(X[0][2]-m)<z||r.z1&&Math.abs(X[0][2]-p)<z)||K&&(r.x0&&Math.abs(X[0][0]-u)<z||r.x1&&Math.abs(X[0][0]-d)<z))continue;const $=X.map(([J,st,ht])=>[K?J+(J<(u+d)/2?-x:x):J,Math.abs(st-y)<z?e:st,Q?ht+(ht<(m+p)/2?-x:x):ht]),Z=$.reduce((J,st)=>J+st[0],0)/$.length,at=$.reduce((J,st)=>J+st[2],0)/$.length;Pe($,[Z-(u+d)/2,0,at-(m+p)/2],K?q:U)}const O=[{type:"mesh",layer:"roof",level:t,triangles:k,material:"roof"},{type:"mesh",layer:"roof",level:t,triangles:[...b,...V],material:"ceil"}];return U.length&&O.push({type:"mesh",layer:"roof",level:t,triangles:U,material:"siding",uv:"x"}),q.length&&O.push({type:"mesh",layer:"roof",level:t,triangles:q,material:"siding",uv:"z"}),{prims:O,defaulted:a}}const sn=Dn.grid,Nc=s=>s.kind==="straight"&&s.len?s.len:sn,kl=s=>s>0?1:s<0?-1:0;function Fc(s){const t=(n,i)=>[kl(i.at[0]-n.at[0]),kl(i.at[1]-n.at[1])],e=s.length;return s.map((n,i)=>{const r=i>0?t(s[i-1],s[i]):s[0].dir??(e>1?t(s[0],s[1]):[0,1]),a=i<e-1?t(s[i],s[i+1]):s[i].out??r;return{din:r,dout:a}})}function Oc(s,t){const e=Nc(s);return[s.at[0],s.at[1],t[0]?e:sn,t[0]?sn:e]}const go=s=>s.reduce((t,e)=>t+(e.kind==="straight"?e.steps??0:e.kind==="winder3"?3:e.kind==="winder2"?2:1),0);function yx(s,t,e,n,i){var d;if((d=s.steps)!=null&&d.length)return Sx(s.steps,!!s.open,t,e,n);const r=s.cells??[],a=go(r);if(!r.length||!a)return{prims:[],rails:[],rise:0,steps:0};const o=e/(a+1),l=Fc(r),h=[],c=[];let f=0;const u=m=>m.map(n);return r.forEach((m,p)=>{const{din:g,dout:M}=l[p],[_,x,y,T]=Oc(m,g),C=g[0]!==M[0]||g[1]!==M[1];if(m.kind==="straight"){const P=m.steps??0,v=Nc(m);if(!P)return;const w=k=>g[0]>0?_+k:g[0]<0?_+y-k:g[1]>0?x+k:x+T-k;for(let k=1;k<=P;k++){const b=w(v*(k-1)/P),V=w(v*k/P),G=g[0]?[[b,x],[V,x],[V,x+T],[b,x+T]]:[[_,b],[_+y,b],[_+y,V],[_,V]];Sn(Zn(u(G)),0,Ue((f+k)*o),h)}const S=m.rail??s.rail??null,R=[-g[1],g[0]],A=_+y/2,E=x+T/2,L=sn/2-Dn.railInset;for(const k of S==="both"?[1,-1]:S==="left"?[1]:S==="right"?[-1]:[]){const b=[A+R[0]*L*k,E+R[1]*L*k],V=[b[0]-g[0]*v/2,b[1]-g[1]*v/2],G=[b[0]+g[0]*v/2,b[1]+g[1]*v/2],[W,Y]=[n(V),n(G)];c.push({layer:t,level:t,from:[W[0],Ue((f+1)*o),W[1]],to:[Y[0],Ue((f+P)*o),Y[1]],height:Dn.railHeight})}f+=P}else if(m.kind==="landing"||!C)Sn(Zn(u([[_,x],[_+y,x],[_+y,x+T],[_,x+T]])),0,Ue((f+1)*o),h),m.kind!=="landing"&&i.push(`階段 ${s.id}：曲がらないマスに「${m.kind}」があるので、踊り場として作った`),f+=1;else{const P=m.kind==="winder2"?2:3,v=[_+y/2,x+T/2],w=[v[0]-g[0]*sn/2+M[0]*sn/2,v[1]-g[1]*sn/2+M[1]*sn/2],S=[-M[0],-M[1]],R=g,A=(L,k)=>[w[0]+sn*(L*S[0]+k*R[0]),w[1]+sn*(L*S[1]+k*R[1])],E=L=>{const k=Math.cos(L),b=Math.sin(L),V=Math.max(k,b);return A(k/V,b/V)};for(let L=0;L<P;L++){const k=Math.PI/2*(L/P),b=Math.PI/2*((L+1)/P),V=[w,E(k)];k<Math.PI/4&&b>Math.PI/4&&V.push(A(1,1)),V.push(E(b)),Sn(Zn(u(V)),0,Ue((f+L+1)*o),h)}f+=P}}),{prims:[{type:"mesh",layer:t,level:t,triangles:h,material:"tread"}],rails:c,rise:o,steps:a}}function bx(s,t){let e=null,n=.05;return s.forEach((i,r)=>{const a=s[(r+1)%s.length],o=Math.hypot(a[0]-i[0],a[1]-i[1]);if(o<.05)return;const l=[(a[0]-i[0])/o,(a[1]-i[1])/o],h=f=>Math.abs((f[0]-i[0])*l[1]-(f[1]-i[1])*l[0]),c=f=>(f[0]-i[0])*l[0]+(f[1]-i[1])*l[1];t.forEach((f,u)=>{const d=t[(u+1)%t.length];if(h(f)>.006||h(d)>.006)return;const m=Math.max(0,Math.min(c(f),c(d))),p=Math.min(o,Math.max(c(f),c(d)));p-m>n&&(n=p-m,e=[[i[0]+l[0]*m,i[1]+l[1]*m],[i[0]+l[0]*p,i[1]+l[1]*p]])})}),e}function Sx(s,t,e,n,i){const r=n/(s.length+1),a=[],o=[],l=s.map(u=>Zn(u.points.map(i))),h=s[0].points.slice(0,2).map(i),c=l.map((u,d)=>d?bx(u,l[d-1]):h);return l.forEach((u,d)=>{const m=Ue(r*(d+1)),p=Ue(m-Dn.tread),g=Ue(r*d),M=c[d],_=d+1<l.length?c[d+1]:null;Sn(u,p,m,a);const x=u.reduce((v,w)=>v+w[0],0)/u.length,y=u.reduce((v,w)=>v+w[1],0)/u.length;if(M){const[v,w]=M,S=Math.hypot(w[0]-v[0],w[1]-v[1]);let R=[(w[1]-v[1])/S,-(w[0]-v[0])/S];(x-v[0])*R[0]+(y-v[1])*R[1]>0&&(R=[-R[0],-R[1]]);const A=E=>[v,w,[w[0]+R[0]*E,w[1]+R[1]*E],[v[0]+R[0]*E,v[1]+R[1]*E]];Sn(A(Dn.nosing),p,m,a),Sn(A(Dn.riser),g,p,a)}const T=(v,w)=>{if(!v)return!1;const S=Math.hypot(v[1][0]-v[0][0],v[1][1]-v[0][1]);return Math.abs((w[0]-v[0][0])*(v[1][1]-v[0][1])-(w[1]-v[0][1])*(v[1][0]-v[0][0]))/S<.006},C=v=>{const w=T(M,v),S=_?T(_,v):!w,R=w&&S?m-r/2:w?m-r:S?m:m-r/2;return t?Ue(Math.max(0,R-Dn.slab)):0},P=u.map(C);for(let v=1;v+1<u.length;v++)Pe([0,v,v+1].map(w=>[u[w][0],P[w],u[w][1]]),[0,-1,0],o);u.forEach((v,w)=>{const S=(w+1)%u.length,R=u[S],A=[(v[0]+R[0])/2-x,0,(v[1]+R[1])/2-y];Pe([[v[0],P[w],v[1]],[R[0],P[S],R[1]],[R[0],p,R[1]],[v[0],p,v[1]]],A,o)})}),{prims:[{type:"mesh",layer:e,level:e,triangles:a,material:"tread"},{type:"mesh",layer:e,level:e,triangles:o,material:"whiteBoard"}],rails:[],rise:r,steps:s.length}}function wx(s,t,e,n,i){const r=[],a=[];for(const o of s.guards??[]){const l=Zn(o.points.map(i));Sn(l,o.between?0:-.5,Dn.guard,r),o.between&&Sn(l,0,Ue(n),a)}return[...r.length?[{type:"mesh",layer:e,level:e,triangles:r,material:"ceil"}]:[],...a.length?[{type:"mesh",layer:t,level:t,triangles:a,material:"ceil"}]:[]]}function Zn(s){const t=s.reduce((n,i)=>n+i[0],0)/s.length,e=s.reduce((n,i)=>n+i[1],0)/s.length;return[...s].sort((n,i)=>Math.atan2(n[1]-e,n[0]-t)-Math.atan2(i[1]-e,i[0]-t))}function Tx(s){const t=(r,a,o)=>(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]),e=Math.sign(s.reduce((r,a,o)=>{const l=s[(o+1)%s.length];return r+a[0]*l[1]-l[0]*a[1]},0))||1,n=s.map((r,a)=>a),i=[];for(;n.length>3;){let r=-1;for(let a=0;a<n.length&&r<0;a++){const[o,l,h]=[n[(a+n.length-1)%n.length],n[a],n[(a+1)%n.length]];if(t(s[o],s[l],s[h])*e<=1e-12)continue;n.some(f=>f!==o&&f!==l&&f!==h&&t(s[o],s[l],s[f])*e>=0&&t(s[l],s[h],s[f])*e>=0&&t(s[h],s[o],s[f])*e>=0)||(i.push([o,l,h]),r=a)}n.splice(r<0?0:r,1)}return n.length===3&&i.push([n[0],n[1],n[2]]),i}function Ex(s,t,e,n){const i=Math.sign(s.reduce((r,a,o)=>{const l=s[(o+1)%s.length];return r+a[0]*l[1]-l[0]*a[1]},0))||1;for(const r of Tx(s))Pe(r.map(a=>[s[a][0],t,s[a][1]]),[0,-1,0],n),Pe(r.map(a=>[s[a][0],e,s[a][1]]),[0,1,0],n);for(let r=0;r<s.length;r++){const a=s[r],o=s[(r+1)%s.length],l=[(o[1]-a[1])*i,0,-(o[0]-a[0])*i];Pe([[a[0],t,a[1]],[o[0],t,o[1]],[o[0],e,o[1]],[a[0],e,a[1]]],l,n)}}function Ax(s,t,e,n,i){const r=(s.heightMm??0)/1e3;if(!(r>0)||r>=e)return null;const a=[],o=s.points.map(i),l=Ue(n+r),h=Ue(n+e);return o.length<=4?Sn(Zn(o),l,h,a):Ex(o,l,h,a),{type:"mesh",layer:"roof",level:t,triangles:a,material:"ceil"}}function Nl(s,t,e=!1){var i;if((i=s.steps)!=null&&i.length)return(e&&s.holes?s.holes:s.steps.map(r=>r.points)).map(r=>{const a=r.map(t),o=a.map(h=>h[0]),l=a.map(h=>h[1]);return[Math.min(...o),Math.min(...l),Math.max(...o),Math.max(...l)]});const n=Fc(s.cells??[]);return(s.cells??[]).map((r,a)=>{const[o,l,h,c]=Oc(r,n[a].din),f=t([o,l]),u=t([o+h,l+c]);return[Math.min(f[0],u[0]),Math.min(f[1],u[1]),Math.max(f[0],u[0]),Math.max(f[1],u[1])]})}function Qr(s,t){const n=t.filter(([c,f,u,d])=>s.some(()=>!0)&&Cx(s,c,f,u,d));if(!n.length||!s.every((c,f)=>{const u=s[(f+1)%s.length];return Math.abs(c[0]-u[0])<1e-4||Math.abs(c[1]-u[1])<1e-4}))return null;const r=[...new Set([...s.map(c=>c[0]),...n.flatMap(c=>[c[0],c[2]])].map(c=>Math.round(c*1e4)/1e4))].sort((c,f)=>c-f),a=[...new Set([...s.map(c=>c[1]),...n.flatMap(c=>[c[1],c[3]])].map(c=>Math.round(c*1e4)/1e4))].sort((c,f)=>c-f),o=(c,f)=>{const u=(r[c]+r[c+1])/2,d=(a[f]+a[f+1])/2;return Uc(s,u,d)&&!n.some(([m,p,g,M])=>u>m&&u<g&&d>p&&d<M)},l=[];let h=[];for(let c=0;c+1<a.length;c++){const f=[];for(let d=0;d+1<r.length;d++){if(!o(d,c))continue;const m=f[f.length-1];m&&Math.abs(m.x1-r[d])<1e-4?m.x1=r[d+1]:f.push({x0:r[d],x1:r[d+1],z0:a[c],z1:a[c+1]})}const u=[];for(const d of f){const m=h.find(p=>Math.abs(p.x0-d.x0)<1e-4&&Math.abs(p.x1-d.x1)<1e-4&&Math.abs(p.z1-d.z0)<1e-4);m?(m.z1=d.z1,u.push(m)):(l.push(d),u.push(d))}h=u}return l.map(c=>[[c.x0,c.z0],[c.x1,c.z0],[c.x1,c.z1],[c.x0,c.z1]])}function Uc(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){const[a,o]=s[i],[l,h]=s[r];o>e!=h>e&&t<(l-a)*(e-o)/(h-o)+a&&(n=!n)}return n}function Cx(s,t,e,n,i){for(let a=0;a<=4;a++)for(let o=0;o<=4;o++)if(Uc(s,t+(n-t)*(a+.5)/5,e+(i-e)*(o+.5)/5))return!0;return s.some(([a,o])=>a>t&&a<n&&o>e&&o<i)}function Lx(s,t,e,n,i){const r=Zn(s.points.map(i)),a=r.reduce((h,c)=>h+c[0],0)/r.length,o=r.reduce((h,c)=>h+c[1],0)/r.length,l=[];Pe(r.map(([h,c])=>[h,n,c]),[0,-1,0],l);for(let h=0;h<r.length;h++){const c=r[h],f=r[(h+1)%r.length];Pe([[c[0],e,c[1]],[f[0],e,f[1]],[f[0],n,f[1]],[c[0],n,c[1]]],[a-(c[0]+f[0])/2,0,o-(c[1]+f[1])/2],l)}return{type:"mesh",layer:"roof",level:t,triangles:l,material:"ceil"}}function Px(s,t){const e=s.points.map(t),n=e.map(r=>r[0]),i=e.map(r=>r[1]);return[Math.min(...n),Math.min(...i),Math.max(...n),Math.max(...i)]}const vt=s=>Math.round(s*1e4)/1e4;function Fl(s){const t=s;if(!t||t.format!=="plan-interchange")throw new Error("plan-interchange の形式ではありません");const e=/^(\d+)\.(\d+)\./.exec(String(t.version??""));if(!e)throw new Error(`バージョンが読めません：${t.version}`);if(e[1]!=="0"||e[2]!=="1")throw new Error(`このバージョン（${t.version}）にはまだ対応していません。対応しているのは 0.1.x です`);if(t.units&&t.units!=="mm")throw new Error(`単位が mm ではありません：${t.units}`);if(!Array.isArray(t.floors)||!t.floors.length)throw new Error("階のデータがありません")}function u1(s,t=Vo){var w,S,R,A,E,L,k,b,V,G,W,Y;px(s)&&(Fl(s),s=mx(s).pi),Fl(s);const e=s,n=[],i=new Cg,r=e.glToFlMm!=null?e.glToFlMm/1e3:t.firstFloorHeight;e.glToFlMm==null&&i.add(`地面から 1 階の床まで：既定値 ${t.firstFloorHeight}m`);const a=[...e.floors].sort((D,U)=>D.level-U.level),o=a.flatMap(D=>[...(D.walls??[]).flatMap(U=>[U.start,U.end]),...(D.rooms??[]).flatMap(U=>U.polygon??[])]);if(!o.length)throw new Error("壁も部屋もありません");const l=Math.min(...o.map(D=>D[0])),h=Math.max(...o.map(D=>D[1])),c=D=>[vt((D[0]-l)/1e3),vt((h-D[1])/1e3)],f=a.map(D=>(D.levelMm==null&&i.add(`階の床の高さ：既定値（階高 ${t.storyHeight}m × 下の階の数）`),D.floorHeightMm||i.add(`階高：既定値 ${t.storyHeight}m`),{id:D.id,name:`${D.level}階`,elevation:vt(r+(D.levelMm!=null?D.levelMm/1e3:(D.level-1)*t.storyHeight)),height:D.floorHeightMm?vt(D.floorHeightMm/1e3):t.storyHeight,ceiling:t.ceiling})),u=[],d=[],m=[],p=[],g=[],M=D=>D!=null&&D<t.lowConfidence;for(const D of a){const U=new Map;for(const z of D.walls??[]){const O=z.kind==="exterior"||z.kind==="outdoor";z.thickness||i.add(`壁の厚み：既定値 ${O?t.extThickness:t.intThickness}m`),z.kind==="wainscot"&&!z.heightMm&&i.add(`腰壁の高さ：既定値 ${t.wainscotHeight}m`),z.hanging&&!z.hangMm&&i.add(`下がり壁の下がり量：既定値 ${t.hangingDrop}m`);const X=z.hanging?z.hangMm?z.hangMm/1e3:t.hangingDrop:z.hangMm?z.hangMm/1e3:0,K={id:z.id,level:D.id,a:c(z.start),b:c(z.end),kind:O?"ext":"int",thickness:z.thickness?vt(z.thickness/1e3):O?t.extThickness:t.intThickness,openings:[],...z.kind==="wainscot"?{height:z.heightMm?vt(z.heightMm/1e3):t.wainscotHeight}:z.kind==="outdoor"?{height:t.parapetHeight}:{},...X?{base:vt(t.ceiling-X),height:vt(X)}:{},...z.baseMm!=null&&z.heightMm?{base:vt(z.baseMm/1e3),height:vt(z.heightMm/1e3)}:{}};u.push(K),U.set(z.id,K),M(z.confidence)&&n.push({level:D.id,at:Zx(K.a,K.b),message:`壁 ${z.id} の読み取りに自信がない（${z.confidence}）`})}for(const z of D.openings??[]){const O=U.get(z.wallId);if(!O){n.push({level:D.id,message:`開口 ${z.id} の壁 ${z.wallId} が見つからない（表示しない）`});continue}const X=Math.hypot(O.b[0]-O.a[0],O.b[1]-O.a[1]);let K=(z.offset-z.width/2)/1e3,Q=(z.offset+z.width/2)/1e3;if((K<-.01||Q>X+.01)&&n.push({level:D.id,at:Ol(O,Math.min(Math.max(z.offset/1e3,0),X)),message:`開口 ${z.id} が壁からはみ出している（はみ出した分は切った）`}),K=Math.max(0,K),Q=Math.min(X,Q),Q-K<.05)continue;const{sill:$,head:Z}=Bx(z,t);Ux(z,i,t);const at={id:z.id,type:z.category==="window"?"window":z.category==="door"?"door":"opening",from:vt(K),to:vt(Q),sill:vt($),head:vt(Z),...z.type?{style:z.type}:{},...z.hinge?{hinge:z.hinge}:{},...z.split!=null?{split:vt(z.split/1e3)}:{}};O.openings.push(at),M(z.confidence)&&n.push({level:D.id,at:Ol(O,(K+Q)/2),message:`${z.category==="window"?"窓":"建具"} ${z.id} の読み取りに自信がない（${z.confidence}）`})}for(const z of D.rooms??[]){if(!z.polygon||z.polygon.length<3){n.push({level:D.id,at:z.labelPosition?c(z.labelPosition):void 0,message:`部屋「${z.name}」の範囲がない（床を作らない）`});continue}const O=/吹抜|吹き抜け/.test(z.name)||D.level>1&&/階段/.test(z.name);!z.ceilingMm&&!O&&i.add(`天井高：既定値 ${t.ceiling}m`),d.push({id:z.id,level:D.id,name:z.name,polygon:z.polygon.map(c),floorOffset:D.level===a[0].level&&/ガレージ|車庫|カーポート/.test(z.name)?vt(-r+Lc.garage.aboveGround/1e3):vt((z.floorLevelMm??0)/1e3),...z.ceilingMm?{ceiling:vt(z.ceilingMm/1e3)}:{},...O?{void:!0}:{},...z.whole?{whole:!0}:{},...(w=z.holes)!=null&&w.length?{holes:z.holes.map(X=>X.map(c))}:{}})}const q=(D.walls??[]).filter(z=>z.kind!=="outdoor").map(z=>Object.assign([c(z.start),c(z.end)],{half:(z.thickness?z.thickness/1e3:z.kind==="exterior"?t.extThickness:t.intThickness)/2}));for(const z of D.fixtures??[]){const[O,X]=c(z.position),K=Math.round(((z.rotation??0)%360+360)%360/90)%2===1,Q=(K?z.size[1]:z.size[0])/2e3,$=(K?z.size[0]:z.size[1])/2e3;g.push({level:D.id,box:[vt(O-Q),vt(X-$),vt(O+Q),vt(X+$)]});const Z=jx(qx(z,q,c),D.id,c,i),at=Xx(z.type);if(at&&Z.length){const J=`fx:${D.id}:${z.id}`,st=Math.round(((z.rotation??0)%360+360)%360/90)%2===1;Z.forEach(ht=>ht.piece=J),p.push({id:J,type:z.type,name:at,level:D.id,at:c(z.position),size:[vt((st?z.size[1]:z.size[0])/1e3),vt((st?z.size[0]:z.size[1])/1e3)]})}m.push(...Z),M(z.confidence)&&n.push({level:D.id,at:c(z.position),message:`設備 ${z.id}（${z.type}）の読み取りに自信がない（${z.confidence}）`})}}for(const D of e.warnings??[])n.push({level:D.floor,at:D.position?c(D.position):void 0,message:D.message??D.code??"警告"});e.northDeg==null&&i.add("方位：方位マークが読めないので、決まっていません（メニューの「修正」で決める）");const _={version:1,name:"間取り",levels:f,walls:u,rooms:d,...g.length?{obstacles:g}:{},...e.northDeg!=null?{north:e.northDeg}:{}},x=Rg(_),y=x.walls.flatMap(D=>(D.openings??[]).filter(U=>U.storage).map(U=>{const q=D.b[0]-D.a[0],z=D.b[1]-D.a[1],O=Math.hypot(q,z)||1,X=(U.from+U.to)/2;return{level:D.level,at:[D.a[0]+q/O*X,D.a[1]+z/O*X]}}));for(let D=n.length-1;D>=0;D--){const U=n[D];U.at&&U.message.startsWith("外壁のドアです")&&y.some(q=>q.level===U.level&&Math.hypot(q.at[0]-U.at[0],q.at[1]-U.at[1])<.5)&&n.splice(D,1)}const T=(S=f[f.length-1])==null?void 0:S.id,C=[];for(const D of a){const U=f.find(z=>z.id===D.id),q=[];if(!((R=D.roofs)!=null&&R.length)&&((A=x.primitives)!=null&&A.some(z=>z.type==="box"&&z.tag===rs&&z.level===D.id))&&i.add("屋根の形：指定がないので無落雪屋根（平らな屋根・笠木・スノーダクト）"),(E=D.roofs)!=null&&E.length){const z=D.id===T?U.ceiling+Vn.aboveCeiling:U.height;for(const O of D.roofs){const X=a.find(ft=>ft.level===D.level+1),K=O.points.map(c),Q=K.map(ft=>ft[0]),$=K.map(ft=>ft[1]),Z=Math.min(...Q),at=Math.max(...Q),J=Math.min(...$),st=Math.max(...$),ht=((X==null?void 0:X.walls)??[]).filter(ft=>ft.kind==="exterior").map(ft=>[c(ft.start),c(ft.end)]),dt=(ft,Tt)=>{const Ct=ft===0?1:0,N=Ct===0?Z:J,I=Ct===0?at:st;return ht.some(([it,gt])=>Math.abs(it[ft]-Tt)>.05||Math.abs(gt[ft]-Tt)>.05?!1:Math.min(I,Math.max(it[Ct],gt[Ct]))-Math.max(N,Math.min(it[Ct],gt[Ct]))>.1)},lt=X?{x0:dt(0,Z),x1:dt(0,at),z0:dt(1,J),z1:dt(1,st)}:{},{prims:Mt,defaulted:rt}=Mx(O,D.id,z,c,q,lt);m.push(...Mt),rt.forEach(ft=>i.add(ft))}x.slabs=x.slabs.filter(O=>!(O.layer==="roof"&&O.material==="roof"&&O.level===D.id)),x.primitives=(x.primitives??[]).filter(O=>!(O.type==="box"&&O.tag===rs&&O.level===D.id))}for(const z of D.stairs??[]){D.floorHeightMm||i.add(`階段の蹴上：階高の既定値 ${t.storyHeight}m から計算`);const O=yx(z,D.id,U.height,c,q);m.push(...O.prims);const X=(L=a.find(Z=>Z.level===D.level+1))==null?void 0:L.id,K=u.filter(Z=>Z.level===D.id),Q=u.filter(Z=>Z.level===X);C.push(...O.rails.flatMap(Z=>Fx(Z,K)?{...Z,wall:!0}:Z).flatMap(Z=>Rx(Z,[...K.map(at=>({w:at,up:0})),...Q.map(at=>({w:at,up:U.height}))])));const $=a.find(Z=>Z.level===D.level+1);if($){m.push(...wx(z,D.id,$.id,U.height,c));const Z=Nl(z,c,!0);x.slabs=x.slabs.flatMap(at=>{const J=at.level===$.id&&at.layer===$.id,st=at.level===D.id&&at.layer==="roof"&&at.material==="ceil";if(!J&&!st)return[at];const ht=Qr(at.polygon,Z);return ht?ht.map(dt=>({...at,polygon:dt})):[at]});for(const at of x.walls)at.level!==D.id||at.kind!=="int"||(at.height??U.ceiling)>=U.height||Z.some(J=>Dx(at,J))&&Ix(at,Z)&&(at.height=vt(U.height))}}for(const z of D.ceilings??[]){const O=c(z.points.reduce((Q,$)=>[Q[0]+$[0]/z.points.length,Q[1]+$[1]/z.points.length],[0,0])),X=d.find(Q=>Q.level===D.id&&!Q.void&&ji(O,Q.polygon)),K=(X==null?void 0:X.ceiling)??U.ceiling;if(z.kind==="drop"){const Q=Ax(z,D.id,K,(X==null?void 0:X.floorOffset)??0,c);Q?m.push(Q):n.push({level:D.id,at:O,message:`下がり天井 ${z.id} の高さ（${z.heightMm??"なし"}）が部屋の天井より低くないので作らない`})}else if(z.kind==="raise"){const Q=(X==null?void 0:X.floorOffset)??0,$=Q+K,Z=f[f.findIndex(ht=>ht.id===D.id)+1],at=!!Z&&d.some(ht=>ht.level===Z.id&&!ht.void&&ji(O,ht.polygon)),J=at?Z.elevation-U.elevation-.4:$+.3-.005,st=Q+(z.heightMm??0)/1e3;if(!(st>$))n.push({level:D.id,at:O,message:`折り上げ天井 ${z.id} の高さ（${z.heightMm??"なし"}）が部屋の天井より高くないので作らない`});else{const ht=Math.min(st,J);st>J+.01&&n.push({level:D.id,at:O,message:`折り上げ天井 ${z.id}：${at?"上の階の床":"屋根"}に当たるので、天井高 ${Math.round((ht-Q)*1e3)} までにした（指定 ${z.heightMm}）`});const dt=Px(z,c);x.slabs=x.slabs.flatMap(rt=>{if(!(rt.level===D.id&&rt.layer==="roof"&&rt.material==="ceil"&&Math.abs(rt.y-$)<.005))return[rt];const ft=Qr(rt.polygon,[dt]);return ft?ft.map(Tt=>({...rt,polygon:Tt})):[rt]}),m.push(Lx(z,D.id,vt($),vt(ht),c));const lt=(rt,ft)=>rt>dt[0]&&rt<dt[2]&&ft>dt[1]&&ft<dt[3],Mt=vt(ht-$);x.primitives=(x.primitives??[]).map(rt=>rt.type==="downlight"&&rt.level===D.id&&lt(rt.at[0],rt.at[2])?{...rt,at:[rt.at[0],vt(rt.at[1]+Mt),rt.at[2]]}:rt),x.lights=(x.lights??[]).map(rt=>rt.level===D.id&&lt(rt.at[0],rt.at[2])?{...rt,at:[rt.at[0],vt(rt.at[1]+Mt),rt.at[2]]}:rt)}}else n.push({level:D.id,at:O,message:`天井区画 ${z.id} の種類「${z.kind}」は知らないので作らない`})}for(const z of q)n.push({level:D.id,message:z})}for(const D of a){const U=f.find(q=>q.id===D.id);for(const q of D.stairs??[]){const z=Nl(q,c),O=((k=q.steps)==null?void 0:k.length)??go(q.cells??[]),X=U.height/(O+1),K=(b=q.steps)!=null&&b.length?q.steps.map(($,Z)=>Z):(q.cells??[]).map(($,Z)=>go(q.cells.slice(0,Z))),Q=($,Z)=>z.findIndex(([at,J,st,ht])=>$>at&&$<st&&Z>J&&Z<ht);if((V=q.steps)!=null&&V.length){x.walls=x.walls.flatMap($=>{var Mt;const Z=Math.hypot($.b[0]-$.a[0],$.b[1]-$.a[1]);if($.level!==D.id||$.kind!=="int"||(Mt=$.openings)!=null&&Mt.length||Z<.1)return[$];const at=[($.b[0]-$.a[0])/Z,($.b[1]-$.a[1])/Z],J=.12,st=Math.ceil(Z/.05),ht=(rt,ft)=>Q($.a[0]+at[0]*rt-at[1]*ft,$.a[1]+at[1]*rt+at[0]*ft),dt=Array.from({length:st},(rt,ft)=>{const Tt=(ft+.5)*Z/st,Ct=[ht(Tt,0),ht(Tt,J),ht(Tt,-J)];return Ct.some(N=>N<0)?-1:Math.min(...Ct.map(N=>K[N]))}),lt=[];return dt.forEach((rt,ft)=>{const Tt=lt[lt.length-1];Tt&&Tt.low<0==rt<0?(Tt.to=ft+1,rt>=0&&(Tt.low=Math.min(Tt.low,rt))):lt.push({from:ft,to:ft+1,low:rt})}),lt.some(rt=>rt.low>=0&&(rt.to-rt.from)*.05>=.09)?(lt.forEach((rt,ft)=>{const Tt=[lt[ft-1],lt[ft+1]].filter(Ct=>Ct&&Ct.low>=0);rt.low<0&&(rt.to-rt.from)*.05<.25&&Tt.length&&(rt.low=Math.min(...Tt.map(Ct=>Ct.low)))}),lt.flatMap(rt=>{const ft=N=>[vt($.a[0]+at[0]*Z*N/st),vt($.a[1]+at[1]*Z*N/st)],Tt=$.height??U.ceiling,Ct=rt.low<0?Tt:Math.min(Tt,vt(X*rt.low-.02));return Ct<.1?[]:[{...$,a:rt.from?ft(rt.from):$.a,b:rt.to<st?ft(rt.to):$.b,height:Ct}]})):[$]});continue}for(const $ of x.walls){if($.level!==D.id||$.kind!=="int")continue;const Z=$.b[0]-$.a[0],at=$.b[1]-$.a[1],J=Math.hypot(Z,at)||1,st=[-at/J*.12,Z/J*.12],dt=[.25,.5,.75].map(Mt=>[1,-1].map(rt=>Q($.a[0]+Z*Mt+st[0]*rt,$.a[1]+at*Mt+st[1]*rt))).filter(([Mt,rt])=>Mt>=0&&rt>=0);if(dt.length<2)continue;const lt=vt(Math.max(.1,X*Math.min(...dt.flat().map(Mt=>K[Mt]))-.02));lt>=($.height??U.ceiling)||($.height=lt,$.openings=($.openings??[]).flatMap(Mt=>{if(Mt.head<=lt)return[Mt];const rt=vt(lt-.1);return rt-Mt.sill>=.5?[{...Mt,head:rt}]:[]}))}}}for(const D of a){const U=(D.voids??[]).map(z=>{const O=z.map(c),X=O.map(Q=>Q[0]),K=O.map(Q=>Q[1]);return[Math.min(...X),Math.min(...K),Math.max(...X),Math.max(...K)]});if(!U.length)continue;const q=a.find(z=>z.level===D.level-1);x.slabs=x.slabs.flatMap(z=>{const O=z.level===D.id&&z.layer===D.id,X=q&&z.level===q.id&&z.layer==="roof"&&z.material==="ceil";if(!O&&!X)return[z];const K=Qr(z.polygon,U);return K?K.map(Q=>({...z,polygon:Q})):[z]})}for(const D of a)for(const U of D.steps??[]){const q=U.map(c),z=[(Math.min(...q.map(K=>K[0]))+Math.max(...q.map(K=>K[0])))/2,(Math.min(...q.map(K=>K[1]))+Math.max(...q.map(K=>K[1])))/2],O=x.rooms.find(K=>K.level===D.id&&(K.floorOffset??0)<0&&K.polygon&&ji(z,K.polygon));if(!O)continue;const X=O.floorOffset;x.slabs.push({layer:D.id,level:D.id,polygon:q,y:vt(X-.03),thickness:vt(-X/2+.03),material:/ガレージ|車庫|カーポート/.test(O.name)?"concrete":"tile"})}for(const D of a){const U=f.find(q=>q.id===D.id);for(const q of D.outdoor??[]){if(q.kind==="balcony"){x.slabs.push({layer:D.id,level:D.id,polygon:q.points.map(c),y:-.03,thickness:.05,material:"tile"});continue}const z=a.find(dt=>dt.level===D.level+1),O=z?x.rooms.filter(dt=>dt.level===z.id).flatMap(dt=>dt.polygon??[]):[];let X=null;if(q.kind==="porch"&&O.length){const dt=q.points.map(c),lt=(gt,xt)=>[Math.min(...gt.map(_t=>_t[xt])),Math.max(...gt.map(_t=>_t[xt]))],[Mt,rt]=[lt(dt,0),lt(O,0)],[ft,Tt]=[lt(dt,1),lt(O,1)],Ct=Math.max(Mt[0],rt[0]),N=Math.min(Mt[1],rt[1]),I=Math.max(ft[0],Tt[0]),it=Math.min(ft[1],Tt[1]);N-Ct>.2&&it-I>.2&&(X=[Ct,N,I,it],x.slabs.push({layer:"roof",level:D.id,polygon:[[Ct,I],[N,I],[N,it],[Ct,it]],y:t.ceiling,thickness:vt(Math.max(.05,U.height-t.ceiling-.04)),material:"ceil"}))}if(q.kind==="porch"){const dt=zx(q.points.map(c),x.walls.filter(lt=>lt.level===D.id&&lt.kind==="ext"),D.id,U.ceiling,X);if(dt.length&&!((G=D.roofs)!=null&&G.length)){const lt=dt.filter(ft=>"polygon"in ft),Mt=ft=>x.slabs.some(Tt=>Tt.level===D.id&&Tt.material==="roof"&&!lt.includes(Tt)&&ji(ft,Tt.polygon)),rt=kx(q.points.map(c),x.walls,D.id,U.ceiling+.3,Mt);x.walls=rt.walls,x.primitives=(x.primitives??[]).flatMap(ft=>ft.type==="box"&&ft.tag===rs&&ft.level===D.id?Nx(ft,rt.cuts):[ft])}for(const lt of dt)"polygon"in lt?(W=D.roofs)!=null&&W.length&&lt.material==="roof"||x.slabs.push(lt):(x.walls.push(lt),(Y=D.roofs)!=null&&Y.length||m.push(...Dc([lt],D.id,U.ceiling,[])))}const K=q.points.map(c),Q=x.rooms.filter(dt=>dt.level===D.id&&(dt.floorOffset??0)<0&&dt.polygon&&!/ガレージ|車庫|カーポート/.test(dt.name)),$=dt=>K.some((lt,Mt)=>{const rt=K[(Mt+1)%K.length],ft=Math.max(1,Math.round(Math.hypot(rt[0]-lt[0],rt[1]-lt[1])/.1));for(let Tt=0;Tt<=ft;Tt++){const Ct=lt[0]+(rt[0]-lt[0])*Tt/ft,N=lt[1]+(rt[1]-lt[1])*Tt/ft;if([[.25,0],[-.25,0],[0,.25],[0,-.25]].some(([I,it])=>ji([Ct+I,N+it],dt)))return!0}return!1}),Z=Math.min(0,...Q.filter(dt=>$(dt.polygon)).map(dt=>dt.floorOffset)),at=U.elevation+Z-qi.drop,J=q.kind==="porch"?at:at/2;if(J<=qi.tile)continue;const st=q.points.map(c),ht=vt(J-U.elevation);x.slabs.push({layer:D.id,level:D.id,polygon:st,y:vt(-U.elevation),thickness:vt(J-qi.tile),material:"found"},{layer:D.id,level:D.id,polygon:st,y:vt(ht-qi.tile),thickness:qi.tile,material:"tile"})}}C.length&&(x.rails=[...x.rails??[],...C]),x.pieces=p,x.primitives=[...x.primitives??[],...m,...n.filter(D=>D.at).map(D=>$x(D,f))];const P=e.source??{};x.meta={name:P.title??"間取り",subtitle:`${Ox(P.stage)}／${P.tool??"不明なツール"}${P.toolVersion?" "+P.toolVersion:""}`,specs:f.map(D=>({label:D.name,value:`壁 ${u.filter(U=>U.level===D.id).length}・部屋 ${d.filter(U=>U.level===D.id).length}`})),note:"高さ（床・天井・建具・窓）は、JSON に値がないものを既定値で補っています（「修正」タブの「既定値で補ったところ」）。設備は仮の形です。"};const v=`階 ${f.length}・壁 ${u.length}・開口 ${u.reduce((D,U)=>D+U.openings.length,0)}・部屋 ${d.length}・設備 ${a.reduce((D,U)=>{var q;return D+(((q=U.fixtures)==null?void 0:q.length)??0)},0)}・警告 ${n.length}`;return{model:x,sketch:_,issues:n,summary:v,defaulted:i.list()}}function Rx(s,t){const e=s.from[0],n=s.from[2],i=s.to[0],r=s.to[2],a=Math.hypot(i-e,r-n);if(a<.1)return[s];const o=(i-e)/a,l=(r-n)/a,h=s.height??.8,c=p=>s.from[1]+(s.to[1]-s.from[1])*p/a+h,f=[];for(const{w:p,up:g}of t){const M=p.b[0]-p.a[0],_=p.b[1]-p.a[1],x=Math.hypot(M,_);if(!(x<.1||Math.abs(M*l-_*o)/x>.05)&&!(Math.abs((p.a[0]-e)*l-(p.a[1]-n)*o)>.25+p.thickness/2))for(const y of p.openings){if(y.type!=="window")continue;const T=k=>(p.a[0]+M/x*k-e)*o+(p.a[1]+_/x*k-n)*l,C=Math.min(T(y.from),T(y.to))-.05,P=Math.max(T(y.from),T(y.to))+.05,v=g+(p.base??0)+y.sill-.05,w=g+(p.base??0)+y.head+.05,S=c(0),R=c(a),A=(R-S)/a;let E=Math.max(0,C),L=Math.min(a,P);if(Math.abs(A)<1e-6){if(S<v||S-.05>w)continue}else{const k=(v-S)/A,b=(w+.05-S)/A;E=Math.max(E,Math.min(k,b)),L=Math.min(L,Math.max(k,b))}L>E&&f.push([E,L])}}if(!f.length)return[s];const u=p=>[vt(e+o*p),vt(c(p)-h),vt(n+l*p)],d=[];let m=0;for(const[p,g]of f.sort((M,_)=>M[0]-_[0]))p-m>=.2&&d.push({...s,from:u(m),to:u(p)}),m=Math.max(m,g);return a-m>=.2&&d.push({...s,from:u(m),to:u(a)}),d}function Dx(s,[t,e,n,i]){const r=s.thickness/2+.05,a=(o,l,h,c)=>Math.min(c,Math.max(o,l))-Math.max(h,Math.min(o,l))>=.1;return Math.abs(s.a[1]-s.b[1])<.01?[e,i].some(o=>Math.abs(s.a[1]-o)<=r)&&a(s.a[0],s.b[0],t,n):Math.abs(s.a[0]-s.b[0])<.01?[t,n].some(o=>Math.abs(s.a[0]-o)<=r)&&a(s.a[1],s.b[1],e,i):!1}function Ix(s,t){const e=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])||1,n=-(s.b[1]-s.a[1])/e,i=(s.b[0]-s.a[0])/e,r=s.thickness/2+.1,a=(o,l)=>t.some(([h,c,f,u])=>o>h&&o<f&&l>c&&l<u);return[.1,.3,.5,.7,.9].some(o=>{const l=s.a[0]+(s.b[0]-s.a[0])*o,h=s.a[1]+(s.b[1]-s.a[1])*o;return a(l+n*r,h+i*r)!==a(l-n*r,h-i*r)})}function zx(s,t,e,n,i=null){if(s.length!==4)return[];const r=s.map(C=>C[0]),a=s.map(C=>C[1]),o=Math.min(...r),l=Math.max(...r),h=Math.min(...a),c=Math.max(...a);let[f,u,d,m]=[o,l,h,c];if(i){const[C,P,v,w]=i,S=.05;C<=o+S&&P>=l-S?v<=h+S?d=Math.max(d,w):w>=c-S&&(m=Math.min(m,v)):v<=h+S&&w>=c-S&&(C<=o+S?f=Math.max(f,P):P>=l-S&&(u=Math.min(u,C)))}if(u-f<.2||m-d<.2)return[];const p=[[[o,h],[l,h]],[[l,h],[l,c]],[[l,c],[o,c]],[[o,c],[o,h]]],g=([C,P])=>{const v=Math.abs(C[1]-P[1])<1e-6?0:1,w=v?C[0]:C[1],S=Math.min(C[v],P[v]),R=Math.max(C[v],P[v]),A=t.filter(L=>Math.abs(L.a[1-v]-L.b[1-v])<.001&&Math.abs(L.a[1-v]-w)<=.2);return A.reduce((L,k)=>L+Math.max(0,Math.min(R,Math.max(k.a[v],k.b[v]))-Math.max(S,Math.min(k.a[v],k.b[v]))),0)>=(R-S)*.8?A:null},M=p.map(g);if(M.filter(Boolean).length<3)return[];const _=Math.max(...M.flatMap(C=>C??[]).map(C=>(C.base??0)+C.height));if(!(_>n+.1))return[];const x=[[f,d],[u,d],[u,m],[f,m]],y=[{layer:"roof",level:e,polygon:x,y:vt(n),thickness:.3,material:"ceil"},{layer:"roof",level:e,polygon:x,y:vt(n+.3),thickness:.02,material:"roof"}],T=Math.max(...M.flatMap(C=>C??[]).map(C=>C.thickness));return p.forEach(([C,P],v)=>{if(M[v])return;const w=E=>[Math.min(u,Math.max(f,E[0])),Math.min(m,Math.max(d,E[1]))],[S,R]=[w(C),w(P)],A=Math.abs(C[1]-P[1])<1e-6?1:0;Math.abs(S[A]-C[A])>1e-6||Math.hypot(S[0]-R[0],S[1]-R[1])<.2||y.push({level:e,layer:e,kind:"ext",thickness:T,a:S,b:R,base:vt(n),height:vt(_-n),openings:[]})}),y}function kx(s,t,e,n,i){if(s.length!==4)return{walls:t,cuts:[]};const r=s.map(p=>p[0]),a=s.map(p=>p[1]),o=Math.min(...r),l=Math.max(...r),h=Math.min(...a),c=Math.max(...a),f=(o+l)/2,u=(h+c)/2,d=[];return{walls:t.flatMap(p=>{if(p.level!==e||p.kind!=="ext"||(p.base??0)+p.height<=n+.01)return[p];const g=Math.abs(p.a[1]-p.b[1])<.001,M=Math.abs(p.a[0]-p.b[0])<.001;if(!g&&!M)return[p];const _=g?0:1,x=p.a[1-_];if(!(_?[o,l]:[h,c]).some(b=>Math.abs(x-b)<=.2))return[p];const T=Math.max(_?h:o,Math.min(p.a[_],p.b[_])),C=Math.min(_?c:l,Math.max(p.a[_],p.b[_]));if(C-T<.2)return[p];const P=Math.sign(x-(_?f:u))*(p.thickness/2+.15),v=(T+C)/2,w=_?[x+P,v]:[v,x+P];if(!i(w))return[p];const S=Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1]),R=p.b[_]>=p.a[_]?1:-1;let A=Math.min((T-p.a[_])*R,(C-p.a[_])*R),E=Math.max((T-p.a[_])*R,(C-p.a[_])*R);if(A<.05&&(A=0),S-E<.05&&(E=S),(p.openings??[]).some(b=>b.from<A&&b.to>A||b.from<E&&b.to>E))return[p];const L=b=>[vt(p.a[0]+(p.b[0]-p.a[0])*b/S),vt(p.a[1]+(p.b[1]-p.a[1])*b/S)],k=(b,V,G)=>({...p,a:L(b),b:L(V),height:vt(G),extendEnds:p.extendEnds&&b<=0&&V>=S?!0:void 0,...p.liningHeight!=null?{liningHeight:Math.min(p.liningHeight,vt(G))}:{},...p.outdoorInside?{outdoorInside:p.outdoorInside.map(([W,Y])=>[vt(W-b),vt(Y-b)]).filter(([W,Y])=>Y>0&&W<V-b)}:{},openings:(p.openings??[]).filter(W=>W.from>=b-1e-6&&W.to<=V+1e-6).map(W=>({...W,from:vt(W.from-b),to:vt(W.to-b)}))});return d.push({axis:_,at:x,half:p.thickness/2+.1,lo:Math.min(...[L(A),L(E)].map(b=>b[_])),hi:Math.max(...[L(A),L(E)].map(b=>b[_])),top:(p.base??0)+p.height}),[...A>0?[k(0,A,p.height)]:[],k(A,E,n-(p.base??0)),...E<S?[k(E,S,p.height)]:[]]}),cuts:d}}function Nx(s,t){let e=[s.box];for(const n of t)e=e.flatMap(i=>{const[r,a]=n.axis?[i[0],i[1]]:[i[4],i[5]],[o,l]=n.axis?[i[4],i[5]]:[i[0],i[1]];if((r+a)/2<n.at-n.half||(r+a)/2>n.at+n.half||Math.abs(i[2]-(n.top-.01))>.02)return[i];if(l<=n.lo||o>=n.hi)return[i];const h=(c,f)=>n.axis?[i[0],i[1],i[2],i[3],vt(c),vt(f)]:[vt(c),vt(f),i[2],i[3],i[4],i[5]];return[...n.lo-o>=.15?[h(o,n.lo)]:[],...l-n.hi>=.15?[h(n.hi,l)]:[]]});return e.map(n=>({...s,box:n}))}function Fx(s,t){const e=s.from[0],n=s.from[2],i=s.to[0],r=s.to[2],a=Math.hypot(i-e,r-n);if(a<.1)return!1;const o=(i-e)/a,l=(r-n)/a;let h=0;for(const c of t){const f=c.b[0]-c.a[0],u=c.b[1]-c.a[1],d=Math.hypot(f,u);if(d<.1||Math.abs(f*l-u*o)/d>.05||Math.abs((c.a[0]-e)*l-(c.a[1]-n)*o)>.25+c.thickness/2)continue;const m=(c.a[0]-e)*o+(c.a[1]-n)*l,p=(c.b[0]-e)*o+(c.b[1]-n)*l;h+=Math.max(0,Math.min(a,Math.max(m,p))-Math.max(0,Math.min(m,p)))}return h>=a*.8}function Ox(s){return s==="confirmed"?"確認済み":"読み取り直後（未確認）"}function Ux(s,t,e){if(s.category==="door"){s.height==null&&t.add(s.isEntrance?`玄関ドアの高さ：既定値 ${e.entranceDoorHead}m`:`建具の高さ：既定値 ${e.doorHead}m`);return}if(s.category!=="window"){s.height==null&&t.add(`建具のない開口の高さ：既定値 ${e.openingHead}m`);return}s.heightSource==="code"?t.add("窓の高さ：呼称（code）から計算"):s.height==null&&!Cc(s.symbol)&&t.add(`窓の高さ：既定値 ${e.windowHeight}m`),s.sillHeight==null&&t.add(`窓の下端：上端を ${e.windowHead}m にそろえて計算（掃き出し窓は 0）`)}function Bx(s,t=Vo){const e=Gx(s,t);return{sill:vt(e.sill),head:vt(e.head)}}function Gx(s,t){var a;const e=s.height!=null?s.height/1e3:null;if(s.category==="door")return{sill:0,head:e??(s.isEntrance?t.entranceDoorHead:t.doorHead)};if(s.category!=="window")return{sill:0,head:e??t.openingHead};const n=(a=Cc(s.symbol))==null?void 0:a.height,i=e??(n?n/1e3:null);if(s.sillHeight!=null){const o=s.sillHeight/1e3;return{sill:o,head:o+(i??t.windowHeight)}}const r=i??t.windowHeight;return r>=t.sweepWindowMin?{sill:0,head:Math.max(t.windowHead,r)}:{sill:Math.max(0,t.windowHead-r),head:t.windowHead}}function ji([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}const Vx=["bed","futon","toilet"],Hx=["fridge","washer","dining","unit_bath"],Bc=["kitchen","counter","unit_bath","toilet","vanity","bed","futon","fridge","washer","shelf","genkan_tall","genkan_low","cupboard","dining","desk","sofa3","sofa2","furniture","tvboard"],Wx=[[/^sofa/,"ソファ"],[/^bed/,"ベッド"],[/^futon/,"布団"],[/^dining|^table/,"テーブル"],[/^desk/,"机"],[/^chair/,"いす"],[/^tvboard/,"テレビ台"],[/^furniture/,"家具"]],Xx=s=>{var t;return((t=Wx.find(([e])=>e.test(s)))==null?void 0:t[1])??null};function qx(s,t,e){if(s.back||!Bc.includes(s.type))return s;const n=((s.rotation??0)%360+360)%360,r=Math.round(n/90)%2===1?[s.size[1],s.size[0]]:s.size,[a,o]=e(s.position),l=r[0]/2e3,h=r[1]/2e3,c=[["n",[a,o-h]],["s",[a,o+h]],["w",[a-l,o]],["e",[a+l,o]]],f=(y,[T,C])=>{const P=C[0]-T[0],v=C[1]-T[1],w=P*P+v*v||1,S=Math.max(0,Math.min(1,((y[0]-T[0])*P+(y[1]-T[1])*v)/w));return Math.hypot(y[0]-T[0]-P*S,y[1]-T[1]-v*S)},u=y=>(y==="n"||y==="s")==l>=h,d=Vx.includes(s.type)?"short":Hx.includes(s.type)?"any":"long",m=c.filter(([y])=>d==="any"||u(y)===(d==="long")),p=([,y])=>Math.min(1/0,...t.map(T=>f(y,T))),g=t.length?m.reduce((y,T)=>p(T)<p(y)?T:y)[0]:m[0][0],M=c.find(([y])=>y===g)[1],_=t.reduce((y,T)=>{const C=f(M,T);return!y||C<y.d?{d:C,half:T.half??0}:y},null);let x=s.position;if(_&&_.d<_.half-.005){const y=(_.half-_.d)*1e3,[T,C]=s.position,P=e([T,C+1])[1]-e([T,C])[1]<0?1:-1;x=g==="n"?[T,C-y*P]:g==="s"?[T,C+y*P]:g==="w"?[T+y,C]:[T-y,C]}return{...s,size:r,rotation:0,back:g,position:x}}function jx(s,t,e,n){if(s.back&&Bc.includes(s.type))return n==null||n.add("設備と寝具：位置と大きさは図面から。高さと形は決まった値（rules.ts）"),vx(s,t,e);const[i,r]=e(s.position),a=((s.rotation??0)%360+360)%360,o=Math.round(a/90)%2===1,l=(o?s.size[1]:s.size[0])/1e3,h=(o?s.size[0]:s.size[1])/1e3,c=(d,m,p=0,g=0)=>({type:"box",layer:t,level:t,material:m,box:[vt(i-l/2+g),vt(i+l/2-g),vt(p),vt(p+d),vt(r-h/2+g),vt(r+h/2-g)]});if(s.type==="unit_bath"){s.height&&(n==null||n.add("ユニットバス：中が見えるよう、床の段と浴槽だけを描く（height_mm は使わない）"));const d=Math.min(h,l)*.45,m=l>=h,p={type:"box",layer:t,level:t,material:"white",box:m?[vt(i-l/2+.05),vt(i+l/2-.05),0,vt(Pl/1e3),vt(r-h/2+.05),vt(r-h/2+.05+d)]:[vt(i-l/2+.05),vt(i-l/2+.05+d),0,vt(Pl/1e3),vt(r-h/2+.05),vt(r+h/2-.05)]};return[c(.05,"white"),p]}const f=Lg[s.type];s.height==null&&(n==null||n.add(f?"設備・家具の高さ：既定値（種類ごと、rules.ts）":"設備・家具の高さ：種類がわからないので既定値 "+Ll+"mm"));const u=(s.height??f??Ll)/1e3;switch(s.type){case"kitchen":case"vanity":case"counter":return[c(u-.03,"wood"),c(.03,"white",u-.03)];case"toilet":case"slop_sink":case"fridge":case"washer":return[c(u,"white",0,.02)];case"sofa3":case"sofa2":return[c(u*.5,"fabric"),c(u*.5,"fabric",u*.5,0)];case"bed_s":case"bed_sd":case"bed_d":return[c(u,"bed")];default:return[c(u,"wood")]}}function $x(s,t){const e=t.find(n=>n.id===s.level)??t[0];return{type:"sphere",layer:e.id,level:e.id,at:[s.at[0],1.2,s.at[1]],radius:.12,material:{color:"#d8432f",roughness:.4},tag:"issue"}}const Zx=(s,t)=>[vt((s[0]+t[0])/2),vt((s[1]+t[1])/2)];function Ol(s,t){const e=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])||1;return[vt(s.a[0]+(s.b[0]-s.a[0])*t/e),vt(s.a[1]+(s.b[1]-s.a[1])*t/e)]}export{Th as $,Eg as A,Ri as B,Ht as C,Vo as D,Re as E,Sc as F,Mn as G,wn as H,De as I,dc as J,Mh as K,n1 as L,oo as M,_e as N,Yn as O,Lc as P,ql as Q,Je as R,nr as S,on as T,qn as U,r1 as V,Xe as W,vh as X,_h as Y,Ch as Z,Ah as _,mo as a,Eh as a0,$l as a1,ye as a2,Ee as a3,xg as a4,s1 as a5,Jt as a6,Oe as a7,eo as a8,In as a9,Ye as aa,He as ab,xl as ac,Jx as ad,gs as ae,bn as af,Ql as ag,cs as ah,i1 as ai,Kn as aj,Uo as ak,t1 as al,So as am,Ao as an,fc as ao,_g as ap,Qm as aq,Ze as ar,Qx as as,Kx as at,Lo as au,e1 as av,n0 as aw,u1 as b,cx as c,c1 as d,Wo as e,sx as f,o1 as g,a1 as h,rx as i,l1 as j,bc as k,bg as l,dx as m,pt as n,B as o,We as p,ce as q,ox as r,h1 as s,Pn as t,te as u,bi as v,zc as w,Ae as x,Ln as y,Kt as z};
