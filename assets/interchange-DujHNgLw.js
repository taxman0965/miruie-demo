var Wc=Object.defineProperty;var Xc=(s,t,e)=>t in s?Wc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var It=(s,t,e)=>Xc(s,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xo="150",ii={ROTATE:0,DOLLY:1,PAN:2},si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jc=0,qo=1,qc=2,vo=1,$c=2,$i=3,wn=0,Re=1,Mn=2,_e=0,bi=1,$o=2,Zo=3,Yo=4,_o=5,vn=100,Zc=101,Yc=102,Jo=103,Ko=104,Zs=200,Jc=201,Kc=202,Qc=203,Ul=204,Bl=205,Gl=206,th=207,Mo=208,eh=209,nh=210,ih=0,sh=1,rh=2,Qr=3,oh=4,ah=5,lh=6,ch=7,Vl=0,hh=1,uh=2,bn=0,fh=1,dh=2,ph=3,Hl=4,mh=5,Wl=300,Ai=301,Ci=302,to=303,eo=304,tr=306,In=1e3,Ye=1001,no=1002,ce=1003,Qo=1004,hr=1005,He=1006,gh=1007,ls=1008,Yn=1009,xh=1010,vh=1011,Xl=1012,_h=1013,jn=1014,Pn=1015,cs=1016,Mh=1017,yh=1018,qn=1020,bh=1021,Je=1023,jl=1024,Sh=1025,$n=1026,Jn=1027,ql=1028,wh=1029,Th=1030,Eh=1031,Ah=1033,ur=33776,fr=33777,dr=33778,pr=33779,ta=35840,ea=35841,na=35842,ia=35843,Ch=36196,sa=37492,ra=37496,oa=37808,aa=37809,la=37810,ca=37811,ha=37812,ua=37813,fa=37814,da=37815,pa=37816,ma=37817,ga=37818,xa=37819,va=37820,_a=37821,mr=36492,Lh=36283,Ma=36284,ya=36285,ba=36286,an=3e3,Zt=3001,Ph=3200,Rh=3201,yo=0,Dh=1,nn="srgb",hs="srgb-linear",$l="display-p3",gr=7680,Ih=519,Sa=35044,wa="300 es",io=1035;class ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ta=1234567;const Si=Math.PI/180,Ys=180/Math.PI;function ei(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xe[s&255]+xe[s>>8&255]+xe[s>>16&255]+xe[s>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function bo(s,t){return(s%t+t)%t}function zh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function kh(s,t,e){return s!==t?(e-s)/(t-s):0}function Qi(s,t,e){return(1-e)*s+e*t}function Nh(s,t,e,n){return Qi(s,t,1-Math.exp(-e*n))}function Oh(s,t=1){return t-Math.abs(bo(s,t*2)-t)}function Fh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Uh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Bh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Gh(s,t){return s+Math.random()*(t-s)}function Vh(s){return s*(.5-Math.random())}function Hh(s){s!==void 0&&(Ta=s);let t=Ta+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wh(s){return s*Si}function Xh(s){return s*Ys}function so(s){return(s&s-1)===0&&s!==0}function jh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qh(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*c,l*f,l*u,o*h);break;case"YZY":s.set(l*u,o*c,l*f,o*h);break;case"ZXZ":s.set(l*f,l*u,o*c,o*h);break;case"XZX":s.set(o*c,l*m,l*d,o*h);break;case"YXY":s.set(l*d,o*c,l*m,o*h);break;case"ZYZ":s.set(l*m,l*d,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zi(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Le(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ro={DEG2RAD:Si,RAD2DEG:Ys,generateUUID:ei,clamp:le,euclideanModulo:bo,mapLinear:zh,inverseLerp:kh,lerp:Qi,damp:Nh,pingpong:Oh,smoothstep:Fh,smootherstep:Uh,randInt:Bh,randFloat:Gh,randFloatSpread:Vh,seededRandom:Hh,degToRad:Wh,radToDeg:Xh,isPowerOfTwo:so,ceilPowerOfTwo:jh,floorPowerOfTwo:Zl,setQuaternionFromProperEuler:qh,normalize:Le,denormalize:Zi};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ee{constructor(){Ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(t,e,n,i,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],f=n[7],u=n[2],d=n[5],m=n[8],p=i[0],g=i[3],M=i[6],y=i[1],x=i[4],b=i[7],S=i[2],C=i[5],L=i[8];return r[0]=a*p+o*y+l*S,r[3]=a*g+o*x+l*C,r[6]=a*M+o*b+l*L,r[1]=h*p+c*y+f*S,r[4]=h*g+c*x+f*C,r[7]=h*M+c*b+f*L,r[2]=u*p+d*y+m*S,r[5]=u*g+d*x+m*C,r[8]=u*M+d*b+m*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=c*a-o*h,u=o*l-c*r,d=h*r-a*l,m=e*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/m;return t[0]=f*p,t[1]=(i*h-c*n)*p,t[2]=(o*n-i*a)*p,t[3]=u*p,t[4]=(c*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=d*p,t[7]=(n*l-h*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xr.makeScale(t,e)),this}rotate(t){return this.premultiply(xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(xr.makeTranslation(t,e)),this}makeTranslation(t,e){return this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xr=new Ee;function Yl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function us(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}class Kn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],f=n[i+3];const u=r[a+0],d=r[a+1],m=r[a+2],p=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=p;return}if(f!==p||l!==u||h!==d||c!==m){let g=1-o;const M=l*u+h*d+c*m+f*p,y=M>=0?1:-1,x=1-M*M;if(x>Number.EPSILON){const S=Math.sqrt(x),C=Math.atan2(S,M*y);g=Math.sin(g*C)/S,o=Math.sin(o*C)/S}const b=o*y;if(l=l*g+u*b,h=h*g+d*b,c=c*g+m*b,f=f*g+p*b,g===1-o){const S=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=S,h*=S,c*=S,f*=S}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+c*f+l*d-h*u,t[e+1]=l*m+c*u+h*f-o*d,t[e+2]=h*m+c*d+o*u-l*f,t[e+3]=c*m-o*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"YXZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"ZXY":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"ZYX":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"YZX":this._x=u*c*f+h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f-u*d*m;break;case"XZY":this._x=u*c*f-h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),f=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ea.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ea.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=l*e+a*i-o*n,c=l*n+o*e-r*i,f=l*i+r*n-a*e,u=-r*e-a*n-o*i;return this.x=h*l+u*-r+c*-o-f*-a,this.y=c*l+u*-a+f*-r-h*-o,this.z=f*l+u*-o+h*-a-c*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vr.copy(this).projectOnVector(t),this.sub(vr)}reflect(t){return this.sub(vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vr=new B,Ea=new Kn;function wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const $h=new Ee().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),Zh=new Ee().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Rn=new B;function Yh(s){return s.convertSRGBToLinear(),Rn.set(s.r,s.g,s.b).applyMatrix3(Zh),s.setRGB(Rn.x,Rn.y,Rn.z)}function Jh(s){return Rn.set(s.r,s.g,s.b).applyMatrix3($h),s.setRGB(Rn.x,Rn.y,Rn.z).convertLinearToSRGB()}const Kh={[hs]:s=>s,[nn]:s=>s.convertSRGBToLinear(),[$l]:Yh},Qh={[hs]:s=>s,[nn]:s=>s.convertLinearToSRGB(),[$l]:Jh},we={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(s){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!s},get workingColorSpace(){return hs},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Kh[t],i=Qh[e];if(n===void 0||i===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)}};let ri;class Jl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ri===void 0&&(ri=us("canvas")),ri.width=t.width,ri.height=t.height;const n=ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=us("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}class Kl{constructor(t=null){this.isSource=!0,this.uuid=ei(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Mr(i[a].image)):r.push(Mr(i[a]))}else r=Mr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Mr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tu=0;class Me extends ti{constructor(t=Me.DEFAULT_IMAGE,e=Me.DEFAULT_MAPPING,n=Ye,i=Ye,r=He,a=ls,o=Je,l=Yn,h=Me.DEFAULT_ANISOTROPY,c=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=ei(),this.name="",this.source=new Kl(t),this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Wl;Me.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,i=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],m=l[9],p=l[2],g=l[6],M=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-p)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+p)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(h+1)/2,b=(d+1)/2,S=(M+1)/2,C=(c+u)/4,L=(f+p)/4,v=(m+g)/4;return x>b&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=C/n,r=L/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=C/i,r=v/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=L/r,i=v/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-p)*(f-p)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-p)/y,this.z=(u-c)/y,this.w=Math.acos((h+d+M-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xe extends ti{constructor(t=1,e=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const i={width:t,height:e,depth:1};this.texture=new Me(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:He,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Kl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class So extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jx extends Xe{constructor(t=1,e=1,n=1){super(t,e),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new So(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class eu extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,h=t.length;l<h;l+=3){const c=t[l],f=t[l+1],u=t[l+2];c<e&&(e=c),f<n&&(n=f),u<i&&(i=u),c>r&&(r=c),f>a&&(a=f),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromBufferAttribute(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,h=t.count;l<h;l++){const c=t.getX(l),f=t.getY(l),u=t.getZ(l);c<e&&(e=c),f<n&&(n=f),u<i&&(i=u),c>r&&(r=c),f>a&&(a=f),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0)if(e&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let a=0,o=r.count;a<o;a++)On.fromBufferAttribute(r,a).applyMatrix4(t.matrixWorld),this.expandByPoint(On)}else n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox),yr.applyMatrix4(t.matrixWorld),this.union(yr);const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),vs.subVectors(this.max,zi),oi.subVectors(t.a,zi),ai.subVectors(t.b,zi),li.subVectors(t.c,zi),Tn.subVectors(ai,oi),En.subVectors(li,ai),Fn.subVectors(oi,li);let e=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-Fn.z,Fn.y,Tn.z,0,-Tn.x,En.z,0,-En.x,Fn.z,0,-Fn.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-Fn.y,Fn.x,0];return!br(e,oi,ai,li,vs)||(e=[1,0,0,0,1,0,0,0,1],!br(e,oi,ai,li,vs))?!1:(_s.crossVectors(Tn,En),e=[_s.x,_s.y,_s.z],br(e,oi,ai,li,vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hn=[new B,new B,new B,new B,new B,new B,new B,new B],On=new B,yr=new Ri,oi=new B,ai=new B,li=new B,Tn=new B,En=new B,Fn=new B,zi=new B,vs=new B,_s=new B,Un=new B;function br(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Un.fromArray(s,r);const o=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),l=t.dot(Un),h=e.dot(Un),c=n.dot(Un);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const nu=new Ri,ki=new B,Sr=new B;class er{constructor(t=new B,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ki.subVectors(t,this.center);const e=ki.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ki,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ki.copy(t.center).add(Sr)),this.expandByPoint(ki.copy(t.center).sub(Sr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new B,wr=new B,Ms=new B,An=new B,Tr=new B,ys=new B,Er=new B;class wo{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wr.copy(t).add(e).multiplyScalar(.5),Ms.copy(e).sub(t).normalize(),An.copy(this.origin).sub(wr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ms),o=An.dot(this.direction),l=-An.dot(Ms),h=An.lengthSq(),c=Math.abs(1-a*a);let f,u,d,m;if(c>0)if(f=a*l-o,u=a*o-l,m=r*c,f>=0)if(u>=-m)if(u<=m){const p=1/c;f*=p,u*=p,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+h}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(wr).addScaledVector(Ms,u),d}intersectSphere(t,e){un.subVectors(t.center,this.origin);const n=un.dot(this.direction),i=un.dot(un)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,i=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,i=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,i,r){Tr.subVectors(e,t),ys.subVectors(n,t),Er.crossVectors(Tr,ys);let a=this.direction.dot(Er),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,t);const l=o*this.direction.dot(ys.crossVectors(An,ys));if(l<0)return null;const h=o*this.direction.dot(Tr.cross(An));if(h<0||l+h>a)return null;const c=-o*An.dot(Er);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(t,e,n,i,r,a,o,l,h,c,f,u,d,m,p,g){const M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=i,M[1]=r,M[5]=a,M[9]=o,M[13]=l,M[2]=h,M[6]=c,M[10]=f,M[14]=u,M[3]=d,M[7]=m,M[11]=p,M[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*c,d=a*f,m=o*c,p=o*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+m*h,e[5]=u-p*h,e[9]=-o*l,e[2]=p-u*h,e[6]=m+d*h,e[10]=a*l}else if(t.order==="YXZ"){const u=l*c,d=l*f,m=h*c,p=h*f;e[0]=u+p*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*f,e[5]=a*c,e[9]=-o,e[2]=d*o-m,e[6]=p+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*c,d=l*f,m=h*c,p=h*f;e[0]=u-p*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*c,e[9]=p-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*c,d=a*f,m=o*c,p=o*f;e[0]=l*c,e[4]=m*h-d,e[8]=u*h+p,e[1]=l*f,e[5]=p*h+u,e[9]=d*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*h,m=o*l,p=o*h;e[0]=l*c,e[4]=p-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*f+m,e[10]=u-p*f}else if(t.order==="XZY"){const u=a*l,d=a*h,m=o*l,p=o*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+p,e[5]=a*c,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*c,e[10]=p*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iu,t,su)}lookAt(t,e,n){const i=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Cn.crossVectors(n,ke),Cn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Cn.crossVectors(n,ke)),Cn.normalize(),bs.crossVectors(ke,Cn),i[0]=Cn.x,i[4]=bs.x,i[8]=ke.x,i[1]=Cn.y,i[5]=bs.y,i[9]=ke.y,i[2]=Cn.z,i[6]=bs.z,i[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],f=n[5],u=n[9],d=n[13],m=n[2],p=n[6],g=n[10],M=n[14],y=n[3],x=n[7],b=n[11],S=n[15],C=i[0],L=i[4],v=i[8],_=i[12],T=i[1],k=i[5],E=i[9],P=i[13],A=i[2],R=i[6],w=i[10],H=i[14],G=i[3],W=i[7],X=i[11],z=i[15];return r[0]=a*C+o*T+l*A+h*G,r[4]=a*L+o*k+l*R+h*W,r[8]=a*v+o*E+l*w+h*X,r[12]=a*_+o*P+l*H+h*z,r[1]=c*C+f*T+u*A+d*G,r[5]=c*L+f*k+u*R+d*W,r[9]=c*v+f*E+u*w+d*X,r[13]=c*_+f*P+u*H+d*z,r[2]=m*C+p*T+g*A+M*G,r[6]=m*L+p*k+g*R+M*W,r[10]=m*v+p*E+g*w+M*X,r[14]=m*_+p*P+g*H+M*z,r[3]=y*C+x*T+b*A+S*G,r[7]=y*L+x*k+b*R+S*W,r[11]=y*v+x*E+b*w+S*X,r[15]=y*_+x*P+b*H+S*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],m=t[3],p=t[7],g=t[11],M=t[15];return m*(+r*l*f-i*h*f-r*o*u+n*h*u+i*o*d-n*l*d)+p*(+e*l*d-e*h*u+r*a*u-i*a*d+i*h*c-r*l*c)+g*(+e*h*f-e*o*d-r*a*f+n*a*d+r*o*c-n*h*c)+M*(-i*o*c-e*l*f+e*o*u+i*a*f-n*a*u+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],m=t[12],p=t[13],g=t[14],M=t[15],y=f*g*h-p*u*h+p*l*d-o*g*d-f*l*M+o*u*M,x=m*u*h-c*g*h-m*l*d+a*g*d+c*l*M-a*u*M,b=c*p*h-m*f*h+m*o*d-a*p*d-c*o*M+a*f*M,S=m*f*l-c*p*l-m*o*u+a*p*u+c*o*g-a*f*g,C=e*y+n*x+i*b+r*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return t[0]=y*L,t[1]=(p*u*r-f*g*r-p*i*d+n*g*d+f*i*M-n*u*M)*L,t[2]=(o*g*r-p*l*r+p*i*h-n*g*h-o*i*M+n*l*M)*L,t[3]=(f*l*r-o*u*r-f*i*h+n*u*h+o*i*d-n*l*d)*L,t[4]=x*L,t[5]=(c*g*r-m*u*r+m*i*d-e*g*d-c*i*M+e*u*M)*L,t[6]=(m*l*r-a*g*r-m*i*h+e*g*h+a*i*M-e*l*M)*L,t[7]=(a*u*r-c*l*r+c*i*h-e*u*h-a*i*d+e*l*d)*L,t[8]=b*L,t[9]=(m*f*r-c*p*r-m*n*d+e*p*d+c*n*M-e*f*M)*L,t[10]=(a*p*r-m*o*r+m*n*h-e*p*h-a*n*M+e*o*M)*L,t[11]=(c*o*r-a*f*r-c*n*h+e*f*h+a*n*d-e*o*d)*L,t[12]=S*L,t[13]=(c*p*i-m*f*i+m*n*u-e*p*u-c*n*g+e*f*g)*L,t[14]=(m*o*i-a*p*i-m*n*l+e*p*l+a*n*g-e*o*g)*L,t[15]=(a*f*i-c*o*i+c*n*l-e*f*l-a*n*u+e*o*u)*L,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,f=o+o,u=r*h,d=r*c,m=r*f,p=a*c,g=a*f,M=o*f,y=l*h,x=l*c,b=l*f,S=n.x,C=n.y,L=n.z;return i[0]=(1-(p+M))*S,i[1]=(d+b)*S,i[2]=(m-x)*S,i[3]=0,i[4]=(d-b)*C,i[5]=(1-(u+M))*C,i[6]=(g+y)*C,i[7]=0,i[8]=(m+x)*L,i[9]=(g-y)*L,i[10]=(1-(u+p))*L,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ci.set(i[0],i[1],i[2]).length();const a=ci.set(i[4],i[5],i[6]).length(),o=ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],je.copy(this);const h=1/r,c=1/a,f=1/o;return je.elements[0]*=h,je.elements[1]*=h,je.elements[2]*=h,je.elements[4]*=c,je.elements[5]*=c,je.elements[6]*=c,je.elements[8]*=f,je.elements[9]*=f,je.elements[10]*=f,e.setFromRotationMatrix(je),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a){const o=this.elements,l=2*r/(e-t),h=2*r/(n-i),c=(e+t)/(e-t),f=(n+i)/(n-i),u=-(a+r)/(a-r),d=-2*a*r/(a-r);return o[0]=l,o[4]=0,o[8]=c,o[12]=0,o[1]=0,o[5]=h,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=d,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,a){const o=this.elements,l=1/(e-t),h=1/(n-i),c=1/(a-r),f=(e+t)*l,u=(n+i)*h,d=(a+r)*c;return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*h,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=-2*c,o[14]=-d,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ci=new B,je=new Kt,iu=new B(0,0,0),su=new B(1,1,1),Cn=new B,bs=new B,ke=new B,Aa=new Kt,Ca=new Kn;class nr{constructor(t=0,e=0,n=0,i=nr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nr.DEFAULT_ORDER="XYZ";class To{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ru=0;const La=new B,hi=new Kn,fn=new Kt,Ss=new B,Ni=new B,ou=new B,au=new Kn,Pa=new B(1,0,0),Ra=new B(0,1,0),Da=new B(0,0,1),lu={type:"added"},Ia={type:"removed"};class ge extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new B,e=new nr,n=new Kn,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ee}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(Pa,t)}rotateY(t){return this.rotateOnAxis(Ra,t)}rotateZ(t){return this.rotateOnAxis(Da,t)}translateOnAxis(t,e){return La.copy(t).applyQuaternion(this.quaternion),this.position.add(La.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pa,t)}translateY(t){return this.translateOnAxis(Ra,t)}translateZ(t){return this.translateOnAxis(Da,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ss.copy(t):Ss.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Ni,Ss,this.up):fn.lookAt(Ss,Ni,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),hi.setFromRotationMatrix(fn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(lu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ia)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(Ia)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectsByProperty(t,e);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,t,ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,au,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++){const o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ge.DEFAULT_UP=new B(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qe=new B,dn=new B,Ar=new B,pn=new B,ui=new B,fi=new B,za=new B,Cr=new B,Lr=new B,Pr=new B;class on{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qe.subVectors(t,e),i.cross(qe);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qe.subVectors(i,e),dn.subVectors(n,e),Ar.subVectors(t,e);const a=qe.dot(qe),o=qe.dot(dn),l=qe.dot(Ar),h=dn.dot(dn),c=dn.dot(Ar),f=a*h-o*o;if(f===0)return r.set(-2,-1,-1);const u=1/f,d=(h*l-o*c)*u,m=(a*c-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,pn),pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getUV(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,pn),l.set(0,0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l}static isFrontFacing(t,e,n,i){return qe.subVectors(n,e),dn.subVectors(t,e),qe.cross(dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),qe.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return on.getUV(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ui.subVectors(i,n),fi.subVectors(r,n),Cr.subVectors(t,n);const l=ui.dot(Cr),h=fi.dot(Cr);if(l<=0&&h<=0)return e.copy(n);Lr.subVectors(t,i);const c=ui.dot(Lr),f=fi.dot(Lr);if(c>=0&&f<=c)return e.copy(i);const u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(ui,a);Pr.subVectors(t,r);const d=ui.dot(Pr),m=fi.dot(Pr);if(m>=0&&d<=m)return e.copy(r);const p=d*h-l*m;if(p<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(fi,o);const g=c*m-d*f;if(g<=0&&f-c>=0&&d-m>=0)return za.subVectors(r,i),o=(f-c)/(f-c+(d-m)),e.copy(i).addScaledVector(za,o);const M=1/(g+p+u);return a=p*M,o=u*M,e.copy(n).addScaledVector(ui,a).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let cu=0;class ni extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=bi,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Ul,this.blendDst=Bl,this.blendEquation=vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}const i=this[e];if(i===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$e={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Rr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,e===void 0&&n===void 0?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=bo(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rr(a,r,t+1/3),this.g=Rr(a,r,t),this.b=Rr(a,r,t-1/3)}return we.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,we.toWorkingColorSpace(this,e),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,we.toWorkingColorSpace(this,e),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const l=parseFloat(r[1])/360,h=parseFloat(r[2])/100,c=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,h,c,e)}break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,we.toWorkingColorSpace(this,e),this;if(a===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,we.toWorkingColorSpace(this,e),this;console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Ql[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return we.fromWorkingColorSpace(ve.copy(this),t),le(ve.r*255,0,255)<<16^le(ve.g*255,0,255)<<8^le(ve.b*255,0,255)<<0}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(ve.copy(this),e);const n=ve.r,i=ve.g,r=ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=nn){we.fromWorkingColorSpace(ve.copy(this),t);const e=ve.r,n=ve.g,i=ve.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${e*255|0},${n*255|0},${i*255|0})`}offsetHSL(t,e,n){return this.getHSL($e),$e.h+=t,$e.s+=e,$e.l+=n,this.setHSL($e.h,$e.s,$e.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($e),t.getHSL(ws);const n=Qi($e.h,ws.h,e),i=Qi($e.s,ws.s,e),r=Qi($e.l,ws.l,e);return this.setHSL(n,i,r),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ve=new Ht;Ht.NAMES=Ql;class gs extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const oe=new B,Ts=new pt;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sa,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ts.fromBufferAttribute(this,e),Ts.applyMatrix3(t),this.setXY(e,Ts.x,Ts.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),i=Le(i,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class tc extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ec extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let hu=0;const Ge=new Kt,Dr=new ge,di=new B,Ne=new Ri,Oi=new Ri,pe=new B;class ye extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yl(t)?ec:tc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return Dr.lookAt(t),Dr.updateMatrix(),this.applyMatrix4(Dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ne.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Oi.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(Ne.min,Oi.min),Ne.expandByPoint(pe),pe.addVectors(Ne.max,Oi.max),Ne.expandByPoint(pe)):(Ne.expandByPoint(Oi.min),Ne.expandByPoint(Oi.max))}Ne.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)pe.fromBufferAttribute(o,h),l&&(di.fromBufferAttribute(t,h),pe.add(di)),i=Math.max(i,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,h=[],c=[];for(let T=0;T<o;T++)h[T]=new B,c[T]=new B;const f=new B,u=new B,d=new B,m=new pt,p=new pt,g=new pt,M=new B,y=new B;function x(T,k,E){f.fromArray(i,T*3),u.fromArray(i,k*3),d.fromArray(i,E*3),m.fromArray(a,T*2),p.fromArray(a,k*2),g.fromArray(a,E*2),u.sub(f),d.sub(f),p.sub(m),g.sub(m);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),y.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),h[T].add(M),h[k].add(M),h[E].add(M),c[T].add(y),c[k].add(y),c[E].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let T=0,k=b.length;T<k;++T){const E=b[T],P=E.start,A=E.count;for(let R=P,w=P+A;R<w;R+=3)x(n[R+0],n[R+1],n[R+2])}const S=new B,C=new B,L=new B,v=new B;function _(T){L.fromArray(r,T*3),v.copy(L);const k=h[T];S.copy(k),S.sub(L.multiplyScalar(L.dot(k))).normalize(),C.crossVectors(v,k);const P=C.dot(c[T])<0?-1:1;l[T*4]=S.x,l[T*4+1]=S.y,l[T*4+2]=S.z,l[T*4+3]=P}for(let T=0,k=b.length;T<k;++T){const E=b[T],P=E.start,A=E.count;for(let R=P,w=P+A;R<w;R+=3)_(n[R+0]),_(n[R+1]),_(n[R+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new B,r=new B,a=new B,o=new B,l=new B,h=new B,c=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),p=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,g),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,f=o.normalized,u=new h.constructor(l.length*c);let d=0,m=0;for(let p=0,g=l.length;p<g;p++){o.isInterleavedBufferAttribute?d=l[p]*o.data.stride+o.offset:d=l[p]*c;for(let M=0;M<c;M++)u[m++]=h[d++]}return new Ae(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){const u=h[c],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){const d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ka=new Kt,en=new wo,Es=new er,Na=new B,Fi=new B,Ui=new B,Bi=new B,Ir=new B,As=new B,Cs=new pt,Ls=new pt,Ps=new pt,zr=new B,Rs=new B;class Jt extends ge{constructor(t=new ye,e=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){As.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],f=r[l];c!==0&&(Ir.fromBufferAttribute(f,t),a?As.addScaledVector(Ir,c):As.addScaledVector(Ir.sub(e),c))}e.add(As)}return this.isSkinnedMesh&&this.boneTransform(t,e),e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),en.copy(t.ray).recast(t.near),Es.containsPoint(en.origin)===!1&&(en.intersectSphere(Es,Na)===null||en.origin.distanceToSquared(Na)>(t.far-t.near)**2))||(ka.copy(r).invert(),en.copy(t.ray).applyMatrix4(ka),n.boundingBox!==null&&en.intersectsBox(n.boundingBox)===!1))return;let a;const o=n.index,l=n.attributes.position,h=n.attributes.uv,c=n.attributes.uv2,f=n.groups,u=n.drawRange;if(o!==null)if(Array.isArray(i))for(let d=0,m=f.length;d<m;d++){const p=f[d],g=i[p.materialIndex],M=Math.max(p.start,u.start),y=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,b=y;x<b;x+=3){const S=o.getX(x),C=o.getX(x+1),L=o.getX(x+2);a=Ds(this,g,t,en,h,c,S,C,L),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let p=d,g=m;p<g;p+=3){const M=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);a=Ds(this,i,t,en,h,c,M,y,x),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(i))for(let d=0,m=f.length;d<m;d++){const p=f[d],g=i[p.materialIndex],M=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,b=y;x<b;x+=3){const S=x,C=x+1,L=x+2;a=Ds(this,g,t,en,h,c,S,C,L),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const d=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let p=d,g=m;p<g;p+=3){const M=p,y=p+1,x=p+2;a=Ds(this,i,t,en,h,c,M,y,x),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}}}function uu(s,t,e,n,i,r,a,o){let l;if(t.side===Re?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===wn,o),l===null)return null;Rs.copy(o),Rs.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Rs);return h<e.near||h>e.far?null:{distance:h,point:Rs.clone(),object:s}}function Ds(s,t,e,n,i,r,a,o,l){s.getVertexPosition(a,Fi),s.getVertexPosition(o,Ui),s.getVertexPosition(l,Bi);const h=uu(s,t,e,n,Fi,Ui,Bi,zr);if(h){i&&(Cs.fromBufferAttribute(i,a),Ls.fromBufferAttribute(i,o),Ps.fromBufferAttribute(i,l),h.uv=on.getUV(zr,Fi,Ui,Bi,Cs,Ls,Ps,new pt)),r&&(Cs.fromBufferAttribute(r,a),Ls.fromBufferAttribute(r,o),Ps.fromBufferAttribute(r,l),h.uv2=on.getUV(zr,Fi,Ui,Bi,Cs,Ls,Ps,new pt));const c={a,b:o,c:l,normal:new B,materialIndex:0};on.getNormal(Fi,Ui,Bi,c.normal),h.face=c}return h}class Ke extends ye{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(f,2));function m(p,g,M,y,x,b,S,C,L,v,_){const T=b/L,k=S/v,E=b/2,P=S/2,A=C/2,R=L+1,w=v+1;let H=0,G=0;const W=new B;for(let X=0;X<w;X++){const z=X*k-P;for(let U=0;U<R;U++){const $=U*T-E;W[p]=$*y,W[g]=z*x,W[M]=A,h.push(W.x,W.y,W.z),W[p]=0,W[g]=0,W[M]=C>0?1:-1,c.push(W.x,W.y,W.z),f.push(U/L),f.push(1-X/v),H+=1}}for(let X=0;X<v;X++)for(let z=0;z<L;z++){const U=u+z+R*X,$=u+z+R*(X+1),I=u+(z+1)+R*(X+1),F=u+(z+1)+R*X;l.push(U,$,F),l.push($,I,F),G+=6}o.addGroup(d,G,_),d+=G,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Li(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Te(s){const t={};for(let e=0;e<s.length;e++){const n=Li(s[e]);for(const i in n)t[i]=n[i]}return t}function fu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nc(s){return s.getRenderTarget()===null&&s.outputEncoding===Zt?nn:hs}const Yi={clone:Li,merge:Te};var du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=du,this.fragmentShader=pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=fu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ic extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Fe extends ic{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Si*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Si*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Si*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class mu extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Fe(pi,mi,t,e);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new Fe(pi,mi,t,e);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const a=new Fe(pi,mi,t,e);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(0,1,0),this.add(a);const o=new Fe(pi,mi,t,e);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(0,-1,0),this.add(o);const l=new Fe(pi,mi,t,e);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const h=new Fe(pi,mi,t,e);h.layers=this.layers,h.up.set(0,1,0),h.lookAt(0,0,-1),this.add(h)}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,a,o,l,h]=this.children,c=t.getRenderTarget(),f=t.toneMapping,u=t.xr.enabled;t.toneMapping=bn,t.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,i),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,a),t.setRenderTarget(n,3),t.render(e,o),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=d,t.setRenderTarget(n,5),t.render(e,h),t.setRenderTarget(c),t.toneMapping=f,t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}}class sc extends Me{constructor(t,e,n,i,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gu extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new sc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ke(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:_e});r.uniforms.tEquirect.value=e;const a=new Jt(i,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=He),new mu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const kr=new B,xu=new B,vu=new Ee;class Ln{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=kr.subVectors(n,e).cross(xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(kr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vu.getNormalMatrix(t),i=this.coplanarPoint(kr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new er,Is=new B;class Eo{constructor(t=new Ln,e=new Ln,n=new Ln,i=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,i=n[0],r=n[1],a=n[2],o=n[3],l=n[4],h=n[5],c=n[6],f=n[7],u=n[8],d=n[9],m=n[10],p=n[11],g=n[12],M=n[13],y=n[14],x=n[15];return e[0].setComponents(o-i,f-l,p-u,x-g).normalize(),e[1].setComponents(o+i,f+l,p+u,x+g).normalize(),e[2].setComponents(o+r,f+h,p+d,x+M).normalize(),e[3].setComponents(o-r,f-h,p-d,x-M).normalize(),e[4].setComponents(o-a,f-c,p-m,x-y).normalize(),e[5].setComponents(o+a,f+c,p+m,x+y).normalize(),this}intersectsObject(t){const e=t.geometry;return e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Is.x=i.normal.x>0?t.max.x:t.min.x,Is.y=i.normal.y>0?t.max.y:t.min.y,Is.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Is)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function _u(s,t){const e=t.isWebGL2,n=new WeakMap;function i(h,c){const f=h.array,u=h.usage,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,f,u),h.onUploadCallback();let m;if(f instanceof Float32Array)m=5126;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)m=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else m=5123;else if(f instanceof Int16Array)m=5122;else if(f instanceof Uint32Array)m=5125;else if(f instanceof Int32Array)m=5124;else if(f instanceof Int8Array)m=5120;else if(f instanceof Uint8Array)m=5121;else if(f instanceof Uint8ClampedArray)m=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version}}function r(h,c,f){const u=c.array,d=c.updateRange;s.bindBuffer(f,h),d.count===-1?s.bufferSubData(f,0,u):(e?s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);const c=n.get(h);c&&(s.deleteBuffer(c.buffer),n.delete(h))}function l(h,c){if(h.isGLBufferAttribute){const u=n.get(h);(!u||u.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const f=n.get(h);f===void 0?n.set(h,i(h,c)):f.version<h.version&&(r(f.buffer,h,c),f.version=h.version)}return{get:a,remove:o,update:l}}class ir extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,f=t/o,u=e/l,d=[],m=[],p=[],g=[];for(let M=0;M<c;M++){const y=M*u-a;for(let x=0;x<h;x++){const b=x*f-r;m.push(b,-y,0),p.push(0,0,1),g.push(x/o),g.push(1-M/l)}}for(let M=0;M<l;M++)for(let y=0;y<o;y++){const x=y+h*M,b=y+h*(M+1),S=y+1+h*(M+1),C=y+1+h*M;d.push(x,b,C),d.push(b,S,C)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.width,t.height,t.widthSegments,t.heightSegments)}}var Mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eu="vec3 transformed = vec3( position );",Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,Lu=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Uu=`#define PI 3.141592653589793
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
}`,Bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gu=`vec3 transformedNormal = objectNormal;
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
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$u=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cf=`uniform bool receiveShadow;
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
#endif`,hf=`#if defined( USE_ENVMAP )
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
#endif`,uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mf=`PhysicalMaterial material;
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
#endif`,gf=`struct PhysicalMaterial {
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
}`,xf=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Mf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Af=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rf=`#ifdef USE_MORPHNORMALS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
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
#endif`,If=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,kf=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,Nf=`#ifndef FLAT_SHADED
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
#endif`,Ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,td=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ed=`float getShadowMask() {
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
}`,nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,id=`#ifdef USE_SKINNING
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
#endif`,sd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rd=`#ifdef USE_SKINNING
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
#endif`,od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ad=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ld=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hd=`#ifdef USE_TRANSMISSION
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
#endif`,ud=`#ifdef USE_TRANSMISSION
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
#endif`,fd=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,dd=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,pd=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,md=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,gd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,xd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,vd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _d=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Md=`uniform sampler2D t2D;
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Td=`#include <common>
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
}`,Ed=`#if DEPTH_PACKING == 3200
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
}`,Ad=`#define DISTANCE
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
}`,Cd=`#define DISTANCE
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
}`,Ld=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Rd=`uniform float scale;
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
}`,Dd=`uniform vec3 diffuse;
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
}`,Id=`#include <common>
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
}`,zd=`uniform vec3 diffuse;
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
}`,kd=`#define LAMBERT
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
}`,Nd=`#define LAMBERT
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
}`,Fd=`#define MATCAP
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
}`,Ud=`#define NORMAL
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
}`,Bd=`#define NORMAL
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
}`,Gd=`#define PHONG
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
}`,Vd=`#define PHONG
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
}`,Hd=`#define STANDARD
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
}`,Wd=`#define STANDARD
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
}`,Xd=`#define TOON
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
}`,qd=`uniform float size;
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
}`,$d=`uniform vec3 diffuse;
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
}`,Zd=`#include <common>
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
}`,Yd=`uniform vec3 color;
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
}`,Jd=`uniform float rotation;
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
}`,Kd=`uniform vec3 diffuse;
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
}`,Ft={alphamap_fragment:Mu,alphamap_pars_fragment:yu,alphatest_fragment:bu,alphatest_pars_fragment:Su,aomap_fragment:wu,aomap_pars_fragment:Tu,begin_vertex:Eu,beginnormal_vertex:Au,bsdfs:Cu,iridescence_fragment:Lu,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Ru,clipping_planes_pars_fragment:Du,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:zu,color_fragment:ku,color_pars_fragment:Nu,color_pars_vertex:Ou,color_vertex:Fu,common:Uu,cube_uv_reflection_fragment:Bu,defaultnormal_vertex:Gu,displacementmap_pars_vertex:Vu,displacementmap_vertex:Hu,emissivemap_fragment:Wu,emissivemap_pars_fragment:Xu,encodings_fragment:ju,encodings_pars_fragment:qu,envmap_fragment:$u,envmap_common_pars_fragment:Zu,envmap_pars_fragment:Yu,envmap_pars_vertex:Ju,envmap_physical_pars_fragment:hf,envmap_vertex:Ku,fog_vertex:Qu,fog_pars_vertex:tf,fog_fragment:ef,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_fragment:rf,lightmap_pars_fragment:of,lights_lambert_fragment:af,lights_lambert_pars_fragment:lf,lights_pars_begin:cf,lights_toon_fragment:uf,lights_toon_pars_fragment:ff,lights_phong_fragment:df,lights_phong_pars_fragment:pf,lights_physical_fragment:mf,lights_physical_pars_fragment:gf,lights_fragment_begin:xf,lights_fragment_maps:vf,lights_fragment_end:_f,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:Sf,map_fragment:wf,map_pars_fragment:Tf,map_particle_fragment:Ef,map_particle_pars_fragment:Af,metalnessmap_fragment:Cf,metalnessmap_pars_fragment:Lf,morphcolor_vertex:Pf,morphnormal_vertex:Rf,morphtarget_pars_vertex:Df,morphtarget_vertex:If,normal_fragment_begin:zf,normal_fragment_maps:kf,normal_pars_fragment:Nf,normal_pars_vertex:Of,normal_vertex:Ff,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Gf,clearcoat_pars_fragment:Vf,iridescence_pars_fragment:Hf,output_fragment:Wf,packing:Xf,premultiplied_alpha_fragment:jf,project_vertex:qf,dithering_fragment:$f,dithering_pars_fragment:Zf,roughnessmap_fragment:Yf,roughnessmap_pars_fragment:Jf,shadowmap_pars_fragment:Kf,shadowmap_pars_vertex:Qf,shadowmap_vertex:td,shadowmask_pars_fragment:ed,skinbase_vertex:nd,skinning_pars_vertex:id,skinning_vertex:sd,skinnormal_vertex:rd,specularmap_fragment:od,specularmap_pars_fragment:ad,tonemapping_fragment:ld,tonemapping_pars_fragment:cd,transmission_fragment:hd,transmission_pars_fragment:ud,uv_pars_fragment:fd,uv_pars_vertex:dd,uv_vertex:pd,uv2_pars_fragment:md,uv2_pars_vertex:gd,uv2_vertex:xd,worldpos_vertex:vd,background_vert:_d,background_frag:Md,backgroundCube_vert:yd,backgroundCube_frag:bd,cube_vert:Sd,cube_frag:wd,depth_vert:Td,depth_frag:Ed,distanceRGBA_vert:Ad,distanceRGBA_frag:Cd,equirect_vert:Ld,equirect_frag:Pd,linedashed_vert:Rd,linedashed_frag:Dd,meshbasic_vert:Id,meshbasic_frag:zd,meshlambert_vert:kd,meshlambert_frag:Nd,meshmatcap_vert:Od,meshmatcap_frag:Fd,meshnormal_vert:Ud,meshnormal_frag:Bd,meshphong_vert:Gd,meshphong_frag:Vd,meshphysical_vert:Hd,meshphysical_frag:Wd,meshtoon_vert:Xd,meshtoon_frag:jd,points_vert:qd,points_frag:$d,shadow_vert:Zd,shadow_frag:Yd,sprite_vert:Jd,sprite_frag:Kd},bt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Ee},uv2Transform:{value:new Ee},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ee}}},rn={basic:{uniforms:Te([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Te([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Te([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Te([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Te([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Te([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Te([bt.points,bt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Te([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Te([bt.common,bt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Te([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Te([bt.sprite,bt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Te([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Te([bt.lights,bt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};rn.physical={uniforms:Te([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new pt(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const zs={r:0,b:0,g:0};function Qd(s,t,e,n,i,r,a){const o=new Ht(0);let l=r===!0?0:1,h,c,f=null,u=0,d=null;function m(g,M){let y=!1,x=M.isScene===!0?M.background:null;x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x));const b=s.xr,S=b.getSession&&b.getSession();S&&S.environmentBlendMode==="additive"&&(x=null),x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===tr)?(c===void 0&&(c=new Jt(new Ke(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Li(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,L,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=x.encoding!==Zt,(f!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new Jt(new ir(2,2),new We({name:"BackgroundMaterial",uniforms:Li(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=x.encoding!==Zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function p(g,M){g.getRGB(zs,nc(s)),n.buffers.color.setClear(zs.r,zs.g,zs.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(o,l)},render:m}}function tp(s,t,e,n){const i=s.getParameter(34921),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null);let h=l,c=!1;function f(A,R,w,H,G){let W=!1;if(a){const X=p(H,w,R);h!==X&&(h=X,d(h.object)),W=M(A,H,w,G),W&&y(A,H,w,G)}else{const X=R.wireframe===!0;(h.geometry!==H.id||h.program!==w.id||h.wireframe!==X)&&(h.geometry=H.id,h.program=w.id,h.wireframe=X,W=!0)}G!==null&&e.update(G,34963),(W||c)&&(c=!1,v(A,R,w,H),G!==null&&s.bindBuffer(34963,e.get(G).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(A){return n.isWebGL2?s.bindVertexArray(A):r.bindVertexArrayOES(A)}function m(A){return n.isWebGL2?s.deleteVertexArray(A):r.deleteVertexArrayOES(A)}function p(A,R,w){const H=w.wireframe===!0;let G=o[A.id];G===void 0&&(G={},o[A.id]=G);let W=G[R.id];W===void 0&&(W={},G[R.id]=W);let X=W[H];return X===void 0&&(X=g(u()),W[H]=X),X}function g(A){const R=[],w=[],H=[];for(let G=0;G<i;G++)R[G]=0,w[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:w,attributeDivisors:H,object:A,attributes:{},index:null}}function M(A,R,w,H){const G=h.attributes,W=R.attributes;let X=0;const z=w.getAttributes();for(const U in z)if(z[U].location>=0){const I=G[U];let F=W[U];if(F===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(F=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(F=A.instanceColor)),I===void 0||I.attribute!==F||F&&I.data!==F.data)return!0;X++}return h.attributesNum!==X||h.index!==H}function y(A,R,w,H){const G={},W=R.attributes;let X=0;const z=w.getAttributes();for(const U in z)if(z[U].location>=0){let I=W[U];I===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(I=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(I=A.instanceColor));const F={};F.attribute=I,I&&I.data&&(F.data=I.data),G[U]=F,X++}h.attributes=G,h.attributesNum=X,h.index=H}function x(){const A=h.newAttributes;for(let R=0,w=A.length;R<w;R++)A[R]=0}function b(A){S(A,0)}function S(A,R){const w=h.newAttributes,H=h.enabledAttributes,G=h.attributeDivisors;w[A]=1,H[A]===0&&(s.enableVertexAttribArray(A),H[A]=1),G[A]!==R&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,R),G[A]=R)}function C(){const A=h.newAttributes,R=h.enabledAttributes;for(let w=0,H=R.length;w<H;w++)R[w]!==A[w]&&(s.disableVertexAttribArray(w),R[w]=0)}function L(A,R,w,H,G,W){n.isWebGL2===!0&&(w===5124||w===5125)?s.vertexAttribIPointer(A,R,w,G,W):s.vertexAttribPointer(A,R,w,H,G,W)}function v(A,R,w,H){if(n.isWebGL2===!1&&(A.isInstancedMesh||H.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const G=H.attributes,W=w.getAttributes(),X=R.defaultAttributeValues;for(const z in W){const U=W[z];if(U.location>=0){let $=G[z];if($===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&($=A.instanceColor)),$!==void 0){const I=$.normalized,F=$.itemSize,j=e.get($);if(j===void 0)continue;const K=j.buffer,Q=j.type,Z=j.bytesPerElement;if($.isInterleavedBufferAttribute){const Y=$.data,at=Y.stride,J=$.offset;if(Y.isInstancedInterleavedBuffer){for(let st=0;st<U.locationSize;st++)S(U.location+st,Y.meshPerAttribute);A.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let st=0;st<U.locationSize;st++)b(U.location+st);s.bindBuffer(34962,K);for(let st=0;st<U.locationSize;st++)L(U.location+st,F/U.locationSize,Q,I,at*Z,(J+F/U.locationSize*st)*Z)}else{if($.isInstancedBufferAttribute){for(let Y=0;Y<U.locationSize;Y++)S(U.location+Y,$.meshPerAttribute);A.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Y=0;Y<U.locationSize;Y++)b(U.location+Y);s.bindBuffer(34962,K);for(let Y=0;Y<U.locationSize;Y++)L(U.location+Y,F/U.locationSize,Q,I,F*Z,F/U.locationSize*Y*Z)}}else if(X!==void 0){const I=X[z];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(U.location,I);break;case 3:s.vertexAttrib3fv(U.location,I);break;case 4:s.vertexAttrib4fv(U.location,I);break;default:s.vertexAttrib1fv(U.location,I)}}}}C()}function _(){E();for(const A in o){const R=o[A];for(const w in R){const H=R[w];for(const G in H)m(H[G].object),delete H[G];delete R[w]}delete o[A]}}function T(A){if(o[A.id]===void 0)return;const R=o[A.id];for(const w in R){const H=R[w];for(const G in H)m(H[G].object),delete H[G];delete R[w]}delete o[A.id]}function k(A){for(const R in o){const w=o[R];if(w[A.id]===void 0)continue;const H=w[A.id];for(const G in H)m(H[G].object),delete H[G];delete w[A.id]}}function E(){P(),c=!0,h!==l&&(h=l,d(h.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:E,resetDefaultState:P,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfProgram:k,initAttributes:x,enableAttribute:b,disableUnusedAttributes:C}}function ep(s,t,e,n){const i=n.isWebGL2;let r;function a(h){r=h}function o(h,c){s.drawArrays(r,h,c),e.update(c,r,1)}function l(h,c,f){if(f===0)return;let u,d;if(i)u=s,d="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[d](r,h,c,f),e.update(c,r,f)}this.setMode=a,this.render=o,this.renderInstances=l}function np(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const h=a||t.has("WEBGL_draw_buffers"),c=e.logarithmicDepthBuffer===!0,f=s.getParameter(34930),u=s.getParameter(35660),d=s.getParameter(3379),m=s.getParameter(34076),p=s.getParameter(34921),g=s.getParameter(36347),M=s.getParameter(36348),y=s.getParameter(36349),x=u>0,b=a||t.has("OES_texture_float"),S=x&&b,C=a?s.getParameter(36183):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:f,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:S,maxSamples:C}}function ip(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ln,o=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,p=f.clipIntersection,g=f.clipShadows,M=s.get(f);if(!i||m===null||m.length===0||r&&!g)r?c(null):h();else{const y=r?0:n,x=y*4;let b=M.clippingState||null;l.value=b,b=c(m,u,x,d);for(let S=0;S!==x;++S)b[S]=e[S];M.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,u,d,m){const p=f!==null?f.length:0;let g=null;if(p!==0){if(g=l.value,m!==!0||g===null){const M=d+p*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<M)&&(g=new Float32Array(M));for(let x=0,b=d;x!==p;++x,b+=4)a.copy(f[x]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function sp(s){let t=new WeakMap;function e(a,o){return o===to?a.mapping=Ai:o===eo&&(a.mapping=Ci),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const o=a.mapping;if(o===to||o===eo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new gu(l.height/2);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ao extends ic{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _i=4,Oa=[.125,.215,.35,.446,.526,.582],Hn=20,Nr=new Ao,Fa=new Ht;let Or=null;const Gn=(1+Math.sqrt(5))/2,xi=1/Gn,Ua=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Gn,xi),new B(0,Gn,-xi),new B(xi,0,Gn),new B(-xi,0,Gn),new B(Gn,xi,0),new B(-Gn,xi,0)];class oo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Or=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Va(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Or),t.scissorTest=!1,ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Or=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:cs,format:Je,encoding:an,depthBuffer:!1},i=Ba(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ba(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rp(r)),this._blurMaterial=op(r,t,e)}return i}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Nr)}_sceneToCubeUV(t,e,n,i){const o=new Fe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,u=c.toneMapping;c.getClearColor(Fa),c.toneMapping=bn,c.autoClear=!1;const d=new gs({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),m=new Jt(new Ke,d);let p=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,p=!0):(d.color.copy(Fa),p=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(o.up.set(0,l[M],0),o.lookAt(h[M],0,0)):y===1?(o.up.set(0,0,l[M]),o.lookAt(0,h[M],0)):(o.up.set(0,l[M],0),o.lookAt(0,0,h[M]));const x=this._cubeSize;ks(i,y*x,M>2?x:0,x,x),c.setRenderTarget(i),p&&c.render(m,o),c.render(t,o)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=u,c.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ai||t.mapping===Ci;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Va()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ga());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ks(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Nr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Ua[(i-1)%Ua.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,f=new Jt(this._lodPlanes[i],h),u=h.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hn-1),p=r/m,g=isFinite(r)?1+Math.floor(c*p):Hn;g>Hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hn}`);const M=[];let y=0;for(let L=0;L<Hn;++L){const v=L/p,_=Math.exp(-v*v/2);M.push(_),L===0?y+=_:L<g&&(y+=2*_)}for(let L=0;L<M.length;L++)M[L]=M[L]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=M,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-n;const b=this._sizeLods[i],S=3*b*(i>x-_i?i-x+_i:0),C=4*(this._cubeSize-b);ks(e,S,C,3*b,2*b),l.setRenderTarget(e),l.render(f,Nr)}}function rp(s){const t=[],e=[],n=[];let i=s;const r=s-_i+1+Oa.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-_i?l=Oa[a-s+_i-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,m=6,p=3,g=2,M=1,y=new Float32Array(p*m*d),x=new Float32Array(g*m*d),b=new Float32Array(M*m*d);for(let C=0;C<d;C++){const L=C%3*2/3-1,v=C>2?0:-1,_=[L,v,0,L+2/3,v,0,L+2/3,v+1,0,L,v,0,L+2/3,v+1,0,L,v+1,0];y.set(_,p*m*C),x.set(u,g*m*C);const T=[C,C,C,C,C,C];b.set(T,M*m*C)}const S=new ye;S.setAttribute("position",new Ae(y,p)),S.setAttribute("uv",new Ae(x,g)),S.setAttribute("faceIndex",new Ae(b,M)),t.push(S),i>_i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ba(s,t,e){const n=new Xe(s,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ks(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function op(s,t,e){const n=new Float32Array(Hn),i=new B(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Co(),fragmentShader:`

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
	`}function ap(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===to||l===eo,c=l===Ai||l===Ci;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new oo(s)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{const f=o.image;if(h&&f&&f.height>0||c&&f&&i(f)){e===null&&(e=new oo(s));const u=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function i(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function lp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cp(s,t,e,n){const i={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const m in u)t.update(u[m],34962);const d=f.morphAttributes;for(const m in d){const p=d[m];for(let g=0,M=p.length;g<M;g++)t.update(p[g],34962)}}function h(f){const u=[],d=f.index,m=f.attributes.position;let p=0;if(d!==null){const y=d.array;p=d.version;for(let x=0,b=y.length;x<b;x+=3){const S=y[x+0],C=y[x+1],L=y[x+2];u.push(S,C,C,L,L,S)}}else{const y=m.array;p=m.version;for(let x=0,b=y.length/3-1;x<b;x+=3){const S=x+0,C=x+1,L=x+2;u.push(S,C,C,L,L,S)}}const g=new(Yl(u)?ec:tc)(u,1);g.version=p;const M=r.get(f);M&&t.remove(M),r.set(f,g)}function c(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function hp(s,t,e,n){const i=n.isWebGL2;let r;function a(u){r=u}let o,l;function h(u){o=u.type,l=u.bytesPerElement}function c(u,d){s.drawElements(r,d,o,u*l),e.update(d,r,1)}function f(u,d,m){if(m===0)return;let p,g;if(i)p=s,g="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,d,o,u*l,m),e.update(d,r,m)}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=f}function up(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case 4:e.triangles+=o*(r/3);break;case 1:e.lines+=o*(r/2);break;case 3:e.lines+=o*(r-1);break;case 2:e.lines+=o*r;break;case 0:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function fp(s,t){return s[0]-t[0]}function dp(s,t){return Math.abs(t[1])-Math.abs(s[1])}function pp(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,a=new te,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,f){const u=h.morphTargetInfluences;if(t.isWebGL2===!0){const d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=d!==void 0?d.length:0;let p=r.get(c);if(p===void 0||p.count!==m){let A=function(){E.dispose(),r.delete(c),c.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();const y=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,S=c.morphAttributes.position||[],C=c.morphAttributes.normal||[],L=c.morphAttributes.color||[];let v=0;y===!0&&(v=1),x===!0&&(v=2),b===!0&&(v=3);let _=c.attributes.position.count*v,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const k=new Float32Array(_*T*4*m),E=new So(k,_,T,m);E.type=Pn,E.needsUpdate=!0;const P=v*4;for(let R=0;R<m;R++){const w=S[R],H=C[R],G=L[R],W=_*T*4*R;for(let X=0;X<w.count;X++){const z=X*P;y===!0&&(a.fromBufferAttribute(w,X),k[W+z+0]=a.x,k[W+z+1]=a.y,k[W+z+2]=a.z,k[W+z+3]=0),x===!0&&(a.fromBufferAttribute(H,X),k[W+z+4]=a.x,k[W+z+5]=a.y,k[W+z+6]=a.z,k[W+z+7]=0),b===!0&&(a.fromBufferAttribute(G,X),k[W+z+8]=a.x,k[W+z+9]=a.y,k[W+z+10]=a.z,k[W+z+11]=G.itemSize===4?a.w:1)}}p={count:m,texture:E,size:new pt(_,T)},r.set(c,p),c.addEventListener("dispose",A)}let g=0;for(let y=0;y<u.length;y++)g+=u[y];const M=c.morphTargetsRelative?1:1-g;f.getUniforms().setValue(s,"morphTargetBaseInfluence",M),f.getUniforms().setValue(s,"morphTargetInfluences",u),f.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),f.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}else{const d=u===void 0?0:u.length;let m=n[c.id];if(m===void 0||m.length!==d){m=[];for(let x=0;x<d;x++)m[x]=[x,0];n[c.id]=m}for(let x=0;x<d;x++){const b=m[x];b[0]=x,b[1]=u[x]}m.sort(dp);for(let x=0;x<8;x++)x<d&&m[x][1]?(o[x][0]=m[x][0],o[x][1]=m[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(fp);const p=c.morphAttributes.position,g=c.morphAttributes.normal;let M=0;for(let x=0;x<8;x++){const b=o[x],S=b[0],C=b[1];S!==Number.MAX_SAFE_INTEGER&&C?(p&&c.getAttribute("morphTarget"+x)!==p[S]&&c.setAttribute("morphTarget"+x,p[S]),g&&c.getAttribute("morphNormal"+x)!==g[S]&&c.setAttribute("morphNormal"+x,g[S]),i[x]=C,M+=C):(p&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),g&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),i[x]=0)}const y=c.morphTargetsRelative?1:1-M;f.getUniforms().setValue(s,"morphTargetBaseInfluence",y),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function mp(s,t,e,n){let i=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,f=t.get(l,c);return i.get(f)!==h&&(t.update(f),i.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),e.update(l.instanceMatrix,34962),l.instanceColor!==null&&e.update(l.instanceColor,34962)),f}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const oc=new Me,ac=new So,lc=new eu,cc=new sc,Ha=[],Wa=[],Xa=new Float32Array(16),ja=new Float32Array(9),qa=new Float32Array(4);function Di(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ha[i];if(r===void 0&&(r=new Float32Array(i),Ha[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function he(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function sr(s,t){let e=Wa[t];e===void 0&&(e=new Int32Array(t),Wa[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function gp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2fv(this.addr,t),ue(e,t)}}function vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(he(e,t))return;s.uniform3fv(this.addr,t),ue(e,t)}}function _p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4fv(this.addr,t),ue(e,t)}}function Mp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;qa.set(n),s.uniformMatrix2fv(this.addr,!1,qa),ue(e,n)}}function yp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;ja.set(n),s.uniformMatrix3fv(this.addr,!1,ja),ue(e,n)}}function bp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;Xa.set(n),s.uniformMatrix4fv(this.addr,!1,Xa),ue(e,n)}}function Sp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2iv(this.addr,t),ue(e,t)}}function Tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;s.uniform3iv(this.addr,t),ue(e,t)}}function Ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4iv(this.addr,t),ue(e,t)}}function Ap(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Cp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2uiv(this.addr,t),ue(e,t)}}function Lp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;s.uniform3uiv(this.addr,t),ue(e,t)}}function Pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4uiv(this.addr,t),ue(e,t)}}function Rp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2D(t||oc,i)}function Dp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||lc,i)}function Ip(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||cc,i)}function zp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ac,i)}function kp(s){switch(s){case 5126:return gp;case 35664:return xp;case 35665:return vp;case 35666:return _p;case 35674:return Mp;case 35675:return yp;case 35676:return bp;case 5124:case 35670:return Sp;case 35667:case 35671:return wp;case 35668:case 35672:return Tp;case 35669:case 35673:return Ep;case 5125:return Ap;case 36294:return Cp;case 36295:return Lp;case 36296:return Pp;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return zp}}function Np(s,t){s.uniform1fv(this.addr,t)}function Op(s,t){const e=Di(t,this.size,2);s.uniform2fv(this.addr,e)}function Fp(s,t){const e=Di(t,this.size,3);s.uniform3fv(this.addr,e)}function Up(s,t){const e=Di(t,this.size,4);s.uniform4fv(this.addr,e)}function Bp(s,t){const e=Di(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Gp(s,t){const e=Di(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Vp(s,t){const e=Di(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Hp(s,t){s.uniform1iv(this.addr,t)}function Wp(s,t){s.uniform2iv(this.addr,t)}function Xp(s,t){s.uniform3iv(this.addr,t)}function jp(s,t){s.uniform4iv(this.addr,t)}function qp(s,t){s.uniform1uiv(this.addr,t)}function $p(s,t){s.uniform2uiv(this.addr,t)}function Zp(s,t){s.uniform3uiv(this.addr,t)}function Yp(s,t){s.uniform4uiv(this.addr,t)}function Jp(s,t,e){const n=this.cache,i=t.length,r=sr(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||oc,r[a])}function Kp(s,t,e){const n=this.cache,i=t.length,r=sr(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||lc,r[a])}function Qp(s,t,e){const n=this.cache,i=t.length,r=sr(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||cc,r[a])}function t0(s,t,e){const n=this.cache,i=t.length,r=sr(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ac,r[a])}function e0(s){switch(s){case 5126:return Np;case 35664:return Op;case 35665:return Fp;case 35666:return Up;case 35674:return Bp;case 35675:return Gp;case 35676:return Vp;case 5124:case 35670:return Hp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return jp;case 5125:return qp;case 36294:return $p;case 36295:return Zp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return Kp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return t0}}class n0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=kp(e.type)}}class i0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=e0(e.type)}}class s0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Fr=/(\w+)(\])?(\[|\.)?/g;function $a(s,t){s.seq.push(t),s.map[t.id]=t}function r0(s,t,e){const n=s.name,i=n.length;for(Fr.lastIndex=0;;){const r=Fr.exec(n),a=Fr.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){$a(e,h===void 0?new n0(o,s,t):new i0(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new s0(o),$a(e,f)),e=f}}}class $s{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);r0(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Za(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}let o0=0;function a0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function l0(s){switch(s){case an:return["Linear","( value )"];case Zt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function Ya(s,t,e){const n=s.getShaderParameter(t,35713),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+a0(s.getShaderSource(t),a)}else return i}function c0(s,t){const e=l0(t);return"vec4 "+s+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function h0(s,t){let e;switch(t){case fh:e="Linear";break;case dh:e="Reinhard";break;case ph:e="OptimizedCineon";break;case Hl:e="ACESFilmic";break;case mh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function u0(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ji).join(`
`)}function f0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d0(s,t){const e={},n=s.getProgramParameter(t,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===35674&&(o=2),r.type===35675&&(o=3),r.type===35676&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ji(s){return s!==""}function Ja(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ka(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ao(s){return s.replace(p0,m0)}function m0(s,t){const e=Ft[t];if(e===void 0)throw new Error("Can not resolve #include <"+t+">");return ao(e)}const g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qa(s){return s.replace(g0,x0)}function x0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function tl(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function v0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vo?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$i&&(t="SHADOWMAP_TYPE_VSM"),t}function _0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ai:case Ci:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ci:t="ENVMAP_MODE_REFRACTION";break}return t}function y0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vl:t="ENVMAP_BLENDING_MULTIPLY";break;case hh:t="ENVMAP_BLENDING_MIX";break;case uh:t="ENVMAP_BLENDING_ADD";break}return t}function b0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function S0(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=v0(e),h=_0(e),c=M0(e),f=y0(e),u=b0(e),d=e.isWebGL2?"":u0(e),m=f0(r),p=i.createProgram();let g,M,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=[m].filter(Ji).join(`
`),g.length>0&&(g+=`
`),M=[d,m].filter(Ji).join(`
`),M.length>0&&(M+=`
`)):(g=[tl(e),"#define SHADER_NAME "+e.shaderName,m,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.supportsVertexTextures?"#define VERTEX_TEXTURES":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.displacementMap&&e.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),M=[d,tl(e),"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==bn?h0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.encodings_pars_fragment,c0("linearToOutputTexel",e.outputEncoding),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ji).join(`
`)),a=ao(a),a=Ja(a,e),a=Ka(a,e),o=ao(o),o=Ja(o,e),o=Ka(o,e),a=Qa(a),o=Qa(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,M=["#define varying in",e.glslVersion===wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const x=y+g+a,b=y+M+o,S=Za(i,35633,x),C=Za(i,35632,b);if(i.attachShader(p,S),i.attachShader(p,C),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),s.debug.checkShaderErrors){const _=i.getProgramInfoLog(p).trim(),T=i.getShaderInfoLog(S).trim(),k=i.getShaderInfoLog(C).trim();let E=!0,P=!0;if(i.getProgramParameter(p,35714)===!1){E=!1;const A=Ya(i,S,"vertex"),R=Ya(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+_+`
`+A+`
`+R)}else _!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_):(T===""||k==="")&&(P=!1);P&&(this.diagnostics={runnable:E,programLog:_,vertexShader:{log:T,prefix:g},fragmentShader:{log:k,prefix:M}})}i.deleteShader(S),i.deleteShader(C);let L;this.getUniforms=function(){return L===void 0&&(L=new $s(i,p)),L};let v;return this.getAttributes=function(){return v===void 0&&(v=d0(i,p)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=e.shaderName,this.id=o0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}let w0=0;class T0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new E0(t),e.set(t,n)),n}}class E0{constructor(t){this.id=w0++,this.code=t,this.usedTimes=0}}function A0(s,t,e,n,i,r,a){const o=new To,l=new T0,h=[],c=i.isWebGL2,f=i.logarithmicDepthBuffer,u=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v,_,T,k,E){const P=k.fog,A=E.geometry,R=v.isMeshStandardMaterial?k.environment:null,w=(v.isMeshStandardMaterial?e:t).get(v.envMap||R),H=w&&w.mapping===tr?w.image.height:null,G=m[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const W=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,X=W!==void 0?W.length:0;let z=0;A.morphAttributes.position!==void 0&&(z=1),A.morphAttributes.normal!==void 0&&(z=2),A.morphAttributes.color!==void 0&&(z=3);let U,$,I,F;if(G){const at=rn[G];U=at.vertexShader,$=at.fragmentShader}else U=v.vertexShader,$=v.fragmentShader,l.update(v),I=l.getVertexShaderID(v),F=l.getFragmentShaderID(v);const j=s.getRenderTarget(),K=v.alphaTest>0,Q=v.clearcoat>0,Z=v.iridescence>0;return{isWebGL2:c,shaderID:G,shaderName:v.type,vertexShader:U,fragmentShader:$,defines:v.defines,customVertexShaderID:I,customFragmentShaderID:F,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,instancing:E.isInstancedMesh===!0,instancingColor:E.isInstancedMesh===!0&&E.instanceColor!==null,supportsVertexTextures:u,outputEncoding:j===null?s.outputEncoding:j.isXRRenderTarget===!0?j.texture.encoding:an,map:!!v.map,matcap:!!v.matcap,envMap:!!w,envMapMode:w&&w.mapping,envMapCubeUVHeight:H,lightMap:!!v.lightMap,aoMap:!!v.aoMap,emissiveMap:!!v.emissiveMap,bumpMap:!!v.bumpMap,normalMap:!!v.normalMap,objectSpaceNormalMap:v.normalMapType===Dh,tangentSpaceNormalMap:v.normalMapType===yo,decodeVideoTexture:!!v.map&&v.map.isVideoTexture===!0&&v.map.encoding===Zt,clearcoat:Q,clearcoatMap:Q&&!!v.clearcoatMap,clearcoatRoughnessMap:Q&&!!v.clearcoatRoughnessMap,clearcoatNormalMap:Q&&!!v.clearcoatNormalMap,iridescence:Z,iridescenceMap:Z&&!!v.iridescenceMap,iridescenceThicknessMap:Z&&!!v.iridescenceThicknessMap,displacementMap:!!v.displacementMap,roughnessMap:!!v.roughnessMap,metalnessMap:!!v.metalnessMap,specularMap:!!v.specularMap,specularIntensityMap:!!v.specularIntensityMap,specularColorMap:!!v.specularColorMap,opaque:v.transparent===!1&&v.blending===bi,alphaMap:!!v.alphaMap,alphaTest:K,gradientMap:!!v.gradientMap,sheen:v.sheen>0,sheenColorMap:!!v.sheenColorMap,sheenRoughnessMap:!!v.sheenRoughnessMap,transmission:v.transmission>0,transmissionMap:!!v.transmissionMap,thicknessMap:!!v.thicknessMap,combine:v.combine,vertexTangents:!!v.normalMap&&!!A.attributes.tangent,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,vertexUvs:!!v.map||!!v.bumpMap||!!v.normalMap||!!v.specularMap||!!v.alphaMap||!!v.emissiveMap||!!v.roughnessMap||!!v.metalnessMap||!!v.clearcoatMap||!!v.clearcoatRoughnessMap||!!v.clearcoatNormalMap||!!v.iridescenceMap||!!v.iridescenceThicknessMap||!!v.displacementMap||!!v.transmissionMap||!!v.thicknessMap||!!v.specularIntensityMap||!!v.specularColorMap||!!v.sheenColorMap||!!v.sheenRoughnessMap,uvsVertexOnly:!(v.map||v.bumpMap||v.normalMap||v.specularMap||v.alphaMap||v.emissiveMap||v.roughnessMap||v.metalnessMap||v.clearcoatNormalMap||v.iridescenceMap||v.iridescenceThicknessMap||v.transmission>0||v.transmissionMap||v.thicknessMap||v.specularIntensityMap||v.specularColorMap||v.sheen>0||v.sheenColorMap||v.sheenRoughnessMap)&&!!v.displacementMap,fog:!!P,useFog:v.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:!!v.flatShading,sizeAttenuation:v.sizeAttenuation,logarithmicDepthBuffer:f,skinning:E.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:z,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:v.toneMapped?s.toneMapping:bn,useLegacyLights:s.useLegacyLights,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mn,flipSided:v.side===Re,useDepthPacking:!!v.depthPacking,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:v.extensions&&v.extensions.derivatives,extensionFragDepth:v.extensions&&v.extensions.fragDepth,extensionDrawBuffers:v.extensions&&v.extensions.drawBuffers,extensionShaderTextureLOD:v.extensions&&v.extensions.shaderTextureLOD,rendererExtensionFragDepth:c||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||n.has("EXT_shader_texture_lod"),customProgramCacheKey:v.customProgramCacheKey()}}function g(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const T in v.defines)_.push(T),_.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(M(_,v),y(_,v),_.push(s.outputEncoding)),_.push(v.customProgramCacheKey),_.join()}function M(v,_){v.push(_.precision),v.push(_.outputEncoding),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.combine),v.push(_.vertexUvs),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function y(v,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.map&&o.enable(4),_.matcap&&o.enable(5),_.envMap&&o.enable(6),_.lightMap&&o.enable(7),_.aoMap&&o.enable(8),_.emissiveMap&&o.enable(9),_.bumpMap&&o.enable(10),_.normalMap&&o.enable(11),_.objectSpaceNormalMap&&o.enable(12),_.tangentSpaceNormalMap&&o.enable(13),_.clearcoat&&o.enable(14),_.clearcoatMap&&o.enable(15),_.clearcoatRoughnessMap&&o.enable(16),_.clearcoatNormalMap&&o.enable(17),_.iridescence&&o.enable(18),_.iridescenceMap&&o.enable(19),_.iridescenceThicknessMap&&o.enable(20),_.displacementMap&&o.enable(21),_.specularMap&&o.enable(22),_.roughnessMap&&o.enable(23),_.metalnessMap&&o.enable(24),_.gradientMap&&o.enable(25),_.alphaMap&&o.enable(26),_.alphaTest&&o.enable(27),_.vertexColors&&o.enable(28),_.vertexAlphas&&o.enable(29),_.vertexUvs&&o.enable(30),_.vertexTangents&&o.enable(31),_.uvsVertexOnly&&o.enable(32),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.specularIntensityMap&&o.enable(15),_.specularColorMap&&o.enable(16),_.transmission&&o.enable(17),_.transmissionMap&&o.enable(18),_.thicknessMap&&o.enable(19),_.sheen&&o.enable(20),_.sheenColorMap&&o.enable(21),_.sheenRoughnessMap&&o.enable(22),_.decodeVideoTexture&&o.enable(23),_.opaque&&o.enable(24),v.push(o.mask)}function x(v){const _=m[v.type];let T;if(_){const k=rn[_];T=Yi.clone(k.uniforms)}else T=v.uniforms;return T}function b(v,_){let T;for(let k=0,E=h.length;k<E;k++){const P=h[k];if(P.cacheKey===_){T=P,++T.usedTimes;break}}return T===void 0&&(T=new S0(s,_,v,r),h.push(T)),T}function S(v){if(--v.usedTimes===0){const _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function C(v){l.remove(v)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:L}}function C0(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function L0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function el(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function nl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,u,d,m,p,g){let M=s[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:p,group:g},s[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=d,M.groupOrder=m,M.renderOrder=f.renderOrder,M.z=p,M.group=g),t++,M}function o(f,u,d,m,p,g){const M=a(f,u,d,m,p,g);d.transmission>0?n.push(M):d.transparent===!0?i.push(M):e.push(M)}function l(f,u,d,m,p,g){const M=a(f,u,d,m,p,g);d.transmission>0?n.unshift(M):d.transparent===!0?i.unshift(M):e.unshift(M)}function h(f,u){e.length>1&&e.sort(f||L0),n.length>1&&n.sort(u||el),i.length>1&&i.sort(u||el)}function c(){for(let f=t,u=s.length;f<u;f++){const d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:c,sort:h}}function P0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new nl,s.set(n,[a])):i>=r.length?(a=new nl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function R0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Ht};break;case"SpotLight":e={position:new B,direction:new B,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function D0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let I0=0;function z0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function k0(s,t){const e=new R0,n=D0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,a=new Kt,o=new Kt;function l(c,f){let u=0,d=0,m=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,g=0,M=0,y=0,x=0,b=0,S=0,C=0,L=0,v=0;c.sort(z0);const _=f===!0?Math.PI:1;for(let k=0,E=c.length;k<E;k++){const P=c[k],A=P.color,R=P.intensity,w=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=A.r*R*_,d+=A.g*R*_,m+=A.b*R*_;else if(P.isLightProbe)for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],R);else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*_),P.castShadow){const W=P.shadow,X=n.get(P);X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=P.shadow.matrix,b++}i.directional[p]=G,p++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(A).multiplyScalar(R*_),G.distance=w,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[M]=G;const W=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,W.updateMatrices(P),P.castShadow&&v++),i.spotLightMatrix[M]=W.matrix,P.castShadow){const X=n.get(P);X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.spotShadow[M]=X,i.spotShadowMap[M]=H,C++}M++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(A).multiplyScalar(R),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=G,y++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*_),G.distance=P.distance,G.decay=P.decay,P.castShadow){const W=P.shadow,X=n.get(P);X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=G,g++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(R*_),G.groundColor.copy(P.groundColor).multiplyScalar(R*_),i.hemi[x]=G,x++}}y>0&&(t.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=m;const T=i.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==M||T.rectAreaLength!==y||T.hemiLength!==x||T.numDirectionalShadows!==b||T.numPointShadows!==S||T.numSpotShadows!==C||T.numSpotMaps!==L)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=y,i.point.length=g,i.hemi.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=C+L-v,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=v,T.directionalLength=p,T.pointLength=g,T.spotLength=M,T.rectAreaLength=y,T.hemiLength=x,T.numDirectionalShadows=b,T.numPointShadows=S,T.numSpotShadows=C,T.numSpotMaps=L,i.version=I0++)}function h(c,f){let u=0,d=0,m=0,p=0,g=0;const M=f.matrixWorldInverse;for(let y=0,x=c.length;y<x;y++){const b=c[y];if(b.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(M),u++}else if(b.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(M),S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(M),m++}else if(b.isRectAreaLight){const S=i.rectArea[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(M),o.identity(),a.copy(b.matrixWorld),a.premultiply(M),o.extractRotation(a),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(M),d++}else if(b.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(M),g++}}}return{setup:l,setupView:h,state:i}}function il(s,t){const e=new k0(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(f){n.push(f)}function o(f){i.push(f)}function l(f){e.setup(n,f)}function h(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function N0(s,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new il(s,t),e.set(r,[l])):a>=o.length?(l=new il(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class O0 extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class F0 extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new B,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const U0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B0=`uniform sampler2D shadow_pass;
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
}`;function G0(s,t,e){let n=new Eo;const i=new pt,r=new pt,a=new te,o=new O0({depthPacking:Rh}),l=new F0,h={},c=e.maxTextureSize,f={[wn]:Re,[Re]:wn,[Mn]:Mn},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:U0,fragmentShader:B0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new ye;m.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo,this.render=function(b,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const L=s.getRenderTarget(),v=s.getActiveCubeFace(),_=s.getActiveMipmapLevel(),T=s.state;T.setBlending(_e),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);for(let k=0,E=b.length;k<E;k++){const P=b[k],A=P.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);const R=A.getFrameExtents();if(i.multiply(R),r.copy(A.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/R.x),i.x=r.x*R.x,A.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/R.y),i.y=r.y*R.y,A.mapSize.y=r.y)),A.map===null){const H=this.type!==$i?{minFilter:ce,magFilter:ce}:{};A.map=new Xe(i.x,i.y,H),A.map.texture.name=P.name+".shadowMap",A.camera.updateProjectionMatrix()}s.setRenderTarget(A.map),s.clear();const w=A.getViewportCount();for(let H=0;H<w;H++){const G=A.getViewport(H);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),T.viewport(a),A.updateMatrices(P,H),n=A.getFrustum(),x(S,C,A.camera,P,this.type)}A.isPointLightShadow!==!0&&this.type===$i&&M(A,C),A.needsUpdate=!1}g.needsUpdate=!1,s.setRenderTarget(L,v,_)};function M(b,S){const C=t.update(p);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xe(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(S,null,C,u,p,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(S,null,C,d,p,null)}function y(b,S,C,L,v,_){let T=null;const k=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)T=k;else if(T=C.isPointLight===!0?l:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const E=T.uuid,P=S.uuid;let A=h[E];A===void 0&&(A={},h[E]=A);let R=A[P];R===void 0&&(R=T.clone(),A[P]=R),T=R}return T.visible=S.visible,T.wireframe=S.wireframe,_===$i?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:f[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0&&(T.referencePosition.setFromMatrixPosition(C.matrixWorld),T.nearDistance=L,T.farDistance=v),T}function x(b,S,C,L,v){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===$i)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const k=t.update(b),E=b.material;if(Array.isArray(E)){const P=k.groups;for(let A=0,R=P.length;A<R;A++){const w=P[A],H=E[w.materialIndex];if(H&&H.visible){const G=y(b,H,L,C.near,C.far,v);s.renderBufferDirect(C,null,k,G,b,w)}}}else if(E.visible){const P=y(b,E,L,C.near,C.far,v);s.renderBufferDirect(C,null,k,P,b,null)}}const T=b.children;for(let k=0,E=T.length;k<E;k++)x(T[k],S,C,L,v)}}function V0(s,t,e){const n=e.isWebGL2;function i(){let q=!1;const ot=new te;let mt=null;const Et=new te(0,0,0,0);return{setMask:function(Pt){mt!==Pt&&!q&&(s.colorMask(Pt,Pt,Pt,Pt),mt=Pt)},setLocked:function(Pt){q=Pt},setClear:function(Pt,Yt,fe,be,Qe){Qe===!0&&(Pt*=be,Yt*=be,fe*=be),ot.set(Pt,Yt,fe,be),Et.equals(ot)===!1&&(s.clearColor(Pt,Yt,fe,be),Et.copy(ot))},reset:function(){q=!1,mt=null,Et.set(-1,0,0,0)}}}function r(){let q=!1,ot=null,mt=null,Et=null;return{setTest:function(Pt){Pt?K(2929):Q(2929)},setMask:function(Pt){ot!==Pt&&!q&&(s.depthMask(Pt),ot=Pt)},setFunc:function(Pt){if(mt!==Pt){switch(Pt){case ih:s.depthFunc(512);break;case sh:s.depthFunc(519);break;case rh:s.depthFunc(513);break;case Qr:s.depthFunc(515);break;case oh:s.depthFunc(514);break;case ah:s.depthFunc(518);break;case lh:s.depthFunc(516);break;case ch:s.depthFunc(517);break;default:s.depthFunc(515)}mt=Pt}},setLocked:function(Pt){q=Pt},setClear:function(Pt){Et!==Pt&&(s.clearDepth(Pt),Et=Pt)},reset:function(){q=!1,ot=null,mt=null,Et=null}}}function a(){let q=!1,ot=null,mt=null,Et=null,Pt=null,Yt=null,fe=null,be=null,Qe=null;return{setTest:function(ie){q||(ie?K(2960):Q(2960))},setMask:function(ie){ot!==ie&&!q&&(s.stencilMask(ie),ot=ie)},setFunc:function(ie,Be,tn){(mt!==ie||Et!==Be||Pt!==tn)&&(s.stencilFunc(ie,Be,tn),mt=ie,Et=Be,Pt=tn)},setOp:function(ie,Be,tn){(Yt!==ie||fe!==Be||be!==tn)&&(s.stencilOp(ie,Be,tn),Yt=ie,fe=Be,be=tn)},setLocked:function(ie){q=ie},setClear:function(ie){Qe!==ie&&(s.clearStencil(ie),Qe=ie)},reset:function(){q=!1,ot=null,mt=null,Et=null,Pt=null,Yt=null,fe=null,be=null,Qe=null}}}const o=new i,l=new r,h=new a,c=new WeakMap,f=new WeakMap;let u={},d={},m=new WeakMap,p=[],g=null,M=!1,y=null,x=null,b=null,S=null,C=null,L=null,v=null,_=!1,T=null,k=null,E=null,P=null,A=null;const R=s.getParameter(35661);let w=!1,H=0;const G=s.getParameter(7938);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),w=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),w=H>=2);let W=null,X={};const z=s.getParameter(3088),U=s.getParameter(2978),$=new te().fromArray(z),I=new te().fromArray(U);function F(q,ot,mt){const Et=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(q,Pt),s.texParameteri(q,10241,9728),s.texParameteri(q,10240,9728);for(let Yt=0;Yt<mt;Yt++)s.texImage2D(ot+Yt,0,6408,1,1,0,6408,5121,Et);return Pt}const j={};j[3553]=F(3553,3553,1),j[34067]=F(34067,34069,6),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),K(2929),l.setFunc(Qr),lt(!1),Mt(qo),K(2884),ht(_e);function K(q){u[q]!==!0&&(s.enable(q),u[q]=!0)}function Q(q){u[q]!==!1&&(s.disable(q),u[q]=!1)}function Z(q,ot){return d[q]!==ot?(s.bindFramebuffer(q,ot),d[q]=ot,n&&(q===36009&&(d[36160]=ot),q===36160&&(d[36009]=ot)),!0):!1}function Y(q,ot){let mt=p,Et=!1;if(q)if(mt=m.get(ot),mt===void 0&&(mt=[],m.set(ot,mt)),q.isWebGLMultipleRenderTargets){const Pt=q.texture;if(mt.length!==Pt.length||mt[0]!==36064){for(let Yt=0,fe=Pt.length;Yt<fe;Yt++)mt[Yt]=36064+Yt;mt.length=Pt.length,Et=!0}}else mt[0]!==36064&&(mt[0]=36064,Et=!0);else mt[0]!==1029&&(mt[0]=1029,Et=!0);Et&&(e.isWebGL2?s.drawBuffers(mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(mt))}function at(q){return g!==q?(s.useProgram(q),g=q,!0):!1}const J={[vn]:32774,[Zc]:32778,[Yc]:32779};if(n)J[Jo]=32775,J[Ko]=32776;else{const q=t.get("EXT_blend_minmax");q!==null&&(J[Jo]=q.MIN_EXT,J[Ko]=q.MAX_EXT)}const st={[Zs]:0,[Jc]:1,[Kc]:768,[Ul]:770,[nh]:776,[Mo]:774,[Gl]:772,[Qc]:769,[Bl]:771,[eh]:775,[th]:773};function ht(q,ot,mt,Et,Pt,Yt,fe,be){if(q===_e){M===!0&&(Q(3042),M=!1);return}if(M===!1&&(K(3042),M=!0),q!==_o){if(q!==y||be!==_){if((x!==vn||C!==vn)&&(s.blendEquation(32774),x=vn,C=vn),be)switch(q){case bi:s.blendFuncSeparate(1,771,1,771);break;case $o:s.blendFunc(1,1);break;case Zo:s.blendFuncSeparate(0,769,0,1);break;case Yo:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case bi:s.blendFuncSeparate(770,771,1,771);break;case $o:s.blendFunc(770,1);break;case Zo:s.blendFuncSeparate(0,769,0,1);break;case Yo:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}b=null,S=null,L=null,v=null,y=q,_=be}return}Pt=Pt||ot,Yt=Yt||mt,fe=fe||Et,(ot!==x||Pt!==C)&&(s.blendEquationSeparate(J[ot],J[Pt]),x=ot,C=Pt),(mt!==b||Et!==S||Yt!==L||fe!==v)&&(s.blendFuncSeparate(st[mt],st[Et],st[Yt],st[fe]),b=mt,S=Et,L=Yt,v=fe),y=q,_=!1}function dt(q,ot){q.side===Mn?Q(2884):K(2884);let mt=q.side===Re;ot&&(mt=!mt),lt(mt),q.blending===bi&&q.transparent===!1?ht(_e):ht(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),o.setMask(q.colorWrite);const Et=q.stencilWrite;h.setTest(Et),Et&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ft(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?K(32926):Q(32926)}function lt(q){T!==q&&(q?s.frontFace(2304):s.frontFace(2305),T=q)}function Mt(q){q!==jc?(K(2884),q!==k&&(q===qo?s.cullFace(1029):q===qc?s.cullFace(1028):s.cullFace(1032))):Q(2884),k=q}function rt(q){q!==E&&(w&&s.lineWidth(q),E=q)}function ft(q,ot,mt){q?(K(32823),(P!==ot||A!==mt)&&(s.polygonOffset(ot,mt),P=ot,A=mt)):Q(32823)}function Tt(q){q?K(3089):Q(3089)}function Ct(q){q===void 0&&(q=33984+R-1),W!==q&&(s.activeTexture(q),W=q)}function N(q,ot,mt){mt===void 0&&(W===null?mt=33984+R-1:mt=W);let Et=X[mt];Et===void 0&&(Et={type:void 0,texture:void 0},X[mt]=Et),(Et.type!==q||Et.texture!==ot)&&(W!==mt&&(s.activeTexture(mt),W=mt),s.bindTexture(q,ot||j[q]),Et.type=q,Et.texture=ot)}function D(){const q=X[W];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xt(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function V(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function tt(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function yt(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(q){$.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),$.copy(q))}function Rt(q){I.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),I.copy(q))}function Bt(q,ot){let mt=f.get(ot);mt===void 0&&(mt=new WeakMap,f.set(ot,mt));let Et=mt.get(q);Et===void 0&&(Et=s.getUniformBlockIndex(ot,q.name),mt.set(q,Et))}function Ot(q,ot){const Et=f.get(ot).get(q);c.get(ot)!==Et&&(s.uniformBlockBinding(ot,Et,q.__bindingPointIndex),c.set(ot,Et))}function Wt(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},W=null,X={},d={},m=new WeakMap,p=[],g=null,M=!1,y=null,x=null,b=null,S=null,C=null,L=null,v=null,_=!1,T=null,k=null,E=null,P=null,A=null,$.set(0,0,s.canvas.width,s.canvas.height),I.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:K,disable:Q,bindFramebuffer:Z,drawBuffers:Y,useProgram:at,setBlending:ht,setMaterial:dt,setFlipSided:lt,setCullFace:Mt,setLineWidth:rt,setPolygonOffset:ft,setScissorTest:Tt,activeTexture:Ct,bindTexture:N,unbindTexture:D,compressedTexImage2D:it,compressedTexImage3D:gt,texImage2D:yt,texImage3D:Lt,updateUBOMapping:Bt,uniformBlockBinding:Ot,texStorage2D:tt,texStorage3D:wt,texSubImage2D:xt,texSubImage3D:_t,compressedTexSubImage2D:At,compressedTexSubImage3D:V,scissor:Dt,viewport:Rt,reset:Wt}}function H0(s,t,e,n,i,r,a){const o=i.isWebGL2,l=i.maxTextures,h=i.maxCubemapSize,c=i.maxTextureSize,f=i.maxSamples,u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap;let p;const g=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,D){return M?new OffscreenCanvas(N,D):us("canvas")}function x(N,D,it,gt){let xt=1;if((N.width>gt||N.height>gt)&&(xt=gt/Math.max(N.width,N.height)),xt<1||D===!0)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){const _t=D?Zl:Math.floor,At=_t(xt*N.width),V=_t(xt*N.height);p===void 0&&(p=y(At,V));const tt=it?y(At,V):p;return tt.width=At,tt.height=V,tt.getContext("2d").drawImage(N,0,0,At,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+At+"x"+V+")."),tt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N;return N}function b(N){return so(N.width)&&so(N.height)}function S(N){return o?!1:N.wrapS!==Ye||N.wrapT!==Ye||N.minFilter!==ce&&N.minFilter!==He}function C(N,D){return N.generateMipmaps&&D&&N.minFilter!==ce&&N.minFilter!==He}function L(N){s.generateMipmap(N)}function v(N,D,it,gt,xt=!1){if(o===!1)return D;if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t=D;return D===6403&&(it===5126&&(_t=33326),it===5131&&(_t=33325),it===5121&&(_t=33321)),D===33319&&(it===5126&&(_t=33328),it===5131&&(_t=33327),it===5121&&(_t=33323)),D===6408&&(it===5126&&(_t=34836),it===5131&&(_t=34842),it===5121&&(_t=gt===Zt&&xt===!1?35907:32856),it===32819&&(_t=32854),it===32820&&(_t=32855)),(_t===33325||_t===33326||_t===33327||_t===33328||_t===34842||_t===34836)&&t.get("EXT_color_buffer_float"),_t}function _(N,D,it){return C(N,it)===!0||N.isFramebufferTexture&&N.minFilter!==ce&&N.minFilter!==He?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function T(N){return N===ce||N===Qo||N===hr?9728:9729}function k(N){const D=N.target;D.removeEventListener("dispose",k),P(D),D.isVideoTexture&&m.delete(D)}function E(N){const D=N.target;D.removeEventListener("dispose",E),R(D)}function P(N){const D=n.get(N);if(D.__webglInit===void 0)return;const it=N.source,gt=g.get(it);if(gt){const xt=gt[D.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&A(N),Object.keys(gt).length===0&&g.delete(it)}n.remove(N)}function A(N){const D=n.get(N);s.deleteTexture(D.__webglTexture);const it=N.source,gt=g.get(it);delete gt[D.__cacheKey],a.memory.textures--}function R(N){const D=N.texture,it=n.get(N),gt=n.get(D);if(gt.__webglTexture!==void 0&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++)s.deleteFramebuffer(it.__webglFramebuffer[xt]),it.__webglDepthbuffer&&s.deleteRenderbuffer(it.__webglDepthbuffer[xt]);else{if(s.deleteFramebuffer(it.__webglFramebuffer),it.__webglDepthbuffer&&s.deleteRenderbuffer(it.__webglDepthbuffer),it.__webglMultisampledFramebuffer&&s.deleteFramebuffer(it.__webglMultisampledFramebuffer),it.__webglColorRenderbuffer)for(let xt=0;xt<it.__webglColorRenderbuffer.length;xt++)it.__webglColorRenderbuffer[xt]&&s.deleteRenderbuffer(it.__webglColorRenderbuffer[xt]);it.__webglDepthRenderbuffer&&s.deleteRenderbuffer(it.__webglDepthRenderbuffer)}if(N.isWebGLMultipleRenderTargets)for(let xt=0,_t=D.length;xt<_t;xt++){const At=n.get(D[xt]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(D[xt])}n.remove(D),n.remove(N)}let w=0;function H(){w=0}function G(){const N=w;return N>=l&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l),w+=1,N}function W(N){const D=[];return D.push(N.wrapS),D.push(N.wrapT),D.push(N.wrapR||0),D.push(N.magFilter),D.push(N.minFilter),D.push(N.anisotropy),D.push(N.internalFormat),D.push(N.format),D.push(N.type),D.push(N.generateMipmaps),D.push(N.premultiplyAlpha),D.push(N.flipY),D.push(N.unpackAlignment),D.push(N.encoding),D.join()}function X(N,D){const it=n.get(N);if(N.isVideoTexture&&Tt(N),N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){const gt=N.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(it,N,D);return}}e.bindTexture(3553,it.__webglTexture,33984+D)}function z(N,D){const it=n.get(N);if(N.version>0&&it.__version!==N.version){Q(it,N,D);return}e.bindTexture(35866,it.__webglTexture,33984+D)}function U(N,D){const it=n.get(N);if(N.version>0&&it.__version!==N.version){Q(it,N,D);return}e.bindTexture(32879,it.__webglTexture,33984+D)}function $(N,D){const it=n.get(N);if(N.version>0&&it.__version!==N.version){Z(it,N,D);return}e.bindTexture(34067,it.__webglTexture,33984+D)}const I={[In]:10497,[Ye]:33071,[no]:33648},F={[ce]:9728,[Qo]:9984,[hr]:9986,[He]:9729,[gh]:9985,[ls]:9987};function j(N,D,it){if(it?(s.texParameteri(N,10242,I[D.wrapS]),s.texParameteri(N,10243,I[D.wrapT]),(N===32879||N===35866)&&s.texParameteri(N,32882,I[D.wrapR]),s.texParameteri(N,10240,F[D.magFilter]),s.texParameteri(N,10241,F[D.minFilter])):(s.texParameteri(N,10242,33071),s.texParameteri(N,10243,33071),(N===32879||N===35866)&&s.texParameteri(N,32882,33071),(D.wrapS!==Ye||D.wrapT!==Ye)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(N,10240,T(D.magFilter)),s.texParameteri(N,10241,T(D.minFilter)),D.minFilter!==ce&&D.minFilter!==He&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),t.has("EXT_texture_filter_anisotropic")===!0){const gt=t.get("EXT_texture_filter_anisotropic");if(D.magFilter===ce||D.minFilter!==hr&&D.minFilter!==ls||D.type===Pn&&t.has("OES_texture_float_linear")===!1||o===!1&&D.type===cs&&t.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(s.texParameterf(N,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function K(N,D){let it=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",k));const gt=D.source;let xt=g.get(gt);xt===void 0&&(xt={},g.set(gt,xt));const _t=W(D);if(_t!==N.__cacheKey){xt[_t]===void 0&&(xt[_t]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,it=!0),xt[_t].usedTimes++;const At=xt[N.__cacheKey];At!==void 0&&(xt[N.__cacheKey].usedTimes--,At.usedTimes===0&&A(D)),N.__cacheKey=_t,N.__webglTexture=xt[_t].texture}return it}function Q(N,D,it){let gt=3553;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(gt=35866),D.isData3DTexture&&(gt=32879);const xt=K(N,D),_t=D.source;e.bindTexture(gt,N.__webglTexture,33984+it);const At=n.get(_t);if(_t.version!==At.__version||xt===!0){e.activeTexture(33984+it),s.pixelStorei(37440,D.flipY),s.pixelStorei(37441,D.premultiplyAlpha),s.pixelStorei(3317,D.unpackAlignment),s.pixelStorei(37443,0);const V=S(D)&&b(D.image)===!1;let tt=x(D.image,V,!1,c);tt=Ct(D,tt);const wt=b(tt)||o,yt=r.convert(D.format,D.encoding);let Lt=r.convert(D.type),Dt=v(D.internalFormat,yt,Lt,D.encoding,D.isVideoTexture);j(gt,D,wt);let Rt;const Bt=D.mipmaps,Ot=o&&D.isVideoTexture!==!0,Wt=At.__version===void 0||xt===!0,q=_(D,tt,wt);if(D.isDepthTexture)Dt=6402,o?D.type===Pn?Dt=36012:D.type===jn?Dt=33190:D.type===qn?Dt=35056:Dt=33189:D.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===$n&&Dt===6402&&D.type!==Xl&&D.type!==jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=jn,Lt=r.convert(D.type)),D.format===Jn&&Dt===6402&&(Dt=34041,D.type!==qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=qn,Lt=r.convert(D.type))),Wt&&(Ot?e.texStorage2D(3553,1,Dt,tt.width,tt.height):e.texImage2D(3553,0,Dt,tt.width,tt.height,0,yt,Lt,null));else if(D.isDataTexture)if(Bt.length>0&&wt){Ot&&Wt&&e.texStorage2D(3553,q,Dt,Bt[0].width,Bt[0].height);for(let ot=0,mt=Bt.length;ot<mt;ot++)Rt=Bt[ot],Ot?e.texSubImage2D(3553,ot,0,0,Rt.width,Rt.height,yt,Lt,Rt.data):e.texImage2D(3553,ot,Dt,Rt.width,Rt.height,0,yt,Lt,Rt.data);D.generateMipmaps=!1}else Ot?(Wt&&e.texStorage2D(3553,q,Dt,tt.width,tt.height),e.texSubImage2D(3553,0,0,0,tt.width,tt.height,yt,Lt,tt.data)):e.texImage2D(3553,0,Dt,tt.width,tt.height,0,yt,Lt,tt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Ot&&Wt&&e.texStorage3D(35866,q,Dt,Bt[0].width,Bt[0].height,tt.depth);for(let ot=0,mt=Bt.length;ot<mt;ot++)Rt=Bt[ot],D.format!==Je?yt!==null?Ot?e.compressedTexSubImage3D(35866,ot,0,0,0,Rt.width,Rt.height,tt.depth,yt,Rt.data,0,0):e.compressedTexImage3D(35866,ot,Dt,Rt.width,Rt.height,tt.depth,0,Rt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?e.texSubImage3D(35866,ot,0,0,0,Rt.width,Rt.height,tt.depth,yt,Lt,Rt.data):e.texImage3D(35866,ot,Dt,Rt.width,Rt.height,tt.depth,0,yt,Lt,Rt.data)}else{Ot&&Wt&&e.texStorage2D(3553,q,Dt,Bt[0].width,Bt[0].height);for(let ot=0,mt=Bt.length;ot<mt;ot++)Rt=Bt[ot],D.format!==Je?yt!==null?Ot?e.compressedTexSubImage2D(3553,ot,0,0,Rt.width,Rt.height,yt,Rt.data):e.compressedTexImage2D(3553,ot,Dt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?e.texSubImage2D(3553,ot,0,0,Rt.width,Rt.height,yt,Lt,Rt.data):e.texImage2D(3553,ot,Dt,Rt.width,Rt.height,0,yt,Lt,Rt.data)}else if(D.isDataArrayTexture)Ot?(Wt&&e.texStorage3D(35866,q,Dt,tt.width,tt.height,tt.depth),e.texSubImage3D(35866,0,0,0,0,tt.width,tt.height,tt.depth,yt,Lt,tt.data)):e.texImage3D(35866,0,Dt,tt.width,tt.height,tt.depth,0,yt,Lt,tt.data);else if(D.isData3DTexture)Ot?(Wt&&e.texStorage3D(32879,q,Dt,tt.width,tt.height,tt.depth),e.texSubImage3D(32879,0,0,0,0,tt.width,tt.height,tt.depth,yt,Lt,tt.data)):e.texImage3D(32879,0,Dt,tt.width,tt.height,tt.depth,0,yt,Lt,tt.data);else if(D.isFramebufferTexture){if(Wt)if(Ot)e.texStorage2D(3553,q,Dt,tt.width,tt.height);else{let ot=tt.width,mt=tt.height;for(let Et=0;Et<q;Et++)e.texImage2D(3553,Et,Dt,ot,mt,0,yt,Lt,null),ot>>=1,mt>>=1}}else if(Bt.length>0&&wt){Ot&&Wt&&e.texStorage2D(3553,q,Dt,Bt[0].width,Bt[0].height);for(let ot=0,mt=Bt.length;ot<mt;ot++)Rt=Bt[ot],Ot?e.texSubImage2D(3553,ot,0,0,yt,Lt,Rt):e.texImage2D(3553,ot,Dt,yt,Lt,Rt);D.generateMipmaps=!1}else Ot?(Wt&&e.texStorage2D(3553,q,Dt,tt.width,tt.height),e.texSubImage2D(3553,0,0,0,yt,Lt,tt)):e.texImage2D(3553,0,Dt,yt,Lt,tt);C(D,wt)&&L(gt),At.__version=_t.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function Z(N,D,it){if(D.image.length!==6)return;const gt=K(N,D),xt=D.source;e.bindTexture(34067,N.__webglTexture,33984+it);const _t=n.get(xt);if(xt.version!==_t.__version||gt===!0){e.activeTexture(33984+it),s.pixelStorei(37440,D.flipY),s.pixelStorei(37441,D.premultiplyAlpha),s.pixelStorei(3317,D.unpackAlignment),s.pixelStorei(37443,0);const At=D.isCompressedTexture||D.image[0].isCompressedTexture,V=D.image[0]&&D.image[0].isDataTexture,tt=[];for(let ot=0;ot<6;ot++)!At&&!V?tt[ot]=x(D.image[ot],!1,!0,h):tt[ot]=V?D.image[ot].image:D.image[ot],tt[ot]=Ct(D,tt[ot]);const wt=tt[0],yt=b(wt)||o,Lt=r.convert(D.format,D.encoding),Dt=r.convert(D.type),Rt=v(D.internalFormat,Lt,Dt,D.encoding),Bt=o&&D.isVideoTexture!==!0,Ot=_t.__version===void 0||gt===!0;let Wt=_(D,wt,yt);j(34067,D,yt);let q;if(At){Bt&&Ot&&e.texStorage2D(34067,Wt,Rt,wt.width,wt.height);for(let ot=0;ot<6;ot++){q=tt[ot].mipmaps;for(let mt=0;mt<q.length;mt++){const Et=q[mt];D.format!==Je?Lt!==null?Bt?e.compressedTexSubImage2D(34069+ot,mt,0,0,Et.width,Et.height,Lt,Et.data):e.compressedTexImage2D(34069+ot,mt,Rt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?e.texSubImage2D(34069+ot,mt,0,0,Et.width,Et.height,Lt,Dt,Et.data):e.texImage2D(34069+ot,mt,Rt,Et.width,Et.height,0,Lt,Dt,Et.data)}}}else{q=D.mipmaps,Bt&&Ot&&(q.length>0&&Wt++,e.texStorage2D(34067,Wt,Rt,tt[0].width,tt[0].height));for(let ot=0;ot<6;ot++)if(V){Bt?e.texSubImage2D(34069+ot,0,0,0,tt[ot].width,tt[ot].height,Lt,Dt,tt[ot].data):e.texImage2D(34069+ot,0,Rt,tt[ot].width,tt[ot].height,0,Lt,Dt,tt[ot].data);for(let mt=0;mt<q.length;mt++){const Pt=q[mt].image[ot].image;Bt?e.texSubImage2D(34069+ot,mt+1,0,0,Pt.width,Pt.height,Lt,Dt,Pt.data):e.texImage2D(34069+ot,mt+1,Rt,Pt.width,Pt.height,0,Lt,Dt,Pt.data)}}else{Bt?e.texSubImage2D(34069+ot,0,0,0,Lt,Dt,tt[ot]):e.texImage2D(34069+ot,0,Rt,Lt,Dt,tt[ot]);for(let mt=0;mt<q.length;mt++){const Et=q[mt];Bt?e.texSubImage2D(34069+ot,mt+1,0,0,Lt,Dt,Et.image[ot]):e.texImage2D(34069+ot,mt+1,Rt,Lt,Dt,Et.image[ot])}}}C(D,yt)&&L(34067),_t.__version=xt.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function Y(N,D,it,gt,xt){const _t=r.convert(it.format,it.encoding),At=r.convert(it.type),V=v(it.internalFormat,_t,At,it.encoding);n.get(D).__hasExternalTextures||(xt===32879||xt===35866?e.texImage3D(xt,0,V,D.width,D.height,D.depth,0,_t,At,null):e.texImage2D(xt,0,V,D.width,D.height,0,_t,At,null)),e.bindFramebuffer(36160,N),ft(D)?u.framebufferTexture2DMultisampleEXT(36160,gt,xt,n.get(it).__webglTexture,0,rt(D)):(xt===3553||xt>=34069&&xt<=34074)&&s.framebufferTexture2D(36160,gt,xt,n.get(it).__webglTexture,0),e.bindFramebuffer(36160,null)}function at(N,D,it){if(s.bindRenderbuffer(36161,N),D.depthBuffer&&!D.stencilBuffer){let gt=33189;if(it||ft(D)){const xt=D.depthTexture;xt&&xt.isDepthTexture&&(xt.type===Pn?gt=36012:xt.type===jn&&(gt=33190));const _t=rt(D);ft(D)?u.renderbufferStorageMultisampleEXT(36161,_t,gt,D.width,D.height):s.renderbufferStorageMultisample(36161,_t,gt,D.width,D.height)}else s.renderbufferStorage(36161,gt,D.width,D.height);s.framebufferRenderbuffer(36160,36096,36161,N)}else if(D.depthBuffer&&D.stencilBuffer){const gt=rt(D);it&&ft(D)===!1?s.renderbufferStorageMultisample(36161,gt,35056,D.width,D.height):ft(D)?u.renderbufferStorageMultisampleEXT(36161,gt,35056,D.width,D.height):s.renderbufferStorage(36161,34041,D.width,D.height),s.framebufferRenderbuffer(36160,33306,36161,N)}else{const gt=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let xt=0;xt<gt.length;xt++){const _t=gt[xt],At=r.convert(_t.format,_t.encoding),V=r.convert(_t.type),tt=v(_t.internalFormat,At,V,_t.encoding),wt=rt(D);it&&ft(D)===!1?s.renderbufferStorageMultisample(36161,wt,tt,D.width,D.height):ft(D)?u.renderbufferStorageMultisampleEXT(36161,wt,tt,D.width,D.height):s.renderbufferStorage(36161,tt,D.width,D.height)}}s.bindRenderbuffer(36161,null)}function J(N,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,N),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),X(D.depthTexture,0);const gt=n.get(D.depthTexture).__webglTexture,xt=rt(D);if(D.depthTexture.format===$n)ft(D)?u.framebufferTexture2DMultisampleEXT(36160,36096,3553,gt,0,xt):s.framebufferTexture2D(36160,36096,3553,gt,0);else if(D.depthTexture.format===Jn)ft(D)?u.framebufferTexture2DMultisampleEXT(36160,33306,3553,gt,0,xt):s.framebufferTexture2D(36160,33306,3553,gt,0);else throw new Error("Unknown depthTexture format")}function st(N){const D=n.get(N),it=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!D.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");J(D.__webglFramebuffer,N)}else if(it){D.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)e.bindFramebuffer(36160,D.__webglFramebuffer[gt]),D.__webglDepthbuffer[gt]=s.createRenderbuffer(),at(D.__webglDepthbuffer[gt],N,!1)}else e.bindFramebuffer(36160,D.__webglFramebuffer),D.__webglDepthbuffer=s.createRenderbuffer(),at(D.__webglDepthbuffer,N,!1);e.bindFramebuffer(36160,null)}function ht(N,D,it){const gt=n.get(N);D!==void 0&&Y(gt.__webglFramebuffer,N,N.texture,36064,3553),it!==void 0&&st(N)}function dt(N){const D=N.texture,it=n.get(N),gt=n.get(D);N.addEventListener("dispose",E),N.isWebGLMultipleRenderTargets!==!0&&(gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture()),gt.__version=D.version,a.memory.textures++);const xt=N.isWebGLCubeRenderTarget===!0,_t=N.isWebGLMultipleRenderTargets===!0,At=b(N)||o;if(xt){it.__webglFramebuffer=[];for(let V=0;V<6;V++)it.__webglFramebuffer[V]=s.createFramebuffer()}else{if(it.__webglFramebuffer=s.createFramebuffer(),_t)if(i.drawBuffers){const V=N.texture;for(let tt=0,wt=V.length;tt<wt;tt++){const yt=n.get(V[tt]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&N.samples>0&&ft(N)===!1){const V=_t?D:[D];it.__webglMultisampledFramebuffer=s.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(36160,it.__webglMultisampledFramebuffer);for(let tt=0;tt<V.length;tt++){const wt=V[tt];it.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(36161,it.__webglColorRenderbuffer[tt]);const yt=r.convert(wt.format,wt.encoding),Lt=r.convert(wt.type),Dt=v(wt.internalFormat,yt,Lt,wt.encoding,N.isXRRenderTarget===!0),Rt=rt(N);s.renderbufferStorageMultisample(36161,Rt,Dt,N.width,N.height),s.framebufferRenderbuffer(36160,36064+tt,36161,it.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(36161,null),N.depthBuffer&&(it.__webglDepthRenderbuffer=s.createRenderbuffer(),at(it.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(36160,null)}}if(xt){e.bindTexture(34067,gt.__webglTexture),j(34067,D,At);for(let V=0;V<6;V++)Y(it.__webglFramebuffer[V],N,D,36064,34069+V);C(D,At)&&L(34067),e.unbindTexture()}else if(_t){const V=N.texture;for(let tt=0,wt=V.length;tt<wt;tt++){const yt=V[tt],Lt=n.get(yt);e.bindTexture(3553,Lt.__webglTexture),j(3553,yt,At),Y(it.__webglFramebuffer,N,yt,36064+tt,3553),C(yt,At)&&L(3553)}e.unbindTexture()}else{let V=3553;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(o?V=N.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(V,gt.__webglTexture),j(V,D,At),Y(it.__webglFramebuffer,N,D,36064,V),C(D,At)&&L(V),e.unbindTexture()}N.depthBuffer&&st(N)}function lt(N){const D=b(N)||o,it=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let gt=0,xt=it.length;gt<xt;gt++){const _t=it[gt];if(C(_t,D)){const At=N.isWebGLCubeRenderTarget?34067:3553,V=n.get(_t).__webglTexture;e.bindTexture(At,V),L(At),e.unbindTexture()}}}function Mt(N){if(o&&N.samples>0&&ft(N)===!1){const D=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],it=N.width,gt=N.height;let xt=16384;const _t=[],At=N.stencilBuffer?33306:36096,V=n.get(N),tt=N.isWebGLMultipleRenderTargets===!0;if(tt)for(let wt=0;wt<D.length;wt++)e.bindFramebuffer(36160,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+wt,36161,null),e.bindFramebuffer(36160,V.__webglFramebuffer),s.framebufferTexture2D(36009,36064+wt,3553,null,0);e.bindFramebuffer(36008,V.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,V.__webglFramebuffer);for(let wt=0;wt<D.length;wt++){_t.push(36064+wt),N.depthBuffer&&_t.push(At);const yt=V.__ignoreDepthValues!==void 0?V.__ignoreDepthValues:!1;if(yt===!1&&(N.depthBuffer&&(xt|=256),N.stencilBuffer&&(xt|=1024)),tt&&s.framebufferRenderbuffer(36008,36064,36161,V.__webglColorRenderbuffer[wt]),yt===!0&&(s.invalidateFramebuffer(36008,[At]),s.invalidateFramebuffer(36009,[At])),tt){const Lt=n.get(D[wt]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,Lt,0)}s.blitFramebuffer(0,0,it,gt,0,0,it,gt,xt,9728),d&&s.invalidateFramebuffer(36008,_t)}if(e.bindFramebuffer(36008,null),e.bindFramebuffer(36009,null),tt)for(let wt=0;wt<D.length;wt++){e.bindFramebuffer(36160,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+wt,36161,V.__webglColorRenderbuffer[wt]);const yt=n.get(D[wt]).__webglTexture;e.bindFramebuffer(36160,V.__webglFramebuffer),s.framebufferTexture2D(36009,36064+wt,3553,yt,0)}e.bindFramebuffer(36009,V.__webglMultisampledFramebuffer)}}function rt(N){return Math.min(f,N.samples)}function ft(N){const D=n.get(N);return o&&N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Tt(N){const D=a.render.frame;m.get(N)!==D&&(m.set(N,D),N.update())}function Ct(N,D){const it=N.encoding,gt=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===io||it!==an&&(it===Zt?o===!1?t.has("EXT_sRGB")===!0&&gt===Je?(N.format=io,N.minFilter=He,N.generateMipmaps=!1):D=Jl.sRGBToLinear(D):(gt!==Je||xt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",it)),D}this.allocateTextureUnit=G,this.resetTextureUnits=H,this.setTexture2D=X,this.setTexture2DArray=z,this.setTexture3D=U,this.setTextureCube=$,this.rebindTextures=ht,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=ft}function W0(s,t,e){const n=e.isWebGL2;function i(r,a=null){let o;if(r===Yn)return 5121;if(r===Mh)return 32819;if(r===yh)return 32820;if(r===xh)return 5120;if(r===vh)return 5122;if(r===Xl)return 5123;if(r===_h)return 5124;if(r===jn)return 5125;if(r===Pn)return 5126;if(r===cs)return n?5131:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===bh)return 6406;if(r===Je)return 6408;if(r===jl)return 6409;if(r===Sh)return 6410;if(r===$n)return 6402;if(r===Jn)return 34041;if(r===io)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ql)return 6403;if(r===wh)return 36244;if(r===Th)return 33319;if(r===Eh)return 33320;if(r===Ah)return 36249;if(r===ur||r===fr||r===dr||r===pr)if(a===Zt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ur)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===fr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ur)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===dr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===pr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ta||r===ea||r===na||r===ia)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ta)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ea)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===na)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ia)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ch)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===sa||r===ra)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===sa)return a===Zt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ra)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===oa||r===aa||r===la||r===ca||r===ha||r===ua||r===fa||r===da||r===pa||r===ma||r===ga||r===xa||r===va||r===_a)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===oa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===aa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===la)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ca)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ha)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ua)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===da)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ma)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ga)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===va)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_a)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===mr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===mr)return a===Zt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(r===Lh||r===Ma||r===ya||r===ba)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===mr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Ma)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ya)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ba)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qn?n?34042:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class X0 extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ze extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j0={type:"move"};class Ur{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const p of t.hand.values()){const g=e.getJointPose(p,n),M=this._getHandJoint(h,p);g!==null&&(M.matrix.fromArray(g.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.jointRadius=g.radius),M.visible=g!==null}const c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class hc extends Me{constructor(t,e,n,i,r,a,o,l,h,c){if(c=c!==void 0?c:$n,c!==$n&&c!==Jn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===$n&&(n=jn),n===void 0&&c===Jn&&(n=qn),super(null,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ce,this.minFilter=l!==void 0?l:ce,this.flipY=!1,this.generateMipmaps=!1}}class q0 extends ti{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,m=null;const p=e.getContextAttributes();let g=null,M=null;const y=[],x=[],b=new Set,S=new Map,C=new Fe;C.layers.enable(1),C.viewport=new te;const L=new Fe;L.layers.enable(2),L.viewport=new te;const v=[C,L],_=new X0;_.layers.enable(1),_.layers.enable(2);let T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let $=y[U];return $===void 0&&($=new Ur,y[U]=$),$.getTargetRaySpace()},this.getControllerGrip=function(U){let $=y[U];return $===void 0&&($=new Ur,y[U]=$),$.getGripSpace()},this.getHand=function(U){let $=y[U];return $===void 0&&($=new Ur,y[U]=$),$.getHandSpace()};function E(U){const $=x.indexOf(U.inputSource);if($===-1)return;const I=y[$];I!==void 0&&I.dispatchEvent({type:U.type,data:U.inputSource})}function P(){i.removeEventListener("select",E),i.removeEventListener("selectstart",E),i.removeEventListener("selectend",E),i.removeEventListener("squeeze",E),i.removeEventListener("squeezestart",E),i.removeEventListener("squeezeend",E),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",A);for(let U=0;U<y.length;U++){const $=x[U];$!==null&&(x[U]=null,y[U].disconnect($))}T=null,k=null,t.setRenderTarget(g),d=null,u=null,f=null,i=null,M=null,z.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(U){h=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",E),i.addEventListener("selectstart",E),i.addEventListener("selectend",E),i.addEventListener("squeeze",E),i.addEventListener("squeezestart",E),i.addEventListener("squeezeend",E),i.addEventListener("end",P),i.addEventListener("inputsourceschange",A),p.xrCompatible!==!0&&await e.makeXRCompatible(),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const $={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,$),i.updateRenderState({baseLayer:d}),M=new Xe(d.framebufferWidth,d.framebufferHeight,{format:Je,type:Yn,encoding:t.outputEncoding,stencilBuffer:p.stencil})}else{let $=null,I=null,F=null;p.depth&&(F=p.stencil?35056:33190,$=p.stencil?Jn:$n,I=p.stencil?qn:jn);const j={colorFormat:32856,depthFormat:F,scaleFactor:r};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer(j),i.updateRenderState({layers:[u]}),M=new Xe(u.textureWidth,u.textureHeight,{format:Je,type:Yn,depthTexture:new hc(u.textureWidth,u.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:p.stencil,encoding:t.outputEncoding,samples:p.antialias?4:0});const K=t.properties.get(M);K.__ignoreDepthValues=u.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),z.setContext(i),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function A(U){for(let $=0;$<U.removed.length;$++){const I=U.removed[$],F=x.indexOf(I);F>=0&&(x[F]=null,y[F].disconnect(I))}for(let $=0;$<U.added.length;$++){const I=U.added[$];let F=x.indexOf(I);if(F===-1){for(let K=0;K<y.length;K++)if(K>=x.length){x.push(I),F=K;break}else if(x[K]===null){x[K]=I,F=K;break}if(F===-1)break}const j=y[F];j&&j.connect(I)}}const R=new B,w=new B;function H(U,$,I){R.setFromMatrixPosition($.matrixWorld),w.setFromMatrixPosition(I.matrixWorld);const F=R.distanceTo(w),j=$.projectionMatrix.elements,K=I.projectionMatrix.elements,Q=j[14]/(j[10]-1),Z=j[14]/(j[10]+1),Y=(j[9]+1)/j[5],at=(j[9]-1)/j[5],J=(j[8]-1)/j[0],st=(K[8]+1)/K[0],ht=Q*J,dt=Q*st,lt=F/(-J+st),Mt=lt*-J;$.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Mt),U.translateZ(lt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert();const rt=Q+lt,ft=Z+lt,Tt=ht-Mt,Ct=dt+(F-Mt),N=Y*Z/ft*rt,D=at*Z/ft*rt;U.projectionMatrix.makePerspective(Tt,Ct,N,D,rt,ft)}function G(U,$){$===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices($.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;_.near=L.near=C.near=U.near,_.far=L.far=C.far=U.far,(T!==_.near||k!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,k=_.far);const $=U.parent,I=_.cameras;G(_,$);for(let j=0;j<I.length;j++)G(I[j],$);_.matrixWorld.decompose(_.position,_.quaternion,_.scale),U.matrix.copy(_.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);const F=U.children;for(let j=0,K=F.length;j<K;j++)F[j].updateMatrixWorld(!0);I.length===2?H(_,C,L):_.projectionMatrix.copy(C.projectionMatrix)},this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.getPlanes=function(){return b};let W=null;function X(U,$){if(c=$.getViewerPose(h||a),m=$,c!==null){const I=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let F=!1;I.length!==_.cameras.length&&(_.cameras.length=0,F=!0);for(let j=0;j<I.length;j++){const K=I[j];let Q=null;if(d!==null)Q=d.getViewport(K);else{const Y=f.getViewSubImage(u,K);Q=Y.viewport,j===0&&(t.setRenderTargetTextures(M,Y.colorTexture,u.ignoreDepthValues?void 0:Y.depthStencilTexture),t.setRenderTarget(M))}let Z=v[j];Z===void 0&&(Z=new Fe,Z.layers.enable(j),Z.viewport=new te,v[j]=Z),Z.matrix.fromArray(K.transform.matrix),Z.projectionMatrix.fromArray(K.projectionMatrix),Z.viewport.set(Q.x,Q.y,Q.width,Q.height),j===0&&_.matrix.copy(Z.matrix),F===!0&&_.cameras.push(Z)}}for(let I=0;I<y.length;I++){const F=x[I],j=y[I];F!==null&&j!==void 0&&j.update(F,$,h||a)}if(W&&W(U,$),$.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:$.detectedPlanes});let I=null;for(const F of b)$.detectedPlanes.has(F)||(I===null&&(I=[]),I.push(F));if(I!==null)for(const F of I)b.delete(F),S.delete(F),n.dispatchEvent({type:"planeremoved",data:F});for(const F of $.detectedPlanes)if(!b.has(F))b.add(F),S.set(F,$.lastChangedTime),n.dispatchEvent({type:"planeadded",data:F});else{const j=S.get(F);F.lastChangedTime>j&&(S.set(F,F.lastChangedTime),n.dispatchEvent({type:"planechanged",data:F}))}}m=null}const z=new rc;z.setAnimationLoop(X),this.setAnimationLoop=function(U){W=U},this.dispose=function(){}}}function $0(s,t){function e(p,g){g.color.getRGB(p.fogColor.value,nc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,M,y,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?i(p,g):g.isMeshToonMaterial?(i(p,g),c(p,g)):g.isMeshPhongMaterial?(i(p,g),h(p,g)):g.isMeshStandardMaterial?(i(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,x)):g.isMeshMatcapMaterial?(i(p,g),d(p,g)):g.isMeshDepthMaterial?i(p,g):g.isMeshDistanceMaterial?(i(p,g),m(p,g)):g.isMeshNormalMaterial?i(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?o(p,g,M,y):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function i(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.bumpMap&&(p.bumpMap.value=g.bumpMap,p.bumpScale.value=g.bumpScale,g.side===Re&&(p.bumpScale.value*=-1)),g.displacementMap&&(p.displacementMap.value=g.displacementMap,p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap),g.normalMap&&(p.normalMap.value=g.normalMap,p.normalScale.value.copy(g.normalScale),g.side===Re&&p.normalScale.value.negate()),g.specularMap&&(p.specularMap.value=g.specularMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=t.get(g).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;const b=s.useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*b}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity);let y;g.map?y=g.map:g.specularMap?y=g.specularMap:g.displacementMap?y=g.displacementMap:g.normalMap?y=g.normalMap:g.bumpMap?y=g.bumpMap:g.roughnessMap?y=g.roughnessMap:g.metalnessMap?y=g.metalnessMap:g.alphaMap?y=g.alphaMap:g.emissiveMap?y=g.emissiveMap:g.clearcoatMap?y=g.clearcoatMap:g.clearcoatNormalMap?y=g.clearcoatNormalMap:g.clearcoatRoughnessMap?y=g.clearcoatRoughnessMap:g.iridescenceMap?y=g.iridescenceMap:g.iridescenceThicknessMap?y=g.iridescenceThicknessMap:g.specularIntensityMap?y=g.specularIntensityMap:g.specularColorMap?y=g.specularColorMap:g.transmissionMap?y=g.transmissionMap:g.thicknessMap?y=g.thicknessMap:g.sheenColorMap?y=g.sheenColorMap:g.sheenRoughnessMap&&(y=g.sheenRoughnessMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uvTransform.value.copy(y.matrix));let x;g.aoMap?x=g.aoMap:g.lightMap&&(x=g.lightMap),x!==void 0&&(x.isWebGLRenderTarget&&(x=x.texture),x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uv2Transform.value.copy(x.matrix))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function o(p,g,M,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=y*.5,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x;g.map?x=g.map:g.alphaMap&&(x=g.alphaMap),x!==void 0&&(x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uvTransform.value.copy(x.matrix))}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M;g.map?M=g.map:g.alphaMap&&(M=g.alphaMap),M!==void 0&&(M.matrixAutoUpdate===!0&&M.updateMatrix(),p.uvTransform.value.copy(M.matrix))}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function c(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.roughness.value=g.roughness,p.metalness.value=g.metalness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap),g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap),t.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap)),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap),g.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),p.clearcoatNormalMap.value=g.clearcoatNormalMap,g.side===Re&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap)),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap)}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){p.referencePosition.value.copy(g.referencePosition),p.nearDistance.value=g.nearDistance,p.farDistance.value=g.farDistance}return{refreshFogUniforms:e,refreshMaterialUniforms:n}}function Z0(s,t,e,n){let i={},r={},a=[];const o=e.isWebGL2?s.getParameter(35375):0;function l(y,x){const b=x.program;n.uniformBlockBinding(y,b)}function h(y,x){let b=i[y.id];b===void 0&&(m(y),b=c(y),i[y.id]=b,y.addEventListener("dispose",g));const S=x.program;n.updateUBOMapping(y,S);const C=t.render.frame;r[y.id]!==C&&(u(y),r[y.id]=C)}function c(y){const x=f();y.__bindingPointIndex=x;const b=s.createBuffer(),S=y.__size,C=y.usage;return s.bindBuffer(35345,b),s.bufferData(35345,S,C),s.bindBuffer(35345,null),s.bindBufferBase(35345,x,b),b}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=i[y.id],b=y.uniforms,S=y.__cache;s.bindBuffer(35345,x);for(let C=0,L=b.length;C<L;C++){const v=b[C];if(d(v,C,S)===!0){const _=v.__offset,T=Array.isArray(v.value)?v.value:[v.value];let k=0;for(let E=0;E<T.length;E++){const P=T[E],A=p(P);typeof P=="number"?(v.__data[0]=P,s.bufferSubData(35345,_+k,v.__data)):P.isMatrix3?(v.__data[0]=P.elements[0],v.__data[1]=P.elements[1],v.__data[2]=P.elements[2],v.__data[3]=P.elements[0],v.__data[4]=P.elements[3],v.__data[5]=P.elements[4],v.__data[6]=P.elements[5],v.__data[7]=P.elements[0],v.__data[8]=P.elements[6],v.__data[9]=P.elements[7],v.__data[10]=P.elements[8],v.__data[11]=P.elements[0]):(P.toArray(v.__data,k),k+=A.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,_,v.__data)}}s.bindBuffer(35345,null)}function d(y,x,b){const S=y.value;if(b[x]===void 0){if(typeof S=="number")b[x]=S;else{const C=Array.isArray(S)?S:[S],L=[];for(let v=0;v<C.length;v++)L.push(C[v].clone());b[x]=L}return!0}else if(typeof S=="number"){if(b[x]!==S)return b[x]=S,!0}else{const C=Array.isArray(b[x])?b[x]:[b[x]],L=Array.isArray(S)?S:[S];for(let v=0;v<C.length;v++){const _=C[v];if(_.equals(L[v])===!1)return _.copy(L[v]),!0}}return!1}function m(y){const x=y.uniforms;let b=0;const S=16;let C=0;for(let L=0,v=x.length;L<v;L++){const _=x[L],T={boundary:0,storage:0},k=Array.isArray(_.value)?_.value:[_.value];for(let E=0,P=k.length;E<P;E++){const A=k[E],R=p(A);T.boundary+=R.boundary,T.storage+=R.storage}if(_.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=b,L>0){C=b%S;const E=S-C;C!==0&&E-T.boundary<0&&(b+=S-C,_.__offset=b)}b+=T.storage}return C=b%S,C>0&&(b+=S-C),y.__size=b,y.__cache={},this}function p(y){const x={boundary:0,storage:0};return typeof y=="number"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function M(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:h,dispose:M}}function Y0(){const s=us("canvas");return s.style.display="block",s}function Lo(s={}){this.isWebGLRenderer=!0;const t=s.canvas!==void 0?s.canvas:Y0(),e=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,a=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,o=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,l=s.powerPreference!==void 0?s.powerPreference:"default",h=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let c;e!==null?c=e.getContextAttributes().alpha:c=s.alpha!==void 0?s.alpha:!1;let f=null,u=null;const d=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=an,this.useLegacyLights=!0,this.toneMapping=bn,this.toneMappingExposure=1;const p=this;let g=!1,M=0,y=0,x=null,b=-1,S=null;const C=new te,L=new te;let v=null,_=t.width,T=t.height,k=1,E=null,P=null;const A=new te(0,0,_,T),R=new te(0,0,_,T);let w=!1;const H=new Eo;let G=!1,W=!1,X=null;const z=new Kt,U=new B,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function I(){return x===null?k:1}let F=e;function j(O,nt){for(let ct=0;ct<O.length;ct++){const et=O[ct],ut=t.getContext(et,nt);if(ut!==null)return ut}return null}try{const O={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xo}`),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",Dt,!1),t.addEventListener("webglcontextcreationerror",Rt,!1),F===null){const nt=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&nt.shift(),F=j(nt,O),F===null)throw j(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let K,Q,Z,Y,at,J,st,ht,dt,lt,Mt,rt,ft,Tt,Ct,N,D,it,gt,xt,_t,At,V,tt;function wt(){K=new lp(F),Q=new np(F,K,s),K.init(Q),At=new W0(F,K,Q),Z=new V0(F,K,Q),Y=new up,at=new C0,J=new H0(F,K,Z,at,Q,At,Y),st=new sp(p),ht=new ap(p),dt=new _u(F,Q),V=new tp(F,K,dt,Q),lt=new cp(F,dt,Y,V),Mt=new mp(F,lt,dt,Y),gt=new pp(F,Q,J),N=new ip(at),rt=new A0(p,st,ht,K,Q,V,N),ft=new $0(p,at),Tt=new P0,Ct=new N0(K,Q),it=new Qd(p,st,ht,Z,Mt,c,a),D=new G0(p,Mt,Q),tt=new Z0(F,Y,Q,Z),xt=new ep(F,K,Y,Q),_t=new hp(F,K,Y,Q),Y.programs=rt.programs,p.capabilities=Q,p.extensions=K,p.properties=at,p.renderLists=Tt,p.shadowMap=D,p.state=Z,p.info=Y}wt();const yt=new q0(p,F);this.xr=yt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const O=K.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=K.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(O){O!==void 0&&(k=O,this.setSize(_,T,!1))},this.getSize=function(O){return O.set(_,T)},this.setSize=function(O,nt,ct=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}_=O,T=nt,t.width=Math.floor(O*k),t.height=Math.floor(nt*k),ct===!0&&(t.style.width=O+"px",t.style.height=nt+"px"),this.setViewport(0,0,O,nt)},this.getDrawingBufferSize=function(O){return O.set(_*k,T*k).floor()},this.setDrawingBufferSize=function(O,nt,ct){_=O,T=nt,k=ct,t.width=Math.floor(O*ct),t.height=Math.floor(nt*ct),this.setViewport(0,0,O,nt)},this.getCurrentViewport=function(O){return O.copy(C)},this.getViewport=function(O){return O.copy(A)},this.setViewport=function(O,nt,ct,et){O.isVector4?A.set(O.x,O.y,O.z,O.w):A.set(O,nt,ct,et),Z.viewport(C.copy(A).multiplyScalar(k).floor())},this.getScissor=function(O){return O.copy(R)},this.setScissor=function(O,nt,ct,et){O.isVector4?R.set(O.x,O.y,O.z,O.w):R.set(O,nt,ct,et),Z.scissor(L.copy(R).multiplyScalar(k).floor())},this.getScissorTest=function(){return w},this.setScissorTest=function(O){Z.setScissorTest(w=O)},this.setOpaqueSort=function(O){E=O},this.setTransparentSort=function(O){P=O},this.getClearColor=function(O){return O.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(O=!0,nt=!0,ct=!0){let et=0;O&&(et|=16384),nt&&(et|=256),ct&&(et|=1024),F.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",Dt,!1),t.removeEventListener("webglcontextcreationerror",Rt,!1),Tt.dispose(),Ct.dispose(),at.dispose(),st.dispose(),ht.dispose(),Mt.dispose(),V.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",mt),yt.removeEventListener("sessionend",Et),X&&(X.dispose(),X=null),Pt.stop()};function Lt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;const O=Y.autoReset,nt=D.enabled,ct=D.autoUpdate,et=D.needsUpdate,ut=D.type;wt(),Y.autoReset=O,D.enabled=nt,D.autoUpdate=ct,D.needsUpdate=et,D.type=ut}function Rt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Bt(O){const nt=O.target;nt.removeEventListener("dispose",Bt),Ot(nt)}function Ot(O){Wt(O),at.remove(O)}function Wt(O){const nt=at.get(O).programs;nt!==void 0&&(nt.forEach(function(ct){rt.releaseProgram(ct)}),O.isShaderMaterial&&rt.releaseShaderCache(O))}this.renderBufferDirect=function(O,nt,ct,et,ut,kt){nt===null&&(nt=$);const Nt=ut.isMesh&&ut.matrixWorld.determinant()<0,Ut=Bc(O,nt,ct,et,ut);Z.setMaterial(et,Nt);let Gt=ct.index,$t=1;et.wireframe===!0&&(Gt=lt.getWireframeAttribute(ct),$t=2);const Xt=ct.drawRange,jt=ct.attributes.position;let se=Xt.start*$t,Ie=(Xt.start+Xt.count)*$t;kt!==null&&(se=Math.max(se,kt.start*$t),Ie=Math.min(Ie,(kt.start+kt.count)*$t)),Gt!==null?(se=Math.max(se,0),Ie=Math.min(Ie,Gt.count)):jt!=null&&(se=Math.max(se,0),Ie=Math.min(Ie,jt.count));const cn=Ie-se;if(cn<0||cn===1/0)return;V.setup(ut,et,Ut,ct,Gt);let zn,re=xt;if(Gt!==null&&(zn=dt.get(Gt),re=_t,re.setIndex(zn)),ut.isMesh)et.wireframe===!0?(Z.setLineWidth(et.wireframeLinewidth*I()),re.setMode(1)):re.setMode(4);else if(ut.isLine){let qt=et.linewidth;qt===void 0&&(qt=1),Z.setLineWidth(qt*I()),ut.isLineSegments?re.setMode(1):ut.isLineLoop?re.setMode(2):re.setMode(3)}else ut.isPoints?re.setMode(0):ut.isSprite&&re.setMode(4);if(ut.isInstancedMesh)re.renderInstances(se,cn,ut.count);else if(ct.isInstancedBufferGeometry){const qt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,or=Math.min(ct.instanceCount,qt);re.renderInstances(se,cn,or)}else re.render(se,cn)},this.compile=function(O,nt){function ct(et,ut,kt){et.transparent===!0&&et.side===Mn&&et.forceSinglePass===!1?(et.side=Re,et.needsUpdate=!0,Be(et,ut,kt),et.side=wn,et.needsUpdate=!0,Be(et,ut,kt),et.side=Mn):Be(et,ut,kt)}u=Ct.get(O),u.init(),m.push(u),O.traverseVisible(function(et){et.isLight&&et.layers.test(nt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),u.setupLights(p.useLegacyLights),O.traverse(function(et){const ut=et.material;if(ut)if(Array.isArray(ut))for(let kt=0;kt<ut.length;kt++){const Nt=ut[kt];ct(Nt,O,et)}else ct(ut,O,et)}),m.pop(),u=null};let q=null;function ot(O){q&&q(O)}function mt(){Pt.stop()}function Et(){Pt.start()}const Pt=new rc;Pt.setAnimationLoop(ot),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(O){q=O,yt.setAnimationLoop(O),O===null?Pt.stop():Pt.start()},yt.addEventListener("sessionstart",mt),yt.addEventListener("sessionend",Et),this.render=function(O,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(nt),nt=yt.getCamera()),O.isScene===!0&&O.onBeforeRender(p,O,nt,x),u=Ct.get(O,m.length),u.init(),m.push(u),z.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),H.setFromProjectionMatrix(z),W=this.localClippingEnabled,G=N.init(this.clippingPlanes,W),f=Tt.get(O,d.length),f.init(),d.push(f),Yt(O,nt,0,p.sortObjects),f.finish(),p.sortObjects===!0&&f.sort(E,P),G===!0&&N.beginShadows();const ct=u.state.shadowsArray;if(D.render(ct,O,nt),G===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(f,O),u.setupLights(p.useLegacyLights),nt.isArrayCamera){const et=nt.cameras;for(let ut=0,kt=et.length;ut<kt;ut++){const Nt=et[ut];fe(f,O,Nt,Nt.viewport)}}else fe(f,O,nt);x!==null&&(J.updateMultisampleRenderTarget(x),J.updateRenderTargetMipmap(x)),O.isScene===!0&&O.onAfterRender(p,O,nt),V.resetDefaultState(),b=-1,S=null,m.pop(),m.length>0?u=m[m.length-1]:u=null,d.pop(),d.length>0?f=d[d.length-1]:f=null};function Yt(O,nt,ct,et){if(O.visible===!1)return;if(O.layers.test(nt.layers)){if(O.isGroup)ct=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(nt);else if(O.isLight)u.pushLight(O),O.castShadow&&u.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||H.intersectsSprite(O)){et&&U.setFromMatrixPosition(O.matrixWorld).applyMatrix4(z);const Nt=Mt.update(O),Ut=O.material;Ut.visible&&f.push(O,Nt,Ut,ct,U.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(O.isSkinnedMesh&&O.skeleton.frame!==Y.render.frame&&(O.skeleton.update(),O.skeleton.frame=Y.render.frame),!O.frustumCulled||H.intersectsObject(O))){et&&U.setFromMatrixPosition(O.matrixWorld).applyMatrix4(z);const Nt=Mt.update(O),Ut=O.material;if(Array.isArray(Ut)){const Gt=Nt.groups;for(let $t=0,Xt=Gt.length;$t<Xt;$t++){const jt=Gt[$t],se=Ut[jt.materialIndex];se&&se.visible&&f.push(O,Nt,se,ct,U.z,jt)}}else Ut.visible&&f.push(O,Nt,Ut,ct,U.z,null)}}const kt=O.children;for(let Nt=0,Ut=kt.length;Nt<Ut;Nt++)Yt(kt[Nt],nt,ct,et)}function fe(O,nt,ct,et){const ut=O.opaque,kt=O.transmissive,Nt=O.transparent;u.setupLightsView(ct),G===!0&&N.setGlobalState(p.clippingPlanes,ct),kt.length>0&&be(ut,nt,ct),et&&Z.viewport(C.copy(et)),ut.length>0&&Qe(ut,nt,ct),kt.length>0&&Qe(kt,nt,ct),Nt.length>0&&Qe(Nt,nt,ct),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function be(O,nt,ct){const et=Q.isWebGL2;X===null&&(X=new Xe(1024,1024,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?cs:Yn,minFilter:ls,samples:et&&r===!0?4:0}));const ut=p.getRenderTarget();p.setRenderTarget(X),p.clear();const kt=p.toneMapping;p.toneMapping=bn,Qe(O,nt,ct),p.toneMapping=kt,J.updateMultisampleRenderTarget(X),J.updateRenderTargetMipmap(X),p.setRenderTarget(ut)}function Qe(O,nt,ct){const et=nt.isScene===!0?nt.overrideMaterial:null;for(let ut=0,kt=O.length;ut<kt;ut++){const Nt=O[ut],Ut=Nt.object,Gt=Nt.geometry,$t=et===null?Nt.material:et,Xt=Nt.group;Ut.layers.test(ct.layers)&&ie(Ut,nt,ct,Gt,$t,Xt)}}function ie(O,nt,ct,et,ut,kt){O.onBeforeRender(p,nt,ct,et,ut,kt),O.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ut.onBeforeRender(p,nt,ct,et,O,kt),ut.transparent===!0&&ut.side===Mn&&ut.forceSinglePass===!1?(ut.side=Re,ut.needsUpdate=!0,p.renderBufferDirect(ct,nt,et,ut,O,kt),ut.side=wn,ut.needsUpdate=!0,p.renderBufferDirect(ct,nt,et,ut,O,kt),ut.side=Mn):p.renderBufferDirect(ct,nt,et,ut,O,kt),O.onAfterRender(p,nt,ct,et,ut,kt)}function Be(O,nt,ct){nt.isScene!==!0&&(nt=$);const et=at.get(O),ut=u.state.lights,kt=u.state.shadowsArray,Nt=ut.state.version,Ut=rt.getParameters(O,ut.state,kt,nt,ct),Gt=rt.getProgramCacheKey(Ut);let $t=et.programs;et.environment=O.isMeshStandardMaterial?nt.environment:null,et.fog=nt.fog,et.envMap=(O.isMeshStandardMaterial?ht:st).get(O.envMap||et.environment),$t===void 0&&(O.addEventListener("dispose",Bt),$t=new Map,et.programs=$t);let Xt=$t.get(Gt);if(Xt!==void 0){if(et.currentProgram===Xt&&et.lightsStateVersion===Nt)return tn(O,Ut),Xt}else Ut.uniforms=rt.getUniforms(O),O.onBuild(ct,Ut,p),O.onBeforeCompile(Ut,p),Xt=rt.acquireProgram(Ut,Gt),$t.set(Gt,Xt),et.uniforms=Ut.uniforms;const jt=et.uniforms;(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(jt.clippingPlanes=N.uniform),tn(O,Ut),et.needsLights=Vc(O),et.lightsStateVersion=Nt,et.needsLights&&(jt.ambientLightColor.value=ut.state.ambient,jt.lightProbe.value=ut.state.probe,jt.directionalLights.value=ut.state.directional,jt.directionalLightShadows.value=ut.state.directionalShadow,jt.spotLights.value=ut.state.spot,jt.spotLightShadows.value=ut.state.spotShadow,jt.rectAreaLights.value=ut.state.rectArea,jt.ltc_1.value=ut.state.rectAreaLTC1,jt.ltc_2.value=ut.state.rectAreaLTC2,jt.pointLights.value=ut.state.point,jt.pointLightShadows.value=ut.state.pointShadow,jt.hemisphereLights.value=ut.state.hemi,jt.directionalShadowMap.value=ut.state.directionalShadowMap,jt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,jt.spotShadowMap.value=ut.state.spotShadowMap,jt.spotLightMatrix.value=ut.state.spotLightMatrix,jt.spotLightMap.value=ut.state.spotLightMap,jt.pointShadowMap.value=ut.state.pointShadowMap,jt.pointShadowMatrix.value=ut.state.pointShadowMatrix);const se=Xt.getUniforms(),Ie=$s.seqWithValue(se.seq,jt);return et.currentProgram=Xt,et.uniformsList=Ie,Xt}function tn(O,nt){const ct=at.get(O);ct.outputEncoding=nt.outputEncoding,ct.instancing=nt.instancing,ct.skinning=nt.skinning,ct.morphTargets=nt.morphTargets,ct.morphNormals=nt.morphNormals,ct.morphColors=nt.morphColors,ct.morphTargetsCount=nt.morphTargetsCount,ct.numClippingPlanes=nt.numClippingPlanes,ct.numIntersection=nt.numClipIntersection,ct.vertexAlphas=nt.vertexAlphas,ct.vertexTangents=nt.vertexTangents,ct.toneMapping=nt.toneMapping}function Bc(O,nt,ct,et,ut){nt.isScene!==!0&&(nt=$),J.resetTextureUnits();const kt=nt.fog,Nt=et.isMeshStandardMaterial?nt.environment:null,Ut=x===null?p.outputEncoding:x.isXRRenderTarget===!0?x.texture.encoding:an,Gt=(et.isMeshStandardMaterial?ht:st).get(et.envMap||Nt),$t=et.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Xt=!!et.normalMap&&!!ct.attributes.tangent,jt=!!ct.morphAttributes.position,se=!!ct.morphAttributes.normal,Ie=!!ct.morphAttributes.color,cn=et.toneMapped?p.toneMapping:bn,zn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,re=zn!==void 0?zn.length:0,qt=at.get(et),or=u.state.lights;if(G===!0&&(W===!0||O!==S)){const ze=O===S&&et.id===b;N.setState(et,O,ze)}let de=!1;et.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==or.state.version||qt.outputEncoding!==Ut||ut.isInstancedMesh&&qt.instancing===!1||!ut.isInstancedMesh&&qt.instancing===!0||ut.isSkinnedMesh&&qt.skinning===!1||!ut.isSkinnedMesh&&qt.skinning===!0||qt.envMap!==Gt||et.fog===!0&&qt.fog!==kt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==N.numPlanes||qt.numIntersection!==N.numIntersection)||qt.vertexAlphas!==$t||qt.vertexTangents!==Xt||qt.morphTargets!==jt||qt.morphNormals!==se||qt.morphColors!==Ie||qt.toneMapping!==cn||Q.isWebGL2===!0&&qt.morphTargetsCount!==re)&&(de=!0):(de=!0,qt.__version=et.version);let kn=qt.currentProgram;de===!0&&(kn=Be(et,nt,ut));let Xo=!1,Ii=!1,ar=!1;const Se=kn.getUniforms(),Nn=qt.uniforms;if(Z.useProgram(kn.program)&&(Xo=!0,Ii=!0,ar=!0),et.id!==b&&(b=et.id,Ii=!0),Xo||S!==O){if(Se.setValue(F,"projectionMatrix",O.projectionMatrix),Q.logarithmicDepthBuffer&&Se.setValue(F,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),S!==O&&(S=O,Ii=!0,ar=!0),et.isShaderMaterial||et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshStandardMaterial||et.envMap){const ze=Se.map.cameraPosition;ze!==void 0&&ze.setValue(F,U.setFromMatrixPosition(O.matrixWorld))}(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Se.setValue(F,"isOrthographic",O.isOrthographicCamera===!0),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial||et.isShadowMaterial||ut.isSkinnedMesh)&&Se.setValue(F,"viewMatrix",O.matrixWorldInverse)}if(ut.isSkinnedMesh){Se.setOptional(F,ut,"bindMatrix"),Se.setOptional(F,ut,"bindMatrixInverse");const ze=ut.skeleton;ze&&(Q.floatVertexTextures?(ze.boneTexture===null&&ze.computeBoneTexture(),Se.setValue(F,"boneTexture",ze.boneTexture,J),Se.setValue(F,"boneTextureSize",ze.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const lr=ct.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0&&Q.isWebGL2===!0)&&gt.update(ut,ct,kn),(Ii||qt.receiveShadow!==ut.receiveShadow)&&(qt.receiveShadow=ut.receiveShadow,Se.setValue(F,"receiveShadow",ut.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Nn.envMap.value=Gt,Nn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Ii&&(Se.setValue(F,"toneMappingExposure",p.toneMappingExposure),qt.needsLights&&Gc(Nn,ar),kt&&et.fog===!0&&ft.refreshFogUniforms(Nn,kt),ft.refreshMaterialUniforms(Nn,et,k,T,X),$s.upload(F,qt.uniformsList,Nn,J)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&($s.upload(F,qt.uniformsList,Nn,J),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Se.setValue(F,"center",ut.center),Se.setValue(F,"modelViewMatrix",ut.modelViewMatrix),Se.setValue(F,"normalMatrix",ut.normalMatrix),Se.setValue(F,"modelMatrix",ut.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const ze=et.uniformsGroups;for(let cr=0,Hc=ze.length;cr<Hc;cr++)if(Q.isWebGL2){const jo=ze[cr];tt.update(jo,kn),tt.bind(jo,kn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return kn}function Gc(O,nt){O.ambientLightColor.needsUpdate=nt,O.lightProbe.needsUpdate=nt,O.directionalLights.needsUpdate=nt,O.directionalLightShadows.needsUpdate=nt,O.pointLights.needsUpdate=nt,O.pointLightShadows.needsUpdate=nt,O.spotLights.needsUpdate=nt,O.spotLightShadows.needsUpdate=nt,O.rectAreaLights.needsUpdate=nt,O.hemisphereLights.needsUpdate=nt}function Vc(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(O,nt,ct){at.get(O.texture).__webglTexture=nt,at.get(O.depthTexture).__webglTexture=ct;const et=at.get(O);et.__hasExternalTextures=!0,et.__hasExternalTextures&&(et.__autoAllocateDepthBuffer=ct===void 0,et.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(O,nt){const ct=at.get(O);ct.__webglFramebuffer=nt,ct.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(O,nt=0,ct=0){x=O,M=nt,y=ct;let et=!0,ut=null,kt=!1,Nt=!1;if(O){const Gt=at.get(O);Gt.__useDefaultFramebuffer!==void 0?(Z.bindFramebuffer(36160,null),et=!1):Gt.__webglFramebuffer===void 0?J.setupRenderTarget(O):Gt.__hasExternalTextures&&J.rebindTextures(O,at.get(O.texture).__webglTexture,at.get(O.depthTexture).__webglTexture);const $t=O.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Nt=!0);const Xt=at.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(ut=Xt[nt],kt=!0):Q.isWebGL2&&O.samples>0&&J.useMultisampledRTT(O)===!1?ut=at.get(O).__webglMultisampledFramebuffer:ut=Xt,C.copy(O.viewport),L.copy(O.scissor),v=O.scissorTest}else C.copy(A).multiplyScalar(k).floor(),L.copy(R).multiplyScalar(k).floor(),v=w;if(Z.bindFramebuffer(36160,ut)&&Q.drawBuffers&&et&&Z.drawBuffers(O,ut),Z.viewport(C),Z.scissor(L),Z.setScissorTest(v),kt){const Gt=at.get(O.texture);F.framebufferTexture2D(36160,36064,34069+nt,Gt.__webglTexture,ct)}else if(Nt){const Gt=at.get(O.texture),$t=nt||0;F.framebufferTextureLayer(36160,36064,Gt.__webglTexture,ct||0,$t)}b=-1},this.readRenderTargetPixels=function(O,nt,ct,et,ut,kt,Nt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=at.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){Z.bindFramebuffer(36160,Ut);try{const Gt=O.texture,$t=Gt.format,Xt=Gt.type;if($t!==Je&&At.convert($t)!==F.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const jt=Xt===cs&&(K.has("EXT_color_buffer_half_float")||Q.isWebGL2&&K.has("EXT_color_buffer_float"));if(Xt!==Yn&&At.convert(Xt)!==F.getParameter(35738)&&!(Xt===Pn&&(Q.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=O.width-et&&ct>=0&&ct<=O.height-ut&&F.readPixels(nt,ct,et,ut,At.convert($t),At.convert(Xt),kt)}finally{const Gt=x!==null?at.get(x).__webglFramebuffer:null;Z.bindFramebuffer(36160,Gt)}}},this.copyFramebufferToTexture=function(O,nt,ct=0){const et=Math.pow(2,-ct),ut=Math.floor(nt.image.width*et),kt=Math.floor(nt.image.height*et);J.setTexture2D(nt,0),F.copyTexSubImage2D(3553,ct,0,0,O.x,O.y,ut,kt),Z.unbindTexture()},this.copyTextureToTexture=function(O,nt,ct,et=0){const ut=nt.image.width,kt=nt.image.height,Nt=At.convert(ct.format),Ut=At.convert(ct.type);J.setTexture2D(ct,0),F.pixelStorei(37440,ct.flipY),F.pixelStorei(37441,ct.premultiplyAlpha),F.pixelStorei(3317,ct.unpackAlignment),nt.isDataTexture?F.texSubImage2D(3553,et,O.x,O.y,ut,kt,Nt,Ut,nt.image.data):nt.isCompressedTexture?F.compressedTexSubImage2D(3553,et,O.x,O.y,nt.mipmaps[0].width,nt.mipmaps[0].height,Nt,nt.mipmaps[0].data):F.texSubImage2D(3553,et,O.x,O.y,Nt,Ut,nt.image),et===0&&ct.generateMipmaps&&F.generateMipmap(3553),Z.unbindTexture()},this.copyTextureToTexture3D=function(O,nt,ct,et,ut=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const kt=O.max.x-O.min.x+1,Nt=O.max.y-O.min.y+1,Ut=O.max.z-O.min.z+1,Gt=At.convert(et.format),$t=At.convert(et.type);let Xt;if(et.isData3DTexture)J.setTexture3D(et,0),Xt=32879;else if(et.isDataArrayTexture)J.setTexture2DArray(et,0),Xt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(37440,et.flipY),F.pixelStorei(37441,et.premultiplyAlpha),F.pixelStorei(3317,et.unpackAlignment);const jt=F.getParameter(3314),se=F.getParameter(32878),Ie=F.getParameter(3316),cn=F.getParameter(3315),zn=F.getParameter(32877),re=ct.isCompressedTexture?ct.mipmaps[0]:ct.image;F.pixelStorei(3314,re.width),F.pixelStorei(32878,re.height),F.pixelStorei(3316,O.min.x),F.pixelStorei(3315,O.min.y),F.pixelStorei(32877,O.min.z),ct.isDataTexture||ct.isData3DTexture?F.texSubImage3D(Xt,ut,nt.x,nt.y,nt.z,kt,Nt,Ut,Gt,$t,re.data):ct.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(Xt,ut,nt.x,nt.y,nt.z,kt,Nt,Ut,Gt,re.data)):F.texSubImage3D(Xt,ut,nt.x,nt.y,nt.z,kt,Nt,Ut,Gt,$t,re),F.pixelStorei(3314,jt),F.pixelStorei(32878,se),F.pixelStorei(3316,Ie),F.pixelStorei(3315,cn),F.pixelStorei(32877,zn),ut===0&&et.generateMipmaps&&F.generateMipmap(Xt),Z.unbindTexture()},this.initTexture=function(O){O.isCubeTexture?J.setTextureCube(O,0):O.isData3DTexture?J.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?J.setTexture2DArray(O,0):J.setTexture2D(O,0),Z.unbindTexture()},this.resetState=function(){M=0,y=0,x=null,Z.reset(),V.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(Lo.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(s){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!s}}});class J0 extends Lo{}J0.prototype.isWebGL1Renderer=!0;class Po{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new Po(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}class uc extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(t){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=t}}class fc extends Me{constructor(t=null,e=1,n=1,i,r,a,o,l,h=ce,c=ce,f,u){super(null,a,o,l,h,c,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class K0 extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const sl=new B,rl=new B,ol=new Kt,Br=new wo,Ns=new er;class Q0 extends ge{constructor(t=new ye,e=new K0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)sl.fromBufferAttribute(e,i-1),rl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(i),Ns.radius+=r,t.ray.intersectsSphere(Ns)===!1)return;ol.copy(i).invert(),Br.copy(t.ray).applyMatrix4(ol);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new B,c=new B,f=new B,u=new B,d=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){const M=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let x=M,b=y-1;x<b;x+=d){const S=m.getX(x),C=m.getX(x+1);if(h.fromBufferAttribute(g,S),c.fromBufferAttribute(g,C),Br.distanceSqToSegment(h,c,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const v=t.ray.origin.distanceTo(u);v<t.near||v>t.far||e.push({distance:v,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const M=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let x=M,b=y-1;x<b;x+=d){if(h.fromBufferAttribute(g,x),c.fromBufferAttribute(g,x+1),Br.distanceSqToSegment(h,c,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const C=t.ray.origin.distanceTo(u);C<t.near||C>t.far||e.push({distance:C,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const al=new B,ll=new B;class qx extends Q0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)al.fromBufferAttribute(e,i),ll.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+al.distanceTo(ll);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ro extends Me{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const c=n[i],u=n[i+1]-c,d=(a-c)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new pt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new B,i=[],r=[],a=[],o=new B,l=new Kt;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(le(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Do extends ln{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new pt,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tm extends Do{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Io(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){i(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+f)+(l-o)/f;u*=c,d*=c,i(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Os=new B,Gr=new Io,Vr=new Io,Hr=new Io;class em extends ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%r]:(Os.subVectors(i[0],i[1]).add(i[0]),h=Os);const f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?c=i[(o+2)%r]:(Os.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Os),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);p<1e-4&&(p=1),m<1e-4&&(m=p),g<1e-4&&(g=p),Gr.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,m,p,g),Vr.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,m,p,g),Hr.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,m,p,g)}else this.curveType==="catmullrom"&&(Gr.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),Vr.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),Hr.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return n.set(Gr.calc(l),Vr.calc(l),Hr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cl(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function nm(s,t){const e=1-s;return e*e*t}function im(s,t){return 2*(1-s)*s*t}function sm(s,t){return s*s*t}function ts(s,t,e,n){return nm(s,t)+im(s,e)+sm(s,n)}function rm(s,t){const e=1-s;return e*e*e*t}function om(s,t){const e=1-s;return 3*e*e*s*t}function am(s,t){return 3*(1-s)*s*s*t}function lm(s,t){return s*s*s*t}function es(s,t,e,n,i){return rm(s,t)+om(s,e)+am(s,n)+lm(s,i)}class dc extends ln{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(es(t,i.x,r.x,a.x,o.x),es(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cm extends ln{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(es(t,i.x,r.x,a.x,o.x),es(t,i.y,r.y,a.y,o.y),es(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zo extends ln{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hm extends ln{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pc extends ln{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ts(t,i.x,r.x,a.x),ts(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class um extends ln{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ts(t,i.x,r.x,a.x),ts(t,i.y,r.y,a.y),ts(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mc extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],h=i[a],c=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(cl(o,l.x,h.x,c.x,f.x),cl(o,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var gc=Object.freeze({__proto__:null,ArcCurve:tm,CatmullRomCurve3:em,CubicBezierCurve:dc,CubicBezierCurve3:cm,EllipseCurve:Do,LineCurve:zo,LineCurve3:hm,QuadraticBezierCurve:pc,QuadraticBezierCurve3:um,SplineCurve:mc});class fm extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new zo(e,t))}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new gc[i.type]().fromJSON(i))}return this}}class lo extends fm{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new zo(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new pc(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new dc(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new mc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const h=new Do(t,e,n,i,r,a,o,l);if(this.curves.length>0){const f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ti extends ye{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const c=[],f=[],u=[],d=[];let m=0;const p=[],g=n/2;let M=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function y(){const b=new B,S=new B;let C=0;const L=(e-t)/n;for(let v=0;v<=r;v++){const _=[],T=v/r,k=T*(e-t)+t;for(let E=0;E<=i;E++){const P=E/i,A=P*l+o,R=Math.sin(A),w=Math.cos(A);S.x=k*R,S.y=-T*n+g,S.z=k*w,f.push(S.x,S.y,S.z),b.set(R,L,w).normalize(),u.push(b.x,b.y,b.z),d.push(P,1-T),_.push(m++)}p.push(_)}for(let v=0;v<i;v++)for(let _=0;_<r;_++){const T=p[_][v],k=p[_+1][v],E=p[_+1][v+1],P=p[_][v+1];c.push(T,k,P),c.push(k,E,P),C+=6}h.addGroup(M,C,0),M+=C}function x(b){const S=m,C=new pt,L=new B;let v=0;const _=b===!0?t:e,T=b===!0?1:-1;for(let E=1;E<=i;E++)f.push(0,g*T,0),u.push(0,T,0),d.push(.5,.5),m++;const k=m;for(let E=0;E<=i;E++){const A=E/i*l+o,R=Math.cos(A),w=Math.sin(A);L.x=_*w,L.y=g*T,L.z=_*R,f.push(L.x,L.y,L.z),u.push(0,T,0),C.x=R*.5+.5,C.y=w*.5*T+.5,d.push(C.x,C.y),m++}for(let E=0;E<i;E++){const P=S+E,A=k+E;b===!0?c.push(A,A+1,P):c.push(A+1,A,P),v+=3}h.addGroup(M,v,b===!0?1:2),M+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ko extends Ti{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ko(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class No extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),h(n),c(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new B,b=new B,S=new B;for(let C=0;C<e.length;C+=3)d(e[C+0],x),d(e[C+1],b),d(e[C+2],S),l(x,b,S,y)}function l(y,x,b,S){const C=S+1,L=[];for(let v=0;v<=C;v++){L[v]=[];const _=y.clone().lerp(b,v/C),T=x.clone().lerp(b,v/C),k=C-v;for(let E=0;E<=k;E++)E===0&&v===C?L[v][E]=_:L[v][E]=_.clone().lerp(T,E/k)}for(let v=0;v<C;v++)for(let _=0;_<2*(C-v)-1;_++){const T=Math.floor(_/2);_%2===0?(u(L[v][T+1]),u(L[v+1][T]),u(L[v][T])):(u(L[v][T+1]),u(L[v+1][T+1]),u(L[v+1][T]))}}function h(y){const x=new B;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function c(){const y=new B;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const b=g(y)/2/Math.PI+.5,S=M(y)/Math.PI+.5;a.push(b,1-S)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){const x=a[y+0],b=a[y+2],S=a[y+4],C=Math.max(x,b,S),L=Math.min(x,b,S);C>.9&&L<.1&&(x<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,x){const b=y*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function m(){const y=new B,x=new B,b=new B,S=new B,C=new pt,L=new pt,v=new pt;for(let _=0,T=0;_<r.length;_+=9,T+=6){y.set(r[_+0],r[_+1],r[_+2]),x.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),C.set(a[T+0],a[T+1]),L.set(a[T+2],a[T+3]),v.set(a[T+4],a[T+5]),S.copy(y).add(x).add(b).divideScalar(3);const k=g(S);p(C,T+0,y,k),p(L,T+2,x,k),p(v,T+4,b,k)}}function p(y,x,b,S){S<0&&y.x===1&&(a[x]=y.x-1),b.x===0&&b.z===0&&(a[x]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function M(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.vertices,t.indices,t.radius,t.details)}}const Fs=new B,Us=new B,Wr=new B,Bs=new on;class $x extends ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(Si*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],f=new Array(3),u={},d=[];for(let m=0;m<l;m+=3){a?(h[0]=a.getX(m),h[1]=a.getX(m+1),h[2]=a.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);const{a:p,b:g,c:M}=Bs;if(p.fromBufferAttribute(o,h[0]),g.fromBufferAttribute(o,h[1]),M.fromBufferAttribute(o,h[2]),Bs.getNormal(Wr),f[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,f[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[2]=`${Math.round(M.x*i)},${Math.round(M.y*i)},${Math.round(M.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){const x=(y+1)%3,b=f[y],S=f[x],C=Bs[c[y]],L=Bs[c[x]],v=`${b}_${S}`,_=`${S}_${b}`;_ in u&&u[_]?(Wr.dot(u[_].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(L.x,L.y,L.z)),u[_]=null):v in u||(u[v]={index0:h[y],index1:h[x],normal:Wr.clone()})}}for(const m in u)if(u[m]){const{index0:p,index1:g}=u[m];Fs.fromBufferAttribute(o,p),Us.fromBufferAttribute(o,g),d.push(Fs.x,Fs.y,Fs.z),d.push(Us.x,Us.y,Us.z)}this.setAttribute("position",new Qt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Js extends lo{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new lo().fromJSON(i))}return this}}const dm={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=xc(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,f,u,d;if(n&&(r=vm(s,t,r,e)),s.length>80*e){o=h=s[0],l=c=s[1];for(let m=e;m<i;m+=e)f=s[m],u=s[m+1],f<o&&(o=f),u<l&&(l=u),f>h&&(h=f),u>c&&(c=u);d=Math.max(h-o,c-l),d=d!==0?32767/d:0}return fs(r,a,e,o,l,d,0),a}};function xc(s,t,e,n,i){let r,a;if(i===Lm(s,t,e,n)>0)for(r=t;r<e;r+=n)a=hl(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=hl(r,s[r],s[r+1],a);return a&&rr(a,a.next)&&(ps(a),a=a.next),a}function Qn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||ne(e.prev,e,e.next)===0)){if(ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Sm(s,n,i,r);let o=s,l,h;for(;s.prev!==s.next;){if(l=s.prev,h=s.next,r?mm(s,n,i,r):pm(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),ps(s),s=h.next,o=h.next;continue}if(s=h,s===o){a?a===1?(s=gm(Qn(s),t,e),fs(s,t,e,n,i,r,2)):a===2&&xm(s,t,e,n,i,r):fs(Qn(s),t,e,n,i,r,1);break}}}function pm(s){const t=s.prev,e=s,n=s.next;if(ne(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=i<r?i<a?i:a:r<a?r:a,f=o<l?o<h?o:h:l<h?l:h,u=i>r?i>a?i:a:r>a?r:a,d=o>l?o>h?o:h:l>h?l:h;let m=n.next;for(;m!==t;){if(m.x>=c&&m.x<=u&&m.y>=f&&m.y<=d&&Mi(i,o,r,l,a,h,m.x,m.y)&&ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mm(s,t,e,n){const i=s.prev,r=s,a=s.next;if(ne(i,r,a)>=0)return!1;const o=i.x,l=r.x,h=a.x,c=i.y,f=r.y,u=a.y,d=o<l?o<h?o:h:l<h?l:h,m=c<f?c<u?c:u:f<u?f:u,p=o>l?o>h?o:h:l>h?l:h,g=c>f?c>u?c:u:f>u?f:u,M=co(d,m,t,e,n),y=co(p,g,t,e,n);let x=s.prevZ,b=s.nextZ;for(;x&&x.z>=M&&b&&b.z<=y;){if(x.x>=d&&x.x<=p&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Mi(o,c,l,f,h,u,x.x,x.y)&&ne(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=p&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&Mi(o,c,l,f,h,u,b.x,b.y)&&ne(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=M;){if(x.x>=d&&x.x<=p&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Mi(o,c,l,f,h,u,x.x,x.y)&&ne(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=p&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&Mi(o,c,l,f,h,u,b.x,b.y)&&ne(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gm(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!rr(i,r)&&vc(i,n,n.next,r)&&ds(i,r)&&ds(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ps(n),ps(n.next),n=s=r),n=n.next}while(n!==s);return Qn(n)}function xm(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Em(a,o)){let l=_c(a,o);a=Qn(a,a.next),l=Qn(l,l.next),fs(a,t,e,n,i,r,0),fs(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function vm(s,t,e,n){const i=[];let r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,h=xc(s,o,l,n,!1),h===h.next&&(h.steiner=!0),i.push(Tm(h));for(i.sort(_m),r=0;r<i.length;r++)e=Mm(i[r],e);return e}function _m(s,t){return s.x-t.x}function Mm(s,t){const e=ym(s,t);if(!e)return t;const n=_c(e,s);return Qn(n,n.next),Qn(e,e.next)}function ym(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,h=i.y;let c=1/0,f;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Mi(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),ds(e,s)&&(f<c||f===c&&(e.x>i.x||e.x===i.x&&bm(i,e)))&&(i=e,c=f)),e=e.next;while(e!==o);return i}function bm(s,t){return ne(s.prev,s,t.prev)<0&&ne(t.next,s,s.next)<0}function Sm(s,t,e,n){let i=s;do i.z===0&&(i.z=co(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wm(i)}function wm(s){let t,e,n,i,r,a,o,l,h=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,h*=2}while(a>1);return s}function co(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Tm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Em(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Am(s,t)&&(ds(s,t)&&ds(t,s)&&Cm(s,t)&&(ne(s.prev,s,t.prev)||ne(s,t.prev,t))||rr(s,t)&&ne(s.prev,s,s.next)>0&&ne(t.prev,t,t.next)>0)}function ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function rr(s,t){return s.x===t.x&&s.y===t.y}function vc(s,t,e,n){const i=Vs(ne(s,t,e)),r=Vs(ne(s,t,n)),a=Vs(ne(e,n,s)),o=Vs(ne(e,n,t));return!!(i!==r&&a!==o||i===0&&Gs(s,e,t)||r===0&&Gs(s,n,t)||a===0&&Gs(e,s,n)||o===0&&Gs(e,t,n))}function Gs(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Vs(s){return s>0?1:s<0?-1:0}function Am(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&vc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ds(s,t){return ne(s.prev,s,s.next)<0?ne(s,t,s.next)>=0&&ne(s,s.prev,t)>=0:ne(s,t,s.prev)<0||ne(s,s.next,t)<0}function Cm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function _c(s,t){const e=new ho(s.i,s.x,s.y),n=new ho(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hl(s,t,e,n){const i=new ho(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ps(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ho(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Lm(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class ns{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ns.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];ul(t),fl(n,t);let a=t.length;e.forEach(ul);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,fl(n,e[l]);const o=dm.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ul(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function fl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class is extends ye{constructor(t=new Js([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];a(h)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const M=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Pm;let x,b=!1,S,C,L,v;M&&(x=M.getSpacedPoints(c),b=!0,u=!1,S=M.computeFrenetFrames(c,!1),C=new B,L=new B,v=new B),u||(g=0,d=0,m=0,p=0);const _=o.extractPoints(h);let T=_.shape;const k=_.holes;if(!ns.isClockWise(T)){T=T.reverse();for(let J=0,st=k.length;J<st;J++){const ht=k[J];ns.isClockWise(ht)&&(k[J]=ht.reverse())}}const P=ns.triangulateShape(T,k),A=T;for(let J=0,st=k.length;J<st;J++){const ht=k[J];T=T.concat(ht)}function R(J,st,ht){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,ht)}const w=T.length,H=P.length;function G(J,st,ht){let dt,lt,Mt;const rt=J.x-st.x,ft=J.y-st.y,Tt=ht.x-J.x,Ct=ht.y-J.y,N=rt*rt+ft*ft,D=rt*Ct-ft*Tt;if(Math.abs(D)>Number.EPSILON){const it=Math.sqrt(N),gt=Math.sqrt(Tt*Tt+Ct*Ct),xt=st.x-ft/it,_t=st.y+rt/it,At=ht.x-Ct/gt,V=ht.y+Tt/gt,tt=((At-xt)*Ct-(V-_t)*Tt)/(rt*Ct-ft*Tt);dt=xt+rt*tt-J.x,lt=_t+ft*tt-J.y;const wt=dt*dt+lt*lt;if(wt<=2)return new pt(dt,lt);Mt=Math.sqrt(wt/2)}else{let it=!1;rt>Number.EPSILON?Tt>Number.EPSILON&&(it=!0):rt<-Number.EPSILON?Tt<-Number.EPSILON&&(it=!0):Math.sign(ft)===Math.sign(Ct)&&(it=!0),it?(dt=-ft,lt=rt,Mt=Math.sqrt(N)):(dt=rt,lt=ft,Mt=Math.sqrt(N/2))}return new pt(dt/Mt,lt/Mt)}const W=[];for(let J=0,st=A.length,ht=st-1,dt=J+1;J<st;J++,ht++,dt++)ht===st&&(ht=0),dt===st&&(dt=0),W[J]=G(A[J],A[ht],A[dt]);const X=[];let z,U=W.concat();for(let J=0,st=k.length;J<st;J++){const ht=k[J];z=[];for(let dt=0,lt=ht.length,Mt=lt-1,rt=dt+1;dt<lt;dt++,Mt++,rt++)Mt===lt&&(Mt=0),rt===lt&&(rt=0),z[dt]=G(ht[dt],ht[Mt],ht[rt]);X.push(z),U=U.concat(z)}for(let J=0;J<g;J++){const st=J/g,ht=d*Math.cos(st*Math.PI/2),dt=m*Math.sin(st*Math.PI/2)+p;for(let lt=0,Mt=A.length;lt<Mt;lt++){const rt=R(A[lt],W[lt],dt);K(rt.x,rt.y,-ht)}for(let lt=0,Mt=k.length;lt<Mt;lt++){const rt=k[lt];z=X[lt];for(let ft=0,Tt=rt.length;ft<Tt;ft++){const Ct=R(rt[ft],z[ft],dt);K(Ct.x,Ct.y,-ht)}}}const $=m+p;for(let J=0;J<w;J++){const st=u?R(T[J],U[J],$):T[J];b?(L.copy(S.normals[0]).multiplyScalar(st.x),C.copy(S.binormals[0]).multiplyScalar(st.y),v.copy(x[0]).add(L).add(C),K(v.x,v.y,v.z)):K(st.x,st.y,0)}for(let J=1;J<=c;J++)for(let st=0;st<w;st++){const ht=u?R(T[st],U[st],$):T[st];b?(L.copy(S.normals[J]).multiplyScalar(ht.x),C.copy(S.binormals[J]).multiplyScalar(ht.y),v.copy(x[J]).add(L).add(C),K(v.x,v.y,v.z)):K(ht.x,ht.y,f/c*J)}for(let J=g-1;J>=0;J--){const st=J/g,ht=d*Math.cos(st*Math.PI/2),dt=m*Math.sin(st*Math.PI/2)+p;for(let lt=0,Mt=A.length;lt<Mt;lt++){const rt=R(A[lt],W[lt],dt);K(rt.x,rt.y,f+ht)}for(let lt=0,Mt=k.length;lt<Mt;lt++){const rt=k[lt];z=X[lt];for(let ft=0,Tt=rt.length;ft<Tt;ft++){const Ct=R(rt[ft],z[ft],dt);b?K(Ct.x,Ct.y+x[c-1].y,x[c-1].x+ht):K(Ct.x,Ct.y,f+ht)}}}I(),F();function I(){const J=i.length/3;if(u){let st=0,ht=w*st;for(let dt=0;dt<H;dt++){const lt=P[dt];Q(lt[2]+ht,lt[1]+ht,lt[0]+ht)}st=c+g*2,ht=w*st;for(let dt=0;dt<H;dt++){const lt=P[dt];Q(lt[0]+ht,lt[1]+ht,lt[2]+ht)}}else{for(let st=0;st<H;st++){const ht=P[st];Q(ht[2],ht[1],ht[0])}for(let st=0;st<H;st++){const ht=P[st];Q(ht[0]+w*c,ht[1]+w*c,ht[2]+w*c)}}n.addGroup(J,i.length/3-J,0)}function F(){const J=i.length/3;let st=0;j(A,st),st+=A.length;for(let ht=0,dt=k.length;ht<dt;ht++){const lt=k[ht];j(lt,st),st+=lt.length}n.addGroup(J,i.length/3-J,1)}function j(J,st){let ht=J.length;for(;--ht>=0;){const dt=ht;let lt=ht-1;lt<0&&(lt=J.length-1);for(let Mt=0,rt=c+g*2;Mt<rt;Mt++){const ft=w*Mt,Tt=w*(Mt+1),Ct=st+dt+ft,N=st+lt+ft,D=st+lt+Tt,it=st+dt+Tt;Z(Ct,N,D,it)}}}function K(J,st,ht){l.push(J),l.push(st),l.push(ht)}function Q(J,st,ht){Y(J),Y(st),Y(ht);const dt=i.length/3,lt=y.generateTopUV(n,i,dt-3,dt-2,dt-1);at(lt[0]),at(lt[1]),at(lt[2])}function Z(J,st,ht,dt){Y(J),Y(st),Y(dt),Y(st),Y(ht),Y(dt);const lt=i.length/3,Mt=y.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);at(Mt[0]),at(Mt[1]),at(Mt[3]),at(Mt[1]),at(Mt[2]),at(Mt[3])}function Y(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function at(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new gc[i.type]().fromJSON(i)),new is(n,t.options)}}const Pm={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[i*3],c=t[i*3+1];return[new pt(r,a),new pt(o,l),new pt(h,c)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],m=t[i*3+2],p=t[r*3],g=t[r*3+1],M=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new pt(a,1-l),new pt(h,1-f),new pt(u,1-m),new pt(p,1-M)]:[new pt(o,1-l),new pt(c,1-f),new pt(d,1-m),new pt(g,1-M)]}};function Rm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Oo extends No{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oo(t.radius,t.detail)}}class Fo extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],f=new B,u=new B,d=[],m=[],p=[],g=[];for(let M=0;M<=n;M++){const y=[],x=M/n;let b=0;M==0&&a==0?b=.5/e:M==n&&l==Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){const C=S/e;f.x=-t*Math.cos(i+C*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(i+C*r)*Math.sin(a+x*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),p.push(u.x,u.y,u.z),g.push(C+b,1-x),y.push(h++)}c.push(y)}for(let M=0;M<n;M++)for(let y=0;y<e;y++){const x=c[M][y+1],b=c[M][y],S=c[M+1][y],C=c[M+1][y+1];(M!==0||a>0)&&d.push(x,b,C),(M!==n-1||l<Math.PI)&&d.push(b,S,C)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ei extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dm extends Ei{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._iridescence=0,this._transmission=0,this.setValues(t)}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Im extends ni{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}const Ks={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class zm{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){const f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){const d=h[f],m=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null}}}const km=new zm;class Uo{constructor(t){this.manager=t!==void 0?t:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}const mn={};class Nm extends Error{constructor(t,e){super(t),this.response=e}}class Zx extends Uo{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ks.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(mn[t]!==void 0){mn[t].push({onLoad:e,onProgress:n,onError:i});return}mn[t]=[],mn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=mn[t],f=h.body.getReader(),u=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),d=u?parseInt(u):0,m=d!==0;let p=0;const g=new ReadableStream({start(M){y();function y(){f.read().then(({done:x,value:b})=>{if(x)M.close();else{p+=b.byteLength;const S=new ProgressEvent("progress",{lengthComputable:m,loaded:p,total:d});for(let C=0,L=c.length;C<L;C++){const v=c[C];v.onProgress&&v.onProgress(S)}M.enqueue(b),y()}})}}});return new Response(g)}else throw new Nm(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o===void 0)return h.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return h.arrayBuffer().then(m=>d.decode(m))}}}).then(h=>{Ks.add(t,h);const c=mn[t];delete mn[t];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onLoad&&d.onLoad(h)}}).catch(h=>{const c=mn[t];if(c===void 0)throw this.manager.itemError(t),h;delete mn[t];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onError&&d.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Om extends Uo{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ks.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=us("img");function l(){c(),Ks.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(f){c(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Fm extends Uo{constructor(t){super(t)}load(t,e,n,i){const r=new Me,a=new Om(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Bo extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Um extends Bo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xr=new Kt,dl=new B,pl=new B;class Mc{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),Xr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ml=new Kt,Gi=new B,jr=new B;class Bm extends Mc{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gi),jr.copy(n.position),jr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(jr),n.updateMatrixWorld(),i.makeTranslation(-Gi.x,-Gi.y,-Gi.z),ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml)}}class yc extends Bo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Gm extends Mc{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vm extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Gm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hm{constructor(t,e,n=0,i=1/0){this.ray=new wo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return uo(t,this,n,e),n.sort(gl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)uo(t[i],this,n,e);return n.sort(gl),n}}function gl(s,t){return s.distance-t.distance}function uo(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,a=i.length;r<a;r++)uo(i[r],t,e,!0)}}class xl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const vl=new B,Hs=new B;class Yx{constructor(t=new B,e=new B){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){vl.subVectors(t,this.start),Hs.subVectors(this.end,this.start);const n=Hs.dot(Hs);let r=Hs.dot(vl)/n;return e&&(r=le(r,0,1)),r}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const _n=Wm();function Wm(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,i[l]=-h-1,i[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,i[l]=13,i[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(h&8388608);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Xm(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=le(s,-65504,65504),_n.floatView[0]=s;const t=_n.uint32View[0],e=t>>23&511;return _n.baseTable[e]+((t&8388607)>>_n.shiftTable[e])}function jm(s){const t=s>>10;return _n.uint32View[0]=_n.mantissaTable[_n.offsetTable[t]+(s&1023)]+_n.exponentTable[t],_n.floatView[0]}const Jx={toHalfFloat:Xm,fromHalfFloat:jm};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xo);const _l={type:"change"},qr={type:"start"},Ml={type:"end"};class qm extends ti{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:si.ROTATE,TWO:si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(V){V.addEventListener("keydown",Ct),this._domElementKeyEvents=V},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Ct),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(_l),n.update(),r=i.NONE},this.update=function(){const V=new B,tt=new Kn().setFromUnitVectors(t.up,new B(0,1,0)),wt=tt.clone().invert(),yt=new B,Lt=new Kn,Dt=2*Math.PI;return function(){const Bt=n.object.position;V.copy(Bt).sub(n.target),V.applyQuaternion(tt),o.setFromVector3(V),n.autoRotate&&r===i.NONE&&_(L()),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Ot=n.minAzimuthAngle,Wt=n.maxAzimuthAngle;return isFinite(Ot)&&isFinite(Wt)&&(Ot<-Math.PI?Ot+=Dt:Ot>Math.PI&&(Ot-=Dt),Wt<-Math.PI?Wt+=Dt:Wt>Math.PI&&(Wt-=Dt),Ot<=Wt?o.theta=Math.max(Ot,Math.min(Wt,o.theta)):o.theta=o.theta>(Ot+Wt)/2?Math.max(Ot,o.theta):Math.min(Wt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),o.radius*=h,o.radius=Math.max(n.minDistance,Math.min(n.maxDistance,o.radius)),n.enableDamping===!0?n.target.addScaledVector(c,n.dampingFactor):n.target.add(c),V.setFromSpherical(o),V.applyQuaternion(wt),Bt.copy(n.target).add(V),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,c.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),c.set(0,0,0)),h=1,f||yt.distanceToSquared(n.object.position)>a||8*(1-Lt.dot(n.object.quaternion))>a?(n.dispatchEvent(_l),yt.copy(n.object.position),Lt.copy(n.object.quaternion),f=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",it),n.domElement.removeEventListener("pointerdown",ht),n.domElement.removeEventListener("pointercancel",Mt),n.domElement.removeEventListener("wheel",Tt),n.domElement.removeEventListener("pointermove",dt),n.domElement.removeEventListener("pointerup",lt),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Ct),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const a=1e-6,o=new xl,l=new xl;let h=1;const c=new B;let f=!1;const u=new pt,d=new pt,m=new pt,p=new pt,g=new pt,M=new pt,y=new pt,x=new pt,b=new pt,S=[],C={};function L(){return 2*Math.PI/60/60*n.autoRotateSpeed}function v(){return Math.pow(.95,n.zoomSpeed)}function _(V){l.theta-=V}function T(V){l.phi-=V}const k=function(){const V=new B;return function(wt,yt){V.setFromMatrixColumn(yt,0),V.multiplyScalar(-wt),c.add(V)}}(),E=function(){const V=new B;return function(wt,yt){n.screenSpacePanning===!0?V.setFromMatrixColumn(yt,1):(V.setFromMatrixColumn(yt,0),V.crossVectors(n.object.up,V)),V.multiplyScalar(wt),c.add(V)}}(),P=function(){const V=new B;return function(wt,yt){const Lt=n.domElement;if(n.object.isPerspectiveCamera){const Dt=n.object.position;V.copy(Dt).sub(n.target);let Rt=V.length();Rt*=Math.tan(n.object.fov/2*Math.PI/180),k(2*wt*Rt/Lt.clientHeight,n.object.matrix),E(2*yt*Rt/Lt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(k(wt*(n.object.right-n.object.left)/n.object.zoom/Lt.clientWidth,n.object.matrix),E(yt*(n.object.top-n.object.bottom)/n.object.zoom/Lt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function A(V){n.object.isPerspectiveCamera?h/=V:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*V)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function R(V){n.object.isPerspectiveCamera?h*=V:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/V)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function w(V){u.set(V.clientX,V.clientY)}function H(V){y.set(V.clientX,V.clientY)}function G(V){p.set(V.clientX,V.clientY)}function W(V){d.set(V.clientX,V.clientY),m.subVectors(d,u).multiplyScalar(n.rotateSpeed);const tt=n.domElement;_(2*Math.PI*m.x/tt.clientHeight),T(2*Math.PI*m.y/tt.clientHeight),u.copy(d),n.update()}function X(V){x.set(V.clientX,V.clientY),b.subVectors(x,y),b.y>0?A(v()):b.y<0&&R(v()),y.copy(x),n.update()}function z(V){g.set(V.clientX,V.clientY),M.subVectors(g,p).multiplyScalar(n.panSpeed),P(M.x,M.y),p.copy(g),n.update()}function U(V){V.deltaY<0?R(v()):V.deltaY>0&&A(v()),n.update()}function $(V){let tt=!1;switch(V.code){case n.keys.UP:V.ctrlKey||V.metaKey||V.shiftKey?T(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(0,n.keyPanSpeed),tt=!0;break;case n.keys.BOTTOM:V.ctrlKey||V.metaKey||V.shiftKey?T(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(0,-n.keyPanSpeed),tt=!0;break;case n.keys.LEFT:V.ctrlKey||V.metaKey||V.shiftKey?_(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(n.keyPanSpeed,0),tt=!0;break;case n.keys.RIGHT:V.ctrlKey||V.metaKey||V.shiftKey?_(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(-n.keyPanSpeed,0),tt=!0;break}tt&&(V.preventDefault(),n.update())}function I(){if(S.length===1)u.set(S[0].pageX,S[0].pageY);else{const V=.5*(S[0].pageX+S[1].pageX),tt=.5*(S[0].pageY+S[1].pageY);u.set(V,tt)}}function F(){if(S.length===1)p.set(S[0].pageX,S[0].pageY);else{const V=.5*(S[0].pageX+S[1].pageX),tt=.5*(S[0].pageY+S[1].pageY);p.set(V,tt)}}function j(){const V=S[0].pageX-S[1].pageX,tt=S[0].pageY-S[1].pageY,wt=Math.sqrt(V*V+tt*tt);y.set(0,wt)}function K(){n.enableZoom&&j(),n.enablePan&&F()}function Q(){n.enableZoom&&j(),n.enableRotate&&I()}function Z(V){if(S.length==1)d.set(V.pageX,V.pageY);else{const wt=At(V),yt=.5*(V.pageX+wt.x),Lt=.5*(V.pageY+wt.y);d.set(yt,Lt)}m.subVectors(d,u).multiplyScalar(n.rotateSpeed);const tt=n.domElement;_(2*Math.PI*m.x/tt.clientHeight),T(2*Math.PI*m.y/tt.clientHeight),u.copy(d)}function Y(V){if(S.length===1)g.set(V.pageX,V.pageY);else{const tt=At(V),wt=.5*(V.pageX+tt.x),yt=.5*(V.pageY+tt.y);g.set(wt,yt)}M.subVectors(g,p).multiplyScalar(n.panSpeed),P(M.x,M.y),p.copy(g)}function at(V){const tt=At(V),wt=V.pageX-tt.x,yt=V.pageY-tt.y,Lt=Math.sqrt(wt*wt+yt*yt);x.set(0,Lt),b.set(0,Math.pow(x.y/y.y,n.zoomSpeed)),A(b.y),y.copy(x)}function J(V){n.enableZoom&&at(V),n.enablePan&&Y(V)}function st(V){n.enableZoom&&at(V),n.enableRotate&&Z(V)}function ht(V){n.enabled!==!1&&(S.length===0&&(n.domElement.setPointerCapture(V.pointerId),n.domElement.addEventListener("pointermove",dt),n.domElement.addEventListener("pointerup",lt)),gt(V),V.pointerType==="touch"?N(V):rt(V))}function dt(V){n.enabled!==!1&&(V.pointerType==="touch"?D(V):ft(V))}function lt(V){xt(V),S.length===0&&(n.domElement.releasePointerCapture(V.pointerId),n.domElement.removeEventListener("pointermove",dt),n.domElement.removeEventListener("pointerup",lt)),n.dispatchEvent(Ml),r=i.NONE}function Mt(V){xt(V)}function rt(V){let tt;switch(V.button){case 0:tt=n.mouseButtons.LEFT;break;case 1:tt=n.mouseButtons.MIDDLE;break;case 2:tt=n.mouseButtons.RIGHT;break;default:tt=-1}switch(tt){case ii.DOLLY:if(n.enableZoom===!1)return;H(V),r=i.DOLLY;break;case ii.ROTATE:if(V.ctrlKey||V.metaKey||V.shiftKey){if(n.enablePan===!1)return;G(V),r=i.PAN}else{if(n.enableRotate===!1)return;w(V),r=i.ROTATE}break;case ii.PAN:if(V.ctrlKey||V.metaKey||V.shiftKey){if(n.enableRotate===!1)return;w(V),r=i.ROTATE}else{if(n.enablePan===!1)return;G(V),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(qr)}function ft(V){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;W(V);break;case i.DOLLY:if(n.enableZoom===!1)return;X(V);break;case i.PAN:if(n.enablePan===!1)return;z(V);break}}function Tt(V){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(V.preventDefault(),n.dispatchEvent(qr),U(V),n.dispatchEvent(Ml))}function Ct(V){n.enabled===!1||n.enablePan===!1||$(V)}function N(V){switch(_t(V),S.length){case 1:switch(n.touches.ONE){case si.ROTATE:if(n.enableRotate===!1)return;I(),r=i.TOUCH_ROTATE;break;case si.PAN:if(n.enablePan===!1)return;F(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case si.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;K(),r=i.TOUCH_DOLLY_PAN;break;case si.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Q(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(qr)}function D(V){switch(_t(V),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;Z(V),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Y(V),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;J(V),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;st(V),n.update();break;default:r=i.NONE}}function it(V){n.enabled!==!1&&V.preventDefault()}function gt(V){S.push(V)}function xt(V){delete C[V.pointerId];for(let tt=0;tt<S.length;tt++)if(S[tt].pointerId==V.pointerId){S.splice(tt,1);return}}function _t(V){let tt=C[V.pointerId];tt===void 0&&(tt=new pt,C[V.pointerId]=tt),tt.set(V.pageX,V.pageY)}function At(V){const tt=V.pointerId===S[0].pointerId?S[1]:S[0];return C[tt.pointerId]}n.domElement.addEventListener("contextmenu",it),n.domElement.addEventListener("pointerdown",ht),n.domElement.addEventListener("pointercancel",Mt),n.domElement.addEventListener("wheel",Tt,{passive:!1}),this.update()}}class $m extends uc{constructor(){super();const t=new Ke;t.deleteAttribute("uv");const e=new Ei({side:Re}),n=new Ei,i=new yc(16777215,5,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Jt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Jt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Jt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const h=new Jt(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const c=new Jt(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const f=new Jt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const u=new Jt(t,vi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new Jt(t,vi(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const m=new Jt(t,vi(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const p=new Jt(t,vi(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const g=new Jt(t,vi(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const M=new Jt(t,vi(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function vi(s){const t=new gs;return t.color.setScalar(s),t}class Zm{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ym=new Ao(-1,1,1,-1,0,1),Go=new ye;Go.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3));Go.setAttribute("uv",new Qt([0,2,0,0,2,0],2));class bc{constructor(t){this._mesh=new Jt(Go,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ym)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Jm{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}dot4(t,e,n,i,r){return t[0]*e+t[1]*n+t[2]*i+t[3]*r}noise(t,e){let n,i,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),h=Math.floor(e+o),c=(3-Math.sqrt(3))/6,f=(l+h)*c,u=l-f,d=h-f,m=t-u,p=e-d;let g,M;m>p?(g=1,M=0):(g=0,M=1);const y=m-g+c,x=p-M+c,b=m-1+2*c,S=p-1+2*c,C=l&255,L=h&255,v=this.perm[C+this.perm[L]]%12,_=this.perm[C+g+this.perm[L+M]]%12,T=this.perm[C+1+this.perm[L+1]]%12;let k=.5-m*m-p*p;k<0?n=0:(k*=k,n=k*k*this.dot(this.grad3[v],m,p));let E=.5-y*y-x*x;E<0?i=0:(E*=E,i=E*E*this.dot(this.grad3[_],y,x));let P=.5-b*b-S*S;return P<0?r=0:(P*=P,r=P*P*this.dot(this.grad3[T],b,S)),70*(n+i+r)}noise3d(t,e,n){let i,r,a,o;const h=(t+e+n)*.3333333333333333,c=Math.floor(t+h),f=Math.floor(e+h),u=Math.floor(n+h),d=1/6,m=(c+f+u)*d,p=c-m,g=f-m,M=u-m,y=t-p,x=e-g,b=n-M;let S,C,L,v,_,T;y>=x?x>=b?(S=1,C=0,L=0,v=1,_=1,T=0):y>=b?(S=1,C=0,L=0,v=1,_=0,T=1):(S=0,C=0,L=1,v=1,_=0,T=1):x<b?(S=0,C=0,L=1,v=0,_=1,T=1):y<b?(S=0,C=1,L=0,v=0,_=1,T=1):(S=0,C=1,L=0,v=1,_=1,T=0);const k=y-S+d,E=x-C+d,P=b-L+d,A=y-v+2*d,R=x-_+2*d,w=b-T+2*d,H=y-1+3*d,G=x-1+3*d,W=b-1+3*d,X=c&255,z=f&255,U=u&255,$=this.perm[X+this.perm[z+this.perm[U]]]%12,I=this.perm[X+S+this.perm[z+C+this.perm[U+L]]]%12,F=this.perm[X+v+this.perm[z+_+this.perm[U+T]]]%12,j=this.perm[X+1+this.perm[z+1+this.perm[U+1]]]%12;let K=.6-y*y-x*x-b*b;K<0?i=0:(K*=K,i=K*K*this.dot3(this.grad3[$],y,x,b));let Q=.6-k*k-E*E-P*P;Q<0?r=0:(Q*=Q,r=Q*Q*this.dot3(this.grad3[I],k,E,P));let Z=.6-A*A-R*R-w*w;Z<0?a=0:(Z*=Z,a=Z*Z*this.dot3(this.grad3[F],A,R,w));let Y=.6-H*H-G*G-W*W;return Y<0?o=0:(Y*=Y,o=Y*Y*this.dot3(this.grad3[j],H,G,W)),32*(i+r+a+o)}noise4d(t,e,n,i){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let c,f,u,d,m;const p=(t+e+n+i)*l,g=Math.floor(t+p),M=Math.floor(e+p),y=Math.floor(n+p),x=Math.floor(i+p),b=(g+M+y+x)*h,S=g-b,C=M-b,L=y-b,v=x-b,_=t-S,T=e-C,k=n-L,E=i-v,P=_>T?32:0,A=_>k?16:0,R=T>k?8:0,w=_>E?4:0,H=T>E?2:0,G=k>E?1:0,W=P+A+R+w+H+G,X=a[W][0]>=3?1:0,z=a[W][1]>=3?1:0,U=a[W][2]>=3?1:0,$=a[W][3]>=3?1:0,I=a[W][0]>=2?1:0,F=a[W][1]>=2?1:0,j=a[W][2]>=2?1:0,K=a[W][3]>=2?1:0,Q=a[W][0]>=1?1:0,Z=a[W][1]>=1?1:0,Y=a[W][2]>=1?1:0,at=a[W][3]>=1?1:0,J=_-X+h,st=T-z+h,ht=k-U+h,dt=E-$+h,lt=_-I+2*h,Mt=T-F+2*h,rt=k-j+2*h,ft=E-K+2*h,Tt=_-Q+3*h,Ct=T-Z+3*h,N=k-Y+3*h,D=E-at+3*h,it=_-1+4*h,gt=T-1+4*h,xt=k-1+4*h,_t=E-1+4*h,At=g&255,V=M&255,tt=y&255,wt=x&255,yt=o[At+o[V+o[tt+o[wt]]]]%32,Lt=o[At+X+o[V+z+o[tt+U+o[wt+$]]]]%32,Dt=o[At+I+o[V+F+o[tt+j+o[wt+K]]]]%32,Rt=o[At+Q+o[V+Z+o[tt+Y+o[wt+at]]]]%32,Bt=o[At+1+o[V+1+o[tt+1+o[wt+1]]]]%32;let Ot=.6-_*_-T*T-k*k-E*E;Ot<0?c=0:(Ot*=Ot,c=Ot*Ot*this.dot4(r[yt],_,T,k,E));let Wt=.6-J*J-st*st-ht*ht-dt*dt;Wt<0?f=0:(Wt*=Wt,f=Wt*Wt*this.dot4(r[Lt],J,st,ht,dt));let q=.6-lt*lt-Mt*Mt-rt*rt-ft*ft;q<0?u=0:(q*=q,u=q*q*this.dot4(r[Dt],lt,Mt,rt,ft));let ot=.6-Tt*Tt-Ct*Ct-N*N-D*D;ot<0?d=0:(ot*=ot,d=ot*ot*this.dot4(r[Rt],Tt,Ct,N,D));let mt=.6-it*it-gt*gt-xt*xt-_t*_t;return mt<0?m=0:(mt*=mt,m=mt*mt*this.dot4(r[Bt],it,gt,xt,_t)),27*(c+f+u+d+m)}}const Ws={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new pt},cameraProjectionMatrix:{value:new Kt},cameraInverseProjectionMatrix:{value:new Kt},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},js={uniforms:{tDiffuse:{value:null},resolution:{value:new pt}},vertexShader:`varying vec2 vUv;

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

		}`},$r={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xn extends Zm{constructor(t,e,n,i){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=e,this.scene=t,this.kernelRadius=8,this.kernelSize=32,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(),this.generateRandomKernelRotations();const r=new hc;r.format=Jn,r.type=qn,this.beautyRenderTarget=new Xe(this.width,this.height),this.normalRenderTarget=new Xe(this.width,this.height,{minFilter:ce,magFilter:ce,depthTexture:r}),this.ssaoRenderTarget=new Xe(this.width,this.height),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new We({defines:Object.assign({},Ws.defines),uniforms:Yi.clone(Ws.uniforms),vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,blending:_e}),this.ssaoMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Im,this.normalMaterial.blending=_e,this.blurMaterial=new We({defines:Object.assign({},js.defines),uniforms:Yi.clone(js.uniforms),vertexShader:js.vertexShader,fragmentShader:js.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new We({defines:Object.assign({},Xs.defines),uniforms:Yi.clone(Xs.uniforms),vertexShader:Xs.vertexShader,fragmentShader:Xs.fragmentShader,blending:_e}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new We({uniforms:Yi.clone($r.uniforms),vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Mo,blendDst:Zs,blendEquation:vn,blendSrcAlpha:Gl,blendDstAlpha:Zs,blendEquationAlpha:vn}),this.fsQuad=new bc(null),this.originalClearColor=new Ht}dispose(){this.beautyRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(t,e){switch(t.capabilities.isWebGL2===!1&&(this.noiseTexture.format=jl),t.setRenderTarget(this.beautyRenderTarget),t.clear(),t.render(this.scene,this.camera),this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case xn.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Beauty:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Depth:this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=_o,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,r=e.clearAlpha||r,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.beautyRenderTarget.setSize(t,e),this.ssaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.blurRenderTarget.setSize(t,e),this.ssaoMaterial.uniforms.resolution.value.set(t,e),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(t,e)}generateSampleKernel(){const t=this.kernelSize,e=this.kernel;for(let n=0;n<t;n++){const i=new B;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let r=n/t;r=ro.lerp(.1,1,r*r),i.multiplyScalar(r),e.push(i)}}generateRandomKernelRotations(){const n=new Jm,i=4*4,r=new Float32Array(i);for(let a=0;a<i;a++){const o=Math.random()*2-1,l=Math.random()*2-1,h=0;r[a]=n.noise3d(o,l,h)}this.noiseTexture=new fc(r,4,4,ql,Pn),this.noiseTexture.wrapS=In,this.noiseTexture.wrapT=In,this.noiseTexture.needsUpdate=!0}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const i=e.get(n);n.visible=i}),e.clear()}}xn.OUTPUT={Default:0,SSAO:1,Blur:2,Beauty:3,Depth:4,Normal:5};const Sc=(s=0)=>{const t=s*Math.PI/180;return[Math.sin(t),-Math.cos(t)]};let zt=Math.random;function Km(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const wc=s=>{const t=new fc(new Uint8Array([s,s,s,255]),1,1);return t.needsUpdate=!0,t},Tc=wc(255);Tc.encoding=Zt;const Qm=wc(128),yl=new WeakMap,Oe={planks:1101,siding:1102,plaster:1103,ground:1104,concrete:1105,woodBoards:1106,tile:1107,plankBump:1108,plankRough:1109,cloth:1110,grain:1111},bl=1/(8*.303);class Wn{constructor(t){It(this,"lib",{});It(this,"sidingTex");It(this,"sidingMats",new Map);It(this,"custom",new Map);It(this,"plankTex");It(this,"plasterBump");It(this,"plankBump");It(this,"plankRough");It(this,"clothBump");It(this,"grainTex");It(this,"variantMats",new Map);It(this,"photo",null);It(this,"tileSet");It(this,"plankMats",new Set);It(this,"defaults",new Map);It(this,"accentMat");this.renderer=t;const e=Wn.std;this.plankTex=this.canvasTex(1024,1024,tg,Oe.planks),this.plankTex.repeat.set(bl,bl),this.plankBump=this.linearTex(1024,1024,eg,Oe.plankBump),this.plankRough=this.linearTex(512,512,ng,Oe.plankRough),this.clothBump=this.linearTex(1024,1024,sg,Oe.cloth),this.clothBump.repeat.set(1/Sl,1/Sl),this.grainTex=this.canvasTex(256,1024,wl,Oe.grain),this.loadPhotoTextures(),this.sidingTex=this.canvasTex(64,8,ag,Oe.siding);const n=this.plasterBump=this.noiseTex(256,110,150,40,Oe.plaster);this.tileSet={color:this.canvasTex(1024,1024,rg,Oe.tile),bump:this.linearTex(1024,1024,og,Oe.tile)},n.encoding=an,n.repeat.set(3,3);const i=this.noiseTex(256,218,255,120,Oe.ground);i.repeat.set(20,20);const r=this.noiseTex(256,228,255,80,Oe.concrete);r.repeat.set(2,2);const a=this.canvasTex(256,256,lg,Oe.woodBoards);Object.assign(this.lib,{ext:e(13882835),lining:e(15987180,{roughness:.9,envMapIntensity:.4,bumpMap:this.clothBump,bumpScale:Bn}),floor:this.floorMaterial(12556908,.42),tread:e(11766108,{roughness:.6,map:this.plankTex}),ceil:e(16184817,{roughness:.95}),whiteBoard:e(16184817,{roughness:.95}),roof:e(3948097,{roughness:.6}),found:e(9342860,{map:r}),glass:new Ei({color:10468556,transparent:!0,opacity:.22,roughness:.02,metalness:.25,envMapIntensity:2.2,depthWrite:!1}),frame:e(14606301,{roughness:.5}),frosted:new Ei({color:13622752,transparent:!0,opacity:.45,roughness:.55,metalness:.1,depthWrite:!1}),door:e(6965812,{roughness:.55,map:this.grainTex}),steel:e(3026995,{roughness:.45,metalness:.3}),flatSteel:e(2303015,{roughness:.45,metalness:.35}),white:e(16053490,{roughness:.3}),lamp:new gs({color:16774884}),rug:e(12169635,{roughness:1}),cushion:e(9211782),wood:e(12886650,{roughness:.55,map:this.canvasTex(256,1024,(o,l,h)=>{wl(o,l,h),o.fillStyle="rgba(255,255,255,0.7)",o.fillRect(0,0,l,h)},Oe.grain)}),upholstery:e(9276035,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),upholsteryDark:e(8091761,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),woodExt:e(16777215,{map:a,roughness:.75}),fabric:e(11117722,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),bed:e(15921386,{roughness:.9,bumpMap:this.clothBump,bumpScale:Bn}),black:e(1908256,{roughness:.4}),tile:e(14868182,{roughness:.38}),alu:e(13224909,{roughness:.4,metalness:.4}),concrete:e(11119270,{roughness:.95,map:r}),grass:e(9085548,{roughness:1,map:i}),gravel:e(11770746,{roughness:1,map:i}),asphalt:e(4540493,{roughness:.95,map:i}),road:e(5593181,{roughness:.95,map:i}),leaf:e(6984783),trunk:e(7032633),stainless:e(9409173,{roughness:.25,metalness:.6})}),this.useTile(this.lib.tile)}floorMaterial(t,e){const n=new Dm({color:t,map:this.plankTex,bumpMap:this.plankBump,bumpScale:.0016,roughnessMap:this.plankRough,roughness:Math.min(1,e*1.25),clearcoat:.35,clearcoatRoughness:.22,envMapIntensity:.75});return this.plankMats.add(n),this.photo&&this.usePhotoWood(n),n}loadPhotoTextures(){const t=new Fm,e="./textures/",n=(i,r)=>t.loadAsync(e+i).then(a=>(a.wrapS=a.wrapT=In,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=r?Zt:an,a));Promise.all([n("tex-wood-color.jpg",!0),n("tex-wood-normal.jpg",!1),n("tex-wood-rough.jpg",!1)]).then(([i,r,a])=>{i.repeat.set(1/3.6,1/3.6),this.photo={woodColor:i,woodNormal:r,woodRough:a},this.plankMats.forEach(o=>this.usePhotoWood(o))}).catch(i=>console.warn("写真の質感を読み込めなかったので、計算で作った模様を使います",i))}usePhotoWood(t){const e=this.photo;Object.assign(t,{map:e.woodColor,normalMap:e.woodNormal,roughnessMap:e.woodRough,bumpMap:null}),t.normalScale.set(.6,.6),t.needsUpdate=!0}useTile(t,e=.3,n=.3){const i=r=>{const a=r.clone();return a.needsUpdate=!0,a.repeat.set(1/(4*e),1/(4*n)),a};Object.assign(t,{map:i(this.tileSet.color),bumpMap:i(this.tileSet.bump),bumpScale:ig,normalMap:null,roughnessMap:null}),t.needsUpdate=!0}evenOut(t){var i,r,a,o;const e=t;if(e.type!=="MeshStandardMaterial"||e.transparent||e.normalMap||e.roughnessMap)return;const n=`${(i=e.map)==null?void 0:i.uuid}|${(r=e.bumpMap)==null?void 0:r.uuid}`;if(e.bumpMap||(e.bumpMap=Qm),!e.map||e.map.userData.blank){let l=yl.get(e);l||yl.set(e,l=Tc.clone()),l.userData.blank=!0;for(const h of["repeat","offset","center"])l[h].copy(e.bumpMap[h]);l.rotation=e.bumpMap.rotation,l.wrapS=e.bumpMap.wrapS,l.wrapT=e.bumpMap.wrapT,e.map=l}`${(a=e.map)==null?void 0:a.uuid}|${(o=e.bumpMap)==null?void 0:o.uuid}`!==n&&(e.needsUpdate=!0)}static std(t,e={}){return new Ei(Object.assign({color:t,roughness:.85,metalness:0,envMapIntensity:.3},e))}get(t,e="white"){if(t==null)return this.lib[e];if(typeof t=="string"){const r=this.lib[t];return r||console.warn("未登録の材質:",t),r??this.lib[e]}const n=JSON.stringify(t);let i=this.custom.get(n);return i||(i=Wn.std(t.color,{roughness:t.roughness??.85,metalness:t.metalness??0,side:t.side==="double"?Mn:wn}),this.custom.set(n,i)),i}siding(t){const e=Math.round(t*20)/20;let n=this.sidingMats.get(e);if(!n){const i=this.sidingTex.clone();i.needsUpdate=!0,i.repeat.set(Math.max(1,e/.42),1),n=Wn.std(this.lib.ext.color.getHex(),{map:i,bumpMap:i,bumpScale:.012,roughness:.55}),this.sidingMats.set(e,n)}return n}sidingWorld(){let t=this.sidingMats.get(-1);if(!t){const e=this.sidingTex.clone();e.needsUpdate=!0,e.wrapS=e.wrapT=In,e.repeat.set(1/.42,1),t=Wn.std(this.lib.ext.color.getHex(),{map:e,bumpMap:e,bumpScale:.012,roughness:.55}),this.sidingMats.set(-1,t)}return t}setCeilingColor(t){this.lib.ceil.color.set(t)}setRoofColor(t){this.lib.roof.color.set(t)}accent(){return this.accentMat||(this.accentMat=this.sidingWorld().clone()),this.accentMat}setAccentColor(t){this.accent().color.set(t)}setExteriorColor(t){this.lib.ext.color.set(t),this.sidingMats.forEach(e=>e.color.set(t))}variantMaterial(t,e){let n=this.variantMats.get(t);return n||(n=e.pattern==="planks"?this.floorMaterial(Zr(e.color).getHex(),e.roughness??.45):Wn.std(Zr(e.color).getHex(),{roughness:e.roughness??.6,envMapIntensity:.5}),this.dress(n,e),this.variantMats.set(t,n)),n}resetLibrary(){for(const[t,e]of this.defaults){const n=this.lib[t];n.color.setHex(e.color),n.roughness=e.roughness,n.bumpMap=e.bumpMap,n.map=e.map,n.needsUpdate=!0,this.evenOut(n)}}applyToLibrary(t,e){const n=this.lib[t];this.defaults.has(t)||this.defaults.set(t,{color:n.color.getHex(),roughness:n.roughness,bumpMap:n.bumpMap,map:n.map}),n.color.copy(Zr(e.color)),n.roughness=e.roughness??n.roughness,t==="lining"&&(n.bumpMap=e.pattern==="cloth"?this.clothBump:null,n.bumpScale=Bn,n.normalMap=null),t==="door"&&(n.map=e.pattern==="woodgrain"?this.grainTex:null),n.needsUpdate=!0,this.evenOut(n)}dress(t,e){if(e.pattern!=="planks")if(e.pattern==="tile"){const[n,i]=e.size??[.3,.3];this.useTile(t,n,i)}else e.pattern==="cloth"?(t.bumpMap=this.clothBump,t.bumpScale=Bn):e.pattern==="woodgrain"&&(t.map=this.grainTex)}setFloorColor(t){this.lib.floor.color.set(t)}canvasTex(t,e,n,i){const r=document.createElement("canvas");r.width=t,r.height=e,zt=Km(i),n(r.getContext("2d"),t,e),zt=Math.random;const a=new Ro(r);return a.wrapS=a.wrapT=In,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=Zt,a}linearTex(t,e,n,i){const r=this.canvasTex(t,e,n,i);return r.encoding=an,r}noiseTex(t,e,n,i,r){return this.canvasTex(t,t,(a,o,l)=>{const h=a.createImageData(o,l);for(let c=0;c<o*l;c++){const f=e+zt()*(n-e);h.data[c*4]=h.data[c*4+1]=h.data[c*4+2]=f,h.data[c*4+3]=255}a.putImageData(h,0,0);for(let c=0;c<i;c++){const f=zt()*o,u=zt()*l,d=8+zt()*o/6,m=zt()<.5,p=a.createRadialGradient(f,u,0,f,u,d);p.addColorStop(0,m?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),p.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=p,a.fillRect(f-d,u-d,d*2,d*2)}},r)}}function tg(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360,a=196+Math.floor(zt()*44);s.fillStyle=`rgb(${a},${a},${a})`,s.fillRect(i,n*128,r,128);for(let o=0;o<26;o++){const l=n*128+4+zt()*120,h=.03+zt()*.07;s.strokeStyle=`rgba(60,40,20,${h})`,s.lineWidth=.6+zt()*1.6,s.beginPath(),s.moveTo(i,l);for(let c=0;c<=r;c+=40)s.lineTo(i+c,l+Math.sin((c+o*37)/(60+o*3))*2.2);s.stroke()}s.fillStyle="rgba(0,0,0,.2)",s.fillRect(i,n*128,3,128),i+=r}s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,n*128,1024,3)}}function Zr(s){return new Ht(s).convertSRGBToLinear()}function Ec(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360;s(i,n*128,r,n),i+=r}}}function eg(s){s.fillStyle="rgb(200,200,200)",s.fillRect(0,0,1024,1024),Ec((t,e,n)=>{for(let i=0;i<18;i++){const r=e+6+zt()*116;s.strokeStyle=`rgba(0,0,0,${.05+zt()*.08})`,s.lineWidth=.8+zt()*1.5,s.beginPath(),s.moveTo(t,r);for(let a=0;a<=n;a+=40)s.lineTo(t+a,r+Math.sin((a+i*41)/(55+i*4))*2);s.stroke()}s.fillStyle="rgb(70,70,70)",s.fillRect(t,e,3,128),s.fillRect(t,e,n,3)})}function ng(s,t,e){const n=t/1024;s.scale(n,n),Ec((i,r,a)=>{const o=175+Math.floor(zt()*55);s.fillStyle=`rgb(${o},${o},${o})`,s.fillRect(i,r,a,128);for(let l=0;l<10;l++)s.fillStyle=`rgba(255,255,255,${.04+zt()*.06})`,s.fillRect(i,r+zt()*128,a,1+zt()*2)})}const Sl=.3,Bn=9e-4,ig=.0035;function sg(s,t,e){s.fillStyle="rgb(128,128,128)",s.fillRect(0,0,t,e);const n=3;for(let i=0;i<e;i+=n)s.fillStyle=`rgba(255,255,255,${.05+zt()*.1})`,s.fillRect(0,i,t,1+(zt()<.15?1:0));for(let i=0;i<t;i+=n)s.fillStyle=`rgba(0,0,0,${.04+zt()*.09})`,s.fillRect(i,0,1+(zt()<.15?1:0),e);for(let i=0;i<2600;i++){const r=zt()*t,a=zt()*e,o=4+zt()*18,l=zt()<.5;s.fillStyle=zt()<.5?`rgba(255,255,255,${.06+zt()*.1})`:`rgba(0,0,0,${.06+zt()*.1})`,s.fillRect(r,a,l?o:1.5,l?1.5:o)}for(let i=0;i<40;i++){const r=zt()*t,a=zt()*e,o=40+zt()*160,l=s.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,zt()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.05)"),l.addColorStop(1,"rgba(128,128,128,0)"),s.fillStyle=l,s.fillRect(r-o,a-o,o*2,o*2)}}function rg(s,t,e){const i=t/4,r=3;s.fillStyle="rgb(196,194,190)",s.fillRect(0,0,t,e);for(let a=0;a<4;a++)for(let o=0;o<4;o++){const l=o*i+r/2,h=a*i+r/2,c=i-r,f=238+Math.floor((zt()-.5)*10);s.save(),s.beginPath(),s.rect(l,h,c,c),s.clip(),s.fillStyle=`rgb(${f},${f-1},${f-3})`,s.fillRect(l,h,c,c);for(let u=0;u<14;u++){const d=l+zt()*c,m=h+zt()*c,p=20+zt()*90,g=s.createRadialGradient(d,m,0,d,m,p);g.addColorStop(0,zt()<.6?"rgba(120,112,100,.045)":"rgba(255,255,255,.07)"),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.fillRect(d-p,m-p,p*2,p*2)}for(let u=0;u<500;u++)s.fillStyle=zt()<.5?`rgba(90,85,78,${.05+zt()*.1})`:`rgba(255,255,255,${.1+zt()*.15})`,s.fillRect(l+zt()*c,h+zt()*c,1+zt()*1.5,1+zt()*1.5);s.strokeStyle="rgba(0,0,0,.08)",s.lineWidth=2,s.strokeRect(l+1,h+1,c-2,c-2),s.restore()}}function og(s,t,e){const i=t/4,r=3,a=4;s.fillStyle="rgb(40,40,40)",s.fillRect(0,0,t,e);for(let o=0;o<4;o++)for(let l=0;l<4;l++){const h=l*i+r/2,c=o*i+r/2,f=i-r;for(let u=0;u<=a;u++){const d=Math.round(120+135*u/a);s.fillStyle=`rgb(${d},${d},${d})`,s.fillRect(h+u,c+u,f-2*u,f-2*u)}}}function wl(s,t,e){s.fillStyle="rgb(225,225,225)",s.fillRect(0,0,t,e);for(let n=0;n<70;n++){const i=zt()*t,r=2+zt()*6,a=80+zt()*160;s.strokeStyle=`rgba(60,40,25,${.05+zt()*.12})`,s.lineWidth=.6+zt()*2.2,s.beginPath();for(let o=0;o<=e;o+=16)s.lineTo(i+Math.sin(o/a+n)*r,o);s.stroke()}}function ag(s,t,e){s.fillStyle="#fff",s.fillRect(0,0,t,e),s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,0,3,e),s.fillStyle="rgba(255,255,255,1)",s.fillRect(3,0,2,e),s.fillStyle="rgba(0,0,0,.05)",s.fillRect(32,0,1,e)}function lg(s){for(let t=0;t<8;t++){const e=120+Math.floor(zt()*40);s.fillStyle=`rgb(${e+60},${e+20},${e-20})`,s.fillRect(0,t*32,256,32),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(0,t*32,256,2),s.fillStyle="rgba(0,0,0,.06)";for(let n=0;n<6;n++)s.fillRect(0,t*32+5+n*4+zt()*3,256,1)}}const Vi=new B;function Ve(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Vi.copy(t),Vi[n]=0,Vi.normalize();const h=.5*a/(a+o),c=1-Vi.angleTo(s)/l;return Math.sign(Vi[e])===1?c*h:o/(a+o)+h+h*(1-c)}class cg extends Ke{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new B,l=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=c.length/6,m=new B,p=.5/i;for(let g=0,M=0;g<c.length;g+=3,M+=2)switch(o.fromArray(c,g),l.copy(o),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),c[g+0]=h.x*Math.sign(o.x)+l.x*r,c[g+1]=h.y*Math.sign(o.y)+l.y*r,c[g+2]=h.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[M+0]=Ve(m,l,"z","y",r,n),u[M+1]=1-Ve(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[M+0]=1-Ve(m,l,"z","y",r,n),u[M+1]=1-Ve(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[M+0]=1-Ve(m,l,"x","z",r,t),u[M+1]=Ve(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[M+0]=1-Ve(m,l,"x","z",r,t),u[M+1]=1-Ve(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[M+0]=1-Ve(m,l,"x","y",r,t),u[M+1]=1-Ve(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[M+0]=Ve(m,l,"x","y",r,t),u[M+1]=1-Ve(m,l,"y","x",r,e);break}}}class hg{constructor(t,e){It(this,"root",new Ze);It(this,"doors",[]);It(this,"layers",new Map);It(this,"labelGroups",new Map);It(this,"pieces",new Map);It(this,"elev",new Map);this.model=t,this.M=e,t.levels.forEach(n=>this.elev.set(n.id,n.elevation)),t.layers.forEach(n=>this.layer(n.id))}build(){var e,n,i,r,a;const t=this.model;return t.slabs.forEach(o=>this.slab(o)),t.walls.forEach(o=>this.wall(o)),(e=t.profileWalls)==null||e.forEach(o=>this.profileWall(o)),(n=t.stairs)==null||n.forEach(o=>this.flight(o)),(i=t.rails)==null||i.forEach(o=>this.rail(o)),(r=t.primitives)==null||r.forEach(o=>this.primitive(o)),(a=t.lights)==null||a.forEach(o=>{const l=new yc(o.color??16769728,o.intensity,o.distance??8,o.decay??1.8);l.position.set(o.at[0],this.y(o.level)+o.at[1],o.at[2]),(o.layer?this.layer(o.layer):this.root).add(l)}),this.makeLabels(),this}makeLabels(){this.labelGroups.forEach(t=>t.clear());for(const t of this.model.rooms){const e=this.model.levels.find(i=>i.id===t.level);if(!e)continue;let n=this.labelGroups.get(t.level);n||(n=new Ze,n.visible=!1,this.labelGroups.set(t.level,n),this.root.add(n)),t.name&&n.add(dg(t.name,t.sub??"",t.label[0],t.label[1],e.elevation+2.6,t.labelSize??1.2))}}layer(t){let e=this.layers.get(t);return e||(e=new Ze,e.name=t,this.layers.set(t,e),this.root.add(e)),e}y(t){return t?this.elev.get(t)??0:0}mesh(t,e,n,i=!0){const r=new Jt(e,n);return r.castShadow=i,r.receiveShadow=!0,t.add(r),r}boxR(t,e,n,i,r,a,o,l,h=!0){const c=this.mesh(t,new Ke(Math.abs(n-e),Math.abs(r-i),Math.abs(o-a)),l,h);return c.position.set((e+n)/2,(i+r)/2,(a+o)/2),c}plate(t,e,n,i,r,a){const o=new B(...e),l=new B(...n),h=l.clone().sub(o),c=h.length();h.normalize();const f=new B(h.x,0,h.z).normalize(),u=new B(-f.z,0,f.x),d=new B().crossVectors(u,h).normalize(),m=this.mesh(t,new Ke(c,i,r),a);return m.quaternion.setFromRotationMatrix(new Kt().makeBasis(h,d,u)),m.position.copy(o.add(l).multiplyScalar(.5).sub(d.multiplyScalar(i/2))),m}slab(t){const e=fg(t.polygon,t.holes),n=new is(e,{depth:t.thickness,bevelEnabled:!1});n.rotateX(-Math.PI/2);const i=this.mesh(this.layer(t.layer),n,this.M.get(t.material));i.position.y=this.y(t.level)+t.y,t.tag&&(i.userData={tag:t.tag,tagLabel:t.tagLabel??t.tag})}wallFrame(t,e,n,i){const r=n[0]-e[0],a=n[1]-e[1],o=new Ze;return o.position.set(e[0],i,e[1]),o.rotation.y=-Math.atan2(a,r),this.layer(t).add(o),{g:o,L:Math.hypot(r,a)}}wall(t){var S,C;const e=this.y(t.level)+(t.base??0),{g:n,L:i}=this.wallFrame(t.layer,t.a,t.b,e),r=t.thickness,a=t.height,o=t.inside??0,l=t.liningHeight??a,h=t.kind==="ext",c=this.M.sidingWorld(),f=L=>t.material?this.M.get(t.material):h?c:this.M.lib.lining,u=t.b[0]-t.a[0],d=t.b[1]-t.a[1],m=Math.hypot(u,d)||1,p=Math.abs(u)>=Math.abs(d),g=t.extendEnds??h?r/2:0,M=(L,v,_,T,k,E,P)=>{const A=new Ke(_,T,k);if(P===this.M.lib.lining&&ug(A,_,T,k),P===c){const w=A.attributes.position,H=A.attributes.uv;for(let G=0;G<w.count;G++){const W=L+w.getX(G),X=p?t.a[0]+u/m*W:t.a[1]+d/m*W;H.setXY(G,X,e+v+T/2+w.getY(G))}H.needsUpdate=!0}const R=this.mesh(n,A,P);return R.position.set(L,v+T/2,E),P===c&&(R.userData.face=Hi(t.a,t.b)),R},y=(L,v,_,T)=>{if(v-L<.002||T<.002)return;const k=(L+v)/2,E=v-L;if(M(k,_,E,T,r,0,f()),o){const P=Math.min(T,l-_);let A=[[L,v]];for(const[R,w]of t.outdoorInside??[])A=A.flatMap(([H,G])=>w<=H||R>=G?[[H,G]]:[...R>H?[[H,R]]:[],...w<G?[[w,G]]:[]]);if(P>.002)for(const[R,w]of A)w-R>.002&&M((R+w)/2,_,w-R,P,.012,o*(r/2+.006),this.M.lib.lining)}},x=(t.openings??[]).slice().sort((L,v)=>L.from-v.from);let b=-g;for(const[L,v]of x.entries()){const _={from:v.from-(((S=x[L-1])==null?void 0:S.to)??0),to:(((C=x[L+1])==null?void 0:C.from)??m)-v.to};y(b,v.from,0,a),v.sill>0&&y(v.from,v.to,0,v.sill),v.type==="arch"?this.archHead(n,v,a,r,t.material):y(v.from,v.to,v.head,a-v.head);const T=(v.from+v.to)/2,k=v.to-v.from,E=Math.max(0,v.sill),P=v.head-E;v.type==="window"?this.windowShape(M,v,T,E,k,P,r,o):v.type==="door"&&this.doorShape(M,v,E,k,P,r,n,_),b=v.to}y(b,i+g,0,a)}windowShape(t,e,n,i,r,a,o,l){const h=t(n,i,r,a,.02,0,this.M.lib.glass);h.castShadow=!1;const c=.05,f=o*.55,u=this.M.lib.frame,d=e.style??"";t(n,i,r,c,f,0,u),t(n,i+a-c,r,c,f,0,u),t(e.from+c/2,i,c,a,f,0,u),t(e.to-c/2,i,c,a,f,0,u),(e.bars??[]).forEach(g=>t(n,g,r,.05,f,0,u));const m=.035,p=(g,M,y)=>{const x=(g+M)/2,b=M-g;t(x,i+c,b-2*c,m,.03,.02,u),t(x,i+a-c-m,b-2*c,m,.03,.02,u),t(g+c+m/2,i+c,m,a-2*c,.03,.02,u),t(M-c-m/2,i+c,m,a-2*c,.03,.02,u);const S=y?e.hinge==="p2"?g+c+.06:M-c-.06:x,C=y?i+Math.min(a/2,1)-.06:i+c+.02;t(S,C,y?.02:.12,y?.12:.02,.03,l?l*.05:.05,this.M.lib.stainless)};d==="window_fix"||(d==="window_vertical"||d==="window_horizontal"?p(e.from,e.to,d==="window_vertical"):d==="window_vertical_fix"&&e.split!=null&&e.split>e.from+.15&&e.split<e.to-.15?(t(e.split,i,.045,a,f,0,u),e.hinge==="p2"?p(e.split,e.to,!0):p(e.from,e.split,!0)):d==="window_vertical_fix"||d==="window_horizontal_fix"?d==="window_vertical_fix"?t(e.from+r/3,i,.045,a,f,0,u):t(n,i+a/3,r,.045,f,0,u):r>.6&&(t(n-.02,i,m,a,.025,.012,u),t(n+.02,i,m,a,.025,-.012,u))),l&&t(n,i-.02,r+.06,.03,o+.08,-l*.04,u)}glassDoor(t,e,n,i,r){var d;const a=(e.from+e.to)/2,o=r-.01,l=.035,h=this.M.lib.alu,c=.035,f=t(a,n+l,i-2*l,o-2*l,.012,0,e.glassDoor?this.M.lib.glass:this.M.lib.frosted);f.castShadow=!1,t(a,n,i,l,c,0,h),t(a,n+o-l,i,l,c,0,h),t(e.from+l/2,n,l,o,c,0,h),t(e.to-l/2,n,l,o,c,0,h),(d=e.style)!=null&&d.startsWith("folding")&&t(a,n,l*.7,o,c,0,h);const u=e.hinge==="p2"?e.from+.09:e.to-.09;for(const m of[c/2+.015,-.0325])t(u,n+.85,.02,.3,.015,m,this.M.lib.stainless)}leaf(t,e,n,i){const r=t.children.length;i();const a=new Ze;a.position.set(e,0,0);for(const o of t.children.slice(r))o.position.x-=e,a.add(o);a.userData.door=n,t.add(a),this.doors.push(a)}doorShape(t,e,n,i,r,a,o,l={from:1/0,to:1/0}){if(e.glass||e.glassDoor)return this.glassDoor(t,e,n,i,r);const h=e.style==="sliding_in_wall"||e.style==="sliding_outset",c=e.hinge?e.hinge!=="p2":!h||l.from>=i-.12||l.from>=l.to,f=e.from+i/2,u=n+1,d=(_,T,k)=>this.leaf(o,_,{kind:"swing",dir:T,cx:f,cy:u,...e.swingTo?{swingTo:e.swingTo}:{}},k),m=c?e.from+.01:e.to-.01,p=c?1:-1;if(e.style==="shutter"){const _=e.from+i/2,T=this.M.lib.alu;t(_,n,i-.02,r-.01,.04,0,T);for(let k=.25;k<r-.1;k+=.25)for(const E of[.021,-.021])t(_,n+k,i-.02,.008,.002,E,this.M.lib.steel);t(_,n,i-.02,.05,.06,0,this.M.lib.steel);return}if(e.exterior){const _=e.from+i/2,T=this.M.lib.frame,k=e.hinge!=="p2"?e.to-.1:e.from+.1;d(m,p,()=>{if(t(_,n,i-.02,r-.01,.05,0,T),!e.storage){const E=t(_,n+.75,Math.max(.12,i*.3),Math.max(.3,r-1),.056,0,this.M.lib.glass);E.castShadow=!1}for(const E of[.05,-.05])t(k,n+.95,.03,.22,.02,E,this.M.lib.stainless)});return}const g=e.style??"swing",M=this.M.get(e.material,"door"),y=this.M.lib.stainless,x=this.M.lib.black,b=r-.01,S=.04,C=_=>{if(e.closet){for(const T of[S/2+.012,-.032])t(_,n+.95,.03,.03,.024,T,y);return}for(const T of[S/2+.02,-.04])t(_,n+.95,.12,.02,.02,T,y)},L=(_,T)=>t(_,n+.75,.025,.3,.012,T,x),v=(_,T,k)=>{const E=(i-.02+k*(_-1))/_;for(let P=0;P<_;P++){const A=e.from+.01+P*(E-k),R=(P%2===0?1:-1)*T,w=()=>{t(A+E/2,n,E,b,S,R,M),L(P%2===0?A+E-.08:A+.08,R+(R>=0?S/2+.006:-.026000000000000002))};P===1?this.leaf(o,0,{kind:"slide",dir:-1,dist:E-k,cx:f,cy:u},w):w()}};if(g==="double_swing"||g==="parent_child"||g==="entrance_parent_child"){const _=g==="double_swing"?.5:.65,T=e.from+.01+(i-.02)*(c?_:1-_);d(e.from+.01,1,()=>{t((e.from+.01+T)/2,n,T-e.from-.015,b,S,0,M),C(T-.08)}),d(e.to-.01,-1,()=>{t((T+e.to-.01)/2,n,e.to-.01-T-.005,b,S,0,M),C(T+.08)})}else if(h&&!e.hinge&&Math.max(l.from,l.to)<i-.12&&Math.max(l.from,l.to)>=i/2){const _=l.to>=l.from?1:-1,T=.03,k=(i-.02+T)/2;for(const[E,P]of[[0,_<0],[1,_>0]]){const A=e.from+.01+E*(k-T),R=(e.slideFace??1)*(a/2+S/2+.01+(P?0:S+.006));this.leaf(o,0,{kind:"slide",dir:_,dist:(P?1:2)*(k-T),cx:f,cy:u},()=>{t(A+k/2,n,k,b,S,R,M),L(_>0?A+.08:A+k-.08,R+S/2+.006),L(_>0?A+.08:A+k-.08,R-S/2-.006)})}}else if(g==="sliding_in_wall"||g==="sliding_outset"){const _=g==="sliding_outset"?a/2+S/2+.01:0,T=e.hinge||c?i-.12:Math.max(0,Math.min(i-.12,l.to-.05));this.leaf(o,0,{kind:"slide",dir:-p,dist:T,cx:f,cy:u},()=>{t(e.from+i/2,n,i-.02,b,S,_,M),L(c?e.to-.08:e.from+.08,_+S/2+.006),L(c?e.to-.08:e.from+.08,_-S/2-.006)})}else if(g==="sliding_2"||g==="sliding_double")v(2,.022,.03);else if(g==="sliding_3")v(3,.022,.03);else if(g.startsWith("folding")){const _=Number(g.split("_")[1])||2,T=(i-.02)/_;this.leaf(o,m,{kind:"fold",dir:p,cx:f,cy:u},()=>{for(let k=0;k<_;k++)t(e.from+.01+T*(k+.5),n,T-.006,b,S,k%2*.012,M);t(c?e.to-.06:e.from+.06,n+.9,.02,.15,.02,S/2+.02,y)})}else d(m,p,()=>{t(e.from+i/2,n,i-.02,b,g.startsWith("entrance")?.06:S,0,M),C(c?e.to-.08:e.from+.08)})}archHead(t,e,n,i,r){const a=Math.min(e.radius??.25,(e.to-e.from)/2,e.head),o=new Js([new pt(e.from,e.head-a),new pt(e.from,n),new pt(e.to,n),new pt(e.to,e.head-a)]);o.absarc(e.to-a,e.head-a,a,0,Math.PI/2,!1),o.lineTo(e.from+a,e.head),o.absarc(e.from+a,e.head-a,a,Math.PI/2,Math.PI,!1);const l=new is(o,{depth:i,bevelEnabled:!1,curveSegments:16}),h=this.mesh(t,l,r?this.M.get(r):this.M.lib.lining);h.position.z=-i/2}profileWall(t){const{g:e}=this.wallFrame(t.layer,t.a,t.b,this.y(t.level)+(t.base??0)),n=new Js(t.profile.map(([a,o])=>new pt(a,o))),i=new is(n,{depth:t.thickness,bevelEnabled:!1}),r=this.mesh(e,i,t.material?this.M.get(t.material):this.M.lib.lining);r.position.z=-t.thickness/2}flight(t){const e=this.layer(t.layer),n=this.y(t.level)+t.bottom,i=(t.end-t.start)/t.treads,r=Math.sign(i),a=t.dir.endsWith("x"),o=t.treadThickness??.035,l=t.nosing??.02,h=this.M.get(t.treadMaterial,"tread"),[c,f]=t.across,u=(M,y,x)=>a?[M,y,x]:[x,y,M],d=(M,y,x,b)=>{const[S,C]=[Math.min(M,y),Math.max(M,y)];a?this.boxR(e,S,C,x,b,c,f,h):this.boxR(e,c,f,x,b,S,C,h)};for(let M=1;M<=t.treads;M++){const y=n+t.rise*M;d(t.start+i*(M-1)-r*l,t.start+i*M,y-o,y)}const m=M=>n+t.rise*(M-t.start)/i,p=t.start-r*(t.stringerStartExtend??0),g=t.end+r*(t.stringerEndExtend??0);(t.stringers??[]).forEach(M=>this.plate(e,u(p,m(p)+.03,M),u(g,m(g)+.03,M),.24,.012,this.M.lib.flatSteel))}rail(t){const e=this.layer(t.layer),n=this.y(t.level),i=t.height??.85,r=t.pitch??.11,a=new B(t.from[0],n+t.from[1],t.from[2]),o=new B(t.to[0],n+t.to[1],t.to[2]),l=this.M.lib.flatSteel;if(t.wall){const u=this.M.lib.trunk,d=a.distanceTo(o),m=this.mesh(e,new Ti(.017,.017,d,16),u);m.position.set((a.x+o.x)/2,(a.y+o.y)/2+.8,(a.z+o.z)/2),m.quaternion.setFromUnitVectors(new B(0,1,0),o.clone().sub(a).normalize());const p=Math.max(2,Math.round(Math.hypot(o.x-a.x,o.z-a.z)/.9)+1);for(let g=0;g<p;g++){const M=a.clone().lerp(o,.08+.84*g/(p-1));this.boxR(e,M.x-.008,M.x+.008,M.y+.8-.06,M.y+.8-.015,M.z-.008,M.z+.008,l,!1)}return}this.plate(e,[a.x,a.y+i,a.z],[o.x,o.y+i,o.z],.012,.04,l);const h=Math.hypot(o.x-a.x,o.z-a.z),c=Math.max(1,Math.round(h/r));for(let f=0;f<=c;f++){const u=a.clone().lerp(o,f/c);this.boxR(e,u.x-.006,u.x+.006,u.y,u.y+i,u.z-.006,u.z+.006,l)}}piece(t,e){var i;let n=this.pieces.get(e);if(!n){const r=(i=this.model.pieces)==null?void 0:i.find(h=>h.id===e),[a,o]=(r==null?void 0:r.at)??[0,0];n=new Ze,n.name=e,n.userData.home=new B(a,0,o),n.position.set(a,0,o);const l=new Ze;l.position.set(-a,0,-o),n.add(l),this.layer(t).add(n),this.pieces.set(e,n)}return n.children[0]}primitive(t){const e=t.piece?this.piece(t.layer,t.piece):this.layer(t.layer),n="level"in t?this.y(t.level):0;switch(t.type){case"box":{const[i,r,a,o,l,h]=t.box,c=t.material==="siding"?this.M.siding(Math.max(Math.abs(r-i),Math.abs(h-l))):this.M.get(t.material);if(t.radius){const f=Math.abs(r-i),u=Math.abs(o-a),d=Math.abs(h-l),m=Math.min(t.radius,Math.min(f,u,d)/2-5e-4);this.mesh(e,m>5e-4?new cg(f,u,d,3,m):new Ke(f,u,d),c,t.shadow??!0).position.set((i+r)/2,n+(a+o)/2,(l+h)/2)}else this.boxR(e,i,r,n+a,n+o,l,h,c,t.shadow??!0);if(t.material==="siding"){const f=e.children[e.children.length-1],u=(i+r)/2,d=(l+h)/2;f.userData.face=Math.abs(r-i)>=Math.abs(h-l)?Hi([0,d],[1,d]):Hi([u,0],[u,1])}break}case"cylinder":{this.mesh(e,new Ti(t.radius,t.radius,t.height,40),this.M.get(t.material)).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"cone":{this.mesh(e,new ko(t.radius,t.height,28,1,t.open??!1),this.M.get(t.material),!1).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"sphere":{const i=this.mesh(e,new Fo(t.radius,16,12),this.M.get(t.material),!1);i.position.set(t.at[0],n+t.at[1],t.at[2]),t.tag&&(i.userData.tag=t.tag);break}case"downlight":{this.mesh(e,new Ti(.055,.055,.012,20),this.M.lib.lamp,!1).position.set(t.at[0],n+t.at[1]-.006,t.at[2]);break}case"tree":{const[i,r]=t.at,a=t.scale;this.boxR(e,i-.06*a,i+.06*a,0,2.2*a,r-.06*a,r+.06*a,this.M.lib.trunk),this.mesh(e,new Oo(.9*a,1),this.M.lib.leaf).position.set(i,2.7*a,r);break}case"plate":this.plate(e,[t.from[0],n+t.from[1],t.from[2]],[t.to[0],n+t.to[1],t.to[2]],t.thickness,t.width,this.M.get(t.material));break;case"mesh":{const i=new ye;i.setAttribute("position",new Qt(t.triangles.flatMap(([a,o,l])=>[a,n+o,l]),3)),t.uv&&i.setAttribute("uv",new Qt(t.triangles.flatMap(([a,o,l])=>[t.uv==="x"?a:l,n+o]),2)),i.computeVertexNormals();const r=this.mesh(e,i,t.material==="siding"?this.M.sidingWorld():this.M.get(t.material),!1);if(r.receiveShadow=!0,t.material==="siding"&&t.uv){const[a,,o]=t.triangles[0];r.userData.face=t.uv==="x"?Hi([0,o],[1,o]):Hi([a,0],[a,1])}break}}}}function Hi(s,t){let e=t[0]-s[0],n=t[1]-s[1];const i=Math.hypot(e,n)||1;e/=i,n/=i,(n<-1e-6||Math.abs(n)<=1e-6&&e<0)&&(e=-e,n=-n);const r=Math.round(Math.atan2(n,e)*180/Math.PI)%180,a=Math.round((e*s[1]-n*s[0])*20);return`${r}:${a}`}function ug(s,t,e,n){const i=s.attributes.uv,r=[[n,e],[n,e],[t,n],[t,n],[t,e],[t,e]];for(let a=0;a<6;a++)for(let o=0;o<4;o++){const l=a*4+o;i.setXY(l,i.getX(l)*r[a][0],i.getY(l)*r[a][1])}i.needsUpdate=!0}function fg(s,t=[]){const e=new Js(s.map(n=>new pt(n[0],-n[1])));return t.forEach(n=>e.holes.push(new lo(n.map(i=>new pt(i[0],-i[1]))))),e}function dg(s,t,e,n,i,r){const a=document.createElement("canvas");a.width=512,a.height=256;const o=a.getContext("2d");o.textAlign="center",o.textBaseline="middle";const l='700 84px "Zen Kaku Gothic New", "Hiragino Sans", sans-serif',h='500 54px "IBM Plex Mono", monospace';o.font=l;const c=o.measureText(s).width;o.font=h;const f=t?o.measureText(t).width:0,u=Math.min(500,Math.max(c,f)+60),d=t?200:130;o.fillStyle="rgba(255,255,255,.88)",o.beginPath(),o.roundRect?o.roundRect((512-u)/2,(256-d)/2,u,d,20):o.rect((512-u)/2,(256-d)/2,u,d),o.fill(),o.fillStyle="#2a2824",o.font=l,o.fillText(s,256,t?100:128),t&&(o.font=h,o.fillStyle="#5b2a22",o.fillText(t,256,172));const m=new Ro(a);m.encoding=Zt,m.anisotropy=8;const p=new Jt(new ir(r,r/2),new gs({map:m,transparent:!0,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.position.set(e,i,n),p.renderOrder=5,p}function pg(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ye;let h=0;for(let c=0;c<s.length;++c){const f=s[c];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0;const f=[];for(let u=0;u<s.length;++u){const d=s[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+c);c+=s[u].attributes.position.count}l.setIndex(f)}for(const c in r){const f=Tl(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in a){const f=a[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){const d=[];for(let p=0;p<a[c].length;++p)d.push(a[c][p][u]);const m=Tl(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function Tl(s){let t,e,n,i=0;for(let o=0;o<s.length;++o){const l=s[o];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;i+=l.array.length}const r=new t(i);let a=0;for(let o=0;o<s.length;++o)r.set(s[o].array,a),a+=s[o].array.length;return new Ae(r,e,n)}function Kx(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let a=0;const o=Object.keys(s.attributes),l={},h={},c=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let g=0,M=o.length;g<M;g++){const y=o[g],x=s.attributes[y];l[y]=new Ae(new x.array.constructor(x.count*x.itemSize),x.itemSize,x.normalized);const b=s.morphAttributes[y];b&&(h[y]=new Ae(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized))}const d=Math.log10(1/t),m=Math.pow(10,d);for(let g=0;g<r;g++){const M=n?n.getX(g):g;let y="";for(let x=0,b=o.length;x<b;x++){const S=o[x],C=s.getAttribute(S),L=C.itemSize;for(let v=0;v<L;v++)y+=`${~~(C[f[v]](M)*m)},`}if(y in e)c.push(e[y]);else{for(let x=0,b=o.length;x<b;x++){const S=o[x],C=s.getAttribute(S),L=s.morphAttributes[S],v=C.itemSize,_=l[S],T=h[S];for(let k=0;k<v;k++){const E=f[k],P=u[k];if(_[P](a,C[E](M)),L)for(let A=0,R=L.length;A<R;A++)T[A][P](a,L[A][E](M))}}e[y]=a,c.push(a),a++}}const p=s.clone();for(const g in s.attributes){const M=l[g];if(p.setAttribute(g,new Ae(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),g in h)for(let y=0;y<h[g].length;y++){const x=h[g][y];p.morphAttributes[g][y]=new Ae(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)}}return p.setIndex(c),p}function mg(s,t=new Set){var i;s.updateMatrixWorld(!0);let e=0,n=0;for(const r of[...s.children]){if(t.has(r))continue;const a=r.matrixWorld.clone().invert(),o=new Map;r.traverse(l=>{const h=l;if(!h.isMesh||(e++,Object.keys(h.userData).length||Array.isArray(h.material)||!h.visible||t.has(h.parent)))return;const c=h.geometry,f=h.material;if(Object.keys(c.morphAttributes).length)return;const u=[f.uuid,h.castShadow,h.receiveShadow,h.renderOrder,Object.keys(c.attributes).sort().join(",")].join("|"),d=o.get(u)??[];d.push(h),o.set(u,d)});for(const l of o.values()){if(l.length<2)continue;const h=l.map(u=>{const d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();return d.applyMatrix4(a.clone().multiply(u.matrixWorld)),d.clearGroups(),d}),c=pg(h,!1);if(h.forEach(u=>u.dispose()),!c)continue;const f=new Jt(c,l[0].material);f.castShadow=l[0].castShadow,f.receiveShadow=l[0].receiveShadow,f.renderOrder=l[0].renderOrder,f.name="merged";for(const u of l)(i=u.parent)==null||i.remove(u),u.geometry.dispose();r.add(f)}}return s.traverse(r=>r.isMesh?n++:0),{before:e,after:n}}const ss={radius:.35,edge:.15,passSill:.35,low:.5,high:1.2};function gg(s){const t=[];for(const e of s){const n=e.base??0;if(n+e.height<ss.low||n>ss.high)continue;const i=e.b[0]-e.a[0],r=e.b[1]-e.a[1],a=Math.hypot(i,r);if(a<1e-6)continue;const o=c=>[e.a[0]+i/a*c,e.a[1]+r/a*c],l=(e.openings??[]).filter(c=>c.type!=="window"&&c.sill<=ss.passSill).map(c=>[Math.max(0,c.from),Math.min(a,c.to)]).filter(([c,f])=>f>c).sort((c,f)=>c[0]-f[0]);let h=0;for(const[c,f]of l)c>h&&t.push({a:o(h),b:o(c),half:e.thickness/2}),h=Math.max(h,f);a>h&&t.push({a:o(h),b:o(a),half:e.thickness/2})}return t}function xg(s,{a:t,b:e,half:n}){const i=e[0]-t[0],r=e[1]-t[1],a=i*i+r*r,o=a?((s[0]-t[0])*i+(s[1]-t[1])*r)/a:0,l=Math.max(0,Math.min(1,o)),h=Math.hypot(s[0]-(t[0]+i*l),s[1]-(t[1]+r*l));return n+(o===l?ss.radius:ss.edge)-h}function El(s,t){let e=0;for(const n of t)e=Math.max(e,xg(s,n));return e}function vg(s,t,e){const n=El(t,s),i=r=>{const a=El(r,s);return a<=0||a<n-1e-9};for(const r of[e,[e[0],t[1]],[t[0],e[1]]])if(i(r))return r;return t}function _g(s,t){const e=[...s].sort((n,i)=>n.elevation-i.elevation);return e.filter(n=>n.elevation<=t-.8).pop()??e[0]}const Wi={normal:68,wide:100,wheelRate:.0012,pinchRate:.01},Mg=1.5,Xi={near:1.5,height:1.2,time:.6,angle:1.5,fold:.85};var Fl;class Qx{constructor(t){It(this,"renderer");It(this,"scene",new uc);It(this,"camera",new Fe(45,1,.08,120));It(this,"controls");It(this,"materials");It(this,"builder");It(this,"model");It(this,"onViewChange");It(this,"anim",null);It(this,"ready",!1);It(this,"hq");It(this,"last",performance.now());It(this,"reduce",((Fl=window.matchMedia)==null?void 0:Fl.call(window,"(prefers-reduced-motion: reduce)").matches)??!1);It(this,"sun");It(this,"walking",!1);It(this,"grab",!1);It(this,"walls",new Map);It(this,"walkFov",Wi.normal);It(this,"issueMarkers",!0);It(this,"keys",new Set);It(this,"stick",null);It(this,"ray",new Hm);It(this,"override",null);It(this,"ssao",null);It(this,"aoTarget",null);It(this,"aoQuad",null);It(this,"dirty",2);It(this,"aoPending",!1);It(this,"lastDraw",0);It(this,"rising",null);It(this,"mergeInfo",{before:0,after:0});It(this,"inset",0);It(this,"cover",0);this.host=t;const e=Math.min(window.innerWidth,window.innerHeight)<600;this.hq=!e;const n=this.renderer=new Lo({antialias:!0});n.shadowMap.enabled=!0,n.shadowMap.type=vo,n.outputEncoding=Zt,n.toneMapping=Hl,n.toneMappingExposure=.86,t.prepend(n.domElement),this.scene.background=yg();try{const r=new oo(n);this.scene.environment=r.fromScene(new $m,.04).texture}catch{}this.scene.fog=new Po(14673900,35,95),this.scene.add(new Um(15266040,9075816,.32));const i=this.sun=new Vm(16773596,1.35);i.position.set(-6,22,18),i.target.position.set(3.5,0,5),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),n.shadowMap.autoUpdate=!1;for(const r of["pointerdown","wheel"])n.domElement.addEventListener(r,()=>this.rising&&this.finishAnimation(),{capture:!0,passive:!0});Object.assign(i.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:70}),i.shadow.bias=-8e-4,i.shadow.normalBias=.015,this.scene.add(i,i.target),this.controls=new qm(this.camera,n.domElement),this.controls.enableDamping=!1,this.controls.addEventListener("change",()=>this.invalidate()),this.materials=new Wn(n),this.setupAO(),this.setupWalk(n.domElement),new ResizeObserver(()=>this.resize()).observe(t),this.applyQuality(),requestAnimationFrame(r=>this.loop(r))}get grabLook(){return this.grab}set grabLook(t){this.grab=t,this.walking&&(this.controls.rotateSpeed=t?-.35:.35)}load(t){var e;this.walls.clear(),this.rising=null,this.builder&&(this.scene.remove(this.builder.root),this.builder.root.traverse(n=>{var i;return(i=n.geometry)==null?void 0:i.dispose()})),this.model=t,this.builder=new hg(t,this.materials).build(),this.mergeInfo=mg(this.builder.root,new Set([...this.builder.labelGroups.values(),...this.builder.doors,...[...this.builder.pieces.values()].map(n=>n.children[0])])),this.scene.add(this.builder.root),this.updateShadows(),(e=document.fonts)==null||e.ready.then(()=>{var n;return(n=this.builder)==null?void 0:n.makeLabels()}),this.showIssueMarkers(this.issueMarkers),this.fitSun(),this.ready=!1,t.views[0]&&this.setView(t.views[0].id),this.warmUp()}warmUp(){const t=this.renderer;this.scene.traverse(r=>{const a=r.material;if(a)for(const o of Array.isArray(a)?a:[a])this.materials.evenOut(o)}),t.compile(this.scene,this.camera);const e=this.ssao;if(!this.hq||!(e!=null&&e.normalMaterial))return;const n=t.getRenderTarget(),i=[];try{t.setRenderTarget(e.normalRenderTarget),t.compile(this.scene,this.camera),this.scene.traverse(r=>{const a=r;a.isMesh&&(i.push([a,a.material]),a.material=e.normalMaterial)}),t.compile(this.scene,this.camera)}finally{for(const[r,a]of i)r.material=a;t.setRenderTarget(n)}}rebuild(t,e){const n=this.camera.position.clone(),i=this.controls.target.clone();this.load(t),this.ready=!1,e&&this.setView(e),this.camera.position.copy(n),this.controls.target.copy(i),this.controls.update(),this.invalidate()}rise(t=1.4){if(!this.builder||this.walking||this.reduce)return;this.finishAnimation();const e=this.camera.position.clone(),n=this.controls.target,i=e.distanceTo(n)*1.15,r=new B(n.x,n.y+i,n.z+i*.04);this.rising={t:0,length:t,from:r,to:e},this.builder.root.scale.y=.001,this.camera.position.copy(r),this.controls.update(),this.invalidate()}stepRise(t){const e=this.rising;if(!e||!this.builder)return!1;e.t=Math.min(1,e.t+t/e.length);const n=e.t<.5?4*e.t**3:1-Math.pow(-2*e.t+2,3)/2;return this.builder.root.scale.y=Math.max(.001,n),this.camera.position.lerpVectors(e.from,e.to,n),this.renderer.shadowMap.needsUpdate=!0,e.t>=1&&(this.rising=null),!0}setView(t){var a,o;const e=(a=this.model)==null?void 0:a.views.find(l=>l.id===t);if(!e||!this.builder)return;this.rising&&this.finishAnimation(),this.builder.layers.forEach((l,h)=>l.visible=!(e.hide??[]).includes(h)),this.updateShadows(),this.builder.labelGroups.forEach((l,h)=>l.visible=e.labels===h);const n=new B(...e.pos);let i;const r=this.controls;if(this.walking=!!e.look,e.look){const l=new B(...e.look).sub(n).normalize();i=n.clone().add(l.multiplyScalar(.01)),Object.assign(r,{enableZoom:!1,enablePan:!1,rotateSpeed:this.grabLook?-.35:.35,minDistance:0,maxDistance:1/0,minPolarAngle:.15,maxPolarAngle:Math.PI-.15}),this.camera.fov=this.walkFov}else i=new B(...e.target??[0,0,0]),Object.assign(r,{enableZoom:!0,enablePan:!0,rotateSpeed:.9,minDistance:3,maxDistance:60,minPolarAngle:0,maxPolarAngle:Math.PI/2+.05}),this.camera.fov=45;this.camera.updateProjectionMatrix(),!e.look&&this.camera.aspect<1&&n.copy(this.fitBack(n,i,e.hide??[])),this.reduce||!this.ready?(this.camera.position.copy(n),r.target.copy(i),this.ready=!0,this.anim=null):this.anim={t:0,p0:this.camera.position.clone(),t0:r.target.clone(),p1:n,t1:i},(o=this.onViewChange)==null||o.call(this,e)}fitBack(t,e,n){const i=this.model,r=[];for(const l of(i==null?void 0:i.walls)??[]){if(n.includes(l.layer))continue;const h=i.levels.find(u=>u.id===l.level),c=(h==null?void 0:h.elevation)??0,f=c+(l.base??0)+l.height;for(const[u,d]of[l.a,l.b])r.push(new B(u,c,d),new B(u,f,d))}if(!r.length)return t;const a=this.camera.clone(),o=t.clone().sub(e);for(let l=1;l<3;l*=1.05)if(a.position.copy(e).addScaledVector(o,l),a.lookAt(e),a.updateMatrixWorld(),r.every(h=>Math.abs(h.clone().project(a).x)<=.92))return a.position.clone();return e.clone().addScaledVector(o,3)}get highQuality(){return this.hq}set highQuality(t){this.hq=t,this.applyQuality()}invalidate(t=2){this.dirty=Math.max(this.dirty,t)}updateShadows(){this.renderer.shadowMap.needsUpdate=!0,this.invalidate()}applyQuality(){const t=window.devicePixelRatio||1;this.renderer.setPixelRatio(this.hq?Math.min(t,2):Math.min(t,1)),this.resize(),this.updateShadows()}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;if(!(!t||!e)){if(this.renderer.setSize(t,e,!1),this.ssao){const n=this.renderer.getPixelRatio(),i=Math.round(t*n),r=Math.round(e*n);this.ssao.setSize(i,r),this.ssao.beautyRenderTarget.setSize(1,1),this.aoTarget.setSize(i,r)}this.camera.aspect=t/e,this.applyInset(t,e),this.camera.updateProjectionMatrix(),this.applyCover(),this.builder&&this.renderer.render(this.scene,this.camera),this.invalidate()}}setInset(t){Math.abs(t-this.inset)<.5||(this.inset=t,this.applyInset(this.host.clientWidth,this.host.clientHeight),this.camera.updateProjectionMatrix(),this.invalidate())}applyInset(t,e){const n=e-this.inset;this.inset>0&&t&&n>50?(this.camera.aspect=t/n,this.camera.setViewOffset(t,n,0,0,t,e)):(this.camera.aspect=t/e,this.camera.clearViewOffset())}setCover(t){Math.abs(t-this.cover)<.5||(this.cover=t,this.applyCover(),this.invalidate())}applyCover(){const t=this.renderer,e=this.host.clientWidth,n=this.host.clientHeight,i=this.override?0:Math.min(this.cover,n-1);i>0&&e&&n?(t.setScissor(0,i,e,n-i),t.setScissorTest(!0)):t.setScissorTest(!1)}snapshot(t=1200,e=800,n="image/jpeg"){const i=this.renderer,r=new pt;i.getSize(r);const a=i.getPixelRatio();i.setPixelRatio(1),i.setScissorTest(!1),i.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.controls.update(),i.render(this.scene,this.camera);const o=i.domElement.toDataURL(n,.9);return i.setPixelRatio(a),i.setSize(r.x,r.y,!1),this.camera.aspect=r.x/r.y,this.applyInset(r.x,r.y),this.camera.updateProjectionMatrix(),this.applyCover(),o}finishAnimation(){this.rising&&this.builder&&(this.builder.root.scale.y=1,this.camera.position.copy(this.rising.to),this.rising=null,this.controls.update(),this.updateShadows(),this.invalidate()),this.anim&&(this.camera.position.copy(this.anim.p1),this.controls.target.copy(this.anim.t1),this.anim=null)}setRenderOverride(t){this.override=t,this.applyCover(),this.invalidate()}loop(t){if(this.override){this.last=t,this.override(),requestAnimationFrame(h=>this.loop(h));return}const e=Math.min(.1,(t-this.last)/1e3);this.last=t;const n=this.anim;if(n){n.t=Math.min(1,n.t+e/.35);const h=n.t<.5?2*n.t*n.t:1-Math.pow(-2*n.t+2,2)/2;this.camera.position.lerpVectors(n.p0,n.p1,h),this.controls.target.lerpVectors(n.t0,n.t1,h),n.t>=1&&(this.anim=null)}const i=this.stepRise(e),r=this.walking&&!n?this.walkStep(e):!1,a=this.stepDoors(e),o=this.controls.update();!!n||i||r||a||o||this.dirty>0?(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&this.renderAO(),this.dirty>0&&this.dirty--,this.lastDraw=t):(this.aoPending||t-this.lastDraw>1e3)&&(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&this.renderAO(),this.aoPending=!1,this.lastDraw=t),requestAnimationFrame(h=>this.loop(h))}setupAO(){try{const t=this.renderer;if(!t.capabilities.isWebGL2)return;const e=t.getSize(new pt),n=Math.max(1,e.x),i=Math.max(1,e.y),r=new xn(this.scene,this.camera,n,i);Object.assign(r,{kernelRadius:.45,minDistance:4e-4,maxDistance:.012,output:2}),r.beautyRenderTarget.setSize(1,1),this.ssao=r,this.aoTarget=new Xe(n,i),this.aoQuad=new bc(new We({uniforms:{tAO:{value:this.aoTarget.texture},strength:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:["uniform sampler2D tAO;","uniform float strength;","varying vec2 vUv;","void main() {","  float ao = texture2D(tAO, vUv).r;","  gl_FragColor = vec4(vec3(mix(1.0, ao, strength)), 1.0);","}"].join(`
`),blending:_o,blendEquation:vn,blendSrc:Mo,blendDst:Zs,depthTest:!1,depthWrite:!1,toneMapped:!1}))}catch(t){console.warn("部屋の隅の陰（SSAO）が使えないため、通常の描き方にします",t),this.ssao=null}}renderAO(){const t=this.renderer;this.ssao.render(t,this.aoTarget,this.aoTarget,0,!1),t.setRenderTarget(null);const n=t.autoClear;t.autoClear=!1,this.aoQuad.render(t),t.autoClear=n}applyAt(t,e,n,i,r){if(!this.builder)return{ok:!1,reason:"間取りが開かれていません"};const a=this.hitAt(t,e);if(!a)return{ok:!1,reason:"建物の上に落としてください"};const o=a.object,l=this.materials.lib;if(n==="floor"||n==="wetFloor"){const h=o.userData.tag;return h!=null&&h.startsWith("floor:")?(this.applyToTarget(h,i,r),{ok:!0,target:h,label:`${o.userData.tagLabel} の床`}):{ok:!1,reason:"床材は、部屋の床の上に落としてください"}}return n==="wallcloth"?o.material!==l.lining?{ok:!1,reason:"クロスは、室内の壁に落としてください"}:(this.applyToTarget("house:wallcloth",i,r),{ok:!0,target:"house:wallcloth",label:"家全体のクロス"}):n==="door"?o.material!==l.door?{ok:!1,reason:"建具は、室内のドアに落としてください"}:(this.applyToTarget("house:door",i,r),{ok:!0,target:"house:door",label:"家全体の室内建具"}):{ok:!1,reason:"この建材は、まだ 3D に当てられません（形の置き換えと一緒に、あとの段階で対応）"}}faceAt(t,e){var n;return((n=this.hitAt(t,e))==null?void 0:n.object.userData.face)??null}setAccent(t,e){var i;this.materials.setAccentColor(e);const n=this.materials.accent();(i=this.builder)==null||i.root.traverse(r=>{const a=r.userData.face;if(!a)return;const o=r;r.userData.extMat||(r.userData.extMat=o.material),o.material=t.has(a)?n:r.userData.extMat}),this.invalidate()}applyToTarget(t,e,n){var i;if(this.invalidate(),t.startsWith("floor:")){const r=this.materials.variantMaterial(e,n);(i=this.builder)==null||i.root.traverse(a=>{if(a.userData.tag!==t)return;const o=a;a.userData.origMat||(a.userData.origMat=o.material),o.material=r})}else t==="house:wallcloth"?this.materials.applyToLibrary("lining",n):t==="house:door"&&this.materials.applyToLibrary("door",n)}cameraState(t){const e=n=>Math.round(n*1e3)/1e3;return{pos:this.camera.position.toArray().map(e),target:this.controls.target.toArray().map(e),fov:this.camera.fov,viewId:t}}flyTo(t){t.viewId&&this.setView(t.viewId),this.finishAnimation(),this.camera.fov=t.fov,this.camera.updateProjectionMatrix(),this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:new B(...t.pos),t1:new B(...t.target)},this.reduce&&this.finishAnimation()}setRay(t,e){const n=this.renderer.domElement.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new pt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.camera)}hitAt(t,e,n=!1){return this.builder?(this.setRay(t,e),this.ray.intersectObject(this.builder.root,!0).find(i=>{const r=i.object,a=r.material;return!r.isMesh||!qs(r)?!1:a.transparent?n&&a.type!=="MeshBasicMaterial":!0})??null):null}pieceAt(t,e){var a;if(!((a=this.builder)!=null&&a.pieces.size))return null;this.setRay(t,e);const n=[...this.builder.pieces.values()].filter(o=>o.visible&&qs(o)),i=this.ray.intersectObjects(n,!0)[0];let r=(i==null?void 0:i.object)??null;for(;r&&!this.builder.pieces.has(r.name);)r=r.parent;return(r==null?void 0:r.name)??null}floorPointAt(t,e,n){var a,o;const i=((o=(a=this.model)==null?void 0:a.levels.find(l=>l.id===n))==null?void 0:o.elevation)??0;this.setRay(t,e);const r=this.ray.ray.intersectPlane(new Ln(new B(0,1,0),-i),new B);return r?new pt(r.x,r.z):null}pieceState(t){var n;const e=(n=this.builder)==null?void 0:n.pieces.get(t);return e?{x:e.position.x,z:e.position.z,rot:Math.round(ro.radToDeg(-e.rotation.y)*10)/10,hidden:!e.visible,home:e.userData.home.clone()}:null}setPiece(t,e){var i;const n=(i=this.builder)==null?void 0:i.pieces.get(t);n&&(e.x!=null&&(n.position.x=e.x),e.z!=null&&(n.position.z=e.z),e.rot!=null&&(n.rotation.y=-ro.degToRad(e.rot)),e.hidden!=null&&(n.visible=!e.hidden),this.updateShadows())}pieceOnScreen(t){var h,c,f,u,d;const e=(h=this.builder)==null?void 0:h.pieces.get(t),n=(f=(c=this.model)==null?void 0:c.pieces)==null?void 0:f.find(m=>m.id===t);if(!e||!n)return null;const i=((d=(u=this.model)==null?void 0:u.levels.find(m=>m.id===n.level))==null?void 0:d.elevation)??0,r=this.renderer.domElement.getBoundingClientRect();this.camera.updateMatrixWorld();const a=(m,p)=>{const g=new B(m,i,p).applyMatrix4(e.matrixWorld).project(this.camera);return[r.left+(g.x+1)/2*r.width,r.top+(1-g.y)/2*r.height]};e.updateMatrixWorld();const[o,l]=n.size;return{corners:[a(-o/2,-l/2),a(o/2,-l/2),a(o/2,l/2),a(-o/2,l/2)],center:a(0,0)}}showIssueMarkers(t){var e;this.issueMarkers=t,this.updateShadows(),(e=this.builder)==null||e.root.traverse(n=>{n.userData.tag==="issue"&&(n.visible=t)})}findFloorTarget(t){var n;let e=null;return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tagLabel===t&&String(i.userData.tag).startsWith("floor:")&&(e=i.userData.tag)}),e}floorLabel(t){var n;let e="";return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tag===t&&(e=String(i.userData.tagLabel??""))}),e}hasTarget(t){var n;if(t.startsWith("house:"))return!0;let e=!1;return(n=this.builder)==null||n.root.traverse(i=>e||(e=i.userData.tag===t)),e}resetMaterials(){var t;this.invalidate(),(t=this.builder)==null||t.root.traverse(e=>{e.userData.origMat&&(e.material=e.userData.origMat,delete e.userData.origMat)}),this.materials.resetLibrary()}setupWalk(t){const e=()=>{var r;return/INPUT|TEXTAREA|SELECT/.test(((r=document.activeElement)==null?void 0:r.tagName)??"")};window.addEventListener("keydown",r=>{if(!this.walking||e())return;const a=r.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(a)&&(this.keys.add(a),r.preventDefault())}),window.addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("wheel",r=>{this.walking&&(r.preventDefault(),this.setWalkFov(this.walkFov*Math.exp(r.deltaY*(r.ctrlKey?Wi.pinchRate:Wi.wheelRate))))},{passive:!1}),t.addEventListener("dblclick",r=>this.walkTo(r.clientX,r.clientY));let n=null,i=null;t.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&(i={x:r.clientX,y:r.clientY,t:r.timeStamp})}),t.addEventListener("pointerup",r=>{if(r.pointerType!=="touch"||!i)return;const a=Math.hypot(r.clientX-i.x,r.clientY-i.y)<10&&r.timeStamp-i.t<300;i=null,a&&(n&&r.timeStamp-n.t<350&&Math.hypot(r.clientX-n.x,r.clientY-n.y)<40?(n=null,this.walkTo(r.clientX,r.clientY)):n={x:r.clientX,y:r.clientY,t:r.timeStamp})})}get walkFovNow(){return this.walkFov}setWalkFov(t){this.walkFov=Math.min(Wi.wide,Math.max(Wi.normal,t)),!(!this.walking||this.camera.fov===this.walkFov)&&(this.camera.fov=this.walkFov,this.camera.updateProjectionMatrix(),this.dirty=Math.max(this.dirty,2))}walkTo(t,e){if(!this.walking||!this.builder)return;const n=this.renderer.domElement,i=n.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new pt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),this.camera);const r=this.ray.intersectObject(this.builder.root,!0).find(l=>{var h;return l.object.visible&&(((h=l.face)==null?void 0:h.normal.y)??0)>.5&&qs(l.object)});if(!r)return;const a=this.controls.target.clone().sub(this.camera.position),o=new B(r.point.x,r.point.y+1.5,r.point.z);this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:o,t1:o.clone().add(a)}}press(t,e){e&&this.walking?this.keys.add(t):this.keys.delete(t)}setStick(t){this.stick=this.walking?t:null}get isWalking(){return this.walking}followFloor(t){if(!this.builder)return;const e=this.camera.position,n=this.materials.lib,i=new Set([n.floor,n.tile,n.concrete,n.tread]);this.ray.set(e,new B(0,-1,0)),this.ray.far=2.6;const r=this.ray.intersectObject(this.builder.root,!0).find(h=>{var f;const c=h.object;return(((f=h.face)==null?void 0:f.normal.y)??0)>.5&&qs(c)&&(String(c.userData.tag??"").startsWith("floor:")||i.has(c.material))});if(this.ray.far=1/0,!r)return;const a=r.point.y+Mg,o=a-e.y;if(Math.abs(o)<.003||Math.abs(o)>1.2)return;const l=Math.sign(o)*Math.min(Math.abs(o),t*2.5);e.y+=l,this.controls.target.y+=l}stepDoors(t){var a;const e=(a=this.builder)==null?void 0:a.doors;if(!(e!=null&&e.length))return!1;const n=this.camera.position;let i=!1;for(const o of e){const l=o.userData.door;l.at||(o.parent.updateWorldMatrix(!0,!1),l.at=o.parent.localToWorld(new B(l.cx,l.cy,0)),l.base=o.position.x)}let r=null;if(this.walking){const o=this.controls.target.clone().sub(n);let l=1/0;for(const h of e){const c=h.userData.door.at,f=c.x-n.x,u=c.z-n.z,d=Math.hypot(f,u);if(d>=Xi.near||Math.abs(n.y-c.y)>=Xi.height)continue;const m=(f*o.x+u*o.z)/(d*Math.hypot(o.x,o.z)||1),p=d*(m>.3?1:2.5);p<l&&(l=p,r=h)}}for(const o of e){const l=o.userData.door,h=r==null?void 0:r.userData.door,c=r&&h&&o.parent===r.parent&&Math.abs(l.cx-h.cx)<.01?1:0,f=l.open??0;if(f===c)continue;f===0&&(l.side=l.swingTo?-l.swingTo:o.parent.worldToLocal(n.clone()).z>=0?1:-1),l.open=Math.min(1,Math.max(0,f+Math.sign(c-f)*(t/Xi.time)));const u=l.open*l.open*(3-2*l.open);l.kind==="swing"?o.rotation.y=l.dir*(l.side??1)*u*Xi.angle:l.kind==="slide"?o.position.x=l.base+l.dir*(l.dist??0)*u:o.scale.x=1-Xi.fold*u,i=!0}return i}walkStep(t){var d,m;if(!this.keys.size&&!this.stick)return!1;const e=this.keys,n=(e.has("w")||e.has("arrowup")?1:0)-(e.has("s")||e.has("arrowdown")?1:0)+(((d=this.stick)==null?void 0:d.f)??0),i=(e.has("d")?1:0)-(e.has("a")?1:0)+(((m=this.stick)==null?void 0:m.s)??0),r=(e.has("arrowleft")?1:0)-(e.has("arrowright")?1:0),a=this.camera.position,o=this.controls.target,l=o.clone().sub(a);r&&(l.applyAxisAngle(new B(0,1,0),r*t*1.4),o.copy(a).add(l));const h=new B(l.x,0,l.z).normalize(),c=new B(-h.z,0,h.x),f=h.multiplyScalar(n).add(c.multiplyScalar(i));if(f.lengthSq()===0)return!!r;f.normalize().multiplyScalar(1.4*t*Math.min(1,Math.hypot(n,i)));const u=this.model?_g(this.model.levels,a.y):void 0;if(u){let p=this.walls.get(u.id);p||this.walls.set(u.id,p=gg(this.model.walls.filter(y=>y.level===u.id)));const[g,M]=vg(p,[a.x,a.z],[a.x+f.x,a.z+f.z]);if(f.set(g-a.x,0,M-a.z),f.lengthSq()===0)return!!r}return a.add(f),o.add(f),this.followFloor(t),!0}setNorth(t,e){this.model&&(this.model.north=t,this.model.views=this.model.views.map(n=>e.find(i=>i.id===n.id)??n),this.fitSun(),this.invalidate())}fitSun(){var a;if(!this.builder)return;const t=new Ri;if(this.builder.layers.forEach((o,l)=>l!=="site"&&t.expandByObject(o)),t.isEmpty())return;const e=t.getCenter(new B),n=t.getSize(new B).length()/2+2;this.sun.target.position.copy(e);const[i,r]=Sc((a=this.model)==null?void 0:a.north);this.sun.position.copy(e).add(new B(-.45*-r-.75*i,1,-.45*i-.75*r).normalize().multiplyScalar(n*2.2)),Object.assign(this.sun.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.5,far:n*4.5}),this.sun.shadow.camera.updateProjectionMatrix()}}function qs(s){for(let t=s;t;t=t.parent)if(!t.visible)return!1;return!0}function yg(){const s=document.createElement("canvas");s.width=4,s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#9fbfd9"),e.addColorStop(.55,"#d6e3ec"),e.addColorStop(1,"#eef1ef"),t.fillStyle=e,t.fillRect(0,0,4,256);const n=new Ro(s);return n.encoding=Zt,n}const Vo={firstFloorHeight:.5,storyHeight:2.9,ceiling:2.4,doorHead:2,entranceDoorHead:2.33,openingHead:2,windowHead:2,windowHeight:1.1,sweepWindowMin:1.8,wainscotHeight:1.1,hangingDrop:.4,parapetHeight:1.1,extThickness:.15,intThickness:.11,lowConfidence:.6},bg={exterior:{thickness:160,render:!0},interior:{thickness:130,render:!0},koshikabe:{thickness:130,render:!0},sagari:{thickness:130,render:!0},opening:{thickness:0,render:!1},kamachi:{thickness:100,render:!0},guard:{thickness:80,render:!0},parapet:{thickness:120,render:!0}},Al={inner:65,outer:95},Sg={jo:1.6562,tsubo:3.3124};function wg(s){const t=/^\d{3}(\d{2})/.exec(s??"");if(!t)return null;const e=Number(t[1]);return e<18?e*100+70:e*100+30}function Ac(s){const t=/^(\d{3})(\d{2})/.exec(s??"");return t?{width:Number(t[1])*10,height:Number(t[2])*100}:null}class Tg{constructor(){It(this,"counts",new Map)}add(t,e=1){this.counts.set(t,(this.counts.get(t)??0)+e)}list(){return[...this.counts].map(([t,e])=>`${t}（${e} 件）`)}}const Eg={kitchen:850,vanity:800,toilet:400,slop_sink:600,fridge:1800,cupboard:2e3,genkan_tall:2400,genkan_low:900,counter:850,shelf:2e3,washer:1e3,dining:700,desk:700,furniture:450,tvboard:450,sofa3:800,sofa2:800,bed_s:450,bed_sd:450,bed_d:450},Cl=900,Ll=550,Vn={pitch:4,eaveMm:600,thickness:.18,aboveCeiling:.55,wallOuter:.095},Dn={grid:910,railInset:95,railHeight:.8,slab:.12,tread:.03,nosing:.025,riser:.012,guard:1},Cc={scale:100,glyph:{maxSize:2.5,minSegs:5},pen:{wallMin:.15,face:[.17,.3],faceSame:.05,sash:[.136,.16],markMin:.12,treadMax:.07},penFit:{face:.191,sash:.148,faceRange:[.155,.215],sashRatio:[.7,.82],same:.004,merged:.3,thin:.04,shortest:.3},wall:{thickness:[90,130],grid:227.5,snap:35,joinGap:170,reach:140,overshoot:300,minLength:150,groupMin:1500,clusterGap:800,floorMin:1e4},opening:{min:200,markLength:[280,650],entranceMin:900,wideSliding:1200,entranceNear:2500,terraceGap:400,arcPiece:120,arcMin:4,arcFit:.7,arcCover:.3,dot:80,arcRatio:[.75,1.2],doubleRatio:[.3,.65],doorLeaf:[600,1100],fixMin:200,maskCover:40,maskThick:250,maskLong:3e3},tile:{depth:[150,1050],gap:[150,450],merge:15,even:.2,minLength:80,straight:5,joint:.25,domaIn:600,domaMax:6e6},windowNote:{widthTolerance:120,distance:3e3,between:1e3},doorNote:{distance:500},north:{arm:[8,80],middle:[.15,.85],square:6,piece:4,round:.4,radius:[1.5,60],pieces:12,gap:.6,share:.8,glyph:4,longer:.06},step:{depth:[200,600],tol:40,join:30,face:150,grid:[100,600]},deck:{lines:8,pitch:[60,160],cover:.6,span:.5,minLength:600,join:1e3,merge:600,snap:300,penMax:.2,closedCover:.5},balcony:{doorOut:600},room:{minArea:12e5,domaLevel:-200,joTolerance:.5,joRatio:.06,gap:[300,1e3]},stair:{tread:[750,1e3],pitch:[190,290]},stairWalk:{circle:[35,140],circlePieces:240,circleJoin:8,arrow:400,minLine:60,grid:910,pitch:227.5,minTreads:4,treadLength:[550,1150]},carport:{minWall:300,probe:250,join:60,minSide:2400,maxSide:12e3,minArea:12e6,cover:.6,buildingCover:.35},garage:{level:-500,aboveGround:20,shutterHeight:2400,shutterMin:1800,shutterWide:3600,inside:600},ceiling:{pen:[.27,.32],dash:320,gap:170,tilted:5,minLength:1500,step:120,noteNear:1500,reach:600,range:[2e3,4e3],slab:500},voidMark:{min:1500,corner:120,gap:700},guard:{height:1100,near:200},item:{dashMax:200,dashGap:140,corner:90,dashedSize:[400,2700],square:160,washer:[450,760],washerNear:1300,fridge:[560,860],fridgeNear:3500,furnitureLong:[700,2600],furnitureShort:[400,1300],sofa3:1500,labelNear:1e3,storageShort:[250,1e3],storageLong:[350,4e3]},slant:{minAngle:4,angle:1.5,length:[600,5e3],face:[35,75],cover:.4,end:150},maxPages:6,bed:{penMin:.05,gap:65,long:[1750,2350],short:[700,1850],edge:60,pillow:650},fixture:{penMax:.1,join:3,looseJoin:8,wallHalf:65,burner:[110,320],kitchenLong:[1500,3600],kitchenShort:[550,1250],sink:[280,1100],tubMin:450,toiletLong:[500,950],toiletShort:[300,650],basinLong:[350,950],basinShort:[250,650],basinGap:450,drain:[30,120],counterGap:15,counterWidth:[450,2300],counterDepth:[350,800]},porch:{depth:1365,side:455,step:300,minDepth:600,maxDepth:3e3,maxSide:2275,overlap:300,edgeNear:80,edgeCover:.7}},yn={slab:.3,capHeight:.05,capOver:.05,probe:.2,step:.1,ductWidth:.25,ductEnd:.45,ductMinArea:10},Pl=.01,ji={drop:.03,tile:.02},ee={kitchen:.85,tub:.55,tubRim:.08,toiletSeat:.42,toiletTank:.8,vanity:.8,mirror:[1,1.8],bed:.45,headboard:.8,futon:.12},De={dpi:200,underlayQuality:.9,pickRadius:4,shadeMin:60,shadeMax:243,shadeRange:12,outline:1,blob:360,blobShare:.4,speck:80,line:110,evenRange:6,even:.55,chip:700,chipRatio:2,ring:[2,5],chipDark:.35,tint:12,box:300,boxRatio:2.5,boxFill:.65,counter:[450,1200,4e3],counterLight:.2,counterBand:3,counterEdge:.66,light:215,thin:100,beside:[3,7,.5,.8],heavy:150,strip:[64,300,3,3],minThickness:50,maxThickness:330,minLength:100,minNew:100,share:.3,stretch:140,face:25,merge:120,join:260,alone:600,stub:150,touch:130,pillar:400,slim:3,pillarThickness:220,outlined:.8,long:2500,row:60,exteriorThickness:175,scale:100,stair:{dark:120,gap:2,minWidth:570,maxWidth:1050,maxRun:3800,minTread:195,maxTread:250,fill:.15,core:.8,line:.85,newels:[30,110,200],step:1,slack:64,slackTurn:38,inner:150,away:12,exit:130,apart:12,closed:.8,ray:.75,bend:12,dotReach:60,dotRing:.3,sameWidth:150,sameTread:14,lowerPart:.75,minSteps:10,maxSteps:17},outer:{minThickness:100,gap:6e3,near:120,row:130,reach:200,dark:130,over:40,trim:60,along:.75,apart:38,white:248,blank:.85,onEdge:130,missed:100,post:2700,postFill:.8,piece:150,cell:20,open:300,minArea:12,jog:350,overlap:300,off:120},balcony:{edge:120,narrow:200,minArea:1.2},terrace:{cell:2,dark:110,tint:24,minArea:1.5,side:900,fill:.6,grout:[110,225],line:.7,joint:300,share:.5},lowered:{cell:2,dark:110,tint:24,floorTint:10,inward:450,min:1,doma:14,garage:45},voidStair:300,compass:{label:/概略方位|方位/,box:[70,140,8],dark:110,minInk:60,minSize:30,round:.15,inner:.85,reach:.6,gap:.35},elevation:{band:[110,215],tint:18,bandMin:4e3,bandHeight:250,maxHeight:12e3,paper:235,minWidth:3e3,minHeight:3e3,widthTolerance:400,beside:120,diff:30,minWindow:250,maxWindow:2500,floorSnap:150,nameBelow:6e3,pages:4},kitchen:{from:550,extend:2e3,gap:60,line:120},labels:{fonts:["MS UI Gothic","MS PGothic","MS Gothic","Meiryo","Yu Gothic","BIZ UDPGothic","Hiragino Sans","Noto Sans JP","sans-serif"],height:[200,330],gap:[300,1e3],turnBelow:3,heightStep:25,dark:120,tint:60,charMax:450,score:.72,pick:.8,stack:1.6,room:50,roomMax:.6,roomMin:8e5,toilet:[400,750],kitchen:1800,maxArea:{"トイレ|便所":3.5,浴室:5,"洗面|脱衣|ランドリー":9,"WIC|SIC|WCL|FCL|クローゼット|収納|物入|納戸|パントリー":9,玄関:9,書斎:9}},voids:{dark:130,tint:60,shrink:3,angle:[8,82],step:1,gap:2,cover:.85,apart:2,busy:.25,min:1500,corner:250,side:500,on:.9,beside:[80,450],parallel:.5,shrinkLoss:.004},restore:{ink:.002,paper:200,black:24,white:250,range:60,smoothReach:2,smoothRange:22,line:175,tint:60,ridge:26,solid:136,solidReach:2,solidAs:192,pages:4,soft:.37,skewDark:140,skewMin:400,skewMax:2.5,skewStep:.05,skewFrom:.1,skewGain:1.15},opening:{min:250,max:3700,maxInside:3200,touch:60,overlap:20,reach:150,plain:130,post:60,dark:130,black:50,tint:60,over:40,trim:60,long:.75,part:.4,sash:130,arrow:[570,650],barb:[57,115],barbLine:.8,beside:.5,arrowOff:170,gridBeyond:[80,600],gridLine:[600,.25],hingeOut:40,hingeIn:110,arc:.9,leaf:.6,inner:.3,swing:[.72,1.02],swingMax:1400,double:[.36,.52],doubleMin:500,clear:.75,plainOff:.2,doubleWide:650,alike:.06,pocket:.5,pocketThin:.5,insideWindow:180,offCentre:.12,halfDoor:300,doubleMax:1e3,entrance:850,fold:[140,420],foldHalf:[25,130],foldAt:700,foldFoot:40,foldMin:900,foldLine:.9,casement:170,casementAngle:[36,54],casementLine:.92,grain:.2,combined:1e3,single:.6,tick:65,slideMin:600,wide:1400,shutter:2200,sweep:2e3,toCentre:220,same:160,bareArrows:5,bareArc:.9,bareSlide:[600,1900],freeDouble:400,freePair:[15,60],freeArc:[.44,.53],freeLight:215,freeClear:.6,freeEnd:160,freeOff:90,stubSeed:64,stubShare:.7,stubEdge:.45,stubRange:24,stubMax:1500,stubJoin:400,stubFace:.65},stairSide:{inWall:60,toWall:150,share:.5,minBand:60,maxBand:190,line:.75,white:244,tint:8,clear:.8,beyond:400,minLength:300},stack:{long:900,step:50,fine:75,candidates:12,near:100,exterior:2,outside:.5,carried:.75,match:.3,matchStair:.15},auto:{shades:9,rough:.3,shadeMin:140,shadeMax:230,apart:4,dark:60,edge:3,minThickness:70,long:600,cell:400,cellMin:10,reach:9,typical:150,enough:2e4,dense:1.5,flatRange:3,flat:.82,side:3e3,margin:300,walls:6}},rs="flatroof",me=s=>Math.round(s*1e4)/1e4;function Lc([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}function Pc(s,t){const e=Math.max(1,Math.ceil(s/yn.step)),n=[];for(let i=0;i<e;i++){const r=s*i/e,a=s*(i+1)/e;if(!t((r+a)/2))continue;const o=n[n.length-1];o&&r-o[1]<1e-6?o[1]=a:n.push([r,a])}return n}function Rc(s,t,e,n,i=[]){return s.filter(r=>r.level===t&&r.kind==="ext").flatMap(r=>{const a=(r.base??0)+r.height,o=r.b[0]-r.a[0],l=r.b[1]-r.a[1],h=Math.hypot(o,l),c=Math.abs(l)<.001;if(a<e+yn.slab||!c&&Math.abs(o)>.001||h<.05)return[];const f=[o/h,l/h],u=[-f[1],f[0]],d=g=>{const M=r.a[0]+f[0]*g,y=r.a[1]+f[1]*g;return i.some(x=>{const b=x.b[0]-x.a[0],S=x.b[1]-x.a[1],C=Math.hypot(b,S);if(C<.05||Math.abs(b*f[1]-S*f[0])/C>.01)return!1;const L=((M-x.a[0])*b+(y-x.a[1])*S)/C;return Math.abs((M-x.a[0])*S-(y-x.a[1])*b)/C<=.05&&L>=-.01&&L<=C+.01})},m=g=>!d(g)&&[-.2,yn.probe].every(M=>!n.some(y=>Lc([r.a[0]+f[0]*g+u[0]*M,r.a[1]+f[1]*g+u[1]*M],y))),p=(r.thickness+yn.capOver)/2;return Pc(h,m).map(([g,M])=>{const y=g<1e-6?-p:g,x=M>h-1e-6?h+p:M,b=c?[r.a[0]+f[0]*y,r.a[0]+f[0]*x]:[r.a[0]-p,r.a[0]+p],S=c?[r.a[1]-p,r.a[1]+p]:[r.a[1]+f[1]*y,r.a[1]+f[1]*x];return{type:"box",layer:"roof",level:t,tag:rs,material:"roof",box:[me(Math.min(...b)),me(Math.max(...b)),me(a-.01),me(a+yn.capHeight),me(Math.min(...S)),me(Math.max(...S))]}})})}function Ag(s,t){const e=s.filter(g=>g.level===t&&g.material==="roof"),n=e.flatMap(g=>g.polygon);if(!n.length)return[];const i=n.map(g=>g[0]),r=n.map(g=>g[1]),a=Math.min(...i),o=Math.max(...i),l=Math.min(...r),h=Math.max(...r);if((o-a)*(h-l)<yn.ductMinArea)return[];const c=o-a>=h-l,f=c?(l+h)/2:(a+o)/2,u=(c?a:l)+yn.ductEnd,d=(c?o-a:h-l)-yn.ductEnd*2,m=Math.max(...e.map(g=>g.y+g.thickness));return Pc(d,g=>e.some(M=>Lc(c?[u+g,f]:[f,u+g],M.polygon))).map(([g,M])=>{const y=yn.ductWidth/2;return{type:"box",layer:"roof",level:t,tag:rs,material:"flatSteel",shadow:!1,box:c?[me(u+g),me(u+M),me(m),me(m+.006),me(f-y),me(f+y)]:[me(f-y),me(f+y),me(m),me(m+.006),me(u+g),me(u+M)]}})}function xs(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function fo(s){const t=xs(s);if(Math.abs(t)<1e-9){const i=s.length||1;return[s.reduce((r,a)=>r+a[0],0)/i,s.reduce((r,a)=>r+a[1],0)/i]}let e=0,n=0;for(let i=0;i<s.length;i++){const[r,a]=s[i],[o,l]=s[(i+1)%s.length],h=r*l-o*a;e+=(r+o)*h,n+=(a+l)*h}return[e/(6*t),n/(6*t)]}function Ce([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}const St=s=>Math.round(s*1e4)/1e4;function Cg(s){const t=[...s.levels].sort((_,T)=>_.elevation-T.elevation),e=t[t.length-1],n=[],i=[],r=[],a=[],o=[],l=[],h=_=>s.rooms.filter(T=>T.level===_&&T.polygon.length>=3),c=_=>t[_+1];t.forEach((_,T)=>{var A;const k=c(T),E=h(_.id),P=s.walls.filter(R=>R.level===_.id);for(const R of E){const w=R.polygon.map(([U,$])=>[St(U),St($)]);if(r.push({level:_.id,name:R.name,sub:zg(R),label:fo(R.polygon).map(St),labelSize:kg(R),polygon:w,floorOffset:R.floorOffset,ceiling:R.ceiling}),R.void)continue;const H=R.floorOffset,G=(A=R.holes)!=null&&A.length?{holes:R.holes.map(U=>U.map(([$,I])=>[St($),St(I)]))}:{};if(T===0)n.push({layer:_.id,level:_.id,polygon:w,...G,y:-_.elevation,thickness:St(_.elevation+H-.03),material:"found"});else{const U=t[T-1],$=Math.max(U.ceiling,...h(U.id).map(F=>F.floorOffset+(F.ceiling??U.ceiling))),I=Math.min(H-.4,U.elevation+$+.005-_.elevation);n.push({layer:_.id,level:_.id,polygon:w,...G,y:St(I),thickness:St(H-.03-I),material:"ceil"})}n.push({layer:_.id,level:_.id,polygon:w,...G,y:St(H-.03),thickness:.03,material:Fg(R.name)?"concrete":Ng(R.name)||(R.floorOffset??0)<=Og?"tile":"floor",tag:`floor:${R.id}`,tagLabel:`${_.name} ${R.name}`});const[W,X]=fo(R.polygon),z=R.ceiling??_.ceiling;a.push({layer:_.id,level:_.id,at:[St(W),St(H+z-.25),St(X)],intensity:.3,distance:7,decay:1.8}),o.push({type:"downlight",layer:_.id,level:_.id,at:[St(W),St(H+z),St(X)]})}for(const R of E){const w=R.polygon.map(([z,U])=>[St(z),St(U)]),H=R.void?_.ceiling:R.ceiling??_.ceiling,G=R.ceiling==null&&R.floorOffset<0?Math.max(_.ceiling,R.floorOffset+H):R.floorOffset+H,{covered:W,open:X}=Pg(w,k?h(k.id).map(z=>z.polygon):[]);if(!R.void)for(const z of W)n.push({layer:"roof",level:_.id,polygon:z,y:St(G),thickness:.02,material:"ceil"});for(const z of X)n.push({layer:"roof",level:_.id,polygon:z,y:St(G),thickness:.3,material:"ceil"}),n.push({layer:"roof",level:_.id,polygon:z,y:St(G+.3),thickness:.02,material:"roof"})}for(const R of s.walls.filter(w=>w.level===_.id)){const w=R.kind==="ext",H=R.base??Math.min(0,...Il(R,E).map(X=>X.floorOffset)),G=Math.max(_.ceiling,...Il(R,E).map(X=>X.ceiling??_.ceiling)),W=(R.height??(w?_===e?G+.55:_.height:G))-(R.base==null?H:0);i.push({level:_.id,layer:_.id,a:[St(R.a[0]),St(R.a[1])],b:[St(R.b[0]),St(R.b[1])],thickness:R.thickness,kind:R.kind,...H?{base:St(H)}:{},height:St(W),...w?{inside:Dl(R,E),liningHeight:St((_===e?G:_.height)-H)}:{},...w?Zg(R,Dl(R,E),E):{},openings:R.openings.map(X=>{const z=w&&X.type==="door"&&!/^(entrance|shutter)/.test(X.style??""),U=z&&Bg(R,X),$=U&&T===0;return{type:$?"window":X.type,from:St(X.from),to:St(X.to),sill:St(X.style==="shutter"||w&&/^entrance/.test(X.style??"")?0:X.sill-H),head:St(X.style==="shutter"?X.head:X.head-H),...X.type==="door"&&qg(R,X,E)?{glass:!0}:z&&!$?{exterior:!0,...U?{glassDoor:!0}:Vg(R,X,E,P)?{storage:!0}:{}}:{},...$?{style:"window_vertical"}:X.style?{style:X.style}:{},...X.type==="door"&&!w?Xg(R,X,E):{},...X.type==="door"&&!w?jg(R,X,E):{},...X.hinge?{hinge:X.hinge}:{},...X.split!=null?{split:St(X.split)}:{}}})})}});const f=t[0];for(const _ of i){if(_.level!==f.id||_.kind!=="ext")continue;const T=_.base??0,k=St(f.elevation+T-.001),E=_.b[0]-_.a[0],P=_.b[1]-_.a[1],A=Math.hypot(E,P);if(k<=0||A<.01)continue;const R=_.thickness/2-Pl,w=_.thickness/2-Pl,H=E/A,G=P/A,W=-G*R,X=H*R,z=[_.a[0]-H*w,_.a[1]-G*w],U=[_.b[0]+H*w,_.b[1]+G*w],$=[[z[0]+W,z[1]+X],[U[0]+W,U[1]+X],[U[0]-W,U[1]-X],[z[0]-W,z[1]-X]].map(([I,F])=>[St(I),St(F)]);n.push({layer:f.id,level:f.id,polygon:$,y:St(-f.elevation),thickness:k,material:"found"})}t.forEach((_,T)=>{const k=c(T)?h(c(T).id).map(E=>E.polygon):[];o.push(...Rc(i,_.id,_.ceiling,k,c(T)?i.filter(E=>E.level===c(T).id&&E.kind==="ext"&&E.base==null):[]))}),e&&o.push(...Ag(n,e.id));const u=Yg(s);o.push({type:"box",layer:"site",box:[St(u.minX-30),St(u.maxX+30),-.1,0,St(u.minZ-30),St(u.maxZ+30)],material:"grass",shadow:!1}),o.push({type:"box",layer:"site",box:[St(u.minX-2),St(u.maxX+2),0,.01,St(u.minZ-2),St(u.maxZ+2)],material:"gravel",shadow:!1});const d=(u.minX+u.maxX)/2,m=(u.minZ+u.maxZ)/2,p=u.maxX-u.minX,g=u.maxZ-u.minZ,M=Math.max(Math.max(p,g)*.95+6,(e.elevation+e.ceiling)*1.8+2),y=(e.elevation+e.ceiling)/2,[x,b]=Sc(s.north),[S,C]=[-b,x],L=(_,T,k)=>[St(d+M*(_*S+T*x)),k,St(m+M*(_*C+T*b))],v=s.north!=null;l.push({id:"extSW",label:v?"南西":"左下",group:"exterior",pos:L(-.7,-1,4.5),target:[St(d),St(y),St(m)]}),l.push({id:"extSE",label:v?"南東":"右下",group:"exterior",pos:L(.8,-1,5.5),target:[St(d),St(y),St(m)]}),l.push({id:"extNW",label:v?"北西":"左上",group:"exterior",pos:L(-.8,1,4.5),target:[St(d),St(y),St(m)]}),t.forEach((_,T)=>{const k=["roof",...t.slice(T+1).map(E=>E.id)];l.push({id:`plan${_.id}`,label:_.name,group:"plan",pos:[St(d),St(_.elevation+Math.max(p,g)*1.7+4),St(m+g*.35+1)],target:[St(d),_.elevation,St(m)],hide:k,labels:_.id})});for(const _ of t)for(const T of h(_.id)){if(T.void||Math.abs(xs(T.polygon))<3)continue;const k=_.elevation+T.floorOffset,{stand:E,look:P}=T.whole?$g(T.polygon,s.walls.filter(A=>A.level===_.id)):Dg(T.polygon,[...(s.obstacles??[]).filter(A=>A.level===_.id).map(A=>A.box),...Rg(s.walls.filter(A=>A.level===_.id))]);l.push({id:`int${T.id}`,label:T.name||"部屋",group:"interior",pos:[St(E[0]),St(k+1.5),St(E[1])],look:[St(P[0]),St(k+1.5),St(P[1])]})}return{version:1,...s.north!=null?{north:s.north}:{},meta:{name:s.name,subtitle:"図面をなぞって作成",note:"高さ（床・天井・屋根）は、なぞりデータの階高・天井高・床の上がり下がりから自動で作っています。"},levels:t.map(_=>({id:_.id,name:_.name,elevation:_.elevation,height:_.height,ceiling:_.ceiling})),layers:[...t.map(_=>({id:_.id,name:_.name})),{id:"roof",name:"屋根"},{id:"site",name:"敷地"}],rooms:r,walls:i,slabs:n,primitives:o,lights:a,views:l}}const Rl=.3;function Lg(s,[t,e,n,i]){return[[0,t,1],[0,n,-1],[1,e,1],[1,i,-1]].reduce((a,[o,l,h])=>a.flatMap((c,f)=>{const u=a[(f+1)%a.length],d=(c[o]-l)*h,m=(u[o]-l)*h,p=d>=0?[c]:[];if(d*m<0){const g=d/(d-m);p.push([St(c[0]+(u[0]-c[0])*g),St(c[1]+(u[1]-c[1])*g)])}return p}),s)}function Pg(s,t){if(!t.length)return{covered:[],open:[s]};const e=s.every((f,u)=>{const d=s[(u+1)%s.length];return Math.abs(f[0]-d[0])<.001||Math.abs(f[1]-d[1])<.001}),n=s.map(f=>f[0]),i=s.map(f=>f[1]),r=(f,u)=>f>Math.min(...u)&&f<Math.max(...u),a=(f,u)=>[...new Set([...u,...t.flatMap(d=>d.map(m=>St(m[f]))).filter(d=>r(d,u))])].sort((d,m)=>d-m),o=a(0,n),l=a(1,i),h={covered:[],open:[]},c={covered:0,open:0};for(let f=0;f+1<l.length;f++){let u=null;const d=()=>{u&&h[u.kind].push([[u.x0,l[f]],[u.x1,l[f]],[u.x1,l[f+1]],[u.x0,l[f+1]]]),u=null};for(let m=0;m+1<o.length;m++){const p=[(o[m]+o[m+1])/2,(l[f]+l[f+1])/2];if(!e){const M=Lg(s,[o[m],l[f],o[m+1],l[f+1]]),y=M.length>=3?Math.abs(xs(M)):0;if(y<1e-4)continue;const x=[M.reduce((S,C)=>S+C[0],0)/M.length,M.reduce((S,C)=>S+C[1],0)/M.length],b=t.some(S=>Ce(x,S))?"covered":"open";c[b]+=y,h[b].push(M);continue}if(!Ce(p,s)){d();continue}const g=t.some(M=>Ce(p,M))?"covered":"open";c[g]+=(o[m+1]-o[m])*(l[f+1]-l[f]),u&&u.kind===g?u.x1=o[m+1]:(d(),u={kind:g,x0:o[m],x1:o[m+1]})}d()}return c.open<Rl&&c.covered>=c.open?{covered:[s],open:[]}:c.covered<Rl?{covered:[],open:[s]}:h}function Rg(s){return s.flatMap(t=>{const e=t.b[0]-t.a[0],n=t.b[1]-t.a[1],i=Math.hypot(e,n);if(i<1e-6)return[];const r=[e/i,n/i];return t.openings.filter(a=>a.type==="door"&&/swing/.test(a.style??"swing")).map(a=>{const o=(a.from+a.to)/2,l=(a.to-a.from)/2+.1,h=t.a[0]+r[0]*o,c=t.a[1]+r[1]*o;return[h-l,c-l,h+l,c+l]})})}function Dg(s,t=[]){const[e,n,i,r]=Ig(s),a=Math.min(.45,(i-e)/2),o=Math.min(.45,(r-n)/2),l=[{stand:[i-a,r-o],look:[e,n]},{stand:[e+a,r-o],look:[i,n]},{stand:[i-a,n+o],look:[e,r]},{stand:[e+a,n+o],look:[i,r]}],h=([f,u])=>Math.min(1/0,...t.map(([d,m,p,g])=>Math.hypot(Math.max(d-f,0,f-p),Math.max(m-u,0,u-g)))),c=l.find(f=>h(f.stand)>=.5)??l.reduce((f,u)=>h(u.stand)>h(f.stand)?u:f);return{stand:[St(c.stand[0]),St(c.stand[1])],look:[St(c.look[0]),St(c.look[1])]}}function Ig(s){const t=[...new Set(s.map(o=>St(o[0])))].sort((o,l)=>o-l),e=[...new Set(s.map(o=>St(o[1])))].sort((o,l)=>o-l),n=[t[0],e[0],t[t.length-1],e[e.length-1]],i=e.slice(1).map((o,l)=>t.slice(1).map((h,c)=>{const f=(t[c]+h)/2,u=(e[l]+o)/2;return[0,.96].every(d=>[-1,1].every(m=>[-1,1].every(p=>Ce([f+(h-t[c])/2*d*m,u+(o-e[l])/2*d*p],s))))}));let r=n,a=0;for(let o=0;o+1<t.length;o++)for(let l=0;l+1<e.length;l++){let h=t.length-1;for(let c=l;c+1<e.length;c++){let f=o;for(;f<h&&i[c][f];)f++;if(h=f,h===o)break;const u=t[h]-t[o],d=e[c+1]-e[l],m=u*d*Math.min(u,d);m>a+1e-9&&(a=m,r=[t[o],e[l],t[h],e[c+1]])}}return r}function zg(s){if(!s.name||s.whole)return"";const t=[],e=Math.abs(xs(s.polygon));return!s.void&&e>0&&t.push(`${(e/Sg.jo).toFixed(1)}帖`),s.floorOffset&&t.push(`${s.floorOffset>0?"+":""}${Math.round(s.floorOffset*1e3)}`),s.ceiling&&t.push(`CH${Math.round(s.ceiling*1e3)}`),t.join(" ")}function kg(s){const t=Math.abs(xs(s.polygon));return Math.max(.8,Math.min(1.6,Math.sqrt(t)*.45))}const Ng=s=>/浴|ポーチ|玄関|土間/.test(s),Og=-.1,Fg=s=>/ガレージ|車庫|カーポート/.test(s),Ug=/浴室|ユニットバス|バスルーム|^(UB|BATH)$/;function Bg(s,t){return s.openings.some(e=>e.type==="window"&&Math.max(e.from-t.to,t.from-e.to)<=Gg&&!(e.style==="window_fix"&&e.sill<=.01&&Math.abs(Math.max(e.from-t.to,t.from-e.to))<.01))}const Gg=Cc.opening.terraceGap/1e3;function Qs(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=(t.from+t.to)/2,a=s.thickness/2+.15,o=[s.a[0]+e/i*r,s.a[1]+n/i*r];return[1,-1].map(l=>[o[0]-n/i*a*l,o[1]+e/i*a*l])}function Vg(s,t,e,n){const i=r=>n.reduce((a,o)=>a+o.openings.filter(l=>l.type!=="window"&&Qs(o,l).some(h=>Ce(h,r.polygon))).length,0);return e.filter(r=>Qs(s,t).some(a=>Ce(a,r.polygon))).some(r=>Hg.test(r.name)||Wg.test(r.name)&&i(r)===1)}const Hg=/物置|倉庫|納戸|外部収納/,Wg=/^(部屋)?$/;function Xg(s,t,e){const[n,i]=Qs(s,t).map(h=>{var c;return((c=e.find(f=>Ce(h,f.polygon)))==null?void 0:c.name)??""}),r=h=>/トイレ|WC|便所|洗面|脱衣|収納|物入|納戸|クローゼット|CL|WIC|パントリー|SIC|シューズ/.test(h),a=h=>/ホール|廊下|玄関|ポーチ/.test(h),o=h=>/収納|物入|納戸|クローゼット|CL|WIC|パントリー|SIC|シューズ|押入/.test(h),l=o(n)!==o(i)?{closet:!0}:{};return r(n)!==r(i)?{swingTo:r(n)?-1:1,...l}:a(n)!==a(i)?{swingTo:a(n)?-1:1,...l}:l}function jg(s,t,e){const[n,i]=Qs(s,t).map(a=>{var o;return((o=e.find(l=>Ce(a,l.polygon)))==null?void 0:o.name)??""}),r=a=>/LDK|リビング|ダイニング|居間/.test(a);return r(n)===r(i)?{}:{slideFace:r(n)?-1:1}}function qg(s,t,e){const n=s.b[0]-s.a[0],i=s.b[1]-s.a[1],r=Math.hypot(n,i)||1,a=(t.from+t.to)/2,o=s.thickness/2+.15,l=[s.a[0]+n/r*a,s.a[1]+i/r*a];return[1,-1].some(h=>{const c=[l[0]-i/r*o*h,l[1]+n/r*o*h];return e.some(f=>Ug.test(f.name)&&Ce(c,f.polygon))})}function $g(s,t){const e=d=>Math.min(1/0,...t.map(m=>{const p=m.b[0]-m.a[0],g=m.b[1]-m.a[1],M=p*p+g*g||1,y=Math.min(1,Math.max(0,((d[0]-m.a[0])*p+(d[1]-m.a[1])*g)/M));return Math.hypot(d[0]-m.a[0]-p*y,d[1]-m.a[1]-g*y)-m.thickness/2})),n=s.map(d=>d[0]),i=s.map(d=>d[1]);let r=fo(s),a=-1;for(let d=Math.min(...n);d<Math.max(...n);d+=.3)for(let m=Math.min(...i);m<Math.max(...i);m+=.3){const p=Ce([d,m],s)?e([d,m]):-1;p>a&&([r,a]=[[d,m],p])}const o=24,l=d=>[Math.cos(d*2*Math.PI/o),Math.sin(d*2*Math.PI/o)],h=Array.from({length:o},(d,m)=>{const p=l(m);let g=0;for(;g<12;g+=.2){const M=[r[0]+p[0]*g,r[1]+p[1]*g];if(!Ce(M,s)||e(M)<.1)break}return g}),c=d=>[-2,-1,0,1,2].reduce((m,p)=>m+h[(d+p+o)%o],0),f=h.reduce((d,m,p)=>c(p)>c(d)?p:d,0),u=[r[0]+l(f)[0]*3,r[1]+l(f)[1]*3];return{stand:r,look:u}}function Dl(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=[(s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2],o=[a[0]+r[0]*.3,a[1]+r[1]*.3];if(t.some(h=>Ce(o,h.polygon)))return 1;const l=[a[0]-r[0]*.3,a[1]-r[1]*.3];return t.some(h=>Ce(l,h.polygon))?-1:1}function Zg(s,t,e){const n=s.b[0]-s.a[0],i=s.b[1]-s.a[1],r=Math.hypot(n,i);if(r<.15)return{};const a=s.thickness/2+.1,o=[-i/r*t*a,n/r*t*a],l=.05,h=Math.max(1,Math.round(r/l)),c=[];let f=-1;for(let u=0;u<=h;u++){const d=u<h?(u+.5)/h:1,m=u<h&&!e.some(p=>Ce([s.a[0]+n*d+o[0],s.a[1]+i*d+o[1]],p.polygon));if(m&&f<0&&(f=u),!m&&f>=0){const p=f/h*r,g=u/h*r;g-p>=.15&&c.push([St(f===0?-s.thickness/2:p),St(u===h?r+s.thickness/2:g)]),f=-1}}return c.length?{outdoorInside:c}:{}}function Il(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=new Set;for(const o of[.25,.5,.75]){const l=[s.a[0]+e*o,s.a[1]+n*o];for(const h of[1,-1]){const c=[l[0]+r[0]*(s.thickness/2+.05)*h,l[1]+r[1]*(s.thickness/2+.05)*h];t.filter(f=>!f.void&&Ce(c,f.polygon)).forEach(f=>a.add(f))}}return[...a]}function Yg(s){const t=[...s.walls.flatMap(i=>[i.a,i.b]),...s.rooms.flatMap(i=>i.polygon)];if(!t.length)return{minX:0,maxX:8,minZ:0,maxZ:8};const e=t.map(i=>i[0]),n=t.map(i=>i[1]);return{minX:Math.min(...e),maxX:Math.max(...e),minZ:Math.min(...n),maxZ:Math.max(...n)}}const po=.5,Ki=s=>`${Math.round(s[0]/po)}_${Math.round(s[1]/po)}`;function Yr(s,t,e){const n=e[0]-t[0],i=e[1]-t[1],r=n*n+i*i;if(r<1e-9)return null;const a=((s[0]-t[0])*n+(s[1]-t[1])*i)/r;if(a<=1e-6||a>=1-1e-6)return null;const o=t[0]+n*a,l=t[1]+i*a;return Math.hypot(s[0]-o,s[1]-l)<=po?a:null}function Jg(s,t,e,n){const i=[t[0]-s[0],t[1]-s[1]],r=[n[0]-e[0],n[1]-e[1]],a=i[0]*r[1]-i[1]*r[0];if(Math.abs(a)<1e-9)return null;const o=((e[0]-s[0])*r[1]-(e[1]-s[1])*r[0])/a,l=((e[0]-s[0])*i[1]-(e[1]-s[1])*i[0])/a;return o<=1e-6||o>=1-1e-6||l<=1e-6||l>=1-1e-6?null:[s[0]+i[0]*o,s[1]+i[1]*o]}function Kg(s){const t=s.map(()=>[]);s.forEach((i,r)=>{s.forEach((a,o)=>{if(r!==o){for(const l of[a.a,a.b]){const h=Yr(l,i.a,i.b);h!==null&&t[r].push({t:h,p:l})}if(r<o){const l=Jg(i.a,i.b,a.a,a.b);if(l){const h=Yr(l,i.a,i.b),c=Yr(l,a.a,a.b);h!==null&&t[r].push({t:h,p:l}),c!==null&&t[o].push({t:c,p:l})}}}})});const e=[],n=new Set;return s.forEach((i,r)=>{const a=[i.a,...t[r].sort((o,l)=>o.t-l.t).map(o=>o.p),i.b];for(let o=0;o+1<a.length;o++){const l=a[o],h=a[o+1];if(Ki(l)===Ki(h))continue;const c=[Ki(l),Ki(h)].sort().join("|");n.has(c)||(n.add(c),e.push({a:l,b:h}))}}),e}function Qg(s){const t=Kg(s),e=new Map,n=new Map,i=l=>{const h=Ki(l);return e.has(h)||(e.set(h,l),n.set(h,[])),h};for(const l of t){const h=i(l.a),c=i(l.b);n.get(h).push(c),n.get(c).push(h)}const r=(l,h)=>{const c=e.get(l),f=e.get(h);return Math.atan2(f[1]-c[1],f[0]-c[0])};for(const[l,h]of n)h.sort((c,f)=>r(l,c)-r(l,f));const a=new Set,o=[];for(const[l,h]of n)for(const c of h){if(a.has(`${l}>${c}`))continue;const f=[];let u=l,d=c,m=0;for(;!a.has(`${u}>${d}`)&&m++<1e4;){a.add(`${u}>${d}`),f.push(e.get(u));const p=n.get(d),g=p.indexOf(u),M=p[(g-1+p.length)%p.length];u=d,d=M}f.length>=3&&mo(f)>1&&o.push(f)}return o}function mo(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function tx([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}function ex(s,t){const e=[s,[s[0]+7,s[1]+11],[s[0]-11,s[1]-7],[s[0]+11,s[1]-7],[s[0]-7,s[1]+11]];for(const n of e){const i=t.filter(r=>tx(n,r)).sort((r,a)=>mo(r)-mo(a));if(i.length)return i[0]}return null}function nx(s){const t=[];for(let e=0;e<s.length;e++){const n=s[(e-1+s.length)%s.length],i=s[e],r=s[(e+1)%s.length],a=(i[0]-n[0])*(r[1]-i[1])-(i[1]-n[1])*(r[0]-i[0]);Math.abs(a)>1e-6&&t.push(i)}return t}const Pi=s=>{const t=s.p1[0]===s.p2[0],e=t?1:0;return{v:t,at:s.p1[1-e],from:Math.min(s.p1[e],s.p2[e]),to:Math.max(s.p1[e],s.p2[e]),t:s.thickness}};function ix(s,t,e,n){const i=De.outer,r=n.t/2+i.over,a=Math.ceil((n.from+i.trim)/e),o=Math.floor((n.to-i.trim)/e);if(o-a<3)return 2;const l=(f,u)=>{const d=Math.round(t.x+(n.v?u:f)),m=Math.round(t.y+t.height-(n.v?f:u));return d>=0&&m>=0&&d<s.width&&m<s.height&&s.data[m*s.width+d]<=i.dark};let h=0,c=-1/0;for(let f=Math.round((n.at-r)/e);f<=(n.at+r)/e;f++){let u=0;for(let d=a;d<=o;d++)(l(d,f)||l(d,f+1))&&u++;u<(o-a+1)*i.along||(f-c)*e<i.apart||(h++,c=f)}return h}function sx(s,t,e,n){const i=De.outer,r=(o,l)=>{let h=0,c=0;for(let f=Math.ceil((n.from+i.trim)/e);f<(n.to-i.trim)/e;f++)for(let u=Math.round((n.at+o)/e);u<(n.at+l)/e;u++){const d=Math.round(t.x+(n.v?u:f)),m=Math.round(t.y+t.height-(n.v?f:u));c++,d>=0&&m>=0&&d<s.width&&m<s.height&&s.data[m*s.width+d]>=i.white&&h++}return c?h/c:0},a=n.t/2;return r(-a*.6,a*.6)>=i.blank&&r(-a-300,-a-100)<.5&&r(a+100,a+300)<.5}function rx(s){const t=De.outer,e=[];for(const n of s)if(!(n.t<t.minThickness))for(const i of[-1,1]){const r=i>0?n.to:n.from;let a=1/0;for(const o of s)if(o!==n){if(o.v===n.v){if(Math.abs(o.at-n.at)>t.row)continue;const l=i>0?o.from-r:r-o.to;l>0&&(a=Math.min(a,l))}else if(n.at>=o.from-t.reach&&n.at<=o.to+t.reach){const l=(o.at-r)*i;l>o.t/2+t.near&&(a=Math.min(a,l))}}a>0&&a<=t.gap&&e.push({...n,from:i>0?r:r-a,to:i>0?r+a:r})}return e}function t1(s,t,e,n){const i=De.outer,r=e.map(Pi);if(!r.length)return null;const a=rx(r).filter(L=>{const v=L.to-L.from<=i.near?2:ix(s,t,n,L);return v>=2||v===1&&L.t>=De.exteriorThickness&&sx(s,t,n,L)}),o=[...r,...a],l=L=>o.flatMap(v=>v.v===L?[v.at-v.t,v.at+v.t]:[v.from-v.t,v.to+v.t]),h=l(!0),c=l(!1),f=i.cell,u=i.open*2+f*4,d=Math.min(...h)-u,m=Math.min(...c)-u,p=Math.ceil((Math.max(...h)+u-d)/f),g=Math.ceil((Math.max(...c)+u-m)/f),M=new Uint8Array(p*g);for(const L of o){const v=L.t/2,_=v,[T,k,E,P]=L.v?[L.at-v,L.at+v,L.from-_,L.to+_]:[L.from-_,L.to+_,L.at-v,L.at+v];for(let A=Math.round((E-m)/f);A<(P-m)/f;A++)M.fill(1,A*p+Math.round((T-d)/f),A*p+Math.ceil((k-d)/f))}const y=new Uint8Array(p*g),x=[0];for(y[0]=1;x.length;){const L=x.pop(),v=L%p,_=(L-v)/p;for(const T of[v>0?L-1:-1,v<p-1?L+1:-1,_>0?L-p:-1,_<g-1?L+p:-1])T>=0&&!y[T]&&!M[T]&&(y[T]=1,x.push(T))}const b=Dc(y.map(L=>1-L),p,g,Math.round(i.open/f)),S=ox(b,p,g);if(!S||S.n*f*f<i.minArea*1e6)return null;const C=Ho(S.mask,p,g).map(([L,v])=>[d+L*f,m+v*f]);return ax(C,r)}function Dc(s,t,e,n){const i=(r,a)=>{let o=r;for(const l of[1,t]){const h=o.slice();for(let c=0;c<o.length;c++)if(o[c]===a)for(let f=-n;f<=n;f++){const u=c+f*l;u>=0&&u<h.length&&(l!==1||Math.floor(u/t)===Math.floor(c/t))&&(h[u]=a)}o=h}return o};return i(i(s,0),1)}function ox(s,t,e){const n=new Uint8Array(t*e);let i=[];for(let a=0;a<s.length;a++){if(!s[a]||n[a])continue;const o=[a];n[a]=1;for(let l=0;l<o.length;l++){const h=o[l],c=h%t;for(const f of[c>0?h-1:-1,c<t-1?h+1:-1,h-t,h+t])f>=0&&f<s.length&&s[f]&&!n[f]&&(n[f]=1,o.push(f))}o.length>i.length&&(i=o)}if(!i.length)return null;const r=new Uint8Array(t*e);for(const a of i)r[a]=1;return{mask:r,n:i.length}}function Ho(s,t,e){const n=(u,d)=>u>=0&&d>=0&&u<t&&d<e&&s[d*t+u]===1,i=s.indexOf(1),r=i%t,a=(i-r)/t;let o=r,l=a,h=1,c=0;const f=[];do{const u=o+(h>0?0:h<0||c>0?-1:0),d=l+(c>0?0:c<0?-1:h>0?0:-1),m=o+(h>0?0:h<0?-1:c>0?0:-1),p=l+(c>0?0:c<0||h>0?-1:0);n(m,p)?(f.push([o,l]),[h,c]=[c,-h]):n(u,d)||(f.push([o,l]),[h,c]=[-c,h]),o+=h,l+=c}while(o!==r||l!==a||f.length>1e5);return f.push([r,a]),f}function ax(s,t){const e=De.outer;let n=s;for(;;){let a=ms(n);if(a.length<4)return null;if(a=os(a),n=as(a),a.length<=4)break;const o=a.reduce((f,u,d)=>Xn(u)<Xn(a[f])?d:f,0);if(Xn(a[o])>=e.jog)break;const l=a[(o+a.length-1)%a.length],h=a[(o+1)%a.length],c=Xn(l)>=Xn(h)?l.at:h.at;l.at=h.at=c,a.splice(o,1),n=as(os(a))}const i=ms(n);for(const a of i){const o=Math.min(a.a,a.b),l=Math.max(a.a,a.b),h=new Map;for(const f of t){const u=Math.min(l,f.to)-Math.max(o,f.from);f.v!==a.v||u<e.overlap||Math.abs(f.at-a.at)>f.t/2+e.off||h.set(f.at,(h.get(f.at)??0)+u)}const c=[...h].sort((f,u)=>u[1]-f[1])[0];c&&(a.at=c[0])}const r=as(os(i)).map(([a,o])=>[Math.round(a),Math.round(o)]);return r.length>=4?r:null}const Xn=s=>Math.abs(s.b-s.a);function ms(s){return s.map((t,e)=>{const n=s[(e+1)%s.length],i=t[0]===n[0];return i?{v:i,at:t[0],a:t[1],b:n[1]}:{v:i,at:t[1],a:t[0],b:n[0]}}).filter(t=>t.a!==t.b)}function os(s){const t=s.map(e=>({...e}));for(let e=0;t.length>1&&e<t.length;){const n=t[(e+1)%t.length];if(t[e].v!==n.v){e++;continue}const i=t[e],r=Xn(i)>=Xn(n)?i.at:n.at;t[e]={v:i.v,at:r,a:i.a,b:n.b},t.splice((e+1)%t.length,1),e=0}return t}function as(s){const t=s.map((e,n)=>{const i=s[(n+s.length-1)%s.length];return e.v?[e.at,i.at]:[i.at,e.at]});return s.forEach((e,n)=>{const i=t[n],r=t[(n+1)%t.length],a=e.v?1:0;e.a=i[a],e.b=r[a]}),t}const Wo=s=>ms(s).map(t=>({v:t.v,at:t.at,from:Math.min(t.a,t.b),to:Math.max(t.a,t.b)}));function e1(s,t,e,n,i,r){const a=De.outer,o=n.map(Pi),l=[];for(const h of Wo(i)){const c=o.filter(m=>m.v===h.v&&Math.abs(m.at-h.at)<=a.onEdge&&m.to>h.from&&m.from<h.to);if(!c.length)continue;const f=c.reduce((m,p)=>p.to-p.from>m.to-m.from?p:m).t,u=m=>c.some(g=>m>=g.from-f/2&&m<=g.to+f/2)?!1:[-.3,-.15,0,.15,.3].filter(g=>{const M=h.at+f*g,y=Math.round(t.x+(h.v?M:m)/r),x=Math.round(t.y+t.height-(h.v?m:M)/r);return y>=0&&x>=0&&y<s.width&&x<s.height&&Math.abs(s.data[x*s.width+y]-e)<=De.shadeRange}).length>=4;let d=null;for(let m=h.from;m<=h.to;m+=r){if(u(m)){d??(d=m);continue}if(d!==null&&m-d>=a.missed){const p=Math.round(d),g=Math.round(m);l.push(h.v?{p1:[h.at,p],p2:[h.at,g],thickness:f}:{p1:[p,h.at],p2:[g,h.at],thickness:f})}d=null}}return l}function lx(s,t,e,n,i,r){const a=Ho(s,t,e).map(([l,h])=>[n+l*r,i+h*r]),o=os(ms(a));return o.length>=4?as(o).map(([l,h])=>[Math.round(l),Math.round(h)]):null}function n1(s,t){const e=De.outer,n=De.balcony,i=[...s.map(Pi),...Wo(t).map(C=>({...C,t:n.edge}))];if(!i.length)return[];const r=C=>i.flatMap(L=>L.v===C?[L.at-L.t,L.at+L.t]:[L.from-L.t,L.to+L.t]),a=r(!0),o=r(!1),l=e.cell,h=l*4,c=Math.min(...a)-h,f=Math.min(...o)-h,u=Math.ceil((Math.max(...a)+h-c)/l),d=Math.ceil((Math.max(...o)+h-f)/l),m=new Uint8Array(u*d);for(const C of i){const L=Math.max(C.t/2,l),[v,_,T,k]=C.v?[C.at-L,C.at+L,C.from-L,C.to+L]:[C.from-L,C.to+L,C.at-L,C.at+L];for(let E=Math.max(0,Math.round((T-f)/l));E<Math.min(d,(k-f)/l);E++)m.fill(1,E*u+Math.max(0,Math.round((v-c)/l)),E*u+Math.min(u,Math.ceil((_-c)/l)))}const p=new Uint8Array(u*d),g=[0];for(p[0]=1;g.length;){const C=g.pop(),L=C%u,v=(C-L)/u;for(const _ of[L>0?C-1:-1,L<u-1?C+1:-1,v>0?C-u:-1,v<d-1?C+u:-1])_>=0&&!p[_]&&!m[_]&&(p[_]=1,g.push(_))}const M=new Uint8Array(u*d);for(let C=0;C<M.length;C++){if(p[C]||m[C])continue;const L=C%u,v=(C-L)/u;Ic([c+(L+.5)*l,f+(v+.5)*l],t)||(M[C]=1)}const y=[],x=new Uint8Array(u*d),b=Math.round(n.narrow/l),S=Dc(M,u,d,b);for(let C=0;C<S.length;C++){if(!S[C]||x[C])continue;const L=[C];x[C]=1;for(let k=0;k<L.length;k++){const E=L[k],P=E%u;for(const A of[P>0?E-1:-1,P<u-1?E+1:-1,E-u,E+u])A>=0&&A<S.length&&S[A]&&!x[A]&&(x[A]=1,L.push(A))}if(L.length*l*l<n.minArea*1e6)continue;const v=new Uint8Array(u*d);for(const k of L)v[k]=1;const _=Ho(v,u,d).map(([k,E])=>[c+k*l,f+E*l]),T=os(ms(_));T.length<4||y.push(as(T).map(([k,E])=>[Math.round(k),Math.round(E)]))}return y}function i1(s,t,e,n,i){const r=De.outer,a=n.map(Pi).filter(c=>c.t>=De.exteriorThickness),o=[],l=(c,f)=>{const u=Math.round(t.x+c/i),d=Math.round(t.y+t.height-f/i);return u>=0&&d>=0&&u<s.width&&d<s.height&&Math.abs(s.data[d*s.width+u]-e)<=De.shadeRange},h=(c,f)=>n.some(u=>{const d=Pi(u),[m,p]=d.v?[f,c]:[c,f];return Math.abs(p-d.at)<=d.t/2&&m>=d.from-d.t/2&&m<=d.to+d.t/2});for(const c of a.filter(f=>!f.v))for(const f of a.filter(u=>u.v)){const u=f.at,d=c.at,m=Math.min(c.t,f.t);if(u>c.from-m&&u<c.to+m&&d>f.from-m&&d<f.to+m||Math.max(c.from-u,u-c.to)>r.post||Math.max(f.from-d,d-f.to)>r.post||h(u,d))continue;let p=0,g=0;for(let L=-.3;L<=.31;L+=.15)for(let v=-.3;v<=.31;v+=.15)g++,l(u+L*m,d+v*m)&&p++;if(p<g*r.postFill)continue;const M=(L,v)=>{let _=0;const T=L?f.t:c.t;for(;_<r.post&&[-.3,-.15,0,.15,.3].filter(k=>L?l(u+k*T,d+v*(_+i)):l(u+v*(_+i),d+k*T)).length>=4;)_+=i;return _},[y,x,b,S]=[M(!1,-1),M(!1,1),M(!0,-1),M(!0,1)],C=L=>Math.round(L);o.push({p1:[C(u-y),C(d)],p2:[C(u+x),C(d)],thickness:c.t},{p1:[C(u),C(d-b)],p2:[C(u),C(d+S)],thickness:f.t})}return o}function s1(s,t){const e=De.outer,n=Wo(t);return s.flatMap(i=>{const r=Pi(i),a=r.v?1:0,o=t.filter(c=>Math.abs(c[1-a]-r.at)<=e.onEdge).map(c=>c[a]).concat(n.filter(c=>c.v!==r.v&&r.at>c.from&&r.at<c.to).map(c=>c.at)).filter(c=>c>r.from+e.piece&&c<r.to-e.piece).sort((c,f)=>c-f),l=[r.from,...o.filter((c,f)=>f===0||c-o[f-1]>e.piece),r.to],h=[];for(let c=0;c+1<l.length;c++){const f=(l[c]+l[c+1])/2,d=n.some(p=>p.v===r.v&&Math.abs(p.at-r.at)<=e.onEdge&&f>=p.from-20&&f<=p.to+20)||!Ic(r.v?[r.at,f]:[f,r.at],t),m=h[h.length-1];m&&m.exterior===d?m.to=l[c+1]:h.push({from:l[c],to:l[c+1],exterior:d})}return h.map(c=>({...i,p1:r.v?[r.at,c.from]:[c.from,r.at],p2:r.v?[r.at,c.to]:[c.to,r.at],exterior:c.exterior}))})}function Ic([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}function cx(s){const t=s;return!t||t.format!=="plan-interchange"||!Array.isArray(t.floors)?!1:"y_up"in t||t.floors.some(e=>(e.walls??[]).some(n=>Array.isArray(n.p1)))}const Jr=bg,gn=(Al.outer-Al.inner)/2;function hx(s){var r,a,o,l,h;if(s.y_up===!1)throw new Error("y が下向きの座標には、まだ対応していません");const t=[],e=[],n=s.floors.map((c,f)=>{var _,T,k,E,P,A,R;const u=[],d=[],m=[],p=[],g=new Map((c.walls??[]).map(w=>[w.id,w])),M=new Map,y=Math.min(0,...(c.rooms??[]).map(w=>w.floor_level_mm??0));for(const w of c.walls??[]){if(w.kind==="kamachi"&&y===0)continue;const H=Jr[w.kind],G=H??Jr.interior;if(!G.render)continue;H||e.push({floor:c.id,message:`知らない壁の種類「${w.kind}」（${w.id}）を内壁として表示`,position:[(w.p1[0]+w.p2[0])/2,(w.p1[1]+w.p2[1])/2]});let W=[...w.p1],X=[...w.p2];if(w.kind==="exterior"&&w.outside){const U=X[0]-W[0],$=X[1]-W[1],I=Math.hypot(U,$)||1,F=w.outside==="right"?[$/I,-U/I]:[-$/I,U/I],j=[U/I,$/I];W=[W[0]+F[0]*gn-j[0]*gn,W[1]+F[1]*gn-j[1]*gn],X=[X[0]+F[0]*gn+j[0]*gn,X[1]+F[1]*gn+j[1]*gn],M.set(w.id,gn)}const z=w.kind==="exterior"?"exterior":w.kind==="koshikabe"||w.kind==="guard"?"wainscot":w.kind==="parapet"?"outdoor":"interior";u.push({id:w.id,kind:z,start:W,end:X,thickness:G.thickness,...(w.kind==="koshikabe"||w.kind==="guard")&&w.height_mm?{heightMm:w.height_mm}:{},...w.kind==="sagari"?{hanging:!0,hangMm:w.drop_mm??null}:{},...w.kind==="kamachi"?{baseMm:y,heightMm:-y}:{}})}for(const w of c.openings??[]){const H=g.get(w.wall),G=w.type,W=G.startsWith("window")?"window":G==="pass_through"?"opening":"door";if(H&&!((_=Jr[H.kind])!=null&&_.render))continue;const X=w.height_mm==null&&W==="window"?wg(w.code):null,z=w.height_mm??X;d.push({id:w.id,category:W,type:G,wallId:w.wall,offset:w.from_mm+w.width_mm/2+(M.get(w.wall)??0),width:w.width_mm,height:z,sillHeight:w.sill_mm??null,symbol:null,isEntrance:G.startsWith("entrance"),hinge:w.hinge??null,...w.split_mm!=null?{split:w.split_mm+(M.get(w.wall)??0)}:{},...X!=null?{heightSource:"code"}:{}})}const x=(c.walls??[]).filter(w=>w.kind!=="guard"&&w.kind!=="parapet").map(w=>({a:w.p1,b:w.p2})),b=Qg(x);for(const w of c.rooms??[]){const H=w.points&&w.points.length>=3?w.points:ex(w.seed,b);H||e.push({floor:c.id,message:`部屋「${w.name}」が壁で閉じていない（床を作れない）`,position:w.seed}),m.push({id:`${c.id}-${w.id}`,name:w.name,polygon:H?nx(H).map(G=>[Math.round(G[0]),Math.round(G[1])]):null,labelPosition:w.seed,floorLevelMm:w.floor_level_mm??0,ceilingMm:w.ceiling_mm??null})}if(c.outline&&c.outline.length>=3&&(c.rooms??[]).every(w=>w.points)){const w=(c.lowered??[]).filter(W=>W.points.length>=4),H=[...w.map(W=>W.points),...(c.rooms??[]).map(W=>W.points)];(H.length?fx(c.outline,H):[{ring:c.outline,holes:[]}]).forEach(({ring:W,holes:X},z)=>m.push({id:`${c.id}-outline${z?z+1:""}`,name:`${f+1}階`,polygon:W,whole:!0,...X.length?{holes:X}:{}}));for(const W of w)m.push({id:`${c.id}-${W.id}`,name:W.name,polygon:W.points,labelPosition:null,floorLevelMm:W.floor_level_mm,ceilingMm:Math.round(Vo.ceiling*1e3-W.floor_level_mm)})}for(const w of[...c.fixtures??[],...c.storage??[],...c.furniture??[]]){if(!w.size_mm){e.push({floor:c.id,message:`設備 ${w.id}（${w.kind??w.part??"?"}）は大きさ（size_mm）がないので置けない`,position:w.pos});continue}const[H,G]=w.size_mm;p.push({id:w.id,type:ux(w.kind),position:[w.pos[0],w.pos[1]],size:[H,G],rotation:w.rot_deg??0,height:w.height_mm??null,...w.back?{back:w.back,parts:(w.parts??[]).map(W=>({kind:W.kind,position:W.pos,size:W.size_mm}))}:{}})}const S=[];for(const w of c.stairs??[]){if(!((T=w.cells)!=null&&T.length)&&!((k=w.steps)!=null&&k.length)){e.push({floor:c.id,message:`階段 ${w.id} にマスがない（作らない）`});continue}S.push({id:w.id,cells:w.cells??[],rail:w.rail??null,...(E=w.steps)!=null&&E.length?{steps:w.steps,open:!!w.open,...(P=w.guards)!=null&&P.length?{guards:w.guards}:{},...(A=w.holes)!=null&&A.length?{holes:w.holes}:{}}:{}})}const C=(c.roofs??[]).map(w=>({id:w.id,kind:w.kind,points:w.points,pitch:w.pitch??null,eaveMm:w.eave_mm??null,ridge:w.ridge??null,slope:w.slope??null})),L=(c.ceilings??[]).map(w=>({id:w.id,kind:w.kind,points:w.points,heightMm:w.height_mm??null})),v=(c.outdoor??[]).filter(w=>{var H;return(w.kind==="porch"||w.kind==="step"||w.kind==="balcony")&&(((H=w.points)==null?void 0:H.length)??0)>=3}).map(w=>({kind:w.kind,points:w.points}));return{id:c.id,level:f+1,levelMm:c.level_mm??null,floorHeightMm:c.floor_height_mm??null,walls:u,openings:d,rooms:m,fixtures:p,stairs:S,roofs:C,ceilings:L,outdoor:v,voids:(c.voids??[]).map(w=>w.points),...(R=c.steps)!=null&&R.length?{steps:c.steps.map(w=>w.points)}:{}}});return{pi:{format:"plan-interchange",version:s.version,units:"mm",source:{tool:((r=s.meta)==null?void 0:r.created_by)??"jw-auto-plan",cad:"walkinhome",stage:s.stage??"detected",title:((a=s.meta)==null?void 0:a.title)??null,projectId:((o=s.meta)==null?void 0:o.project_id)??null},glToFlMm:((l=s.meta)==null?void 0:l.gl_to_fl_mm)??null,northDeg:((h=s.meta)==null?void 0:h.north_deg)??null,floors:n,warnings:[...s.warnings??[],...e,...t.map(c=>{const f=/^([^：]+)：(.*)$/.exec(c);return f?{floor:f[1],message:f[2]}:{message:c}})]},notes:t}}function ux(s){return s?/kitchen/i.test(s)?"kitchen":/^ub$|unit_?bath|^bath/i.test(s)?"unit_bath":/toilet|^wc$/i.test(s)?"toilet":/slop/i.test(s)?"slop_sink":/^washer$/i.test(s)?"washer":/vanity|wash|sink/i.test(s)?"vanity":s:"other"}function fx(s,t){const n=s.map(d=>d[0]),i=s.map(d=>d[1]),r=Math.min(...n)-25,a=Math.min(...i)-25,o=Math.ceil((Math.max(...n)+25-r)/25),l=Math.ceil((Math.max(...i)+25-a)/25),h=(d,m,p)=>{let g=!1;for(let M=0,y=d.length-1;M<d.length;y=M++)d[M][1]>p!=d[y][1]>p&&m<(d[y][0]-d[M][0])*(p-d[M][1])/(d[y][1]-d[M][1])+d[M][0]&&(g=!g);return g},c=new Uint8Array(o*l);for(let d=0;d<l;d++)for(let m=0;m<o;m++){const p=r+(m+.5)*25,g=a+(d+.5)*25;h(s,p,g)&&!t.some(M=>h(M,p,g))&&(c[d*o+m]=1)}const f=[],u=new Uint8Array(o*l);for(let d=0;d<c.length;d++){if(!c[d]||u[d])continue;const m=new Uint8Array(o*l),p=[d];u[d]=1;for(let y=0;y<p.length;y++){const x=p[y],b=x%o;m[x]=1;for(const S of[b>0?x-1:-1,b<o-1?x+1:-1,x-o,x+o])S>=0&&S<c.length&&c[S]&&!u[S]&&(u[S]=1,p.push(S))}if(p.length<16)continue;const g=lx(m,o,l,r,a,25);if(!g)continue;const M=t.filter(y=>y.every(x=>h(g,x[0],x[1])));f.push({ring:g,holes:M})}return f}const ae=s=>Math.round(s*1e4)/1e4,Vt={front:{color:"#ece9e3",roughness:.28},counter:{color:"#f3f2ef",roughness:.22},plinth:{color:"#3b3c3e",roughness:.6},carcass:{color:"#4a4b4d",roughness:.7},seam:{color:"#2b2c2e",roughness:.8},china:{color:"#f7f7f5",roughness:.12},seat:{color:"#efefec",roughness:.3},hob:{color:"#161718",roughness:.08,metalness:.2},ring:{color:"#55585c",roughness:.3},mirror:{color:"#9eadb4",roughness:.05,metalness:.7},mirrorFrame:{color:"#b4b8bb",roughness:.3,metalness:.6},ubFloor:{color:"#c9cbca",roughness:.7},apron:{color:"#eeeeeb",roughness:.25},fridge:{color:"#e4e5e4",roughness:.25,metalness:.15},washer:{color:"#f1f1ef",roughness:.3},shoe:{color:"#d9cbb6",roughness:.55},leg:{color:"#4a3a2c",roughness:.6}};function dx(s,t,e){const n=(E,P)=>{const[A,R]=e(E),w=P[0]/2e3,H=P[1]/2e3;return[A-w,A+w,R-H,R+H]},i=n(s.position,s.size),r=E=>{var A;const P=(A=s.parts)==null?void 0:A.find(R=>R.kind===E);return P?n(P.position,P.size):null},a=[],o=([E,P,A,R],w,H,G,W=0)=>{P-E>.002&&R-A>.002&&H-w>.001&&a.push({type:"box",layer:t,level:t,material:G,box:[ae(E),ae(P),ae(w),ae(H),ae(A),ae(R)],...W?{radius:W}:{}})},l=(E,P,A,R,w,H)=>a.push({type:"cylinder",layer:t,level:t,material:H,at:[ae(E),ae((R+w)/2),ae(P)],radius:ae(A),height:ae(w-R)}),h=([E,P,A,R],w)=>[E+w,P-w,A+w,R-w],c=s.back??"n",f=c==="n"||c==="s",u=f?i[1]-i[0]:i[3]-i[2],d=f?i[3]-i[2]:i[1]-i[0],m=f?(i[0]+i[1])/2:(i[2]+i[3])/2,p=c==="n"?i[2]:c==="s"?i[3]:c==="w"?i[0]:i[1],g=c==="n"||c==="w"?1:-1,M=(E,P)=>f?[m+E,p+g*P]:[p+g*P,m+E],y=(E,P,A,R)=>{const[w,H]=M(E,A),[G,W]=M(P,R);return[Math.min(w,G),Math.max(w,G),Math.min(H,W),Math.max(H,W)]},x=(E,P,A,R,w,H,G)=>{const X=[],z=(j,K)=>{const Q=j/32*Math.PI*2,[Z,Y]=M(E+Math.cos(Q)*A,P+Math.sin(Q)*R);return[ae(Z),ae(K),ae(Y)]},[U,$]=M(E,P),I=(f?1:-1)*g<0,F=(j,K,Q)=>X.push(...I?[j,Q,K]:[j,K,Q]);for(let j=0;j<32;j++)F([ae(U),ae(H),ae($)],z(j+1,H),z(j,H)),F([ae(U),ae(w),ae($)],z(j,w),z(j+1,w)),F(z(j,w),z(j+1,H),z(j+1,w)),F(z(j,w),z(j,H),z(j+1,H));a.push({type:"mesh",layer:t,level:t,triangles:X,material:G})},b=(E,P,A,R)=>E.forEach(w=>o(y(w-.002,w+.002,P,P+.003),A,R,Vt.seam)),S=(E,P,A,R)=>E.forEach(w=>o(y(A,R,P,P+.003),w-.002,w+.002,Vt.seam)),C=(E,P,A,R)=>o(y(E,P,A,A+.022),R-.008,R+.008,"stainless",.006),L=(E,P,A,R)=>o(y(E-.008,E+.008,P,P+.022),A,R,"stainless",.006),v=(E,P,A,R,w,H=0)=>{const[G,W,X,z]=E,U=[G,W,...P.flatMap(I=>[I[0],I[1]])].map(I=>Math.min(W,Math.max(G,I))).sort((I,F)=>I-F),$=[X,z,...P.flatMap(I=>[I[2],I[3]])].map(I=>Math.min(z,Math.max(X,I))).sort((I,F)=>I-F);for(let I=0;I+1<U.length;I++)for(let F=0;F+1<$.length;F++){const j=(U[I]+U[I+1])/2,K=($[F]+$[F+1])/2;P.some(Q=>j>Q[0]&&j<Q[1]&&K>Q[2]&&K<Q[3])||o([U[I],U[I+1],$[F],$[F+1]],A,R,w,H)}},_=(E,P,A,R)=>{const[w,H,G,W]=E,X=.006,z=P-A;o(E,z-X,z,R),o([w,H,G,G+X],z,P,R),o([w,H,W-X,W],z,P,R),o([w,w+X,G,W],z,P,R),o([H-X,H,G,W],z,P,R),l((w+H)/2,(G+W)/2,.035,z,z+.002,"steel")},T=(E,P,A,R,w)=>{const[H,G]=M(E,P);l(H,G,.024,A,A+.04,"stainless"),l(H,G,.013,A+.04,A+R,"stainless"),o(y(E-.011,E+.011,P,P+w),A+R-.022,A+R,"stainless"),o(y(E+.012,E+.11,P-.008,P+.008),A+R*.55,A+R*.55+.014,"stainless")},k=(E,P,A,R,w,H,G={})=>{var j,K;const W=G.plinth??0,X=.018,z=.0025;W&&o(y(E+.01,P-.01,0,A-.06),R,R+W,Vt.plinth);const U=R+W;o(y(E,P,0,A-X),U,w,Vt.carcass);const $=Math.max(1,Math.round((P-E)/.6)),I=(P-E)/$,F=(j=G.drawers)!=null&&j.length?[U,...G.drawers.map(Q=>U+(w-U)*Q),w]:[U,w];for(let Q=0;Q<$;Q++)for(let Z=0;Z+1<F.length;Z++){const Y=E+I*Q+z,at=E+I*(Q+1)-z;o(y(Y,at,A-X,A),F[Z]+z,F[Z+1]-z,H,.003)}if((K=G.drawers)!=null&&K.length)for(const Q of F.slice(1))for(let Z=0;Z<$;Z++)C(E+I*Z+.06,E+I*(Z+1)-.06,A,Q-.04);else for(let Q=0;Q<$;Q++){const Z=E+I*(Q+.5),Y=Q%2===0?1:-1,at=G.tall?[U+(w-U)*.42,U+(w-U)*.58]:[w-.2,w-.05];L(Z+Y*(I/2-.05),A,at[0],at[1])}};if(s.type==="kitchen"||s.type==="counter"){const E=ee.kitchen,P=d,A=r("sink"),R=r("cooktop");if(k(-u/2+.005,u/2-.005,P-.025,0,E-.04,Vt.front,{plinth:.08,drawers:[.38,.72]}),v(i,A?[A]:[],E-.04,E,Vt.counter,A?0:.006),A){_(h(A,.01),E,.2,"stainless"),o(A,E-.002,E+.001,"alu");const[w,H]=[(A[0]+A[1])/2,(A[2]+A[3])/2],G=f?w-m:H-m,W=f?Math.min(Math.abs(A[2]-p),Math.abs(A[3]-p)):Math.min(Math.abs(A[0]-p),Math.abs(A[1]-p));T(G,Math.max(.03,W-.05),E,.32,.2)}if(R){o(R,E,E+.006,Vt.hob);const[w,H,G,W]=R,X=H-w>=W-G,z=X?H-w:W-G,U=X?W-G:H-w;for(const[$,I,F]of[[.27,.42,1],[.73,.42,1],[.5,.78,.7]]){const j=X?w+z*$:w+U*I,K=X?G+U*I:G+z*$,Q=Math.min(z,U)*.19*F;l(j,K,Q,E+.006,E+.0068,Vt.ring),l(j,K,Q-.006,E+.0068,E+.0072,Vt.hob)}}}else if(s.type==="unit_bath"){o(i,0,.05,Vt.ubFloor);const E=i[1]-i[0]>=i[3]-i[2],P=r("tub")??(E?[i[0]+.05,i[1]-.05,i[2]+.05,i[2]+(i[3]-i[2])*.5]:[i[0]+.05,i[0]+(i[1]-i[0])*.5,i[2]+.05,i[3]-.05]),[A,R,w,H]=P,G=ee.tubRim;o(P,.05,.12,"white"),o(h(P,G),.12,.13,Vt.china),o([A,R,w,w+G],.12,ee.tub,"white"),o([A,R,H-G,H],.12,ee.tub,"white"),o([A,A+G,w+G,H-G],.12,ee.tub,"white"),o([R-G,R,w+G,H-G],.12,ee.tub,"white");const W=E?w-i[2]>i[3]-H?"z0":"z1":A-i[0]>i[1]-R?"x0":"x1",X=W==="z0"?[A,R,w-.015,w]:W==="z1"?[A,R,H,H+.015]:W==="x0"?[A-.015,A,w,H]:[R,R+.015,w,H];o(X,.05,ee.tub-.01,Vt.apron);const z=W==="z0"?[i[0],i[1],i[2],w]:W==="z1"?[i[0],i[1],H,i[3]]:W==="x0"?[i[0],A,i[2],i[3]]:[R,i[1],i[2],i[3]];z[1]-z[0]>.2&&z[3]-z[2]>.2&&l((z[0]+z[1])/2,(z[2]+z[3])/2,.06,.05,.052,"steel")}else if(s.type==="toilet"){const E=Math.min(u-.02,.44),P=Math.min(d*.3,.2),A=Math.min(.24,(d-P)/2-.01),R=Math.min(u/2-.02,.19),w=P+A;o(y(-E/2,E/2,.01,P),.36,ee.toiletTank-.02,Vt.china,.03),o(y(-E/2-.005,E/2+.005,.005,P+.008),ee.toiletTank-.02,ee.toiletTank,Vt.seat,.01),o(y(-R*.55,R*.55,P-.02,P+.06),.3,.42,Vt.china,.03),x(0,w+.02,R*.6,A*.72,0,.3,Vt.china),x(0,w,R,A,.26,ee.toiletSeat-.03,Vt.china),x(0,w,R,A,ee.toiletSeat-.03,ee.toiletSeat-.01,Vt.seat),x(0,w-.01,R*.97,A*.97,ee.toiletSeat-.01,ee.toiletSeat+.02,Vt.seat)}else if(s.type==="bed"||s.type==="futon"){const E=s.type==="futon",P=E?ee.futon:ee.bed;if(!E){o(h(i,.01),.05,P*.45,"wood",.01),o(y(-u/2,u/2,0,.05),0,ee.headboard,"wood",.012);for(const[w,H]of[[-1,1],[1,1]])o(y(w*(u/2-.06)-.03,w*(u/2-.06)+.03,d-.08*H,d-.02),0,.05,Vt.leg)}o(y(-u/2+.025,u/2-.025,E?0:.05,d-.025),E?0:P*.45,P,"bed",.05),o(y(-u/2+.01,u/2-.01,d*.3,d-.01),P-.08,P+.05,"fabric",.04);const A=u>=1.2,R=A?u/2-.12:Math.min(.6,u-.2);for(const w of A?[-u/4,u/4]:[0]){const H=r("pillow")&&!A?r("pillow"):y(w-R/2,w+R/2,.1,.42);o(H,P,P+.12,"bed",.05)}}else if(s.type==="fridge"){const E=(s.height??1800)/1e3,P=d-.01;o(y(-u/2+.01,u/2-.01,.02,P),.02,E,Vt.fridge,.02),S([E*.36,E*.6-.01],P,-u/2+.01,u/2-.01),b([0],P,E*.6,E),L(-.04,P,E*.68,E*.86),L(.04,P,E*.68,E*.86),C(-u/2+.1,u/2-.1,P,E*.36-.05),C(-u/2+.1,u/2-.1,P,E*.6-.06)}else if(s.type==="washer"){const E=Math.min((s.height??1e3)/1e3,1.05),P=Math.min(u,d)/2-.02;o(y(-P,P,.04,d-.02),.06,E-.12,Vt.washer,.03),o(y(-P,P,.04,d-.02),E-.12,E-.1,Vt.seam),o(y(-P+.02,P-.02,.2,d-.04),E-.1,E-.07,Vt.washer,.012),o(y(-P,P,.04,.18),E-.1,E,Vt.washer,.02),o(y(-P+.04,P-.04,.17,.18),E-.08,E-.02,{color:"#5a6066",roughness:.2}),o(y(-P+.03,P-.03,.05,d-.05),0,.06,Vt.plinth)}else if(s.type==="shelf"){const E=(s.height??2e3)/1e3;for(const w of[E*.9,E*.9-.3])o(y(-u/2,u/2,0,Math.min(d,.45)),w-.024,w,"wood",.004);const[P,A]=M(0,Math.min(d,.6)/2),R=f?[i[0]+.03,i[1]-.03,A-.013,A+.013]:[P-.013,P+.013,i[2]+.03,i[3]-.03];o(R,E*.9-.36,E*.9-.334,"stainless")}else if(s.type==="genkan_tall"||s.type==="genkan_low"||s.type==="cupboard"){const E=(s.height??(s.type==="genkan_low"?900:2e3))/1e3,P=E>1.2,A=s.type==="genkan_tall"?.25:.04;k(-u/2+.005,u/2-.005,d-.01,A,Math.min(E,2.4),Vt.shoe,{tall:P})}else if(s.type==="dining"||s.type==="desk"){const E=(s.height??700)/1e3,P=.03,A=.05;o(i,E-P,E,"wood",.008);for(const[R,w]of[[0,0],[0,1],[1,0],[1,1]]){const H=R?i[1]-.05-A:i[0]+.05,G=w?i[3]-.05-A:i[2]+.05;o([H,H+A,G,G+A],0,E-P,Vt.leg,.006)}s.type==="desk"&&o(y(-u/2+.1,u/2-.1,.03,.05),E-.2,E-P,Vt.leg)}else if(s.type==="sofa3"||s.type==="sofa2"){const E=Math.min((s.height??800)/1e3,.85),P=Math.min(.12,u*.08),A=Math.min(.2,d*.24),R=.42,w=s.type==="sofa3"?3:2,H=(u-2*P)/w;o(y(-u/2+.01,u/2-.01,.01,d-.01),.1,.28,"upholsteryDark",.03);for(let G=0;G<w;G++){const W=-u/2+P+H*G+.006,X=-u/2+P+H*(G+1)-.006;o(y(W,X,A+.01,d-.015),.27,R,"upholstery",.045),o(y(W,X,.03,A+.06),R-.04,E-.06,"upholstery",.06),o(y(W+.01,X-.01,.02,A+.02),E-.12,E,"upholstery",.05)}o(y(-u/2+P,u/2-P,.005,.04),.27,E-.04,"upholsteryDark",.015);for(const G of[-1,1])o(y(G<0?-u/2:u/2-P,G<0?-u/2+P:u/2,.01,d-.01),.1,.6,"upholsteryDark",.05);for(const[G,W]of[[0,0],[0,1],[1,0],[1,1]]){const[X,z]=M(G?u/2-.08:-u/2+.08,W?d-.08:.08);l(X,z,.018,0,.1,Vt.leg)}}else if(s.type==="vanity"){const E=ee.vanity;k(-u/2+.01,u/2-.01,d-.03,0,E-.05,Vt.front,{plinth:.1});const P=r("basin")??y(-Math.min(.24,u/2-.08),Math.min(.24,u/2-.08),Math.max(.12,d-.42),d-.06);v(y(-u/2,u/2,0,d),[P],E-.05,E,Vt.counter),_(P,E,.13,Vt.china);const A=f?(P[0]+P[1])/2-m:(P[2]+P[3])/2-m;T(A,.06,E,.2,.13),o(y(-u/2+.03,u/2-.03,.002,.03),ee.mirror[0],ee.mirror[1],Vt.mirrorFrame),o(y(-u/2+.05,u/2-.05,.03,.034),ee.mirror[0]+.02,ee.mirror[1]-.02,Vt.mirror)}else{const E=(s.height??450)/1e3;k(-u/2,u/2,d-.005,0,E,"wood",{plinth:.04,drawers:[.55]})}return a}const Ue=s=>Math.round(s*1e4)/1e4,yi=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],zc=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],px=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2];function Pe(s,t,e){const n=s.filter((i,r)=>r===0||Math.hypot(...yi(i,s[r-1]))>1e-6);n.length>2&&Math.hypot(...yi(n[0],n[n.length-1]))<1e-6&&n.pop();for(let i=1;i+1<n.length;i++){const r=n[0],a=n[i],o=n[i+1],l=zc(yi(a,r),yi(o,r));if(Math.hypot(...l)<1e-9)continue;const h=px(l,t)>=0?[r,a,o]:[r,o,a];e.push(...h.map(c=>c.map(Ue)))}}function Sn(s,t,e,n){const i=s.reduce((a,o)=>a+o[0],0)/s.length,r=s.reduce((a,o)=>a+o[1],0)/s.length;Pe(s.map(([a,o])=>[a,e,o]),[0,1,0],n),Pe(s.map(([a,o])=>[a,t,o]),[0,-1,0],n);for(let a=0;a<s.length;a++){const o=s[a],l=s[(a+1)%s.length],h=[(o[0]+l[0])/2-i,0,(o[1]+l[1])/2-r];Pe([[o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]]],h,n)}}function mx(s,t,e,n,i,r={}){const a=[],o=s.pitch??Vn.pitch,l=(s.eaveMm??Vn.eaveMm)/1e3;s.pitch==null&&a.push(`屋根の勾配：既定値 ${Vn.pitch} 寸`),s.eaveMm==null&&a.push(`軒の出：既定値 ${Vn.eaveMm}mm`);const h=s.points.map(n),c=h.map(j=>j[0]),f=h.map(j=>j[1]),u=Math.min(...c),d=Math.max(...c),m=Math.min(...f),p=Math.max(...f);h.length===4&&h.every(([j,K])=>(Math.abs(j-u)<.002||Math.abs(j-d)<.002)&&(Math.abs(K-m)<.002||Math.abs(K-p)<.002))||i.push(`屋根 ${s.id} が軸にそった四角でないので、外側を囲む四角で作った`);const M=o/10,y=Vn.thickness,x=Vn.wallOuter,b=e+M*x+.01,S=d-u,C=p-m,L=r.x0?u:u-l,v=r.x1?d:d+l,_=r.z0?m:m-l,T=r.z1?p:p+l,k=b-M*l,E=[],P=[],A=s.kind;if(A==="flat")E.push([[L,b,_],[v,b,_],[v,b,T],[L,b,T]]);else if(A==="shed"){const j=s.slope??"s";s.slope==null&&a.push("片流れの向き：既定値 南へ下がる");const Q=j==="s"||j==="n"?C:S,Z=(at,J)=>b+M*(j==="s"?p-J:j==="n"?J-m:j==="e"?d-at:at-u);E.push([[L,_],[v,_],[v,T],[L,T]].map(([at,J])=>[at,Z(at,J),J]));const Y=b+M*Q;j==="s"&&P.push([[u,b,m],[u,Y,m],[u,b,p]],[[d,b,m],[d,Y,m],[d,b,p]],[[u,b,m],[d,b,m],[d,Y,m],[u,Y,m]]),j==="n"&&P.push([[u,b,p],[u,Y,p],[u,b,m]],[[d,b,p],[d,Y,p],[d,b,m]],[[u,b,p],[d,b,p],[d,Y,p],[u,Y,p]]),j==="e"&&P.push([[u,b,m],[u,Y,m],[d,b,m]],[[u,b,p],[u,Y,p],[d,b,p]],[[u,b,m],[u,b,p],[u,Y,p],[u,Y,m]]),j==="w"&&P.push([[d,b,m],[d,Y,m],[u,b,m]],[[d,b,p],[d,Y,p],[u,b,p]],[[d,b,m],[d,b,p],[d,Y,p],[d,Y,m]])}else{const j=s.ridge&&s.ridge!=="auto"?s.ridge:S>=C?"x":"y";!s.ridge&&A!=="hip"&&a.push("切妻の棟の向き：既定値 長い辺の向き");const K=A==="hip"?S>=C:j==="x",Q=(K?C:S)/2,Z=b+M*Q;if(K){const Y=(m+p)/2;if(A==="hip"){const at=u+Q,J=d-Q;E.push([[L,k,_],[v,k,_],[J,Z,Y],[at,Z,Y]]),E.push([[L,k,T],[v,k,T],[J,Z,Y],[at,Z,Y]]),E.push([[L,k,_],[at,Z,Y],[L,k,T]]),E.push([[v,k,_],[J,Z,Y],[v,k,T]])}else E.push([[L,b-M*(m-_),_],[v,b-M*(m-_),_],[v,Z,Y],[L,Z,Y]]),E.push([[L,b-M*(T-p),T],[v,b-M*(T-p),T],[v,Z,Y],[L,Z,Y]]),P.push([[u,b,m],[u,Z,Y],[u,b,p]],[[d,b,m],[d,Z,Y],[d,b,p]])}else{const Y=(u+d)/2;if(A==="hip"){const at=m+Q,J=p-Q;E.push([[L,k,_],[L,k,T],[Y,Z,J],[Y,Z,at]]),E.push([[v,k,_],[v,k,T],[Y,Z,J],[Y,Z,at]]),E.push([[L,k,_],[Y,Z,at],[v,k,_]]),E.push([[L,k,T],[Y,Z,J],[v,k,T]])}else E.push([[L,b-M*(u-L),_],[L,b-M*(u-L),T],[Y,Z,T],[Y,Z,_]]),E.push([[v,b-M*(v-d),_],[v,b-M*(v-d),T],[Y,Z,T],[Y,Z,_]]),P.push([[u,b,m],[Y,Z,m],[d,b,m]],[[u,b,p],[Y,Z,p],[d,b,p]])}A!=="gable"&&A!=="hip"&&i.push(`屋根 ${s.id} の種類「${A}」は知らないので、切妻として作った`)}const R=[],w=[],H=[],G=(L+v)/2,W=(_+T)/2,X=(j,K)=>[j,K].map(Q=>`${Q[0].toFixed(3)},${Q[1].toFixed(3)},${Q[2].toFixed(3)}`).sort().join("|"),z=new Map;E.forEach(j=>j.forEach((K,Q)=>z.set(X(K,j[(Q+1)%j.length]),(z.get(X(K,j[(Q+1)%j.length]))??0)+1)));for(const j of E){const K=zc(yi(j[1],j[0]),yi(j[2],j[0])),Q=K[1]>=0?K:[-K[0],-K[1],-K[2]];Pe(j,Q,R);const Z=j.map(Y=>[Y[0],Y[1]-y,Y[2]]);Pe(Z,[-Q[0],-Q[1],-Q[2]],w),j.forEach((Y,at)=>{const J=j[(at+1)%j.length];(z.get(X(Y,J))??0)>1||Pe([Y,J,[J[0],J[1]-y,J[2]],[Y[0],Y[1]-y,Y[2]]],[(Y[0]+J[0])/2-G,0,(Y[2]+J[2])/2-W],H)})}const U=[],$=[],I=1e-6;for(const j of P){const K=j.every(J=>Math.abs(J[0]-j[0][0])<I),Q=j.every(J=>Math.abs(J[2]-j[0][2])<I);if(Q&&(r.z0&&Math.abs(j[0][2]-m)<I||r.z1&&Math.abs(j[0][2]-p)<I)||K&&(r.x0&&Math.abs(j[0][0]-u)<I||r.x1&&Math.abs(j[0][0]-d)<I))continue;const Z=j.map(([J,st,ht])=>[K?J+(J<(u+d)/2?-x:x):J,Math.abs(st-b)<I?e:st,Q?ht+(ht<(m+p)/2?-x:x):ht]),Y=Z.reduce((J,st)=>J+st[0],0)/Z.length,at=Z.reduce((J,st)=>J+st[2],0)/Z.length;Pe(Z,[Y-(u+d)/2,0,at-(m+p)/2],K?$:U)}const F=[{type:"mesh",layer:"roof",level:t,triangles:R,material:"roof"},{type:"mesh",layer:"roof",level:t,triangles:[...w,...H],material:"ceil"}];return U.length&&F.push({type:"mesh",layer:"roof",level:t,triangles:U,material:"siding",uv:"x"}),$.length&&F.push({type:"mesh",layer:"roof",level:t,triangles:$,material:"siding",uv:"z"}),{prims:F,defaulted:a}}const sn=Dn.grid,kc=s=>s.kind==="straight"&&s.len?s.len:sn,zl=s=>s>0?1:s<0?-1:0;function Nc(s){const t=(n,i)=>[zl(i.at[0]-n.at[0]),zl(i.at[1]-n.at[1])],e=s.length;return s.map((n,i)=>{const r=i>0?t(s[i-1],s[i]):s[0].dir??(e>1?t(s[0],s[1]):[0,1]),a=i<e-1?t(s[i],s[i+1]):s[i].out??r;return{din:r,dout:a}})}function Oc(s,t){const e=kc(s);return[s.at[0],s.at[1],t[0]?e:sn,t[0]?sn:e]}const go=s=>s.reduce((t,e)=>t+(e.kind==="straight"?e.steps??0:e.kind==="winder3"?3:e.kind==="winder2"?2:1),0);function gx(s,t,e,n,i){var d;if((d=s.steps)!=null&&d.length)return vx(s.steps,!!s.open,t,e,n);const r=s.cells??[],a=go(r);if(!r.length||!a)return{prims:[],rails:[],rise:0,steps:0};const o=e/(a+1),l=Nc(r),h=[],c=[];let f=0;const u=m=>m.map(n);return r.forEach((m,p)=>{const{din:g,dout:M}=l[p],[y,x,b,S]=Oc(m,g),C=g[0]!==M[0]||g[1]!==M[1];if(m.kind==="straight"){const L=m.steps??0,v=kc(m);if(!L)return;const _=R=>g[0]>0?y+R:g[0]<0?y+b-R:g[1]>0?x+R:x+S-R;for(let R=1;R<=L;R++){const w=_(v*(R-1)/L),H=_(v*R/L),G=g[0]?[[w,x],[H,x],[H,x+S],[w,x+S]]:[[y,w],[y+b,w],[y+b,H],[y,H]];Sn(Zn(u(G)),0,Ue((f+R)*o),h)}const T=m.rail??s.rail??null,k=[-g[1],g[0]],E=y+b/2,P=x+S/2,A=sn/2-Dn.railInset;for(const R of T==="both"?[1,-1]:T==="left"?[1]:T==="right"?[-1]:[]){const w=[E+k[0]*A*R,P+k[1]*A*R],H=[w[0]-g[0]*v/2,w[1]-g[1]*v/2],G=[w[0]+g[0]*v/2,w[1]+g[1]*v/2],[W,X]=[n(H),n(G)];c.push({layer:t,level:t,from:[W[0],Ue((f+1)*o),W[1]],to:[X[0],Ue((f+L)*o),X[1]],height:Dn.railHeight})}f+=L}else if(m.kind==="landing"||!C)Sn(Zn(u([[y,x],[y+b,x],[y+b,x+S],[y,x+S]])),0,Ue((f+1)*o),h),m.kind!=="landing"&&i.push(`階段 ${s.id}：曲がらないマスに「${m.kind}」があるので、踊り場として作った`),f+=1;else{const L=m.kind==="winder2"?2:3,v=[y+b/2,x+S/2],_=[v[0]-g[0]*sn/2+M[0]*sn/2,v[1]-g[1]*sn/2+M[1]*sn/2],T=[-M[0],-M[1]],k=g,E=(A,R)=>[_[0]+sn*(A*T[0]+R*k[0]),_[1]+sn*(A*T[1]+R*k[1])],P=A=>{const R=Math.cos(A),w=Math.sin(A),H=Math.max(R,w);return E(R/H,w/H)};for(let A=0;A<L;A++){const R=Math.PI/2*(A/L),w=Math.PI/2*((A+1)/L),H=[_,P(R)];R<Math.PI/4&&w>Math.PI/4&&H.push(E(1,1)),H.push(P(w)),Sn(Zn(u(H)),0,Ue((f+A+1)*o),h)}f+=L}}),{prims:[{type:"mesh",layer:t,level:t,triangles:h,material:"tread"}],rails:c,rise:o,steps:a}}function xx(s,t){let e=null,n=.05;return s.forEach((i,r)=>{const a=s[(r+1)%s.length],o=Math.hypot(a[0]-i[0],a[1]-i[1]);if(o<.05)return;const l=[(a[0]-i[0])/o,(a[1]-i[1])/o],h=f=>Math.abs((f[0]-i[0])*l[1]-(f[1]-i[1])*l[0]),c=f=>(f[0]-i[0])*l[0]+(f[1]-i[1])*l[1];t.forEach((f,u)=>{const d=t[(u+1)%t.length];if(h(f)>.006||h(d)>.006)return;const m=Math.max(0,Math.min(c(f),c(d))),p=Math.min(o,Math.max(c(f),c(d)));p-m>n&&(n=p-m,e=[[i[0]+l[0]*m,i[1]+l[1]*m],[i[0]+l[0]*p,i[1]+l[1]*p]])})}),e}function vx(s,t,e,n,i){const r=n/(s.length+1),a=[],o=[],l=s.map(u=>Zn(u.points.map(i))),h=s[0].points.slice(0,2).map(i),c=l.map((u,d)=>d?xx(u,l[d-1]):h);return l.forEach((u,d)=>{const m=Ue(r*(d+1)),p=Ue(m-Dn.tread),g=Ue(r*d),M=c[d],y=d+1<l.length?c[d+1]:null;Sn(u,p,m,a);const x=u.reduce((v,_)=>v+_[0],0)/u.length,b=u.reduce((v,_)=>v+_[1],0)/u.length;if(M){const[v,_]=M,T=Math.hypot(_[0]-v[0],_[1]-v[1]);let k=[(_[1]-v[1])/T,-(_[0]-v[0])/T];(x-v[0])*k[0]+(b-v[1])*k[1]>0&&(k=[-k[0],-k[1]]);const E=P=>[v,_,[_[0]+k[0]*P,_[1]+k[1]*P],[v[0]+k[0]*P,v[1]+k[1]*P]];Sn(E(Dn.nosing),p,m,a),Sn(E(Dn.riser),g,p,a)}const S=(v,_)=>{if(!v)return!1;const T=Math.hypot(v[1][0]-v[0][0],v[1][1]-v[0][1]);return Math.abs((_[0]-v[0][0])*(v[1][1]-v[0][1])-(_[1]-v[0][1])*(v[1][0]-v[0][0]))/T<.006},C=v=>{const _=S(M,v),T=y?S(y,v):!_,k=_&&T?m-r/2:_?m-r:T?m:m-r/2;return t?Ue(Math.max(0,k-Dn.slab)):0},L=u.map(C);for(let v=1;v+1<u.length;v++)Pe([0,v,v+1].map(_=>[u[_][0],L[_],u[_][1]]),[0,-1,0],o);u.forEach((v,_)=>{const T=(_+1)%u.length,k=u[T],E=[(v[0]+k[0])/2-x,0,(v[1]+k[1])/2-b];Pe([[v[0],L[_],v[1]],[k[0],L[T],k[1]],[k[0],p,k[1]],[v[0],p,v[1]]],E,o)})}),{prims:[{type:"mesh",layer:e,level:e,triangles:a,material:"tread"},{type:"mesh",layer:e,level:e,triangles:o,material:"whiteBoard"}],rails:[],rise:r,steps:s.length}}function _x(s,t,e,n,i){const r=[],a=[];for(const o of s.guards??[]){const l=Zn(o.points.map(i));Sn(l,o.between?0:-.5,Dn.guard,r),o.between&&Sn(l,0,Ue(n),a)}return[...r.length?[{type:"mesh",layer:e,level:e,triangles:r,material:"ceil"}]:[],...a.length?[{type:"mesh",layer:t,level:t,triangles:a,material:"ceil"}]:[]]}function Zn(s){const t=s.reduce((n,i)=>n+i[0],0)/s.length,e=s.reduce((n,i)=>n+i[1],0)/s.length;return[...s].sort((n,i)=>Math.atan2(n[1]-e,n[0]-t)-Math.atan2(i[1]-e,i[0]-t))}function Mx(s){const t=(r,a,o)=>(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]),e=Math.sign(s.reduce((r,a,o)=>{const l=s[(o+1)%s.length];return r+a[0]*l[1]-l[0]*a[1]},0))||1,n=s.map((r,a)=>a),i=[];for(;n.length>3;){let r=-1;for(let a=0;a<n.length&&r<0;a++){const[o,l,h]=[n[(a+n.length-1)%n.length],n[a],n[(a+1)%n.length]];if(t(s[o],s[l],s[h])*e<=1e-12)continue;n.some(f=>f!==o&&f!==l&&f!==h&&t(s[o],s[l],s[f])*e>=0&&t(s[l],s[h],s[f])*e>=0&&t(s[h],s[o],s[f])*e>=0)||(i.push([o,l,h]),r=a)}n.splice(r<0?0:r,1)}return n.length===3&&i.push([n[0],n[1],n[2]]),i}function yx(s,t,e,n){const i=Math.sign(s.reduce((r,a,o)=>{const l=s[(o+1)%s.length];return r+a[0]*l[1]-l[0]*a[1]},0))||1;for(const r of Mx(s))Pe(r.map(a=>[s[a][0],t,s[a][1]]),[0,-1,0],n),Pe(r.map(a=>[s[a][0],e,s[a][1]]),[0,1,0],n);for(let r=0;r<s.length;r++){const a=s[r],o=s[(r+1)%s.length],l=[(o[1]-a[1])*i,0,-(o[0]-a[0])*i];Pe([[a[0],t,a[1]],[o[0],t,o[1]],[o[0],e,o[1]],[a[0],e,a[1]]],l,n)}}function bx(s,t,e,n,i){const r=(s.heightMm??0)/1e3;if(!(r>0)||r>=e)return null;const a=[],o=s.points.map(i),l=Ue(n+r),h=Ue(n+e);return o.length<=4?Sn(Zn(o),l,h,a):yx(o,l,h,a),{type:"mesh",layer:"roof",level:t,triangles:a,material:"ceil"}}function kl(s,t,e=!1){var i;if((i=s.steps)!=null&&i.length)return(e&&s.holes?s.holes:s.steps.map(r=>r.points)).map(r=>{const a=r.map(t),o=a.map(h=>h[0]),l=a.map(h=>h[1]);return[Math.min(...o),Math.min(...l),Math.max(...o),Math.max(...l)]});const n=Nc(s.cells??[]);return(s.cells??[]).map((r,a)=>{const[o,l,h,c]=Oc(r,n[a].din),f=t([o,l]),u=t([o+h,l+c]);return[Math.min(f[0],u[0]),Math.min(f[1],u[1]),Math.max(f[0],u[0]),Math.max(f[1],u[1])]})}function Kr(s,t){const n=t.filter(([c,f,u,d])=>s.some(()=>!0)&&Sx(s,c,f,u,d));if(!n.length||!s.every((c,f)=>{const u=s[(f+1)%s.length];return Math.abs(c[0]-u[0])<1e-4||Math.abs(c[1]-u[1])<1e-4}))return null;const r=[...new Set([...s.map(c=>c[0]),...n.flatMap(c=>[c[0],c[2]])].map(c=>Math.round(c*1e4)/1e4))].sort((c,f)=>c-f),a=[...new Set([...s.map(c=>c[1]),...n.flatMap(c=>[c[1],c[3]])].map(c=>Math.round(c*1e4)/1e4))].sort((c,f)=>c-f),o=(c,f)=>{const u=(r[c]+r[c+1])/2,d=(a[f]+a[f+1])/2;return Fc(s,u,d)&&!n.some(([m,p,g,M])=>u>m&&u<g&&d>p&&d<M)},l=[];let h=[];for(let c=0;c+1<a.length;c++){const f=[];for(let d=0;d+1<r.length;d++){if(!o(d,c))continue;const m=f[f.length-1];m&&Math.abs(m.x1-r[d])<1e-4?m.x1=r[d+1]:f.push({x0:r[d],x1:r[d+1],z0:a[c],z1:a[c+1]})}const u=[];for(const d of f){const m=h.find(p=>Math.abs(p.x0-d.x0)<1e-4&&Math.abs(p.x1-d.x1)<1e-4&&Math.abs(p.z1-d.z0)<1e-4);m?(m.z1=d.z1,u.push(m)):(l.push(d),u.push(d))}h=u}return l.map(c=>[[c.x0,c.z0],[c.x1,c.z0],[c.x1,c.z1],[c.x0,c.z1]])}function Fc(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){const[a,o]=s[i],[l,h]=s[r];o>e!=h>e&&t<(l-a)*(e-o)/(h-o)+a&&(n=!n)}return n}function Sx(s,t,e,n,i){for(let a=0;a<=4;a++)for(let o=0;o<=4;o++)if(Fc(s,t+(n-t)*(a+.5)/5,e+(i-e)*(o+.5)/5))return!0;return s.some(([a,o])=>a>t&&a<n&&o>e&&o<i)}function wx(s,t,e,n,i){const r=Zn(s.points.map(i)),a=r.reduce((h,c)=>h+c[0],0)/r.length,o=r.reduce((h,c)=>h+c[1],0)/r.length,l=[];Pe(r.map(([h,c])=>[h,n,c]),[0,-1,0],l);for(let h=0;h<r.length;h++){const c=r[h],f=r[(h+1)%r.length];Pe([[c[0],e,c[1]],[f[0],e,f[1]],[f[0],n,f[1]],[c[0],n,c[1]]],[a-(c[0]+f[0])/2,0,o-(c[1]+f[1])/2],l)}return{type:"mesh",layer:"roof",level:t,triangles:l,material:"ceil"}}function Tx(s,t){const e=s.points.map(t),n=e.map(r=>r[0]),i=e.map(r=>r[1]);return[Math.min(...n),Math.min(...i),Math.max(...n),Math.max(...i)]}const vt=s=>Math.round(s*1e4)/1e4;function Nl(s){const t=s;if(!t||t.format!=="plan-interchange")throw new Error("plan-interchange の形式ではありません");const e=/^(\d+)\.(\d+)\./.exec(String(t.version??""));if(!e)throw new Error(`バージョンが読めません：${t.version}`);if(e[1]!=="0"||e[2]!=="1")throw new Error(`このバージョン（${t.version}）にはまだ対応していません。対応しているのは 0.1.x です`);if(t.units&&t.units!=="mm")throw new Error(`単位が mm ではありません：${t.units}`);if(!Array.isArray(t.floors)||!t.floors.length)throw new Error("階のデータがありません")}function r1(s,t=Vo){var _,T,k,E,P,A,R,w,H,G,W,X;cx(s)&&(Nl(s),s=hx(s).pi),Nl(s);const e=s,n=[],i=new Tg,r=e.glToFlMm!=null?e.glToFlMm/1e3:t.firstFloorHeight;e.glToFlMm==null&&i.add(`地面から 1 階の床まで：既定値 ${t.firstFloorHeight}m`);const a=[...e.floors].sort((z,U)=>z.level-U.level),o=a.flatMap(z=>[...(z.walls??[]).flatMap(U=>[U.start,U.end]),...(z.rooms??[]).flatMap(U=>U.polygon??[])]);if(!o.length)throw new Error("壁も部屋もありません");const l=Math.min(...o.map(z=>z[0])),h=Math.max(...o.map(z=>z[1])),c=z=>[vt((z[0]-l)/1e3),vt((h-z[1])/1e3)],f=a.map(z=>(z.levelMm==null&&i.add(`階の床の高さ：既定値（階高 ${t.storyHeight}m × 下の階の数）`),z.floorHeightMm||i.add(`階高：既定値 ${t.storyHeight}m`),{id:z.id,name:`${z.level}階`,elevation:vt(r+(z.levelMm!=null?z.levelMm/1e3:(z.level-1)*t.storyHeight)),height:z.floorHeightMm?vt(z.floorHeightMm/1e3):t.storyHeight,ceiling:t.ceiling})),u=[],d=[],m=[],p=[],g=[],M=z=>z!=null&&z<t.lowConfidence;for(const z of a){const U=new Map;for(const I of z.walls??[]){const F=I.kind==="exterior"||I.kind==="outdoor";I.thickness||i.add(`壁の厚み：既定値 ${F?t.extThickness:t.intThickness}m`),I.kind==="wainscot"&&!I.heightMm&&i.add(`腰壁の高さ：既定値 ${t.wainscotHeight}m`),I.hanging&&!I.hangMm&&i.add(`下がり壁の下がり量：既定値 ${t.hangingDrop}m`);const j=I.hanging?I.hangMm?I.hangMm/1e3:t.hangingDrop:I.hangMm?I.hangMm/1e3:0,K={id:I.id,level:z.id,a:c(I.start),b:c(I.end),kind:F?"ext":"int",thickness:I.thickness?vt(I.thickness/1e3):F?t.extThickness:t.intThickness,openings:[],...I.kind==="wainscot"?{height:I.heightMm?vt(I.heightMm/1e3):t.wainscotHeight}:I.kind==="outdoor"?{height:t.parapetHeight}:{},...j?{base:vt(t.ceiling-j),height:vt(j)}:{},...I.baseMm!=null&&I.heightMm?{base:vt(I.baseMm/1e3),height:vt(I.heightMm/1e3)}:{}};u.push(K),U.set(I.id,K),M(I.confidence)&&n.push({level:z.id,at:Wx(K.a,K.b),message:`壁 ${I.id} の読み取りに自信がない（${I.confidence}）`})}for(const I of z.openings??[]){const F=U.get(I.wallId);if(!F){n.push({level:z.id,message:`開口 ${I.id} の壁 ${I.wallId} が見つからない（表示しない）`});continue}const j=Math.hypot(F.b[0]-F.a[0],F.b[1]-F.a[1]);let K=(I.offset-I.width/2)/1e3,Q=(I.offset+I.width/2)/1e3;if((K<-.01||Q>j+.01)&&n.push({level:z.id,at:Ol(F,Math.min(Math.max(I.offset/1e3,0),j)),message:`開口 ${I.id} が壁からはみ出している（はみ出した分は切った）`}),K=Math.max(0,K),Q=Math.min(j,Q),Q-K<.05)continue;const{sill:Z,head:Y}=kx(I,t);zx(I,i,t);const at={id:I.id,type:I.category==="window"?"window":I.category==="door"?"door":"opening",from:vt(K),to:vt(Q),sill:vt(Z),head:vt(Y),...I.type?{style:I.type}:{},...I.hinge?{hinge:I.hinge}:{},...I.split!=null?{split:vt(I.split/1e3)}:{}};F.openings.push(at),M(I.confidence)&&n.push({level:z.id,at:Ol(F,(K+Q)/2),message:`${I.category==="window"?"窓":"建具"} ${I.id} の読み取りに自信がない（${I.confidence}）`})}for(const I of z.rooms??[]){if(!I.polygon||I.polygon.length<3){n.push({level:z.id,at:I.labelPosition?c(I.labelPosition):void 0,message:`部屋「${I.name}」の範囲がない（床を作らない）`});continue}const F=/吹抜|吹き抜け/.test(I.name)||z.level>1&&/階段/.test(I.name);!I.ceilingMm&&!F&&i.add(`天井高：既定値 ${t.ceiling}m`),d.push({id:I.id,level:z.id,name:I.name,polygon:I.polygon.map(c),floorOffset:z.level===a[0].level&&/ガレージ|車庫|カーポート/.test(I.name)?vt(-r+Cc.garage.aboveGround/1e3):vt((I.floorLevelMm??0)/1e3),...I.ceilingMm?{ceiling:vt(I.ceilingMm/1e3)}:{},...F?{void:!0}:{},...I.whole?{whole:!0}:{},...(_=I.holes)!=null&&_.length?{holes:I.holes.map(j=>j.map(c))}:{}})}const $=(z.walls??[]).filter(I=>I.kind!=="outdoor").map(I=>Object.assign([c(I.start),c(I.end)],{half:(I.thickness?I.thickness/1e3:I.kind==="exterior"?t.extThickness:t.intThickness)/2}));for(const I of z.fixtures??[]){const[F,j]=c(I.position),K=Math.round(((I.rotation??0)%360+360)%360/90)%2===1,Q=(K?I.size[1]:I.size[0])/2e3,Z=(K?I.size[0]:I.size[1])/2e3;g.push({level:z.id,box:[vt(F-Q),vt(j-Z),vt(F+Q),vt(j+Z)]});const Y=Vx(Gx(I,$,c),z.id,c,i),at=Bx(I.type);if(at&&Y.length){const J=`fx:${z.id}:${I.id}`,st=Math.round(((I.rotation??0)%360+360)%360/90)%2===1;Y.forEach(ht=>ht.piece=J),p.push({id:J,type:I.type,name:at,level:z.id,at:c(I.position),size:[vt((st?I.size[1]:I.size[0])/1e3),vt((st?I.size[0]:I.size[1])/1e3)]})}m.push(...Y),M(I.confidence)&&n.push({level:z.id,at:c(I.position),message:`設備 ${I.id}（${I.type}）の読み取りに自信がない（${I.confidence}）`})}}for(const z of e.warnings??[])n.push({level:z.floor,at:z.position?c(z.position):void 0,message:z.message??z.code??"警告"});e.northDeg==null&&i.add("方位：方位マークが読めないので、決まっていません（メニューの「修正」で決める）");const y={version:1,name:"間取り",levels:f,walls:u,rooms:d,...g.length?{obstacles:g}:{},...e.northDeg!=null?{north:e.northDeg}:{}},x=Cg(y),b=x.walls.flatMap(z=>(z.openings??[]).filter(U=>U.storage).map(U=>{const $=z.b[0]-z.a[0],I=z.b[1]-z.a[1],F=Math.hypot($,I)||1,j=(U.from+U.to)/2;return{level:z.level,at:[z.a[0]+$/F*j,z.a[1]+I/F*j]}}));for(let z=n.length-1;z>=0;z--){const U=n[z];U.at&&U.message.startsWith("外壁のドアです")&&b.some($=>$.level===U.level&&Math.hypot($.at[0]-U.at[0],$.at[1]-U.at[1])<.5)&&n.splice(z,1)}const S=(T=f[f.length-1])==null?void 0:T.id,C=[];for(const z of a){const U=f.find(I=>I.id===z.id),$=[];if(!((k=z.roofs)!=null&&k.length)&&((E=x.primitives)!=null&&E.some(I=>I.type==="box"&&I.tag===rs&&I.level===z.id))&&i.add("屋根の形：指定がないので無落雪屋根（平らな屋根・笠木・スノーダクト）"),(P=z.roofs)!=null&&P.length){const I=z.id===S?U.ceiling+Vn.aboveCeiling:U.height;for(const F of z.roofs){const j=a.find(ft=>ft.level===z.level+1),K=F.points.map(c),Q=K.map(ft=>ft[0]),Z=K.map(ft=>ft[1]),Y=Math.min(...Q),at=Math.max(...Q),J=Math.min(...Z),st=Math.max(...Z),ht=((j==null?void 0:j.walls)??[]).filter(ft=>ft.kind==="exterior").map(ft=>[c(ft.start),c(ft.end)]),dt=(ft,Tt)=>{const Ct=ft===0?1:0,N=Ct===0?Y:J,D=Ct===0?at:st;return ht.some(([it,gt])=>Math.abs(it[ft]-Tt)>.05||Math.abs(gt[ft]-Tt)>.05?!1:Math.min(D,Math.max(it[Ct],gt[Ct]))-Math.max(N,Math.min(it[Ct],gt[Ct]))>.1)},lt=j?{x0:dt(0,Y),x1:dt(0,at),z0:dt(1,J),z1:dt(1,st)}:{},{prims:Mt,defaulted:rt}=mx(F,z.id,I,c,$,lt);m.push(...Mt),rt.forEach(ft=>i.add(ft))}x.slabs=x.slabs.filter(F=>!(F.layer==="roof"&&F.material==="roof"&&F.level===z.id)),x.primitives=(x.primitives??[]).filter(F=>!(F.type==="box"&&F.tag===rs&&F.level===z.id))}for(const I of z.stairs??[]){z.floorHeightMm||i.add(`階段の蹴上：階高の既定値 ${t.storyHeight}m から計算`);const F=gx(I,z.id,U.height,c,$);m.push(...F.prims);const j=(A=a.find(Y=>Y.level===z.level+1))==null?void 0:A.id,K=u.filter(Y=>Y.level===z.id),Q=u.filter(Y=>Y.level===j);C.push(...F.rails.flatMap(Y=>Dx(Y,K)?{...Y,wall:!0}:Y).flatMap(Y=>Ex(Y,[...K.map(at=>({w:at,up:0})),...Q.map(at=>({w:at,up:U.height}))])));const Z=a.find(Y=>Y.level===z.level+1);if(Z){m.push(..._x(I,z.id,Z.id,U.height,c));const Y=kl(I,c,!0);x.slabs=x.slabs.flatMap(at=>{const J=at.level===Z.id&&at.layer===Z.id,st=at.level===z.id&&at.layer==="roof"&&at.material==="ceil";if(!J&&!st)return[at];const ht=Kr(at.polygon,Y);return ht?ht.map(dt=>({...at,polygon:dt})):[at]});for(const at of x.walls)at.level!==z.id||at.kind!=="int"||(at.height??U.ceiling)>=U.height||Y.some(J=>Ax(at,J))&&Cx(at,Y)&&(at.height=vt(U.height))}}for(const I of z.ceilings??[]){const F=c(I.points.reduce((Q,Z)=>[Q[0]+Z[0]/I.points.length,Q[1]+Z[1]/I.points.length],[0,0])),j=d.find(Q=>Q.level===z.id&&!Q.void&&qi(F,Q.polygon)),K=(j==null?void 0:j.ceiling)??U.ceiling;if(I.kind==="drop"){const Q=bx(I,z.id,K,(j==null?void 0:j.floorOffset)??0,c);Q?m.push(Q):n.push({level:z.id,at:F,message:`下がり天井 ${I.id} の高さ（${I.heightMm??"なし"}）が部屋の天井より低くないので作らない`})}else if(I.kind==="raise"){const Q=(j==null?void 0:j.floorOffset)??0,Z=Q+K,Y=f[f.findIndex(ht=>ht.id===z.id)+1],at=!!Y&&d.some(ht=>ht.level===Y.id&&!ht.void&&qi(F,ht.polygon)),J=at?Y.elevation-U.elevation-.4:Z+.3-.005,st=Q+(I.heightMm??0)/1e3;if(!(st>Z))n.push({level:z.id,at:F,message:`折り上げ天井 ${I.id} の高さ（${I.heightMm??"なし"}）が部屋の天井より高くないので作らない`});else{const ht=Math.min(st,J);st>J+.01&&n.push({level:z.id,at:F,message:`折り上げ天井 ${I.id}：${at?"上の階の床":"屋根"}に当たるので、天井高 ${Math.round((ht-Q)*1e3)} までにした（指定 ${I.heightMm}）`});const dt=Tx(I,c);x.slabs=x.slabs.flatMap(rt=>{if(!(rt.level===z.id&&rt.layer==="roof"&&rt.material==="ceil"&&Math.abs(rt.y-Z)<.005))return[rt];const ft=Kr(rt.polygon,[dt]);return ft?ft.map(Tt=>({...rt,polygon:Tt})):[rt]}),m.push(wx(I,z.id,vt(Z),vt(ht),c));const lt=(rt,ft)=>rt>dt[0]&&rt<dt[2]&&ft>dt[1]&&ft<dt[3],Mt=vt(ht-Z);x.primitives=(x.primitives??[]).map(rt=>rt.type==="downlight"&&rt.level===z.id&&lt(rt.at[0],rt.at[2])?{...rt,at:[rt.at[0],vt(rt.at[1]+Mt),rt.at[2]]}:rt),x.lights=(x.lights??[]).map(rt=>rt.level===z.id&&lt(rt.at[0],rt.at[2])?{...rt,at:[rt.at[0],vt(rt.at[1]+Mt),rt.at[2]]}:rt)}}else n.push({level:z.id,at:F,message:`天井区画 ${I.id} の種類「${I.kind}」は知らないので作らない`})}for(const I of $)n.push({level:z.id,message:I})}for(const z of a){const U=f.find($=>$.id===z.id);for(const $ of z.stairs??[]){const I=kl($,c),F=((R=$.steps)==null?void 0:R.length)??go($.cells??[]),j=U.height/(F+1),K=(w=$.steps)!=null&&w.length?$.steps.map((Z,Y)=>Y):($.cells??[]).map((Z,Y)=>go($.cells.slice(0,Y))),Q=(Z,Y)=>I.findIndex(([at,J,st,ht])=>Z>at&&Z<st&&Y>J&&Y<ht);if((H=$.steps)!=null&&H.length){x.walls=x.walls.flatMap(Z=>{var Mt;const Y=Math.hypot(Z.b[0]-Z.a[0],Z.b[1]-Z.a[1]);if(Z.level!==z.id||Z.kind!=="int"||(Mt=Z.openings)!=null&&Mt.length||Y<.1)return[Z];const at=[(Z.b[0]-Z.a[0])/Y,(Z.b[1]-Z.a[1])/Y],J=.12,st=Math.ceil(Y/.05),ht=(rt,ft)=>Q(Z.a[0]+at[0]*rt-at[1]*ft,Z.a[1]+at[1]*rt+at[0]*ft),dt=Array.from({length:st},(rt,ft)=>{const Tt=(ft+.5)*Y/st,Ct=[ht(Tt,0),ht(Tt,J),ht(Tt,-J)];return Ct.some(N=>N<0)?-1:Math.min(...Ct.map(N=>K[N]))}),lt=[];return dt.forEach((rt,ft)=>{const Tt=lt[lt.length-1];Tt&&Tt.low<0==rt<0?(Tt.to=ft+1,rt>=0&&(Tt.low=Math.min(Tt.low,rt))):lt.push({from:ft,to:ft+1,low:rt})}),lt.some(rt=>rt.low>=0&&(rt.to-rt.from)*.05>=.09)?(lt.forEach((rt,ft)=>{const Tt=[lt[ft-1],lt[ft+1]].filter(Ct=>Ct&&Ct.low>=0);rt.low<0&&(rt.to-rt.from)*.05<.25&&Tt.length&&(rt.low=Math.min(...Tt.map(Ct=>Ct.low)))}),lt.flatMap(rt=>{const ft=N=>[vt(Z.a[0]+at[0]*Y*N/st),vt(Z.a[1]+at[1]*Y*N/st)],Tt=Z.height??U.ceiling,Ct=rt.low<0?Tt:Math.min(Tt,vt(j*rt.low-.02));return Ct<.1?[]:[{...Z,a:rt.from?ft(rt.from):Z.a,b:rt.to<st?ft(rt.to):Z.b,height:Ct}]})):[Z]});continue}for(const Z of x.walls){if(Z.level!==z.id||Z.kind!=="int")continue;const Y=Z.b[0]-Z.a[0],at=Z.b[1]-Z.a[1],J=Math.hypot(Y,at)||1,st=[-at/J*.12,Y/J*.12],dt=[.25,.5,.75].map(Mt=>[1,-1].map(rt=>Q(Z.a[0]+Y*Mt+st[0]*rt,Z.a[1]+at*Mt+st[1]*rt))).filter(([Mt,rt])=>Mt>=0&&rt>=0);if(dt.length<2)continue;const lt=vt(Math.max(.1,j*Math.min(...dt.flat().map(Mt=>K[Mt]))-.02));lt>=(Z.height??U.ceiling)||(Z.height=lt,Z.openings=(Z.openings??[]).flatMap(Mt=>{if(Mt.head<=lt)return[Mt];const rt=vt(lt-.1);return rt-Mt.sill>=.5?[{...Mt,head:rt}]:[]}))}}}for(const z of a){const U=(z.voids??[]).map(I=>{const F=I.map(c),j=F.map(Q=>Q[0]),K=F.map(Q=>Q[1]);return[Math.min(...j),Math.min(...K),Math.max(...j),Math.max(...K)]});if(!U.length)continue;const $=a.find(I=>I.level===z.level-1);x.slabs=x.slabs.flatMap(I=>{const F=I.level===z.id&&I.layer===z.id,j=$&&I.level===$.id&&I.layer==="roof"&&I.material==="ceil";if(!F&&!j)return[I];const K=Kr(I.polygon,U);return K?K.map(Q=>({...I,polygon:Q})):[I]})}for(const z of a)for(const U of z.steps??[]){const $=U.map(c),I=[(Math.min(...$.map(K=>K[0]))+Math.max(...$.map(K=>K[0])))/2,(Math.min(...$.map(K=>K[1]))+Math.max(...$.map(K=>K[1])))/2],F=x.rooms.find(K=>K.level===z.id&&(K.floorOffset??0)<0&&K.polygon&&qi(I,K.polygon));if(!F)continue;const j=F.floorOffset;x.slabs.push({layer:z.id,level:z.id,polygon:$,y:vt(j-.03),thickness:vt(-j/2+.03),material:/ガレージ|車庫|カーポート/.test(F.name)?"concrete":"tile"})}for(const z of a){const U=f.find($=>$.id===z.id);for(const $ of z.outdoor??[]){if($.kind==="balcony"){x.slabs.push({layer:z.id,level:z.id,polygon:$.points.map(c),y:-.03,thickness:.05,material:"tile"});continue}const I=a.find(dt=>dt.level===z.level+1),F=I?x.rooms.filter(dt=>dt.level===I.id).flatMap(dt=>dt.polygon??[]):[];let j=null;if($.kind==="porch"&&F.length){const dt=$.points.map(c),lt=(gt,xt)=>[Math.min(...gt.map(_t=>_t[xt])),Math.max(...gt.map(_t=>_t[xt]))],[Mt,rt]=[lt(dt,0),lt(F,0)],[ft,Tt]=[lt(dt,1),lt(F,1)],Ct=Math.max(Mt[0],rt[0]),N=Math.min(Mt[1],rt[1]),D=Math.max(ft[0],Tt[0]),it=Math.min(ft[1],Tt[1]);N-Ct>.2&&it-D>.2&&(j=[Ct,N,D,it],x.slabs.push({layer:"roof",level:z.id,polygon:[[Ct,D],[N,D],[N,it],[Ct,it]],y:t.ceiling,thickness:vt(Math.max(.05,U.height-t.ceiling-.04)),material:"ceil"}))}if($.kind==="porch"){const dt=Lx($.points.map(c),x.walls.filter(lt=>lt.level===z.id&&lt.kind==="ext"),z.id,U.ceiling,j);if(dt.length&&!((G=z.roofs)!=null&&G.length)){const lt=dt.filter(ft=>"polygon"in ft),Mt=ft=>x.slabs.some(Tt=>Tt.level===z.id&&Tt.material==="roof"&&!lt.includes(Tt)&&qi(ft,Tt.polygon)),rt=Px($.points.map(c),x.walls,z.id,U.ceiling+.3,Mt);x.walls=rt.walls,x.primitives=(x.primitives??[]).flatMap(ft=>ft.type==="box"&&ft.tag===rs&&ft.level===z.id?Rx(ft,rt.cuts):[ft])}for(const lt of dt)"polygon"in lt?(W=z.roofs)!=null&&W.length&&lt.material==="roof"||x.slabs.push(lt):(x.walls.push(lt),(X=z.roofs)!=null&&X.length||m.push(...Rc([lt],z.id,U.ceiling,[])))}const K=$.points.map(c),Q=x.rooms.filter(dt=>dt.level===z.id&&(dt.floorOffset??0)<0&&dt.polygon&&!/ガレージ|車庫|カーポート/.test(dt.name)),Z=dt=>K.some((lt,Mt)=>{const rt=K[(Mt+1)%K.length],ft=Math.max(1,Math.round(Math.hypot(rt[0]-lt[0],rt[1]-lt[1])/.1));for(let Tt=0;Tt<=ft;Tt++){const Ct=lt[0]+(rt[0]-lt[0])*Tt/ft,N=lt[1]+(rt[1]-lt[1])*Tt/ft;if([[.25,0],[-.25,0],[0,.25],[0,-.25]].some(([D,it])=>qi([Ct+D,N+it],dt)))return!0}return!1}),Y=Math.min(0,...Q.filter(dt=>Z(dt.polygon)).map(dt=>dt.floorOffset)),at=U.elevation+Y-ji.drop,J=$.kind==="porch"?at:at/2;if(J<=ji.tile)continue;const st=$.points.map(c),ht=vt(J-U.elevation);x.slabs.push({layer:z.id,level:z.id,polygon:st,y:vt(-U.elevation),thickness:vt(J-ji.tile),material:"found"},{layer:z.id,level:z.id,polygon:st,y:vt(ht-ji.tile),thickness:ji.tile,material:"tile"})}}C.length&&(x.rails=[...x.rails??[],...C]),x.pieces=p,x.primitives=[...x.primitives??[],...m,...n.filter(z=>z.at).map(z=>Hx(z,f))];const L=e.source??{};x.meta={name:L.title??"間取り",subtitle:`${Ix(L.stage)}／${L.tool??"不明なツール"}${L.toolVersion?" "+L.toolVersion:""}`,specs:f.map(z=>({label:z.name,value:`壁 ${u.filter(U=>U.level===z.id).length}・部屋 ${d.filter(U=>U.level===z.id).length}`})),note:"高さ（床・天井・建具・窓）は、JSON に値がないものを既定値で補っています（「修正」タブの「既定値で補ったところ」）。設備は仮の形です。"};const v=`階 ${f.length}・壁 ${u.length}・開口 ${u.reduce((z,U)=>z+U.openings.length,0)}・部屋 ${d.length}・設備 ${a.reduce((z,U)=>{var $;return z+((($=U.fixtures)==null?void 0:$.length)??0)},0)}・警告 ${n.length}`;return{model:x,sketch:y,issues:n,summary:v,defaulted:i.list()}}function Ex(s,t){const e=s.from[0],n=s.from[2],i=s.to[0],r=s.to[2],a=Math.hypot(i-e,r-n);if(a<.1)return[s];const o=(i-e)/a,l=(r-n)/a,h=s.height??.8,c=p=>s.from[1]+(s.to[1]-s.from[1])*p/a+h,f=[];for(const{w:p,up:g}of t){const M=p.b[0]-p.a[0],y=p.b[1]-p.a[1],x=Math.hypot(M,y);if(!(x<.1||Math.abs(M*l-y*o)/x>.05)&&!(Math.abs((p.a[0]-e)*l-(p.a[1]-n)*o)>.25+p.thickness/2))for(const b of p.openings){if(b.type!=="window")continue;const S=R=>(p.a[0]+M/x*R-e)*o+(p.a[1]+y/x*R-n)*l,C=Math.min(S(b.from),S(b.to))-.05,L=Math.max(S(b.from),S(b.to))+.05,v=g+(p.base??0)+b.sill-.05,_=g+(p.base??0)+b.head+.05,T=c(0),k=c(a),E=(k-T)/a;let P=Math.max(0,C),A=Math.min(a,L);if(Math.abs(E)<1e-6){if(T<v||T-.05>_)continue}else{const R=(v-T)/E,w=(_+.05-T)/E;P=Math.max(P,Math.min(R,w)),A=Math.min(A,Math.max(R,w))}A>P&&f.push([P,A])}}if(!f.length)return[s];const u=p=>[vt(e+o*p),vt(c(p)-h),vt(n+l*p)],d=[];let m=0;for(const[p,g]of f.sort((M,y)=>M[0]-y[0]))p-m>=.2&&d.push({...s,from:u(m),to:u(p)}),m=Math.max(m,g);return a-m>=.2&&d.push({...s,from:u(m),to:u(a)}),d}function Ax(s,[t,e,n,i]){const r=s.thickness/2+.05,a=(o,l,h,c)=>Math.min(c,Math.max(o,l))-Math.max(h,Math.min(o,l))>=.1;return Math.abs(s.a[1]-s.b[1])<.01?[e,i].some(o=>Math.abs(s.a[1]-o)<=r)&&a(s.a[0],s.b[0],t,n):Math.abs(s.a[0]-s.b[0])<.01?[t,n].some(o=>Math.abs(s.a[0]-o)<=r)&&a(s.a[1],s.b[1],e,i):!1}function Cx(s,t){const e=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])||1,n=-(s.b[1]-s.a[1])/e,i=(s.b[0]-s.a[0])/e,r=s.thickness/2+.1,a=(o,l)=>t.some(([h,c,f,u])=>o>h&&o<f&&l>c&&l<u);return[.1,.3,.5,.7,.9].some(o=>{const l=s.a[0]+(s.b[0]-s.a[0])*o,h=s.a[1]+(s.b[1]-s.a[1])*o;return a(l+n*r,h+i*r)!==a(l-n*r,h-i*r)})}function Lx(s,t,e,n,i=null){if(s.length!==4)return[];const r=s.map(C=>C[0]),a=s.map(C=>C[1]),o=Math.min(...r),l=Math.max(...r),h=Math.min(...a),c=Math.max(...a);let[f,u,d,m]=[o,l,h,c];if(i){const[C,L,v,_]=i,T=.05;C<=o+T&&L>=l-T?v<=h+T?d=Math.max(d,_):_>=c-T&&(m=Math.min(m,v)):v<=h+T&&_>=c-T&&(C<=o+T?f=Math.max(f,L):L>=l-T&&(u=Math.min(u,C)))}if(u-f<.2||m-d<.2)return[];const p=[[[o,h],[l,h]],[[l,h],[l,c]],[[l,c],[o,c]],[[o,c],[o,h]]],g=([C,L])=>{const v=Math.abs(C[1]-L[1])<1e-6?0:1,_=v?C[0]:C[1],T=Math.min(C[v],L[v]),k=Math.max(C[v],L[v]),E=t.filter(A=>Math.abs(A.a[1-v]-A.b[1-v])<.001&&Math.abs(A.a[1-v]-_)<=.2);return E.reduce((A,R)=>A+Math.max(0,Math.min(k,Math.max(R.a[v],R.b[v]))-Math.max(T,Math.min(R.a[v],R.b[v]))),0)>=(k-T)*.8?E:null},M=p.map(g);if(M.filter(Boolean).length<3)return[];const y=Math.max(...M.flatMap(C=>C??[]).map(C=>(C.base??0)+C.height));if(!(y>n+.1))return[];const x=[[f,d],[u,d],[u,m],[f,m]],b=[{layer:"roof",level:e,polygon:x,y:vt(n),thickness:.3,material:"ceil"},{layer:"roof",level:e,polygon:x,y:vt(n+.3),thickness:.02,material:"roof"}],S=Math.max(...M.flatMap(C=>C??[]).map(C=>C.thickness));return p.forEach(([C,L],v)=>{if(M[v])return;const _=P=>[Math.min(u,Math.max(f,P[0])),Math.min(m,Math.max(d,P[1]))],[T,k]=[_(C),_(L)],E=Math.abs(C[1]-L[1])<1e-6?1:0;Math.abs(T[E]-C[E])>1e-6||Math.hypot(T[0]-k[0],T[1]-k[1])<.2||b.push({level:e,layer:e,kind:"ext",thickness:S,a:T,b:k,base:vt(n),height:vt(y-n),openings:[]})}),b}function Px(s,t,e,n,i){if(s.length!==4)return{walls:t,cuts:[]};const r=s.map(p=>p[0]),a=s.map(p=>p[1]),o=Math.min(...r),l=Math.max(...r),h=Math.min(...a),c=Math.max(...a),f=(o+l)/2,u=(h+c)/2,d=[];return{walls:t.flatMap(p=>{if(p.level!==e||p.kind!=="ext"||(p.base??0)+p.height<=n+.01)return[p];const g=Math.abs(p.a[1]-p.b[1])<.001,M=Math.abs(p.a[0]-p.b[0])<.001;if(!g&&!M)return[p];const y=g?0:1,x=p.a[1-y];if(!(y?[o,l]:[h,c]).some(w=>Math.abs(x-w)<=.2))return[p];const S=Math.max(y?h:o,Math.min(p.a[y],p.b[y])),C=Math.min(y?c:l,Math.max(p.a[y],p.b[y]));if(C-S<.2)return[p];const L=Math.sign(x-(y?f:u))*(p.thickness/2+.15),v=(S+C)/2,_=y?[x+L,v]:[v,x+L];if(!i(_))return[p];const T=Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1]),k=p.b[y]>=p.a[y]?1:-1;let E=Math.min((S-p.a[y])*k,(C-p.a[y])*k),P=Math.max((S-p.a[y])*k,(C-p.a[y])*k);if(E<.05&&(E=0),T-P<.05&&(P=T),(p.openings??[]).some(w=>w.from<E&&w.to>E||w.from<P&&w.to>P))return[p];const A=w=>[vt(p.a[0]+(p.b[0]-p.a[0])*w/T),vt(p.a[1]+(p.b[1]-p.a[1])*w/T)],R=(w,H,G)=>({...p,a:A(w),b:A(H),height:vt(G),extendEnds:p.extendEnds&&w<=0&&H>=T?!0:void 0,...p.liningHeight!=null?{liningHeight:Math.min(p.liningHeight,vt(G))}:{},...p.outdoorInside?{outdoorInside:p.outdoorInside.map(([W,X])=>[vt(W-w),vt(X-w)]).filter(([W,X])=>X>0&&W<H-w)}:{},openings:(p.openings??[]).filter(W=>W.from>=w-1e-6&&W.to<=H+1e-6).map(W=>({...W,from:vt(W.from-w),to:vt(W.to-w)}))});return d.push({axis:y,at:x,half:p.thickness/2+.1,lo:Math.min(...[A(E),A(P)].map(w=>w[y])),hi:Math.max(...[A(E),A(P)].map(w=>w[y])),top:(p.base??0)+p.height}),[...E>0?[R(0,E,p.height)]:[],R(E,P,n-(p.base??0)),...P<T?[R(P,T,p.height)]:[]]}),cuts:d}}function Rx(s,t){let e=[s.box];for(const n of t)e=e.flatMap(i=>{const[r,a]=n.axis?[i[0],i[1]]:[i[4],i[5]],[o,l]=n.axis?[i[4],i[5]]:[i[0],i[1]];if((r+a)/2<n.at-n.half||(r+a)/2>n.at+n.half||Math.abs(i[2]-(n.top-.01))>.02)return[i];if(l<=n.lo||o>=n.hi)return[i];const h=(c,f)=>n.axis?[i[0],i[1],i[2],i[3],vt(c),vt(f)]:[vt(c),vt(f),i[2],i[3],i[4],i[5]];return[...n.lo-o>=.15?[h(o,n.lo)]:[],...l-n.hi>=.15?[h(n.hi,l)]:[]]});return e.map(n=>({...s,box:n}))}function Dx(s,t){const e=s.from[0],n=s.from[2],i=s.to[0],r=s.to[2],a=Math.hypot(i-e,r-n);if(a<.1)return!1;const o=(i-e)/a,l=(r-n)/a;let h=0;for(const c of t){const f=c.b[0]-c.a[0],u=c.b[1]-c.a[1],d=Math.hypot(f,u);if(d<.1||Math.abs(f*l-u*o)/d>.05||Math.abs((c.a[0]-e)*l-(c.a[1]-n)*o)>.25+c.thickness/2)continue;const m=(c.a[0]-e)*o+(c.a[1]-n)*l,p=(c.b[0]-e)*o+(c.b[1]-n)*l;h+=Math.max(0,Math.min(a,Math.max(m,p))-Math.max(0,Math.min(m,p)))}return h>=a*.8}function Ix(s){return s==="confirmed"?"確認済み":"読み取り直後（未確認）"}function zx(s,t,e){if(s.category==="door"){s.height==null&&t.add(s.isEntrance?`玄関ドアの高さ：既定値 ${e.entranceDoorHead}m`:`建具の高さ：既定値 ${e.doorHead}m`);return}if(s.category!=="window"){s.height==null&&t.add(`建具のない開口の高さ：既定値 ${e.openingHead}m`);return}s.heightSource==="code"?t.add("窓の高さ：呼称（code）から計算"):s.height==null&&!Ac(s.symbol)&&t.add(`窓の高さ：既定値 ${e.windowHeight}m`),s.sillHeight==null&&t.add(`窓の下端：上端を ${e.windowHead}m にそろえて計算（掃き出し窓は 0）`)}function kx(s,t=Vo){const e=Nx(s,t);return{sill:vt(e.sill),head:vt(e.head)}}function Nx(s,t){var a;const e=s.height!=null?s.height/1e3:null;if(s.category==="door")return{sill:0,head:e??(s.isEntrance?t.entranceDoorHead:t.doorHead)};if(s.category!=="window")return{sill:0,head:e??t.openingHead};const n=(a=Ac(s.symbol))==null?void 0:a.height,i=e??(n?n/1e3:null);if(s.sillHeight!=null){const o=s.sillHeight/1e3;return{sill:o,head:o+(i??t.windowHeight)}}const r=i??t.windowHeight;return r>=t.sweepWindowMin?{sill:0,head:Math.max(t.windowHead,r)}:{sill:Math.max(0,t.windowHead-r),head:t.windowHead}}function qi([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}const Ox=["bed","futon","toilet"],Fx=["fridge","washer","dining","unit_bath"],Uc=["kitchen","counter","unit_bath","toilet","vanity","bed","futon","fridge","washer","shelf","genkan_tall","genkan_low","cupboard","dining","desk","sofa3","sofa2","furniture","tvboard"],Ux=[[/^sofa/,"ソファ"],[/^bed/,"ベッド"],[/^futon/,"布団"],[/^dining|^table/,"テーブル"],[/^desk/,"机"],[/^chair/,"いす"],[/^tvboard/,"テレビ台"],[/^furniture/,"家具"]],Bx=s=>{var t;return((t=Ux.find(([e])=>e.test(s)))==null?void 0:t[1])??null};function Gx(s,t,e){if(s.back||!Uc.includes(s.type))return s;const n=((s.rotation??0)%360+360)%360,r=Math.round(n/90)%2===1?[s.size[1],s.size[0]]:s.size,[a,o]=e(s.position),l=r[0]/2e3,h=r[1]/2e3,c=[["n",[a,o-h]],["s",[a,o+h]],["w",[a-l,o]],["e",[a+l,o]]],f=(b,[S,C])=>{const L=C[0]-S[0],v=C[1]-S[1],_=L*L+v*v||1,T=Math.max(0,Math.min(1,((b[0]-S[0])*L+(b[1]-S[1])*v)/_));return Math.hypot(b[0]-S[0]-L*T,b[1]-S[1]-v*T)},u=b=>(b==="n"||b==="s")==l>=h,d=Ox.includes(s.type)?"short":Fx.includes(s.type)?"any":"long",m=c.filter(([b])=>d==="any"||u(b)===(d==="long")),p=([,b])=>Math.min(1/0,...t.map(S=>f(b,S))),g=t.length?m.reduce((b,S)=>p(S)<p(b)?S:b)[0]:m[0][0],M=c.find(([b])=>b===g)[1],y=t.reduce((b,S)=>{const C=f(M,S);return!b||C<b.d?{d:C,half:S.half??0}:b},null);let x=s.position;if(y&&y.d<y.half-.005){const b=(y.half-y.d)*1e3,[S,C]=s.position,L=e([S,C+1])[1]-e([S,C])[1]<0?1:-1;x=g==="n"?[S,C-b*L]:g==="s"?[S,C+b*L]:g==="w"?[S+b,C]:[S-b,C]}return{...s,size:r,rotation:0,back:g,position:x}}function Vx(s,t,e,n){if(s.back&&Uc.includes(s.type))return n==null||n.add("設備と寝具：位置と大きさは図面から。高さと形は決まった値（rules.ts）"),dx(s,t,e);const[i,r]=e(s.position),a=((s.rotation??0)%360+360)%360,o=Math.round(a/90)%2===1,l=(o?s.size[1]:s.size[0])/1e3,h=(o?s.size[0]:s.size[1])/1e3,c=(d,m,p=0,g=0)=>({type:"box",layer:t,level:t,material:m,box:[vt(i-l/2+g),vt(i+l/2-g),vt(p),vt(p+d),vt(r-h/2+g),vt(r+h/2-g)]});if(s.type==="unit_bath"){s.height&&(n==null||n.add("ユニットバス：中が見えるよう、床の段と浴槽だけを描く（height_mm は使わない）"));const d=Math.min(h,l)*.45,m=l>=h,p={type:"box",layer:t,level:t,material:"white",box:m?[vt(i-l/2+.05),vt(i+l/2-.05),0,vt(Ll/1e3),vt(r-h/2+.05),vt(r-h/2+.05+d)]:[vt(i-l/2+.05),vt(i-l/2+.05+d),0,vt(Ll/1e3),vt(r-h/2+.05),vt(r+h/2-.05)]};return[c(.05,"white"),p]}const f=Eg[s.type];s.height==null&&(n==null||n.add(f?"設備・家具の高さ：既定値（種類ごと、rules.ts）":"設備・家具の高さ：種類がわからないので既定値 "+Cl+"mm"));const u=(s.height??f??Cl)/1e3;switch(s.type){case"kitchen":case"vanity":case"counter":return[c(u-.03,"wood"),c(.03,"white",u-.03)];case"toilet":case"slop_sink":case"fridge":case"washer":return[c(u,"white",0,.02)];case"sofa3":case"sofa2":return[c(u*.5,"fabric"),c(u*.5,"fabric",u*.5,0)];case"bed_s":case"bed_sd":case"bed_d":return[c(u,"bed")];default:return[c(u,"wood")]}}function Hx(s,t){const e=t.find(n=>n.id===s.level)??t[0];return{type:"sphere",layer:e.id,level:e.id,at:[s.at[0],1.2,s.at[1]],radius:.12,material:{color:"#d8432f",roughness:.4},tag:"issue"}}const Wx=(s,t)=>[vt((s[0]+t[0])/2),vt((s[1]+t[1])/2)];function Ol(s,t){const e=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])||1;return[vt(s.a[0]+(s.b[0]-s.a[0])*t/e),vt(s.a[1]+(s.b[1]-s.a[1])*t/e)]}export{wh as $,Sg as A,Ri as B,Ht as C,Vo as D,Re as E,bc as F,Mn as G,wn as H,De as I,fc as J,_h as K,Yx as L,ro as M,_e as N,Yn as O,Cc as P,Xl as Q,Je as R,er as S,on as T,jn as U,Qx as V,Xe as W,xh as X,vh as Y,Ah as Z,Eh as _,mo as a,Th as a0,ql as a1,ye as a2,Ee as a3,pg as a4,Kx as a5,Jt as a6,Fe as a7,to as a8,In as a9,Ye as aa,He as ab,xl as ac,jx as ad,gs as ae,bn as af,Kl as ag,cs as ah,Jx as ai,Kn as aj,Uo as ak,Zx as al,So as am,uc as an,K0 as ao,Ze as ap,$x as aq,qx as ar,Ke as as,Lo as at,r1 as b,sx as c,i1 as d,Wo as e,Qg as f,t1 as g,e1 as h,tx as i,n1 as j,yc as k,_g as l,lx as m,pt as n,B as o,We as p,ce as q,ex as r,s1 as s,Pn as t,te as u,bi as v,Ic as w,Ae as x,Ln as y,Kt as z};
